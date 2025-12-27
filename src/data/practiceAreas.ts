export interface PracticeArea {
  id: number;
  title: string;
  description: string;
  keyServices: string[];
  revenueRange?: string;
  icon: string;
}

export const practiceAreas: PracticeArea[] = [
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
    icon: "💼"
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
    icon: "🌱"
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
    icon: "🔍"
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
    icon: "📊"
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
    icon: "🎯"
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
    icon: "📋"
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
    icon: "🌐"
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
    icon: "✅"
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
    icon: "🛡️"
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
    icon: "🚀"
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
    icon: "🤝"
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
    icon: "💡"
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
    icon: "📝"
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
    icon: "💊"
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
    icon: "🌍"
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
    icon: "🔄"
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
    icon: "₿"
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
    icon: "🏢"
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
    icon: "📈"
  }
];