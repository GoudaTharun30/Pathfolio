/**
 * Pathfolio Resume Template Registry
 *
 * Template layouts, names, and structural designs adapted from Reactive Resume
 * (https://github.com/reactive-resume/reactive-resume)
 * MIT License — Copyright (c) 2026 Amruth Pillai
 */

export const RESUME_TEMPLATES = [
  {
    id: 'azurill',
    name: 'Azurill',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'full-width',
    atsSafe: false,
    defaultAccent: '#0d9488',
    styleTag: 'Timeline Two-Column',
    description: 'Centered header above a two-column layout with vertical timeline markers.'
  },
  {
    id: 'bronzor',
    name: 'Bronzor',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#475569',
    styleTag: 'Minimal Ruled',
    description: 'Clean single-column layout with crisp top section rules and centered header.'
  },
  {
    id: 'chikorita',
    name: 'Chikorita',
    columns: 2,
    sidebarSide: 'right',
    headerPlacement: 'main-only',
    atsSafe: false,
    defaultAccent: '#16a34a',
    styleTag: 'Right Accent Sidebar',
    description: 'Main column on the left paired with a full-height colored right sidebar.'
  },
  {
    id: 'ditgar',
    name: 'Ditgar',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'sidebar-only',
    atsSafe: false,
    defaultAccent: '#0284c7',
    styleTag: 'Tinted Dual-Tone',
    description: 'Solid accent header inside a tinted left sidebar with structured main column.'
  },
  {
    id: 'ditto',
    name: 'Ditto',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'full-width',
    atsSafe: false,
    defaultAccent: '#2563eb',
    styleTag: 'Bold Header Band',
    description: 'Full-width solid accent header banner above a two-column body.'
  },
  {
    id: 'gengar',
    name: 'Gengar',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'sidebar-only',
    atsSafe: false,
    defaultAccent: '#4f46e5',
    styleTag: 'Modern Sidebar Block',
    description: 'High-contrast accent header block in the left sidebar with tinted sections.'
  },
  {
    id: 'glalie',
    name: 'Glalie',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'sidebar-only',
    atsSafe: false,
    defaultAccent: '#0ea5e9',
    styleTag: 'Soft Tint Sidebar',
    description: 'Soft tinted left sidebar with centered identity and crisp white main area.'
  },
  {
    id: 'kakuna',
    name: 'Kakuna',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#ca8a04',
    styleTag: 'Centered Classic',
    description: 'Centered header and centered underlined section headings in one column.'
  },
  {
    id: 'lapras',
    name: 'Lapras',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#0369a1',
    styleTag: 'Boxed Cards',
    description: 'Framed section cards with floating notch headings for clear visual separation.'
  },
  {
    id: 'leafish',
    name: 'Leafish',
    columns: 2,
    sidebarSide: 'right',
    headerPlacement: 'full-width',
    atsSafe: false,
    defaultAccent: '#15803d',
    styleTag: 'Two-Tone Header',
    description: 'Soft tinted intro band and contact bar above a right-sidebar layout.'
  },
  {
    id: 'meowth',
    name: 'Meowth',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#b45309',
    styleTag: 'Clean Executive',
    description: 'Left-aligned header with right-aligned monogram and underlined sections.'
  },
  {
    id: 'onyx',
    name: 'Onyx',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#1e293b',
    styleTag: 'ATS Standard',
    description: 'Sharp, recruiter-favorite single-column layout with strong hierarchy.'
  },
  {
    id: 'persian',
    name: 'Persian',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#334155',
    styleTag: 'Academic & Formal',
    description: 'Centered formal header with fine horizontal rules and no photo clutter.'
  },
  {
    id: 'pikachu',
    name: 'Pikachu',
    columns: 2,
    sidebarSide: 'left',
    headerPlacement: 'main-only',
    atsSafe: false,
    defaultAccent: '#d97706',
    styleTag: 'Monogram Sidebar',
    description: 'Left sidebar with bold accent badge and main-column header banner.'
  },
  {
    id: 'porygon',
    name: 'Porygon',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#7c3aed',
    styleTag: 'Structured Grid',
    description: 'Framed header box with full-width solid accent section banners.'
  },
  {
    id: 'rhyhorn',
    name: 'Rhyhorn',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#0f766e',
    styleTag: 'Technical Compact',
    description: 'Left-aligned header with inline dot-separated contacts and crisp dividers.'
  },
  {
    id: 'scizor',
    name: 'Scizor',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#dc2626',
    styleTag: 'Top Accent Bar',
    description: 'Bold top accent bar with structured name rule and clean section dividers.'
  },
  {
    id: 'smeargle',
    name: 'Smeargle',
    columns: 1,
    sidebarSide: null,
    headerPlacement: 'full-width',
    atsSafe: true,
    defaultAccent: '#2563eb',
    styleTag: 'Editorial Minimal',
    description: 'Editorial typography with headline kicker above a prominent name.'
  }
];

const LEGACY_TEMPLATE_MAP = {
  'software-developer': 'onyx',
  classic: 'persian',
  modern: 'ditto',
  minimal: 'bronzor',
  professional: 'azurill'
};

export const ResumeTemplateRegistry = {
  getAll() {
    return RESUME_TEMPLATES;
  },

  normalizeId(templateId) {
    if (!templateId) return 'onyx';
    const lower = String(templateId).toLowerCase().trim();
    if (LEGACY_TEMPLATE_MAP[lower]) return LEGACY_TEMPLATE_MAP[lower];
    const exists = RESUME_TEMPLATES.some(t => t.id === lower);
    return exists ? lower : 'onyx';
  },

  getById(templateId) {
    const id = this.normalizeId(templateId);
    return RESUME_TEMPLATES.find(t => t.id === id) || RESUME_TEMPLATES[0];
  },

  getCategoryCounts(templates = RESUME_TEMPLATES) {
    return {
      all: templates.length,
      oneColumn: templates.filter(t => t.columns === 1).length,
      twoColumn: templates.filter(t => t.columns === 2).length,
      atsSafe: templates.filter(t => t.atsSafe).length
    };
  },

  filter({ category = 'all', search = '' } = {}) {
    const query = String(search || '').trim().toLowerCase();
    return RESUME_TEMPLATES.filter(tpl => {
      if (category === 'one-column' && tpl.columns !== 1) return false;
      if (category === 'two-column' && tpl.columns !== 2) return false;
      if (category === 'ats-safe' && !tpl.atsSafe) return false;
      if (query) {
        const hay = `${tpl.name} ${tpl.styleTag} ${tpl.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }
};
