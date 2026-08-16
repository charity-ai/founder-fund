/**
 * Style anchor — Capital Ledger: a premium editorial research desk. Parchment materials,
 * ink-black typography, signal vermilion actions, asymmetric rails, and source-first cards.
 */
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CircleDollarSign,
  Compass,
  ExternalLink,
  FileCheck2,
  Filter,
  Landmark,
  Map,
  MoveUpRight,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CapitalType = "Equity" | "Grant" | "Watchlist";
type Stage = "Idea" | "Pre-seed" | "Seed" | "Series A+" | "R&D";

type FundingSource = {
  id: number;
  name: string;
  short: string;
  capitalType: CapitalType;
  stage: Stage[];
  industry: string[];
  status: "Open" | "Rolling" | "Monitor";
  amount: string;
  description: string;
  fit: string;
  action: string;
  url: string;
  featured?: boolean;
};

const sources: FundingSource[] = [
  {
    id: 1,
    name: "Conviction Embed",
    short: "CV",
    capitalType: "Equity",
    stage: ["Idea", "Pre-seed"],
    industry: ["AI-native", "Developer tools", "Vertical AI"],
    status: "Open",
    amount: "$250K + compute credits",
    description: "Selective AI-native program with an uncapped, no-discount MFN SAFE and substantial cloud and inference credits.",
    fit: "For extraordinary early teams, including solo founders and pre-incorporation companies.",
    action: "Apply to Embed",
    url: "https://embed.conviction.com/apply",
    featured: true,
  },
  {
    id: 2,
    name: "Y Combinator",
    short: "YC",
    capitalType: "Equity",
    stage: ["Idea", "Pre-seed", "Seed"],
    industry: ["AI-native", "B2B SaaS", "Developer tools"],
    status: "Open",
    amount: "$500K standard deal",
    description: "Founder accelerator investing $125K for 7% plus $375K on an uncapped MFN SAFE.",
    fit: "For scalable companies with a sharp wedge, exceptional founder-market fit, and build velocity.",
    action: "Start YC application",
    url: "https://www.ycombinator.com/apply",
    featured: true,
  },
  {
    id: 3,
    name: "OpenAI Startup Fund",
    short: "OA",
    capitalType: "Equity",
    stage: ["Pre-seed", "Seed"],
    industry: ["AI-native", "Healthcare", "Legal", "Education", "Energy"],
    status: "Rolling",
    amount: "Equity investment · terms not public",
    description: "An early-stage fund focused on AI companies with transformative potential in major real-world fields.",
    fit: "For a differentiated AI company expanding capability in healthcare, law, education, energy, science, or infrastructure.",
    action: "Contact the fund",
    url: "https://www.openai.fund/about",
    featured: true,
  },
  {
    id: 4,
    name: "Gradient",
    short: "GV",
    capitalType: "Equity",
    stage: ["Pre-seed", "Seed"],
    industry: ["AI-native", "Infrastructure", "Vertical AI"],
    status: "Rolling",
    amount: "Early-stage equity · terms not public",
    description: "AI seed fund built for founders applying foundational technical insight to a serious company-building thesis.",
    fit: "For technical teams building AI software, model infrastructure, or defensible vertical products.",
    action: "Explore Gradient",
    url: "https://www.gradient.com/",
    featured: true,
  },
  {
    id: 5,
    name: "Salesforce Ventures",
    short: "SF",
    capitalType: "Equity",
    stage: ["Seed", "Series A+"],
    industry: ["B2B SaaS", "Enterprise AI", "Security", "Data"],
    status: "Rolling",
    amount: "<$5M seed to $50M+ growth",
    description: "Global enterprise software investor across generative AI, data, security, horizontal SaaS, and industry verticals.",
    fit: "For enterprise AI with customer traction, a durable sales motion, and a credible platform or distribution thesis.",
    action: "Send an inquiry",
    url: "https://airtable.com/app5kO0WaTWMJG0n7/pagIcieB3DVsIxyxp/form",
  },
  {
    id: 6,
    name: "Databricks Ventures",
    short: "DB",
    capitalType: "Equity",
    stage: ["Seed", "Series A+"],
    industry: ["Data", "AI-native", "Infrastructure"],
    status: "Rolling",
    amount: "Strategic equity · terms not public",
    description: "Strategic investor for data, analytics, and AI companies built on or alongside the Data + AI Platform.",
    fit: "For founders with an open-platform thesis, technical integration, and a route to Databricks customer value.",
    action: "Review the thesis",
    url: "https://www.databricks.com/databricks-ventures",
  },
  {
    id: 7,
    name: "Snowflake Ventures",
    short: "SN",
    capitalType: "Equity",
    stage: ["Series A+"],
    industry: ["Data", "Enterprise AI", "B2B SaaS"],
    status: "Rolling",
    amount: "$500K–$1M typical check",
    description: "Strategic capital for companies extending the Snowflake AI Data Cloud and serving shared enterprise customers.",
    fit: "For established Snowflake partners with traction, product alignment, and a reputable lead investor in the round.",
    action: "Contact Snowflake Ventures",
    url: "https://www.snowflake.com/en/why-snowflake/startup-program/snowflake-ventures/",
  },
  {
    id: 8,
    name: "NVIDIA NVentures",
    short: "NV",
    capitalType: "Equity",
    stage: ["Seed", "Series A+"],
    industry: ["Infrastructure", "Robotics", "AI-native", "BioAI"],
    status: "Rolling",
    amount: "Strategic equity · terms not public",
    description: "NVIDIA’s venture arm for companies advancing accelerated computing, applied AI, robotics, and frontier compute.",
    fit: "For technically deep businesses that benefit materially from NVIDIA platform access and ecosystem distribution.",
    action: "Explore NVentures",
    url: "https://www.nvidia.com/en-us/startups/nventures/",
  },
  {
    id: 9,
    name: "Microsoft M12",
    short: "M12",
    capitalType: "Equity",
    stage: ["Seed", "Series A+"],
    industry: ["Enterprise AI", "Security", "Infrastructure", "Data"],
    status: "Rolling",
    amount: "Strategic equity · terms not public",
    description: "Microsoft’s venture fund for AI applications, AI security, cloud infrastructure, data operations, and deep tech.",
    fit: "For enterprise startups where Azure, Microsoft distribution, or a strategic partnership could create real leverage.",
    action: "Explore M12",
    url: "https://m12.vc/",
  },
  {
    id: 10,
    name: "NSF America’s Seed Fund",
    short: "NSF",
    capitalType: "Grant",
    stage: ["R&D", "Pre-seed"],
    industry: ["Deep tech", "AI-native", "Infrastructure"],
    status: "Rolling",
    amount: "Non-dilutive R&D funding",
    description: "America’s Seed Fund for high-risk technology with a required Project Pitch that can be submitted any time.",
    fit: "For U.S. small businesses with genuine technical uncertainty, measurable R&D milestones, and commercial potential.",
    action: "Start the Project Pitch",
    url: "https://seedfund.nsf.gov/apply/get-started/",
    featured: true,
  },
  {
    id: 11,
    name: "NIH SBIR / STTR",
    short: "NIH",
    capitalType: "Grant",
    stage: ["R&D", "Pre-seed", "Seed"],
    industry: ["Healthcare", "BioAI", "Research tools"],
    status: "Rolling",
    amount: "Non-dilutive health R&D funding",
    description: "Early-stage R&D funding for U.S. small businesses developing technologies that advance health and biomedical research.",
    fit: "For clinical AI, diagnostics, health operations, research tooling, or technology with a clear NIH institute fit.",
    action: "Find NIH opportunities",
    url: "https://seed.nih.gov/small-business-funding/find-funding/sbir-sttr-funding-opportunities",
  },
  {
    id: 12,
    name: "DOE SBIR / STTR",
    short: "DOE",
    capitalType: "Grant",
    stage: ["R&D", "Seed"],
    industry: ["Energy", "Climate", "Deep tech", "Industrial AI"],
    status: "Open",
    amount: "FY26 $10M anticipated pool",
    description: "Competitive non-dilutive funding focused on U.S. technology commercialization, including AI for scientific discovery.",
    fit: "For AI applied to energy, quantum systems, autonomous laboratories, advanced materials, or industrial innovation.",
    action: "View DOE entry point",
    url: "https://www.energy.gov/technologycommercialization/doe-small-business-innovation-research-sbir-and-small-business",
  },
  {
    id: 13,
    name: "AFWERX SBIR / STTR",
    short: "AFW",
    capitalType: "Grant",
    stage: ["R&D", "Seed", "Series A+"],
    industry: ["Defense", "Autonomy", "Security", "Aerospace"],
    status: "Open",
    amount: "Up to $323K Phase I · $2.1M Phase II",
    description: "Air and Space Force non-dilutive funding for dual-use technologies that can transition into operational capabilities.",
    fit: "For mission-aligned AI in autonomy, computer vision, cybersecurity, logistics, simulation, sensing, or aerospace.",
    action: "View live solicitations",
    url: "https://afwerx.com/get-funded/",
  },
  {
    id: 14,
    name: "NASA SBIR / STTR",
    short: "NASA",
    capitalType: "Grant",
    stage: ["R&D", "Seed"],
    industry: ["Aerospace", "Robotics", "Climate", "Deep tech"],
    status: "Open",
    amount: "Mission-specific BAA funding",
    description: "NASA’s live Broad Agency Announcement invites technologies matched to defined aerospace and scientific mission needs.",
    fit: "For AI in robotics, autonomy, earth observation, advanced manufacturing, space systems, or scientific workflows.",
    action: "View NASA opportunities",
    url: "https://www.nasa.gov/sbir_sttr/nasa-sbir-sttr-program-program-year-2026-information-hub/",
  },
  {
    id: 15,
    name: "CalSEED",
    short: "CA",
    capitalType: "Grant",
    stage: ["R&D", "Pre-seed"],
    industry: ["Climate", "Energy", "California"],
    status: "Rolling",
    amount: "Up to $700K grant",
    description: "California clean-energy grant program administered by New Energy Nexus and supported by the CEC EPIC program.",
    fit: "For California-connected clean-energy, grid, electrification, or energy-optimization technology with measurable outcomes.",
    action: "Explore CalSEED",
    url: "https://calseed.fund/",
  },
  {
    id: 16,
    name: "California EPIC",
    short: "EP",
    capitalType: "Grant",
    stage: ["R&D", "Seed"],
    industry: ["Climate", "Energy", "California"],
    status: "Rolling",
    amount: "$130M+ annual program investment",
    description: "California’s public-interest clean-energy R&D platform with changing solicitations and diverse funding pathways.",
    fit: "For California companies addressing grid resilience, energy forecasting, transportation, buildings, or decarbonization.",
    action: "Track EPIC solicitations",
    url: "https://www.energy.ca.gov/programs-and-topics/programs/electric-program-investment-charge-epic-program",
  },
  {
    id: 17,
    name: "AWS Generative AI Accelerator",
    short: "AWS",
    capitalType: "Watchlist",
    stage: ["Pre-seed", "Seed", "Series A+"],
    industry: ["AI-native", "Infrastructure"],
    status: "Monitor",
    amount: "Up to $1M AWS credits in prior cohort",
    description: "A global accelerator for technically ambitious generative and agentic AI startups. The last published application window is closed.",
    fit: "Monitor for the next cohort if cloud architecture, inference scale, and AWS technical support would be strategically meaningful.",
    action: "Monitor AWS program",
    url: "https://startups.aws.com/programs/generative-ai",
  },
  {
    id: 18,
    name: "DHS Silicon Valley Innovation Program",
    short: "DHS",
    capitalType: "Watchlist",
    stage: ["R&D", "Seed"],
    industry: ["Defense", "Security", "Dual-use"],
    status: "Monitor",
    amount: "Historic $200K–$2M support range",
    description: "DHS’s public information is archived, so it should be monitored rather than treated as a confirmed active funding path.",
    fit: "Relevant only for strong homeland-security technology use cases; verify an active solicitation before investing application time.",
    action: "Review the program",
    url: "https://www.dhs.gov/science-and-technology/svip",
  },
];

const typeLabels: CapitalType[] = ["Equity", "Grant", "Watchlist"];
const stageLabels: Stage[] = ["Idea", "Pre-seed", "Seed", "Series A+", "R&D"];
const industries = ["AI-native", "Enterprise AI", "Healthcare", "Energy", "Climate", "Defense", "Aerospace", "Data", "Infrastructure"];

function statusLabel(status: FundingSource["status"]) {
  if (status === "Open") return "Open now";
  if (status === "Rolling") return "Rolling review";
  return "Monitor";
}

function sourceIcon(type: CapitalType) {
  if (type === "Grant") return <Landmark size={16} strokeWidth={1.8} />;
  if (type === "Watchlist") return <Compass size={16} strokeWidth={1.8} />;
  return <CircleDollarSign size={16} strokeWidth={1.8} />;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [capitalType, setCapitalType] = useState<CapitalType | "All">("All");
  const [stage, setStage] = useState<Stage | "All">("All");
  const [industry, setIndustry] = useState("All");

  const filteredSources = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return sources.filter((source) => {
      const queryMatch = !normalized || [source.name, source.description, source.fit, source.amount, ...source.industry, ...source.stage]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
      const typeMatch = capitalType === "All" || source.capitalType === capitalType;
      const stageMatch = stage === "All" || source.stage.includes(stage);
      const industryMatch = industry === "All" || source.industry.includes(industry);
      return queryMatch && typeMatch && stageMatch && industryMatch;
    });
  }, [query, capitalType, stage, industry]);

  const clearFilters = () => {
    setQuery("");
    setCapitalType("All");
    setStage("All");
    setIndustry("All");
  };

  const jumpToLedger = () => document.getElementById("ledger")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5efe5] text-[#16191b]">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Founder Funding Guide home">
          <img src="/assets/funding-guide-mark.png" alt="" className="brand-mark" />
          <span>Founder<br />Funding Guide</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#ledger">The ledger</a>
          <a href="#playbook">Playbook</a>
          <a href="#readiness">Readiness</a>
        </nav>
        <Button className="header-cta" onClick={jumpToLedger}>
          Find your fit <ArrowUpRight size={15} />
        </Button>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> AI founder capital map <span className="eyebrow-slash">/</span> Issue 01</div>
            <h1 id="hero-title">Find capital that fits <em>the company</em> you’re actually building.</h1>
            <p className="hero-lede">A living, source-linked field guide to AI investors, non-dilutive grants, and the practical next move for each.</p>
            <div className="hero-actions">
              <Button className="primary-ink" onClick={jumpToLedger}>Browse 18 pathways <MoveUpRight size={16} /></Button>
              <a href="#playbook" className="text-link">Read the 14-day playbook <ArrowUpRight size={15} /></a>
            </div>
            <div className="hero-note"><ShieldCheck size={15} /> Research reference: August 2026 · Direct official links</div>
          </div>
          <div className="hero-visual-wrap" aria-label="Abstract capital cartography artwork">
            <div className="hero-folio">01</div>
            <img className="hero-visual" src="/assets/capital-ledger-hero.png" alt="Abstract capital map with a vermilion route" />
            <div className="hero-annotation">
              <span>START HERE</span>
              <strong>Choose the capital<br />before the outreach.</strong>
              <div className="annotation-rule" />
              <p>Equity for scale. Grants for technical risk. Strategic capital for ecosystem pull.</p>
            </div>
          </div>
          <div className="hero-statline" aria-label="Guide statistics">
            <span><b>16</b> active paths</span>
            <span><b>2</b> watchlist programs</span>
            <span><b>3</b> capital lanes</span>
            <span><b>0</b> vague directories</span>
          </div>
        </section>

        <section id="ledger" className="ledger-section" aria-labelledby="ledger-title">
          <div className="section-intro">
            <div>
              <div className="section-kicker"><span>01</span> The capital ledger</div>
              <h2 id="ledger-title">Filter for fit.<br /><em>Then move.</em></h2>
            </div>
            <p>Do not build a list of every potential funder. Build a short list of capital sources that reinforce your company’s advantage.</p>
          </div>

          <div className="ledger-layout">
            <aside className="filters" aria-label="Funding filters">
              <div className="filter-heading"><Filter size={15} /> Refine the field guide</div>
              <div className="search-shell">
                <Search size={17} />
                <Input aria-label="Search funding sources" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search source, sector, stage" />
                {query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}
              </div>
              <div className="filter-group">
                <span className="filter-label">Capital type</span>
                <div className="type-buttons">
                  <button className={capitalType === "All" ? "active" : ""} onClick={() => setCapitalType("All")}>All paths</button>
                  {typeLabels.map((label) => <button key={label} className={capitalType === label ? "active" : ""} onClick={() => setCapitalType(label)}>{label}</button>)}
                </div>
              </div>
              <label className="select-label">Company stage
                <select value={stage} onChange={(event) => setStage(event.target.value as Stage | "All")}>
                  <option value="All">Any stage</option>
                  {stageLabels.map((label) => <option key={label} value={label}>{label}</option>)}
                </select>
              </label>
              <label className="select-label">Focus area
                <select value={industry} onChange={(event) => setIndustry(event.target.value)}>
                  <option value="All">Any focus area</option>
                  {industries.map((label) => <option key={label} value={label}>{label}</option>)}
                </select>
              </label>
              <Button variant="ghost" className="clear-filters" onClick={clearFilters}><X size={14} /> Reset filters</Button>
              <div className="filter-note">
                <div className="mini-mark"><Compass size={14} /></div>
                <p><strong>Funding is not validation.</strong> Use capital to compound a product advantage that customers already feel.</p>
              </div>
            </aside>

            <div className="ledger-results">
              <div className="results-header">
                <p><strong>{filteredSources.length}</strong> pathways surfaced <span className="results-separator">·</span> sorted for actionable fit</p>
                <span>Source-backed</span>
              </div>
              <div className="source-grid">
                {filteredSources.map((source) => (
                  <article className={`source-card ${source.featured ? "featured" : ""}`} key={source.id}>
                    <div className="card-topline">
                      <div className={`source-monogram ${source.capitalType.toLowerCase()}`}>{source.short}</div>
                      <span className={`status ${source.status.toLowerCase()}`}><i /> {statusLabel(source.status)}</span>
                    </div>
                    <div className="card-title-row">
                      <div>
                        <div className="capital-type">{sourceIcon(source.capitalType)} {source.capitalType}</div>
                        <h3>{source.name}</h3>
                      </div>
                      <span className="folio-num">{String(source.id).padStart(2, "0")}</span>
                    </div>
                    <p className="amount">{source.amount}</p>
                    <p className="description">{source.description}</p>
                    <div className="fit-callout"><span>Best fit</span><p>{source.fit}</p></div>
                    <div className="card-bottom">
                      <div className="tag-list">{source.industry.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <a href={source.url} target="_blank" rel="noreferrer" className="apply-link">{source.action} <ExternalLink size={14} /></a>
                    </div>
                  </article>
                ))}
              </div>
              {filteredSources.length === 0 && (
                <div className="empty-state">
                  <Search size={28} />
                  <h3>No clear match yet.</h3>
                  <p>Widen your search or reset the filters to return to the full capital ledger.</p>
                  <Button className="primary-ink" onClick={clearFilters}>Reset the ledger</Button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="playbook" className="playbook-section" aria-labelledby="playbook-title">
          <div className="playbook-art">
            <img src="/assets/founder-research-desk.png" alt="Editorial still life of funding research materials" />
            <div className="art-caption"><span>FIELD NOTE</span><strong>Fund the<br />right proof.</strong></div>
          </div>
          <div className="playbook-copy">
            <div className="section-kicker light"><span>02</span> The 14-day playbook</div>
            <h2 id="playbook-title">A short funding plan is stronger than a long wish list.</h2>
            <p>Run venture outreach and grant qualification in parallel only when the company has a defensible product thesis. Otherwise, make customer proof the round you are raising.</p>
            <ol className="playbook-list">
              <li><span>01</span><div><h3>Name the capital lane</h3><p>Decide whether you are raising for venture-scale growth, technical R&D risk, or near-term cash flow.</p></div></li>
              <li><span>02</span><div><h3>Build one evidence pack</h3><p>Use a ten-slide deck, a working demo, and direct proof of customer pain. Add a technical R&D narrative only for grants.</p></div></li>
              <li><span>03</span><div><h3>Target five, not fifty</h3><p>Tailor the narrative to each investor’s distribution or platform advantage. Match every grant to an explicit technical mission.</p></div></li>
              <li><span>04</span><div><h3>Turn replies into a proof loop</h3><p>Use every conversation to sharpen traction, positioning, and the next credible milestone.</p></div></li>
            </ol>
          </div>
        </section>

        <section id="readiness" className="readiness-section" aria-labelledby="readiness-title">
          <div className="readiness-heading">
            <div className="section-kicker"><span>03</span> Funding readiness</div>
            <h2 id="readiness-title">Earn the next serious conversation.</h2>
          </div>
          <div className="readiness-grid">
            <div className="readiness-card primary-readiness">
              <div className="readiness-icon"><Rocket size={20} /></div>
              <h3>The investor package</h3>
              <p>For equity conversations, prove the company can become increasingly valuable without adding proportional delivery work.</p>
              <ul><li><Check size={16} /> Ten-slide capital narrative</li><li><Check size={16} /> Short live or recorded demo</li><li><Check size={16} /> Clear traction and go-to-market evidence</li></ul>
            </div>
            <div className="readiness-card">
              <div className="readiness-icon"><FileCheck2 size={20} /></div>
              <h3>The grant package</h3>
              <p>For non-dilutive capital, demonstrate technical uncertainty rather than normal product delivery.</p>
              <ul><li><Check size={16} /> Testable research hypothesis</li><li><Check size={16} /> Technical milestones and risks</li><li><Check size={16} /> Mission and commercialization fit</li></ul>
            </div>
            <div className="readiness-image">
              <img src="/assets/funding-dossier-detail.png" alt="Funding dossier detail with compass mark" />
              <div><Sparkles size={16} /><span>Build evidence<br />before urgency.</span></div>
            </div>
          </div>
        </section>

        <section className="disclaimer-section" aria-label="Research disclaimer">
          <Map size={22} />
          <p><strong>Use this as a research map, not a funding promise.</strong> Terms, eligibility, and application windows change. Always verify the official source before you invest time in outreach or a proposal.</p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><img src="/assets/funding-guide-mark.png" alt="" /><span>Founder Funding Guide</span></div>
        <p>Evidence-backed capital paths for AI founders.</p>
        <span>Reference issue · August 2026</span>
      </footer>
    </div>
  );
}
