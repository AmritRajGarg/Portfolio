export const github = 'https://github.com/AmritRajGarg';
export const linkedin = 'https://www.linkedin.com/in/amritrajgarg/';
export const email = 'argarg215@gmail.com';
export const demo = 'https://main.d3ocvak96esh6p.amplifyapp.com/';
export const projects = [
  {
    slug:'tracecore', title:'TraceCore 5G', category:'Network forensics', art:'signal', repo:'Tracecore-5g-forensics',
    summary:'A workbench for tracing 5G packet captures and system logs back to the evidence behind a finding.',
    tools:'Python · Scapy · TShark · Starlette · ECharts', context:'Laboratory workbench',
    question:'How do you follow a signal back to its source?',
    sections:[
      ['The problem','A packet capture and a core-network log describe different parts of the same event. To make sense of them together, an investigator needs a shared clock and a record of where each observation came from.'],
      ['From capture to finding','TraceCore preserves a copy of the input and records its SHA-256 digest. Scapy and TShark extract packet fields. The engine puts packet and log events on a UTC timeline and applies ten deterministic rules to highlight patterns for review.'],
      ['What the analyst can inspect','The investigation dashboard exposes GTP-U tunnels, SCTP signalling, NGAP messages and observable NAS metadata. Analysts can follow a finding to related events and export a PDF, HTML or JSON report.'],
      ['Validation and limits','The project’s validation report records 27 passing tests, including evidence-integrity checks and benign traffic controls. A rule match calls for interpretation. Protected NAS content stays encrypted, and the documented results establish neither radio interception nor a completed live Open5GS lab run.']
    ],
    evidence:'tracecore-overview.png', caption:'TraceCore overview, captured from the project’s investigation dashboard.',
    links:[['Architecture',github+'/Tracecore-5g-forensics/blob/main/docs/ARCHITECTURE.md'],['Validation report',github+'/Tracecore-5g-forensics/blob/main/docs/VALIDATION_REPORT.md']]
  },{
    slug:'zero-trust',title:'Zero Trust Access',category:'Identity & access',art:'boundary',repo:'ZTNA-Minor_Project',
    summary:'A team prototype exploring how identity, role and audit history shape an access decision.',
    tools:'Java · Spring Boot · JWT · TOTP', context:'Team prototype',
    question:'What should a system check before opening a resource?',
    sections:[
      ['Access by role','Our team explored an enterprise application where a guest, analyst and administrator need different levels of access. The design brings identity verification and least-privilege checks into the request path.'],
      ['A decision with a record','Our HackAmerica submission describes a Spring Boot prototype with time-based multi-factor authentication, JWT validation, role checks and access logging. Monitoring those decisions gives an analyst context for reviewing unusual activity.'],
      ['Project record','I worked with Ojasvi Tadiyal and Ayush Dhingra on the submitted prototype. The public GitHub repository outlines the architecture. The team write-up documents the prototype and distinguishes its current scope from proposed database and alerting integrations.']
    ],
    links:[['Team submission','https://devpost.com/software/zero-trust-secure-enterprise-access-system']]
  },{
    slug:'campus-feedback',title:'Campus Feedback Portal',category:'Cloud security',art:'storage',repo:'Campus_Feedback_Website',
    summary:'A browser-based feedback form and a separate study of access controls in private cloud storage.',
    tools:'JavaScript · HTML · CSS · AWS Amplify · Amazon S3',context:'Application & cloud security coursework',
    question:'Where does the feedback go?',
    sections:[
      ['Inside the browser','The form validates the required fields, email format and feedback length. It renders the submitted text with textContent, so markup remains visible as text. Feedback exists only in the current browser session.'],
      ['A separate storage exercise','I configured a private S3 bucket with public-access blocking, SSE-S3 encryption, versioning and disabled object ACLs. The assignment records an AccessDenied response to an anonymous read. Amplify hosts the static form independently of that bucket.']
    ],evidence:'campus-overview.png',caption:'Campus Feedback Portal, rendered from its public HTML source.',links:[['Live portal',demo]]
  },{
    slug:'marketplace',title:'Desktop Marketplace',category:'Software development',art:'marketplace',repo:'OOPS_Capstone_Project',
    summary:'A Java Swing coursework project exploring the screens and state of a desktop marketplace.',
    tools:'Java · Swing · Java I/O',context:'Group capstone',
    question:'How does a shopping cart behave across desktop screens?',
    sections:[
      ['Coursework in practice','The capstone brought together several Java interface experiments. The MarketplaceApp source contains a product model, catalogue and cart and uses CardLayout to switch between views.'],
      ['What the repository records','The team README describes registration and file-based credentials. Source iterations explore shopping flows separately. The bidding system remains on the project’s to-do list.']
    ],links:[['Marketplace source',github+'/OOPS_Capstone_Project/blob/main/src/app/MarketplaceApp.java']]
  }
];
