export interface AITool {
  id: number;
  name: string;
  description: string;
  category: string;
  link?: string;
}

export const aiToolCategories = [
  "Core Accounting & Bookkeeping",
  "Invoice & Accounts Payable Automation",
  "Tax Compliance & GST Management",
  "Document Processing & Contract Analysis",
  "Financial Analysis & Forecasting",
  "Data Visualization & Business Intelligence",
  "Expense Management & Reporting",
  "Audit & Compliance",
  "Fraud Detection & Risk Management",
  "Legal Research & Compliance (India)",
  "Client Relationship Management",
  "Knowledge Management",
  "Time Tracking & Billing",
  "Business Valuation",
  "General AI Assistants & LLM Platforms",
  "AI Writing, Content & Documentation",
  "Presentation & Design Tools",
  "Email & Communication",
  "Scheduling & Calendar Optimization",
  "Workflow Automation & Integration",
  "Specialized & Emerging Tools",
  "Research & Analysis Tools",
  "Advanced Analytics & Intelligence",
];

export const aiTools: AITool[] = [
  // Core Accounting & Bookkeeping
  { id: 1, name: "Vyapar TaxOne", description: "ICAI-recognized automation with WhatsApp document collection, GST filing, Tally integration", category: "Core Accounting & Bookkeeping", link: "https://vyaparapp.in" },
  { id: 2, name: "Suvit", description: "All-in-one CA practice platform: document collection, reconciliation, data entry, GST filing automation", category: "Core Accounting & Bookkeeping", link: "https://suvit.io" },
  { id: 3, name: "CA GPT (ICAI)", description: "Specialized AI with 5,000+ company financial data, 70+ industry GPTs, ratio analysis tools", category: "Core Accounting & Bookkeeping", link: "https://icai.org" },
  { id: 4, name: "QuickBooks", description: "Cloud accounting with AI bookkeeping and GST compliance", category: "Core Accounting & Bookkeeping", link: "https://quickbooks.intuit.com" },
  { id: 5, name: "Zoho Books", description: "Automated reconciliation, GST filing, analytics, real-time tracking", category: "Core Accounting & Bookkeeping", link: "https://zoho.com/books" },
  { id: 6, name: "Xero", description: "AI-powered bank reconciliation and invoice matching", category: "Core Accounting & Bookkeeping", link: "https://xero.com" },
  { id: 7, name: "FreshBooks", description: "Cloud accounting with AI invoicing and time management", category: "Core Accounting & Bookkeeping", link: "https://freshbooks.com" },
  { id: 8, name: "NetSuite", description: "Enterprise financial management with AI anomaly detection", category: "Core Accounting & Bookkeeping", link: "https://netsuite.com" },
  { id: 9, name: "Sage Intacct", description: "Cloud financial management with routine AI automation", category: "Core Accounting & Bookkeeping", link: "https://sage.com/intacct" },
  { id: 10, name: "Tally with AI Accountant", description: "OCR bill uploads, auto tax calculation, reconciliation", category: "Core Accounting & Bookkeeping", link: "https://tallysolutions.com" },
  { id: 11, name: "Zeni", description: "AI bookkeeping with auto-categorization and real-time insights", category: "Core Accounting & Bookkeeping", link: "https://zeni.ai" },
  { id: 12, name: "Botkeeper", description: "Hybrid AI-human bookkeeping for accounting firms", category: "Core Accounting & Bookkeeping", link: "https://botkeeper.com" },
  { id: 13, name: "Docyt", description: "Real-time bookkeeping with ML-powered forecasting", category: "Core Accounting & Bookkeeping", link: "https://docyt.com" },
  { id: 14, name: "Truewind", description: "Automated bookkeeping with anomaly detection", category: "Core Accounting & Bookkeeping", link: "https://truewind.ai" },
  { id: 15, name: "Anyaudit", description: "Intelligent audit platform for risk assessment and sample selection", category: "Core Accounting & Bookkeeping", link: "https://anyaudit.com" },

  // Invoice & Accounts Payable Automation
  { id: 16, name: "Vic.ai", description: "AP automation with invoice processing and spending insights", category: "Invoice & Accounts Payable Automation", link: "https://vic.ai" },
  { id: 17, name: "Parsio", description: "Invoice OCR for accurate data extraction from documents", category: "Invoice & Accounts Payable Automation", link: "https://parsio.io" },
  { id: 18, name: "Rossum", description: "AI-enhanced OCR with ERP integration capabilities", category: "Invoice & Accounts Payable Automation", link: "https://rossum.ai" },
  { id: 19, name: "Nanonets", description: "Document processing with 28+ field extraction", category: "Invoice & Accounts Payable Automation", link: "https://nanonets.com" },
  { id: 20, name: "Koncile", description: "Customizable OCR with LLMs achieving 95%+ accuracy", category: "Invoice & Accounts Payable Automation", link: "https://koncile.ai" },
  { id: 21, name: "Mindee", description: "Off-the-shelf invoice OCR with high accuracy", category: "Invoice & Accounts Payable Automation", link: "https://mindee.com" },
  { id: 22, name: "Affinda", description: "AI OCR for invoice line-item extraction", category: "Invoice & Accounts Payable Automation", link: "https://affinda.com" },
  { id: 23, name: "Medius", description: "Invoice automation with anomaly detection and matching", category: "Invoice & Accounts Payable Automation", link: "https://medius.com" },

  // Tax Compliance & GST Management
  { id: 24, name: "TaxGPT", description: "AI tax research, form analysis, and complex tax questions (99% time savings)", category: "Tax Compliance & GST Management", link: "https://taxgpt.com" },
  { id: 25, name: "AI Accountant", description: "Automates OCR, tax calculation, ledger mapping for Tally & Zoho", category: "Tax Compliance & GST Management", link: "#" },
  { id: 26, name: "Ankpal", description: "ICAI-approved tool for bookkeeping, GST, TDS handling", category: "Tax Compliance & GST Management", link: "https://ankpal.com" },
  { id: 27, name: "Sphere", description: "AI tax code assignment, nexus forecasting, multi-jurisdiction compliance", category: "Tax Compliance & GST Management", link: "https://sphere.tax" },
  { id: 28, name: "Kintsugi", description: "AI tax compliance with code assignment and regulatory tracking", category: "Tax Compliance & GST Management", link: "https://kintsugi.com" },

  // Document Processing & Contract Analysis
  { id: 29, name: "Google Document AI", description: "Enterprise document parsing and data extraction", category: "Document Processing & Contract Analysis", link: "https://cloud.google.com/document-ai" },
  { id: 30, name: "Azure Form Recognizer", description: "ML-based OCR for custom document extractions", category: "Document Processing & Contract Analysis", link: "https://azure.microsoft.com/products/form-recognizer" },
  { id: 31, name: "docAnalyzer.ai", description: "AI document chat and analysis with multi-language support", category: "Document Processing & Contract Analysis", link: "https://docanalyzer.ai" },
  { id: 32, name: "goHeather", description: "AI contract review with redlining capabilities", category: "Document Processing & Contract Analysis", link: "https://goheather.io" },
  { id: 33, name: "Legartis AI", description: "Legal AI for contract review and risk scoring", category: "Document Processing & Contract Analysis", link: "https://legartis.ai" },
  { id: 34, name: "Sirion", description: "AI contract analysis using NLP for clause extraction", category: "Document Processing & Contract Analysis", link: "https://sirionlabs.com" },
  { id: 35, name: "SmartVault Accounting Pro", description: "Document workflow for tax preparers", category: "Document Processing & Contract Analysis", link: "https://smartvault.com" },
  { id: 36, name: "1040SCAN", description: "Document management with data entry automation", category: "Document Processing & Contract Analysis", link: "https://1040scan.com" },

  // Financial Analysis & Forecasting
  { id: 37, name: "FinanceGPT", description: "AI financial data analysis and narrative generation", category: "Financial Analysis & Forecasting", link: "https://financegpt.ai" },
  { id: 38, name: "Drivetrain", description: "AI FP&A with automated forecasting and variance analysis", category: "Financial Analysis & Forecasting", link: "https://drivetrain.ai" },
  { id: 39, name: "Pigment", description: "Intelligent planning with ML-driven forecasts", category: "Financial Analysis & Forecasting", link: "https://pigment.com" },
  { id: 40, name: "Anaplan", description: "Enterprise planning with AI forecasting", category: "Financial Analysis & Forecasting", link: "https://anaplan.com" },
  { id: 41, name: "Adaptive", description: "AI-powered financial planning with scenario modeling", category: "Financial Analysis & Forecasting", link: "https://workday.com/adaptive-planning" },
  { id: 42, name: "Jedox", description: "Budget planning with AI-assisted trend summarization", category: "Financial Analysis & Forecasting", link: "https://jedox.com" },
  { id: 43, name: "Arc Forecasting", description: "Automated insights for forecast changes", category: "Financial Analysis & Forecasting", link: "https://arc.dev" },
  { id: 44, name: "Illuminate", description: "FP&A platform with anomaly detection", category: "Financial Analysis & Forecasting", link: "#" },
  { id: 45, name: "Spindle AI", description: "ML financial forecasting predicting revenue and trends", category: "Financial Analysis & Forecasting", link: "https://spindle.ai" },

  // Data Visualization & Business Intelligence
  { id: 46, name: "Power BI", description: "Microsoft's AI-driven BI platform with insights", category: "Data Visualization & Business Intelligence", link: "https://powerbi.microsoft.com" },
  { id: 47, name: "Tableau", description: "Advanced data visualization with AI analytics", category: "Data Visualization & Business Intelligence", link: "https://tableau.com" },
  { id: 48, name: "Looker Studio", description: "Google's free BI and data visualization tool", category: "Data Visualization & Business Intelligence", link: "https://lookerstudio.google.com" },
  { id: 49, name: "Sisense", description: "BI platform with AI-powered embedded analytics", category: "Data Visualization & Business Intelligence", link: "https://sisense.com" },
  { id: 50, name: "Looker", description: "Google Cloud's AI-assisted BI solution", category: "Data Visualization & Business Intelligence", link: "https://cloud.google.com/looker" },
  { id: 51, name: "ThoughtSpot", description: "AI BI with natural language search", category: "Data Visualization & Business Intelligence", link: "https://thoughtspot.com" },
  { id: 52, name: "Databricks AI/BI", description: "Unified analytics with AI integration", category: "Data Visualization & Business Intelligence", link: "https://databricks.com" },
  { id: 53, name: "AlphaSense", description: "AI sentiment analysis of financial reports", category: "Data Visualization & Business Intelligence", link: "https://alpha-sense.com" },

  // Expense Management & Reporting
  { id: 54, name: "Expensify", description: "AI expense management with Concierge AI and fraud detection", category: "Expense Management & Reporting", link: "https://expensify.com" },
  { id: 55, name: "Expense AI", description: "Receipt scanning and AI categorization", category: "Expense Management & Reporting", link: "#" },
  { id: 56, name: "Concur", description: "Expense tracking with AI compliance monitoring", category: "Expense Management & Reporting", link: "https://concur.com" },

  // Audit & Compliance
  { id: 57, name: "AuditBoard", description: "AI platform for risk management and continuous auditing", category: "Audit & Compliance", link: "https://auditboard.com" },
  { id: 58, name: "Centraleyes", description: "AI-powered risk register with automatic framework mapping", category: "Audit & Compliance", link: "https://centraleyes.com" },
  { id: 59, name: "Compliance.ai (Archer)", description: "Regulatory monitoring with AI classification", category: "Audit & Compliance", link: "https://archerirm.com" },
  { id: 60, name: "Kount", description: "Fraud detection and compliance screening", category: "Audit & Compliance", link: "https://kount.com" },
  { id: 61, name: "MindBridge", description: "100% transaction analysis with anomaly detection", category: "Audit & Compliance", link: "https://mindbridge.ai" },
  { id: 62, name: "Scytale", description: "AI compliance hub for 25+ standards", category: "Audit & Compliance", link: "https://scytale.ai" },
  { id: 63, name: "FairNow", description: "AI compliance for 25+ laws and standards", category: "Audit & Compliance", link: "https://fairnow.ai" },
  { id: 64, name: "Silverfin Assistant", description: "AI detecting unusual balances with audit suggestions", category: "Audit & Compliance", link: "https://silverfin.com" },

  // Fraud Detection & Risk Management
  { id: 65, name: "SAS Viya", description: "Advanced analytics for AML and fraud detection", category: "Fraud Detection & Risk Management", link: "https://sas.com/viya" },
  { id: 66, name: "Theta Lake", description: "AI-driven communication compliance", category: "Fraud Detection & Risk Management", link: "https://thetalake.com" },
  { id: 67, name: "Credo AI", description: "AI governance for regulatory compliance", category: "Fraud Detection & Risk Management", link: "https://credo.ai" },
  { id: 68, name: "ML-Based Custom Fraud Detection", description: "Proprietary fraud models using ML", category: "Fraud Detection & Risk Management", link: "#" },

  // Legal Research & Compliance (India)
  { id: 69, name: "Draft Bot Pro", description: "AI legal drafting with 2.4 crore+ judgments verified", category: "Legal Research & Compliance (India)", link: "https://draftbot.pro" },
  { id: 70, name: "VIDUR AI", description: "Domain-trained legal AI for Indian legal work", category: "Legal Research & Compliance (India)", link: "https://vidur.ai" },
  { id: 71, name: "LegitQuest", description: "AI legal research with interactive case analysis", category: "Legal Research & Compliance (India)", link: "https://legitquest.com" },
  { id: 72, name: "Manupatra", description: "Legal database with predictive analytics", category: "Legal Research & Compliance (India)", link: "https://manupatra.com" },
  { id: 73, name: "SCC Online", description: "Indian case law and statute access", category: "Legal Research & Compliance (India)", link: "https://scconline.com" },
  { id: 74, name: "Casemine", description: "AI case law recommendations", category: "Legal Research & Compliance (India)", link: "https://casemine.com" },
  { id: 75, name: "Jhana", description: "India's AI paralegal with 16M+ verified judgments", category: "Legal Research & Compliance (India)", link: "https://jhana.ai" },
  { id: 76, name: "Westlaw India", description: "International legal research for Indian lawyers", category: "Legal Research & Compliance (India)", link: "https://westlaw.in" },

  // Client Relationship Management
  { id: 77, name: "TaxDome", description: "CRM tailored for accounting firms with pipeline automation", category: "Client Relationship Management", link: "https://taxdome.com" },
  { id: 78, name: "monday CRM", description: "AI-powered customizable CRM for client management", category: "Client Relationship Management", link: "https://monday.com/crm" },
  { id: 79, name: "Method CRM", description: "QuickBooks-integrated CRM with payment portals", category: "Client Relationship Management", link: "https://method.me" },
  { id: 80, name: "Apptivo CRM", description: "All-in-one suite for leads, quotes, invoicing", category: "Client Relationship Management", link: "https://apptivo.com" },
  { id: 81, name: "Zoho CRM", description: "Affordable CRM with workflow automation", category: "Client Relationship Management", link: "https://zoho.com/crm" },
  { id: 82, name: "Accelo", description: "Project-based CRM for accounting firms", category: "Client Relationship Management", link: "https://accelo.com" },
  { id: 83, name: "SalesTown CRM", description: "Accounting-specific with trust accounting integration", category: "Client Relationship Management", link: "https://salestown.io" },

  // Knowledge Management
  { id: 84, name: "Knowmax", description: "AI knowledge platform with smart search", category: "Knowledge Management", link: "https://knowmax.ai" },
  { id: 85, name: "Document360", description: "AI-powered knowledge base creation", category: "Knowledge Management", link: "https://document360.com" },
  { id: 86, name: "Notion", description: "AI workspace for content organization", category: "Knowledge Management", link: "https://notion.so" },
  { id: 87, name: "Confluence", description: "Wiki-style knowledge management with AI", category: "Knowledge Management", link: "https://atlassian.com/confluence" },
  { id: 88, name: "Guru", description: "Knowledge management with real-time verification", category: "Knowledge Management", link: "https://getguru.com" },
  { id: 89, name: "Zendesk", description: "Support platform with knowledge capabilities", category: "Knowledge Management", link: "https://zendesk.com" },
  { id: 90, name: "Bloomfire", description: "Social knowledge management with AI discovery", category: "Knowledge Management", link: "https://bloomfire.com" },
  { id: 91, name: "Stack Overflow for Teams", description: "Collaborative Q&A with AI", category: "Knowledge Management", link: "https://stackoverflow.co/teams" },
  { id: 92, name: "Helpjuice", description: "Knowledge base with AI content generation", category: "Knowledge Management", link: "https://helpjuice.com" },
  { id: 93, name: "NotebookLM", description: "AI notebook for uploading and questioning documents", category: "Knowledge Management", link: "https://notebooklm.google" },
  { id: 94, name: "Tana", description: "Note-taking with AI-assisted thought structuring", category: "Knowledge Management", link: "https://tana.inc" },
  { id: 95, name: "ClickUp", description: "Project management with AI documentation", category: "Knowledge Management", link: "https://clickup.com" },
  { id: 96, name: "Bitrix24", description: "Integrated platform with AI knowledge management", category: "Knowledge Management", link: "https://bitrix24.com" },
  { id: 97, name: "Coda", description: "Document collaboration with AI capabilities", category: "Knowledge Management", link: "https://coda.io" },

  // Time Tracking & Billing
  { id: 98, name: "Billables AI", description: "Automated time tracking recovering 15-30% more billable hours", category: "Time Tracking & Billing", link: "https://billables.ai" },
  { id: 99, name: "TimeSolv", description: "AI-driven time tracking with legal billing", category: "Time Tracking & Billing", link: "https://timesolv.com" },
  { id: 100, name: "Bill4Time", description: "AI time categorization for legal billing", category: "Time Tracking & Billing", link: "https://bill4time.com" },
  { id: 101, name: "Tempello", description: "Automatic time tracking from emails", category: "Time Tracking & Billing", link: "https://tempello.com" },
  { id: 102, name: "SmartTime (BigHand)", description: "AI time recording with approval workflows", category: "Time Tracking & Billing", link: "https://bighand.com" },
  { id: 103, name: "Smokeball", description: "Legal practice management with AI time tracking", category: "Time Tracking & Billing", link: "https://smokeball.com" },
  { id: 104, name: "Zoho Invoice", description: "AI invoicing and time tracking", category: "Time Tracking & Billing", link: "https://zoho.com/invoice" },
  { id: 105, name: "MyCase", description: "Time tracking and billing integration", category: "Time Tracking & Billing", link: "https://mycase.com" },

  // Business Valuation
  { id: 106, name: "BizEquity", description: "Real-time business valuations using 8 methods", category: "Business Valuation", link: "https://bizequity.com" },
  { id: 107, name: "Cyndx Valer", description: "AI business valuation with DCF and comparables analysis", category: "Business Valuation", link: "https://cyndx.com" },
  { id: 108, name: "Valutico", description: "ML-powered company valuation platform", category: "Business Valuation", link: "https://valutico.com" },
  { id: 109, name: "DataRobot", description: "ML automation for valuations and forecasting", category: "Business Valuation", link: "https://datarobot.com" },

  // General AI Assistants & LLM Platforms
  { id: 110, name: "ChatGPT", description: "OpenAI's versatile AI for accounting documentation and analysis", category: "General AI Assistants & LLM Platforms", link: "https://chat.openai.com" },
  { id: 111, name: "Claude", description: "Anthropic's advanced reasoning AI for complex problems", category: "General AI Assistants & LLM Platforms", link: "https://claude.ai" },
  { id: 112, name: "Gemini", description: "Google's multimodal AI for financial analysis", category: "General AI Assistants & LLM Platforms", link: "https://gemini.google.com" },
  { id: 113, name: "Copilot", description: "Microsoft's integrated AI across Office applications", category: "General AI Assistants & LLM Platforms", link: "https://copilot.microsoft.com" },
  { id: 114, name: "DeepSeek", description: "Chinese LLM alternative with strong performance", category: "General AI Assistants & LLM Platforms", link: "https://deepseek.com" },
  { id: 115, name: "Grok", description: "Elon Musk's AI with real-time data access", category: "General AI Assistants & LLM Platforms", link: "https://grok.x.ai" },
  { id: 116, name: "Meta AI", description: "Meta's open-source AI assistant", category: "General AI Assistants & LLM Platforms", link: "https://ai.meta.com" },
  { id: 117, name: "MS Copilot", description: "Integrated across Microsoft ecosystem", category: "General AI Assistants & LLM Platforms", link: "https://copilot.microsoft.com" },
  { id: 118, name: "Perplexity", description: "AI research platform with web search", category: "General AI Assistants & LLM Platforms", link: "https://perplexity.ai" },

  // AI Writing, Content & Documentation
  { id: 119, name: "Grammarly", description: "AI writing assistant for tone, grammar, clarity", category: "AI Writing, Content & Documentation", link: "https://grammarly.com" },
  { id: 120, name: "QuillBot", description: "AI paraphrasing and writing enhancement", category: "AI Writing, Content & Documentation", link: "https://quillbot.com" },
  { id: 121, name: "Writesonic", description: "AI copywriting for marketing and business documents", category: "AI Writing, Content & Documentation", link: "https://writesonic.com" },
  { id: 122, name: "Jasper", description: "AI content creation platform with brand voice", category: "AI Writing, Content & Documentation", link: "https://jasper.ai" },
  { id: 123, name: "JotBot", description: "AI assistant for long-form content creation", category: "AI Writing, Content & Documentation", link: "https://jotbot.co" },
  { id: 124, name: "Quarkle", description: "Creative writing assistant", category: "AI Writing, Content & Documentation", link: "https://quarkle.ai" },
  { id: 125, name: "Rytr", description: "Budget-friendly AI writing tool", category: "AI Writing, Content & Documentation", link: "https://rytr.me" },
  { id: 126, name: "Sudowrite", description: "AI for creative and technical writing", category: "AI Writing, Content & Documentation", link: "https://sudowrite.com" },
  { id: 127, name: "Copy.AI", description: "AI copywriting and email writing", category: "AI Writing, Content & Documentation", link: "https://copy.ai" },
  { id: 128, name: "WriteHuman", description: "AI text that reads naturally human-written", category: "AI Writing, Content & Documentation", link: "https://writehuman.ai" },

  // Presentation & Design Tools
  { id: 129, name: "Beautiful.AI", description: "AI presentation maker with DesignerBot for polished decks", category: "Presentation & Design Tools", link: "https://beautiful.ai" },
  { id: 130, name: "Gamma", description: "AI presentation builder with real-time collaboration and interactivity", category: "Presentation & Design Tools", link: "https://gamma.app" },
  { id: 131, name: "Pitch", description: "Collaborative AI presentation platform", category: "Presentation & Design Tools", link: "https://pitch.com" },
  { id: 132, name: "Tome", description: "AI storytelling and interactive presentations", category: "Presentation & Design Tools", link: "https://tome.app" },
  { id: 133, name: "Slidesgo", description: "Template-based presentation design", category: "Presentation & Design Tools", link: "https://slidesgo.com" },
  { id: 134, name: "PopAI", description: "Multimodal AI for various presentation tasks", category: "Presentation & Design Tools", link: "https://popai.pro" },
  { id: 135, name: "Presentation.AI", description: "Automated slide generation from text", category: "Presentation & Design Tools", link: "https://presentations.ai" },

  // Email & Communication
  { id: 136, name: "Superhuman", description: "AI-powered email with split inbox and auto-drafting", category: "Email & Communication", link: "https://superhuman.com" },
  { id: 137, name: "Mailmaestro", description: "AI email writing and management", category: "Email & Communication", link: "https://mailmaestro.com" },
  { id: 138, name: "Shortwave", description: "AI inbox management and automation", category: "Email & Communication", link: "https://shortwave.com" },
  { id: 139, name: "Fathom", description: "AI meeting notetaker and call transcription", category: "Email & Communication", link: "https://fathom.video" },
  { id: 140, name: "Chat PDF", description: "Extract insights from PDF documents", category: "Email & Communication", link: "https://chatpdf.com" },

  // Scheduling & Calendar Optimization
  { id: 141, name: "Calendly", description: "Meeting scheduling automation", category: "Scheduling & Calendar Optimization", link: "https://calendly.com" },
  { id: 142, name: "Clockwise", description: "AI calendar optimization for focus time", category: "Scheduling & Calendar Optimization", link: "https://getclockwise.com" },
  { id: 143, name: "Motion", description: "AI-powered task and meeting scheduling", category: "Scheduling & Calendar Optimization", link: "https://usemotion.com" },
  { id: 144, name: "Reclaim AI", description: "Calendar management with deep work blocks", category: "Scheduling & Calendar Optimization", link: "https://reclaim.ai" },
  { id: 145, name: "Taskade", description: "Team task and workflow management with AI", category: "Scheduling & Calendar Optimization", link: "https://taskade.com" },
  { id: 146, name: "Trevor AI", description: "Intelligent scheduling with AI time-blocking", category: "Scheduling & Calendar Optimization", link: "https://trevorai.com" },

  // Workflow Automation & Integration
  { id: 147, name: "Make.com", description: "Visual no-code workflow automation platform", category: "Workflow Automation & Integration", link: "https://make.com" },
  { id: 148, name: "N8N", description: "Open-source workflow automation with advanced features", category: "Workflow Automation & Integration", link: "https://n8n.io" },
  { id: 149, name: "Integrately", description: "Simple no-code integration automation", category: "Workflow Automation & Integration", link: "https://integrately.com" },
  { id: 150, name: "Clippit.AI", description: "AI automation for team workflows", category: "Workflow Automation & Integration", link: "https://clippit.ai" },
  { id: 151, name: "Friday", description: "AI-powered administrative assistant", category: "Workflow Automation & Integration", link: "https://friday.app" },
  { id: 152, name: "Wrike", description: "Project management with advanced automation", category: "Workflow Automation & Integration", link: "https://wrike.com" },

  // Specialized & Emerging Tools
  { id: 153, name: "Lovable", description: "Build custom web apps via AI conversation (no code needed)", category: "Specialized & Emerging Tools", link: "https://lovable.dev" },
  { id: 154, name: "Napkin", description: "Visual AI design and sketching tool", category: "Specialized & Emerging Tools", link: "https://napkin.ai" },
  { id: 155, name: "Repotic", description: "Legal research and compliance management", category: "Specialized & Emerging Tools", link: "https://repotic.com" },
  { id: 156, name: "Document360", description: "Knowledge base with AI content generation", category: "Specialized & Emerging Tools", link: "https://document360.com" },
  { id: 157, name: "Trullion", description: "Lease accounting and revenue recognition", category: "Specialized & Emerging Tools", link: "https://trullion.com" },
  { id: 158, name: "Templafy", description: "AI document automation with brand compliance", category: "Specialized & Emerging Tools", link: "https://templafy.com" },

  // Research & Analysis Tools
  { id: 159, name: "Semantic Scholar", description: "AI academic search with NLP analysis", category: "Research & Analysis Tools", link: "https://semanticscholar.org" },
  { id: 160, name: "Research Rabbit", description: "AI discovery of academic papers", category: "Research & Analysis Tools", link: "https://researchrabbit.ai" },
  { id: 161, name: "Elicit", description: "Automated systematic reviews", category: "Research & Analysis Tools", link: "https://elicit.org" },
  { id: 162, name: "Litmaps", description: "Citation network visualization", category: "Research & Analysis Tools", link: "https://litmaps.com" },
  { id: 163, name: "Consensus", description: "AI synthesis across academic papers", category: "Research & Analysis Tools", link: "https://consensus.app" },
  { id: 164, name: "Quantilope", description: "AI market research tool", category: "Research & Analysis Tools", link: "https://quantilope.com" },
  { id: 165, name: "Brandwatch", description: "Social listening and sentiment analysis", category: "Research & Analysis Tools", link: "https://brandwatch.com" },
  { id: 166, name: "Speak", description: "Audio/video analysis for research", category: "Research & Analysis Tools", link: "https://speak.com" },

  // Advanced Analytics & Intelligence
  { id: 167, name: "Arya.ai", description: "Risk assessment and compliance monitoring", category: "Advanced Analytics & Intelligence", link: "https://arya.ai" },
  { id: 168, name: "Datarails", description: "FP&A with budget tracking and forecasting", category: "Advanced Analytics & Intelligence", link: "https://datarails.com" },
  { id: 169, name: "Vena Copilot", description: "AI variance analysis in Excel", category: "Advanced Analytics & Intelligence", link: "https://venasolutions.com" },
  { id: 170, name: "AlphaSense", description: "Competitive intelligence and sentiment analysis", category: "Advanced Analytics & Intelligence", link: "https://alpha-sense.com" },
];