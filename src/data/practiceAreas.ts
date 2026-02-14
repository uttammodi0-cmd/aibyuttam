export interface PracticeArea {
  id: number;
  title: string;
  description: string;
  keyServices: string[];
  revenueRange?: string;
  icon: string;
  category?: "traditional" | "ai-era" | "emerging";
}

export const practiceAreas: PracticeArea[] = [
  // Traditional & Emerging Practice Areas
  {
    id: 1,
    title: "Virtual CFO Services",
    description: "Provide comprehensive financial management services to businesses on an outsourced basis, including financial statement preparation, strategic guidance, cash flow management, and tax planning.",
    keyServices: [
      "Financial statement preparation and analysis",
      "Strategic financial guidance and planning",
      "Cash flow and budget management",
      "Tax compliance and planning",
      "Business valuations and investor readiness"
    ],
    revenueRange: "₹15,000 - ₹50,000+ per month",
    icon: "💼",
    category: "traditional"
  },
  {
    id: 2,
    title: "Carbon Accounting & ESG Reporting",
    description: "Specialize in carbon footprint calculation, GHG accounting, and BRSR compliance for listed entities as mandated by SEBI.",
    keyServices: [
      "Carbon footprint calculation (GHG Protocol)",
      "Greenhouse gas accounting and quantification",
      "BRSR Core compliance for listed entities",
      "Lifecycle assessment (LCA) studies",
      "Carbon credit mechanisms advisory"
    ],
    revenueRange: "₹2 - ₹10 lakhs per engagement",
    icon: "🌱",
    category: "traditional"
  },
  {
    id: 3,
    title: "Forensic Accounting & Fraud Investigation",
    description: "Conduct detailed fraud investigations into suspected embezzlement, financial statement manipulation, and asset misappropriation.",
    keyServices: [
      "Fraud investigations and evidence gathering",
      "Pre-placement investigations before acquisitions",
      "Litigation support and expert testimony",
      "Fraud risk assessments",
      "Due diligence on complex transactions"
    ],
    revenueRange: "₹1 - ₹50 lakhs per investigation",
    icon: "🔍",
    category: "traditional"
  },
  {
    id: 4,
    title: "Business Valuation & Appraisal Services",
    description: "Provide company valuations using multiple approaches for M&A transactions, shareholder disputes, ESOP valuations, and litigation support.",
    keyServices: [
      "DCF, comparable companies, precedent transactions",
      "Shareholder dispute resolutions",
      "ESOP and 409A valuations",
      "Intangible asset valuations",
      "Purchase price allocation"
    ],
    revenueRange: "₹1 - ₹100 lakhs per engagement",
    icon: "📊",
    category: "traditional"
  },
  {
    id: 5,
    title: "Management Consulting & Business Advisory",
    description: "Transition from transaction advisors to strategic partners providing operational efficiency, strategic planning, and business transformation services.",
    keyServices: [
      "Business process reengineering",
      "Cost optimization and margin improvement",
      "Working capital management",
      "Organizational restructuring",
      "Performance metrics and MIS design"
    ],
    revenueRange: "₹3 - ₹20 lakhs per project",
    icon: "🎯",
    category: "traditional"
  },
  {
    id: 6,
    title: "Due Diligence Services",
    description: "Provide essential due diligence in business transactions including financial, legal, and operational assessments for acquisitions and PE investments.",
    keyServices: [
      "Financial due diligence",
      "Quality of earnings analysis",
      "Working capital assessment",
      "Risk identification and quantification",
      "Operational efficiency evaluation"
    ],
    revenueRange: "₹10 - ₹50+ lakhs per transaction",
    icon: "📋",
    category: "traditional"
  },
  {
    id: 7,
    title: "Transfer Pricing Advisory",
    description: "Provide specialized advisory to multinational enterprises on transfer pricing strategies, documentation, and compliance with ALP requirements.",
    keyServices: [
      "Pricing strategies for inter-company transactions",
      "Form 3CEB documentation",
      "Benchmarking studies",
      "Tax-efficient business structures",
      "TP dispute resolution"
    ],
    revenueRange: "₹2 - ₹10 lakhs per study",
    icon: "🌐",
    category: "traditional"
  },
  {
    id: 8,
    title: "Internal Audit Outsourcing",
    description: "Offer outsourced internal audit functions including control assessment, risk management evaluation, and compliance testing.",
    keyServices: [
      "Internal control design and effectiveness",
      "Risk management framework evaluation",
      "Compliance testing",
      "IT systems and controls audits",
      "Quarterly monitoring and reporting"
    ],
    revenueRange: "₹5,000 - ₹1,00,000+ per month",
    icon: "✅",
    category: "traditional"
  },
  {
    id: 9,
    title: "Risk Management & Internal Controls",
    description: "Help organizations establish formal risk management frameworks and internal control systems as required by Companies Act 2013.",
    keyServices: [
      "Risk identification and assessment",
      "Internal control framework design",
      "Cybersecurity and data protection advisory",
      "Fraud risk assessment programs",
      "Business continuity planning"
    ],
    revenueRange: "₹3 - ₹20 lakhs per engagement",
    icon: "🛡️",
    category: "traditional"
  },
  {
    id: 10,
    title: "Startup Advisory & Incubation",
    description: "Serve startups across their lifecycle with business formation, financial planning, fundraising support, and ESOP structuring.",
    keyServices: [
      "Company registration and structuring",
      "Financial planning and forecasting",
      "Fundraising support and pitch deck preparation",
      "ESOP structuring and stock option planning",
      "Government schemes and grants guidance"
    ],
    revenueRange: "Monthly retainers + milestone fees",
    icon: "🚀",
    category: "traditional"
  },
  {
    id: 11,
    title: "M&A Advisory & Integration",
    description: "Provide comprehensive services across M&A lifecycle including target identification, due diligence, deal structuring, and post-merger integration.",
    keyServices: [
      "Target identification and deal sourcing",
      "Financial modeling and valuation",
      "Deal structure optimization",
      "Purchase agreement support",
      "Post-closing integration"
    ],
    revenueRange: "₹15 - ₹100+ lakhs per transaction",
    icon: "🤝",
    category: "traditional"
  },
  {
    id: 12,
    title: "Intellectual Property Advisory",
    description: "Address commercial and financial aspects of IP management including valuation, royalty analysis, and MII certification.",
    keyServices: [
      "IP valuation for financial reporting",
      "Royalty analysis and economic impact",
      "Make-in-India certification verification",
      "IP portfolio management advisory",
      "Commercialization strategy"
    ],
    revenueRange: "₹1 - ₹15 lakhs per engagement",
    icon: "💡",
    category: "traditional"
  },
  {
    id: 13,
    title: "Royalty Audit & Licensing Management",
    description: "Verify whether licensees correctly calculate and remit royalties under license agreements to protect IP revenue streams.",
    keyServices: [
      "Desk audits and document analysis",
      "Field audits and on-site reviews",
      "Licensee accounting records examination",
      "Contract compliance verification",
      "Internal controls assessment"
    ],
    revenueRange: "Project-based fees",
    icon: "📝",
    category: "traditional"
  },
  {
    id: 14,
    title: "Financial Health Check Services",
    description: "Conduct comprehensive evaluations of company's overall financial position beyond standard audit or compliance work.",
    keyServices: [
      "Profitability analysis by product/service",
      "Liquidity and working capital optimization",
      "Cash flow quality analysis",
      "Debt management and leverage analysis",
      "Tax compliance and optimization review"
    ],
    revenueRange: "₹1 - ₹5 lakhs per engagement",
    icon: "💊",
    category: "traditional"
  },
  {
    id: 15,
    title: "BRSR Compliance & Sustainability Assurance",
    description: "Specialize in SEBI's mandatory BRSR framework for top 1,000 listed companies requiring ESG metrics disclosure.",
    keyServices: [
      "Materiality assessment for ESG factors",
      "Disclosure strategy development",
      "Data collection and consolidation",
      "BRSR report preparation",
      "Reasonable assurance on disclosures"
    ],
    revenueRange: "₹5 - ₹25 lakhs per engagement",
    icon: "🌍",
    category: "traditional"
  },
  {
    id: 16,
    title: "Insolvency & Corporate Restructuring",
    description: "Navigate complex IBC 2016 insolvency proceedings and develop viable turnaround strategies.",
    keyServices: [
      "Pre-insolvency diagnostics",
      "Resolution plan development",
      "Financial modeling for restructuring",
      "Creditor engagement and negotiations",
      "Distressed asset valuation"
    ],
    revenueRange: "Fixed fees + ancillary services",
    icon: "🔄",
    category: "traditional"
  },
  {
    id: 17,
    title: "Blockchain & Cryptocurrency Advisory",
    description: "Provide specialized advisory for cryptocurrency accounting, taxation, and compliance as digital assets gain mainstream adoption.",
    keyServices: [
      "Cryptocurrency transaction recording",
      "Asset valuation at fair value",
      "Capital gains calculation",
      "AML/KYC compliance",
      "Regulatory filing and reporting"
    ],
    revenueRange: "Emerging practice area",
    icon: "₿",
    category: "traditional"
  },
  {
    id: 18,
    title: "Real Estate Valuation & Property Advisory",
    description: "Provide valuations of land, buildings, and plant & machinery for transactions, financing, and financial reporting.",
    keyServices: [
      "Land and building asset valuations",
      "M&A transaction valuations",
      "Financing collateral assessment",
      "Technical assessment and monitoring",
      "REIT and real estate fund valuations"
    ],
    revenueRange: "₹2 - ₹20 lakhs per engagement",
    icon: "🏢",
    category: "traditional"
  },
  {
    id: 19,
    title: "Data Analytics & Business Intelligence",
    description: "Leverage big data and advanced analytics to provide predictive insights and strategic guidance beyond traditional bookkeeping.",
    keyServices: [
      "Data strategy and framework development",
      "BI dashboards and analytics platforms",
      "Predictive analytics for forecasting",
      "Fraud detection using analytics",
      "Automated reporting infrastructure"
    ],
    revenueRange: "Advisory + ongoing retainers",
    icon: "📈",
    category: "traditional"
  },
  {
    id: 20,
    title: "Corporate Social Responsibility (CSR) Auditor",
    description: "Provide CSR audit and assurance services to ensure compliance with Section 135 of Companies Act 2013 and CSR Rules.",
    keyServices: [
      "CSR policy formulation and review",
      "CSR expenditure verification and audit",
      "Impact assessment of CSR activities",
      "CSR committee advisory",
      "Annual CSR report preparation"
    ],
    revenueRange: "₹1 - ₹10 lakhs per engagement",
    icon: "🤲",
    category: "emerging"
  },
  {
    id: 21,
    title: "Independent Directorship",
    description: "Serve as Independent Directors on company boards providing unbiased oversight, strategic guidance, and governance expertise.",
    keyServices: [
      "Board governance and oversight",
      "Audit committee participation",
      "Risk management advisory",
      "Related party transaction review",
      "Strategic decision support"
    ],
    revenueRange: "Sitting fees + commission",
    icon: "👔",
    category: "emerging"
  },

  // AI Era Practice Areas
  {
    id: 22,
    title: "AI Implementation & Tool Integration Consulting",
    description: "Assist clients in evaluating and implementing AI tools like ChatGPT, Excel Copilot, and specialized accounting software to automate finance functions.",
    keyServices: [
      "AI tool evaluation and selection",
      "Implementation roadmap development",
      "Change management and training",
      "ROI validation and measurement",
      "Process automation design"
    ],
    revenueRange: "₹5 - ₹50 lakhs per project",
    icon: "🤖",
    category: "ai-era"
  },
  {
    id: 23,
    title: "Digital Transformation Advisory",
    description: "Help organizations redesign their entire finance function architecture around digital-first processes and cloud-based solutions.",
    keyServices: [
      "Technology infrastructure assessment",
      "Cloud migration strategy",
      "Process automation consulting",
      "Digital maturity benchmarking",
      "Multi-year transformation roadmaps"
    ],
    revenueRange: "₹10 - ₹100+ lakhs per engagement",
    icon: "💻",
    category: "ai-era"
  },
  {
    id: 24,
    title: "RPA & Process Automation Consulting",
    description: "Design and implement robotic process automation solutions for repetitive accounting tasks including data entry, reconciliation, and reporting.",
    keyServices: [
      "Process mapping and analysis",
      "RPA tool selection and implementation",
      "Bot development and deployment",
      "Performance monitoring and optimization",
      "Automation governance frameworks"
    ],
    revenueRange: "₹5 - ₹30 lakhs per project",
    icon: "⚙️",
    category: "ai-era"
  },
  {
    id: 25,
    title: "Cloud ERP Migration & Implementation",
    description: "Guide organizations through transitions from legacy on-premise systems to cloud-based platforms like Oracle Cloud, SAP S/4HANA, and NetSuite.",
    keyServices: [
      "ERP vendor evaluation and selection",
      "Data migration strategy and execution",
      "Financial module configuration",
      "User training and change management",
      "Post-implementation support"
    ],
    revenueRange: "₹15 - ₹200+ lakhs per project",
    icon: "☁️",
    category: "ai-era"
  },
  {
    id: 26,
    title: "Fintech Compliance & Regulatory Advisory",
    description: "Provide specialized compliance expertise to fintech companies navigating RBI, SEBI, and other regulatory frameworks.",
    keyServices: [
      "Payment systems compliance (PSS)",
      "NBFC regulatory compliance",
      "Investment platform regulations",
      "Internal controls framework design",
      "Regulatory examination preparation"
    ],
    revenueRange: "₹10 - ₹50+ lakhs per engagement",
    icon: "📱",
    category: "ai-era"
  },
  {
    id: 27,
    title: "Predictive Accounting & AI-Powered Analytics",
    description: "Move beyond historical analysis to anticipate future financial scenarios using ML-powered forecasting and predictive modeling.",
    keyServices: [
      "Predictive financial modeling",
      "AI-driven cash flow forecasting",
      "Revenue prediction analytics",
      "Risk scoring and early warning systems",
      "Scenario-based strategic planning"
    ],
    revenueRange: "₹5 - ₹25 lakhs per engagement",
    icon: "🔮",
    category: "ai-era"
  },
  {
    id: 28,
    title: "Digital Forensics & Cyber Investigation",
    description: "Combine forensic accounting with digital investigation capabilities to address cyber fraud, data breaches, and electronic evidence analysis.",
    keyServices: [
      "Electronic evidence recovery and analysis",
      "Cyber fraud investigation",
      "Data breach impact assessment",
      "Blockchain transaction tracing",
      "Expert witness for digital evidence"
    ],
    revenueRange: "₹5 - ₹75+ lakhs per investigation",
    icon: "🔐",
    category: "ai-era"
  },
  {
    id: 29,
    title: "AI Governance & Ethics Advisory",
    description: "Help organizations establish responsible AI governance frameworks, algorithmic auditing, and bias detection in automated decision systems.",
    keyServices: [
      "AI ethics policy development",
      "Algorithmic bias auditing",
      "AI model governance frameworks",
      "Regulatory compliance for AI systems",
      "Transparent AI documentation"
    ],
    revenueRange: "₹3 - ₹20 lakhs per engagement",
    icon: "⚖️",
    category: "ai-era"
  },
  {
    id: 30,
    title: "Data Privacy & Protection Advisory",
    description: "Provide compliance advisory for DPDP Act 2023, GDPR, and other data protection regulations applicable to Indian businesses.",
    keyServices: [
      "DPDP Act compliance assessment",
      "Data protection impact assessments",
      "Privacy policy development",
      "Data mapping and classification",
      "Breach response planning"
    ],
    revenueRange: "₹3 - ₹15 lakhs per engagement",
    icon: "🔒",
    category: "ai-era"
  },

  // Additional Emerging Practice Areas
  {
    id: 31,
    title: "Start-up & Entrepreneur Services",
    description: "India's startup ecosystem is spreading beyond metros. CAs can offer end-to-end support from incorporation to exit planning.",
    keyServices: [
      "Company incorporation & structuring",
      "Funding compliance (FEMA, RBI)",
      "ESOP advisory",
      "Exit planning & valuations",
      "Investor pitch & financial modeling"
    ],
    revenueRange: "₹1 - ₹10 lakhs per engagement",
    icon: "🦄",
    category: "emerging"
  },
  {
    id: 32,
    title: "Corporate Governance & Risk Management",
    description: "Relevant for NGOs, Trusts, Societies, and small companies with audit requirements. CAs add value as internal assurance and governance consultants.",
    keyServices: [
      "Governance framework for NGOs/Trusts/Societies",
      "Small company audit & compliance",
      "Quality management implementation",
      "Internal assurance consulting",
      "Board advisory & governance reviews"
    ],
    revenueRange: "₹2 - ₹15 lakhs per engagement",
    icon: "🏛️",
    category: "emerging"
  },
  {
    id: 33,
    title: "Training, Workshops & Skill Development",
    description: "Huge demand in Tier-2/3 cities for financial literacy and compliance training. Also builds your brand locally.",
    keyServices: [
      "GST basics workshops",
      "Digital bookkeeping sessions",
      "Tax planning seminars",
      "Financial literacy classes",
      "Corporate training programs"
    ],
    revenueRange: "₹5,000 - ₹50,000 per session",
    icon: "🎓",
    category: "emerging"
  },
  {
    id: 34,
    title: "Cloud Accounting & Outsourcing Services",
    description: "Many small businesses look for cost-effective outsourced accounting. This becomes recurring revenue with scale.",
    keyServices: [
      "Monthly bookkeeping",
      "Payroll processing",
      "Reconciliation",
      "Financial reporting",
      "MIS & dashboard setup"
    ],
    revenueRange: "₹5,000 - ₹50,000+ per month",
    icon: "☁️",
    category: "emerging"
  },
  {
    id: 35,
    title: "Advisory for Government Schemes & Incentives",
    description: "Small businesses and professionals often miss out on government benefits. This advisory is highly valued in smaller cities.",
    keyServices: [
      "MSME scheme advisory",
      "Startup India registration & benefits",
      "SIDBI loan facilitation",
      "Subsidies & tax exemptions guidance",
      "Government tender support"
    ],
    revenueRange: "₹25,000 - ₹2 lakhs per engagement",
    icon: "🏗️",
    category: "emerging"
  },
  {
    id: 36,
    title: "Internal Financial Controls (IFC) & SOP Design",
    description: "Huge opportunity for growing businesses. Medium enterprises often lack structured systems and need professional SOP frameworks.",
    keyServices: [
      "Designing SOPs",
      "Risk control matrices",
      "Process audits",
      "Control documentation",
      "Compliance frameworks"
    ],
    revenueRange: "₹3 - ₹20 lakhs per engagement",
    icon: "📐",
    category: "emerging"
  },
  {
    id: 37,
    title: "Crypto / Virtual Digital Assets Tax Advisory",
    description: "Emerging but high-fee niche. Very few specialists means premium pricing for VDA taxation and compliance services.",
    keyServices: [
      "VDA taxation advisory",
      "Transaction structuring",
      "Compliance & disclosures",
      "Portfolio tracking systems",
      "Regulatory updates & reporting"
    ],
    revenueRange: "Premium pricing niche",
    icon: "🪙",
    category: "emerging"
  },
  {
    id: 38,
    title: "Payroll & HR Compliance Specialization",
    description: "Recurring & sticky revenue stream. SMEs hate payroll complexity, creating a reliable demand for specialized CA services.",
    keyServices: [
      "Payroll processing",
      "PF / ESI / PT compliance",
      "Salary structuring",
      "Labour law advisory",
      "HR compliance audits"
    ],
    revenueRange: "₹10,000 - ₹1,00,000+ per month",
    icon: "👥",
    category: "emerging"
  },
  {
    id: 39,
    title: "Banking & Finance Liaison Advisory",
    description: "Very practical niche. Businesses struggle with bankers everywhere, making this a consistently in-demand service.",
    keyServices: [
      "CMA data preparation",
      "Loan restructuring advisory",
      "Credit rating support",
      "Banking negotiations",
      "Working capital management"
    ],
    revenueRange: "₹25,000 - ₹5 lakhs per engagement",
    icon: "🏦",
    category: "emerging"
  }
];

export const practiceAreaCategories = [
  { id: "traditional", label: "Core Practice Areas", description: "Established high-value practice areas for CAs" },
  { id: "emerging", label: "Emerging Opportunities", description: "New roles and positions for chartered accountants" },
  { id: "ai-era", label: "AI Era Services", description: "Technology-driven practice areas for the digital age" }
];
