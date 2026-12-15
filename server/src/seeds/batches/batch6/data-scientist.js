module.exports = {
  slug: 'data-scientist',
  title: 'Data Scientist (Statistics, ML & Causal Inference)',
  category: 'Data & AI',
  branches: ['CSE', 'IT', 'ECE', 'EEE'],
  description: 'Solve complex prediction, experimentation, and decision-science problems using probability/statistics, feature engineering, classical & deep ML, causal inference, NLP, and production MLOps.',
  requiredSkills: ['Python & SQL', 'Probability, Statistics & Inference', 'EDA & Feature Engineering', 'Scikit-Learn & Gradient Boosting', 'Experimentation & Causal Inference', 'PyTorch Deep Learning', 'NLP & Embeddings', 'MLOps & Model Monitoring'],
  tags: ['software', 'math-heavy', 'data', 'research'],
  version: 2,
  careerInfo: {
    jobRoles: ['Data Scientist', 'Applied / Decision Scientist', 'Quantitative / Risk Modeler', 'ML Scientist'],
    certifications: [
      'AWS Certified Machine Learning - Specialty',
      'Google Cloud Professional Machine Learning Engineer',
      'NPTEL Statistical Learning / Deep Learning'
    ],
    typicalEmployers: [
      'Product & FinTech Companies (Flipkart, Razorpay, PhonePe, Swiggy, Uber, Cred)',
      'Data Science Consultancies (Fractal, Tiger Analytics, Mu Sigma, BCG X, McKinsey QuantumBlack)',
      'Global Tech & Banking R&D (Amazon, Microsoft, Walmart Global Tech, JPMorgan, Goldman Sachs)'
    ],
    entryRoute: 'Combine strong probability/statistics + SQL + Python with end-to-end modeling projects that emphasize leakage-free validation, business-metric calibration, and explainability.',
    futureOutlook: 'Companies increasingly distinguish Data Scientists by statistical rigor, causal inference/experimentation, uplift modeling, and measurable business ROI.'
  },
  levels: [
    {
      level: 1,
      title: 'Mathematical, Statistical & SQL Foundations',
      description: 'Probability distributions, Bayesian inference, hypothesis testing, and SQL',
      topics: [
        {
          id: 'ds-math-stats',
          title: 'Probability, Linear Algebra & Statistical Inference',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Master distributions (Normal, Binomial, Poisson, Beta), Central Limit Theorem, MLE/MAP, confidence intervals, and hypothesis testing.',
          whyItMatters: 'Statistical intuition prevents overfitting small noisy datasets and misinterpreting model metrics.',
          prerequisites: [],
          skills: ['Probability & Statistics', 'Bayesian Inference', 'Linear Algebra'],
          concepts: ['Bayes theorem & conjugate priors', 'Central Limit Theorem & bootstrapping', 'Hypothesis testing & multiple-testing FDR'],
          resources: [
            { title: 'MIT OCW Probability & Statistics', type: 'course', url: 'https://ocw.mit.edu/' },
            { title: 'NIST Statistics Handbook', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
          ],
          practiceIdeas: ['Implement bootstrap confidence intervals and permutation hypothesis tests from scratch in NumPy']
        },
        {
          id: 'ds-sql-eda',
          title: 'SQL Analytics & Exploratory Data Analysis',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Extract training datasets via SQL window functions/CTEs without temporal target leakage, and run rigorous Pandas/Seaborn EDA.',
          whyItMatters: 'Data scientists spend 60%+ of project time querying, joining, and validating point-in-time feature tables.',
          prerequisites: [],
          skills: ['SQL', 'Pandas', 'Point-in-Time EDA'],
          concepts: ['Point-in-time join correctness', 'Missingness mechanisms (MCAR/MAR/MNAR)', 'Outlier & distribution diagnostics'],
          resources: [{ title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Write a point-in-time SQL feature query computing 30-day rolling user spend prior to each transaction']
        }
      ]
    },
    {
      level: 2,
      title: 'Feature Engineering & Classical Machine Learning',
      description: 'Leakage-free pipelines, GLMs, tree ensembles, and unsupervised learning',
      topics: [
        {
          id: 'ds-feature-engineering',
          title: 'Feature Engineering, Encoding & Leakage Prevention',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build reproducible scikit-learn Pipelines with out-of-fold target encoding, temporal/group splits, and interaction features.',
          whyItMatters: 'Clean domain features (ratios, rolling lags, aggregations) beat hyperparameter tuning every time.',
          prerequisites: ['ds-math-stats', 'ds-sql-eda'],
          skills: ['Feature Engineering', 'Scikit-Learn Pipelines', 'Leakage Prevention'],
          concepts: ['Temporal & GroupKFold splits', 'Out-of-fold target encoding', 'Collinearity & VIF checks'],
          resources: [{ title: 'Scikit-Learn Preprocessing Docs', type: 'documentation', url: 'https://scikit-learn.org/stable/' }],
          practiceIdeas: ['Build a GroupKFold feature pipeline ensuring zero user-ID leakage between train and validation folds']
        },
        {
          id: 'ds-supervised-ml',
          title: 'Supervised ML: GLMs, Trees, Random Forests & Gradient Boosting',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Understand regularized regression (Ridge/Lasso), logistic regression, SVM, Random Forests, XGBoost, and LightGBM.',
          whyItMatters: 'Choosing interpretable GLMs vs high-accuracy gradient boosted trees is a daily decision-science tradeoff.',
          prerequisites: ['ds-feature-engineering'],
          skills: ['XGBoost / LightGBM', 'Scikit-Learn', 'GLMs'],
          concepts: ['L1 sparsity vs L2 shrinkage', 'Bagging vs gradient boosting', 'Tree depth, learning rate & early stopping'],
          resources: [{ title: 'Scikit-Learn User Guide', type: 'documentation', url: 'https://scikit-learn.org/stable/user_guide.html' }],
          practiceIdeas: ['Benchmark Ridge/Logistic baseline vs LightGBM/XGBoost on a real imbalanced tabular dataset']
        },
        {
          id: 'ds-unsupervised-recsys',
          title: 'Clustering, Dimensionality Reduction & Recommender Basics',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Apply k-means, GMM, HDBSCAN, PCA/UMAP, and collaborative filtering / matrix factorization for segmentation and recommendations.',
          whyItMatters: 'Customer segmentation and ranking/recommendations are core commercial data science applications.',
          prerequisites: ['ds-feature-engineering'],
          skills: ['Clustering', 'PCA / UMAP', 'Recommenders'],
          concepts: ['GMM soft clustering & BIC', 'PCA reconstruction & variance', 'Matrix factorization & NDCG@K'],
          resources: [{ title: 'Scikit-Learn Unsupervised Learning', type: 'documentation', url: 'https://scikit-learn.org/stable/unsupervised_learning.html' }],
          practiceIdeas: ['Build an implicit-feedback SVD/ALS product recommender evaluated with Precision@10 and NDCG@10']
        }
      ]
    },
    {
      level: 3,
      title: 'Model Evaluation, Calibration & Explainability',
      description: 'Cross-validation, cost-sensitive thresholds, probability calibration, and SHAP',
      topics: [
        {
          id: 'ds-model-evaluation',
          title: 'Model Evaluation, Probability Calibration & SHAP Explainability',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Optimize threshold selection via expected-value profit curves, calibrate probabilities (Platt/isotonic, Brier score), and explain predictions with SHAP.',
          whyItMatters: 'Tree ensembles output uncalibrated scores; risk, pricing, and medical models require calibrated true probabilities.',
          prerequisites: ['ds-supervised-ml'],
          skills: ['Model Evaluation', 'Probability Calibration', 'SHAP'],
          concepts: ['PR-AUC vs ROC-AUC vs Brier score', 'Isotonic & Platt calibration', 'SHAP additive feature attributions'],
          resources: [{ title: 'Scikit-Learn Calibration & Metrics', type: 'documentation', url: 'https://scikit-learn.org/stable/modules/calibration.html' }],
          practiceIdeas: ['Calibrate an XGBoost classifier with isotonic regression and plot reliability + profit-threshold curves']
        },
        {
          id: 'ds-time-series',
          title: 'Time-Series Forecasting & Anomaly Detection',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Build SARIMAX, gradient-boosted lag-feature forecasters, and anomaly detectors using strict expanding-window backtesting.',
          whyItMatters: 'Random k-fold CV leaks future data in time series—expanding-window validation is mandatory.',
          prerequisites: ['ds-supervised-ml'],
          skills: ['Time-Series Forecasting', 'Lag Features', 'Backtesting'],
          concepts: ['Stationarity & ACF/PACF', 'Expanding-window cross-validation', 'Recursive vs direct multi-horizon lags'],
          resources: [{ title: 'Statsmodels Time Series Docs', type: 'documentation', url: 'https://www.statsmodels.org/stable/tsa.html' }],
          practiceIdeas: ['Compare SARIMA vs LightGBM lag-feature forecasting across 5 expanding backtest folds']
        }
      ]
    },
    {
      level: 4,
      title: 'Experimentation & Causal Inference',
      description: 'A/B testing, CUPED variance reduction, uplift modeling, and causal graphs',
      topics: [
        {
          id: 'ds-experimentation-ab',
          title: 'Online Experimentation, Sequential Testing & CUPED',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design randomized controlled experiments with power analysis, CUPED variance reduction, cluster randomization, and multiple-testing correction.',
          whyItMatters: 'CUPED cuts experiment runtime by 30–50% at companies like Booking, Netflix, and Swiggy.',
          prerequisites: ['ds-math-stats'],
          skills: ['A/B Testing', 'CUPED', 'Experimental Design'],
          concepts: ['MDE & statistical power', 'CUPED pre-experiment covariate adjustment', 'Cluster randomization & network interference'],
          resources: [{ title: 'NIST Experimental Design', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/pri/pri.htm' }],
          practiceIdeas: ['Implement CUPED variance reduction on a simulated A/B test in Python and measure confidence-interval shrinkage']
        },
        {
          id: 'ds-causal-inference',
          title: 'Causal Inference (DAGs, Propensity Score, DiD & Uplift)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Estimate treatment effects from observational data using Causal DAGs, Difference-in-Differences (DiD), Propensity Score Matching/IPW, and T/S-Learner uplift.',
          whyItMatters: 'When A/B tests are unethical or impossible, causal inference separates true intervention impact from selection bias.',
          prerequisites: ['ds-experimentation-ab', 'ds-supervised-ml'],
          skills: ['Causal Inference', 'Difference-in-Differences', 'Uplift Modeling'],
          concepts: ['Confounders vs colliders in DAGs', 'Propensity weighting (IPW) & DiD parallel trends', 'CATE uplift modeling for targeted promos'],
          resources: [{ title: 'MIT OCW Econometrics / Causal', type: 'course', url: 'https://ocw.mit.edu/' }],
          practiceIdeas: ['Estimate Average Treatment Effect (ATE) on an observational dataset using Propensity IPW vs naive comparison']
        }
      ]
    },
    {
      level: 5,
      title: 'Deep Learning, NLP & Generative AI',
      description: 'PyTorch neural networks, embeddings, transformers, and RAG evaluation',
      topics: [
        {
          id: 'ds-deep-learning-pytorch',
          title: 'Deep Learning & Neural Networks with PyTorch',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build tabular/vision/sequence neural networks in PyTorch with custom DataLoaders, regularization, learning-rate scheduling, and GPU/AMP training.',
          whyItMatters: 'Deep learning powers unstructured text, image, audio, and embedding-retrieval systems.',
          prerequisites: ['ds-supervised-ml'],
          skills: ['PyTorch', 'Deep Learning', 'Neural Networks'],
          concepts: ['Autograd & custom nn.Module', 'BatchNorm, Dropout & weight decay', 'Early stopping & LR schedulers'],
          resources: [{ title: 'PyTorch Official Tutorials', type: 'documentation', url: 'https://pytorch.org/tutorials/' }],
          practiceIdeas: ['Train a PyTorch entity-embedding + MLP network on mixed categorical/numeric tabular data']
        },
        {
          id: 'ds-nlp-transformers',
          title: 'NLP, Sentence Embeddings & Transformer Fine-Tuning',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Use TF-IDF baselines, dense sentence embeddings for semantic clustering/search, and fine-tune Hugging Face encoder/LLM models.',
          whyItMatters: 'Customer support tickets, reviews, and documents require rigorous NLP pipelines beyond raw prompting.',
          prerequisites: ['ds-deep-learning-pytorch'],
          skills: ['NLP', 'Transformers', 'Embeddings'],
          concepts: ['TF-IDF baseline vs fine-tuned encoder', 'Sentence-transformer semantic similarity', 'Tokenization & sequence classification'],
          resources: [{ title: 'Hugging Face NLP Course', type: 'course', url: 'https://huggingface.co/learn' }],
          practiceIdeas: ['Compare TF-IDF + LogisticRegression vs a fine-tuned DistilBERT classifier on multi-class support tickets']
        }
      ]
    },
    {
      level: 6,
      title: 'MLOps, Serving & Monitoring',
      description: 'Experiment tracking, FastAPI serving, drift detection, and shadow testing',
      topics: [
        {
          id: 'ds-mlops-deployment',
          title: 'MLOps: MLflow Tracking, FastAPI Serving & Drift Monitoring',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Log experiments in MLflow, serve versioned models behind FastAPI + Docker, and monitor prediction/feature drift (PSI/KS).',
          whyItMatters: 'Production data science requires reproducible training, clean API contracts, and post-deploy drift alerts.',
          prerequisites: ['ds-model-evaluation', 'ds-deep-learning-pytorch'],
          skills: ['MLflow', 'FastAPI', 'Drift Monitoring'],
          concepts: ['Artifact & dataset lineage', 'FastAPI Pydantic inference contract', 'PSI data drift & delayed-label monitoring'],
          resources: [{ title: 'MLflow Documentation', type: 'documentation', url: 'https://mlflow.org/docs/latest/' }],
          practiceIdeas: ['Deploy a calibrated scikit-learn/XGBoost model via FastAPI + MLflow + Docker with PSI drift logging']
        },
        {
          id: 'ds-decision-optimization',
          title: 'Operations Research & Constrained Optimization Basics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Combine ML demand/price predictions with linear/mixed-integer programming (SciPy/OR-Tools) for inventory, routing, or budget allocation.',
          whyItMatters: 'Predict-then-optimize turns ML scores into optimal business actions under real capacity constraints.',
          prerequisites: ['ds-supervised-ml'],
          skills: ['Linear Programming', 'OR-Tools', 'Decision Optimization'],
          concepts: ['Objective & linear constraints', 'Predict-then-optimize pipelines', 'Knapsack & budget allocation'],
          resources: [{ title: 'Google OR-Tools Documentation', type: 'documentation', url: 'https://developers.google.com/optimization' }],
          practiceIdeas: ['Optimize a marketing promo budget across user uplift scores subject to a fixed discount cap']
        },
        {
          id: 'ds-ethics-fairness',
          title: 'Model Fairness, Bias Auditing & Privacy',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Audit disparate impact, demographic parity vs equalized odds, proxy features, and PII minimization in credit/hiring models.',
          whyItMatters: 'Regulated fintech and healthcare models must pass fairness and explainability audits.',
          prerequisites: ['ds-model-evaluation'],
          skills: ['AI Fairness', 'Bias Auditing', 'Responsible ML'],
          concepts: ['Demographic parity vs equalized odds', 'Proxy variable leakage', 'Model cards & documentation'],
          resources: [{ title: 'Google Responsible AI Practices', type: 'documentation', url: 'https://ai.google/responsibility/responsible-ai-practices/' }],
          practiceIdeas: ['Audit a credit-scoring model across age/region subgroups for false-negative disparity']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Bootstrap & Permutation Statistical Inference Toolkit',
      difficulty: 'easy',
      description: 'Implement a clean Python statistical inference library computing bootstrap CIs, permutation p-values, CUPED variance reduction, and FDR corrections with simulation verification.',
      whyBuildIt: 'Cements probability and experimentation math without black-box shortcuts.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'SciPy', 'Matplotlib'],
      skillsLearned: ['Bootstrap Inference', 'Permutation Tests', 'CUPED'],
      features: ['Non-parametric bootstrap 95% CI', 'Exact/Monte Carlo permutation test', 'CUPED variance-reduction simulator', 'False-positive rate calibration check'],
      developmentSteps: [
        'Implement percentile and BCa bootstrap confidence intervals in NumPy',
        'Build a two-sample permutation test and verify uniform p-values under null',
        'Simulate an A/B test with correlated pre-experiment user spend',
        'Apply CUPED adjustment and measure variance & MDE reduction',
        'Verify Benjamini-Hochberg FDR across 20 simultaneous metric tests',
        'Write unit tests comparing against SciPy analytical tests'
      ],
      relatedTopicIds: ['ds-math-stats', 'ds-experimentation-ab']
    },
    {
      title: 'Calibrated Credit Risk Model with Profit-Curve & SHAP Explainability',
      difficulty: 'easy',
      description: 'Build a leakage-free credit-default model using Group/Stratified CV, isotonic probability calibration, expected-profit threshold tuning, and SHAP explanations.',
      whyBuildIt: 'Demonstrates business-aligned ML evaluation beyond raw accuracy or ROC-AUC.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'Scikit-Learn', 'XGBoost', 'SHAP'],
      skillsLearned: ['Probability Calibration', 'Cost-Sensitive Thresholds', 'SHAP'],
      features: ['Leakage-free ColumnTransformer pipeline', 'Reliability diagram & Brier score', 'Expected-profit optimal cutoff', 'Per-applicant SHAP reason codes'],
      developmentSteps: [
        'Split dataset cleanly and build out-of-fold preprocessing pipeline',
        'Train Logistic Regression and XGBoost classifiers',
        'Evaluate Brier score and calibrate predicted probabilities with CalibratedClassifierCV',
        'Define false-positive vs false-negative business cost matrix to pick optimal probability cutoff',
        'Generate global and local SHAP waterfall reason codes',
        'Audit subgroup false-negative parity'
      ],
      relatedTopicIds: ['ds-feature-engineering', 'ds-supervised-ml', 'ds-model-evaluation']
    },
    {
      title: 'Retail Demand Time-Series Forecaster & Inventory Optimizer',
      difficulty: 'medium',
      description: 'Predict weekly SKU demand using expanding-window LightGBM lag/rolling features, then feed forecasts + uncertainty quantiles into a safety-stock optimizer.',
      whyBuildIt: 'Combines time-series ML backtesting with real operations-research decision optimization.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'LightGBM', 'Statsmodels', 'SciPy / OR-Tools'],
      skillsLearned: ['Expanding-Window Backtesting', 'Lag Feature Engineering', 'Predict-then-Optimize'],
      features: ['Zero-leakage lag & rolling features', '5-fold expanding-window backtest', 'Quantile (P10/P50/P90) demand intervals', 'Newsvendor / LP inventory order optimizer'],
      developmentSteps: [
        'Construct calendar, lag, and rolling-mean features strictly from past timestamps',
        'Implement 5-fold expanding-window temporal cross-validation',
        'Compare seasonal naive baseline, SARIMA, and LightGBM quantile regressors',
        'Evaluate WAPE, RMSE, and quantile pinball loss across folds',
        'Feed P50/P90 forecasts into a constrained inventory allocation optimizer',
        'Quantify stockout and holding-cost savings vs naive moving average'
      ],
      relatedTopicIds: ['ds-time-series', 'ds-decision-optimization']
    },
    {
      title: 'Causal Uplift Modeling for Targeted Retention Campaigns',
      difficulty: 'medium',
      description: 'Estimate individual Conditional Average Treatment Effects (CATE) using S/T/X-Learners on promo-campaign data to target "Persuadables" and skip "Sure Things".',
      whyBuildIt: 'Uplift modeling and causal ML are high-impact differentiators in FinTech/E-Commerce Data Science.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'Scikit-Learn', 'Causal ML', 'Qini Curves'],
      skillsLearned: ['Causal DAGs', 'CATE Uplift Modeling', 'Qini Evaluation'],
      features: ['Propensity-score balance check', 'T-Learner & X-Learner CATE estimators', 'Qini / Uplift-at-top-K curves', 'Budget-constrained targeting ROI'],
      developmentSteps: [
        'Explore treatment vs control balance and check propensity score overlap',
        'Implement T-Learner and X-Learner CATE uplift estimators using tree ensembles',
        'Evaluate models using Qini curves and AUUC (Area Under Uplift Curve)',
        'Compare random targeting vs churn-score targeting vs true uplift targeting',
        'Optimize discount allocation under a fixed campaign budget',
        'Document causal assumptions (unconfoundedness, positivity)'
      ],
      relatedTopicIds: ['ds-causal-inference', 'ds-experimentation-ab']
    },
    {
      title: 'Production NLP Ticket Triage & Drift-Monitored Inference Service',
      difficulty: 'hard',
      description: 'Benchmark TF-IDF vs fine-tuned Transformer text classification, track runs in MLflow, serve via FastAPI + Docker, and log PSI/embedding drift metrics.',
      whyBuildIt: 'Unites NLP modeling, disciplined baseline comparison, and production MLOps.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'PyTorch', 'Hugging Face', 'MLflow', 'FastAPI', 'Docker'],
      skillsLearned: ['NLP Benchmarking', 'MLflow Registry', 'Drift Monitoring'],
      features: ['TF-IDF baseline vs Transformer comparison', 'MLflow model registry & metrics', 'FastAPI batch/single inference endpoint', 'PSI confidence & token-length drift monitor'],
      developmentSteps: [
        'Build a fast TF-IDF + LogisticRegression baseline and log macro-F1 to MLflow',
        'Fine-tune a compact Transformer encoder (DistilBERT/MiniLM) in PyTorch',
        'Compare macro-F1, calibration, and CPU inference latency (ms/doc)',
        'Wrap the winning model in a FastAPI service with Pydantic validation and Dockerfile',
        'Implement a drift endpoint computing PSI on predicted confidence and input length',
        'Write integration tests verifying API contract and latency budget'
      ],
      relatedTopicIds: ['ds-deep-learning-pytorch', 'ds-nlp-transformers', 'ds-mlops-deployment']
    }
  ],
  interviewPreparation: [
    'Why is random k-fold cross-validation invalid for time-series or grouped user datasets?',
    'Explain why tree ensembles (XGBoost) often produce uncalibrated probabilities and how to calibrate them.',
    'How does CUPED reduce variance in online A/B tests without biasing the treatment effect?',
    'Explain the difference between predicting churn (P(Y|X)) vs predicting uplift (P(Y|X, T=1) - P(Y|X, T=0)).',
    'Walk through how L1 (Lasso) induces sparsity while L2 (Ridge) shrinks correlated features smoothly.',
    'Explain Precision@K, Recall@K, and NDCG in ranking/recommender evaluation.',
    'Once a model is deployed, how do you monitor performance if ground-truth labels arrive 30 days late?'
  ],
  recommendedResources: [
    { title: 'Scikit-Learn User Guide', type: 'documentation', url: 'https://scikit-learn.org/stable/user_guide.html' },
    { title: 'PyTorch Official Tutorials', type: 'documentation', url: 'https://pytorch.org/tutorials/' },
    { title: 'MIT OCW Probability & Statistics', type: 'course', url: 'https://ocw.mit.edu/' },
    { title: 'MLflow Official Documentation', type: 'documentation', url: 'https://mlflow.org/docs/latest/' }
  ]
};
