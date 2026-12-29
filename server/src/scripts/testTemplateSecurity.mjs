import assert from 'node:assert/strict';
import { TemplateRenderers } from '../../../client/src/utils/templateRenderers.js';
import { escapeHtml, safeUrl, safeColor } from '../../../client/src/utils/escapeHtml.js';

const hostileProfile = {
  basicInfo: {
    fullName: '<img src=x onerror=alert(1)>',
    email: 'evil"onclick="alert(1)@example.com',
    phone: '<script>alert(2)</script>',
    location: '"><svg onload=alert(3)>',
    aboutMe: '<iframe src="javascript:alert(4)"></iframe>'
  },
  skills: ['<script>alert(5)</script>', 'React"onmouseover="alert(6)'],
  links: {
    github: 'javascript:alert(7)',
    linkedin: 'data:text/html,<script>alert(8)</script>'
  },
  projects: [
    {
      name: '<img src=x onerror=alert(9)>',
      role: '<b>Lead</b>',
      description: '<script>alert(10)</script>',
      technologies: ['<svg onload=alert(11)>'],
      githubUrl: 'javascript:alert(12)',
      liveUrl: 'vbscript:msgbox(13)'
    }
  ],
  experience: [
    {
      role: '<script>alert(14)</script>',
      company: '<img src=x onerror=alert(15)>',
      startDate: '2025<script>',
      endDate: '2026</script>',
      description: '<svg onload=alert(16)>'
    }
  ],
  education: [
    {
      degree: '<script>alert(17)</script>',
      branch: '<img src=x>',
      startYear: '2020<',
      endYear: '2024>',
      institution: '<b onmouseover=alert(18)>Uni</b>',
      cgpa: '9.0<script>'
    }
  ]
};

const hostileConfig = {
  customHeroHeadline: '<img src=x onerror=alert(19)>',
  accentColor: '#6366f1; background: url(javascript:alert(20))',
  fontStyle: 'Inter; }</style><script>alert(21)</script>'
};

const portfolioHtml = TemplateRenderers.renderPortfolioHTML('developer', hostileProfile, hostileConfig);
assert.ok(!portfolioHtml.includes('<img '), 'Portfolio HTML must escape <img> tags');
assert.ok(!portfolioHtml.includes('<script>'), 'Portfolio HTML must escape <script> tags');
assert.ok(!portfolioHtml.includes('<svg '), 'Portfolio HTML must escape <svg> tags');
assert.ok(!portfolioHtml.includes('<iframe'), 'Portfolio HTML must escape <iframe> tags');
assert.ok(!portfolioHtml.includes('href="javascript:'), 'Portfolio HTML must block javascript: URLs');
assert.ok(!portfolioHtml.includes('href="data:text/html'), 'Portfolio HTML must block data: URLs');
assert.ok(!portfolioHtml.includes('href="vbscript:'), 'Portfolio HTML must block vbscript: URLs');
assert.ok(!portfolioHtml.includes('background: url'), 'Portfolio HTML must reject invalid accentColor');
assert.ok(portfolioHtml.includes('&lt;img src=x onerror=alert(1)&gt;'), 'Portfolio HTML must include escaped name');
assert.ok(portfolioHtml.includes('#6366f1'), 'Portfolio HTML must fall back to default accentColor');

const resumeHtml = TemplateRenderers.renderResumeHTML('onyx', hostileProfile, hostileConfig);
assert.ok(!resumeHtml.includes('<img '), 'Resume HTML must escape <img> tags');
assert.ok(!resumeHtml.includes('<script>'), 'Resume HTML must escape <script> tags');
assert.ok(!resumeHtml.includes('<svg '), 'Resume HTML must escape <svg> tags');
assert.ok(!resumeHtml.includes('<iframe'), 'Resume HTML must escape <iframe> tags');
assert.ok(!resumeHtml.includes('background: url'), 'Resume HTML must reject invalid accentColor');
assert.ok(!resumeHtml.includes('Inter; }'), 'Resume HTML must reject invalid fontStyle');

assert.equal(safeUrl('javascript:alert(1)'), '#');
assert.equal(safeUrl('https://github.com/user'), 'https://github.com/user');
assert.equal(safeColor('red" onclick="alert(1)', '#000000'), '#000000');
assert.equal(safeColor('#abc123', '#000000'), '#abc123');
assert.equal(escapeHtml('<script>'), '&lt;script&gt;');

console.log('✅ All template security XSS & URL sanitization checks passed!');
