module.exports = {
  slug: 'rf-wireless-5g-engineer',
  title: 'RF, Wireless & 5G Engineer',
  category: 'Telecom & RF',
  branches: ['ECE', 'EEE'],
  description: 'Design and validate RF front-ends, antennas, microwave links, SDR waveforms, and 4G/5G NR physical-layer and RAN systems.',
  requiredSkills: [
    'Electromagnetics & Transmission Lines',
    'S-Parameters & Smith Chart',
    'Impedance Matching & RF Filters',
    'Antenna Design & Link Budgets',
    'OFDM & 5G NR Physical Layer',
    'Software-Defined Radio (SDR)',
    'RF Lab Instruments (VNA / Spectrum Analyzer)',
    'EMI / EMC Compliance'
  ],
  tags: ['hardware', 'math-heavy', 'telecom', 'rf'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'RF Design Engineer',
      '5G RAN / Physical Layer Engineer',
      'Antenna & Microwave Engineer',
      'RF Test & Validation Engineer'
    ],
    certifications: [
      'Keysight RF & Microwave Fundamentals',
      'NPTEL RF Integrated Circuits / Antennas',
      '3GPP / O-RAN Alliance Technical Training'
    ],
    typicalEmployers: [
      'Telecom & Semiconductor Leaders (Qualcomm, MediaTek, Broadcom, Ericsson, Nokia)',
      'Indian Telecom & Space Ecosystem (Tejas Networks, Jio, Airtel, ISRO, DRDO, BEL)',
      'Test & Aerospace Firms (Keysight, Rohde & Schwarz, Honeywell, Collins Aerospace)'
    ],
    entryRoute: 'Strong electromagnetics, transmission lines, and DSP fundamentals; hands-on Smith Chart matching, microstrip antenna simulation, or SDR/MATLAB 5G waveform projects.',
    futureOutlook: '5G/6G expansion, satellite-to-cell NTN, indigenous Indian telecom hardware (Tejas/C-DOT), and Wi-Fi 7/UWB create steady demand for RF and wireless systems engineers.'
  },
  levels: [
    {
      level: 1,
      title: 'Electromagnetics & Transmission Line Theory',
      description: 'Maxwell equations, wave propagation, transmission lines, and S-parameters.',
      topics: [
        {
          id: 'rf-em-waves',
          title: 'Electromagnetic Waves & Propagation Fundamentals',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Understand plane waves, polarization, skin depth, free-space path loss, multipath fading, and Friis transmission equation.',
          whyItMatters: 'Every wireless link budget and antenna specification is governed by wave propagation physics.',
          prerequisites: [],
          skills: ['Electromagnetics', 'Link Budgets', 'Propagation'],
          concepts: ['Maxwell curl equations & wave impedance', 'Skin effect & dielectric loss', 'Friis formula & Fresnel zones'],
          resources: [
            { title: 'NPTEL Electromagnetics & Microwaves', type: 'course', url: 'https://nptel.ac.in/' },
            { title: 'MIT OCW Electromagnetics', type: 'course', url: 'https://ocw.mit.edu/' }
          ],
          practiceIdeas: ['Compute a 2.4 GHz and 28 GHz indoor/outdoor link budget with fade margin in Python']
        },
        {
          id: 'rf-tlines-smith',
          title: 'Transmission Lines, VSWR & Smith Chart',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Analyze characteristic impedance (50 ohm), reflection coefficient, VSWR, return loss, and impedance transformations on the Smith Chart.',
          whyItMatters: 'At RF/microwave frequencies, PCB traces behave as transmission lines where mismatch causes standing waves and power loss.',
          prerequisites: [],
          skills: ['Transmission Lines', 'Smith Chart', 'VSWR'],
          concepts: ['50-ohm characteristic impedance', 'Return loss (S11) & VSWR', 'Quarter-wave transformer'],
          resources: [
            { title: 'NPTEL Microwave Engineering', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Plot impedance transformations for a complex load on a Python/MATLAB Smith Chart']
        }
      ]
    },
    {
      level: 2,
      title: 'RF Networks, Matching & Front-End Blocks',
      description: 'S-parameters, L-network/stub matching, LNAs, PAs, mixers, and PLLs.',
      topics: [
        {
          id: 'rf-sparam-matching',
          title: 'S-Parameters & Impedance Matching Networks',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Interpret 2-port S-parameters (S11, S21, S12, S22) and design lumped L/Pi/T and microstrip stub matching networks.',
          whyItMatters: 'Impedance matching maximizes power transfer and minimizes noise figure in receivers.',
          prerequisites: ['rf-tlines-smith'],
          skills: ['S-Parameters', 'Impedance Matching', 'Microstrip'],
          concepts: ['2-port S-parameter matrix', 'L-section lumped matching', 'Single/double stub tuning'],
          resources: [
            { title: 'Analog Devices RF & Microwave Docs', type: 'documentation', url: 'https://www.analog.com/' }
          ],
          practiceIdeas: ['Design a 2.4 GHz lumped L-network matching a 15+j25 ohm load to 50 ohm and simulate S11']
        },
        {
          id: 'rf-filters-passives',
          title: 'RF Filters, Couplers & Power Dividers',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Design Butterworth/Chebyshev LC and coupled-line microstrip filters, Wilkinson power dividers, and directional couplers.',
          whyItMatters: 'Filters reject out-of-band blockers and harmonics to meet regulatory spectral masks.',
          prerequisites: ['rf-sparam-matching'],
          skills: ['RF Filters', 'Wilkinson Divider', 'Microstrip Passives'],
          concepts: ['Insertion loss & stopband rejection', 'Stepped-impedance & coupled-line filters', 'Wilkinson isolation'],
          resources: [
            { title: 'NPTEL RF & Microwave Passives', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Simulate a 3-pole Chebyshev bandpass filter and plot S21/S11']
        },
        {
          id: 'rf-active-blocks',
          title: 'LNA, Power Amplifier, Mixer & PLL Basics',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Understand noise figure (Friis cascade), 1-dB compression (P1dB), IP3 linearity, PA efficiency, superheterodyne vs zero-IF mixers, and PLL phase noise.',
          whyItMatters: 'System sensitivity and EVM depend on balancing noise figure and non-linear intermodulation across the RF chain.',
          prerequisites: ['rf-sparam-matching'],
          skills: ['LNA & PA', 'Noise Figure', 'Linearity (IIP3)'],
          concepts: ['Friis noise figure cascade', 'P1dB & OIP3/IIP3', 'Superheterodyne vs Direct-Conversion'],
          resources: [
            { title: 'Texas Instruments RF & Analog Guides', type: 'documentation', url: 'https://www.ti.com/' }
          ],
          practiceIdeas: ['Build an RF receiver cascade spreadsheet computing total NF, gain, and IIP3']
        }
      ]
    },
    {
      level: 3,
      title: 'Antennas & Phased Arrays',
      description: 'Dipoles, microstrip patches, radiation patterns, and MIMO/beamforming.',
      topics: [
        {
          id: 'rf-antennas',
          title: 'Antenna Parameters, Dipoles & Microstrip Patch Antennas',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Analyze gain, directivity, radiation efficiency, E/H-plane patterns, and design quarter-wave monopoles and inset-fed patch antennas.',
          whyItMatters: 'A poor antenna or ground-plane layout ruins an otherwise well-designed transceiver.',
          prerequisites: ['rf-em-waves', 'rf-tlines-smith'],
          skills: ['Antenna Design', 'Patch Antenna', 'Radiation Patterns'],
          concepts: ['Gain vs directivity & efficiency', 'Inset-fed microstrip patch', 'Return loss bandwidth (<-10 dB)'],
          resources: [
            { title: 'NPTEL Antennas & Wave Propagation', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Calculate dimensions for a 2.4 GHz FR-4 microstrip patch antenna and verify resonant frequency']
        },
        {
          id: 'rf-mimo-arrays',
          title: 'MIMO, Phased Arrays & 5G Beamforming',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Understand array factor, grating lobes, spatial multiplexing MIMO, and hybrid analog/digital beamforming for mmWave 5G.',
          whyItMatters: '5G NR relies on massive MIMO and steerable beams to overcome high-frequency path loss.',
          prerequisites: ['rf-antennas'],
          skills: ['MIMO', 'Beamforming', 'Phased Arrays'],
          concepts: ['Array factor & element spacing (lambda/2)', 'Spatial multiplexing vs diversity', 'Analog vs digital beamforming'],
          resources: [
            { title: 'MathWorks 5G & Phased Array Docs', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Simulate an 8-element uniform linear array (ULA) radiation pattern and steer main lobe to 30 deg']
        }
      ]
    },
    {
      level: 4,
      title: 'Digital Modulation, OFDM & 5G NR',
      description: 'QAM, OFDM, 3GPP 5G NR frame structure, and O-RAN architecture.',
      topics: [
        {
          id: 'rf-modulation-ofdm',
          title: 'Digital Modulation (QAM/PSK) & OFDM Fundamentals',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Analyze I/Q constellations, EVM, BER vs SNR curves, cyclic prefix, PAPR, and subcarrier orthogonality in OFDM.',
          whyItMatters: 'Wi-Fi, 4G LTE, and 5G NR all use OFDM/OFDMA with high-order QAM.',
          prerequisites: ['rf-em-waves'],
          skills: ['OFDM', 'I/Q Modulation', 'EVM & BER'],
          concepts: ['I/Q constellation & Gray coding', 'FFT/IFFT OFDM & cyclic prefix', 'PAPR & PA backoff'],
          resources: [
            { title: 'MathWorks Communications Toolbox', type: 'documentation', url: 'https://www.mathworks.com/' }
          ],
          practiceIdeas: ['Simulate 16-QAM OFDM transmission over an AWGN + multipath channel in Python and plot BER vs Eb/N0']
        },
        {
          id: 'rf-5g-nr',
          title: '5G NR Physical Layer, Frame Structure & O-RAN',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Learn 5G NR numerology (SCS 15–120 kHz), resource blocks, SSB/PRACH/PDSCH channels, TDD slots, and O-RAN 7.2x split.',
          whyItMatters: 'Telecom RAN and modem roles directly test 3GPP Release 15–17 physical-layer concepts.',
          prerequisites: ['rf-modulation-ofdm', 'rf-mimo-arrays'],
          skills: ['5G NR', '3GPP PHY', 'O-RAN'],
          concepts: ['Flexible subcarrier spacing & slots', 'FR1 sub-6 GHz vs FR2 mmWave', 'O-RAN CU/DU/RU split'],
          resources: [
            { title: '3GPP Specifications Portal', type: 'documentation', url: 'https://www.3gpp.org/' }
          ],
          practiceIdeas: ['Map out a 10ms 5G NR TDD frame with 30 kHz SCS and calculate peak throughput']
        }
      ]
    },
    {
      level: 5,
      title: 'SDR, RF Measurements & EMC',
      description: 'GNU Radio / SDR prototyping, VNA/SA measurements, and PCB EMI/EMC.',
      topics: [
        {
          id: 'rf-sdr',
          title: 'Software-Defined Radio (GNU Radio / RTL-SDR / PlutoSDR)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Capture real RF spectrum with RTL-SDR/PlutoSDR, build GNU Radio flowgraphs, and demodulate FM/ADS-B/FSK signals.',
          whyItMatters: 'SDR lets students experiment with real over-the-air RF signals on a budget.',
          prerequisites: ['rf-modulation-ofdm'],
          skills: ['GNU Radio', 'SDR', 'Spectrum Analysis'],
          concepts: ['Zero-IF I/Q sampling & Nyquist', 'Decimation & DDC filtering', 'Live waterfall & constellation sinks'],
          resources: [
            { title: 'GNU Radio Official Docs', type: 'documentation', url: 'https://www.gnuradio.org/' }
          ],
          practiceIdeas: ['Build a GNU Radio FM receiver or ADS-B 1090 MHz aircraft decoder flowgraph']
        },
        {
          id: 'rf-lab-instruments',
          title: 'VNA Calibration, Spectrum Analyzer & EVM Testing',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Perform SOLT VNA calibration, measure S11/S21, interpret RBW/VBW and noise floor on a spectrum analyzer, and verify ACPR/EVM.',
          whyItMatters: 'Hardware validation interviews heavily test practical VNA and spectrum analyzer usage.',
          prerequisites: ['rf-sparam-matching', 'rf-active-blocks'],
          skills: ['VNA', 'Spectrum Analyzer', 'RF Test'],
          concepts: ['SOLT calibration & port extension', 'RBW/VBW & phase noise', 'ACPR & harmonic spurious'],
          resources: [
            { title: 'Rohde & Schwarz Educational Notes', type: 'documentation', url: 'https://www.rohde-schwarz.com/' }
          ],
          practiceIdeas: ['Document a step-by-step VNA 1-port SOLT calibration and cable loss measurement procedure']
        },
        {
          id: 'rf-pcb-emc',
          title: 'RF PCB Layout & EMI / EMC Compliance',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Route coplanar waveguides, stitching vias, RF shield cans, decoupling networks, and mitigate radiated/conducted emissions.',
          whyItMatters: 'A great schematic fails FCC/CE/TEC certification without disciplined RF ground return paths.',
          prerequisites: ['rf-tlines-smith', 'rf-antennas'],
          skills: ['RF PCB Layout', 'EMI / EMC', 'Coplanar Waveguide'],
          concepts: ['Grounded coplanar waveguide (GCPW)', 'Via fence & return-path continuity', 'Conducted vs radiated EMI'],
          resources: [
            { title: 'IEEE EMC Society Resources', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Lay out a 4-layer 50-ohm GCPW feedline with via stitching in KiCad']
        },
        {
          id: 'rf-radar-satcom',
          title: 'Radar, GNSS & Satellite Link Basics',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Explore FMCW radar range-Doppler equations, LEO/GEO satellite link budgets, and atmospheric rain fade.',
          whyItMatters: 'Opens doors to ISRO, DRDO, automotive 77 GHz ADAS radar, and NTN satellite startups.',
          prerequisites: ['rf-em-waves', 'rf-antennas'],
          skills: ['FMCW Radar', 'SatCom Link Budget', 'G/T & EIRP'],
          concepts: ['Radar range equation & Doppler', 'EIRP & G/T figure of merit', 'Rain attenuation at Ku/Ka band'],
          resources: [
            { title: 'NPTEL Radar & Satellite Systems', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Compute a LEO satellite downlink C/N0 budget at 12 GHz with rain fade margin']
        }
      ]
    },
    {
      level: 6,
      title: 'Wi-Fi / BLE Protocols & RF Automation',
      description: 'Short-range ISM standards and Python-automated RF test benches.',
      topics: [
        {
          id: 'rf-ble-wifi',
          title: 'BLE, Wi-Fi 6/7 & Sub-GHz IoT Radio Standards',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Compare GFSK BLE, LoRa CSS chirp spread spectrum, and Wi-Fi OFDMA/MU-MIMO link budgets and regulatory ISM duty-cycle limits.',
          whyItMatters: 'Consumer IoT and wearables depend on choosing the right sub-GHz or 2.4 GHz PHY for battery life and range.',
          prerequisites: ['rf-modulation-ofdm'],
          skills: ['BLE', 'LoRa / Sub-GHz', 'Wi-Fi 6/7'],
          concepts: ['Link budget vs battery energy/bit', 'LoRa spreading factor & sensitivity', 'India 865-867 MHz WPC ISM band'],
          resources: [
            { title: 'IEEE 802.11 / Wireless Standards', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Compare LoRa SF7 vs SF12 airtime, sensitivity, and battery life for a 20-byte hourly sensor packet']
        },
        {
          id: 'rf-pyvisa-automation',
          title: 'Automated RF Bench Testing (PyVISA / SCPI)',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Automate frequency sweeps, P1dB compression curves, and EVM capture on VNAs/spectrum analyzers over SCPI/PyVISA.',
          whyItMatters: 'Characterization labs automate thousands of temperature/frequency sweeps rather than logging screenshots by hand.',
          prerequisites: ['rf-lab-instruments'],
          skills: ['PyVISA', 'SCPI', 'RF Characterization'],
          concepts: ['SCPI command structure', 'Automated P1dB & ACPR sweeps', 'Touchstone (.s2p) parsing'],
          resources: [
            { title: 'scikit-rf Documentation', type: 'documentation', url: 'https://scikit-rf.readthedocs.io/' }
          ],
          practiceIdeas: ['Write a Python script parsing a .s2p Touchstone file to report insertion loss and VSWR across band']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'RF Link Budget & Receiver Noise-Figure Cascade Calculator',
      difficulty: 'easy',
      description: 'Build a Python/Jupyter engineering tool that computes wireless link budgets (Friis, path loss, fade margin) and multi-stage RF receiver NF, gain, and IIP3 cascades.',
      whyBuildIt: 'Demonstrates solid mastery of RF system engineering metrics used in every transceiver design review.',
      estimatedTime: '1 week',
      technologies: ['Python', 'NumPy', 'Matplotlib'],
      skillsLearned: ['Link Budget Analysis', 'Friis Noise Cascade', 'IIP3 Linearity'],
      features: ['Free-space & log-distance path loss models', 'Multi-stage LNA/Filter/Mixer cascade', 'Sensitivity & SFDR calculation', 'Gain vs frequency plots'],
      developmentSteps: [
        'Implement dBm/dBW/linear power conversions and thermal noise floor (-174 dBm/Hz)',
        'Model cascaded Friis noise figure and cascaded IIP3 across arbitrary RF stages',
        'Add path-loss models for sub-6 GHz and 28 GHz mmWave bands',
        'Generate plots showing SNR margin vs distance and blocker compression point',
        'Validate results against textbook hand calculations',
        'Document assumptions and engineering tradeoffs in README'
      ],
      relatedTopicIds: ['rf-em-waves', 'rf-active-blocks']
    },
    {
      title: 'Smith Chart Impedance Matching & S-Parameter Visualizer',
      difficulty: 'easy',
      description: 'Create an interactive Python script (scikit-rf/Matplotlib) that synthesizes lumped L-section matching networks and plots S11 return loss across frequency.',
      whyBuildIt: 'Proves practical fluency with Smith Charts, reflection coefficients, and bandwidth tradeoffs.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'scikit-rf', 'Matplotlib'],
      skillsLearned: ['Smith Chart Synthesis', 'S-Parameter Analysis', 'LC Matching'],
      features: ['Complex load to 50-ohm L-network solver', 'Q-factor & bandwidth calculation', 'S11/VSWR sweep plot', 'Component sensitivity analysis'],
      developmentSteps: [
        'Accept arbitrary complex load Z_L = R + jX at target frequency f0',
        'Compute valid high-pass and low-pass L-network L/C values analytically',
        'Sweep frequency around f0 to compute S11 (dB) and 2:1 VSWR bandwidth',
        'Plot impedance trajectory on a Smith Chart',
        'Test component tolerance sensitivity (+/-5% L and C)',
        'Export summary table comparing topology Q and bandwidth'
      ],
      relatedTopicIds: ['rf-tlines-smith', 'rf-sparam-matching']
    },
    {
      title: '2.4 GHz Microstrip Patch Antenna & 4-Layer GCPW Layout',
      difficulty: 'medium',
      description: 'Design an inset-fed 2.4 GHz microstrip patch antenna and 50-ohm grounded coplanar waveguide feed in KiCad / openEMS, verifying resonant S11 < -15 dB.',
      whyBuildIt: 'Bridges RF theory with real PCB stackup constraints, dielectric permittivity, and EM simulation.',
      estimatedTime: '2-3 weeks',
      technologies: ['KiCad', 'openEMS / NEC', 'FR-4 Stackup'],
      skillsLearned: ['Microstrip Antenna Design', 'GCPW PCB Layout', 'EM Simulation'],
      features: ['FR-4 1.6mm stackup impedance calculation', 'Inset-fed patch geometry', 'Via-fenced GCPW feedline', 'Simulated S11 & radiation pattern'],
      developmentSteps: [
        'Calculate patch width, length, and inset feed depth for 2.45 GHz on FR-4 (er=4.4)',
        'Compute 50-ohm microstrip/GCPW trace width and gap using stackup parameters',
        'Draw the antenna and SMA edge-launch footprint in KiCad with via stitching',
        'Run FDTD/MoM simulation (openEMS or 4nec2) to extract S11 and gain pattern',
        'Tune inset depth to achieve S11 < -15 dB at 2.45 GHz',
        'Export Gerbers and document simulated VSWR bandwidth'
      ],
      relatedTopicIds: ['rf-antennas', 'rf-pcb-emc']
    },
    {
      title: 'OFDM Baseband Simulator & 8-Element Beamforming Array',
      difficulty: 'medium',
      description: 'Simulate a 64-subcarrier 16-QAM OFDM transceiver over multipath fading channels in Python/MATLAB and combine it with an 8-element ULA beamformer.',
      whyBuildIt: 'Directly prepares you for 5G PHY / wireless systems engineering interviews.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'NumPy', 'SciPy'],
      skillsLearned: ['OFDM Baseband', 'Channel Equalization', 'Phased Array Steering'],
      features: ['16-QAM mapper/demapper & cyclic prefix', 'Multipath Rayleigh channel + ZF equalizer', 'BER vs SNR & PAPR CCDF curves', '8-element ULA beam-steering polar plot'],
      developmentSteps: [
        'Implement 16-QAM Gray-coded symbol mapping and IFFT OFDM modulation with cyclic prefix',
        'Pass time-domain signal through a tapped-delay multipath channel + AWGN',
        'Add pilot subcarriers and zero-forcing frequency-domain channel equalization',
        'Measure BER vs SNR and plot PAPR complementary cumulative distribution (CCDF)',
        'Model an 8-element ULA with progressive phase shifts to steer beams',
        'Validate null-steering and sidelobe levels with Chebyshev/Hamming tapering'
      ],
      relatedTopicIds: ['rf-modulation-ofdm', 'rf-mimo-arrays', 'rf-5g-nr']
    },
    {
      title: 'Live Over-the-Air SDR Telemetry Decoder & Spectrum Monitor',
      difficulty: 'hard',
      description: 'Use an RTL-SDR or PlutoSDR with GNU Radio and Python to capture, filter, demodulate, and log live ISM/ADS-B/NOAA RF packets with real-time SNR metrics.',
      whyBuildIt: 'Proves end-to-end RF hardware + DSP + software integration on real noisy over-the-air signals.',
      estimatedTime: '3-4 weeks',
      technologies: ['GNU Radio', 'RTL-SDR / PlutoSDR', 'Python', 'DSP'],
      skillsLearned: ['SDR Prototyping', 'I/Q Signal Processing', 'Packet Demodulation'],
      features: ['Real-time FFT waterfall & I/Q capture', 'Custom matched filter & clock recovery', 'Live packet CRC decoding & logging', 'Measured SNR & packet-error-rate stats'],
      developmentSteps: [
        'Set up RTL-SDR/PlutoSDR drivers and verify clean I/Q sample capture without USB drops',
        'Design a GNU Radio flowgraph with frequency translation, LPF decimation, and AGC',
        'Implement demodulation (FSK/MSK/PPM) and preamble synchronization',
        'Parse decoded frames into structured JSON logs with timestamp and RSSI/SNR',
        'Test reception indoors vs outdoors with a tuned quarter-wave monopole',
        'Document block diagram, filter specs, and captured spectra'
      ],
      relatedTopicIds: ['rf-sdr', 'rf-modulation-ofdm', 'rf-lab-instruments']
    }
  ],
  interviewPreparation: [
    'Why is 50 ohms the standard characteristic impedance in RF systems?',
    'Explain S11, S21, VSWR, and return loss — what does S11 = -10 dB mean in reflected power percentage?',
    'Given an LNA (Gain=15dB, NF=1.5dB) followed by a mixer (Loss=6dB, NF=8dB), compute the cascaded noise figure.',
    'What is the purpose of the cyclic prefix in OFDM, and how is its length chosen?',
    'Explain P1dB and IIP3, and why adjacent-channel interference creates third-order intermodulation products.',
    'How does massive MIMO beamforming overcome mmWave path loss in 5G NR FR2?',
    'Walk through how you calibrate a VNA using SOLT before measuring an antenna.'
  ],
  recommendedResources: [
    { title: 'NPTEL Microwave & RF Courses', type: 'course', url: 'https://nptel.ac.in/' },
    { title: 'GNU Radio Official Documentation', type: 'documentation', url: 'https://www.gnuradio.org/' },
    { title: '3GPP 5G NR Specifications', type: 'documentation', url: 'https://www.3gpp.org/' },
    { title: 'Analog Devices RF & Microwave Resources', type: 'documentation', url: 'https://www.analog.com/' }
  ]
};
