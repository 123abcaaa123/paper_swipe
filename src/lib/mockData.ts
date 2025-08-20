import { Paper } from '@/types/paper'

export const mockPapers: Paper[] = [
  {
    id: "1",
    title: "Attention Is All You Need",
    abstract: "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. The best performing models also connect the encoder and decoder through an attention mechanism. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
    authors: [
      { name: "Ashish Vaswani", affiliation: "Google Brain" },
      { name: "Noam Shazeer", affiliation: "Google Brain" },
      { name: "Niki Parmar", affiliation: "Google Research" }
    ],
    year: 2017,
    publishedAt: "2017-06",
    citations: 70000,
    venue: "NeurIPS",
    doi: "10.48550/arXiv.1706.03762",
    oaLink: "https://arxiv.org/abs/1706.03762",
    isOA: true,
    concepts: [
      { id: "c1", name: "Attention Mechanism", score: 0.95 },
      { id: "c2", name: "Transformer", score: 0.90 },
      { id: "c3", name: "Neural Machine Translation", score: 0.85 }
    ]
  },
  {
    id: "2",
    title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    abstract: "We introduce a new language representation model called BERT, which stands for Bidirectional Encoder Representations from Transformers. Unlike recent language representation models, BERT is designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.",
    authors: [
      { name: "Jacob Devlin", affiliation: "Google AI Language" },
      { name: "Ming-Wei Chang", affiliation: "Google AI Language" },
      { name: "Kenton Lee", affiliation: "Google AI Language" }
    ],
    year: 2018,
    publishedAt: "2018-10",
    citations: 45000,
    venue: "NAACL",
    doi: "10.18653/v1/N19-1423",
    oaLink: "https://arxiv.org/abs/1810.04805",
    isOA: true,
    concepts: [
      { id: "c1", name: "BERT", score: 0.98 },
      { id: "c2", name: "Pre-training", score: 0.92 },
      { id: "c3", name: "Language Model", score: 0.88 }
    ]
  },
  {
    id: "3",
    title: "Language Models are Few-Shot Learners",
    abstract: "Recent work has demonstrated substantial gains on many NLP tasks and benchmarks by pre-training on a large corpus of text followed by fine-tuning on a specific task. While typically task-agnostic in architecture, this method still requires task-specific fine-tuning datasets of thousands or tens of thousands of examples. By contrast, humans can generally perform a new language task from only a few examples or from simple instructions.",
    authors: [
      { name: "Tom B. Brown", affiliation: "OpenAI" },
      { name: "Benjamin Mann", affiliation: "OpenAI" },
      { name: "Nick Ryder", affiliation: "OpenAI" }
    ],
    year: 2020,
    publishedAt: "2020-05",
    citations: 25000,
    venue: "NeurIPS",
    doi: "10.48550/arXiv.2005.14165",
    oaLink: "https://arxiv.org/abs/2005.14165",
    isOA: true,
    concepts: [
      { id: "c1", name: "GPT-3", score: 0.95 },
      { id: "c2", name: "Few-shot Learning", score: 0.90 },
      { id: "c3", name: "Large Language Model", score: 0.93 }
    ]
  },
  {
    id: "4",
    title: "Deep Residual Learning for Image Recognition",
    abstract: "Deeper neural networks are more difficult to train. We present a residual learning framework to ease the training of networks that are substantially deeper than those used previously. We explicitly reformulate the layers as learning residual functions with reference to the layer inputs, instead of learning unreferenced functions.",
    authors: [
      { name: "Kaiming He", affiliation: "Microsoft Research" },
      { name: "Xiangyu Zhang", affiliation: "Microsoft Research" },
      { name: "Shaoqing Ren", affiliation: "Microsoft Research" }
    ],
    year: 2016,
    publishedAt: "2016-06",
    citations: 120000,
    venue: "CVPR",
    doi: "10.1109/CVPR.2016.90",
    oaLink: "https://arxiv.org/abs/1512.03385",
    isOA: true,
    concepts: [
      { id: "c1", name: "ResNet", score: 0.98 },
      { id: "c2", name: "Deep Learning", score: 0.90 },
      { id: "c3", name: "Computer Vision", score: 0.85 }
    ]
  },
  {
    id: "5",
    title: "Generative Adversarial Networks",
    abstract: "We propose a new framework for estimating generative models via an adversarial process, in which we simultaneously train two models: a generative model G that captures the data distribution, and a discriminative model D that estimates the probability that a sample came from the training data rather than G.",
    authors: [
      { name: "Ian J. Goodfellow", affiliation: "Université de Montréal" },
      { name: "Jean Pouget-Abadie", affiliation: "Université de Montréal" },
      { name: "Mehdi Mirza", affiliation: "Université de Montréal" }
    ],
    year: 2014,
    publishedAt: "2014-06",
    citations: 55000,
    venue: "NIPS",
    doi: "10.48550/arXiv.1406.2661",
    oaLink: "https://arxiv.org/abs/1406.2661",
    isOA: true,
    concepts: [
      { id: "c1", name: "GAN", score: 0.98 },
      { id: "c2", name: "Generative Model", score: 0.92 },
      { id: "c3", name: "Adversarial Training", score: 0.90 }
    ]
  },
  {
    id: "6",
    title: "You Only Look Once: Unified, Real-Time Object Detection",
    abstract: "We present YOLO, a new approach to object detection. Prior work on object detection repurposes classifiers to perform detection. Instead, we frame object detection as a regression problem to spatially separated bounding boxes and associated class probabilities.",
    authors: [
      { name: "Joseph Redmon", affiliation: "University of Washington" },
      { name: "Santosh Divvala", affiliation: "University of Washington" },
      { name: "Ross Girshick", affiliation: "Facebook AI Research" }
    ],
    year: 2016,
    citations: 35000,
    venue: "CVPR",
    doi: "10.1109/CVPR.2016.91",
    oaLink: "https://arxiv.org/abs/1506.02640",
    isOA: true,
    concepts: [
      { id: "c1", name: "YOLO", score: 0.98 },
      { id: "c2", name: "Object Detection", score: 0.95 },
      { id: "c3", name: "Real-time", score: 0.88 }
    ]
  },
  {
    id: "7",
    title: "Neural Machine Translation by Jointly Learning to Align and Translate",
    abstract: "Neural machine translation is a recently proposed approach to machine translation. Unlike the traditional statistical machine translation, the neural machine translation aims at building a single neural network that can be jointly tuned to maximize the translation performance.",
    authors: [
      { name: "Dzmitry Bahdanau", affiliation: "Université de Montréal" },
      { name: "Kyunghyun Cho", affiliation: "University of Toronto" },
      { name: "Yoshua Bengio", affiliation: "Université de Montréal" }
    ],
    year: 2015,
    citations: 28000,
    venue: "ICLR",
    doi: "10.48550/arXiv.1409.0473",
    oaLink: "https://arxiv.org/abs/1409.0473",
    isOA: true,
    concepts: [
      { id: "c1", name: "Neural Machine Translation", score: 0.98 },
      { id: "c2", name: "Attention", score: 0.92 },
      { id: "c3", name: "Seq2Seq", score: 0.88 }
    ]
  },
  {
    id: "8",
    title: "Adam: A Method for Stochastic Optimization",
    abstract: "We introduce Adam, an algorithm for first-order gradient-based optimization of stochastic objective functions, based on adaptive estimates of lower-order moments. The method is straightforward to implement, is computationally efficient, has little memory requirements, is invariant to diagonal rescaling of the gradients, and is well suited for problems that are large in terms of data and/or parameters.",
    authors: [
      { name: "Diederik P. Kingma", affiliation: "University of Amsterdam" },
      { name: "Jimmy Ba", affiliation: "University of Toronto" }
    ],
    year: 2015,
    citations: 40000,
    venue: "ICLR",
    doi: "10.48550/arXiv.1412.6980",
    oaLink: "https://arxiv.org/abs/1412.6980",
    isOA: true,
    concepts: [
      { id: "c1", name: "Adam Optimizer", score: 0.98 },
      { id: "c2", name: "Stochastic Optimization", score: 0.92 },
      { id: "c3", name: "Gradient Descent", score: 0.85 }
    ]
  },
  {
    id: "9",
    title: "Dropout: A Simple Way to Prevent Neural Networks from Overfitting",
    abstract: "Deep neural nets with a large number of parameters are very powerful machine learning systems. However, overfitting is a serious problem in such networks. Large networks are also slow to use, making it difficult to deal with overfitting by combining the predictions of many different large neural nets at test time.",
    authors: [
      { name: "Nitish Srivastava", affiliation: "University of Toronto" },
      { name: "Geoffrey Hinton", affiliation: "University of Toronto" },
      { name: "Alex Krizhevsky", affiliation: "University of Toronto" }
    ],
    year: 2014,
    citations: 32000,
    venue: "JMLR",
    doi: "10.5555/2627435.2670313",
    oaLink: "https://jmlr.org/papers/v15/srivastava14a.html",
    isOA: true,
    concepts: [
      { id: "c1", name: "Dropout", score: 0.98 },
      { id: "c2", name: "Regularization", score: 0.92 },
      { id: "c3", name: "Overfitting", score: 0.88 }
    ]
  },
  {
    id: "10",
    title: "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift",
    abstract: "Training Deep Neural Networks is complicated by the fact that the distribution of each layer's inputs changes during training, as the parameters of the previous layers change. This slows down the training by requiring lower learning rates and careful parameter initialization, and makes it notoriously hard to train models with saturating nonlinearities.",
    authors: [
      { name: "Sergey Ioffe", affiliation: "Google Inc." },
      { name: "Christian Szegedy", affiliation: "Google Inc." }
    ],
    year: 2015,
    citations: 38000,
    venue: "ICML",
    doi: "10.48550/arXiv.1502.03167",
    oaLink: "https://arxiv.org/abs/1502.03167",
    isOA: true,
    concepts: [
      { id: "c1", name: "Batch Normalization", score: 0.98 },
      { id: "c2", name: "Training Acceleration", score: 0.90 },
      { id: "c3", name: "Internal Covariate Shift", score: 0.85 }
    ]
  }
]