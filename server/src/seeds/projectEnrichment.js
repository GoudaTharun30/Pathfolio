/**
 * Domain-aware enrichment for roadmap-derived ProjectRecommendation documents.
 * Supplies concrete deliverables, evaluationCriteria, tools, estimatedCost,
 * hardwareNeeded, extensions, and verified HTTPS documentation resources
 * tailored to each engineering discipline (Civil, Mechanical, Electrical/EV,
 * VLSI/Embedded, Software/Cloud/AI).
 */

function classifyDomain(roadmap) {
  const slug = String(roadmap?.slug || '').toLowerCase();
  const cat = String(roadmap?.category || '').toLowerCase();

  if (/civil|structural|construction|bim|geotech|transportation|water/.test(slug) || cat.includes('civil')) {
    return 'civil';
  }
  if (/vlsi|rtl|asic|fpga|embedded|firmware|pcb|hardware|iot/.test(slug)) {
    return 'vlsi_embedded';
  }
  if (/power|ev-|battery|renewable|electrical|grid|control-systems/.test(slug) || cat.includes('electrical')) {
    return 'electrical';
  }
  if (/mechanical|cae|cad|cfd|robotics|mechatronics|manufacturing|automotive|aerospace/.test(slug) || cat.includes('mechanical')) {
    return 'mechanical';
  }
  if (/ai|ml|data|mlops|llm|nlp|computer-vision/.test(slug)) {
    return 'ai_data';
  }
  return 'software';
}

const DOMAIN_DEFAULTS = {
  civil: {
    deliverables: (p) => [
      `Design calculation sheet & load summary PDF for "${p.title}"`,
      'Annotated CAD / BIM drawings or structural model files with member schedules',
      'Technical engineering report referencing governing code clauses (IS 456 / IS 800 / ACI / Eurocode)'
    ],
    evaluationCriteria: (p) => [
      `All load combinations, safety factors, and serviceability checks (deflection/drift) are documented for ${p.title}`,
      'Drawings and model geometry match calculation assumptions without unit inconsistencies',
      'Report justifies material grades, boundary conditions, and design trade-offs clearly'
    ],
    estimatedCost: 'Free',
    resources: [
      { title: 'NPTEL Civil Engineering Courseware', type: 'guide', url: 'https://nptel.ac.in/course.html' },
      { title: 'NIST Engineering Statistics & Design Handbook', type: 'docs', url: 'https://www.itl.nist.gov/div898/handbook/' }
    ]
  },
  vlsi_embedded: {
    deliverables: (p) => [
      `Synthesizable RTL / firmware source repository for "${p.title}"`,
      'Self-checking testbench or hardware bench-test log with waveform / logic-analyzer screenshots',
      'Pinout / schematic diagram and resource-utilization or timing summary report'
    ],
    evaluationCriteria: (p) => [
      `Simulation waveforms or hardware measurements verify functional correctness across edge cases for ${p.title}`,
      'No inferred latches (RTL) or blocking delays in critical ISRs (firmware)',
      'Timing, power, or memory budget is measured and documented clearly in the README'
    ],
    estimatedCost: (p) => (/pcb|hardware|iot|embedded|fpga/.test((p.slug || '') + ' ' + (p.title || '').toLowerCase()) ? '₹500–2,000' : 'Free'),
    resources: [
      { title: 'ASIC World: Verilog & Digital Design Tutorials', type: 'docs', url: 'https://www.asic-world.com/verilog/veritut.html' },
      { title: 'STM32 / ARM Cortex-M Documentation', type: 'docs', url: 'https://developer.arm.com/documentation' }
    ]
  },
  electrical: {
    deliverables: (p) => [
      `Circuit schematic / Simulink or power-flow model files for "${p.title}"`,
      'Simulation plots (transient response, THD, efficiency, or bus voltage profile) with parameter table',
      'Engineering design note detailing protection, thermal limits, and component ratings'
    ],
    evaluationCriteria: (p) => [
      `Steady-state and transient waveforms meet target stability and efficiency bounds for ${p.title}`,
      'Component voltage/current ratings include appropriate safety margins',
      'Protection/fault scenarios are simulated and documented with clear assumptions'
    ],
    estimatedCost: (p) => (/hardware|battery|pcb|inverter|solar/.test((p.title || '').toLowerCase()) ? '₹500–2,000' : 'Free'),
    resources: [
      { title: 'IEEE Power & Energy Resources', type: 'docs', url: 'https://resourcecenter.ieee-pes.org/' },
      { title: 'NREL System Advisor & Energy Reference Docs', type: 'docs', url: 'https://sam.nrel.gov/documentation.html' }
    ]
  },
  mechanical: {
    deliverables: (p) => [
      `Parametric 3D CAD assembly / FEA-CFD mesh & solver setup files for "${p.title}"`,
      'Mesh-independence / convergence plot and stress, thermal, or flow contour screenshots',
      'Engineering summary report comparing analytical hand calculations against simulation results'
    ],
    evaluationCriteria: (p) => [
      `Boundary conditions, material properties, and mesh quality metrics are justified for ${p.title}`,
      'Factor of safety and peak stress/deformation values are verified against analytical estimates',
      'CAD drawings follow GD&T conventions with clear tolerances and bill of materials'
    ],
    estimatedCost: 'Free',
    resources: [
      { title: 'MIT OpenCourseWare: Mechanical Engineering', type: 'guide', url: 'https://ocw.mit.edu/courses/mechanical-engineering/' },
      { title: 'NIST Material & Engineering Reference', type: 'docs', url: 'https://www.nist.gov/' }
    ]
  },
  ai_data: {
    deliverables: (p) => [
      `Reproducible GitHub repository (clean pipeline scripts, requirements/lockfile, seed config) for "${p.title}"`,
      'Evaluation report comparing baseline vs tuned model/pipeline metrics on held-out test data',
      'Interactive demo app or API endpoint with sample inference/query outputs'
    ],
    evaluationCriteria: (p) => [
      `No data leakage between train/validation/test splits; baseline comparison is reported for ${p.title}`,
      'Error analysis documents failure modes and latency/memory trade-offs',
      'Pipeline runs end-to-end from raw/sample dataset with a single documented command'
    ],
    estimatedCost: 'Free',
    resources: [
      { title: 'scikit-learn User Guide', type: 'docs', url: 'https://scikit-learn.org/stable/user_guide.html' },
      { title: 'PyTorch Official Tutorials', type: 'docs', url: 'https://pytorch.org/tutorials/' }
    ]
  },
  software: {
    deliverables: (p) => [
      `Public GitHub repository with clean commit history and setup README for "${p.title}"`,
      'Automated test suite covering core workflows and edge cases',
      'Live deployed URL or containerized demo recording'
    ],
    evaluationCriteria: (p) => [
      `Core features work end-to-end with clear error handling and input validation for ${p.title}`,
      'Code is modular, free of hardcoded secrets, and passes automated tests',
      'README documents architecture, local setup, and key engineering trade-offs'
    ],
    estimatedCost: 'Free',
    resources: [
      { title: 'MDN Web Docs', type: 'docs', url: 'https://developer.mozilla.org/en-US/' },
      { title: 'The Twelve-Factor App Methodology', type: 'guide', url: 'https://12factor.net/' }
    ]
  }
};

function enrichProjectDoc(doc, roadmap) {
  const domain = classifyDomain(roadmap);
  const defaults = DOMAIN_DEFAULTS[domain] || DOMAIN_DEFAULTS.software;

  const deliverables = Array.isArray(doc.deliverables) && doc.deliverables.length >= 2
    ? doc.deliverables
    : defaults.deliverables(doc);

  const evaluationCriteria = Array.isArray(doc.evaluationCriteria) && doc.evaluationCriteria.length >= 3
    ? doc.evaluationCriteria
    : defaults.evaluationCriteria(doc);

  const estimatedCost = doc.estimatedCost || (typeof defaults.estimatedCost === 'function' ? defaults.estimatedCost(doc) : defaults.estimatedCost);

  const extensions = Array.isArray(doc.extensions) && doc.extensions.length
    ? doc.extensions
    : [
        `Benchmark performance or accuracy improvements over a baseline implementation of ${doc.title}`,
        'Add automated regression checks and exportable summary reports for portfolio review'
      ];

  const resources = Array.isArray(doc.resources) && doc.resources.length
    ? doc.resources
    : defaults.resources;

  const tools = Array.isArray(doc.tools) && doc.tools.length
    ? doc.tools
    : (doc.technologies || []).slice(0, 4);

  return {
    ...doc,
    tools,
    estimatedCost,
    deliverables,
    evaluationCriteria,
    extensions,
    resources,
    tags: Array.isArray(doc.tags) && doc.tags.length ? doc.tags : [roadmap.category, doc.difficulty].filter(Boolean),
    version: doc.version || 2
  };
}

module.exports = {
  classifyDomain,
  enrichProjectDoc
};
