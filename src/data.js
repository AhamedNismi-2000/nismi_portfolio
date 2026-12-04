// EDIT THIS FILE to update the portfolio.
// To add a screenshot: put the image in public/screenshots/ and add its path
// to the project's "screenshots" list, e.g. { src: "/screenshots/contoso-1.png", caption: "Dashboard" }

export const profile = {
  name: "Ahamed Nismi",
  headline: "Aspiring data analyst, data engineer and analytics engineer",
  intro:
    "I turn raw, messy data into clear answers: cleaning it in Python, modelling it in SQL and presenting it in dashboards people can act on. Beyond projects, I practise SQL regularly and have solved 86 LeetCode SQL problems in PostgreSQL.",
  photo: "/nismi.jpg",
  location: "Kalmunai, Sri Lanka",
  leetcodeCount: 86,
  email: "mnanismi2000@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahamednismi312",
  github: "https://github.com/AhamedNismi-2000",
  leetcode: "https://github.com/AhamedNismi-2000/LeetCode_SQL",
};

export const education = {
  degree: "BSc (Hons) Computer Science & Technology",
  school: "Uva Wellassa University of Sri Lanka",
  period: "2022 – 2026",
};

export const experience = [
  {
    role: "Data Analyst Intern",
    org: "NextBiz (Pvt) Ltd",
    period: "Apr 2026 – Sep 2026 (5 months)",
    points: [
      "Collected, cleaned and organised business data for analysis",
      "Analysed datasets to identify trends, patterns and insights",
      "Prepared reports, dashboards and visual summaries for management review",
      "Supported the team with data-driven inputs for ongoing projects",
    ],
    note: "Experience letter available on request.",
  },
];

const all = [
  {
    slug: "malicious-url-detector",
    title: "Malicious URL Detection (Research)",
    tag: "Research",
    summary:
      "Explainable ML system with a Flask API and a Chrome/Brave extension that blocks malicious pages before they load.",
    description:
      "A Random Forest classifier trained on 564 URL-derived features, combined with rule-based overrides, Google Safe Browsing lookups and WHOIS domain-age scoring. A browser extension intercepts navigation and redirects to a warning page, and LIME produces plain-language reasons for every malicious verdict.",
    highlights: [
      "4-layer pipeline: smart whitelist, Google Safe Browsing, ML model with rule overrides, domain-age adjustment",
      "Typosquatting and look-alike detection (homoglyphs, typos, brand + keyword, brand hidden in subdomains), shared by training and serving",
      "LIME explanations for each verdict, plus voice alerts and a live history dashboard",
      "REST API: /predict, /predict/batch, /explain, /stats, /history; backend deployed on Render’s free tier",
      "Baseline (559 features): 95.55% accuracy, 0.9889 AUC-ROC on a held-out 15% split",
    ],
    honest:
      "The train/test split is random over URLs, not grouped by domain, so real-world accuracy is likely lower than the baseline figures. The 564-feature results are still to be added.",
    stack: ["Python", "scikit-learn", "Flask", "LIME", "pandas", "Chrome Extension (MV3)", "Chart.js"],
    links: [{ label: "GitHub repository", href: "https://github.com/AhamedNismi-2000/malicious_url_detection" }],
    screenshots: [],
  },
  {
    slug: "fintech-lanka-analytics",
    title: "FinTech Lanka Customer Analytics",
    tag: "Data",
    status: "completed",
    summary:
      "End-to-end analysis of a fictional Sri Lankan fintech: cleaning, SQL, five KPIs, a Power BI dashboard and a board summary.",
    description:
      "Submitted for the Dialog Finance Analytics Trainee assessment. The dataset is fictional and covers savings behaviour, loan portfolio risk and digital engagement. Raw data of 508 rows was cleaned to 500 valid records before analysis in PostgreSQL.",
    highlights: [
      "Cleaning: removed 8 duplicate IDs, nulled impossible ages and sentinel values, flagged contradictory loan fields",
      "59.4% of loan customers (126 of 212) have a debt-service ratio above 1.0",
      "251 savings-only customers (50%) form a cross-sell pool holding LKR 222M",
      "Five KPIs (default rate, high-risk exposure, cross-sell, app adoption, average savings) tracked in Power BI with DAX",
      "Self-critique of the analysis, including a data-quality anomaly in net monthly flow",
    ],
    stack: ["Python", "pandas", "PostgreSQL", "SQL", "Power BI", "DAX"],
    links: [{ label: "GitHub repository", href: "https://github.com/AhamedNismi-2000/finance-analytics" }],
    screenshots: [],
  },
  {
    slug: "framingham-heart-disease",
    title: "Framingham Heart Disease Analysis",
    tag: "Data",
    status: "completed",
    summary:
      "Clinical and socioeconomic drivers of 10-year heart disease risk, with 21 SQL queries, 8 Excel pivots and a 2-page Power BI dashboard.",
    description:
      "Analysis of the Framingham Heart Study dataset from Kaggle (4,240 rows). 581 outlier rows were flagged with the IQR method and excluded, leaving 3,659 clean rows.",
    highlights: [
      "Risk rises with age: 3.88% at 30–39 to 25.84% at 60–69",
      "Stroke history was the strongest single factor: 44.44% vs 13.24% CHD risk",
      "Risk factors stack: 8.54% with none, 44.44% with three",
      "Found a blood-pressure-medication paradox and explained it as a selection effect",
      "Dashboard with KPI cards, slicers and DAX measures",
    ],
    stack: ["Python", "PostgreSQL", "Excel PivotTables", "Power BI", "DAX"],
    links: [{ label: "GitHub repository", href: "https://github.com/AhamedNismi-2000/framingham_heart_risk_analysis" }],
    screenshots: [],
  },
  {
    slug: "contoso-retail-analytics",
    title: "Contoso Retail Sales & Customer Segmentation",
    tag: "Data",
    status: "progress",
    summary:
      "Python cleaning, a PostgreSQL star schema and a Power BI dashboard analysing revenue, profit and customer value from 2020 to 2024.",
    description:
      "Raw Contoso data is cleaned in Python, loaded into a star schema (1 fact table, 4 dimensions) in PostgreSQL, and analysed with SQL before being presented in Power BI. Customers are segmented into high, medium and low value by revenue percentile.",
    highlights: [
      "Star schema modelling with CSV export and load scripts",
      "SQL: CTEs, window functions (LAG, running totals), PERCENTILE_CONT, conditional aggregation, cohort and lifetime-value analysis",
      "Dynamic DAX period comparison: KPIs detect the selected period and show ▲/▼ change against the previous one",
      "Cohort Year and Customer Segment calculated columns, revenue contribution measures",
    ],
    stack: ["Python", "PostgreSQL", "SQL", "Power BI", "DAX"],
    links: [{ label: "GitHub repository", href: "https://github.com/AhamedNismi-2000/Contoso" }],
    screenshots: [],
  },
  {
    slug: "data-jobs-sql-analysis",
    title: "Data Jobs Market Analysis (SQL)",
    tag: "Data",
    status: "completed",
    summary: "SQL analysis of a data-jobs dataset: top-paying roles, salaries by country and the most in-demand skills.",
    description:
      "A PostgreSQL analysis of a real-world data jobs dataset, built to answer which roles pay best, which countries pay most and which skills employers ask for most.",
    highlights: [
      "Salary analysis: highest-paying roles, salary by job title and country, high-paying skills",
      "Job market analysis: job counts by title and demand across countries",
      "Skills analysis: most requested skills and skills behind top-paying roles",
      "Joins across multiple tables, CTEs, subqueries, window functions and CASE logic",
    ],
    stack: ["PostgreSQL", "SQL"],
    links: [{ label: "GitHub repository", href: "https://github.com/AhamedNismi-2000/data_jobs_2023" }],
    screenshots: [],
  },
  {
    slug: "leo-club-management-system",
    title: "Leo Club Management System",
    tag: "Web App",
    summary: "A digital platform for a university Leo Club: members, volunteers, activities and finances in one place.",
    description:
      "A MERN-stack web application built to replace manual record-keeping in a service organisation. It covers user authentication, donation and fund-transfer records, volunteer registration with service dates, and a history of service activities.",
    highlights: [
      "User authentication with controlled access",
      "Financial tracking for donations and fund transfers",
      "Volunteer records and service-date tracking",
      "Service activity and event history",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    links: [],
    screenshots: [],
  },
];

const order = ["contoso-retail-analytics","malicious-url-detector","fintech-lanka-analytics","framingham-heart-disease","data-jobs-sql-analysis","leo-club-management-system"];
export const projects = order.map((x) => all.find((p) => p.slug === x));

export const skills = [
  { icon: "db", group: "Databases & SQL", items: ["PostgreSQL", "MySQL", "SQLite", "CTEs", "Window functions", "Star-schema modelling"] },
  { icon: "chart", group: "BI & Dashboards", items: ["Power BI", "DAX", "Tableau", "Excel PivotTables", "Power Query", "Google Sheets"] },
  { icon: "code", group: "Python & Data", items: ["pandas", "NumPy", "Data cleaning pipelines", "EDA", "scikit-learn", "LIME"] },
  { icon: "server", group: "Engineering & Web", items: ["Flask REST APIs", "Git / GitHub", "MERN stack", "Chrome extensions"] },
];

export const learning = [
  "Power BI for Data Analytics (Luke Barousse course)",
  "Excel for Data Analytics (Luke Barousse course)",
];

export const certifications = [
  {
    name: "Career Essentials in Data Analysis by Microsoft and LinkedIn",
    issuer: "Microsoft and LinkedIn",
    issued: "Nov 2026",
    skills: ["Data Analytics", "Data Visualization"],
    href: "https://www.linkedin.com/learning/certificates/53909f44d035127a8064a24ec3b591577b6fff953a45c507b6930f9d5b5d7114/",
  },
  {
    name: "Hands-On Healthcare Analytics",
    issuer: "LinkedIn Learning",
    issued: "Nov 2026",
    skills: ["Healthcare Analytics", "Healthcare Information Technology (HIT)"],
    href: "https://www.linkedin.com/learning/certificates/d9487a43ea489331f553e6e1693b95f29fb98bacd660879b663ba8fd6598ea16/",
  },
  {
    name: "Complete Guide to Power BI for Data Analysts by Microsoft Press",
    issuer: "LinkedIn Learning",
    issued: "Oct 2026",
    skills: [],
    href: "https://www.linkedin.com/learning/certificates/6e706ba3febd152e0568051ba641e30526719f1e90d16bebd847632883ebce96/",
  },
  {
    name: "Tableau for Data Visualization",
    issuer: "LinkedIn Learning",
    issued: "Oct 2026",
    skills: ["Dashboards"],
    href: "https://www.linkedin.com/learning/certificates/4a7bff7f3694b5d37e7e752bb0df62796eee609fa12fa7516b77fd1217939ad9/",
  },
];
