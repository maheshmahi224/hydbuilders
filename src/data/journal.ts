export type JournalArticle = {
  slug: string;
  title: string;
  category:
    | 'artificial-intelligence'
    | 'web3'
    | 'hardware'
    | 'engineering'
    | 'community'
    | 'research'
    | 'opinions';
  categoryLabel: string;
  summary: string;
  readingMinutes: number;
  byline: string;
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    code?: string;
    diagram?: string[];
  }[];
  takeaways: string[];
  relatedSlugs: string[];
  references: { label: string; url: string }[];
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'what-artificial-intelligence-actually-means',
    title: 'What artificial intelligence actually means',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'Separating statistical pattern learning, symbolic systems, deep learning, and generative models from marketing hype.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'beyond-the-buzzword',
        heading: 'Beyond a single label',
        paragraphs: [
          'Artificial intelligence is often discussed as if it were a single technology. In practice, it is an engineering umbrella spanning search algorithms, constraint solvers, statistical machine learning, deep neural networks, and generative models.',
          'A deterministic route planner in a logistics system and a transformer-based language model solve fundamentally different classes of problems, with different failure modes, data requirements, and verification costs.',
        ],
      },
      {
        id: 'nested-disciplines',
        heading: 'AI, machine learning, deep learning, and generative AI',
        paragraphs: [
          'Machine learning is a subset of AI where parameters are learned from data rather than hand-coded as explicit rules. Deep learning uses multi-layer neural networks capable of learning hierarchical representations from images, audio, or text.',
          'Generative AI refers to models trained to synthesise new sequences—text, code, images, or audio—conditioned on context. Choosing the simplest method that meets your reliability requirement is a core engineering skill.',
        ],
        diagram: ['Problem Definition', 'Baseline Heuristic', 'Dataset & Split', 'Model Training', 'Evaluation & Calibration', 'Monitored Inference'],
      },
      {
        id: 'engineering-discipline',
        heading: 'Evaluation defines credibility',
        paragraphs: [
          'An AI prototype becomes dependable only when its failure modes are measured against the real task. Precision, recall, calibration, latency, and human escalation paths matter far more in production than a single benchmark score.',
        ],
      },
    ],
    takeaways: [
      'AI is a broad engineering field, not a synonym for chatbots.',
      'Always compare learned models against a simple, interpretable baseline.',
      'Design evaluation datasets and human review paths before deployment.',
    ],
    relatedSlugs: ['how-large-language-models-generate-responses', 'understanding-ai-agents-and-tool-calling'],
    references: [
      { label: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
      { label: 'PyTorch Documentation', url: 'https://pytorch.org/docs/stable/index.html' },
    ],
  },
  {
    slug: 'how-large-language-models-generate-responses',
    title: 'How large language models generate responses',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'From tokenisation and transformer attention to autoregressive decoding and why fluency is not a guarantee of truth.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'tokens-not-words',
        heading: 'Tokens, embeddings, and attention',
        paragraphs: [
          'Before a language model processes a prompt, text is split into subword units called tokens. Each token maps to a high-dimensional vector embedding, and transformer layers use self-attention to weigh relationships across the entire context window.',
          'Crucially, the model does not look up facts in an exact relational database; it computes probability distributions over the next token given the preceding sequence.',
        ],
        diagram: ['Input Text', 'Tokeniser (BPE)', 'Token Embeddings', 'Transformer Attention Layers', 'Logits & Sampling', 'Decoded Token Stream'],
      },
      {
        id: 'decoding-and-hallucination',
        heading: 'Why fluent text can still be wrong',
        paragraphs: [
          'Because decoding selects probable continuations, a model can produce grammatically flawless sentences that cite non-existent APIs or misstate numbers. Lowering sampling temperature reduces randomness but does not eliminate factual errors.',
          'Grounding responses in retrieved evidence and validating structured outputs against schemas are essential engineering safeguards.',
        ],
      },
    ],
    takeaways: [
      'LLMs predict token distributions conditioned on context, not verified database records.',
      'Context windows have finite capacity and attention can degrade on buried details.',
      'Combine retrieval, schema validation, and automated evals for reliability.',
    ],
    relatedSlugs: ['how-retrieval-augmented-generation-works', 'understanding-vector-databases'],
    references: [
      { label: 'Hugging Face LLM Course', url: 'https://huggingface.co/learn/llm-course/chapter1/1' },
    ],
  },
  {
    slug: 'understanding-ai-agents-and-tool-calling',
    title: 'Understanding AI agents and tool calling',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'How agentic systems combine reasoning loops, structured tool schemas, memory, and human-in-the-loop controls.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'chatbots-vs-agents',
        heading: 'From single-turn replies to iterative action',
        paragraphs: [
          'A standard assistant responds in one pass. An AI agent operates inside a control loop: it inspects a goal, selects a declared tool, receives the tool output, updates its working context, and decides the next step.',
        ],
        diagram: ['User Goal', 'Reasoning Step', 'Structured Tool Call', 'Runtime Validation', 'Tool Execution', 'Human Approval / Output'],
      },
      {
        id: 'guardrails',
        heading: 'Permissions, budgets, and human oversight',
        paragraphs: [
          'Giving a probabilistic model access to write APIs or file systems introduces real operational risk. Well-engineered agents enforce narrow tool schemas, strict step and cost budgets, observability traces, and explicit human confirmation for irreversible actions.',
        ],
      },
    ],
    takeaways: [
      'Tool calling relies on structured schemas executed by deterministic application code.',
      'Always bound agent loops with maximum step counts and permission gates.',
      'Log every tool invocation for debugging and security auditing.',
    ],
    relatedSlugs: ['what-is-model-context-protocol', 'how-retrieval-augmented-generation-works'],
    references: [
      { label: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' },
    ],
  },
  {
    slug: 'what-is-model-context-protocol',
    title: 'What is Model Context Protocol?',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'Standardising how AI applications discover and invoke external tools, resources, and prompts cleanly.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'integration-problem',
        heading: 'Solving the N-by-M integration problem',
        paragraphs: [
          'Without a shared protocol, every AI client had to write custom glue code for every repository, database, or API. Model Context Protocol (MCP) defines a standard JSON-RPC interface between an AI host/client and lightweight capability servers.',
        ],
        code: `{\n  "jsonrpc": "2.0",\n  "method": "tools/call",\n  "params": {\n    "name": "search_glossary",\n    "arguments": { "query": "MQTT" }\n  }\n}`,
      },
      {
        id: 'security-model',
        heading: 'Boundaries and least privilege',
        paragraphs: [
          'MCP standardises transport and discovery, not trust. Each server must validate arguments, enforce user-level permissions, and clearly separate read-only resources from state-changing actions.',
        ],
      },
    ],
    takeaways: [
      'MCP decouples AI clients from bespoke tool integrations.',
      'Servers expose typed tools, readable resources, and reusable prompt templates.',
      'Input validation and least-privilege scoping remain the server author’s responsibility.',
    ],
    relatedSlugs: ['understanding-ai-agents-and-tool-calling', 'what-artificial-intelligence-actually-means'],
    references: [
      { label: 'Model Context Protocol Specification', url: 'https://modelcontextprotocol.io/' },
    ],
  },
  {
    slug: 'how-retrieval-augmented-generation-works',
    title: 'How retrieval-augmented generation works',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'Grounding language model responses in permission-checked, verifiable source passages.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'why-rag',
        heading: 'Separating knowledge storage from reasoning',
        paragraphs: [
          'Fine-tuning bakes patterns into weights, which is expensive to update and hard to audit. Retrieval-Augmented Generation (RAG) keeps knowledge in an external index and retrieves only relevant passages at query time.',
        ],
        diagram: ['Query', 'Permission Filter', 'Hybrid Search (Lexical + Vector)', 'Reranker', 'Prompt with Passages', 'Cited Response'],
      },
      {
        id: 'evaluating-rag',
        heading: 'Measure retrieval before generation',
        paragraphs: [
          'If the retriever misses the right paragraph, even the strongest language model cannot cite it. Benchmark chunking boundaries, hybrid BM25 + embedding retrieval, and explicit "no evidence found" refusals.',
        ],
      },
    ],
    takeaways: [
      'RAG keeps answers fresh and auditable without retraining weights.',
      'Filter permissions before retrieved chunks enter the prompt context.',
      'Evaluate retrieval recall independently from final answer generation.',
    ],
    relatedSlugs: ['understanding-vector-databases', 'how-large-language-models-generate-responses'],
    references: [
      { label: 'Hugging Face RAG Guide', url: 'https://huggingface.co/learn/llm-course/chapter1/1' },
    ],
  },
  {
    slug: 'understanding-vector-databases',
    title: 'Understanding vector databases',
    category: 'artificial-intelligence',
    categoryLabel: 'Artificial Intelligence',
    summary: 'How embeddings, approximate nearest-neighbour indexes, and metadata filtering power semantic search.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'semantic-similarity',
        heading: 'From exact keywords to geometric proximity',
        paragraphs: [
          'Traditional SQL indexes excel at exact matches and range queries. Vector databases store dense numerical embeddings and use Approximate Nearest Neighbour (ANN) algorithms like HNSW to find semantically similar items in milliseconds.',
        ],
      },
      {
        id: 'hybrid-reality',
        heading: 'Why metadata and lexical search still matter',
        paragraphs: [
          'Pure vector search struggles with exact error codes, part numbers, or acronyms. Combining relational metadata filters and lexical full-text search with vector similarity—such as PostgreSQL with pgvector—often delivers the most reliable results.',
        ],
      },
    ],
    takeaways: [
      'Embeddings map meaning into geometry; cosine or dot-product similarity ranks matches.',
      'ANN indexes trade a tiny amount of exactness for massive speed gains.',
      'Hybrid search (keyword + vector + metadata) outperforms vector-only search on technical corpora.',
    ],
    relatedSlugs: ['how-retrieval-augmented-generation-works', 'how-large-language-models-generate-responses'],
    references: [
      { label: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/' },
    ],
  },
  {
    slug: 'web3-beyond-cryptocurrency',
    title: 'Web3 beyond cryptocurrency',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    summary: 'Exploring cryptographic verification, verifiable credentials, supply-chain auditability, and programmable trust.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'digital-trust',
        heading: 'Verifiable state without a single gatekeeper',
        paragraphs: [
          'Beneath market speculation, Web3 explores how independent parties can verify shared state using cryptographic signatures and deterministic execution rather than relying solely on one central database administrator.',
        ],
      },
      {
        id: 'practical-use-cases',
        heading: 'Where verification adds genuine value',
        paragraphs: [
          'Non-speculative applications include tamper-evident academic credential hashes, multi-party supply-chain provenance, transparent open-source grant milestones, and user-controlled cryptographic identity.',
        ],
      },
    ],
    takeaways: [
      'Web3 is fundamentally about cryptographic verification and shared state.',
      'Most applications still combine off-chain storage with on-chain proofs.',
      'Evaluate user experience, privacy, and legal constraints before choosing on-chain state.',
    ],
    relatedSlugs: ['when-should-you-use-blockchain-instead-of-a-database', 'how-smart-contracts-work'],
    references: [
      { label: 'Ethereum Developer Docs', url: 'https://ethereum.org/en/developers/docs/' },
    ],
  },
  {
    slug: 'what-happens-when-a-blockchain-transaction-is-submitted',
    title: 'What happens when a blockchain transaction is submitted?',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    summary: 'Tracing a signed transaction from wallet key signing through RPC broadcast, mempool, block inclusion, and finality.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'signing-to-mempool',
        heading: 'Signing, RPC broadcast, and mempool',
        paragraphs: [
          'A user’s wallet constructs a payload (recipient, calldata, nonce, fee parameters) and signs it locally with a private key. The signed bytes are sent via JSON-RPC to a node, which validates the signature and relays it into the peer-to-peer mempool.',
        ],
        diagram: ['User Intent', 'Local Key Signature', 'JSON-RPC Broadcast', 'Mempool Validation', 'Block Proposal', 'Consensus Finality'],
      },
      {
        id: 'execution-finality',
        heading: 'Execution and finality',
        paragraphs: [
          'A block proposer orders transactions and executes them deterministically in the virtual machine, updating the state root. Subsequent validator attestations bring the block to finality, making reversal economically and cryptographically infeasible.',
        ],
      },
    ],
    takeaways: [
      'Private keys sign locally; RPC nodes only relay already-signed transactions.',
      'Nonces prevent replay attacks and enforce per-account ordering.',
      'Inclusion in a block precedes economic finality.',
    ],
    relatedSlugs: ['understanding-rpc-endpoints', 'how-smart-contracts-work'],
    references: [
      { label: 'Ethereum Transactions Docs', url: 'https://ethereum.org/en/developers/docs/transactions/' },
    ],
  },
  {
    slug: 'understanding-rpc-endpoints',
    title: 'Understanding RPC endpoints',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    summary: 'How JSON-RPC gateways connect web applications to distributed blockchain nodes, and how to handle rate limits and failover.',
    readingMinutes: 5,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'gateway-role',
        heading: 'The bridge between browser and peer-to-peer network',
        paragraphs: [
          'Browsers do not speak raw peer-to-peer gossip protocols efficiently. Instead, applications use HTTP or WebSocket JSON-RPC endpoints exposed by full nodes to read contract state (`eth_call`), query logs, and submit signed transactions.',
        ],
      },
      {
        id: 'resilience',
        heading: 'Reliability and verification',
        paragraphs: [
          'Relying on a single RPC provider introduces a central point of failure. Production systems configure fallback providers, cache immutable historical queries, and—for high-assurance workflows—verify Merkle state proofs locally.',
        ],
      },
    ],
    takeaways: [
      'RPC endpoints translate standard HTTP/WebSocket requests into node queries.',
      'Always configure fallback providers and sensible retry backoff.',
      'Separate read-heavy indexing from transaction submission.',
    ],
    relatedSlugs: ['what-happens-when-a-blockchain-transaction-is-submitted', 'understanding-decentralised-infrastructure'],
    references: [
      { label: 'viem Transport Docs', url: 'https://viem.sh/' },
    ],
  },
  {
    slug: 'how-smart-contracts-work',
    title: 'How smart contracts work',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    summary: 'Deterministic bytecode, storage layouts, gas metering, and why security testing is non-negotiable.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'deterministic-state',
        heading: 'Deterministic state machines',
        paragraphs: [
          'A smart contract is compiled into deterministic bytecode deployed at an on-chain address. Every node executing a valid transaction runs the exact same instructions and arrives at the exact same storage state.',
        ],
      },
      {
        id: 'security-habits',
        heading: 'Gas metering and defensive engineering',
        paragraphs: [
          'Because contracts cannot be patched casually after deployment and often govern real assets, engineers use strict access controls, Checks-Effects-Interactions patterns, and invariant fuzz testing via tools like Foundry before any mainnet release.',
        ],
      },
    ],
    takeaways: [
      'Smart contracts are deterministic programs without direct access to external HTTP APIs.',
      'Gas meters every opcode and storage slot to prevent denial-of-service loops.',
      'Fuzzing and formal invariants catch edge cases unit tests miss.',
    ],
    relatedSlugs: ['web3-beyond-cryptocurrency', 'when-should-you-use-blockchain-instead-of-a-database'],
    references: [
      { label: 'Foundry Book', url: 'https://book.getfoundry.sh/' },
    ],
  },
  {
    slug: 'when-should-you-use-blockchain-instead-of-a-database',
    title: 'When should you use blockchain instead of a database?',
    category: 'web3',
    categoryLabel: 'Web3 & Blockchain',
    summary: 'A practical architectural decision framework comparing PostgreSQL against distributed ledgers.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'database-default',
        heading: 'Start with a relational database by default',
        paragraphs: [
          'If a single organisation controls the application, needs fast mutable queries, or stores private personal data, PostgreSQL is faster, cheaper, easier to evolve, and legally simpler than any blockchain.',
        ],
      },
      {
        id: 'ledger-fit',
        heading: 'When a shared ledger earns its complexity',
        paragraphs: [
          'A blockchain makes sense only when multiple mutually untrusting parties need to verify state transitions independently, enforce transparent rules without a single operator, and accept public verifiability and transaction latency.',
        ],
      },
    ],
    takeaways: [
      'Never store private personal data on an immutable public ledger.',
      'Use a database for speed, privacy, and single-operator control.',
      'Use a blockchain only when multi-party, trust-minimised verification is genuinely required.',
    ],
    relatedSlugs: ['web3-beyond-cryptocurrency', 'understanding-decentralised-infrastructure'],
    references: [
      { label: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/' },
    ],
  },
  {
    slug: 'understanding-decentralised-infrastructure',
    title: 'Understanding decentralised infrastructure',
    category: 'web3',
    categoryLabel: 'Decentralised Infrastructure',
    summary: 'Content-addressed storage, off-chain indexers, and peer-to-peer networks behind resilient decentralised apps.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'beyond-l1',
        heading: 'Blockchains are only one layer',
        paragraphs: [
          'Storing large files or running complex analytics directly on a consensus layer is prohibitively expensive. Decentralised applications pair on-chain settlement with content-addressed storage (IPFS), off-chain indexers, and verifiable compute.',
        ],
      },
      {
        id: 'content-addressing',
        heading: 'Location vs content addressing',
        paragraphs: [
          'Traditional URLs point to where a file lives on a server. Content Identifiers (CIDs) hash the file itself, meaning anyone who retrieves the bytes can cryptographically verify they received the exact, unaltered artifact.',
        ],
      },
    ],
    takeaways: [
      'Content addressing verifies data integrity independent of which server hosted it.',
      'Indexers make on-chain event histories queryable at web speeds.',
      'Hybrid architectures balance verifiability with practical latency.',
    ],
    relatedSlugs: ['understanding-rpc-endpoints', 'web3-beyond-cryptocurrency'],
    references: [
      { label: 'IPFS Documentation', url: 'https://docs.ipfs.tech/' },
    ],
  },
  {
    slug: 'how-iot-devices-communicate-with-the-cloud',
    title: 'How IoT devices communicate with the cloud',
    category: 'hardware',
    categoryLabel: 'IoT & Hardware',
    summary: 'Comparing MQTT, HTTP, BLE, and LoRaWAN across power budgets, unreliable networks, and edge gateways.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'constrained-links',
        heading: 'Designing for intermittent connectivity',
        paragraphs: [
          'Unlike browser apps on stable fibre, field sensors operate on small batteries and flaky wireless links. Protocols like MQTT keep packet overhead tiny and support Quality of Service levels for reliable telemetry delivery.',
        ],
        diagram: ['Physical Sensor', 'Microcontroller', 'Local Buffer / Edge', 'MQTT / LoRaWAN', 'Cloud Broker', 'Time-Series Store'],
      },
      {
        id: 'edge-first',
        heading: 'Process at the edge, transmit summaries',
        paragraphs: [
          'Sampling vibration at 10 kHz and streaming raw floats over cellular drains batteries quickly. Filtering anomalies locally and transmitting structured summaries extends battery life and reduces bandwidth costs.',
        ],
      },
    ],
    takeaways: [
      'Match protocol choice (BLE, Wi-Fi, LoRaWAN, Cellular) to range and power constraints.',
      'Always buffer critical telemetry locally during network dropouts.',
      'Use TLS authentication and signed OTA updates from day one.',
    ],
    relatedSlugs: ['microcontrollers-versus-microprocessors', 'understanding-embedded-linux'],
    references: [
      { label: 'MQTT.org', url: 'https://mqtt.org/' },
    ],
  },
  {
    slug: 'microcontrollers-versus-microprocessors',
    title: 'Microcontrollers versus microprocessors',
    category: 'hardware',
    categoryLabel: 'Embedded Systems',
    summary: 'Choosing between deterministic bare-metal/RTOS MCUs and Linux-capable SoCs for hardware projects.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'architectural-split',
        heading: 'Deterministic control vs general compute',
        paragraphs: [
          'A microcontroller (such as an ESP32 or STM32) integrates CPU, flash, SRAM, and hardware peripherals on one chip—booting in milliseconds and running deterministic control loops on milliwatts of power.',
          'A microprocessor (such as an ARM Cortex-A SoC) relies on external RAM and storage, runs a full operating system like Embedded Linux, and handles heavy tasks like computer vision or web serving.',
        ],
      },
      {
        id: 'hybrid-designs',
        heading: 'Using both together',
        paragraphs: [
          'Many robots and industrial gateways pair both: an MCU handles real-time motor safety and sensor timing, while a microprocessor runs networking, mapping, and user interfaces.',
        ],
      },
    ],
    takeaways: [
      'Choose an MCU for low power, instant boot, and hard real-time timing.',
      'Choose an MPU/SoC for rich networking, cameras, and complex Linux software.',
      'Combining an MCU + MPU over UART/SPI gives the best of both worlds.',
    ],
    relatedSlugs: ['understanding-embedded-linux', 'how-iot-devices-communicate-with-the-cloud'],
    references: [
      { label: 'ESP-IDF Docs', url: 'https://docs.espressif.com/projects/esp-idf/en/stable/' },
    ],
  },
  {
    slug: 'understanding-embedded-linux',
    title: 'Understanding embedded Linux',
    category: 'hardware',
    categoryLabel: 'Embedded Systems',
    summary: 'Bootloaders, device trees, kernel drivers, and reproducible root filesystems on single-board computers.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'boot-chain',
        heading: 'From power-on to user space',
        paragraphs: [
          'When an embedded Linux board powers on, ROM code loads a bootloader (like U-Boot), which initialises memory and passes a Device Tree (.dtb) to the Linux kernel describing every connected bus and pin.',
        ],
        diagram: ['Boot ROM', 'U-Boot Bootloader', 'Device Tree + Kernel', 'Root Filesystem', 'Systemd Services'],
      },
      {
        id: 'reproducible-images',
        heading: 'Moving beyond SD-card tinkering',
        paragraphs: [
          'While desktop-style images are great for prototypes, production devices use tools like Buildroot or Yocto to generate minimal, read-only, A/B-updatable images that survive sudden power loss.',
        ],
      },
    ],
    takeaways: [
      'Device Trees decouple hardware pin wiring from kernel driver code.',
      'Read-only root filesystems protect devices against power-cut corruption.',
      'A/B partitions enable safe over-the-air rollbacks.',
    ],
    relatedSlugs: ['microcontrollers-versus-microprocessors', 'how-autonomous-robots-perceive-their-environment'],
    references: [
      { label: 'Linux Kernel Documentation', url: 'https://docs.kernel.org/' },
    ],
  },
  {
    slug: 'how-autonomous-robots-perceive-their-environment',
    title: 'How autonomous robots perceive their environment',
    category: 'hardware',
    categoryLabel: 'Robotics',
    summary: 'Combining LiDAR, depth cameras, IMUs, sensor fusion, and SLAM to navigate physical spaces.',
    readingMinutes: 7,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'noisy-world',
        heading: 'Why no single sensor is enough',
        paragraphs: [
          'Wheel encoders slip on smooth floors, cameras struggle in low light, and IMUs drift over time. Autonomous robots use sensor fusion—such as Kalman filters—to blend complementary measurements into a reliable state estimate.',
        ],
      },
      {
        id: 'slam-and-simulation',
        heading: 'Mapping while moving',
        paragraphs: [
          'Simultaneous Localisation and Mapping (SLAM) builds a spatial map while tracking the robot’s pose inside it. Engineers validate perception and planning pipelines in simulators like Gazebo before running on physical hardware.',
        ],
      },
    ],
    takeaways: [
      'Sensor fusion compensates for the weaknesses of individual sensors.',
      'Coordinate-frame calibration (TF) is critical for accurate navigation.',
      'Simulate perception and safety stops before deploying on physical hardware.',
    ],
    relatedSlugs: ['microcontrollers-versus-microprocessors', 'building-across-disciplines-ai-web3-and-iot'],
    references: [
      { label: 'ROS 2 Documentation', url: 'https://docs.ros.org/' },
    ],
  },
  {
    slug: 'what-happens-when-you-deploy-a-web-application',
    title: 'What happens when you deploy a web application?',
    category: 'engineering',
    categoryLabel: 'Cloud & Engineering',
    summary: 'From build compilation and static asset distribution to DNS, TLS termination, and observability.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'build-to-edge',
        heading: 'Compilation, bundling, and CDN distribution',
        paragraphs: [
          'Deploying a modern web app compiles TypeScript and components into optimised HTML, CSS, and chunked JavaScript. Static exports can be served directly from global CDN edge nodes with zero origin compute.',
        ],
        diagram: ['Git Commit', 'CI Type & Lint Checks', 'Static / Server Build', 'CDN Edge Distribution', 'DNS + TLS Handshake', 'Browser Render'],
      },
      {
        id: 'runtime-reliability',
        heading: 'DNS, TLS, and monitoring',
        paragraphs: [
          'When a user visits a URL, DNS resolves the edge IP, TLS establishes an encrypted channel, and cached assets load immediately. Measuring Core Web Vitals ensures the experience stays fast on real mobile networks.',
        ],
      },
    ],
    takeaways: [
      'Static pre-rendering delivers the lowest latency and highest resilience.',
      'Automate type-checking, linting, and link verification in CI before deploy.',
      'Monitor real-world mobile performance, not just local dev builds.',
    ],
    relatedSlugs: ['understanding-cloud-infrastructure', 'how-open-source-software-is-developed'],
    references: [
      { label: 'Next.js Deploying Docs', url: 'https://nextjs.org/docs' },
    ],
  },
  {
    slug: 'understanding-cloud-infrastructure',
    title: 'Understanding cloud infrastructure',
    category: 'engineering',
    categoryLabel: 'Cloud & Engineering',
    summary: 'Compute, networking, storage, containers, and Infrastructure as Code explained clearly.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'core-primitives',
        heading: 'Compute, storage, and networking',
        paragraphs: [
          'Every cloud architecture composes three primitives: compute (VMs, containers, serverless functions), storage (object buckets, block volumes, managed databases), and networking (VPCs, load balancers, DNS).',
        ],
      },
      {
        id: 'iac-discipline',
        heading: 'Why declarative infrastructure matters',
        paragraphs: [
          'Clicking through cloud consoles creates fragile environments nobody can reproduce. Defining resources in version-controlled Infrastructure as Code enables peer review, repeatable staging environments, and clean teardown.',
        ],
      },
    ],
    takeaways: [
      'Understand the core primitives before adopting complex orchestration.',
      'Keep environments reproducible using containers and Infrastructure as Code.',
      'Design for tail latency, backups, and least-privilege IAM roles.',
    ],
    relatedSlugs: ['what-happens-when-you-deploy-a-web-application', 'how-open-source-software-is-developed'],
    references: [
      { label: 'Kubernetes Documentation', url: 'https://kubernetes.io/docs/home/' },
    ],
  },
  {
    slug: 'how-open-source-software-is-developed',
    title: 'How open-source software is developed',
    category: 'engineering',
    categoryLabel: 'Open Source',
    summary: 'Version control, issue triage, code review, semantic versioning, and sustainable project governance.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'collaborative-craft',
        heading: 'Public collaboration at scale',
        paragraphs: [
          'Open-source software powers the modern internet because anyone can inspect code, reproduce bugs, and propose improvements via pull requests. Clear contributing guides and automated test suites keep quality high across time zones.',
        ],
      },
      {
        id: 'licences-and-stewardship',
        heading: 'Licences and maintainer sustainability',
        paragraphs: [
          'A repository without an OSI-approved licence is not open source—it defaults to all rights reserved. Respecting licences, writing reproducible bug reports, and reviewing documentation are meaningful ways to support maintainers.',
        ],
      },
    ],
    takeaways: [
      'Good open-source contributions start with small, well-tested, focused pull requests.',
      'Always check a project’s licence and contribution guidelines first.',
      'Documentation, triage, and test coverage are just as valuable as new features.',
    ],
    relatedSlugs: ['building-your-first-meaningful-technical-project', 'why-developer-communities-matter'],
    references: [
      { label: 'GitHub Open Source Guides', url: 'https://opensource.guide/' },
    ],
  },
  {
    slug: 'building-your-first-meaningful-technical-project',
    title: 'Building your first meaningful technical project',
    category: 'community',
    categoryLabel: 'Builder Practice',
    summary: 'Moving past tutorial clones by picking a real problem, scoping a small prototype, and documenting trade-offs.',
    readingMinutes: 5,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'beyond-tutorials',
        heading: 'Why tutorial clones feel hollow',
        paragraphs: [
          'Following a step-by-step video teaches syntax, but real engineering begins when you face an unspecified problem and have to choose a data model, handle edge cases, and explain your decisions.',
        ],
      },
      {
        id: 'scoping-well',
        heading: 'Start small, ship end-to-end, document honestly',
        paragraphs: [
          'Pick a small problem you personally understand—a campus timetable parser, an environmental sensor logger, or a documentation search tool. Ship a working vertical slice, write a clear README with known limitations, and ask peers to test it.',
        ],
      },
    ],
    takeaways: [
      'Solve a concrete problem rather than copying a generic clone.',
      'A small, well-documented working prototype beats an unfinished grand platform.',
      'Write down what broke and what you would change next.',
    ],
    relatedSlugs: ['bridging-academic-learning-and-practical-engineering', 'why-developer-communities-matter'],
    references: [
      { label: 'HydBuilders Learning Paths', url: '/resources/learning-paths' },
    ],
  },
  {
    slug: 'why-developer-communities-matter',
    title: 'Why developer communities matter',
    category: 'community',
    categoryLabel: 'Community',
    summary: 'How peer feedback, cross-disciplinary conversations, and shared curiosity accelerate technical growth.',
    readingMinutes: 5,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'compounding-context',
        heading: 'Learning in the open',
        paragraphs: [
          'Documentation teaches APIs, but communities teach judgment: why a team chose a simpler architecture, how they debugged a subtle race condition, or what pitfalls to avoid in a new domain.',
        ],
      },
      {
        id: 'local-global',
        heading: 'Connecting Hyderabad’s builders',
        paragraphs: [
          'When students, working engineers, researchers, and founders share the same room, curiosity compounds. A student’s question sharpens an architect’s explanation, and an afternoon conversation becomes an open-source collaboration.',
        ],
      },
    ],
    takeaways: [
      'Peer review and honest technical conversations compress months of trial and error.',
      'Healthy communities welcome beginners without lowering technical standards.',
      'Local density of builders creates global-calibre ambition.',
    ],
    relatedSlugs: ['bridging-academic-learning-and-practical-engineering', 'building-your-first-meaningful-technical-project'],
    references: [
      { label: 'About HydBuilders', url: '/about' },
    ],
  },
  {
    slug: 'bridging-academic-learning-and-practical-engineering',
    title: 'Bridging academic learning and practical engineering',
    category: 'research',
    categoryLabel: 'Education & Research',
    summary: 'Connecting foundational computer science and engineering theory with modern toolchains, testing, and collaboration.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'theory-and-practice',
        heading: 'Both matter—together',
        paragraphs: [
          'Strong fundamentals in algorithms, operating systems, linear algebra, and circuits never go out of date. Yet academic coursework rarely covers version control workflows, observability, security threat modelling, or collaborative code review.',
        ],
      },
      {
        id: 'practical-bridge',
        heading: 'Hands-on workshops and peer mentorship',
        paragraphs: [
          'By pairing theoretical concepts with real-world toolchains—building an embedded sensor node, deploying a tested API, or evaluating a model on messy data—students gain the confidence to contribute on day one.',
        ],
      },
    ],
    takeaways: [
      'Theory explains why systems behave as they do; practice teaches how to ship them reliably.',
      'Collaborative projects build communication and debugging skills coursework misses.',
      'Practitioner mentorship turns abstract concepts into tangible craft.',
    ],
    relatedSlugs: ['why-developer-communities-matter', 'building-your-first-meaningful-technical-project'],
    references: [
      { label: 'HydBuilders for Students', url: '/community/students' },
    ],
  },
  {
    slug: 'responsible-innovation-in-emerging-technologies',
    title: 'Responsible innovation in emerging technologies',
    category: 'opinions',
    categoryLabel: 'Perspective',
    summary: 'Why privacy, safety, accessibility, and honest communication belong at the architecture table from the start.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'ethics-as-engineering',
        heading: 'Responsibility is an engineering requirement',
        paragraphs: [
          'Whether building an AI screening tool, a connected medical sensor, or a cryptographic identity system, decisions about data minimisation, failure modes, and accessibility cannot be bolted on after launch.',
        ],
      },
      {
        id: 'honest-claims',
        heading: 'Communicate limits clearly',
        paragraphs: [
          'Responsible builders state what their system cannot do, where human review is required, and how personal data is protected. Intellectual honesty builds lasting trust with users and partners.',
        ],
      },
    ],
    takeaways: [
      'Minimise collected personal data and enforce strict access boundaries.',
      'Design clear escalation and human-override paths for automated systems.',
      'Document known limitations and failure modes transparently.',
    ],
    relatedSlugs: ['what-artificial-intelligence-actually-means', 'building-across-disciplines-ai-web3-and-iot'],
    references: [
      { label: 'HydBuilders Philosophy', url: '/about/our-philosophy' },
    ],
  },
  {
    slug: 'building-across-disciplines-ai-web3-and-iot',
    title: 'Building across disciplines: AI, Web3 and IoT',
    category: 'research',
    categoryLabel: 'Cross-Disciplinary',
    summary: 'How meaningful breakthroughs emerge when software intelligence, verifiable infrastructure, and physical hardware meet.',
    readingMinutes: 6,
    byline: 'HydBuilders Editorial',
    sections: [
      {
        id: 'intersection',
        heading: 'The most interesting problems cross boundaries',
        paragraphs: [
          'Consider an environmental monitoring network: embedded firmware samples air quality, edge models detect anomalies, cloud pipelines aggregate telemetry, and cryptographic signatures verify sensor provenance.',
        ],
        diagram: ['Physical Sensor (IoT)', 'Edge Inference (AI)', 'Signed Telemetry (Crypto)', 'Cloud Dashboard & Open Data'],
      },
      {
        id: 'shared-curiosity',
        heading: 'Why HydBuilders brings disciplines into one room',
        paragraphs: [
          'Siloed communities miss these connections. By bringing AI engineers, hardware builders, security researchers, and systems architects together, HydBuilders encourages cross-pollination that turns narrow skills into holistic systems thinking.',
        ],
      },
    ],
    takeaways: [
      'Real-world systems rarely live inside a single technology silo.',
      'Cross-disciplinary fluency helps teams spot simpler, stronger architectures.',
      'Collaborative working groups accelerate learning across hardware and software.',
    ],
    relatedSlugs: ['how-iot-devices-communicate-with-the-cloud', 'responsible-innovation-in-emerging-technologies'],
    references: [
      { label: 'Explore All Technologies', url: '/technologies' },
    ],
  },
];
