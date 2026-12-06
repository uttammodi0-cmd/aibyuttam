export type EthicsCategory =
  | "Framework"
  | "Practice"
  | "Visibility"
  | "Audits & fees"
  | "Independence"
  | "Sustainability";

export type EthicsDirection =
  | "RELAXED"
  | "TIGHTENED"
  | "NEW"
  | "EXPANDED"
  | "WIDER SCOPE"
  | "RESTRUCTURED"
  | "CORE RULE RETAINED";

export interface EthicsTopic {
  id: string;
  title: string;
  category: EthicsCategory;
  direction: EthicsDirection;
  reference: string;
  previous: string;
  updated: string;
  impact: string[];
  keywords: string[];
}

export const ethicsCategories: EthicsCategory[] = [
  "Framework",
  "Practice",
  "Visibility",
  "Audits & fees",
  "Independence",
  "Sustainability",
];

export const ethicsTopics: EthicsTopic[] = [
  {
    id: "effective-date",
    title: "When the 13th edition applies",
    category: "Framework",
    direction: "RESTRUCTURED",
    reference: "Foreword and Preface, 13th Edition",
    previous: "The 12th edition was issued in 2019 and applied from 2020, with later amendments made separately.",
    updated: "The 13th edition applies from 1 April 2026. The report notes an earlier effective date for MCS item (xxxi), from 11 December 2025.",
    impact: ["Refresh firm manuals and engagement checklists for work from 1 April 2026.", "Check the effective date of each specific amendment before relying on it."],
    keywords: ["start date", "effective date", "commencement", "applicability", "13th edition"],
  },
  {
    id: "three-volumes",
    title: "Three volumes and where to find rules",
    category: "Framework",
    direction: "RESTRUCTURED",
    reference: "Preface; Volumes I, II and III (2026)",
    previous: "Volume I held the IESBA-based Code (2018); Volume II covered domestic provisions.",
    updated: "Volume I holds domestic provisions, Volume II is based on IESBA 2024, and new Volume III covers sustainability assurance ethics.",
    impact: ["Use Volume I for domestic provisions, Volume II for independence and NOCLAR, and Volume III for sustainability assurance."],
    keywords: ["volumes", "volume i", "volume ii", "volume iii", "iesba", "domestic", "no clar"],
  },
  {
    id: "guideline-authority",
    title: "Authority of Council guidelines",
    category: "Framework",
    direction: "RESTRUCTURED",
    reference: "Section 15(2)(fa), CA Act; Item (1), Part II, Second Schedule",
    previous: "Council General Guidelines and separate guideline documents governed professional conduct.",
    updated: "The 2026 Guidelines on Ethical Issues are issued under Section 15(2)(fa); contravention of a Council guideline is described in the report as misconduct under Item (1), Part II of the Second Schedule.",
    impact: ["Treat applicable guideline limits as compliance requirements, not merely recommendations.", "Confirm the current text and any applicable transition before acting."],
    keywords: ["authority", "guidelines", "misconduct", "second schedule", "section 15", "discipline"],
  },
  {
    id: "statutory-penalties",
    title: "Statutory penalties and Certificate of Practice fee",
    category: "Framework",
    direction: "TIGHTENED",
    reference: "Sections 6, 24, 25 and 26, CA Act as amended in 2022",
    previous: "The report describes lower legacy penalties and a capped Certificate of Practice fee.",
    updated: "The 2022 statutory amendments are incorporated, including revised penalty ranges and a Council-notified Certificate of Practice fee payable by 1 April each year.",
    impact: ["Renew the Certificate of Practice by the applicable date and fee notification.", "The report notes that some firm-level provisions have been enacted but were not yet notified."],
    keywords: ["penalty", "fine", "certificate of practice", "cop", "section 6", "section 24", "section 25", "section 26"],
  },
  {
    id: "auditor-appointment-clauses",
    title: "Auditor appointment and the new Second Schedule clause",
    category: "Practice",
    direction: "TIGHTENED",
    reference: "Clause (9), Part I, First Schedule; new Clause (5), Part II, Second Schedule",
    previous: "Clause (9) referred to the Companies Act, 1956 appointment provisions; the report says there was no specific clause for acting as auditor in breach of the 2013 Act.",
    updated: "Clause (9) now covers Sections 139–141 of the Companies Act, 2013 and other laws on appointment or removal. New Second Schedule Clause (5) covers acting as auditor contrary to the 2013 Act.",
    impact: ["Document eligibility, disqualification and appointment checks before accepting a company audit.", "Review relevant Companies Act requirements, including Sections 141 and 144."],
    keywords: ["clause 9", "clause (9)", "clause 5", "clause (5)", "second schedule", "auditor appointment", "companies act", "139", "141", "144"],
  },
  {
    id: "mcs-services",
    title: "Management consultancy services and AI advisory",
    category: "Practice",
    direction: "EXPANDED",
    reference: "Section 2(2)(iv), CA Act; MCS list and Council resolution",
    previous: "The report describes a 28-item list; forensic, research analyst, social-impact/BRSR assessment and AI advisory were not expressly listed.",
    updated: "The list expands to 32 items, including forensic accounting, regulator-recognised research analyst work, social-impact/CSR/BRSR assessment, and AI consultancy in areas a CA in practice may serve.",
    impact: ["The report identifies accounting, audit, tax and finance automation as examples of relevant AI consultancy.", "Check independence and other restrictions before providing services to an audit client."],
    keywords: ["mcs", "management consultancy", "forensic", "research analyst", "b rs r", "csr", "social impact", "ai consultancy", "automation"],
  },
  {
    id: "other-occupations",
    title: "Teaching hours, IPEs and RVEs",
    category: "Practice",
    direction: "RELAXED",
    reference: "Regulation 190A; Appendix 9; Council decisions",
    previous: "The report lists teaching of up to 25 hours per week as compatible with attest entitlement and notes limited guidance on IPEs and RVEs.",
    updated: "The report states a 35-hour weekly teaching limit from 1 April 2026 and describes specific permissions for IP/RV roles and multidisciplinary IPE/RVE partnerships.",
    impact: ["Maintain separate branding for an IPE/RVE and a CA firm.", "Confirm current Council permission and intimation requirements for the proposed arrangement."],
    keywords: ["teaching", "faculty", "35 hours", "25 hours", "ipe", "rve", "insolvency", "valuation", "occupation"],
  },
  {
    id: "deceased-proprietor-goodwill",
    title: "Goodwill transfer after a proprietor’s death",
    category: "Practice",
    direction: "RELAXED",
    reference: "ESB announcement, 25 July 2026; post-issue amendment to Vol-I",
    previous: "The transfer period for goodwill of a deceased member’s proprietary firm was one year from the date of death.",
    updated: "The report records an extension to three years from the date of death, with the change to be read wherever the one-year period appears in Volume I.",
    impact: ["Families and successor firms have a longer period to complete a transfer.", "Check the latest ICAI announcement and applicable text for the matter at hand."],
    keywords: ["goodwill", "deceased", "proprietor", "three years", "one year", "transfer", "inheritance"],
  },
  {
    id: "write-up-format",
    title: "Professional write-ups and advertisements",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Clause (7), Part I, First Schedule; Advertisement Guidelines para 3.1",
    previous: "A prescribed, text-heavy format applied, with a 14-point font cap, mandatory membership/firm numbers and no photographs.",
    updated: "Write-ups may use a contemporary print or electronic format; the report notes no font-size cap, optional membership/firm numbers and a passport-style photograph allowance.",
    impact: ["Keep statements factual, truthful and non-exaggerated.", "The report says ICAI does not pre-approve a write-up; responsibility remains with the member."],
    keywords: ["advertisement", "write-up", "photo", "photograph", "font", "14 point", "website", "social media"],
  },
  {
    id: "write-up-content",
    title: "What member and firm profiles may include",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Advertisement Guidelines para 3.2.1 (A) and (B)",
    previous: "The report describes basic particulars and says client names, employee details and photographs were not permitted.",
    updated: "The report lists expanded member and firm particulars, employee details and photos; client names and assignment nature may appear with client permission, with a narrower rule for exclusive services.",
    impact: ["Keep written client permission on file before naming a client.", "For exclusive/attest services, the report says client name only—not the nature of the assignment."],
    keywords: ["client name", "consent", "permission", "profile", "employees", "member details", "firm", "exclusive services"],
  },
  {
    id: "websites-push-pull",
    title: "Websites: push, pull and networks",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Advertisement Guidelines para 3.3",
    previous: "Websites were pull-only; network firms could not run their own websites, and information was shown on specific request.",
    updated: "Push and pull are described for non-exclusive services; exclusive/attest services remain pull-only. CA members, firms and registered networks may create websites.",
    impact: ["Separate advisory content from exclusive services and apply the relevant model to each.", "The report says content must not solicit visits or likes."],
    keywords: ["website", "push", "pull", "network", "alliance", "attest", "exclusive", "solicitation"],
  },
  {
    id: "website-content",
    title: "Permitted website content",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Advertisement Guidelines paras 3.3.7–3.3.21",
    previous: "The report says client names, fees and quality-review outcomes could not be displayed.",
    updated: "The report lists content such as peer-review/AQMM status, client details with permission, team details, vacancies, educational materials, client portals and event galleries, subject to conditions.",
    impact: ["Protect client confidentiality and keep displayed particulars aligned with ICAI records.", "Do not use banner advertising or content the report describes as unbecoming of a CA."],
    keywords: ["website content", "blog", "portal", "client chat", "peer review", "aqmm", "fees", "gallery", "vacancy", "confidentiality"],
  },
  {
    id: "social-media-education",
    title: "Social media, seminars and educational content",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Clauses (6) and (7) commentary; 2026 FAQs",
    previous: "The report says seminars had narrower invitation rules and event sponsorship was not permitted.",
    updated: "The report describes open training/webcasts, educational videos and podcasts, specified contact details, and some sponsorship as permitted subject to conditions.",
    impact: ["Keep material educational rather than promotional.", "The report says a website address should not be included in educational videos or podcasts."],
    keywords: ["social", "podcast", "webinar", "seminar", "video", "sponsorship", "educational", "social profile"],
  },
  {
    id: "aggregators-directories",
    title: "Aggregators, directories and government platforms",
    category: "Visibility",
    direction: "RELAXED",
    reference: "Advertisement Guidelines paras 3.4–3.6",
    previous: "Separate directory rules applied and aggregator listings were restricted, according to the report.",
    updated: "The report describes no aggregator listing for exclusive services, with non-exclusive services treated differently; ratings and testimonials are not allowed. Government platforms and CA Connect are addressed separately.",
    impact: ["Review each platform profile and remove ratings or testimonial widgets.", "Check platform-specific rules before listing a service or responding to a tender."],
    keywords: ["aggregator", "directory", "gem", "ca connect", "government", "ratings", "testimonial", "reviews", "tender"],
  },
  {
    id: "advertising-red-lines",
    title: "Advertising red lines that remain",
    category: "Visibility",
    direction: "CORE RULE RETAINED",
    reference: "Clauses (6) and (7), First Schedule; Advertisement Guidelines",
    previous: "Solicitation of clients and advertising professional attainments were prohibited.",
    updated: "The report says these core prohibitions remain; the guidelines relax the form of permitted information but do not remove the red lines.",
    impact: ["Avoid testimonials, endorsements, fee advertising, exaggerated claims and unsubstantiated comparisons.", "Do not solicit work directly or indirectly or promote exclusive services using push communication."],
    keywords: ["red line", "solicitation", "testimonials", "endorsement", "fee advertising", "comparison", "monogram", "catchword"],
  },
  {
    id: "bill-register",
    title: "Books of account and the Bill Register",
    category: "Audits & fees",
    direction: "TIGHTENED",
    reference: "Guidelines on Ethical Issues 2026, Chapters II and III",
    previous: "The report lists a Cash Book and Ledger as the minimum books of account.",
    updated: "The minimum list includes a Cash Book, Ledger and Bill Register, in electronic or physical form.",
    impact: ["Formalise a Bill Register recording professional bills raised.", "The report connects the register with fee tracking, GST invoicing and UDIN records."],
    keywords: ["bill register", "books", "cash book", "ledger", "invoice", "professional bills", "chapter iii"],
  },
  {
    id: "company-audit-cap",
    title: "Company audit limit per partner",
    category: "Audits & fees",
    direction: "RELAXED",
    reference: "Guidelines on Ethical Issues 2026, Chapter V",
    previous: "The ICAI limit was 30 company audit assignments per CA or partner, as described in the report.",
    updated: "The report states an ICAI limit of 40 per CA/proprietary firm or partner, excluding One Person Companies and dormant companies. The Companies Act limit remains separately applicable where relevant.",
    impact: ["Track the ICAI limit and the Companies Act ceiling separately, partner by partner.", "Joint audits count for each joint auditor according to the report."],
    keywords: ["company audit", "40", "30", "partner", "one person company", "opc", "dormant", "20 companies", "cap"],
  },
  {
    id: "non-audit-fee-cap",
    title: "Non-audit fees for statutory auditors",
    category: "Audits & fees",
    direction: "RELAXED",
    reference: "Guidelines on Ethical Issues 2026, Chapter VI",
    previous: "The report lists a turnover threshold of ₹50 crore for the relevant restriction.",
    updated: "The report lists a ₹250 crore turnover threshold and describes a cap on other work fees in relation to statutory audit fees for specified entities.",
    impact: ["Identify applicable entities and include relevant associate-concern fees in the calculation.", "The report notes that Companies Act Section 144 and independence requirements still apply."],
    keywords: ["non-audit", "non audit", "fee cap", "250 crore", "50 crore", "statutory auditor", "turnover", "section 144"],
  },
  {
    id: "indebtedness-limit",
    title: "Indebtedness to an auditee",
    category: "Audits & fees",
    direction: "RELAXED",
    reference: "Guidelines on Ethical Issues 2026, Chapter VII; Companies Act s.141(3)(d)",
    previous: "The report lists a ₹1 lakh limit where statute did not set another limit.",
    updated: "The report lists ₹5 lakh where no statutory limit applies; a statutory limit prevails when one exists.",
    impact: ["Collect declarations from partners and relevant relatives.", "Check the governing statutory threshold for company audits separately."],
    keywords: ["indebtedness", "loan", "auditee", "5 lakh", "1 lakh", "relative", "guarantor", "s.141"],
  },
  {
    id: "unpaid-audit-fees",
    title: "Unpaid audit fees: accepting and signing reports",
    category: "Audits & fees",
    direction: "NEW",
    reference: "Guidelines on Ethical Issues 2026, Chapters IV and X",
    previous: "The report describes a restriction on accepting a successor appointment where the predecessor’s undisputed audit fee was unpaid, with a sick-unit exception; no equivalent restriction on signing for an existing client was listed.",
    updated: "The report adds a bar on signing when the immediately preceding year’s undisputed fee is unpaid for a PIE, or the two immediately preceding years for a non-PIE. It also notes an insolvency/RP exception.",
    impact: ["Track unpaid fees client by client and check before signing.", "Confirm the definition of undisputed fees and any current exemptions in the official text."],
    keywords: ["unpaid", "audit fee", "signing", "accepting", "pie", "non-pie", "insolvency", "rp", "c irp"],
  },
  {
    id: "minimum-fee",
    title: "Mandated minimum professional fees",
    category: "Audits & fees",
    direction: "NEW",
    reference: "Guidelines on Ethical Issues 2026, Chapter IX",
    previous: "The report says the recommended minimum scale of fees was recommendatory and below-scale tender quotes were not misconduct per se.",
    updated: "The report states that charging below a minimum mandated by government, a regulator or Council for a service prescribed under law/rule/regulation is misconduct.",
    impact: ["Check the fee rule or notification applicable to each tender before quoting.", "The recommended city-based scale remains a separate self-regulatory measure in the report."],
    keywords: ["minimum fee", "fees", "tender", "government", "regulator", "chapter ix", "underquote"],
  },
  {
    id: "self-regulatory-measures",
    title: "Self-regulatory measures on fee collection",
    category: "Audits & fees",
    direction: "NEW",
    reference: "Volume I, Chapter 5 (2026)",
    previous: "The report describes limited self-regulatory recommendations in the earlier regime.",
    updated: "The report recommends receiving audit fees through digital or banking channels and following the recommended scale of fees; it distinguishes these recommendations from binding guidelines.",
    impact: ["The report says non-compliance with a recommendation is not misconduct by itself.", "Digital payment records can support fee and Bill Register tracking."],
    keywords: ["digital", "banking", "cash", "self-regulatory", "recommendation", "audit fees"],
  },
  {
    id: "tax-audit-limit",
    title: "Tax audit limit: 60 per CA, no pooling",
    category: "Audits & fees",
    direction: "TIGHTENED",
    reference: "CA (Limit on Number of Tax Audits) Guidelines, 2025; effective 1 April 2026",
    previous: "The report describes a 60-per-partner limit with firm-level pooling of unused capacity in practice, counted on acceptance.",
    updated: "The report states that each CA may accept and sign up to 60 countable tax audits per financial year; partner capacity cannot be pooled, and reports are counted in the year signed.",
    impact: ["Allocate signing capacity to individual CAs and keep the prescribed record.", "The report lists specific exclusions, including certain presumptive-tax cases and revised reports; verify current guidance."],
    keywords: ["tax audit", "60", "pooling", "sign", "accept", "44ab", "44ad", "44ada", "44ae", "financial year"],
  },
  {
    id: "previous-auditor",
    title: "Communication with the previous auditor — Clause 8",
    category: "Audits & fees",
    direction: "CORE RULE RETAINED",
    reference: "Clause (8), Part I, First Schedule; para 2.14.1.8",
    previous: "Written communication with positive evidence of delivery was required; the report lists registered post, hand delivery and email.",
    updated: "The report lists accepted evidence including Registered/Speed Post AD, hand delivery with written acknowledgement, acknowledged official email, or UDIN subject to Council guidelines.",
    impact: ["Keep proof of delivery or acknowledgement with the acceptance record.", "The report says SMS, WhatsApp and a phone call alone are not valid communication."],
    keywords: ["clause 8", "previous auditor", "predecessor", "communication", "speed post", "email", "acknowledgement", "ud in"],
  },
  {
    id: "pie-definition",
    title: "Public Interest Entity (PIE) definition",
    category: "Independence",
    direction: "WIDER SCOPE",
    reference: "Vol-II R400.22 (2026); Glossary (2019)",
    previous: "The report lists listed entities and entities otherwise defined as PIEs by law or regulation.",
    updated: "The report adds deposit-taking entities, banks and insurers, and entities with borrowings of ₹500 crore or more at both the beginning and end of the year.",
    impact: ["Reassess client classification for periods beginning on or after 1 April 2026.", "PIE classification can affect independence, NAS and fee-dependency requirements."],
    keywords: ["pie", "public interest entity", "500 crore", "borrowings", "bank", "insurance", "deposits", "listed"],
  },
  {
    id: "fee-dependency",
    title: "Fee dependency thresholds",
    category: "Independence",
    direction: "RESTRUCTURED",
    reference: "Vol-II R410.15–R410.20 (2026); R410.4 (2019)",
    previous: "The report lists fees above 15% of total firm fees for an audit client and related entities for two consecutive years.",
    updated: "The report describes disclosure thresholds of above 20% for PIE clients over two consecutive years and above 40% for non-PIE clients over five years, with stated exemptions.",
    impact: ["Calculate fee concentration annually and retain the working.", "The report identifies the Peer Review Board as the disclosure recipient under the new regime."],
    keywords: ["fee dependency", "15%", "20%", "40%", "peer review board", "total fees", "disclosure", "threshold"],
  },
  {
    id: "non-assurance-services",
    title: "Non-assurance services to audit clients",
    category: "Independence",
    direction: "TIGHTENED",
    reference: "Vol-II Sections 600–610 (2026); Companies Act s.144",
    previous: "The report describes service-specific rules and materiality-based bans for some PIE services.",
    updated: "Before providing a non-assurance service, assess self-review threats. For a PIE audit client, the report says a service creating a self-review threat is prohibited and governance bodies must be informed before acceptance.",
    impact: ["Review bundled audit, tax, technology and advisory services before acceptance.", "Check Section 144 and the full current Code for client-specific restrictions."],
    keywords: ["non-assurance", "nas", "self-review", "pie", "tcwg", "governance", "section 600", "section 144", "valuation", "tax", "it systems"],
  },
  {
    id: "noclar",
    title: "NOCLAR and auditors’ response",
    category: "Independence",
    direction: "WIDER SCOPE",
    reference: "Vol-II Sections 260 and 360",
    previous: "For auditors, the report lists listed entities meeting a net-worth threshold; the service-member provision remained tied to KMPs of listed entities.",
    updated: "The report says auditor NOCLAR provisions extend to all listed entities and material subsidiaries, including imminent breaches; Section 260 remains limited to listed-entity KMPs.",
    impact: ["When aware of a matter, understand it, discuss it with management or governance bodies, and consider further action.", "Document the evaluation and align it with applicable statutory reporting duties."],
    keywords: ["noclar", "non-compliance", "laws", "regulations", "listed", "material subsidiary", "imminent", "section 260", "section 360"],
  },
  {
    id: "technology-and-bias",
    title: "Technology, automation bias and professional judgement",
    category: "Independence",
    direction: "NEW",
    reference: "Vol-II technology revisions; 2026 FAQ chapter 18",
    previous: "The report says earlier guidance on technology-related threats was limited.",
    updated: "The report describes clearer guidance on technology-related non-assurance services and adds automation bias to the conceptual framework.",
    impact: ["Using AI does not transfer professional responsibility for the output.", "Document the judgement applied to AI-generated or automated information."],
    keywords: ["technology", "ai", "automation bias", "bias", "professional judgement", "professional judgment", "self-review", "erp"],
  },
  {
    id: "iesba-themes",
    title: "Other IESBA 2018–2024 themes in Volume II",
    category: "Independence",
    direction: "NEW",
    reference: "IESBA Code 2024 base for Vol-II; verify Indian modifications",
    previous: "Volume I used the IESBA 2018 base, according to the report.",
    updated: "The report highlights an inquiring mind and bias, updated definitions, group-audit/component auditor independence, tax planning, and external experts.",
    impact: ["Update engagement-team training and group-audit independence confirmations.", "The report cautions that Indian modifications should be checked in the full Volume II text."],
    keywords: ["iesba", "inquiring mind", "component auditor", "group audit", "tax planning", "external expert", "definitions"],
  },
  {
    id: "sustainability-assurance",
    title: "Sustainability assurance ethics — new Volume III",
    category: "Sustainability",
    direction: "NEW",
    reference: "Volume III; Ethics Standards for Sustainability Assurance (IESSA)",
    previous: "The report says the prior regime did not include a specific ethics framework for sustainability assurance.",
    updated: "New Volume III sets ethics and independence standards for sustainability assurance, based on the international IESSA framework, subject to applicable law and stricter sector requirements.",
    impact: ["The report identifies bias, conflicts of interest, greenwashing and independence as relevant concerns.", "It cautions against combining BRSR preparation and assurance for the same client."],
    keywords: ["sustainability", "assurance", "volume iii", "iessa", "brsr", "esg", "greenwashing", "independence"],
  },
];

export type EthicsFilterCategory = EthicsCategory | "All topics";

export function filterEthicsTopics(query: string, category: EthicsFilterCategory): EthicsTopic[] {
  const searchTerm = query.trim().toLocaleLowerCase();

  return ethicsTopics.filter((topic) => {
    const matchesCategory = category === "All topics" || topic.category === category;
    if (!matchesCategory) return false;
    if (!searchTerm) return true;

    const searchableText = [
      topic.title,
      topic.category,
      topic.direction,
      topic.reference,
      topic.previous,
      topic.updated,
      ...topic.impact,
      ...topic.keywords,
    ].join(" ").toLocaleLowerCase();

    return searchableText.includes(searchTerm);
  });
}

export const ethicsSourceNote =
  "This guide summarizes the uploaded comparison note for learning and training; it is not a substitute for the Code of Ethics, the Chartered Accountants Act, Regulations or ICAI announcements. The note says some Volume II, Volume III and earlier-guideline details rely on FAQs, an exposure draft and secondary publications because those full primary texts were not attached. Verify the current official wording before relying on a point in an engagement or disciplinary matter.";