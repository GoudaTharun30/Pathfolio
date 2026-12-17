module.exports = {
  slug: 'data-analyst',
  title: 'Data Analyst & Business Intelligence Specialist',
  category: 'Data & AI',
  branches: ['CSE', 'IT', 'ECE', 'EEE', 'Mechanical', 'Civil'],
  description: 'Transform raw business data into clear decisions using Advanced Excel, SQL analytics, Python Pandas, Power BI/Tableau dashboards, statistics, A/B testing, and product/KPI storytelling.',
  requiredSkills: ['Advanced Excel & Power Query', 'SQL (Joins, CTEs & Windows)', 'Python & Pandas', 'Data Cleaning & EDA', 'Power BI / Tableau & DAX', 'Statistics & Hypothesis Testing', 'A/B Testing & Funnel Metrics', 'Executive Storytelling'],
  tags: ['software', 'data', 'analytics', 'management'],
  version: 2,
  careerInfo: {
    jobRoles: ['Data Analyst', 'Business Intelligence (BI) Analyst', 'Product Analyst', 'Operations / Marketing Analyst'],
    certifications: [
      'Microsoft Certified: Power BI Data Analyst Associate (PL-300)',
      'Google Data Analytics Professional Certificate',
      'HackerRank / Mode SQL & Analytics Assessments'
    ],
    typicalEmployers: [
      'Consumer Tech & E-Commerce (Swiggy, Zomato, Flipkart, Meesho, PhonePe, Paytm)',
      'Analytics & Consulting Firms (Fractal, Tiger Analytics, Mu Sigma, ZS Associates, Deloitte, Accenture)',
      'FinTech, SaaS & Retail Enterprises'
    ],
    entryRoute: 'Master SQL (window functions, cohorts, funnels) and Excel/Power BI (DAX, star schemas); publish 3 business-focused case studies answering real revenue, retention, or operations questions.',
    futureOutlook: 'Every product, growth, and operations team relies on analysts who combine SQL/Python rigor with clear BI storytelling and experimentation.'
  },
  levels: [
    {
      level: 1,
      title: 'Excel, Business Metrics & Data Literacy',
      description: 'Spreadsheets, Power Query, KPI trees, and analytical framing',
      topics: [
        {
          id: 'da-excel-advanced',
          title: 'Advanced Excel, Power Query & Pivot Modeling',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Master XLOOKUP/INDEX-MATCH, SUMIFS, PivotTables, Power Query ETL transformations, and dynamic sensitivity models.',
          whyItMatters: 'Business stakeholders still live in Excel; fast, error-free spreadsheet modeling is tested in nearly every analyst case study.',
          prerequisites: [],
          skills: ['Advanced Excel', 'Power Query', 'PivotTables'],
          concepts: ['XLOOKUP & dynamic arrays', 'Power Query repeatable cleaning', 'PivotTables & calculated fields'],
          resources: [{ title: 'Microsoft Excel Help & Learning', type: 'documentation', url: 'https://support.microsoft.com/en-us/excel' }],
          practiceIdeas: ['Clean a messy 10k-row sales CSV in Power Query and build an executive PivotTable summary']
        },
        {
          id: 'da-business-kpis',
          title: 'Business & Product Metrics (Funnel, Cohort, Retention, LTV)',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 10,
          description: 'Define North Star metrics, AARRR pirate funnels, D1/D7/D30 retention cohorts, churn, CAC, LTV, and guard against vanity metrics.',
          whyItMatters: 'Technical SQL queries are useless if you cannot frame the right business KPIs and root-cause drivers.',
          prerequisites: [],
          skills: ['Product Metrics', 'Cohort Analysis', 'KPI Trees'],
          concepts: ['Funnel conversion & drop-off', 'Cohort retention tables', 'Metric trees & driver decomposition'],
          resources: [{ title: 'Amplitude / Product Analytics Guides', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Build a KPI driver tree explaining a 10% drop in weekly e-commerce checkout revenue']
        }
      ]
    },
    {
      level: 2,
      title: 'SQL Mastery for Analytics',
      description: 'Joins, aggregations, CTEs, window functions, and cohort SQL',
      topics: [
        {
          id: 'da-sql-fundamentals',
          title: 'SQL Fundamentals: Filtering, Joins & Aggregations',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 14,
          description: 'Write accurate SELECT, INNER/LEFT/FULL JOINs, GROUP BY, HAVING, CASE WHEN, and date-truncation queries without accidental fan-out duplicates.',
          whyItMatters: 'Join fan-out bugs silently double-count revenue—catching them is a core analyst skill.',
          prerequisites: [],
          skills: ['SQL', 'Joins', 'Aggregations'],
          concepts: ['INNER vs LEFT JOIN & NULL traps', 'Many-to-many join fan-out prevention', 'CASE WHEN & DATE_TRUNC'],
          resources: [{ title: 'PostgreSQL Tutorial & Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Solve 15 SQL join and aggregation problems verifying row counts before and after each join']
        },
        {
          id: 'da-sql-advanced',
          title: 'Advanced SQL: CTEs, Window Functions & Cohort Queries',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Master CTEs, ROW_NUMBER/RANK/DENSE_RANK, LAG/LEAD, running totals, and SQL retention cohort matrices.',
          whyItMatters: 'Window functions and CTEs are the #1 technical filter in Data Analyst interviews.',
          prerequisites: ['da-sql-fundamentals'],
          skills: ['Window Functions', 'CTEs', 'Cohort SQL'],
          concepts: ['PARTITION BY & ORDER BY frames', 'LAG/LEAD & MoM growth', 'First-purchase cohort retention SQL'],
          resources: [{ title: 'PostgreSQL Window Functions Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/current/tutorial-window.html' }],
          practiceIdeas: ['Write a single SQL query computing monthly signup cohort retention % over 6 months']
        },
        {
          id: 'da-data-modeling-bi',
          title: 'Dimensional Modeling (Star Schema) for BI',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Structure clean Fact and Dimension star schemas instead of giant flat tables so Power BI/Tableau filters and DAX stay fast and accurate.',
          whyItMatters: 'Many-to-many bi-directional relationships in BI tools produce wrong totals unless modeled as a star schema.',
          prerequisites: ['da-sql-advanced'],
          skills: ['Star Schema', 'Fact & Dimension Tables', 'BI Modeling'],
          concepts: ['Fact vs Dimension tables', 'Single-direction 1-to-many relationships', 'Date dimension table'],
          resources: [{ title: 'Microsoft Power BI Modeling Docs', type: 'documentation', url: 'https://learn.microsoft.com/en-us/power-bi/' }],
          practiceIdeas: ['Normalize a flat 30-column retail CSV into a clean 1-fact, 3-dimension star schema']
        }
      ]
    },
    {
      level: 3,
      title: 'Python Data Wrangling & Exploratory Analysis',
      description: 'Pandas cleaning, EDA, and Matplotlib/Seaborn/Plotly charts',
      topics: [
        {
          id: 'da-python-pandas',
          title: 'Python, Pandas Data Cleaning & Transformation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Clean messy strings, dates, duplicates, and missing values in Pandas; master groupby, merge, pivot_table, and method chaining.',
          whyItMatters: 'Python handles multi-million-row datasets and messy API/JSON exports that crash Excel.',
          prerequisites: ['da-sql-fundamentals'],
          skills: ['Python', 'Pandas', 'Data Cleaning'],
          concepts: ['Vectorized string/datetime ops', 'groupby, agg & pivot_table', 'Safe merge validation (validate=many_to_one)'],
          resources: [{ title: 'Pandas User Guide', type: 'documentation', url: 'https://pandas.pydata.org/docs/user_guide/index.html' }],
          practiceIdeas: ['Clean a multi-file e-commerce dataset in Pandas, verifying zero unexpected merge row explosions']
        },
        {
          id: 'da-data-viz-python',
          title: 'Exploratory Data Analysis & Visualization (Matplotlib / Seaborn)',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Conduct structured EDA—checking distributions, outliers, Simpson’s paradox, and plotting clear bar, line, box, and heatmap visuals.',
          whyItMatters: 'EDA exposes data bugs and hidden segment trends before you commit to executive charts.',
          prerequisites: ['da-python-pandas'],
          skills: ['EDA', 'Matplotlib / Seaborn', 'Data Storytelling'],
          concepts: ['Distribution & outlier inspection', 'Simpson’s paradox segment checks', 'Choosing the right chart encoding'],
          resources: [{ title: 'Seaborn Official Tutorial', type: 'documentation', url: 'https://seaborn.pydata.org/tutorial.html' }],
          practiceIdeas: ['Write an EDA notebook uncovering 3 actionable drivers of delivery-time delays']
        }
      ]
    },
    {
      level: 4,
      title: 'BI Dashboards & DAX / Tableau',
      description: 'Power BI DAX, Tableau calculated fields, and executive UX',
      topics: [
        {
          id: 'da-powerbi-tableau',
          title: 'BI Dashboards with Power BI (DAX) & Tableau',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Build interactive Power BI/Tableau dashboards using DAX CALCULATE/time-intelligence measures, drill-throughs, parameters, and clean visual hierarchy.',
          whyItMatters: 'Self-serve BI dashboards turn one-off SQL requests into lasting company assets.',
          prerequisites: ['da-data-modeling-bi', 'da-data-viz-python'],
          skills: ['Power BI', 'DAX', 'Tableau'],
          concepts: ['Row context vs Filter context in DAX', 'CALCULATE & YoY/MoM time intelligence', 'Dashboard visual hierarchy & slicers'],
          resources: [{ title: 'Microsoft Power BI Learn', type: 'documentation', url: 'https://learn.microsoft.com/en-us/power-bi/' }],
          practiceIdeas: ['Build a 2-page Executive Sales & Retention dashboard with YoY DAX measures and drill-through']
        },
        {
          id: 'da-dashboard-ux',
          title: 'Executive Storytelling & Presentation Design',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Structure Pyramid-Principle insights ("So What? -> Evidence -> Recommendation"), remove chartjunk, and tailor decks to leadership.',
          whyItMatters: 'Analysts get promoted for driving clear business decisions, not for cramming 15 charts onto one page.',
          prerequisites: ['da-powerbi-tableau'],
          skills: ['Data Storytelling', 'Executive Comms', 'Pyramid Principle'],
          concepts: ['Action-title headlines on charts', 'Signal-to-noise chart cleanup', 'Quantified business recommendations'],
          resources: [{ title: 'storytelling & BI Best Practices (Microsoft)', type: 'documentation', url: 'https://learn.microsoft.com/en-us/power-bi/' }],
          practiceIdeas: ['Rewrite 5 generic chart titles ("Revenue by Month") into insight headlines ("Q4 Revenue Grew 18% Driven by Repeat Tier-2 Users")']
        }
      ]
    },
    {
      level: 5,
      title: 'Statistics, Experimentation & Forecasting',
      description: 'Hypothesis testing, A/B testing, power analysis, and regression',
      topics: [
        {
          id: 'da-statistics-ab-testing',
          title: 'Applied Statistics, Hypothesis Testing & A/B Experimentation',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 16,
          description: 'Run z/t-tests, chi-square, Mann-Whitney U, sample-size power calculations, p-values/confidence intervals, and avoid peeking & novelty traps.',
          whyItMatters: 'Product teams run dozens of A/B tests weekly; bad sample sizes or peeking ship losing features.',
          prerequisites: ['da-python-pandas', 'da-business-kpis'],
          skills: ['A/B Testing', 'Hypothesis Testing', 'Power Analysis'],
          concepts: ['Type I/II errors & statistical power', 'Sample size & MDE calculation', 'Peeking, SRM & novelty bias'],
          resources: [{ title: 'NIST Engineering Statistics Handbook', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }],
          practiceIdeas: ['Analyze a simulated checkout A/B test in Python checking SRM, statistical significance, and segment lift']
        },
        {
          id: 'da-regression-forecasting',
          title: 'Linear Regression & Business Time-Series Forecasting',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Interpret multiple linear regression coefficients, R^2/RMSE, seasonality decomposition, and Holt-Winters / Prophet-style demand forecasting.',
          whyItMatters: 'Finance and operations teams rely on analysts for weekly/monthly demand and revenue forecasts.',
          prerequisites: ['da-statistics-ab-testing'],
          skills: ['Regression', 'Time-Series Forecasting', 'Seasonality'],
          concepts: ['Correlation vs causation & confounders', 'Trend + seasonality decomposition', 'MAPE & out-of-time validation'],
          resources: [{ title: 'Statsmodels Documentation', type: 'documentation', url: 'https://www.statsmodels.org/' }],
          practiceIdeas: ['Decompose 2 years of weekly retail sales and forecast next 8 weeks with MAPE backtesting']
        }
      ]
    },
    {
      level: 6,
      title: 'Analytics Engineering & Case Interviews',
      description: 'dbt/DuckDB workflows, data quality, and product-analytics case prep',
      topics: [
        {
          id: 'da-duckdb-dbt',
          title: 'Modern Analytics Workflows (DuckDB, Parquet & Git)',
          importance: 'optional',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Query multi-gigabyte Parquet files locally in seconds with DuckDB and version-control analytical SQL models in Git.',
          whyItMatters: 'Bridges Data Analyst skills toward higher-paying Analytics Engineer roles.',
          prerequisites: ['da-sql-advanced'],
          skills: ['DuckDB', 'Parquet', 'Git for SQL'],
          concepts: ['Local OLAP with DuckDB', 'Reusable SQL views & data tests', 'Reproducible notebooks'],
          resources: [{ title: 'DuckDB Documentation', type: 'documentation', url: 'https://duckdb.org/docs/' }],
          practiceIdeas: ['Query a 2M-row Parquet file in DuckDB and export clean summary tables for Power BI']
        },
        {
          id: 'da-data-quality',
          title: 'Data Validation, Anomaly Checks & Root-Cause Analysis',
          importance: 'important',
          difficulty: 'beginner',
          estimatedHours: 8,
          description: 'Build sanity-check checklists (null spikes, duplicate IDs, timezone mismatches) and run structured RCA when a company metric suddenly drops.',
          whyItMatters: 'Root-cause diagnosis ("DAU dropped 15% yesterday—why?") is a staple Product/Data Analyst interview case.',
          prerequisites: ['da-business-kpis', 'da-sql-advanced'],
          skills: ['Root-Cause Analysis', 'Data QA', 'Metric Debugging'],
          concepts: ['Logging bug vs real user behavior', 'Platform/OS/geo/channel slicing', 'Internal vs external seasonality'],
          resources: [{ title: 'PostgreSQL / SQL Docs', type: 'documentation', url: 'https://www.postgresql.org/docs/' }],
          practiceIdeas: ['Write a 1-page RCA decision tree for diagnosing a sudden 15% drop in checkout conversion']
        },
        {
          id: 'da-case-interviews',
          title: 'Guesstimates, SQL Live Coding & Case-Study Presentations',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Practice structured guesstimates, live SQL coding under 20 minutes, and presenting take-home case studies clearly.',
          whyItMatters: 'Structured communication under ambiguity separates top-offer analysts from technical-only candidates.',
          prerequisites: ['da-dashboard-ux', 'da-statistics-ab-testing'],
          skills: ['Case Interviews', 'Guesstimates', 'Live SQL'],
          concepts: ['MECE issue trees', 'Top-down vs bottom-up sizing', 'Clarifying edge cases in live SQL'],
          resources: [{ title: 'MIT Career Advising', type: 'documentation', url: 'https://capd.mit.edu/' }],
          practiceIdeas: ['Complete 3 timed 45-minute mock analyst case studies (SQL + RCA + recommendation)']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Excel & Power Query Executive Sales & Inventory Tracker',
      difficulty: 'easy',
      description: 'Clean raw multi-sheet retail CSVs in Power Query, model a PivotTable KPI dashboard, and build a dynamic inventory reorder sensitivity sheet in Excel.',
      whyBuildIt: 'Proves practical Excel + Power Query fluency still required by 80%+ of analyst roles.',
      estimatedTime: '1 week',
      technologies: ['Excel', 'Power Query', 'PivotTables', 'XLOOKUP'],
      skillsLearned: ['Power Query ETL', 'Pivot Modeling', 'Sensitivity Analysis'],
      features: ['Repeatable Power Query cleaning', 'Regional & category Pivot dashboard', 'Dynamic reorder-point calculator', 'Zero manual copy-paste'],
      developmentSteps: [
        'Import messy order, product, and store CSVs via Power Query',
        'Standardize dates, trim whitespace, and merge lookup tables cleanly',
        'Build PivotTables for monthly revenue, margin %, and top/bottom SKUs',
        'Add slicers and conditional formatting KPIs',
        'Create a What-If reorder buffer table using XLOOKUP and SUMIFS',
        'Document refresh steps and key business findings'
      ],
      relatedTopicIds: ['da-excel-advanced', 'da-business-kpis']
    },
    {
      title: 'E-Commerce SQL Cohort Retention & RFM Segmentation Engine',
      difficulty: 'easy',
      description: 'Write pure PostgreSQL/DuckDB analytical SQL computing customer cohort retention matrices, RFM scores, and MoM revenue drivers without Python.',
      whyBuildIt: 'Demonstrates strong SQL window-function and CTE mastery.',
      estimatedTime: '1-2 weeks',
      technologies: ['PostgreSQL / DuckDB', 'SQL Window Functions', 'CTEs'],
      skillsLearned: ['Cohort SQL', 'RFM Segmentation', 'Window Functions'],
      features: ['Monthly signup cohort retention table', 'NTILE-based RFM customer segments', 'LAG/LEAD MoM revenue growth', 'Zero join fan-out verification'],
      developmentSteps: [
        'Load an open e-commerce orders dataset into PostgreSQL or DuckDB',
        'Write CTEs extracting each customer’s first-purchase cohort month',
        'Compute M0..M6 active retention percentages across cohorts',
        'Calculate Recency, Frequency, Monetary NTILE(5) scores to segment Champions vs At-Risk',
        'Verify total revenue matches raw table (no join duplication)',
        'Summarize 3 retention recommendations in README'
      ],
      relatedTopicIds: ['da-sql-fundamentals', 'da-sql-advanced', 'da-duckdb-dbt']
    },
    {
      title: 'Star-Schema Power BI / Tableau Executive SaaS Dashboard',
      difficulty: 'medium',
      description: 'Model a 1-fact, 4-dimension star schema in Power BI (or Tableau) with DAX time-intelligence measures, drill-through customer views, and insight-driven titles.',
      whyBuildIt: 'A clean, business-oriented BI dashboard is the centerpiece of any Data Analyst portfolio.',
      estimatedTime: '2 weeks',
      technologies: ['Power BI / Tableau', 'DAX', 'Star Schema'],
      skillsLearned: ['Star Schema Modeling', 'DAX Measures', 'Executive UX'],
      features: ['Clean 1-to-many star schema', 'DAX YoY/MoM & rolling 30-day metrics', 'Drill-through customer/region detail', 'Action-headline storytelling'],
      developmentSteps: [
        'Transform raw transactional tables into Fact_Orders and Dim_Date/Customer/Product/Region',
        'Establish single-direction 1-to-many relationships',
        'Author DAX measures using CALCULATE, SAMEPERIODLASTYEAR, and DIVIDE',
        'Design a 2-page dashboard with clear visual hierarchy and <6 visuals per page',
        'Replace generic titles with Pyramid-Principle insight headlines',
        'Publish screenshots/PBIX and executive 1-page summary'
      ],
      relatedTopicIds: ['da-data-modeling-bi', 'da-powerbi-tableau', 'da-dashboard-ux']
    },
    {
      title: 'Product A/B Experimentation & Funnel Drop-Off Case Study',
      difficulty: 'medium',
      description: 'Analyze a 100k-user checkout A/B test in Python—verifying Sample Ratio Mismatch (SRM), statistical power, z/chi-square tests, and Simpson’s paradox segment checks.',
      whyBuildIt: 'Directly prepares you for Product & Growth Data Analyst roles at Swiggy, Flipkart, and Razorpay.',
      estimatedTime: '2 weeks',
      technologies: ['Python', 'Pandas', 'SciPy', 'Seaborn'],
      skillsLearned: ['A/B Testing', 'SRM Checks', 'Funnel Analysis'],
      features: ['Chi-square SRM sanity check', 'Two-proportion z-test & 95% CI', 'Mobile vs Desktop segment breakdown', 'Ship / Do-Not-Ship recommendation memo'],
      developmentSteps: [
        'Load user-level experiment assignment and funnel conversion events',
        'Run a chi-square Sample Ratio Mismatch (SRM) test verifying 50/50 split integrity',
        'Compute conversion rates, relative lift, p-value, and 95% confidence interval',
        'Slice results by platform (iOS/Android/Web) and new vs returning users',
        'Check guardrail metrics (page latency, refund rate)',
        'Write a crisp 1-page Ship/Iterate decision memo'
      ],
      relatedTopicIds: ['da-python-pandas', 'da-data-viz-python', 'da-statistics-ab-testing']
    },
    {
      title: 'End-to-End Logistics SLA & Demand Forecasting Analytics Suite',
      difficulty: 'hard',
      description: 'Combine SQL/DuckDB ETL, Python EDA, time-series demand forecasting with backtesting, and a root-cause SLA delay diagnostic dashboard for a delivery network.',
      whyBuildIt: 'Demonstrates full-stack analytical ownership from raw data QA to forecasting and executive recommendations.',
      estimatedTime: '3 weeks',
      technologies: ['SQL / DuckDB', 'Python', 'Statsmodels', 'Power BI / Plotly'],
      skillsLearned: ['End-to-End Analytics', 'Time-Series Backtesting', 'Root-Cause Diagnosis'],
      features: ['Automated data-QA sanity checks', 'Hub/route SLA breach Pareto analysis', '8-week seasonal demand forecast (MAPE)', 'Quantified cost/SLA impact deck'],
      developmentSteps: [
        'Ingest multi-table delivery, hub, and order logs into DuckDB and run null/duplicate QA assertions',
        'Slice SLA breaches by city, hub, carrier, and weather/peak-day flags',
        'Build an 8-week seasonal demand forecast with rolling-origin cross-validation (MAPE)',
        'Visualize bottleneck hubs and forecast vs capacity gaps',
        'Quantify expected SLA improvement from top 2 operational interventions',
        'Present findings in a structured Pyramid-Principle case deck'
      ],
      relatedTopicIds: ['da-sql-advanced', 'da-regression-forecasting', 'da-data-quality', 'da-case-interviews']
    }
  ],
  interviewPreparation: [
    'What is the difference between WHERE and HAVING, and why can’t you use a window function inside WHERE?',
    'Explain how a LEFT JOIN can accidentally inflate your SUM(revenue) — how do you detect and prevent it?',
    'In Power BI, explain Star Schema vs a single flat table, and Row Context vs Filter Context in DAX.',
    'Our app’s DAU dropped 15% yesterday — walk through your structured Root-Cause Analysis (RCA).',
    'Explain p-value, statistical power, and Sample Ratio Mismatch (SRM) in A/B testing.',
    'Why is peeking at A/B test results every day and stopping as soon as p < 0.05 statistically invalid?',
    'Give an example of Simpson’s Paradox in business metrics and how segmenting prevents wrong decisions.'
  ],
  recommendedResources: [
    { title: 'PostgreSQL Official Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
    { title: 'Pandas Official User Guide', type: 'documentation', url: 'https://pandas.pydata.org/docs/user_guide/index.html' },
    { title: 'Microsoft Power BI Documentation', type: 'documentation', url: 'https://learn.microsoft.com/en-us/power-bi/' },
    { title: 'NIST Engineering Statistics Handbook', type: 'documentation', url: 'https://www.itl.nist.gov/div898/handbook/' }
  ]
};
