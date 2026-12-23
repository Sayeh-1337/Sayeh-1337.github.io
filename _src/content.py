"""Public portfolio copy. Keep confidential supporting material outside the repository."""
name = "Muhammad El-Sayeh, Ph.D."
role = "AI & Cybersecurity Engineering Leader"
intro = ("I design, build, and secure intelligent systems across digital infrastructure, industrial environments, and healthcare. "
         "My work spans agentic AI engineering, application security, distributed systems, and scientific computing, combining hands-on engineering with technical leadership and applied research.")
about = [
    "I am a multidisciplinary engineering leader and researcher with over 15 years of experience spanning cybersecurity, artificial intelligence, distributed infrastructure, industrial automation, and biomedical engineering.",
    "My professional experience includes securing AI-assisted software engineering environments at Typeform, leading cybersecurity and infrastructure initiatives at Forbole, and delivering industrial cybersecurity, automation, and regulated systems initiatives at GlaxoSmithKline.",
    "My research interests include agentic AI security, model-driven engineering, cyber-physical systems, computer vision, and computational approaches to healthcare and industrial challenges.",
    "I hold a Ph.D. in Systems and Biomedical Engineering from Cairo University and combine academic research with practical engineering and technology leadership.",
]
domains = [
    ("Agentic AI & AI Engineering", "I connect coding agents to tools and human review through LLM orchestration, Model Context Protocol (MCP), retrieval and structured outputs. My research explores multi-agent evaluation and model-driven engineering."),
    ("AI Security & Application Security", "I assess prompt injection risks and model trust boundaries for AI tools. I combine static and dynamic testing with API, mobile and browser extension reviews and remediation tracking."),
    ("DevSecOps & Platform Security", "I design CI/CD controls for GitHub Actions, OIDC federation, dependency updates and secrets management. My platform work spans Kubernetes, Terraform, cloud policy and observability."),
    ("Industrial & Cyber-Physical Security", "I apply IEC 62443 principles to OT network segmentation, SCADA and PLC environments. My manufacturing work connects automation, computerized systems validation and GxP data integrity."),
    ("Applied AI & Scientific Computing", "I study computer vision, medical image segmentation and biomedical signals. I build reproducible Python pipelines for quantitative imaging, machine learning and bioinformatics."),
    ("Distributed Systems & Web3 Security", "I have led validator operations, key management and infrastructure automation. I connect high availability planning with monitoring, incident response and wallet application security."),
]
# Context, title, problem, contribution, approach, outcome, tools, status
projects = [
    ("Typeform", "Secure Agentic Software Engineering",
     "A coding agent reviewing a change needs fewer permissions than one editing code. Sharing access across those tasks increases risk.",
     "I built controls for Claude workflows in GitHub Actions, separating review, audit and development permissions.",
     "I used workload identity federation and least privilege to constrain tool access and execution. I also automated dependency updates with controlled merges and designed a Zero Trust architecture for agent workflows.",
     "Teams could assign access by task and review workflow activity. The broader Zero Trust design was a proposal.",
     "Claude, GitHub Actions, OIDC, CI/CD", "Controls implemented · Consulting completed"),
    ("Original methodology", "Model-Driven Agentic Engineering (MDAE)",
     "When an agent generates code, reviewers need to know which requirement each change satisfies and what remains untested.",
     "I developed a method that treats a validated engineering model as the source of truth for agents and reviewers.",
     "Each generated artifact links to a requirement. Independent checks return structured evidence and distinguish unvalidated discoveries from accepted changes.",
     "The resulting record shows which requirements have evidence and where system coverage remains unknown.",
     "Engineering models, agent orchestration, structured outputs", "Applied research"),
    ("Security engineering research", "MDAE-PT",
     "An assessment can identify a risk without establishing whether a later change resolved it.",
     "I extended MDAE to track authorized assessments from the initial scope through remediation review.",
     "I map assets and trust boundaries to threats, security requirements and tests. Reviewers evaluate the evidence before accepting a result or closing a remediation item.",
     "The model connects each control to its validation history and keeps outstanding checks visible.",
     "Threat models, control mapping, evidence records", "Research methodology"),
    ("Forbole", "Infratron",
     "Validator operators had to interpret related monitoring alerts across distributed infrastructure.",
     "I designed an AI-assisted workflow to bring monitoring signals together and help operators decide what to investigate.",
     "I connected Prometheus alerts to an orchestration layer that organizes context and uses language models to support triage.",
     "Operators could review related signals together and use the suggested next steps in incident triage.",
     "Prometheus, LangChain, LangGraph, Ollama, vLLM", "Engineering project · Decision support"),
    ("Forbole", "Kastle Wallet Security Assessment",
     "A wallet offered as a browser extension and two mobile apps needs comparable assurance across all three platforms.",
     "I performed static and dynamic application security testing on the browser extension, Android app and iOS app.",
     "I reviewed implementation and runtime behavior on each platform, then assessed risk across the three clients.",
     "The assessment covered all three clients with both testing methods and gave engineering teams a basis for prioritizing remediation.",
     "SAST, DAST, browser extensions, Android, iOS", "Assessment completed"),
    ("GlaxoSmithKline", "Industrial Cybersecurity and Digital Transformation",
     "Pharmaceutical production systems needed secure connectivity while maintaining data integrity and operational continuity.",
     "I led automation and industrial security work spanning network segmentation, serialization infrastructure and computerized systems validation.",
     "I applied certificate-based authentication and mutual TLS, secured database connections and incorporated security checks into factory and site acceptance testing.",
     "Security checks became part of equipment acceptance and qualification, linking engineering decisions to validation records.",
     "OT/ICS, PKI, mTLS, SCADA, PLCs, FAT/SAT", "Manufacturing engineering · Delivered"),
]
research = [
    ("Xillim Scientific", "Founder · Research & development", "I’m exploring how modular agents can connect medical imaging, quantitative analysis and healthcare data exchange. The workflow places draft reports under human review and remains experimental."),
    ("ChromArch", "Single-cell nuclear phenotyping", "I study chromatin patterns through image preprocessing, segmentation and quantitative morphology. The pipeline combines machine learning with a Python package, configuration files, a command-line interface and automated tests."),
    ("Al-Jazari", "Experimental neuromorphic AI", "I investigate how spiking neural networks represent working memory in computational models of cognition."),
    ("AEGIS", "Exploratory research", "I study whether features extracted from motor imagery EEG signals can inform an authentication system. The research covers signal acquisition, feature extraction and a threshold signing concept."),
    ("ARC-AGI Solver", "Experimental prototype", "I combined compositional program search with language-model reasoning for abstract puzzles. A planner using V-JEPA and graph neural cellular automata is a proposed extension."),
    ("Biomedical AI", "Applied research", "My work covers medical image segmentation, brain parcellation and volumetric analysis, biomedical signal processing and extraction of clinical concepts from text."),
]
repos = [
    ("NeuroGuard", "Research code and a data analysis tutorial exploring seizure prediction with machine learning."),
    ("brAin", "An experimental agent combining hyperdimensional representations, spiking networks and memory in a simulated environment."),
    ("ICS-Pentesting-Tools", "A curated reference collection of industrial security tools and resources from multiple authors."),
]
jobs = [
    ("Jun 2026 – Present", "Manhet", "Chief Technology Officer", ""),
    ("Jul – Dec 2026", "Typeform", "Senior DevSecOps Engineer – AI & Platform Security", "Consulting via Toptal, completed 15 December 2026. I secured AI coding workflows, hardened the software supply chain and contributed to application security tooling migration, vulnerability management and secure database connectivity. I also applied model-driven methods to authorized security assessments."),
    ("Dec 2021 – May 2026", "Forbole Limited", "Head of Infrastructure & Cybersecurity", "I led validator security, infrastructure resilience, monitoring and incident response. I developed automation and AI-assisted operations, researched security controls and assessed Kastle Wallet across its browser, Android and iOS clients."),
    ("May 2011 – Dec 2021", "GlaxoSmithKline", "Industrial cybersecurity, automation and validation", "I led work on industrial network security, serialization and digital transformation alongside engineering management. My earlier responsibilities included calibration management, manufacturing equipment qualification and regulatory data integrity."),
    ("Aug 2009 – May 2011", "Crescent Technologies", "R&D Engineer – RFID/RTLS & Embedded Systems", "I developed indoor localization methods for tracking untagged objects using RFID infrastructure."),
]
gsk = [
    "Jan 2017 – Dec 2021 · OT/ICS Cybersecurity Champion & Digital Data Analytics Lead (concurrent)",
    "Dec 2019 – Dec 2021 · Automation & Instrumentation Manager",
    "Aug 2015 – Dec 2019 · Reliability & Automation/Instrumentation Section Head",
    "May 2011 – Aug 2015 · Systems Validation & Calibration Section Head / Engineer",
]
academic = [
    ("Oct 2023 – Present", "Nile University", "Assistant Professor · Biomedical Informatics", "I teach Python for bioinformatics, biomedical data analysis and visualization."),
    ("Aug 2022 – Jul 2023", "German International University", "Adjunct Assistant Professor · Pharmaceutical Engineering", ""),
    ("Jan 2017 – Jul 2023", "Misr University for Science and Technology", "Assistant Professor · Biomedical Engineering", ""),
]
education = [
    "Ph.D. in Systems and Biomedical Engineering · Cairo University, 2016",
    "M.Sc. in Systems and Biomedical Engineering · Cairo University, 2011",
    "B.Sc. in Biomedical Engineering · Higher Technological Institute, 2008",
]
credentials = {
    "Education": education,
    "Professional certifications": [],
    "Professional training": ["DHS ICS-CERT industrial control systems courses", "CISSP exam preparation", "Deep Learning Specialization and MLOps for Production"],
    "Awards and recognition": ["GSK Innovation, Performance and Trust Award, 2019", "GSK R&D Bronze Award, IGNITE, 2013", "Robocon Egypt, 2007"],
    "Professional memberships": ["International Society of Automation (ISA)", "International Society for Pharmaceutical Engineering (ISPE)"],
}
journal = [
    ("2021", "Cybersecurity Architecture for the Internet of Medical Things and Connected Devices Using Blockchain", "Biomedical Engineering: Applications, Basis and Communications", "10.4015/S1016237221500137"),
    ("2016", "Detection and Identification System of Bacteria and Bacterial Endotoxin Based on Raman Spectroscopy", "International Journal of Advanced Computer Science and Applications", "10.14569/IJACSA.2016.070328"),
    ("2015", "Ultra Wide Band Based Quantitative and Qualtiative Method for Bacterial Endotoxin Detection", "Journal of Microwave Power and Electromagnetic Energy", "10.1080/08327823.2015.11689892"),
]
patents = []
conference = [
    ("2010", "RFID-based indoors localization of tag-less objects", "Cairo International Biomedical Engineering Conference (IEEE)", "10.1109/CIBEC.2010.5716049"),
]
