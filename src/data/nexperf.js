// All NexPerf site content lives here so changes are one-line edits.

export const config = {
  githubUrl: 'https://github.com/prabath-23/NexPerf',
  blogUrl: '', // optional, shown in footer when set
  waitlistUrl: '', // optional, shown in footer when set
  currentPhase: 1,
  showPricing: false,
}

export const hero = {
  statement:
    'An ecosystem that understands, collects, processes, stores, correlates, visualizes and explains what happens inside an operating system and across an organization’s infrastructure.',
  tagline:
    'Retain more security telemetry, consume fewer system resources and investigate incidents faster.',
  differentiators: [
    'Deep system-level visibility',
    'Highly efficient telemetry storage and transmission',
    'Explainable security and system intelligence',
  ],
  platforms: 'Linux · Windows · macOS',
}

export const positioning = {
  origin:
    'NexPerf began as a personal computer security, performance and system-analysis application. It is being rebuilt from scratch as a comprehensive, modular, cross-platform cybersecurity, observability and system intelligence ecosystem for Linux, Windows and macOS.',
  notThis:
    'Not simply another system monitoring dashboard, log management application or AI wrapper.',
}

export const products = [
  {
    slug: 'agent',
    name: 'NexPerf Agent',
    role: 'Lightweight native agent for endpoints and servers.',
    groups: [
      {
        title: 'Features',
        items: [
          'CPU, memory, disk and resource monitoring', 'Process monitoring',
          'Process creation and termination tracking', 'Process hierarchy reconstruction',
          'Network connection monitoring', 'DNS activity monitoring',
          'File system activity monitoring', 'File integrity monitoring',
          'Security event collection', 'Authentication event collection', 'OS log collection',
          'System call tracing where supported', 'Kernel-level instrumentation where supported',
          'Application activity monitoring', 'Local event buffering',
          'Telemetry batching and compression', 'Secure data transmission',
          'Configurable collection policies', 'Resource consumption controls',
          'Agent health monitoring',
        ],
      },
      {
        title: 'Collection modes',
        items: [
          'Lightweight continuous monitoring', 'Security-focused monitoring',
          'Detailed investigation mode', 'Temporary deep execution tracing',
        ],
      },
    ],
  },
  {
    slug: 'processor',
    name: 'NexPerf Processor',
    role: 'File and telemetry processing pipeline (comparable in role to Logstash, Fluent Bit or Vector).',
    groups: [
      {
        title: 'Features',
        items: [
          'Reading log files', 'Streaming file processing',
          'Parsing structured and unstructured logs', 'Event normalization', 'Schema validation',
          'Metadata enrichment', 'Log template extraction', 'Filtering', 'Transformation',
          'Deduplication where semantically appropriate', 'Event routing', 'Batching',
          'Compression', 'Backpressure management', 'Persistent buffering',
          'Multiple input and output adapters', 'Handling malformed events',
          'Monitoring dropped or rejected events',
        ],
      },
    ],
    note: 'Modular and extensible.',
  },
  {
    slug: 'codec',
    name: 'NexPerf Codec',
    role: 'Shared telemetry-aware binary encoding and compression library.',
    groups: [
      {
        title: 'Techniques',
        items: [
          'Binary serialization', 'Dictionary encoding',
          'Timestamp delta and delta-of-delta encoding', 'Variable-length integers',
          'ZigZag encoding', 'Bit packing', 'Run-length encoding', 'Log template extraction',
          'Columnar representation', 'Metadata deduplication', 'Block-based compression',
          'Zstandard', 'LZ4', 'Selective decompression',
        ],
      },
      {
        title: 'Format characteristics',
        items: [
          'Versioned header', 'Event schema metadata', 'Shared dictionaries',
          'Independently compressed blocks', 'Block-level statistics', 'Checksums',
          'Sparse and footer indexes', 'Schema evolution', 'Selective decompression',
          'Corruption detection and recovery',
        ],
      },
    ],
    note: 'Built on existing compression algorithms, not a new general-purpose one. It will be compared against JSON+Gzip, JSON+Zstandard, Protocol Buffers+Zstandard, Apache Parquet, Apache Arrow IPC and existing telemetry formats. Any custom format must justify itself through measurable improvements.',
  },
  {
    slug: 'transport',
    name: 'NexPerf Transport',
    role: 'Reliable, lightweight telemetry transmission layer.',
    groups: [
      {
        title: 'Features',
        items: [
          'Secure agent-to-server communication', 'Binary message framing',
          'Efficient batching', 'Compression', 'Persistent connections',
          'TLS and potentially mutual TLS', 'Agent authentication', 'Sequence numbers',
          'Acknowledgements', 'Retries', 'Persistent local spooling', 'Idempotent ingestion',
          'Duplicate detection', 'Backpressure', 'Bandwidth management',
          'Network interruption recovery', 'Explicit data loss reporting',
        ],
      },
    ],
    note: 'Built on established transport and security mechanisms, not a reinvented TCP or cryptography.',
  },
  {
    slug: 'engine',
    name: 'NexPerf Engine',
    role: 'Log management, storage, indexing, correlation and query engine.',
    groups: [
      {
        title: 'Capabilities',
        items: [
          'High-throughput ingestion', 'Structured event storage',
          'Compressed storage segments', 'Time-based partitioning', 'Append-only storage',
          'Write-ahead logging', 'Crash recovery', 'Sparse indexes',
          'Inverted indexes where appropriate', 'Bloom filters', 'Predicate pushdown',
          'Partition pruning', 'Selective decompression', 'Vectorized query execution',
          'Structured query language', 'Aggregation', 'Event correlation',
          'Retention policies', 'Compaction', 'Security detection rules',
          'Historical investigation', 'Horizontal scaling at a later stage',
        ],
      },
    ],
    note: 'May start on an existing store such as ClickHouse while NexPerf’s codec and storage components are benchmarked independently.',
  },
  {
    slug: 'studio',
    name: 'NexPerf Studio',
    role: 'Log explorer, visualization and investigation interface.',
    groups: [
      {
        title: 'Features',
        items: [
          'Log explorer', 'Structured query builder', 'Raw event inspection',
          'Live event streaming', 'Historical timelines', 'Process trees',
          'Network connection graphs', 'File activity graphs', 'Security event correlation',
          'Threat investigation', 'System execution graphs', 'Kernel activity visualization',
          'Resource consumption analysis', 'Interactive drill-downs', 'Custom visualizations',
          'Saved queries', 'Investigation workspaces', 'Exportable reports',
        ],
      },
    ],
  },
  {
    slug: 'console',
    name: 'NexPerf Console',
    role: 'Centralized dashboard, management and control plane.',
    groups: [
      {
        title: 'Features',
        items: [
          'Fleet management', 'Endpoint enrollment', 'Agent configuration',
          'Collection policies', 'Agent health monitoring', 'Organization dashboards',
          'Security posture monitoring', 'RBAC', 'Authentication and authorization',
          'User management', 'Alerts', 'Retention configuration', 'Agent version management',
          'Signed software updates', 'Audit logs', 'Deployment management',
          'Multi-tenant support (later)', 'Enterprise reporting',
        ],
      },
    ],
    note: 'Data plane and control plane are architecturally separated.',
  },
  {
    slug: 'intelligence',
    name: 'NexPerf Intelligence',
    role: 'AI-assisted security and system intelligence.',
    groups: [
      {
        title: 'Capabilities',
        items: [
          'Natural-language telemetry queries', 'AI-assisted investigations',
          'Root cause analysis', 'Anomaly explanations', 'Process behaviour explanations',
          'OS execution explanations', 'Investigation recommendations',
          'Correlation assistance', 'Automated reports', 'MCP integration',
          'Bring-your-own AI provider',
          'Evidence-backed answers with references to underlying telemetry',
          'Context-aware analysis',
        ],
      },
    ],
    principles: [
      'Distinguishes directly observed events, correlated or inferred relationships, and general technical explanations.',
      'Never invents system calls, kernel events or findings.',
      'Designed to handle untrusted telemetry, including prompt injection inside logs.',
      'Read-only initially; any future remediation requires explicit authorization.',
    ],
  },
  {
    slug: 'execution-lab',
    name: 'NexPerf Execution Lab',
    role: 'Interactive system execution visualizer.',
    showcase: true,
    groups: [],
  },
  {
    slug: 'bench',
    name: 'NexPerf Bench',
    role: 'Benchmarking and validation suite, treated as a core engineering component.',
    tagline: 'Every major performance claim independently reproducible.',
    groups: [
      {
        title: 'Covers',
        items: [
          'Compression', 'Encode/decode', 'Ingestion throughput', 'Query latency',
          'Agent CPU and memory profiling', 'Network bandwidth', 'Storage overhead',
          'Failure recovery', 'Data integrity', 'Cross-platform compatibility',
          'Reproducible comparisons against established alternatives',
        ],
      },
      {
        title: 'Every benchmark documents',
        items: [
          'Hardware', 'OS', 'Dataset', 'Workload', 'Collection config', 'Compression config',
          'Durability guarantees', 'Indexing overhead', 'Query capabilities', 'CPU', 'Memory',
          'P50/P95/P99 latency', 'Event loss', 'Recovery behaviour',
        ],
      },
    ],
  },
]

export const executionLab = {
  steps: [
    'Shell command interpretation', 'Process creation', 'Program execution',
    'Executable and library loading', 'Memory allocation', 'System calls',
    'File descriptor creation', 'DNS resolution', 'Socket creation', 'TCP connection',
    'TLS negotiation', 'HTTP communication', 'Kernel/user-space interactions',
    'Network activity', 'Response processing', 'Process termination',
  ],
  modes: [
    'Execution timeline', 'Directed dependency graph', 'Process hierarchy', 'Network flow',
    'User-space and kernel-space boundaries', 'System call duration',
    'Resource consumption', 'AI explanations grounded in observed events',
  ],
  audience: [
    'Security engineers', 'Software developers', 'SREs', 'System administrators',
    'OS students', 'Technical interview preparation', 'Incident investigators',
  ],
  note: 'Built on real collected telemetry wherever possible. Observation gaps are shown explicitly, never presented as fact.',
}

export const architecture = {
  flow: [
    'Operating system', 'Native collector', 'Shared agent core', 'Event normalization',
    'Binary encoding', 'Compression', 'Local buffering', 'Secure transport',
    'Processing pipeline', 'Storage engine', 'Query and correlation engine',
    'Studio and Console', 'AI Intelligence',
  ],
  osSpecific: ['Native collectors', 'Adapters', 'Installers', 'Permission management'],
  independent: [
    'Common event schema', 'Agent scheduling and buffering', 'Codec', 'Compression',
    'Transport', 'Processing pipeline', 'Storage engine', 'Query engine', 'Visualization',
    'Management backend', 'AI integrations',
  ],
  note: 'The event schema keeps native OS detail while exposing normalized fields for cross-platform queries. ECS and OCSF are under evaluation.',
}

export const platforms = [
  {
    name: 'Linux',
    tech: ['eBPF', 'Audit subsystem', 'perf', 'ftrace', 'procfs', 'sysfs', 'Netlink', 'Syscall tracepoints'],
  },
  {
    name: 'Windows',
    tech: [
      'ETW', 'Windows Filtering Platform', 'Windows Event Logs', 'WMI', 'Win32 and native APIs',
      'Registry monitoring', 'File system minifilters and kernel drivers (if eventually necessary)',
    ],
  },
  {
    name: 'macOS',
    tech: [
      'Endpoint Security Framework', 'Network Extension Framework', 'Mach APIs', 'FSEvents',
      'Unified Logging', 'IOKit', 'Supported system instrumentation APIs',
    ],
  },
]

export const targets = [
  ['Agent memory', '~20–25 MB under a defined baseline workload'],
  ['Agent CPU overhead', 'Under 1% under a defined baseline workload'],
  ['Telemetry compression', '~10:1 on suitable datasets (e.g. 500 MB → ~50 MB)'],
  ['Storage efficiency', 'Meaningful improvement over comparable compressed systems'],
  ['Ingestion throughput', 'Potentially 100,000 events/s on defined hardware'],
  ['Query latency', '~150–200 ms for selected queries over 10 million events'],
  ['Platform support', 'Linux, Windows and macOS'],
  ['Network failure recovery', 'No event loss within documented buffering and durability limits'],
  ['AI analysis', 'Evidence-backed and traceable'],
  ['Execution visualization', 'Based on real captured telemetry wherever possible'],
]

export const legacy = {
  title: 'NexPerf v1 · macOS app',
  status: 'Archived, being rebuilt',
  facts: [
    'Go backend', '14+ REST endpoints', 'SQLite', 'Sub-3 ms latency', '28 MB peak memory',
    '500+ processes monitored', 'Vue 3 dashboard', 'Homebrew install',
  ],
}

export const phases = [
  {
    title: 'Engineering foundations',
    items: [
      'Research existing products',
      'Define architecture and common event schema', 'Technical experiments',
      'Engineering standards',
    ],
  },
  {
    title: 'Initial Linux vertical slice',
    items: [
      'Linux process and system event collector', 'Shared agent core', 'Binary encoding',
      'Compression', 'Reliable transport', 'Persistent buffering', 'Basic processing pipeline',
      'Append-only storage', 'Structured query interface', 'CLI', 'Tests and benchmarks',
    ],
  },
  {
    title: 'Technical differentiation',
    items: [
      'Advanced Linux instrumentation', 'System execution tracing',
      'Telemetry-aware encoding', 'Selective decompression', 'Event correlation',
      'Interactive execution graphs', 'Meaningful performance comparisons',
    ],
  },
  {
    title: 'Cross-platform expansion',
    items: [
      'Basic Windows and macOS collectors', 'Shared cross-platform monitoring',
      'Windows and macOS security instrumentation', 'Packaging and signing',
      'Capability discovery', 'Compatibility testing',
    ],
  },
  {
    title: 'Product ecosystem',
    items: [
      'Studio', 'Console', 'Advanced security investigations', 'AI Intelligence',
      'MCP integration', 'Fleet management', 'Policies and alerts', 'Developer docs',
    ],
  },
  {
    title: 'Commercial maturity',
    items: [
      'Real-world deployments', 'Independent security assessments', 'Customer feedback',
      'Enterprise reliability', 'Multi-tenancy', 'Distributed deployment',
      'Customer support', 'Commercial licensing',
    ],
  },
]

export const roadmapNote =
  'An initial vertical slice within a few months; a reliable cross-platform security platform in 12–24 months or more; a mature enterprise ecosystem over multiple years. Speculative planning estimates, not commitments.'

export const productLines = [
  ['NexPerf Security', 'Endpoint monitoring and security intelligence'],
  ['NexPerf Data', 'Efficient telemetry collection, storage and querying'],
  ['NexPerf Observe', 'Infrastructure and performance monitoring'],
  ['NexPerf Intelligence', 'AI-assisted investigations and system explanations'],
]

export const editions = [
  { name: 'Community', note: 'Free', price: 'Free' },
  { name: 'Professional', note: '', price: '₹799/month' },
  { name: 'Business', note: 'Per endpoint', price: '₹249/endpoint/month' },
  { name: 'Enterprise', note: 'Custom', price: 'Custom' },
]

export const deployment = ['Self-hosted', 'Managed cloud']

export const audiences = [
  'Individual developers', 'Security engineers', 'System administrators', 'SMBs',
  'Enterprises', 'Data centers', 'MSSPs', 'Educational institutions',
  'Organizations requiring on-premises monitoring',
]

export const personalEdition = [
  'Personal security analysis', 'Storage occupancy analysis',
  'File and directory size visualization', 'File integrity and malware-related checks',
  'Network diagnostics', 'DNS resolution timing', 'Connection latency analysis',
  'Website and domain performance', 'Application resource consumption',
  'Activity monitoring', 'Productivity and entertainment categorization',
  'AI-assisted personal analysis', 'Local-first storage',
]

export const stack = [
  ['Agent', 'Rust'],
  ['Codec', 'Rust'],
  ['Transport', 'Rust'],
  ['Processor', 'Rust or Go'],
  ['Storage engine', 'Rust or an existing database initially'],
  ['Management backend', 'Java'],
  ['Studio and Console', 'Vue 3 + TypeScript'],
  ['AI and MCP', 'Java or TypeScript'],
  ['Metadata DB', 'PostgreSQL'],
  ['Initial telemetry DB', 'ClickHouse, if justified'],
  ['Personal desktop app', 'Tauri or similar'],
]

export const workflow = [
  'Define problem', 'Research', 'Compare alternatives', 'Specs', 'Acceptance criteria',
  'Approve architecture', 'AI implements a small component', 'Review every changed line',
  'Test correctness and failure scenarios', 'Benchmark', 'Document decisions',
  'Merge after verification',
]

export const principles = [
  'Avoid unnecessary abstractions, premature optimization and unnecessary dependencies',
  'Bounded memory', 'Understand memory ownership and data copies',
  'Explicitly handle failures', 'Preserve telemetry integrity',
  'Never silently discard security events', 'Validate untrusted input', 'Least privilege',
  'No custom cryptographic algorithms', 'Document unsafe code',
  'Backward compatibility where appropriate', 'Test across platforms',
  'Performance claims only after benchmarking',
  'No AI merges or releases without human approval',
]

export const adrFields = [
  'Problem', 'Alternatives', 'Chosen solution', 'Reasoning', 'Trade-offs',
  'Known limitations', 'Benchmark results',
]

