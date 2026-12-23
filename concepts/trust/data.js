/* Content copied from Stream Final (real facts only). */
(function () {
"use strict";
  var EMAIL = "insightsbyhamza@gmail.com";

  /* ------------------------------------------------------------------
     Content (real facts only — from the brief / site content files)
  ------------------------------------------------------------------ */
  var PBI = {
    sales: "https://app.powerbi.com/view?r=eyJrIjoiZTE5NGVmMTktYTRmYy00MjlhLWJhM2ItNzgxZDE5MmU5MTE5IiwidCI6IjJhYWI5ZmQxLTI3NjctNGQ1MC04NTVlLThjMTQ0MWZkNjY2NiIsImMiOjl9",
    tekken: "https://app.powerbi.com/view?r=eyJrIjoiNTUzZDZmOGMtMmU1Mi00YThhLTg1Y2MtZWUzYzYwOGYxNGYxIiwidCI6IjJhYWI5ZmQxLTI3NjctNGQ1MC04NTVlLThjMTQ0MWZkNjY2NiIsImMiOjl9",
    amazon: "https://app.powerbi.com/view?r=eyJrIjoiMjkwZDVkYzMtYjA1My00YTk0LWFkMTEtYWFhZjA5M2QzYmY0IiwidCI6IjJhYWI5ZmQxLTI3NjctNGQ1MC04NTVlLThjMTQ0MWZkNjY2NiIsImMiOjl9",
    hr: "https://app.powerbi.com/view?r=eyJrIjoiOGM4OWI4NjItNGNmMy00OGQ4LTg4NTUtMzVmMGUwMzUxODA4IiwidCI6IjJhYWI5ZmQxLTI3NjctNGQ1MC04NTVlLThjMTQ0MWZkNjY2NiIsImMiOjl9"
  };
  var BI = ["Power BI", "DAX", "Power Query"];

  var TOP = [
    {
      id: "sales-supply-performance", kind: "dash", rank: 1, title: "Sales & Supply Performance",
      img: "/projects/sales-supply-performance/dash-sales-supply.webp",
      kicker: "Fix shortages before they bite",
      fact: "A 5,821-unit shortfall flagged across SKUs in the 90-day demand-supply view.",
      summary: "Two databases, Sales and Purchasing, unified into one B2B operations view: YTD revenue, perfect-order rate, on-time delivery and the 90-day demand-supply gap by item.",
      facts: ["5,821-unit shortfall flagged", "YTD revenue", "Perfect-order rate", "On-time delivery", "90-day demand-supply gap"],
      note: "A finding in the analysed dataset, not a claim of financial savings.",
      tools: BI, genres: ["Sales", "Supply chain", "Inventory"], link: PBI.sales
    },
    {
      id: "hr-attrition-analytics", kind: "dash", rank: 2, title: "HR Analytics: Employee Attrition",
      img: "/projects/hr-attrition-analytics/dash-hr-overview.webp",
      kicker: "Who leaves, and why",
      fact: "1,470 employees: overtime ≈3× and low income ≈5× attrition risk.",
      summary: "A 1,470-employee workforce analysed to find who leaves and why. DAX risk multipliers surface the strongest drivers, and a drill-through opens role-level detail for any segment.",
      facts: ["1,470 employees", "Overtime ≈3× attrition risk", "Low income ≈5× attrition risk", "Sales Reps: 39.8% attrition"],
      note: "Observations in the analysed dataset, not universal causes.",
      tools: BI, genres: ["HR", "Attrition", "Segmentation"], link: PBI.hr
    },
    {
      id: "amazon-product-analytics", kind: "dash", rank: 3, title: "Amazon Product Analytics",
      img: "/projects/amazon-product-analytics/dash-amazon-sales.webp",
      kicker: "1,351 products, one clear picture",
      fact: "1,351 products and 23.8M reviews, with a 4.16 weighted rating.",
      summary: "1,351 products and 23.8M reviews turned into a performance picture: a GMV proxy, weighted ratings, category and price-tier views, and a drill-through for any single product.",
      facts: ["1,351 products", "23.8M reviews", "₹6,896 Cr GMV proxy (an estimate)", "4.16 weighted rating"],
      note: "GMV here is a proxy built from the dataset, not actual sales figures.",
      tools: BI, genres: ["E-commerce", "Pricing", "Reviews"], link: PBI.amazon
    },
    {
      id: "tekken-8-career-analytics", kind: "dash", rank: 4, title: "Tekken 8 Career",
      img: "/projects/tekken-8-career-analytics/dash-arslan-ash.webp",
      kicker: "A pro esports career, in numbers",
      fact: "273 matches, 32 tournaments, 79.5% win rate in the analysed dataset.",
      summary: "A pro esports career tracked across 273 matches and 32 tournaments: matchups and opponents on a Career page, finishes and momentum over time on a Tournament page.",
      facts: ["273 matches", "32 tournaments", "79.5% win rate (analysed dataset)"],
      note: "",
      tools: BI, genres: ["Esports", "Performance analytics", "Time series"], link: PBI.tekken
    }
  ];

  var CONF_NOTE = "Confidential. The underlying records are not shown; details on request.";
  var CONF = [
    {
      id: "social-media-monitoring", kind: "conf", title: "Social Media Monitoring",
      img: "/projects/social-media-monitoring/dash-social-media-monitoring.webp",
      kicker: "Where flagged content is concentrating",
      fact: "Flagged content by platform, category and district.",
      summary: "Flagged content broken down by platform, category and district, with a geo severity map and a region shape map so concentration is visible at a glance.",
      facts: ["Platform & category breakdowns", "District-level patterns", "Geo severity map", "Region shape map"],
      tools: BI, genres: ["Media monitoring", "Geo analysis"]
    },
    {
      id: "sentiment-analysis", kind: "conf", title: "Sentiment Analysis",
      img: "/projects/sentiment-analysis/dash-sentiment-1.webp",
      kicker: "The mood behind the coverage",
      fact: "Each item labelled positive, negative or neutral via the DeepSeek API.",
      summary: "Python sends each item to the DeepSeek API for a positive, negative or neutral label; a four-page Power BI report shows the overall mood and a deep-dive for each side.",
      facts: ["Overall sentiment split", "Positive deep-dive", "Negative deep-dive", "Neutral deep-dive"],
      note: "Labels come from an LLM classifier. No accuracy figure was measured, so none is claimed.",
      tools: ["Power BI", "Python", "DeepSeek API"], genres: ["Sentiment", "LLM classification"]
    },
    {
      id: "content-risk-severity", kind: "conf", title: "Content Risk & Severity",
      img: "/projects/content-risk-severity/dash-sensitivity.webp",
      kicker: "How dangerous, and exactly where",
      fact: "Posts scored by content sensitivity, severity mapped by district.",
      summary: "Not every flagged post carries the same risk. Each post is scored by content sensitivity, severity is mapped by district, and likely targets are surfaced.",
      facts: ["Sensitivity scoring", "Severity by district", "Likely targets"],
      tools: BI, genres: ["Risk scoring", "Geo analysis"]
    },
    {
      id: "media-workers-insurance", kind: "conf", title: "Media Workers Insurance",
      img: "/projects/media-workers-insurance/dash-media-workers.webp",
      kicker: "A welfare scheme at a glance",
      fact: "Registered workers by province, city and news agency.",
      summary: "A view of a media workers' welfare scheme: the registered workforce by province, city and news agency, with filters so administrators can slice the numbers quickly.",
      facts: ["Workers by province", "By city", "By news agency", "Gender filter"],
      tools: BI, genres: ["Public sector", "Insurance", "Welfare"]
    },
    {
      id: "campaign-tracking-looker", kind: "conf", title: "Campaign Tracking", eye: "Looker Studio · Internal reporting",
      img: "/projects/campaign-tracking-looker/dash-campaign-1.webp",
      kicker: "Every campaign in one report",
      fact: "Campaigns, cost and impressions across four platforms in one report.",
      summary: "A two-page Looker Studio report that puts every campaign in one table, with filters, verification status and a trend over time. It tracks impressions and cost across Facebook, Instagram, YouTube and TikTok. This is real work, so numbers and names are hidden.",
      facts: ["Impressions and cost by platform", "Department, category and agency filters", "Verification status", "Trend over time"],
      tools: ["Looker Studio"], genres: ["Looker Studio", "Campaign tracking"]
    }
  ];

  var RADAR = {
    id: "price-radar", kind: "app", title: "Price Radar",
    img: "/projects/price-radar/pr-dashboard.webp",
    kicker: "Competitor price tracker for Shopify sellers",
    fact: "4,711 products from 3 stores in one check, re-checked every 6 hours.",
    summary: "Reads competitors' public Shopify product feeds, re-checks every store every 6 hours through GitHub Actions, and suggests a move for each matched product (hold, match, beat or raise) plus an AI pricing brief.",
    facts: ["4,711 products", "3 stores in one check", "Every 6 hours", "Hold / match / beat / raise", "AI pricing brief"],
    note: "Screenshots show the app's built-in sample data.",
    tools: ["Python", "Streamlit", "Supabase", "GitHub Actions", "DeepSeek API"],
    genres: ["E-commerce", "Pricing", "Automation"],
    link: "https://price-radar.streamlit.app/",
    screens: [
      { label: "Dashboard", src: "/projects/price-radar/pr-dashboard.webp", cap: "The overview of the latest check across the tracked competitor stores." },
      { label: "Recommendations", src: "/projects/price-radar/pr-recommendations.webp", cap: "A suggested move for each matched product: hold, match, beat or raise." },
      { label: "Money at risk", src: "/projects/price-radar/pr-money-at-risk.webp", cap: "The estimated revenue at risk where a competitor undercuts you." },
      { label: "My prices", src: "/projects/price-radar/pr-my-prices.webp", cap: "Your own products, matched against rival listings." }
    ]
  };

  var AUTO = [
    { id: "daily-media-monitoring", title: "Daily media monitoring pipeline", visual: "flow",
      runtime: "Daily", runLabel: "Word report, on schedule",
      kicker: "The morning report, written before anyone arrives.",
      problem: "Someone had to collect the day's coverage from dozens of newspapers, judge its tone and type up a report every single morning.",
      summary: "An Apache Airflow pipeline runs site-aware Python scrapers on 29+ newspapers, with pagination and date filters, saves the articles as clean JSON/CSV, sends each item to the DeepSeek API for sentiment, then assembles a Word report with headlines, sentiment breakdown and source mix.",
      tools: ["Python", "BeautifulSoup", "Selenium", "Playwright", "Apache Airflow", "DeepSeek API", "Word"],
      steps: ["Scheduled collection", "Data processing", "Sentiment classification", "Report generation", "Delivery"],
      input: "Daily coverage from 29+ newspapers", output: "Daily Word report" },
    { id: "client-hunt-lead-research", title: "Client Hunt: lead research tool", visual: "flow",
      runtime: "Area + niche", runLabel: "in, scored leads out",
      kicker: "An area and a niche in, a scored lead list out.",
      problem: "Finding potential clients meant searching maps, opening every website and keeping notes by hand.",
      summary: "Built with Claude Code: it pulls businesses for an area and niche from free open data, checks their websites, scores each lead and writes email drafts that are never sent automatically. Runs on SQLite locally and on Vercel with PostgreSQL (Supabase), with resumable background jobs and a do-not-contact list.",
      tools: ["Claude Code", "Node.js", "PostgreSQL", "Supabase", "SQLite", "Vercel"],
      steps: ["Area + niche", "Open map data", "Website check", "Lead score", "Email draft for review"],
      input: "An area and a niche", output: "Scored leads with email drafts" },
    { id: "urgent-case-alert", title: "Urgent-case alert pipeline", visual: "alert",
      runtime: "<5 min", runLabel: "from form to alert, as designed",
      kicker: "From a form to the response group, without a hand-off.",
      problem: "Urgent cases reported through a form had to be turned into a document and passed to the response team by hand.",
      summary: "A Google Form triggers an Apps Script that builds a PDF, emails stakeholders and drops the file in Drive. A Python watcher, scheduled every 5 minutes, posts it to the WhatsApp response group.",
      tools: ["Google Apps Script", "Python", "Selenium"],
      steps: ["Google Form", "PDF creation", "Email + Drive", "Python watcher", "WhatsApp alert"],
      input: "Google Form submission", output: "PDF alert in the response group" },
    { id: "brand24-monitoring", title: "Brand24 monitoring automation", visual: "flow",
      runtime: "End-to-end", runLabel: "no manual export steps",
      kicker: "Keywords in, the right PDF in the right group out.",
      problem: "Running the same Brand24 searches, exporting PDFs and sharing them was repetitive manual work.",
      summary: "A Tkinter form takes the keywords. Selenium runs the Brand24 search with region, language and date filters, downloads the PDF, renames it, sends it to the right WhatsApp group and archives it.",
      tools: ["Python", "Tkinter", "Selenium", "Brand24"],
      steps: ["Keyword input", "Monitoring filters", "PDF export", "File preparation", "WhatsApp delivery"],
      input: "Keywords from a desktop form", output: "Renamed PDF report in the right group" },
    { id: "facebook-instagram-scraper", title: "Facebook & Instagram post scraper", visual: "scrape",
      runtime: "1-click", runLabel: "public posts to CSV",
      kicker: "Public posts to a clean CSV in one click.",
      problem: "The social media team copied public post details from profiles into spreadsheets by hand.",
      summary: "Reads target handles from a sheet, opens each public profile in a headless browser, scrolls through posts and writes a clean CSV of captions, dates, engagement and links.",
      tools: ["Python", "Playwright", "Selenium"],
      steps: ["Target profiles", "Browser extraction", "Post metadata", "Structured CSV"],
      input: "Target handles from a sheet", output: "CSV: captions, dates, engagement, links" },
    { id: "speech-to-text", title: "Speech-to-text transcription", visual: "wave",
      runtime: "Multi-language", runLabel: "audio to text",
      kicker: "Broadcast audio, searchable like print.",
      problem: "Broadcast clips could not be searched or analysed the way print coverage could.",
      summary: "A multi-language transcription system built on OpenAI Whisper converts audio and video coverage into searchable text, so spoken coverage can be monitored alongside print.",
      tools: ["OpenAI Whisper", "Python"],
      steps: ["Audio input", "Whisper transcription", "Searchable text"],
      input: "Audio and video coverage", output: "Searchable multi-language text" },
    { id: "youtube-sentiment-mcp", title: "YouTube sentiment via MCP server", visual: "hub",
      runtime: "On-demand", runLabel: "audience sentiment",
      kicker: "Ask about a video; the model reads the room.",
      problem: "Reading audience reaction meant exporting comments by hand before any analysis could start.",
      summary: "A language model connected to the YouTube API through the Model Context Protocol pulls a video's engagement and comments on request and reads audience sentiment, with no manual export.",
      tools: ["Python", "MCP Server", "YouTube API", "LLM"],
      steps: ["User request", "MCP tool call", "YouTube API", "Comment analysis", "Sentiment"],
      input: "A question about a video", output: "On-demand audience sentiment" }
  ];
  /* order for hiring managers: strongest business pipelines first, niche archive work last */
  var AUTO_ORDER = ["daily-media-monitoring", "client-hunt-lead-research", "urgent-case-alert", "facebook-instagram-scraper", "youtube-sentiment-mcp", "brand24-monitoring", "speech-to-text"];
  AUTO.sort(function (x, y) { return AUTO_ORDER.indexOf(x.id) - AUTO_ORDER.indexOf(y.id); });
  AUTO.forEach(function (a, i) {
    a.kind = "auto";
    a.n = i + 1;
    a.code = "AUTO 0" + (i + 1);
    a.fact = a.kicker;
    a.genres = ["Automation"];
  });
  var AUTO_PIPES = AUTO.length;
  /* no-code / CRM work, listed under its own heading after the coded pipelines */
  var NOCODE = [
    { id: "crm-lead-automation", mont: "CRM", title: "CRM & WhatsApp AI lead follow-up",
      runtime: "Live", runLabel: "lead automations, live",
      kicker: "Every new lead gets an answer, a follow-up and a call slot.",
      summary: "Ran the live AI WhatsApp assistant and its lead automations in LeadFlow Pro (HighLevel) for a renovation company: prompt engineering, call-booking rules, handover and complaint flows, follow-ups and a daily lead-source report.",
      tools: ["LeadFlow Pro (HighLevel)", "WhatsApp", "AI assistant", "CRM"],
      steps: ["New lead", "AI WhatsApp reply", "Qualify", "Book a call", "Follow-up + report"] },
    { id: "n8n-lead-system", mont: "n8n", title: "Lead system rebuilt in n8n",
      runtime: "Self-hosted", runLabel: "replaces a paid platform",
      kicker: "The same lead system, owned instead of rented.",
      summary: "Wrote a spec of every live automation and rebuilt it in self-hosted n8n: AI WhatsApp assistant, lead intake from the website, Meta lead ads and WhatsApp, Google Calendar booking, alerts and follow-ups, with a two-way HubSpot CRM sync. Covered by automated tests; server go-live in preparation.",
      tools: ["n8n", "WhatsApp Cloud API", "HubSpot", "Google Calendar"],
      steps: ["Lead intake", "AI assistant", "Calendar booking", "HubSpot sync", "Alerts + follow-ups"] },
    { id: "landbot-whatsapp-bot", mont: "Landbot", title: "Bilingual WhatsApp case-reporting bot",
      runtime: "Urdu + English", runLabel: "guided WhatsApp intake",
      kicker: "A guided WhatsApp form in the reporter's own language.",
      summary: "A Landbot WhatsApp bot lets the reporter pick Urdu or English, then guides them with buttons through case type, province and city, collects the case details, place and a contact number, and hands the report to an agent. An answer outside the menu loops back to the menu.",
      tools: ["Landbot", "WhatsApp"],
      steps: ["Choose language", "Case type", "Province + city", "Details + contact", "Hand-off to agent"] }
  ];
  NOCODE.forEach(function (a, i) {
    a.kind = "auto"; a.group = "nocode";
    a.n = AUTO_PIPES + i + 1;
    a.code = "AUTO " + ("0" + a.n).slice(-2);
    a.fact = a.kicker; a.genres = ["Automation"];
    AUTO.push(a);
  });

  var SEASONS = [
    { n: 2, role: "E-Commerce Officer", org: "Izoc Solutions", dates: "Apr 2020 – Jun 2022",
      synopsis: "Monthly and annual sales reports, Excel and Power BI dashboards, and pricing analysis across online marketplaces.",
      eps: [
        { t: "Sales reporting", tag: "Excel, Power BI", d: "Built monthly and annual sales reports and dashboards in Excel and Power BI." },
        { t: "Marketplace PPC", tag: "Amazon, Walmart, eBay, Etsy", d: "Managed PPC campaigns across Amazon, Walmart, eBay and Etsy." },
        { t: "Pricing analysis", tag: "Research", d: "Ran product hunting and pricing analysis for competitive positioning." }
      ] },
    { n: 3, role: "E-Commerce Specialist (Team Lead)", org: "Vapes Direct", dates: "Aug 2022 – Dec 2022",
      synopsis: "Built Power BI sales and performance dashboards and ran A/B testing to support data-informed decisions.",
      eps: [
        { t: "Sales dashboards", tag: "Power BI", d: "Built Power BI dashboards for sales and performance metrics." },
        { t: "Leading the store", tag: "Team lead", d: "Led WordPress e-commerce operations: listings, inventory, conversion optimisation and A/B testing." },
        { t: "Stock & orders", tag: "ERP", d: "Managed the company ERP for stock levels and purchase orders." }
      ] },
    { n: 4, role: "Data Analyst", org: "Public Sector Organisation", dates: "Apr 2023 – Jun 2026",
      synopsis: "Power BI dashboards, Python reporting automation, DeepSeek media monitoring, news scrapers and alert pipelines.",
      eps: [
        { t: "Interactive dashboards", tag: "Power BI", d: "Designed interactive Power BI dashboards across multiple datasets." },
        { t: "Star schemas", tag: "Power Query", d: "Built star-schema data models in Power Query with fact and dimension tables." },
        { t: "Advanced DAX", tag: "DAX", d: "Wrote advanced DAX: time intelligence, weighted averages and ratio calculations." },
        { t: "Wired sources", tag: "Excel, Power BI Service", d: "Connected Power BI to Excel and published to Power BI Service workspaces with scheduled refresh." },
        { t: "Reports on autopilot", tag: "Python, Airflow, DeepSeek", d: "Automated the daily reporting process in Python, including an Airflow pipeline that scrapes 29+ newspapers and scores sentiment with DeepSeek." },
        { t: "Automation & alerts", tag: "Python, Selenium, Whisper, MCP", d: "Built a Facebook and Instagram post scraper, a Brand24 automation tool, an urgent-case alert pipeline, Whisper transcription and an MCP-based YouTube sentiment tool." }
      ] }
  ];

  var CREW = [
    { role: "Analytics", sub: "BI & visualisation", tools: [["Power BI", "powerbi"], ["Tableau", "tableau"], ["Qlik Sense", "qlik"], ["Looker Studio", "looker"], ["Excel", "excel"]] },
    { role: "ETL", sub: "Pipelines & processing", tools: [["Python", "python"], ["Pandas", "pandas"], ["Apache Airflow", "apacheairflow"], ["BeautifulSoup"], ["Selenium", "selenium"]] },
    { role: "Web scraping", sub: "Data collection", tools: [["BeautifulSoup"], ["Playwright", "playwright"]] },
    { role: "Web automation", sub: "Browser tasks", tools: [["Selenium", "selenium"], ["Playwright", "playwright"]] },
    { role: "Workflow automation", sub: "CRM & no-code", tools: [["Apps Script", "googleappsscript"], ["n8n", "n8n"], ["Zapier", "zapier"], ["Landbot", "landbot"]] },
    { role: "AI", sub: "", tools: [["DeepSeek API", "deepseek"], ["OpenAI Whisper", "whisper"], ["MCP servers", "mcp"]] },
    { role: "Databases & languages", sub: "", tools: [["MySQL", "mysql"], ["Supabase", "supabase"], ["SQL", "sql"]] }
  ];
  var NUM = {
    "sales-supply-performance": ["5,821", "unit shortfall flagged across SKUs"],
    "hr-attrition-analytics": ["1,470", "employees · overtime ≈3×, low income ≈5× attrition risk"],
    "amazon-product-analytics": ["23.8M", "reviews across 1,351 products"],
    "tekken-8-career-analytics": ["79.5%", "win rate across 273 matches"]
  };
  /* pages inside each dashboard (shown with a switcher, like the Price Radar screens) */
  var PAGES = {
    "social-media-monitoring": [
      { label: "Dashboard", src: "/projects/social-media-monitoring/dash-social-media-monitoring.webp", cap: "Flagged content by platform and province, narrative types, the monthly trend and likely targets." },
      { label: "Severity map", src: "/projects/social-media-monitoring/dash-social-media-severity.webp", cap: "Every item graded by severity, with district totals and a geo map of where it concentrates." },
      { label: "Shape map", src: "/projects/social-media-monitoring/dash-social-media-shape.webp", cap: "Category counts beside a district shape map, with population and context figures for the selected area." }
    ],
    "campaign-tracking-looker": [
      { label: "Digital campaigns", src: "/projects/campaign-tracking-looker/dash-campaign-1.webp", cap: "Impressions and cost by platform, the campaign list, verification status, agency split and the trend over time." },
      { label: "By agency", src: "/projects/campaign-tracking-looker/dash-campaign-2.webp", cap: "Campaigns by agency, with category and agency filters, verification status and the trend over time." }
    ],
    "sentiment-analysis": [
      { label: "Overview", src: "/projects/sentiment-analysis/dash-sentiment-1.webp", cap: "The overall positive, negative and neutral split, mapped by district." },
      { label: "Positive", src: "/projects/sentiment-analysis/dash-sentiment-2.webp", cap: "Drill-through to positive items only, filterable by province and district." },
      { label: "Negative", src: "/projects/sentiment-analysis/dash-sentiment-3.webp", cap: "Drill-through to negative items only, with the map showing where they cluster." },
      { label: "Neutral", src: "/projects/sentiment-analysis/dash-sentiment-4.webp", cap: "Drill-through to neutral items only, by province and district." }
    ],
    "hr-attrition-analytics": [
      { label: "Overview", src: "/projects/hr-attrition-analytics/dash-hr-overview.webp", cap: "Company-wide attrition by department, role and the main risk factors." },
      { label: "Drill-through", src: "/projects/hr-attrition-analytics/dash-hr-drillthrough.webp", cap: "Drill into one job role: attrition by marital status, age, overtime and salary band." }
    ],
    "amazon-product-analytics": [
      { label: "Overview", src: "/projects/amazon-product-analytics/dash-amazon-sales.webp", cap: "Categories, price tiers, discounts and ratings across the whole catalogue." },
      { label: "Product drill-through", src: "/projects/amazon-product-analytics/dash-amazon-drillthrough.webp", cap: "Drill into one product: price, discount, rating and reviews against its category average." }
    ],
    "tekken-8-career-analytics": [
      { label: "Career", src: "/projects/tekken-8-career-analytics/dash-arslan-ash.webp", cap: "Career view: win rate by tournament, results by opponent country and head-to-head records." },
      { label: "Tournaments", src: "/projects/tekken-8-career-analytics/dash-arslan-ash-2.webp", cap: "Tournament results, finish distribution and the season-by-season record." }
    ]
  };
  var PROC = [
    { t: "Understand the problem", d: "Identify the source data, the repetitive task, the output you need and the decision it supports." },
    { t: "Design the solution", d: "Map the data structure, automation steps, integrations and how people will use the result." },
    { t: "Build and validate", d: "Implement, clean, test and check the results against the source." },
    { t: "Handover and improve", d: "Provide documentation suited to the project and explain how it runs day to day." }
  ];
window.HZ = { EMAIL: EMAIL, TOP: TOP, CONF: CONF, RADAR: RADAR, AUTO: AUTO, SEASONS: SEASONS, CREW: CREW, NUM: NUM, PAGES: PAGES, PROC: PROC, ORDER: ["sales-supply-performance", "amazon-product-analytics", "hr-attrition-analytics", "tekken-8-career-analytics"] };
})();
