module.exports = {
  slug: 'ai-ml-engineer',
  title: 'AI & Machine Learning Engineer',
  category: 'Data & AI',
  branches: ['CSE', 'IT', 'ECE', 'EEE'],
  description: 'Design, train, evaluate, and deploy production machine learning and generative AI systems using Python, PyTorch, scikit-learn, MLOps tooling, and LLM evaluation pipelines.',
  requiredSkills: [
    'Python',
    'Linear Algebra & Probability',
    'NumPy & Pandas',
    'Scikit-Learn',
    'PyTorch',
    'Transformers & LLMs',
    'MLOps & Model Serving',
    'Experiment Tracking'
  ],
  tags: ['software', 'math-heavy', 'data', 'research', 'ai'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Machine Learning Engineer',
      'Applied AI / LLM Engineer',
      'Computer Vision Engineer',
      'MLOps Engineer'
    ],
    certifications: [
      'AWS Certified Machine Learning - Specialty',
      'Google Cloud Professional Machine Learning Engineer',
      'TensorFlow Developer / DeepLearning.AI Specialization'
    ],
    typicalEmployers: [
      'Product Tech Companies (Flipkart, Razorpay, Swiggy, Zoho)',
      'Global AI Labs & Big Tech (Google, Microsoft, Amazon, NVIDIA)',
      'Enterprise AI & SaaS Startups (Sarvam AI, Krutrim, Postman)'
    ],
    entryRoute: 'Strong Python + DSA fundamentals, 2–3 end-to-end deployed ML/LLM projects with evaluation benchmarks, and internships or Kaggle/open-source contributions.',
    futureOutlook: 'High demand across product engineering, enterprise RAG/agentic workflows, and edge AI inference, with growing emphasis on evaluation, latency optimization, and MLOps.'
  },
  levels: [
    {
      level: 1,
      title: 'Python & Mathematical Foundations',
      description: 'Core Python engineering, vectorized computing, and the linear algebra, calculus, and probability behind ML.',
      topics: [
        {
          id: 'aiml-python',
          title: 'Python for Scientific Computing & Vectorization',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Write idiomatic Python with virtual environments, type hints, NumPy broadcasting, and Pandas data manipulation without slow Python loops.',
          whyItMatters: 'Every ML pipeline in industry runs on vectorized NumPy/Pandas transformations and clean, reproducible Python packages.',
          prerequisites: [],
          skills: ['Python', 'NumPy', 'Pandas'],
          concepts: ['List/dict comprehensions & generators', 'NumPy ndarray broadcasting', 'Pandas DataFrame indexing & joins'],
          resources: [
            { title: 'Python Official Docs', type: 'documentation', url: 'https://docs.python.org/3/' },
            { title: 'NumPy User Guide', type: 'documentation', url: 'https://numpy.org/doc/stable/' }
          ],
          practiceIdeas: ['Implement cosine similarity and k-NN distance matrix purely in NumPy without for-loops']
        },
        {
          id: 'aiml-math',
          title: 'Linear Algebra, Calculus & Probability for ML',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 18,
          description: 'Master matrices, eigenvalues, SVD, partial derivatives, chain rule gradients, Bayes theorem, and maximum likelihood estimation.',
          whyItMatters: 'Understanding gradients, conditioning, and probability distributions lets you debug exploding losses and overfitting instead of guessing.',
          prerequisites: [],
          skills: ['Linear Algebra', 'Probability & Statistics', 'Calculus'],
          concepts: ['Eigenvalues, eigenvectors & SVD', 'Multivariable gradients & Jacobian', 'Bayes theorem & MLE/MAP'],
          resources: [
            { title: 'MIT OCW Linear Algebra (18.06)', type: 'course', url: 'https://ocw.mit.edu/' },
            { title: 'NPTEL Mathematics for ML', type: 'course', url: 'https://nptel.ac.in/' }
          ],
          practiceIdeas: ['Derive and code gradient descent for linear regression from scratch using only NumPy']
        }
      ]
    },
    {
      level: 2,
      title: 'Exploratory Data Analysis & Classical ML',
      description: 'Feature engineering, supervised/unsupervised algorithms, and rigorous validation.',
      topics: [
        {
          id: 'aiml-eda-features',
          title: 'Data Cleaning, EDA & Feature Engineering',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Handle missing values, outliers, class imbalance, target leakage, encoding, and scaling using reproducible scikit-learn Pipelines.',
          whyItMatters: 'Data leakage and poor feature encoding ruin more production models than algorithm choice.',
          prerequisites: ['aiml-python'],
          skills: ['Pandas', 'Feature Engineering', 'Data Cleaning'],
          concepts: ['Train/validation/test split & leakage prevention', 'One-hot vs target encoding', 'SMOTE & class weighting'],
          resources: [
            { title: 'Pandas Documentation', type: 'documentation', url: 'https://pandas.pydata.org/docs/' },
            { title: 'Scikit-Learn Preprocessing', type: 'documentation', url: 'https://scikit-learn.org/stable/' }
          ],
          practiceIdeas: ['Build a leakage-free ColumnTransformer pipeline for a tabular credit-risk dataset']
        },
        {
          id: 'aiml-supervised',
          title: 'Supervised Learning & Gradient Boosting',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Train and tune linear/logistic regression, SVMs, Random Forests, XGBoost, and LightGBM with cross-validation and proper metrics.',
          whyItMatters: 'Gradient boosted trees remain the strongest baseline for tabular business data across fintech, e-commerce, and healthcare.',
          prerequisites: ['aiml-math', 'aiml-eda-features'],
          skills: ['Scikit-Learn', 'XGBoost', 'Model Evaluation'],
          concepts: ['Bias-variance tradeoff & regularization', 'ROC-AUC, PR-AUC, F1 & log-loss', 'Gradient boosted decision trees'],
          resources: [
            { title: 'Scikit-Learn User Guide', type: 'documentation', url: 'https://scikit-learn.org/stable/user_guide.html' },
            { title: 'XGBoost Documentation', type: 'documentation', url: 'https://xgboost.readthedocs.io/' }
          ],
          practiceIdeas: ['Compare Logistic Regression, Random Forest, and XGBoost on an imbalanced fraud dataset using PR-AUC']
        },
        {
          id: 'aiml-unsupervised',
          title: 'Unsupervised Learning & Dimensionality Reduction',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Apply k-means, DBSCAN, hierarchical clustering, PCA, and UMAP for customer segmentation, anomaly detection, and visualization.',
          whyItMatters: 'Real-world datasets often lack labels; clustering and anomaly detection unlock value before annotation.',
          prerequisites: ['aiml-math', 'aiml-eda-features'],
          skills: ['Clustering', 'PCA', 'Anomaly Detection'],
          concepts: ['k-Means & silhouette score', 'DBSCAN density clustering', 'PCA variance explained'],
          resources: [
            { title: 'Scikit-Learn Clustering', type: 'documentation', url: 'https://scikit-learn.org/stable/modules/clustering.html' }
          ],
          practiceIdeas: ['Segment e-commerce users with RFM features and PCA + k-means']
        }
      ]
    },
    {
      level: 3,
      title: 'Deep Learning & PyTorch',
      description: 'Neural network internals, autograd, CNNs, and sequence models in PyTorch.',
      topics: [
        {
          id: 'aiml-nn-pytorch',
          title: 'Neural Networks & PyTorch Autograd',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build custom Dataset/DataLoader pipelines, nn.Module architectures, training loops, AdamW optimizers, and learning rate schedulers.',
          whyItMatters: 'PyTorch is the dominant framework for modern deep learning research and production model customization.',
          prerequisites: ['aiml-math', 'aiml-supervised'],
          skills: ['PyTorch', 'Deep Learning', 'Backpropagation'],
          concepts: ['Computational graphs & autograd', 'BatchNorm, LayerNorm & Dropout', 'AdamW & cosine annealing'],
          resources: [
            { title: 'PyTorch Tutorials', type: 'documentation', url: 'https://pytorch.org/tutorials/' }
          ],
          practiceIdeas: ['Write a clean PyTorch training loop with mixed precision (AMP) and early stopping']
        },
        {
          id: 'aiml-cnn-cv',
          title: 'Convolutional Neural Networks & Computer Vision',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Understand convolutions, ResNets, transfer learning, image augmentations, and object detection workflows.',
          whyItMatters: 'Vision models power quality inspection, medical imaging, document OCR, and autonomous perception.',
          prerequisites: ['aiml-nn-pytorch'],
          skills: ['Computer Vision', 'Transfer Learning', 'CNNs'],
          concepts: ['Convolution, stride & receptive field', 'Residual connections', 'Fine-tuning pretrained backbones'],
          resources: [
            { title: 'PyTorch Vision Models', type: 'documentation', url: 'https://pytorch.org/vision/stable/' }
          ],
          practiceIdeas: ['Fine-tune a pretrained ResNet/ConvNeXt classifier on a custom defect-detection dataset']
        }
      ]
    },
    {
      level: 4,
      title: 'Transformers, NLP & Generative AI',
      description: 'Attention mechanisms, Hugging Face ecosystem, RAG, and fine-tuning LLMs.',
      topics: [
        {
          id: 'aiml-transformers',
          title: 'Attention Mechanism & Transformer Architecture',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Understand tokenization (BPE), positional encodings, scaled dot-product self-attention, encoder-decoder vs decoder-only models.',
          whyItMatters: 'Transformers unify modern NLP, multimodal AI, and code/speech models.',
          prerequisites: ['aiml-nn-pytorch'],
          skills: ['Transformers', 'NLP', 'Self-Attention'],
          concepts: ['Subword tokenization (BPE/WordPiece)', 'Multi-head self-attention', 'KV cache & causal masking'],
          resources: [
            { title: 'Hugging Face Transformers Docs', type: 'documentation', url: 'https://huggingface.co/docs/transformers' }
          ],
          practiceIdeas: ['Implement a minimal single-head self-attention block in PyTorch and verify tensor shapes']
        },
        {
          id: 'aiml-rag-llm',
          title: 'LLM Applications, Embeddings & RAG Pipelines',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Build retrieval-augmented generation (RAG) systems with chunking, dense/hybrid embeddings, vector indexes, reranking, and structured outputs.',
          whyItMatters: 'Most enterprise AI products combine LLMs with private document retrieval and strict grounding checks.',
          prerequisites: ['aiml-transformers'],
          skills: ['RAG', 'Vector Search', 'Prompt Engineering'],
          concepts: ['Semantic chunking & metadata filtering', 'Bi-encoder vs cross-encoder reranking', 'Retrieval recall & faithfulness evals'],
          resources: [
            { title: 'Hugging Face NLP Course', type: 'course', url: 'https://huggingface.co/learn' }
          ],
          practiceIdeas: ['Build a hybrid BM25 + dense vector RAG pipeline over technical PDFs with citation checks']
        },
        {
          id: 'aiml-peft',
          title: 'Parameter-Efficient Fine-Tuning (LoRA / QLoRA)',
          importance: 'advanced',
          difficulty: 'advanced',
          estimatedHours: 14,
          description: 'Fine-tune open-weights models using LoRA adapters, 4-bit quantization, instruction datasets, and DPO alignment.',
          whyItMatters: 'Fine-tuning small open models lowers inference cost and preserves data privacy compared to large hosted APIs.',
          prerequisites: ['aiml-transformers'],
          skills: ['LoRA', 'Quantization', 'Fine-Tuning'],
          concepts: ['Low-rank adaptation matrices', '4-bit NF4 quantization', 'Instruction tuning & eval loss'],
          resources: [
            { title: 'Hugging Face PEFT Docs', type: 'documentation', url: 'https://huggingface.co/docs/peft' }
          ],
          practiceIdeas: ['Fine-tune a small instruction model on a domain JSON extraction task and compare against zero-shot']
        }
      ]
    },
    {
      level: 5,
      title: 'MLOps, Serving & Evaluation',
      description: 'Experiment tracking, FastAPI model serving, containerization, and monitoring.',
      topics: [
        {
          id: 'aiml-mlops-tracking',
          title: 'Experiment Tracking, Model Registry & Reproducibility',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Track hyperparameters, dataset versions, metrics, and model artifacts with MLflow and DVC.',
          whyItMatters: 'Without lineage and artifact versioning, teams cannot reproduce winning models or roll back regressions.',
          prerequisites: ['aiml-supervised'],
          skills: ['MLflow', 'Experiment Tracking', 'Data Versioning'],
          concepts: ['Metric & parameter logging', 'Model registry stages', 'Deterministic seeds & data hashes'],
          resources: [
            { title: 'MLflow Documentation', type: 'documentation', url: 'https://mlflow.org/docs/latest/' }
          ],
          practiceIdeas: ['Log 10 hyperparameter runs to MLflow and promote the best model to Staging']
        },
        {
          id: 'aiml-serving',
          title: 'Model Serving with FastAPI, ONNX & Docker',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Expose typed inference endpoints with FastAPI, optimize latency with ONNX Runtime, and package services in Docker.',
          whyItMatters: 'A model in a Jupyter notebook delivers zero business value until served reliably behind an API.',
          prerequisites: ['aiml-nn-pytorch', 'aiml-mlops-tracking'],
          skills: ['FastAPI', 'Docker', 'ONNX Runtime'],
          concepts: ['Pydantic request/response validation', 'ONNX graph export & quantization', 'Batching & worker concurrency'],
          resources: [
            { title: 'FastAPI Documentation', type: 'documentation', url: 'https://fastapi.tiangolo.com/' },
            { title: 'Docker Documentation', type: 'documentation', url: 'https://docs.docker.com/' }
          ],
          practiceIdeas: ['Containerize a FastAPI inference service and benchmark p95 latency before and after ONNX export']
        },
        {
          id: 'aiml-monitoring',
          title: 'LLM & ML Evaluation, Drift & Guardrails',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Detect data/concept drift in tabular models and run automated offline/online eval suites for LLM hallucination, latency, and safety.',
          whyItMatters: 'Production models degrade silently as real-world distributions shift.',
          prerequisites: ['aiml-serving', 'aiml-rag-llm'],
          skills: ['Model Monitoring', 'LLM Evaluation', 'Drift Detection'],
          concepts: ['PSI & KS drift tests', 'Golden eval datasets', 'Prompt injection & PII guardrails'],
          resources: [
            { title: 'Google ML Testing & Monitoring Guide', type: 'documentation', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' }
          ],
          practiceIdeas: ['Write an automated pytest eval suite checking accuracy, latency, and refusal behaviour on 50 test cases']
        },
        {
          id: 'aiml-system-design',
          title: 'ML System Design & Feature Stores',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Architect end-to-end recommendation, search ranking, and fraud systems covering online/offline feature parity and latency budgets.',
          whyItMatters: 'ML System Design interviews test how you connect models to real product constraints.',
          prerequisites: ['aiml-serving'],
          skills: ['ML System Design', 'Feature Stores', 'Ranking'],
          concepts: ['Two-stage retrieval & ranking', 'Online vs offline feature parity', 'Shadow deployments & A/B testing'],
          resources: [
            { title: 'Google Rules of ML', type: 'documentation', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' }
          ],
          practiceIdeas: ['Write a 2-page design doc for an e-commerce product recommender with 50ms p99 SLA']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Tabular Churn & Credit Risk Predictor with Leakage-Free Pipeline',
      difficulty: 'easy',
      description: 'Build an end-to-end tabular ML classifier using scikit-learn Pipelines, XGBoost, SHAP explainability, and MLflow tracking on a public telecom/banking dataset.',
      whyBuildIt: 'Demonstrates disciplined feature engineering, class-imbalance handling, and explainability rather than raw notebook accuracy.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'Scikit-Learn', 'XGBoost', 'SHAP', 'MLflow'],
      skillsLearned: ['Leakage-Free Pipelines', 'Imbalanced Classification', 'Model Explainability'],
      features: ['Automated preprocessing ColumnTransformer', 'Cross-validated PR-AUC & calibration curves', 'Global and per-customer SHAP plots', 'MLflow experiment comparison'],
      developmentSteps: [
        'Download an open telecom churn or credit default dataset and run EDA on missingness and class skew',
        'Split data into stratified train/validation/test sets before any imputation or encoding',
        'Build a scikit-learn ColumnTransformer with median imputation, scaling, and one-hot encoding',
        'Train Logistic Regression baseline and XGBoost classifier with Optuna hyperparameter tuning',
        'Log all runs, confusion matrices, and calibration plots to MLflow',
        'Generate SHAP summary and waterfall explanations for top risk drivers'
      ],
      relatedTopicIds: ['aiml-eda-features', 'aiml-supervised', 'aiml-mlops-tracking']
    },
    {
      title: 'Edge-Ready Visual Defect Classifier with Transfer Learning & ONNX',
      difficulty: 'easy',
      description: 'Fine-tune a lightweight CNN (MobileNetV3/ResNet18) in PyTorch to classify PCB or surface defects, export to ONNX, and serve via a FastAPI endpoint.',
      whyBuildIt: 'Shows practical computer vision transfer learning plus model optimization for real-world latency.',
      estimatedTime: '1-2 weeks',
      technologies: ['Python', 'PyTorch', 'TorchVision', 'ONNX Runtime', 'FastAPI'],
      skillsLearned: ['Transfer Learning', 'Image Augmentation', 'ONNX Export'],
      features: ['Custom PyTorch Dataset with Albumentations/Transforms', 'Confusion matrix & per-class precision/recall', 'ONNX quantized inference benchmark', 'FastAPI image upload endpoint'],
      developmentSteps: [
        'Curate a public surface/PCB defect image dataset and verify class balance',
        'Implement PyTorch Dataset and DataLoader with geometric and lighting augmentations',
        'Fine-tune a pretrained MobileNetV3 backbone with cosine learning rate schedule',
        'Evaluate macro-F1 and inspect misclassified samples with Grad-CAM',
        'Export the trained model to ONNX and benchmark CPU inference latency',
        'Wrap ONNX Runtime in a FastAPI endpoint with Pydantic validation and Dockerfile'
      ],
      relatedTopicIds: ['aiml-nn-pytorch', 'aiml-cnn-cv', 'aiml-serving']
    },
    {
      title: 'Hybrid RAG Technical Docs Assistant with Evaluation Suite',
      difficulty: 'medium',
      description: 'Create a Retrieval-Augmented Generation assistant that ingests engineering PDFs/markdown, performs hybrid BM25 + dense vector search with reranking, and runs automated faithfulness checks.',
      whyBuildIt: 'Moves beyond basic chatbot demos by proving retrieval recall and hallucination control with measurable evals.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'FastAPI', 'Hugging Face Embeddings', 'FAISS / Qdrant', 'Pytest'],
      skillsLearned: ['Hybrid Retrieval', 'Cross-Encoder Reranking', 'Automated RAG Evaluation'],
      features: ['PDF/Markdown chunking with section metadata', 'BM25 + dense vector hybrid retrieval', 'Cross-encoder reranker with inline page citations', 'Automated 30-question eval harness'],
      developmentSteps: [
        'Build a document parser that splits PDFs/Markdown into overlapping chunks preserving headings and page numbers',
        'Index chunks into both a BM25 lexical index and a FAISS/Qdrant dense vector index',
        'Implement reciprocal rank fusion (RRF) and cross-encoder reranking for top-k context selection',
        'Create a structured prompt template enforcing inline citations and explicit "not found" abstention',
        'Author a 30-question golden evaluation set with expected source chunks',
        'Write a pytest evaluation script measuring Hit@5 retrieval recall and citation accuracy'
      ],
      relatedTopicIds: ['aiml-transformers', 'aiml-rag-llm', 'aiml-monitoring']
    },
    {
      title: 'Domain-Specific LoRA Fine-Tuned Structured Extractor',
      difficulty: 'medium',
      description: 'Fine-tune a compact open-weights language model using QLoRA to convert messy job descriptions or invoices into strict JSON schemas, outperforming zero-shot prompting.',
      whyBuildIt: 'Demonstrates practical parameter-efficient fine-tuning and cost/latency benchmarking.',
      estimatedTime: '2-3 weeks',
      technologies: ['Python', 'PyTorch', 'Hugging Face PEFT', 'bitsandbytes', 'Pydantic'],
      skillsLearned: ['QLoRA Fine-Tuning', 'Schema Validation', 'Benchmarking'],
      features: ['Synthetic + curated instruction dataset', '4-bit QLoRA training script', 'Pydantic JSON schema compliance checker', 'Zero-shot vs fine-tuned accuracy & latency table'],
      developmentSteps: [
        'Define a strict Pydantic JSON schema for invoice or job-posting entity extraction',
        'Assemble 500+ labeled training/validation examples and split cleanly',
        'Benchmark a base small LLM zero-shot on JSON validity and field-level F1',
        'Configure 4-bit QLoRA with Hugging Face PEFT and train on free GPU (Colab/Kaggle)',
        'Merge or load LoRA adapter and run constrained/validated inference',
        'Publish a comparison report of JSON validity rate, F1, and tokens/sec'
      ],
      relatedTopicIds: ['aiml-transformers', 'aiml-peft', 'aiml-monitoring']
    },
    {
      title: 'Production Real-Time Fraud & Anomaly Scoring Microservice',
      difficulty: 'hard',
      description: 'Architect a containerized ML inference platform with streaming feature computation, MLflow model registry, drift monitoring, and shadow deployment testing.',
      whyBuildIt: 'Showcases full-lifecycle MLOps engineering from feature parity to production observability.',
      estimatedTime: '4-5 weeks',
      technologies: ['Python', 'FastAPI', 'XGBoost', 'Redis', 'MLflow', 'Docker'],
      skillsLearned: ['Online Feature Store', 'MLOps CI/CD', 'Drift Monitoring'],
      features: ['Redis-backed rolling transaction velocity features', 'MLflow model loading with hot-reload', 'Shadow model comparison logging', 'Automated drift alert endpoint'],
      developmentSteps: [
        'Design offline training and online Redis feature definitions ensuring identical computation logic',
        'Train an ensemble fraud classifier and register versioned artifacts in MLflow',
        'Build a FastAPI scoring service fetching real-time velocity features from Redis under 30ms',
        'Add shadow-mode routing to score a challenger model alongside the champion',
        'Implement PSI feature drift calculation over sliding request windows',
        'Package the API, Redis, and MLflow tracking server with Docker Compose and integration tests'
      ],
      relatedTopicIds: ['aiml-supervised', 'aiml-mlops-tracking', 'aiml-serving', 'aiml-system-design']
    }
  ],
  interviewPreparation: [
    'Explain the bias-variance tradeoff and how regularization (L1/L2), bagging, and boosting address each.',
    'Why does data leakage happen during scaling or imputation, and how do you prevent it?',
    'Compare ROC-AUC and PR-AUC; when is accuracy misleading?',
    'Derive scaled dot-product attention and explain why we divide by sqrt(d_k).',
    'How do you debug a PyTorch model whose training loss is NaN or stuck?',
    'Design a RAG pipeline for 1M technical documents: how do you evaluate retrieval vs generation separately?',
    'Explain LoRA and why updating low-rank matrices saves VRAM during fine-tuning.',
    'How do you detect and handle feature drift once a model is deployed in production?'
  ],
  recommendedResources: [
    { title: 'PyTorch Official Tutorials', type: 'documentation', url: 'https://pytorch.org/tutorials/' },
    { title: 'Scikit-Learn User Guide', type: 'documentation', url: 'https://scikit-learn.org/stable/user_guide.html' },
    { title: 'Hugging Face Learn & Docs', type: 'course', url: 'https://huggingface.co/learn' },
    { title: 'Google Rules of Machine Learning', type: 'article', url: 'https://developers.google.com/machine-learning/guides/rules-of-ml' }
  ]
};
