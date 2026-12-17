module.exports = {
  slug: 'biomedical-engineer',
  title: 'Biomedical & Medical Devices Engineer',
  category: 'Biomedical & Healthcare',
  branches: ['Biomedical', 'ECE', 'EEE'],
  description: 'Design medical instrumentation, biosignal processing pipelines (ECG/EEG/PPG), medical imaging workflows, wearable health devices, and IEC 60601 / ISO 13485 compliant systems.',
  requiredSkills: [
    'Anatomy, Physiology & Bioelectricity',
    'Biosignal Acquisition & Analog Front-Ends',
    'Biomedical DSP (ECG / EEG / PPG Filtering)',
    'Medical Imaging (DICOM, CT, MRI, Ultrasound)',
    'Biomechanics & Biomaterials',
    'Embedded Medical Firmware & Wearables',
    'IEC 60601 Electrical Safety',
    'ISO 13485 & CDSCO / FDA Regulatory'
  ],
  tags: ['hardware', 'research', 'healthcare', 'safety-critical', 'data'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Biomedical Instrumentation / Hardware Engineer',
      'Biosignal & Medical AI Engineer',
      'Medical Device R&D / Validation Engineer',
      'Clinical & Regulatory Affairs Engineer'
    ],
    certifications: [
      'NPTEL Biomedical Signal Processing & Medical Devices',
      'ISO 13485:2016 Medical Device QMS Awareness',
      'IEC 62304 / IEC 60601 Medical Device Compliance Training'
    ],
    typicalEmployers: [
      'Global MedTech R&D Centers (GE HealthCare, Philips Healthcare, Siemens Healthineers, Medtronic, Stryker)',
      'Indian MedTech & Diagnostics (BPL Medical, Trivitron, Agappe, Dozee, Qure.ai, Niramai)',
      'Hospitals & Clinical Engineering Teams (Apollo, Manipal, AIIMS Bioengineering)'
    ],
    entryRoute: 'Combine electronics/DSP/Python skills with physiological understanding; build reproducible ECG/PPG Pan-Tompkins or DICOM/wearable projects and learn ISO 13485/IEC 60601 safety rules.',
    futureOutlook: 'AI-assisted radiology, continuous contactless patient monitoring, and India’s indigenous MedTech manufacturing push are expanding roles for engineers fluent in both hardware/DSP and regulatory rigor.'
  },
  levels: [
    {
      level: 1,
      title: 'Physiology, Bioelectricity & Sensors',
      description: 'Action potentials, biopotential electrodes, and physiological transducers.',
      topics: [
        {
          id: 'bme-physiology-bio',
          title: 'Physiological Systems & Bioelectric Potentials',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Understand membrane Nernst/resting potentials, cardiac ECG P-QRS-T waveforms, EEG frequency bands, and respiratory/hemodynamic mechanics.',
          whyItMatters: 'You cannot filter noise or detect arrhythmias without knowing the true physiological bandwidth and morphology.',
          prerequisites: [],
          skills: ['Bioelectricity', 'Cardiac Physiology', 'ECG / EEG Morphology'],
          concepts: ['Action potential depolarization', 'ECG 12-lead Einthoven triangle', 'EEG delta/theta/alpha/beta bands'],
          resources: [
            { title: 'NPTEL Biomedical Instrumentation', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'PhysioNet Open Physiological Data', type: 'documentation', url: 'https://physionet.org/' }
          ],
          practiceIdeas: ['Inspect a real PhysioNet MIT-BIH ECG record and annotate P, QRS, and T waves in Python']
        },
        {
          id: 'bme-sensors-electrodes',
          title: 'Biopotential Electrodes & Physiological Transducers',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Model Ag/AgCl electrode-skin half-cell impedance, motion artifacts, optical PPG pulse oximetry (Beer-Lambert), and strain/pressure transducers.',
          whyItMatters: 'Motion artifacts and high skin-electrode impedance overwhelm microvolt biopotentials before amplification.',
          prerequisites: [],
          skills: ['Ag/AgCl Electrodes', 'PPG Pulse Oximetry', 'Medical Sensors'],
          concepts: ['Electrode-skin impedance model', 'Red/IR Beer-Lambert SpO2 ratio', 'Piezoelectric & strain-gauge blood pressure'],
          resources: [
            { title: 'Analog Devices Healthcare & Biopotential', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Derive the Red/IR modulation ratio R for SpO2 estimation from dual-wavelength PPG signals']
        }
      ]
    },
    {
      level: 2,
      title: 'Medical Instrumentation & Analog Front-Ends',
      description: 'Instrumentation amplifiers, driven-right-leg, isolation, and AFE ICs.',
      topics: [
        {
          id: 'bme-afe-amplifiers',
          title: 'Instrumentation Amplifiers, CMRR & Driven-Right-Leg (DRL)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design high-CMRR (>100 dB) 3-op-amp instrumentation amplifiers, AC-coupled DC-offset rejection, and Driven-Right-Leg common-mode cancellation.',
          whyItMatters: '50/60 Hz mains interference is 1000x larger than a 1 mV ECG signal; high CMRR and DRL are essential.',
          prerequisites: ['bme-physiology-bio', 'bme-sensors-electrodes'],
          skills: ['Instrumentation Amplifiers', 'CMRR', 'DRL Circuit'],
          concepts: ['3-op-amp INA CMRR', 'Driven-Right-Leg (DRL) feedback', 'Defibrillator & ESD input clamping'],
          resources: [
            { title: 'TI Medical & Healthcare AFEs', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Simulate a 3-op-amp INA + 0.5–40 Hz bandpass filter rejecting 50 Hz common-mode mains hum']
        },
        {
          id: 'bme-safety-60601',
          title: 'Medical Electrical Safety (IEC 60601-1) & Isolation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Apply IEC 60601-1 microshock/macroshock limits (Type B, BF, CF), 2×MOPP patient isolation barriers, and leakage current testing.',
          whyItMatters: 'Even 10–50 microamps through a cardiac catheter (microshock) can trigger ventricular fibrillation.',
          prerequisites: ['bme-afe-amplifiers'],
          skills: ['IEC 60601-1', 'Patient Isolation', 'Leakage Current'],
          concepts: ['Type B, BF & CF (<10 uA) limits', '2x MOPP vs MOOP creepage/clearance', 'Patient auxiliary & earth leakage'],
          resources: [
            { title: 'IEC Medical Equipment Standards', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Audit an ECG wearable vs bedside monitor block diagram for Type CF 2xMOPP isolation boundaries']
        }
      ]
    },
    {
      level: 3,
      title: 'Biosignal Processing & Medical AI',
      description: 'Digital filtering, QRS/HRV extraction, and clinical ML validation.',
      topics: [
        {
          id: 'bme-dsp',
          title: 'Biosignal DSP: Baseline Wander, Notch & Wavelet Filtering',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Remove 0.5 Hz baseline wander, 50/60 Hz powerline hum, and EMG muscle noise using zero-phase IIR/FIR filters and wavelets.',
          whyItMatters: 'Naive phase-distorting filters warp the ST segment and cause false myocardial-ischemia alarms.',
          prerequisites: ['bme-physiology-bio'],
          skills: ['Biosignal DSP', 'Zero-Phase Filtering', 'Noise Cancellation'],
          concepts: ['Zero-phase filtfilt vs causal IIR', '50/60 Hz notch & adaptive filtering', 'Wavelet denoising'],
          resources: [
            { title: 'SciPy Signal Processing Docs', type: 'documentation', url: 'https://docs.scipy.org/doc/scipy/reference/signal.html' }
          ],
          practiceIdeas: ['Apply zero-phase bandpass + 50 Hz notch filtering to a noisy PhysioNet ECG in Python']
        },
        {
          id: 'bme-feature-ai',
          title: 'QRS Detection, Heart-Rate Variability & Clinical ML',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Implement Pan-Tompkins QRS R-peak detection, time/frequency HRV metrics (SDNN, RMSSD, LF/HF), and patient-split ML arrhythmia classification.',
          whyItMatters: 'Randomly splitting heartbeats across patients leaks identity and inflates fake accuracy—patient-wise splits are mandatory.',
          prerequisites: ['bme-dsp'],
          skills: ['Pan-Tompkins', 'HRV Analysis', 'Clinical ML'],
          concepts: ['Pan-Tompkins derivative-squaring-MVW', 'Time & frequency HRV metrics', 'Patient-grouped cross-validation'],
          resources: [
            { title: 'PhysioNet WFDB Python Docs', type: 'documentation', url: 'https://wfdb.readthedocs.io/' }
          ],
          practiceIdeas: ['Implement Pan-Tompkins R-peak detection on MIT-BIH records and compute sensitivity/PPV']
        }
      ]
    },
    {
      level: 4,
      title: 'Medical Imaging & Biomechanics',
      description: 'CT/MRI/Ultrasound physics, DICOM processing, and biomaterials/biomechanics.',
      topics: [
        {
          id: 'bme-imaging',
          title: 'Medical Imaging Physics (X-Ray, CT, MRI, Ultrasound) & DICOM',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand Hounsfield Units (HU), Radon filtered back-projection, MRI k-space/T1-T2 contrast, ultrasound beamforming, and DICOM metadata/windowing.',
          whyItMatters: 'Medical imaging is the largest segment of global MedTech (GE, Siemens, Philips, Qure.ai).',
          prerequisites: ['bme-dsp'],
          skills: ['Medical Imaging', 'DICOM', 'CT / MRI Physics'],
          concepts: ['Hounsfield window/leveling', 'CT filtered back-projection', 'MRI T1/T2 & k-space'],
          resources: [
            { title: 'NPTEL Medical Imaging', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Load a sample CT/MRI slice with pydicom, apply lung/bone HU windowing, and segment a region']
        },
        {
          id: 'bme-biomechanics',
          title: 'Biomechanics, Biomaterials & Implant Engineering',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Analyze bone/tissue viscoelasticity, joint kinematics, stress shielding, and biocompatibility (ISO 10993) of Ti-6Al-4V, CoCr, PEEK, and hydrogels.',
          whyItMatters: 'Orthopedic, dental, and cardiovascular stents require matching mechanical modulus and biological inertness.',
          prerequisites: ['bme-physiology-bio'],
          skills: ['Biomechanics', 'Biomaterials', 'ISO 10993'],
          concepts: ['Viscoelasticity & Wolff’s law', 'Stress shielding in Ti-6Al-4V', 'ISO 10993 cytotoxicity & hemocompatibility'],
          resources: [
            { title: 'MIT OCW Biological Engineering', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Compare stiffness/weight and stress-shielding ratio of SS316L, Ti-6Al-4V, and PEEK femoral stems']
        }
      ]
    },
    {
      level: 5,
      title: 'Regulatory QMS, Software Lifecycle & Wearables',
      description: 'ISO 13485, IEC 62304, ISO 14971 risk management, and low-power wearables.',
      topics: [
        {
          id: 'bme-regulatory-qms',
          title: 'Medical QMS (ISO 13485), Risk (ISO 14971) & IEC 62304',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Manage Design History Files (DHF), Design Controls (V&V traceability), ISO 14971 hazard/risk matrices, IEC 62304 Class A/B/C software, and CDSCO/FDA classes.',
          whyItMatters: 'MedTech engineers spend significant time on Design Controls and risk traceability; knowing it early sets freshers apart.',
          prerequisites: ['bme-safety-60601'],
          skills: ['ISO 13485', 'ISO 14971', 'IEC 62304'],
          concepts: ['Design Input -> Output -> V&V matrix', 'ISO 14971 P1*P2*Severity risk', 'CDSCO/FDA Class I/II/III & SaMD'],
          resources: [
            { title: 'US FDA Medical Device Guidance', type: 'documentation', url: 'https://www.fda.gov/medical-devices' }
          ],
          practiceIdeas: ['Create a mini ISO 14971 Risk Management Table (5 hazards) for a wearable SpO2/ECG patch']
        },
        {
          id: 'bme-wearables-ble',
          title: 'Low-Power Medical Wearables & BLE Telemetry',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Design battery-powered wearable patches using integrated AFEs (ADS129x / MAX30102), duty-cycled BLE GATT services, and edge artifact rejection.',
          whyItMatters: 'Remote patient monitoring (RPM) and continuous hospital-ward patches are booming in India and globally.',
          prerequisites: ['bme-afe-amplifiers', 'bme-dsp'],
          skills: ['Medical Wearables', 'BLE GATT', 'Power Budgeting'],
          concepts: ['Integrated biopotential AFE SPI', 'BLE GATT Heart-Rate/custom profiles', '7-day coin-cell power budget'],
          resources: [
            { title: 'TI Wearable Medical Reference', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Compute a 7-day battery capacity budget for a 250 Hz ECG + BLE wearable patch']
        },
        {
          id: 'bme-clinical-trials',
          title: 'Clinical Validation, Bland-Altman & Diagnostic Statistics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Validate medical devices against gold-standard references using Bland-Altman limits of agreement, sensitivity/specificity, and calibration curves.',
          whyItMatters: 'FDA/CDSCO clearances require statistically powered clinical agreement studies.',
          prerequisites: ['bme-feature-ai', 'bme-regulatory-qms'],
          skills: ['Bland-Altman', 'Clinical Validation', 'Biostatistics'],
          concepts: ['Bland-Altman bias & 95% LoA', 'Sensitivity, specificity & PPV/NPV', 'Sample size & confidence intervals'],
          resources: [
            { title: 'NIST / Statistical Validation', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
          ],
          practiceIdeas: ['Plot a Bland-Altman agreement chart comparing a PPG heart-rate algorithm against reference ECG']
        }
      ]
    },
    {
      level: 6,
      title: 'Point-of-Care & Surgical Systems',
      description: 'Microfluidics/IVD diagnostics and hospital clinical engineering.',
      topics: [
        {
          id: 'bme-ivd-microfluidics',
          title: 'In-Vitro Diagnostics (IVD) & Microfluidics Basics',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Explore point-of-care lateral flow, PCR thermal cyclers, microfluidic laminar flow, and optical fluorescence detection.',
          whyItMatters: 'Diagnostics and lab automation represent huge MedTech employment in India.',
          prerequisites: ['bme-sensors-electrodes'],
          skills: ['IVD Systems', 'Microfluidics', 'PCR Thermal Control'],
          concepts: ['Low-Reynolds laminar mixing', 'PID thermal cycling', 'Optical absorbance/fluorescence'],
          resources: [
            { title: 'NPTEL Microfluidics & BioMEMS', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Model a PID thermal-cycler temperature profile (95°C -> 55°C -> 72°C) minimizing overshoot']
        },
        {
          id: 'bme-hospital-ops',
          title: 'Hospital Clinical Engineering, PACS/HL7 & Calibration',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Understand HL7/FHIR hospital interoperability, DICOM PACS workflows, preventive maintenance, and patient-simulator calibration.',
          whyItMatters: 'Bridges device engineering with real hospital IT and biomedical maintenance realities.',
          prerequisites: ['bme-imaging', 'bme-safety-60601'],
          skills: ['HL7 / FHIR', 'PACS', 'Clinical Engineering'],
          concepts: ['HL7 / FHIR ADT & observation messages', 'DICOM C-STORE / PACS', 'Electrical safety & QA calibration'],
          resources: [
            { title: 'HL7 FHIR Official Docs', type: 'documentation', url: 'https://hl7.org/fhir/' }
          ],
          practiceIdeas: ['Map a wearable vital-signs alert into a valid HL7 FHIR Observation JSON resource']
        },
        {
          id: 'bme-rehab-robotics',
          title: 'Rehabilitation Engineering, EMG & Prosthetics Basics',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Process surface EMG (sEMG) muscle envelopes for myoelectric prosthetic control and assistive rehabilitation devices.',
          whyItMatters: 'Affordable myoelectric prosthetics and neuro-rehab exoskeletons are growing R&D areas.',
          prerequisites: ['bme-dsp', 'bme-biomechanics'],
          skills: ['sEMG Processing', 'Prosthetics', 'Rehab Engineering'],
          concepts: ['sEMG rectification & RMS envelope', 'Intent classification & proportional grip', 'Socket ergonomics & actuation'],
          resources: [
            { title: 'NPTEL Rehabilitation Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Extract RMS and zero-crossing features from a 2-channel sEMG dataset to classify hand open/close']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Zero-Phase ECG Denoising & Pan-Tompkins QRS Detector',
      difficulty: 'easy',
      description: 'Process real PhysioNet MIT-BIH ECG recordings in Python using zero-phase bandpass/notch filters and implement the Pan-Tompkins R-peak detector with F1 evaluation.',
      whyBuildIt: 'The foundational biosignal DSP project expected in every biomedical engineering interview.',
      estimatedTime: '1 week',
      technologies: ['Python', 'SciPy', 'wfdb / PhysioNet', 'Matplotlib'],
      skillsLearned: ['Biosignal Filtering', 'Pan-Tompkins Algorithm', 'Beat Evaluation'],
      features: ['Zero-phase baseline & 50/60 Hz removal', 'Derivative-squaring-MVW R-peak detector', 'Beat-by-beat sensitivity & PPV', 'HRV RMSSD & SDNN report'],
      developmentSteps: [
        'Load 5 PhysioNet MIT-BIH ECG records with ground-truth R-peak annotations',
        'Design a 0.5–40 Hz Butterworth bandpass and 50/60 Hz IIR notch filter using filtfilt',
        'Implement Pan-Tompkins differentiation, squaring, moving-window integration, and adaptive thresholds',
        'Evaluate detected R-peaks within +/-75 ms tolerance against ground-truth annotations',
        'Compute RR intervals and HRV metrics (mean HR, SDNN, RMSSD)',
        'Plot raw vs filtered ECG with detected R-peaks'
      ],
      relatedTopicIds: ['bme-physiology-bio', 'bme-dsp', 'bme-feature-ai']
    },
    {
      title: 'Dual-Wavelength PPG SpO2 & Heart-Rate Estimator with Bland-Altman',
      difficulty: 'easy',
      description: 'Extract AC/DC Red and Infrared PPG components to estimate SpO2 and pulse rate, then validate agreement against reference values using Bland-Altman plots.',
      whyBuildIt: 'Demonstrates optical sensor physics and clinical agreement statistics.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'SciPy', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Pulse Oximetry DSP', 'AC/DC Extraction', 'Bland-Altman Validation'],
      features: ['Red/IR DC tracking & AC peak-trough', 'Ratio-of-ratios R calibration curve', 'Motion-artifact SQI rejection', 'Bland-Altman bias & 95% LoA plot'],
      developmentSteps: [
        'Load or synthesize Red and IR PPG waveforms with respiratory baseline and motion bursts',
        'Separate DC component (low-pass) and AC pulsatile component (bandpass 0.5–4 Hz)',
        'Compute ratio R = (AC_red/DC_red) / (AC_ir/DC_ir) and map to SpO2%',
        'Add a Signal Quality Index (SQI) rejecting high-motion windows',
        'Compare estimated HR/SpO2 against reference using a Bland-Altman plot',
        'Report mean bias and 95% limits of agreement'
      ],
      relatedTopicIds: ['bme-sensors-electrodes', 'bme-dsp', 'bme-clinical-trials']
    },
    {
      title: 'Patient-Split ECG Arrhythmia Classifier & Explainability Pipeline',
      difficulty: 'medium',
      description: 'Train an arrhythmia classifier (Normal, PVC, PAC) on PhysioNet beats using strict patient-wise train/test splits, morphological + RR features, and confusion matrices.',
      whyBuildIt: 'Proves rigorous clinical ML methodology free of patient-identity data leakage.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'Scikit-Learn / PyTorch', 'wfdb', 'SHAP'],
      skillsLearned: ['Patient-Wise Splitting', 'Morphological Features', 'Clinical ML Metrics'],
      features: ['Zero patient overlap between train & test', 'RR-interval + QRS morphology features', 'Per-class sensitivity & specificity', 'Misclassified beat inspection'],
      developmentSteps: [
        'Group MIT-BIH records by patient ID into disjoint train and test folds',
        'Extract beat windows around R-peaks plus pre-RR / post-RR / local-mean RR ratios',
        'Train Logistic Regression and Gradient Boosted / 1D-CNN models with class weighting',
        'Evaluate per-class sensitivity, specificity, and PR-AUC on unseen patients',
        'Compare fake random-split accuracy vs honest patient-split accuracy',
        'Inspect feature importance and worst false negatives'
      ],
      relatedTopicIds: ['bme-feature-ai', 'bme-clinical-trials']
    },
    {
      title: 'DICOM Medical Image Viewer, HU Windowing & Lung/Tumor Segmenter',
      difficulty: 'medium',
      description: 'Build a Python tool parsing DICOM CT slices, applying soft-tissue/lung/bone Hounsfield Unit windowing, 3D slice resampling, and classical/ML ROI segmentation.',
      whyBuildIt: 'Hands-on DICOM & Hounsfield Unit fluency is essential for imaging R&D roles.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'pydicom', 'NumPy', 'SciPy / scikit-image'],
      skillsLearned: ['DICOM Parsing', 'HU Windowing', 'Image Segmentation'],
      features: ['DICOM RescaleSlope/Intercept to HU', 'Lung/Bone/Brain window presets', 'Morphological/Otsu ROI segmentation', '3D volume estimation (mL)'],
      developmentSteps: [
        'Parse DICOM series headers (PixelSpacing, SliceThickness, RescaleSlope/Intercept)',
        'Convert raw stored pixels to physical Hounsfield Units (HU)',
        'Implement window width / window level transforms for Lung, Bone, and Soft Tissue',
        'Segment an anatomical structure using thresholding + connected components + morphology',
        'Compute physical cross-sectional area (mm^2) and volume (mL) using voxel spacing',
        'Export annotated multi-planar visualization'
      ],
      relatedTopicIds: ['bme-imaging']
    },
    {
      title: 'IEC 60601 / ISO 14971 Compliant Wearable ECG Patch Design Package',
      difficulty: 'hard',
      description: 'Create an end-to-end medical device engineering package: INA/AFE schematic, Type CF 2×MOPP isolation & ESD protection, 7-day battery budget, and ISO 14971 Risk + IEC 62304 DHF.',
      whyBuildIt: 'Combines hardware design, embedded telemetry, and MedTech regulatory engineering—rare and highly valued.',
      estimatedTime: '3-4 weeks',
      technologies: ['KiCad / Schematics', 'IEC 60601-1', 'ISO 14971', 'IEC 62304'],
      skillsLearned: ['Medical AFE Design', 'Patient Safety Isolation', 'Design History File (DHF)'],
      features: ['High-CMRR AFE + DRL schematic', 'Patient leakage & defibrillator protection', 'BLE power & memory budget', 'Traceable ISO 14971 Risk & V&V matrix'],
      developmentSteps: [
        'Define product requirements (single-lead 250 Hz ECG patch, 7-day battery, IP67)',
        'Design analog front-end / integrated AFE schematic with ESD/defib clamping and RC anti-aliasing',
        'Verify IEC 60601-1 Type BF/CF leakage limits and battery-operated isolation rationale',
        'Build a power budget spreadsheet across AFE, MCU, flash, and BLE advertising/connected modes',
        'Author an ISO 14971 Risk Management Table (10 hazards, mitigations, residual risk)',
        'Link Design Inputs -> Outputs -> Verification tests in a clean DHF traceability matrix'
      ],
      relatedTopicIds: ['bme-afe-amplifiers', 'bme-safety-60601', 'bme-wearables-ble', 'bme-regulatory-qms']
    }
  ],
  interviewPreparation: [
    'Why is 50/60 Hz mains interference such a big problem in ECG/EEG acquisition, and how do CMRR and DRL solve it?',
    'Explain the difference between Type B, Type BF, and Type CF patient-applied parts in IEC 60601-1.',
    'Why must ECG filters be zero-phase (or linear-phase) in clinical diagnostics?',
    'What is data leakage in clinical ML when splitting ECG beats randomly instead of by patient?',
    'Explain Hounsfield Units (HU) in CT imaging and why windowing is needed for 12-bit/16-bit medical images.',
    'How do ISO 13485, ISO 14971, and IEC 62304 fit together when building a medical device?',
    'Explain how pulse oximetry (SpO2) uses two wavelengths and the Beer-Lambert law.'
  ],
  recommendedResources: [
    { title: 'PhysioNet Open Biomedical Datasets', type: 'documentation', url: 'https://physionet.org/' },
    { title: 'NPTEL Biomedical Engineering Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'US FDA Medical Devices Guidance', type: 'documentation', url: 'https://www.fda.gov/medical-devices' },
    { title: 'Analog Devices Healthcare Solutions', type: 'documentation', url: 'https://www.ieee.org/' }
  ]
};
