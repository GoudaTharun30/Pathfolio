const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const env = require('./config/environment');
const { connectDB } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const { clerkMiddleware } = require('@clerk/express');

// Route imports
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const roadmapRoutes = require('./routes/roadmapRoutes');
const learningRoutes = require('./routes/learningRoutes');
const projectRoutes = require('./routes/projectRoutes');
const resumeRoutes = require('./routes/resumeRoutes');
const portfolioRoutes = require('./routes/portfolioRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Security headers & Content Security Policy
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://*.clerk.accounts.dev',
        'https://*.clerk.com',
        'https://challenges.cloudflare.com'
      ],
      styleSrc: [
        "'self'",
        "'unsafe-inline'",
        'https://cdnjs.cloudflare.com',
        'https://fonts.googleapis.com'
      ],
      fontSrc: [
        "'self'",
        'data:',
        'https://cdnjs.cloudflare.com',
        'https://fonts.gstatic.com'
      ],
      imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
      connectSrc: [
        "'self'",
        'https://*.clerk.accounts.dev',
        'https://*.clerk.com',
        'https://clerk-telemetry.com'
      ],
      frameSrc: [
        "'self'",
        'https://*.clerk.accounts.dev',
        'https://*.clerk.com',
        'https://challenges.cloudflare.com'
      ],
      workerSrc: ["'self'", 'blob:'],
      upgradeInsecureRequests: env.NODE_ENV === 'production' ? [] : null
    }
  }
}));

// Restricted CORS
const allowedOrigins = new Set([
  `http://localhost:${env.PORT}`,
  `http://127.0.0.1:${env.PORT}`,
  ...env.CORS_ORIGINS
]);
if (env.NODE_ENV !== 'production') {
  allowedOrigins.add('http://localhost:5173');
  allowedOrigins.add('http://127.0.0.1:5173');
}

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.has(origin)) {
      return callback(null, true);
    }
    const corsErr = new Error(`Origin not allowed by CORS: ${origin}`);
    corsErr.statusCode = 403;
    return callback(corsErr);
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Clerk middleware — apply only when both keys are configured
if (env.CLERK_PUBLISHABLE_KEY && env.CLERK_SECRET_KEY) {
  app.use(clerkMiddleware({
    publishableKey: env.CLERK_PUBLISHABLE_KEY,
    secretKey: env.CLERK_SECRET_KEY
  }));
} else {
  console.warn('⚠️ Clerk keys missing (CLERK_PUBLISHABLE_KEY / CLERK_SECRET_KEY). Clerk auth middleware skipped; using JWT auth only.');
}

// Serve the Clerk JS browser bundle locally (avoids CDN dependency)
const clerkJsPath = path.join(__dirname, '../../node_modules/@clerk/clerk-js/dist');
app.use('/clerk-js', express.static(clerkJsPath));

// Serve static frontend files (always revalidate so updated JS/CSS are picked up immediately)
const clientPublicPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientPublicPath, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html') || filePath.endsWith('.js') || filePath.endsWith('.css')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/roadmaps', roadmapRoutes);
app.use('/api/learning-plan', learningRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/portfolios', portfolioRoutes);
app.use('/api/ai', aiRoutes);

// Healthcheck API
app.get('/api/healthcheck', (req, res) => {
  res.json({
    status: 'online',
    appName: 'Pathfolio',
    aiProvider: env.AI_PROVIDER,
    timestamp: new Date()
  });
});

// Public Config API for Clerk publishable key
app.get('/api/config', (req, res) => {
  res.json({
    clerkPublishableKey: env.CLERK_PUBLISHABLE_KEY || ''
  });
});

// Unknown API routes must return JSON 404 (not SPA index.html)
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

// Single Page Application Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(clientPublicPath, 'index.html'));
});

// Error handling middleware
app.use(errorHandler);

// Connect DB and launch server
let server;
const startServer = async () => {
  await connectDB();
  
  server = app.listen(env.PORT, () => {
    console.log(`🚀 Pathfolio Server running at http://localhost:${env.PORT}`);
    console.log(`📱 Frontend accessible at http://localhost:${env.PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ Port ${env.PORT} is already in use by another running process.`);
      console.error(`   👉 Please close the existing process running on port ${env.PORT} or change PORT in .env.`);
    } else {
      console.error(`❌ Server listener error:`, err.message);
    }
    process.exit(1);
  });
};

const gracefulShutdown = async (signal) => {
  console.log(`\n🛑 Received ${signal}. Gracefully closing Pathfolio server...`);
  if (server) {
    server.close(async () => {
      try {
        const mongoose = require('mongoose');
        if (mongoose.connection && mongoose.connection.readyState !== 0) {
          await mongoose.connection.close(false);
          console.log('📦 MongoDB connection closed cleanly.');
        }
      } catch (err) {
        console.error('Error closing MongoDB connection:', err.message);
      }
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

startServer();

