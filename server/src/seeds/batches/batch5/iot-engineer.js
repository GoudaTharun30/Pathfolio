module.exports = {
  slug: 'iot-engineer',
  title: 'IoT & Edge Systems Engineer',
  category: 'Embedded Systems',
  branches: ['ECE', 'EEE', 'CSE', 'IT'],
  description: 'Build end-to-end connected IoT systems—from ESP32/ARM edge nodes, LPWAN/BLE/Wi-Fi connectivity, MQTT/CoAP brokers, and OTA fleet security to time-series cloud dashboards.',
  requiredSkills: [
    'ESP32 / ARM Edge Firmware',
    'Sensor Interfacing & Signal Conditioning',
    'MQTT, CoAP & HTTP/WebSockets',
    'Wireless Protocols (Wi-Fi, BLE, LoRaWAN, NB-IoT)',
    'Time-Series Databases (InfluxDB / TimescaleDB)',
    'IoT Security (TLS, mTLS, X.509 Provisioning)',
    'OTA Updates & Fleet Management',
    'Edge AI / TinyML Basics'
  ],
  tags: ['hardware', 'embedded', 'cloud', 'networking', 'iot'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'IoT Firmware & Connectivity Engineer',
      'IoT Solutions / Cloud Platform Engineer',
      'Edge Computing / TinyML Engineer',
      'Industrial IIoT Integration Engineer'
    ],
    certifications: [
      'NPTEL Introduction to Internet of Things',
      'AWS Certified IoT / Azure IoT Developer',
      'Espressif ESP-IDF / Embedded Wireless Training'
    ],
    typicalEmployers: [
      'Industrial & Smart Grid IIoT (Siemens, Schneider Electric, Honeywell, ABB, Bosch)',
      'Consumer & Mobility IoT (Ather, Ola Electric, Atomberg, Boult, Qubo)',
      'Telecom & Cloud IoT Platforms (Jio Things, Airtel IoT, TCS, Tata Elxsi)'
    ],
    entryRoute: 'Move beyond blinking LEDs on Arduino: use ESP-IDF/FreeRTOS with MQTT over TLS, build a Dockerized Mosquitto + TimescaleDB/InfluxDB + Grafana backend, and implement deep-sleep power budgeting.',
    futureOutlook: 'Smart metering, EV fleet telematics, cold-chain logistics, and predictive industrial maintenance are driving demand for engineers who bridge edge firmware and cloud ingestion.'
  },
  levels: [
    {
      level: 1,
      title: 'Edge Hardware, Sensors & Power',
      description: 'ESP32/ARM architecture, sensor conditioning, and battery power budgets.',
      topics: [
        {
          id: 'iot-esp32-sensors',
          title: 'ESP32 / MCU Architecture, Sensors & Signal Conditioning',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Interface I2C/SPI/UART/ADC sensors on ESP32/STM32 using ESP-IDF/FreeRTOS, apply moving-average/median filtering, and calibrate raw readings.',
          whyItMatters: 'Raw sensor readings drift and spike; clean edge filtering prevents false cloud alerts.',
          prerequisites: [],
          skills: ['ESP32 / ESP-IDF', 'Sensor Interfacing', 'Edge Filtering'],
          concepts: ['GPIO/ADC/I2C/SPI wiring & pull-ups', 'Sensor calibration & outlier filtering', 'ESP-IDF FreeRTOS tasks'],
          resources: [
            { title: 'Espressif ESP-IDF Documentation', type: 'documentation', url: 'https://docs.espressif.com/projects/esp-idf/en/latest/' },
            { title: 'NPTEL Internet of Things', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Read temperature/humidity + vibration ADC on ESP32 and apply a median + EMA filter']
        },
        {
          id: 'iot-power-budget',
          title: 'Battery Sizing, Deep Sleep & Energy Harvesting',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Design duty-cycled wake-measure-transmit-sleep loops, size LiFePO4/LiPo batteries, and eliminate quiescent LDO/pull-up drain.',
          whyItMatters: 'Wi-Fi TX bursts draw ~250 mA; poor sleep architecture drains a 2000 mAh battery in 12 hours instead of 6 months.',
          prerequisites: [],
          skills: ['Battery Budgeting', 'Deep Sleep', 'Low-Power IoT'],
          concepts: ['Active vs TX vs Deep-Sleep energy', 'Quiescent current (Iq) & load switches', 'Solar + LiFePO4 sizing'],
          resources: [
            { title: 'Espressif Low-Power Management', type: 'documentation', url: 'https://docs.espressif.com/projects/esp-idf/en/latest/' }
          ],
          practiceIdeas: ['Calculate battery life in days for a 15-minute wake-send-sleep Wi-Fi vs LoRaWAN node']
        }
      ]
    },
    {
      level: 2,
      title: 'Wireless Connectivity & IoT Protocols',
      description: 'Wi-Fi, BLE, LoRaWAN, NB-IoT, MQTT, and CoAP.',
      topics: [
        {
          id: 'iot-mqtt-wireless',
          title: 'MQTT, QoS, Last Will & Wireless Protocol Selection',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Design MQTT topic hierarchies, QoS 0/1/2 tradeoffs, Retained messages, Last Will & Testament (LWT), and compare Wi-Fi, BLE, Zigbee, and LoRaWAN.',
          whyItMatters: 'Choosing Wi-Fi for a 5 km agricultural sensor or QoS 2 for high-frequency telemetry breaks field deployments.',
          prerequisites: ['iot-esp32-sensors'],
          skills: ['MQTT', 'Wireless Tradeoffs', 'LWT & QoS'],
          concepts: ['MQTT QoS 0/1/2 & LWT online status', 'Range vs bandwidth vs power triangle', 'Local store-and-forward ring buffer'],
          resources: [
            { title: 'Eclipse Mosquitto MQTT Docs', type: 'documentation', url: 'https://mosquitto.org/documentation/' }
          ],
          practiceIdeas: ['Build an MQTT client with LWT offline detection and local queue buffering during Wi-Fi drops']
        },
        {
          id: 'iot-lorawan-ble',
          title: 'BLE GATT Profiles & LoRaWAN / Cellular (NB-IoT) Edge',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement BLE GATT characteristics for mobile provisioning, and understand LoRaWAN Class A/B/C, spreading factors, and NB-IoT PSM/eDRX.',
          whyItMatters: 'Headless IoT devices use BLE for initial Wi-Fi provisioning and LoRaWAN/NB-IoT for wide-area telemetry.',
          prerequisites: ['iot-mqtt-wireless', 'iot-power-budget'],
          skills: ['BLE GATT', 'LoRaWAN', 'NB-IoT'],
          concepts: ['BLE advertising & GATT services', 'LoRaWAN Class A RX1/RX2 windows', 'Payload byte-packing (CayenneLPP/CBOR)'],
          resources: [
            { title: 'The Things Network LoRaWAN Docs', type: 'documentation', url: 'https://www.thethingsnetwork.org/docs/' }
          ],
          practiceIdeas: ['Pack 4 float sensor readings into a compact 10-byte binary/CBOR payload instead of 120-byte JSON']
        }
      ]
    },
    {
      level: 3,
      title: 'Cloud Ingestion, Time-Series DBs & Dashboards',
      description: 'Brokers, InfluxDB/TimescaleDB, Grafana, and alerting.',
      topics: [
        {
          id: 'iot-cloud-dashboards',
          title: 'Time-Series Ingestion, Storage & Live Dashboards',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Ingest MQTT streams via Node.js/Python/Telegraf into TimescaleDB or InfluxDB, downsample historical data, and build Grafana alert dashboards.',
          whyItMatters: 'Raw telemetry grows to millions of rows per week; relational tables without time-series partitioning grind to a halt.',
          prerequisites: ['iot-mqtt-wireless'],
          skills: ['TimescaleDB / InfluxDB', 'Grafana', 'MQTT Ingestion'],
          concepts: ['Time-series hypertables & retention', 'Continuous downsampling aggregates', 'Threshold & deadman heartbeat alerts'],
          resources: [
            { title: 'TimescaleDB Documentation', type: 'documentation', url: 'https://docs.timescale.com/' },
            { title: 'Grafana Documentation', type: 'documentation', url: 'https://grafana.com/docs/' }
          ],
          practiceIdeas: ['Spin up Mosquitto + Telegraf/Python + TimescaleDB/InfluxDB + Grafana in Docker Compose']
        },
        {
          id: 'iot-digital-twins',
          title: 'Device Shadows, Command & Control & Rules Engines',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Implement desired/reported device shadow state synchronization so intermittent devices apply missed configuration updates on reconnect.',
          whyItMatters: 'Direct RPC calls fail when battery devices sleep 99% of the time; shadows decouple cloud intent from device wakeup.',
          prerequisites: ['iot-cloud-dashboards'],
          skills: ['Device Shadows', 'Command & Control', 'Rules Engine'],
          concepts: ['Desired vs reported state delta', 'Idempotent command correlation IDs', 'Deadman offline alerts'],
          resources: [
            { title: 'AWS IoT Device Shadow Concepts', type: 'documentation', url: 'https://docs.aws.amazon.com/iot/' }
          ],
          practiceIdeas: ['Implement a desired/reported JSON shadow sync over MQTT retained topics']
        }
      ]
    },
    {
      level: 4,
      title: 'IoT Security & Fleet OTA',
      description: 'mTLS X.509 provisioning, secure boot, and signed OTA updates.',
      topics: [
        {
          id: 'iot-security-mtls',
          title: 'IoT Security: TLS, mTLS X.509 Provisioning & Secure Boot',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Authenticate devices with unique per-device X.509 certificates (mTLS), avoid shared hardcoded Wi-Fi/API secrets, and enable flash encryption/secure boot.',
          whyItMatters: 'Extracting one shared credential from one physical device compromises an entire IoT fleet.',
          prerequisites: ['iot-mqtt-wireless'],
          skills: ['mTLS / X.509', 'Secure Boot', 'Device Provisioning'],
          concepts: ['Unique per-device X.509 cert vs shared key', 'Flash encryption & eFuse secure boot', 'OWASP IoT Top 10'],
          resources: [
            { title: 'OWASP IoT Security Project', type: 'documentation', url: 'https://owasp.org/' }
          ],
          practiceIdeas: ['Configure Mosquitto broker with mTLS requiring valid client certificates per simulated device']
        },
        {
          id: 'iot-ota-fleet',
          title: 'Signed Over-The-Air (OTA) Firmware Updates & Fleet Rollouts',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Implement A/B dual-partition OTA updates with cryptographic signature verification, staged canary rollouts, and automatic rollback.',
          whyItMatters: 'You cannot send technicians to 10,000 rooftops to plug in USB cables for a bug fix.',
          prerequisites: ['iot-security-mtls', 'iot-digital-twins'],
          skills: ['OTA Updates', 'Canary Rollouts', 'A/B Partitions'],
          concepts: ['Signed firmware image verification', 'A/B partition rollback on failed healthcheck', 'Staged fleet percentage rollouts'],
          resources: [
            { title: 'Espressif OTA Documentation', type: 'documentation', url: 'https://docs.espressif.com/projects/esp-idf/en/latest/' }
          ],
          practiceIdeas: ['Design a staged OTA state machine verifying SHA-256 + healthcheck before marking partition valid']
        }
      ]
    },
    {
      level: 5,
      title: 'Industrial IIoT & Edge AI',
      description: 'Modbus/OPC-UA gateways, TinyML anomaly detection, and Matter.',
      topics: [
        {
          id: 'iot-industrial-iiot',
          title: 'Industrial IIoT Gateways (Modbus TCP/RTU, OPC-UA & Sparkplug B)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Poll legacy PLCs/meters via Modbus RTU/TCP, normalize registers at an edge gateway, and publish Sparkplug B birth/death MQTT payloads.',
          whyItMatters: 'Factory IIoT retrofits connect brownfield RS-485 meters and PLCs to cloud analytics.',
          prerequisites: ['iot-mqtt-wireless', 'iot-cloud-dashboards'],
          skills: ['Modbus', 'OPC-UA', 'Sparkplug B'],
          concepts: ['Modbus holding/input registers', 'Edge gateway protocol translation', 'Sparkplug B NBIRTH/NDEATH'],
          resources: [
            { title: 'Eclipse Sparkplug Specification', type: 'documentation', url: 'https://sparkplug.eclipse.org/' }
          ],
          practiceIdeas: ['Write a Python Modbus-TCP poller that publishes normalized JSON/Sparkplug telemetry to Mosquitto']
        },
        {
          id: 'iot-tinyml-edge',
          title: 'Edge AI / TinyML for Vibration & Audio Anomaly Detection',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Run quantized int8 TFLite Micro models on-device for motor vibration or keyword spotting, sending only anomaly alerts instead of raw 10 kHz streams.',
          whyItMatters: 'Edge inference slashes cellular bandwidth costs by 99% while enabling millisecond local alerts.',
          prerequisites: ['iot-esp32-sensors'],
          skills: ['TinyML', 'TFLite Micro', 'Edge Inference'],
          concepts: ['FFT spectral features on MCU', 'Int8 post-training quantization', 'Bandwidth-saving alert-only upload'],
          resources: [
            { title: 'TensorFlow Lite for Microcontrollers', type: 'documentation', url: 'https://www.tensorflow.org/lite/microcontrollers' }
          ],
          practiceIdeas: ['Quantize a small 1D-CNN/autoencoder to int8 TFLite and benchmark RAM/flash footprint']
        },
        {
          id: 'iot-matter-thread',
          title: 'Smart Home Standards: Matter, Thread & Local-First Control',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Understand IPv6-based Thread mesh networking and Matter interoperability across Apple/Google/Alexa ecosystems.',
          whyItMatters: 'Consumer smart-home OEMs are standardizing on Matter over Thread/Wi-Fi.',
          prerequisites: ['iot-lorawan-ble'],
          skills: ['Matter', 'Thread IPv6', 'Smart Home'],
          concepts: ['6LoWPAN Thread mesh', 'Matter commissioning over BLE', 'Local LAN vs cloud dependency'],
          resources: [
            { title: 'Connectivity Standards Alliance (Matter)', type: 'documentation', url: 'https://csa-iot.org/' }
          ],
          practiceIdeas: ['Map out a Matter device commissioning flow from BLE pairing to Thread IPv6 operation']
        }
      ]
    },
    {
      level: 6,
      title: 'Testing, Reliability & Diagnostics',
      description: 'IoT fleet load testing, fault injection, and remote diagnostics.',
      topics: [
        {
          id: 'iot-load-testing',
          title: 'IoT Fleet Simulation & Broker Load Testing',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Simulate 1,000+ concurrent MQTT devices with reconnect storms ("thundering herd") using Python/k6 to size brokers and DB write buffers.',
          whyItMatters: 'After a regional power outage, 10,000 devices reconnecting simultaneously can DDoS your own backend.',
          prerequisites: ['iot-cloud-dashboards'],
          skills: ['Load Simulation', 'Jittered Backoff', 'Broker Tuning'],
          concepts: ['Exponential backoff + random jitter', 'Broker connection-rate limits', 'Batch DB inserts'],
          resources: [
            { title: 'Eclipse Mosquitto Docs', type: 'documentation', url: 'https://mosquitto.org/documentation/' }
          ],
          practiceIdeas: ['Simulate 200 concurrent MQTT virtual sensors in Python publishing every 5s and measure DB insert latency']
        },
        {
          id: 'iot-field-diagnostics',
          title: 'Remote Fleet Diagnostics, Health Telemetry & Brownout Recovery',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 8,
          description: 'Track RSSI, free heap, reset reason, and battery voltage trends alongside sensor data to diagnose field dropouts remotely.',
          whyItMatters: 'Without device health vitals, you cannot tell a dead battery from a Wi-Fi AP outage.',
          prerequisites: ['iot-power-budget', 'iot-ota-fleet'],
          skills: ['Fleet Diagnostics', 'Health Vitals', 'Brownout Recovery'],
          concepts: ['Reset-reason & heap-watermark logging', 'RSSI/SNR link health', 'Offline ring-buffer catch-up'],
          resources: [
            { title: 'Espressif ESP-IDF Diagnostics', type: 'documentation', url: 'https://docs.espressif.com/projects/esp-idf/en/latest/' }
          ],
          practiceIdeas: ['Design a 16-byte device-health telemetry struct capturing RSSI, Vbat, free_heap, and reset_reason']
        },
        {
          id: 'iot-compliance-wpc',
          title: 'RF Regulatory Compliance (WPC / FCC / CE) for IoT Products',
          importance: 'optional',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Understand India WPC ETA (Equipment Type Approval) for unlicensed 2.4 GHz / 865–867 MHz ISM bands and pre-certified module advantages.',
          whyItMatters: 'Using pre-certified RF modules saves months of regulatory lab delays for Indian hardware startups.',
          prerequisites: ['iot-lorawan-ble'],
          skills: ['WPC ETA', 'RF Compliance', 'Pre-Certified Modules'],
          concepts: ['India 865-867 MHz & 2.4 GHz rules', 'Pre-certified module vs chip-down', 'SAR & EMC testing'],
          resources: [
            { title: 'IEEE Wireless Standards', type: 'documentation', url: 'https://www.ieee.org/' }
          ],
          practiceIdeas: ['Compare BOM + WPC certification cost/time for a pre-certified ESP32 module vs bare SoC']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Compact Binary/CBOR Sensor Payload & Power-Budget Calculator',
      difficulty: 'easy',
      description: 'Build a Python/C library packing multi-sensor telemetry into compact binary/CBOR frames (cutting airtime by >80% vs JSON) and computing battery life across Wi-Fi/BLE/LoRa.',
      whyBuildIt: 'Establishes bandwidth and battery-life engineering discipline from day one.',
      estimatedTime: '1 week',
      technologies: ['Python / C', 'CBOR / Bit-Packing', 'Power Modeling'],
      skillsLearned: ['Binary Framing', 'Battery Budgeting', 'Protocol Tradeoffs'],
      features: ['Bit-packed 12-byte telemetry encoder/decoder', 'CRC-8 integrity check', 'JSON vs CBOR airtime comparison', 'Multi-year coin/LiFePO4 battery estimator'],
      developmentSteps: [
        'Define 4 sensor channels (temp, humidity, Vbat, status flags) with fixed-point scaling',
        'Implement bit-packed C/Python encoder and decoder with CRC-8 verification',
        'Compare payload size and LoRaWAN SF12 airtime against verbose JSON',
        'Model active, TX, and deep-sleep currents across 15-min vs 1-hour intervals',
        'Account for battery self-discharge and 80% usable capacity',
        'Write unit tests verifying lossless round-trip encode/decode'
      ],
      relatedTopicIds: ['iot-power-budget', 'iot-lorawan-ble']
    },
    {
      title: 'Resilient MQTT Client with Store-and-Forward & LWT Status',
      difficulty: 'easy',
      description: 'Create an edge MQTT publisher (ESP32 or Python virtual node) featuring Last Will & Testament online/offline tracking, exponential backoff with jitter, and offline ring-buffer replay.',
      whyBuildIt: 'Handles real-world intermittent cellular/Wi-Fi networks without losing readings or flooding brokers.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python / ESP-IDF', 'Mosquitto MQTT', 'Docker'],
      skillsLearned: ['MQTT LWT & QoS', 'Jittered Backoff', 'Offline Buffering'],
      features: ['LWT offline status topic', 'Persistent ring buffer on disconnect', 'Exponential backoff + random jitter', 'Ordered catch-up replay on reconnect'],
      developmentSteps: [
        'Run Eclipse Mosquitto locally in Docker',
        'Configure MQTT Last Will & Testament publishing "offline" on unexpected drop',
        'Implement an in-memory/flash ring buffer storing timestamped readings when disconnected',
        'Add exponential reconnect backoff (1s -> 60s) with +/-25% random jitter',
        'Flush buffered readings in chronological order upon reconnection',
        'Test by stopping and restarting the Mosquitto container mid-stream'
      ],
      relatedTopicIds: ['iot-mqtt-wireless', 'iot-load-testing']
    },
    {
      title: 'Dockerized IoT Telemetry Stack (Mosquitto + TimescaleDB + Grafana)',
      difficulty: 'medium',
      description: 'Deploy a full-stack IoT ingestion pipeline using Docker Compose: mTLS-secured Mosquitto, Python/Node ingestion worker, TimescaleDB hypertables, and Grafana alerting.',
      whyBuildIt: 'Proves you can build the complete cloud backend behind real IoT products.',
      estimatedTime: '2 weeks',
      technologies: ['Docker Compose', 'Mosquitto (mTLS)', 'TimescaleDB / Postgres', 'Grafana'],
      skillsLearned: ['mTLS Security', 'Time-Series DBs', 'Grafana Alerting'],
      features: ['Per-device X.509 mTLS auth', 'TimescaleDB hypertable + continuous aggregates', 'Live device vitals & sensor Grafana dashboard', 'Deadman heartbeat offline alert'],
      developmentSteps: [
        'Generate local CA and per-device X.509 client certificates with OpenSSL',
        'Configure Mosquitto with require_certificate true and use_identity_as_username',
        'Create a TimescaleDB hypertable for sensor metrics and device health vitals',
        'Write a batching Python/Node MQTT-to-TimescaleDB ingestion worker',
        'Build a Grafana dashboard showing live telemetry, RSSI/Vbat, and 1-hour aggregates',
        'Configure a deadman alert firing when a device stops reporting for >5 minutes'
      ],
      relatedTopicIds: ['iot-cloud-dashboards', 'iot-security-mtls']
    },
    {
      title: 'Industrial Modbus-TCP Edge Gateway with Device Shadow & OTA Sim',
      difficulty: 'medium',
      description: 'Build an edge gateway polling simulated Modbus energy meters, syncing desired/reported Device Shadow config over MQTT, and executing signed A/B OTA updates.',
      whyBuildIt: 'Mirrors real industrial IIoT gateway and fleet-management architectures.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'pymodbus', 'MQTT', 'SHA-256 / Ed25519'],
      skillsLearned: ['Modbus Edge Gateway', 'Device Shadows', 'Signed OTA'],
      features: ['Modbus-TCP register poller', 'Desired/Reported shadow delta handler', 'Cryptographically signed OTA package check', 'Simulated A/B rollback on health failure'],
      developmentSteps: [
        'Run a local Modbus-TCP server simulating 3-phase voltage, current, and kWh registers',
        'Write an edge gateway polling registers and publishing normalized MQTT telemetry',
        'Implement Device Shadow sync so cloud can update poll_interval_sec remotely',
        'Build a signed OTA downloader verifying Ed25519/SHA-256 before staging Slot B',
        'Simulate a bad firmware failing healthcheck and rolling back to Slot A',
        'Log full shadow and OTA audit trail'
      ],
      relatedTopicIds: ['iot-industrial-iiot', 'iot-digital-twins', 'iot-ota-fleet']
    },
    {
      title: 'Edge TinyML Motor Anomaly Detector + 200-Node Fleet Load Test',
      difficulty: 'hard',
      description: 'Train and quantize an int8 TinyML vibration anomaly detector, integrate it into an edge node that uploads only anomaly bursts + health vitals, and stress-test the cloud stack with 200 virtual nodes.',
      whyBuildIt: 'Combines Edge AI, bandwidth optimization, and backend scalability verification.',
      estimatedTime: '3-4 weeks',
      technologies: ['Python', 'TFLite', 'MQTT', 'TimescaleDB', 'Docker'],
      skillsLearned: ['TinyML Quantization', 'Edge Filtering', 'Fleet Stress Testing'],
      features: ['Int8 quantized vibration classifier', '95% bandwidth reduction via edge filtering', '200-node jittered reconnect storm test', 'End-to-end p95 ingestion latency report'],
      developmentSteps: [
        'Synthesize or load normal vs bearing-fault 3-axis accelerometer waveforms',
        'Extract RMS/FFT features and train a compact classifier/autoencoder, quantizing to int8 TFLite',
        'Integrate inference in an edge node sending hourly summaries + immediate anomaly bursts',
        'Write a 200-device async MQTT load generator simulating a regional reconnect storm',
        'Measure Mosquitto CPU, batch worker throughput, and TimescaleDB write latency',
        'Document bandwidth savings and broker tuning recommendations'
      ],
      relatedTopicIds: ['iot-tinyml-edge', 'iot-load-testing', 'iot-field-diagnostics']
    }
  ],
  interviewPreparation: [
    'Compare MQTT QoS 0, QoS 1, and QoS 2 — when would you use each in a battery-powered sensor?',
    'How does MQTT Last Will & Testament (LWT) work, and what are its limitations?',
    'Compare Wi-Fi, BLE, LoRaWAN, and NB-IoT across range, throughput, battery life, and infrastructure cost.',
    'Why is mTLS with unique per-device X.509 certificates safer than a shared API key?',
    'Explain the "thundering herd" reconnect problem in IoT fleets and how to prevent it.',
    'How do Device Shadows handle configuration updates for devices that sleep 99% of the day?',
    'Walk through how an A/B partition OTA update prevents bricking a device during power loss.'
  ],
  recommendedResources: [
    { title: 'Espressif ESP-IDF Documentation', type: 'documentation', url: 'https://docs.espressif.com/projects/esp-idf/en/latest/' },
    { title: 'Eclipse Mosquitto MQTT Docs', type: 'documentation', url: 'https://mosquitto.org/documentation/' },
    { title: 'TimescaleDB Documentation', type: 'documentation', url: 'https://docs.timescale.com/' },
    { title: 'The Things Network LoRaWAN Docs', type: 'documentation', url: 'https://www.thethingsnetwork.org/docs/' }
  ]
};
