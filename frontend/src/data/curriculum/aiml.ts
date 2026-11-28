import { LearningModule } from '../learningCurriculum';

export const AIML_MODULES: LearningModule[] = [
  {
    id: 'ai-1',
    phaseNumber: 1,
    title: 'Module 1: Linear Algebra & Matrix Calculus',
    subtitle: 'Mathematical Foundations of Machine Learning',
    duration: '1-2 Weeks',
    description: 'Build deep intuition for vectors, matrix transformations, eigenvalues, and multivariable gradients—the mathematical engine behind every machine learning and deep learning model.',
    keyConcepts: [
      'Vectors, Dot Products & Norms: Measuring similarity (cosine similarity) and magnitude (L1/L2 norms) in high-dimensional feature spaces.',
      'Matrices as Linear Transformations: Understanding how weight matrices rotate, scale, and project input data across vector spaces.',
      'Eigenvalues, Eigenvectors & SVD: Decomposing matrices into principal directions of variance, forming the basis of PCA and low-rank approximations.',
      'Gradients, Jacobians & Chain Rule: Computing partial derivatives of scalar loss functions with respect to tensors to drive gradient descent.'
    ],
    practicalExercise: 'Derive the gradient of a mean-squared-error linear regression model by hand and verify it numerically.',
    quizFocus: 'Matrix multiplication dimensions, dot product geometry, eigenvalues/SVD, and multivariable chain rule.',
    detailedPointToPoint: [
      {
        heading: '1. Vector Spaces, Norms & Geometric Similarity',
        points: [
          'In machine learning, every data sample (an image, sentence embedding, or user profile) is represented as a point or vector in an n-dimensional space.',
          'The dot product measures both alignment and magnitude; normalizing by vector lengths yields cosine similarity, which is invariant to scale and widely used in semantic search.',
          'L1 norm (sum of absolute values) encourages sparsity in model weights (Lasso), while L2 norm (Euclidean length) penalizes large weights smoothly (Ridge).'
        ]
      },
      {
        heading: '2. Matrix Decompositions & Multivariable Calculus',
        points: [
          'Matrix multiplication composes linear transformations; an (m × n) matrix maps an n-dimensional vector into an m-dimensional space.',
          'Eigenvectors represent directions that only scale (never rotate) under a linear transformation, and Singular Value Decomposition (SVD) generalizes this to any rectangular matrix.',
          'The gradient vector points in the direction of steepest ascent of a loss surface; subtracting a learning-rate-scaled gradient moves parameters toward a minimum.'
        ]
      }
    ]
  },
  {
    id: 'ai-2',
    phaseNumber: 2,
    title: 'Module 2: Python Data Processing with NumPy & Pandas',
    subtitle: 'Vectorized Computation & Feature Engineering',
    duration: '1-2 Weeks',
    description: 'Master high-performance vectorized array operations, broadcasting, tabular data wrangling, missing-value imputation, and leak-free feature engineering.',
    keyConcepts: [
      'Vectorization & Broadcasting: Eliminating slow Python loops by operating on contiguous C-backed memory buffers and broadcasting mismatched tensor shapes.',
      'Data Cleaning & Imputation: Handling missing values, outliers, and skewed distributions without introducing bias.',
      'Categorical Encoding & Scaling: Choosing between One-Hot, Ordinal, and Target encoding, plus Standardization vs. Min-Max scaling.',
      'Preventing Data Leakage: Why scalers and encoders must be fit exclusively on training splits before transforming validation and test sets.'
    ],
    practicalExercise: 'Clean a noisy real-world tabular dataset, engineer domain features, and build a leak-free preprocessing pipeline.',
    quizFocus: 'NumPy broadcasting rules, handling imbalanced/missing data, and preventing train-test data leakage.',
    detailedPointToPoint: [
      {
        heading: '1. Vectorized Computing & Memory Efficiency',
        points: [
          'Python loops incur interpreter overhead on every iteration; NumPy arrays store homogeneous types in contiguous memory, enabling SIMD CPU acceleration.',
          'Broadcasting automatically expands dimensions of size 1 during arithmetic operations, allowing concise, loop-free normalization across entire batches.',
          'Understanding views versus copies prevents subtle bugs where mutating a slice unintentionally alters the original dataset.'
        ]
      },
      {
        heading: '2. Feature Engineering & Data Leakage Prevention',
        points: [
          'Tree-based models (Random Forests, XGBoost) are invariant to monotonic feature scaling, whereas linear models, SVMs, and neural networks require standardized inputs.',
          'Computing global means, medians, or target encodings across the entire dataset before splitting leaks test-set statistics into training, inflating validation scores.',
          'Time-series datasets must always use chronological splits rather than random shuffling to avoid future-to-past leakage.'
        ]
      }
    ]
  },
  {
    id: 'ai-3',
    phaseNumber: 3,
    title: 'Module 3: Supervised Learning Algorithms',
    subtitle: 'Regression, Classification & Ensemble Methods',
    duration: '1-2 Weeks',
    description: 'Understand the mathematical intuition, bias-variance trade-offs, and evaluation metrics behind linear models, decision trees, ensembles, and gradient boosting.',
    keyConcepts: [
      'Bias-Variance Trade-off: Diagnosing underfitting (high bias) versus overfitting (high variance) via learning curves and cross-validation.',
      'Linear & Logistic Regression: Modeling continuous targets and log-odds probabilities with L1/L2 regularization.',
      'Decision Trees & Random Forests: Splitting features by Gini impurity or entropy, and reducing variance through bootstrap aggregation (bagging).',
      'Gradient Boosting (XGBoost/LightGBM): Sequentially fitting weak learners to residual errors for state-of-the-art tabular performance.'
    ],
    practicalExercise: 'Compare Logistic Regression, Random Forest, and Gradient Boosting on an imbalanced classification task using Precision-Recall AUC.',
    quizFocus: 'Bias-variance trade-off, bagging vs. boosting, and classification metrics (Precision, Recall, F1, ROC-AUC).',
    detailedPointToPoint: [
      {
        heading: '1. Bias-Variance Trade-off & Model Evaluation',
        points: [
          'High-bias models make overly simplistic assumptions and miss underlying patterns (underfitting); high-variance models memorize noise in the training set (overfitting).',
          'Accuracy is misleading on imbalanced datasets (e.g., 99% non-fraud); Precision, Recall, F1-score, and PR-AUC measure true minority-class performance.',
          'K-fold cross-validation evaluates generalization stability across multiple data partitions before touching the held-out test set.'
        ]
      },
      {
        heading: '2. Ensembles: Bagging vs. Boosting',
        points: [
          'Bagging (Random Forests) trains many deep, independent trees on bootstrapped samples and feature subsets, averaging predictions to slash variance.',
          'Boosting trains shallow trees sequentially, where each new tree corrects the pseudo-residuals of the ensemble so far, reducing bias.',
          'Regularization hyperparameters (max_depth, learning_rate, subsample) keep gradient boosted trees from overfitting noisy labels.'
        ]
      }
    ]
  },
  {
    id: 'ai-4',
    phaseNumber: 4,
    title: 'Module 4: Unsupervised Clustering & PCA',
    subtitle: 'Pattern Discovery & Dimensionality Reduction',
    duration: '1-2 Weeks',
    description: 'Discover hidden structure in unlabeled data using clustering algorithms, density estimation, and linear/non-linear dimensionality reduction.',
    keyConcepts: [
      'K-Means Clustering & Inertia: Partitioning data into k Voronoi cells, choosing k via the Elbow Method and Silhouette Score.',
      'Density-Based Clustering (DBSCAN): Discovering arbitrary-shaped clusters and isolating outliers without pre-specifying cluster counts.',
      'Principal Component Analysis (PCA): Projecting high-dimensional correlated features onto orthogonal axes that maximize explained variance.',
      'Non-Linear Projections (t-SNE & UMAP): Visualizing local manifold neighborhoods in 2D/3D embedding spaces.'
    ],
    practicalExercise: 'Segment customer behavior using K-Means and DBSCAN, then compress features with PCA while preserving 95% explained variance.',
    quizFocus: 'K-Means assumptions, DBSCAN vs. K-Means, and PCA variance retention.',
    detailedPointToPoint: [
      {
        heading: '1. Clustering Algorithms & Geometry',
        points: [
          'K-Means minimizes within-cluster squared Euclidean distance, which assumes spherical, similarly sized clusters and is sensitive to outliers and initialization (solved via K-Means++).',
          'DBSCAN groups densely packed points based on epsilon radius and minimum neighbors, naturally labeling sparse points as noise.',
          'Silhouette Score measures how similar a point is to its own cluster compared to the nearest neighboring cluster, ranging from -1 to +1.'
        ]
      },
      {
        heading: '2. Dimensionality Reduction & Curse of Dimensionality',
        points: [
          'As feature dimensions grow, distances between points become nearly uniform (the curse of dimensionality), degrading distance-based algorithms.',
          'PCA centers the data and computes eigenvectors of the covariance matrix, keeping the top k components that capture the highest cumulative variance.',
          'Unlike PCA, t-SNE and UMAP are non-linear visualization tools; distances between far-apart clusters in t-SNE plots should not be over-interpreted.'
        ]
      }
    ]
  },
  {
    id: 'ai-5',
    phaseNumber: 5,
    title: 'Module 5: Deep Learning & Neural Networks',
    subtitle: 'Perceptrons, Activations & Backpropagation',
    duration: '1-2 Weeks',
    description: 'Master how multi-layer perceptrons learn hierarchical representations through forward passes, non-linear activations, loss functions, and backpropagation.',
    keyConcepts: [
      'Non-Linear Activation Functions: Why ReLU, GELU, Sigmoid, and Softmax are required—and how ReLU mitigates vanishing gradients.',
      'Backpropagation Mechanics: Applying the chain rule backward from the loss node to compute parameter gradients in a single reverse pass.',
      'Optimization Algorithms: Comparing SGD with Momentum, RMSProp, and AdamW (decoupled weight decay) on loss landscapes.',
      'Regularization & Normalization: Stabilizing deep training with Batch/Layer Normalization, Dropout, and Early Stopping.'
    ],
    practicalExercise: 'Trace forward and backward passes for a 2-layer neural network and diagnose vanishing/exploding gradient scenarios.',
    quizFocus: 'Activation functions, backpropagation chain rule, AdamW vs. SGD, and Dropout/BatchNorm.',
    detailedPointToPoint: [
      {
        heading: '1. Architecture, Activations & Backpropagation',
        points: [
          'Without non-linear activation functions between layers, any stack of linear layers collapses mathematically into a single linear transformation.',
          'Sigmoid and Tanh saturate at extreme values, shrinking gradients toward zero (vanishing gradients); ReLU and GELU maintain strong gradient flow for positive activations.',
          'Backpropagation caches intermediate forward-pass activations and applies the chain rule layer by layer from output loss back to input weights.'
        ]
      },
      {
        heading: '2. Training Dynamics & Regularization',
        points: [
          'AdamW adapts per-parameter learning rates using first and second moment estimates while applying weight decay separately from gradient scaling.',
          'Batch Normalization normalizes activations across the mini-batch to reduce internal covariate shift; Layer Normalization normalizes across features per sample, making it ideal for sequences and Transformers.',
          'Dropout randomly zeroes activations during training to prevent co-adaptation of neurons, acting as an implicit ensemble.'
        ]
      }
    ]
  },
  {
    id: 'ai-6',
    phaseNumber: 6,
    title: 'Module 6: PyTorch Framework & Autograd',
    subtitle: 'Dynamic Computation Graphs & Training Loops',
    duration: '1-2 Weeks',
    description: 'Learn how modern deep learning frameworks construct dynamic computation graphs, manage GPU tensor memory, and structure reproducible training pipelines.',
    keyConcepts: [
      'Dynamic Computation Graphs (Autograd): How PyTorch tracks tensor operations on the fly to compute exact gradients via backward().',
      'Module & Dataset Abstractions: Decoupling model architecture (nn.Module) from batched asynchronous data loading (Dataset/DataLoader).',
      'Mixed-Precision Training (FP16/BF16): Accelerating matrix multiplications on Tensor Cores while preserving numerical stability.',
      'Gradient Accumulation & Clipping: Simulating large batch sizes on limited VRAM and preventing exploding gradients.'
    ],
    practicalExercise: 'Design a modular training loop with validation checkpointing, learning rate scheduling, and gradient clipping.',
    quizFocus: 'Autograd graph lifecycle, zero_grad()/backward()/step() order, and mixed-precision training.',
    detailedPointToPoint: [
      {
        heading: '1. Autograd & Training Loop Lifecycle',
        points: [
          'Every operation on a tensor with requires_grad=True appends a node to a dynamic directed acyclic graph (DAG) that is freed after backward() completes.',
          'Gradients accumulate by default in .grad attributes; forgetting to zero gradients between batches causes unintended gradient summation across steps.',
          'Switching between model.train() and model.eval() (paired with torch.no_grad()) ensures Dropout and BatchNorm behave correctly during inference.'
        ]
      },
      {
        heading: '2. Scaling Training on GPUs',
        points: [
          'BFloat16 retains the same dynamic exponent range as FP32, eliminating the need for loss scaling required by standard FP16.',
          'Gradient clipping caps the global L2 norm of gradients before the optimizer step, stabilizing recurrent and transformer training.'
        ]
      }
    ]
  },
  {
    id: 'ai-7',
    phaseNumber: 7,
    title: 'Module 7: Convolutional Networks for Computer Vision',
    subtitle: 'Spatial Hierarchies, ResNets & Object Detection',
    duration: '1-2 Weeks',
    description: 'Understand how Convolutional Neural Networks exploit spatial locality and translation equivariance to power image classification, segmentation, and detection.',
    keyConcepts: [
      'Convolution Kernels, Stride & Padding: Extracting low-level edges and high-level semantic textures with shared spatial weights.',
      'Receptive Fields & Pooling: Expanding spatial context across deeper layers while reducing memory footprint.',
      'Residual Connections (ResNets): Using skip connections (x + F(x)) to train ultra-deep networks without degradation.',
      'Transfer Learning & Fine-Tuning: Adapting pre-trained ImageNet backbones to domain-specific vision tasks with limited labeled data.'
    ],
    practicalExercise: 'Calculate output feature map dimensions across conv/pool layers and design a transfer-learning strategy for medical or industrial imagery.',
    quizFocus: 'Convolution parameter sharing, receptive fields, residual skip connections, and transfer learning.',
    detailedPointToPoint: [
      {
        heading: '1. Spatial Convolutions & Parameter Efficiency',
        points: [
          'Unlike fully connected layers that assign a separate weight to every pixel, a convolutional filter slides across the image, sharing weights and achieving translation equivariance.',
          'Early layers learn universal Gabor-like edge and color detectors; deeper layers combine them into object parts and full semantic concepts.',
          '1×1 convolutions act as cross-channel linear projections, enabling dimensionality reduction (bottlenecks) with minimal compute.'
        ]
      },
      {
        heading: '2. Deep Architectures & Transfer Learning',
        points: [
          'Residual skip connections create an unimpeded gradient highway directly to earlier layers, solving the degradation problem in 50+ layer networks.',
          'When fine-tuning a pre-trained backbone on a small dataset, freeze early feature extractors first and train only the new classification head before unfreezing top blocks with a low learning rate.'
        ]
      }
    ]
  },
  {
    id: 'ai-8',
    phaseNumber: 8,
    title: 'Module 8: Transformers & Self-Attention Mechanisms',
    subtitle: 'Sequence Modeling & Large Language Models',
    duration: '1-2 Weeks',
    description: 'Deconstruct the Transformer architecture—from scaled dot-product self-attention and positional encodings to KV-caching and autoregressive LLM decoding.',
    keyConcepts: [
      'Scaled Dot-Product Self-Attention: Computing Query, Key, and Value projections and scaling by 1/√d_k to prevent softmax saturation.',
      'Multi-Head Attention & Positional Encodings: Attending to multiple syntactic/semantic subspaces simultaneously while injecting token order (RoPE/Sinusoidal).',
      'Encoder-Only vs. Decoder-Only Architectures: Understanding BERT-style bidirectional representations versus GPT-style causal masked generation.',
      'Inference Optimization (KV Cache & Decoding): Accelerating autoregressive generation and controlling randomness via Temperature, Top-K, and Top-P.'
    ],
    practicalExercise: 'Trace attention weight matrices across a sentence and compare greedy, beam, and nucleus (Top-P) sampling behaviors.',
    quizFocus: 'Q/K/V attention math, causal masking, positional encoding, and LLM decoding strategies.',
    detailedPointToPoint: [
      {
        heading: '1. Self-Attention & Multi-Head Mechanics',
        points: [
          'Self-attention computes pairwise relevance between every token in a sequence in O(n²) parallel operations, eliminating the sequential bottleneck of RNNs.',
          'Dividing QK^T by √d_k keeps dot-product variance near 1 so softmax gradients do not vanish in high dimensions.',
          'Multi-head attention splits the embedding into independent heads, allowing one head to track pronoun coreference while another tracks syntactic dependencies.'
        ]
      },
      {
        heading: '2. Causal Masking & Autoregressive Inference',
        points: [
          'Decoder-only LLMs apply a triangular causal mask before softmax so token t can only attend to tokens ≤ t during parallel training.',
          'During generation, caching previously computed Key and Value tensors (KV Cache) avoids redundant recomputation, reducing per-token complexity from quadratic to linear.'
        ]
      }
    ]
  },
  {
    id: 'ai-9',
    phaseNumber: 9,
    title: 'Module 9: Retrieval-Augmented Generation (RAG)',
    subtitle: 'Embeddings, Vector Databases & Grounded AI',
    duration: '1-2 Weeks',
    description: 'Architect production RAG systems that ground Large Language Models in private, up-to-date knowledge bases while minimizing hallucinations.',
    keyConcepts: [
      'Chunking & Embedding Strategies: Balancing semantic completeness against retrieval precision using overlapping, recursive, and structure-aware chunking.',
      'Vector Indexing (HNSW & IVF): Understanding approximate nearest neighbor (ANN) search trade-offs between recall, latency, and RAM.',
      'Hybrid Search & Reranking: Combining dense semantic embeddings with sparse BM25 keyword search, followed by cross-encoder reranking.',
      'RAG Evaluation (RAGAS): Measuring Context Precision, Context Recall, Faithfulness, and Answer Relevance.'
    ],
    practicalExercise: 'Design an end-to-end hybrid RAG pipeline with metadata filtering, cross-encoder reranking, and citation verification.',
    quizFocus: 'Chunking trade-offs, HNSW vector search, hybrid retrieval, and hallucination mitigation.',
    detailedPointToPoint: [
      {
        heading: '1. Ingestion, Chunking & Hybrid Retrieval',
        points: [
          'Chunks that are too large dilute embedding vectors with unrelated topics; chunks that are too small lose crucial surrounding context.',
          'Dense vector embeddings excel at semantic similarity ("car" vs. "automobile") but struggle with exact part numbers, acronyms, or error codes—where sparse BM25 excels.',
          'Reciprocal Rank Fusion (RRF) merges dense and sparse rankings, and a cross-encoder reranker jointly scores top candidates for high precision.'
        ]
      },
      {
        heading: '2. Grounding & Evaluation Metrics',
        points: [
          'Faithfulness checks whether every claim in the generated response is strictly supported by the retrieved context chunks.',
          'Context Recall verifies whether the retriever actually surfaced the documents needed to answer the query—separating retrieval failures from generator failures.'
        ]
      }
    ]
  },
  {
    id: 'ai-10',
    phaseNumber: 10,
    title: 'Module 10: Autonomous AI Agents & Tool Calling',
    subtitle: 'ReAct Loops, Memory & Multi-Agent Systems',
    duration: '1-2 Weeks',
    description: 'Design reliable agentic workflows capable of structured tool calling, multi-step planning, state persistence, and human-in-the-loop guardrails.',
    keyConcepts: [
      'Structured Tool Calling & Schemas: Binding deterministic APIs and JSON schemas so LLMs invoke external tools reliably.',
      'ReAct (Reason + Act) & Planning Loops: Iterating through Thought, Action, and Observation cycles with bounded step budgets.',
      'Short-Term vs. Long-Term Agent Memory: Managing sliding context windows, episodic summaries, and persistent semantic memory.',
      'Guardrails & Evaluation: Preventing infinite loops, prompt injection via tool outputs, and unauthorized side effects.'
    ],
    practicalExercise: 'Architect a multi-step research agent with structured tool schemas, retry policies, and human approval gates for destructive actions.',
    quizFocus: 'ReAct architecture, structured function calling, agent memory, and safety guardrails.',
    detailedPointToPoint: [
      {
        heading: '1. Agent Loops & Tool Use Reliability',
        points: [
          'An AI agent differs from a single-turn prompt by operating in a feedback loop: it plans an action, executes a tool, inspects the environment observation, and adapts.',
          'Strict JSON schema validation and clear tool descriptions dramatically reduce malformed arguments and hallucinated tool calls.',
          'Always enforce maximum iteration limits and token budgets to prevent runaway loops when an external tool returns unexpected errors.'
        ]
      },
      {
        heading: '2. Security & Human-in-the-Loop Guardrails',
        points: [
          'Untrusted web pages or documents retrieved by an agent can contain indirect prompt injections attempting to hijack tool calls.',
          'High-impact actions (sending emails, modifying databases, executing payments) should require explicit user confirmation or deterministic policy checks.'
        ]
      }
    ]
  },
  {
    id: 'ai-11',
    phaseNumber: 11,
    title: 'Module 11: 🎓 Full Course Comprehensive Certification Exam',
    subtitle: 'Final Master Certification Assessment',
    duration: 'Final Exam',
    description: 'Complete the master certification exam to earn your Acharya® AI & ML Engineer Certification!',
    keyConcepts: [
      'Mathematical & Classical ML Foundations: Linear algebra, bias-variance, ensembles, and clustering.',
      'Deep Learning & Transformers: Backpropagation, PyTorch autograd, CNNs, and self-attention.',
      'Applied Generative AI Systems: Hybrid RAG architectures, vector search, and autonomous agents.',
      'Production ML Rigor: Leak-free pipelines, evaluation metrics, and safety guardrails.'
    ],
    practicalExercise: 'Complete and pass the final AI certification exam with 60%+ accuracy.',
    quizFocus: 'Full AI & ML curriculum benchmark.',
    isFinalCertification: true,
    detailedPointToPoint: [
      {
        heading: '1. Master Certification Assessment Overview',
        points: [
          'Evaluates end-to-end understanding from linear algebra and classical supervised learning through Transformers, RAG, and AI Agents.',
          'Focus on architectural reasoning, metric selection, and diagnosing failure modes like overfitting, data leakage, and retrieval misses.'
        ]
      }
    ]
  },
  {
    id: 'ai-12',
    phaseNumber: 12,
    title: 'Module 12: 🎙️ AI Voice Technical Mock Interview',
    subtitle: 'Live Interactive Voice Assessment',
    duration: '1-2 Hours',
    description: 'Undergo an AI-powered voice mock technical interview. The AI speaks technical questions out loud, transcribes your spoken answer, and provides instant audio evaluation!',
    keyConcepts: [
      'First-Principles ML Explanations: Articulating backpropagation, attention, and regularization clearly without slides.',
      'System Design Defense: Explaining RAG chunking, vector indexing, and agent guardrails for production workloads.',
      'Real-Time Speech Evaluation: Receiving immediate spoken feedback on technical depth and accuracy.',
      'Interview Readiness: Building confidence for senior AI/ML engineering interviews.'
    ],
    practicalExercise: 'Complete a 5-question AI Voice Technical Mock Interview with speech recognition and text-to-speech feedback.',
    quizFocus: 'Live spoken response accuracy and technical depth.',
    isMockInterviewModule: true,
    detailedPointToPoint: [
      {
        heading: '1. AI Voice Mock Technical Interview Guidelines',
        points: [
          'Press the microphone button to start speaking your answer clearly.',
          'The AI transcribes your spoken answer and evaluates technical accuracy.',
          'If your answer is wrong or incomplete, the AI explains why and provides the complete correct answer.',
          'Complete all 5 technical interview questions to pass Module 12!'
        ]
      }
    ]
  }
];
