module.exports = {
  slug: 'data-engineer',
  title: 'Data Engineer',
  category: 'Data & AI',
  branches: ['CSE', 'IT', 'ECE'],
  description: 'Build reliable, scalable batch and streaming data pipelines, analytical data warehouses, lakehouse architectures, and data quality frameworks.',
  requiredSkills: [
    'SQL (Window Functions & Tuning)',
    'Python',
    'Data Modeling (Star/Snowflake)',
    'Apache Spark / PySpark',
    'dbt (Data Build Tool)',
    'Apache Airflow',
    'Apache Kafka',
    'Cloud Data Warehouses'
  ],
  tags: ['software', 'data', 'architecture', 'pipelines'],
  version: 2,
  careerInfo: {
    jobRoles: [
      'Data Engineer',
      'Analytics Engineer',
      'Big Data / Spark Engineer',
      'Data Platform Engineer'
    ],
    certifications: [
      'Databricks Certified Data Engineer Associate',
      'AWS Certified Data Engineer - Associate',
      'Google Cloud Professional Data Engineer'
    ],
    typicalEmployers: [
      'High-Scale Consumer Tech (Swiggy, Zomato, PhonePe, Flipkart)',
      'Data & Cloud Consultancies (Tiger Analytics, Fractal, Mu Sigma, Accenture)',
      'Global SaaS & FinTech Platforms (Atlassian, Stripe, Uber)'
    ],
    entryRoute: 'Strong SQL + Python fluency, solid dimensional modeling knowledge, and 2–3 reproducible pipeline projects using Airflow/dbt/Spark with Docker.',
    futureOutlook: 'Every AI/analytics initiative depends on clean, governed data pipelines; lakehouse formats (Iceberg/Delta) and dbt-driven analytics engineering continue to grow rapidly.'
  },
  levels: [
    {
      level: 1,
      title: 'SQL Mastery & Python Data Foundations',
      description: 'Advanced analytical SQL, query plans, and Python ETL scripting.',
      topics: [
        {
          id: 'de-sql-advanced',
          title: 'Advanced SQL, Window Functions & Query Tuning',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 16,
          description: 'Master CTEs, window functions (ROW_NUMBER, LAG, LEAD, running totals), indexing, partitioning, and reading EXPLAIN ANALYZE plans.',
          whyItMatters: 'SQL is the universal language of data transformation; slow queries cost companies thousands in warehouse compute.',
          prerequisites: [],
          skills: ['SQL', 'PostgreSQL', 'Query Optimization'],
          concepts: ['Window frames & partitioning', 'CTEs & recursive queries', 'B-tree vs hash indexes & EXPLAIN'],
          resources: [
            { title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' }
          ],
          practiceIdeas: ['Write a sessionization query using LAG() and cumulative SUM() over user clickstream events']
        },
        {
          id: 'de-python-etl',
          title: 'Python for ETL, APIs & File Formats',
          importance: 'essential',
          difficulty: 'beginner',
          estimatedHours: 12,
          description: 'Extract data from REST APIs with retries/pagination, process JSON/CSV/Parquet with DuckDB or Polars, and write idempotent scripts.',
          whyItMatters: 'Ingestion connectors and custom transformations rely on resilient, idempotent Python code.',
          prerequisites: [],
          skills: ['Python', 'Parquet', 'ETL'],
          concepts: ['Row vs columnar storage (CSV vs Parquet)', 'Idempotency & watermarking', 'API pagination & rate-limit backoff'],
          resources: [
            { title: 'Python Official Docs', type: 'documentation', url: 'https://docs.python.org/3/' },
            { title: 'Apache Parquet Docs', type: 'documentation', url: 'https://parquet.apache.org/docs/' }
          ],
          practiceIdeas: ['Ingest paginated GitHub/weather API data and write partitioned Parquet files']
        }
      ]
    },
    {
      level: 2,
      title: 'Data Modeling & Analytical Warehousing',
      description: 'Dimensional modeling, OLTP vs OLAP, and dbt transformations.',
      topics: [
        {
          id: 'de-modeling',
          title: 'Dimensional Modeling (Kimball Star & Snowflake)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Design fact and dimension tables, slowly changing dimensions (SCD Type 1/2), grain definitions, and surrogate keys.',
          whyItMatters: 'Poor data models create duplicated metrics and brittle BI dashboards.',
          prerequisites: ['de-sql-advanced'],
          skills: ['Data Modeling', 'Star Schema', 'SCD Type 2'],
          concepts: ['OLTP vs OLAP workloads', 'Fact grain & conformed dimensions', 'SCD Type 2 effective dating'],
          resources: [
            { title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' }
          ],
          practiceIdeas: ['Design a star schema for an e-commerce order & refund system with SCD Type 2 customer addresses']
        },
        {
          id: 'de-dbt',
          title: 'Analytics Engineering with dbt',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Structure staging/intermediate/mart SQL models, write schema tests (unique, not_null, relationships), and generate lineage docs in dbt.',
          whyItMatters: 'dbt brings software engineering practices—version control, testing, and modularity—to SQL warehouses.',
          prerequisites: ['de-sql-advanced', 'de-modeling'],
          skills: ['dbt', 'SQL Testing', 'Data Lineage'],
          concepts: ['Staging vs mart layers', 'Incremental models & merge strategies', 'Built-in & custom data tests'],
          resources: [
            { title: 'dbt Documentation', type: 'documentation', url: 'https://docs.getdbt.com/' }
          ],
          practiceIdeas: ['Build a dbt project over DuckDB/Postgres with 3 mart models and 10+ automated schema tests']
        },
        {
          id: 'de-warehouses',
          title: 'Cloud Data Warehouses & Columnar Engines',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Understand micro-partitioning, clustering keys, DuckDB/BigQuery/Snowflake execution architectures, and cost control.',
          whyItMatters: 'Choosing partitioning and clustering keys directly controls query latency and cloud bills.',
          prerequisites: ['de-modeling'],
          skills: ['Data Warehousing', 'DuckDB', 'Partitioning'],
          concepts: ['Columnar compression & predicate pushdown', 'Partitioning vs clustering', 'Compute/storage separation'],
          resources: [
            { title: 'DuckDB Documentation', type: 'documentation', url: 'https://duckdb.org/docs/' }
          ],
          practiceIdeas: ['Benchmark query speed on 5M rows in CSV vs partitioned Parquet using DuckDB']
        }
      ]
    },
    {
      level: 3,
      title: 'Distributed Processing & Lakehouse',
      description: 'Apache Spark, PySpark optimization, and open table formats.',
      topics: [
        {
          id: 'de-spark',
          title: 'Distributed Computing with Apache Spark (PySpark)',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 18,
          description: 'Write PySpark DataFrame transformations, understand DAGs, stages, shuffles, broadcast joins, and skew mitigation.',
          whyItMatters: 'Spark remains the standard engine for multi-terabyte batch ETL and feature generation.',
          prerequisites: ['de-python-etl', 'de-sql-advanced'],
          skills: ['PySpark', 'Distributed Systems', 'Spark Tuning'],
          concepts: ['Lazy evaluation & Catalyst optimizer', 'Wide vs narrow transformations', 'Broadcast joins & salting skew'],
          resources: [
            { title: 'Apache Spark Documentation', type: 'documentation', url: 'https://spark.apache.org/docs/latest/' }
          ],
          practiceIdeas: ['Run a PySpark job joining a 10M-row fact table with a small lookup table using broadcast join']
        },
        {
          id: 'de-lakehouse',
          title: 'Data Lakehouse & Open Table Formats (Delta / Iceberg)',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 12,
          description: 'Use ACID transactions, schema evolution, time travel, and compaction on object storage with Delta Lake or Apache Iceberg.',
          whyItMatters: 'Open table formats unify data lakes and warehouses without vendor lock-in.',
          prerequisites: ['de-spark'],
          skills: ['Apache Iceberg', 'Delta Lake', 'ACID on S3'],
          concepts: ['Transaction logs & snapshot isolation', 'Time travel & Z-ordering', 'Small-file compaction'],
          resources: [
            { title: 'Apache Iceberg Docs', type: 'documentation', url: 'https://iceberg.apache.org/docs/latest/' }
          ],
          practiceIdeas: ['Simulate an upsert + time-travel rollback on a local Iceberg/Delta table']
        }
      ]
    },
    {
      level: 4,
      title: 'Workflow Orchestration & Streaming',
      description: 'Airflow DAGs, Kafka event streams, and CDC pipelines.',
      topics: [
        {
          id: 'de-airflow',
          title: 'Workflow Orchestration with Apache Airflow',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 14,
          description: 'Author idempotent Airflow DAGs with TaskFlow API, backfills, sensors, retries, and SLA alerts.',
          whyItMatters: 'Production pipelines need dependency scheduling, failure recovery, and backfill support.',
          prerequisites: ['de-python-etl', 'de-dbt'],
          skills: ['Apache Airflow', 'Orchestration', 'Backfilling'],
          concepts: ['DAGs, logical dates & data intervals', 'TaskFlow API & XCom limits', 'Idempotent backfills & retries'],
          resources: [
            { title: 'Apache Airflow Docs', type: 'documentation', url: 'https://airflow.apache.org/docs/' }
          ],
          practiceIdeas: ['Schedule a daily Airflow DAG that extracts API data, loads Parquet, and triggers dbt run/test']
        },
        {
          id: 'de-kafka',
          title: 'Real-Time Streaming with Apache Kafka',
          importance: 'essential',
          difficulty: 'advanced',
          estimatedHours: 16,
          description: 'Design Kafka topics, partitions, consumer groups, delivery semantics (at-least-once/exactly-once), and schema registry.',
          whyItMatters: 'Real-time fraud, logistics tracking, and live dashboards rely on durable event streaming.',
          prerequisites: ['de-python-etl'],
          skills: ['Apache Kafka', 'Event Streaming', 'Schema Registry'],
          concepts: ['Topics, partitions & offsets', 'Consumer group rebalancing', 'Avro/Protobuf schema evolution'],
          resources: [
            { title: 'Apache Kafka Documentation', type: 'documentation', url: 'https://kafka.apache.org/documentation/' }
          ],
          practiceIdeas: ['Spin up Kafka in Docker and stream simulated order events into a consumer aggregating 1-minute counts']
        },
        {
          id: 'de-cdc',
          title: 'Change Data Capture (CDC) & Streaming ETL',
          importance: 'important',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Capture Postgres WAL changes with Debezium into Kafka and apply near-real-time merges into analytical tables.',
          whyItMatters: 'CDC eliminates heavy SELECT * dumps from production OLTP databases.',
          prerequisites: ['de-kafka', 'de-sql-advanced'],
          skills: ['CDC', 'Debezium', 'Streaming Merge'],
          concepts: ['Write-Ahead Log (WAL) tailing', 'Outbox pattern', 'Deduplication on merge'],
          resources: [
            { title: 'Debezium Documentation', type: 'documentation', url: 'https://debezium.io/documentation/' }
          ],
          practiceIdeas: ['Trace a simulated INSERT/UPDATE/DELETE WAL event stream and deduplicate by event timestamp']
        }
      ]
    },
    {
      level: 5,
      title: 'Data Quality, Governance & Cloud Platform',
      description: 'Data contracts, observability, Docker/CI, and security.',
      topics: [
        {
          id: 'de-quality',
          title: 'Data Quality, Contracts & Observability',
          importance: 'essential',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Enforce schema contracts, freshness SLAs, row-count anomaly checks, and dead-letter queues.',
          whyItMatters: 'Silent nulls or broken upstream schemas destroy stakeholder trust in data.',
          prerequisites: ['de-dbt', 'de-airflow'],
          skills: ['Data Quality', 'Data Contracts', 'Observability'],
          concepts: ['Freshness, completeness & uniqueness checks', 'Dead-letter queues (DLQ)', 'Upstream/downstream lineage'],
          resources: [
            { title: 'dbt Testing Docs', type: 'documentation', url: 'https://docs.getdbt.com/docs/build/data-tests' }
          ],
          practiceIdeas: ['Add freshness and volume-anomaly assertions to an Airflow + dbt pipeline with Slack/console alerts']
        },
        {
          id: 'de-cloud-iac',
          title: 'Dockerized Data Stacks & Cloud Storage Security',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 12,
          description: 'Run local data stacks with Docker Compose, manage IAM/S3 bucket policies, PII masking, and CI/CD for SQL/Python pipelines.',
          whyItMatters: 'Modern data engineers own their infrastructure, CI checks, and PII governance.',
          prerequisites: ['de-airflow'],
          skills: ['Docker', 'Cloud IAM', 'PII Governance'],
          concepts: ['Docker Compose multi-service networking', 'Least-privilege IAM & KMS', 'PII tokenization & row-level security'],
          resources: [
            { title: 'Docker Documentation', type: 'documentation', url: 'https://docs.docker.com/' }
          ],
          practiceIdeas: ['Create a GitHub Actions CI workflow that lints SQL (SQLFluff) and runs dbt tests on DuckDB']
        },
        {
          id: 'de-arch-tradeoffs',
          title: 'Data Platform Architecture & Cost Optimization',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Compare Lambda vs Kappa vs Medallion (Bronze/Silver/Gold) architectures and optimize storage/compute costs.',
          whyItMatters: 'Senior interviews focus on choosing the simplest architecture that meets latency and budget SLAs.',
          prerequisites: ['de-spark', 'de-kafka', 'de-warehouses'],
          skills: ['Data Architecture', 'Medallion Pattern', 'Cost Optimization'],
          concepts: ['Bronze/Silver/Gold layers', 'Batch vs micro-batch vs streaming SLAs', 'Small-file & egress cost control'],
          resources: [
            { title: 'Apache Spark Architecture', type: 'documentation', url: 'https://spark.apache.org/docs/latest/cluster-overview.html' }
          ],
          practiceIdeas: ['Draft an architecture diagram comparing batch hourly dbt vs Kafka streaming for an e-commerce KPI dashboard']
        }
      ]
    },
    {
      level: 6,
      title: 'BI Serving, Semantic Layers & Data Mesh',
      description: 'Exposing governed metrics to BI tools, vector/AI pipelines, and team-owned data products.',
      topics: [
        {
          id: 'de-semantic-bi',
          title: 'Semantic Layers & BI Metric Governance',
          importance: 'important',
          difficulty: 'intermediate',
          estimatedHours: 10,
          description: 'Define consistent business KPIs (ARR, churn, active users) in a semantic layer so dashboards never show conflicting numbers.',
          whyItMatters: 'Different SQL definitions across teams erode executive trust faster than pipeline outages.',
          prerequisites: ['de-dbt', 'de-warehouses'],
          skills: ['Semantic Layer', 'Metric Governance', 'BI Optimization'],
          concepts: ['Single metric definitions', 'Pre-aggregation & caching', 'Self-serve BI guardrails'],
          resources: [
            { title: 'dbt Semantic Layer Docs', type: 'documentation', url: 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-semantic-layer' }
          ],
          practiceIdeas: ['Define 5 core e-commerce metrics in dbt MetricFlow/YAML and verify consistent SQL generation']
        },
        {
          id: 'de-ai-pipelines',
          title: 'Unstructured & Feature Pipelines for AI/ML',
          importance: 'optional',
          difficulty: 'advanced',
          estimatedHours: 10,
          description: 'Build incremental document/embedding ingestion pipelines and offline/online ML feature tables.',
          whyItMatters: 'Modern data engineers increasingly feed RAG vector stores and ML training datasets.',
          prerequisites: ['de-python-etl', 'de-lakehouse'],
          skills: ['Feature Pipelines', 'Document Ingestion', 'Incremental Sync'],
          concepts: ['Document hash deduplication', 'Point-in-time feature joins', 'Vector store refresh SLAs'],
          resources: [
            { title: 'Apache Iceberg Docs', type: 'documentation', url: 'https://iceberg.apache.org/docs/latest/' }
          ],
          practiceIdeas: ['Build an incremental document-hasher that only re-embeds modified markdown files']
        }
      ]
    }
  ],
  projects: [
    {
      title: 'Idempotent API-to-Parquet Ingestion & DuckDB Analytics Pipeline',
      difficulty: 'easy',
      description: 'Build a Python ingestion pipeline that fetches paginated public transit or weather API data, writes date-partitioned Parquet files, and runs DuckDB analytical SQL queries.',
      whyBuildIt: 'Establishes core batch ETL hygiene: retries, watermarking, columnar Parquet storage, and fast local OLAP.',
      estimatedTime: '1 week',
      technologies: ['Python', 'DuckDB', 'Parquet', 'Pytest'],
      skillsLearned: ['Idempotent Ingestion', 'Columnar Storage', 'Analytical SQL'],
      features: ['Exponential backoff API client', 'Date-partitioned Parquet writer', 'DuckDB SQL summary views', 'Unit tests for deduplication'],
      developmentSteps: [
        'Choose an open REST API and inspect pagination and rate-limit headers',
        'Implement a Python extractor with retry/backoff and watermark state file',
        'Normalize nested JSON into typed tabular records and write partitioned Parquet',
        'Query Parquet partitions directly with DuckDB window functions',
        'Verify re-running the same date window produces zero duplicate rows',
        'Add pytest tests covering malformed payloads and duplicate suppression'
      ],
      relatedTopicIds: ['de-sql-advanced', 'de-python-etl', 'de-warehouses']
    },
    {
      title: 'E-Commerce Dimensional Warehouse with dbt & Automated Tests',
      difficulty: 'easy',
      description: 'Model raw e-commerce orders, payments, and customer snapshots into a Kimball star schema using dbt, including SCD Type 2 history and automated data quality tests.',
      whyBuildIt: 'Proves analytics engineering mastery—the #1 skill tested in junior/mid Data Engineer interviews.',
      estimatedTime: '1-2 weeks',
      technologies: ['dbt', 'PostgreSQL / DuckDB', 'SQL', 'SQLFluff'],
      skillsLearned: ['Kimball Star Schema', 'dbt Modeling', 'Data Testing'],
      features: ['Staging, intermediate, and mart layers', 'SCD Type 2 customer snapshot', '15+ schema & singular SQL tests', 'Generated dbt lineage docs'],
      developmentSteps: [
        'Load raw CSV/JSON orders, order_items, and customers tables into Postgres or DuckDB',
        'Create dbt staging models for type casting, renaming, and deduplication',
        'Configure a dbt snapshot for SCD Type 2 tracking of customer tier/city changes',
        'Build fact_orders and dim_customers/dim_products mart models',
        'Add unique, not_null, accepted_values, and referential integrity tests',
        'Generate and inspect the dbt lineage graph and pass SQLFluff linting'
      ],
      relatedTopicIds: ['de-modeling', 'de-dbt', 'de-quality']
    },
    {
      title: 'Orchestrated Lakehouse Pipeline with Airflow, PySpark & Iceberg',
      difficulty: 'medium',
      description: 'Run a Dockerized Apache Airflow + PySpark pipeline that processes multi-million-row NYC Taxi or clickstream data into Bronze/Silver/Gold Apache Iceberg tables.',
      whyBuildIt: 'Demonstrates distributed Spark transformations, Medallion architecture, and Airflow orchestration together.',
      estimatedTime: '2-3 weeks',
      technologies: ['Apache Airflow', 'PySpark', 'Apache Iceberg', 'Docker Compose'],
      skillsLearned: ['PySpark ETL', 'Airflow DAGs', 'Medallion Architecture'],
      features: ['Docker Compose Airflow + Spark environment', 'Bronze/Silver/Gold Iceberg tables', 'Broadcast join optimization', 'Idempotent date-partition backfill'],
      developmentSteps: [
        'Set up Docker Compose with Airflow, Spark, and local MinIO/filesystem storage',
        'Write a PySpark Bronze job ingesting raw CSV/Parquet into Iceberg',
        'Implement Silver cleaning, schema enforcement, and broadcast join enrichment',
        'Aggregate Gold daily KPI tables with Iceberg partition evolution',
        'Orchestrate Bronze -> Silver -> Gold via an Airflow TaskFlow DAG with retries',
        'Test backfilling 3 historical dates and verify partition idempotency'
      ],
      relatedTopicIds: ['de-spark', 'de-lakehouse', 'de-airflow']
    },
    {
      title: 'Real-Time Clickstream & Anomaly Pipeline with Kafka & Postgres',
      difficulty: 'medium',
      description: 'Stream simulated user clickstream events through Apache Kafka with windowed session aggregations and a dead-letter queue for malformed events.',
      whyBuildIt: 'Covers event-driven streaming concepts, consumer groups, and error isolation.',
      estimatedTime: '2-3 weeks',
      technologies: ['Apache Kafka', 'Python', 'PostgreSQL', 'Docker Compose'],
      skillsLearned: ['Kafka Producers/Consumers', 'Windowed Aggregations', 'Dead-Letter Queues'],
      features: ['Multi-partition Kafka event producer', 'Consumer group with manual offset commits', 'Dead-letter topic for schema violations', '1-minute tumbling window metrics in Postgres'],
      developmentSteps: [
        'Launch Kafka and Postgres using Docker Compose',
        'Build a Python event generator producing valid and intentionally malformed click events',
        'Validate incoming messages against a strict schema and route invalid ones to a DLQ topic',
        'Implement a consumer aggregating per-minute page views and error rates',
        'Upsert aggregated windows idempotently into Postgres with manual offset commits',
        'Simulate consumer crash/restart and verify zero data loss'
      ],
      relatedTopicIds: ['de-kafka', 'de-quality', 'de-cloud-iac']
    },
    {
      title: 'End-to-End CDC Analytics Platform (Postgres WAL -> Debezium -> Kafka -> dbt)',
      difficulty: 'hard',
      description: 'Capture live OLTP Postgres mutations via Debezium CDC into Kafka, land raw events into an analytical warehouse, and run incremental dbt models with freshness SLAs.',
      whyBuildIt: 'A flagship data engineering portfolio project mirroring how modern tech companies sync transactional DBs to analytics.',
      estimatedTime: '4-5 weeks',
      technologies: ['PostgreSQL', 'Debezium', 'Apache Kafka', 'dbt', 'Airflow', 'Docker'],
      skillsLearned: ['Change Data Capture', 'Incremental Warehousing', 'End-to-End Observability'],
      features: ['WAL-based Debezium connector', 'Idempotent merge/deduplication layer', 'Incremental dbt mart models', 'Freshness & row-count monitoring'],
      developmentSteps: [
        'Configure Postgres with logical replication enabled for Debezium',
        'Deploy Kafka Connect + Debezium Postgres connector via Docker Compose',
        'Consume CDC change events (inserts, updates, tombstones) into a raw landing table',
        'Write incremental dbt models deduplicating by LSN/timestamp to reconstruct current state',
        'Schedule incremental runs and freshness checks in Airflow',
        'Document architecture, failure recovery, and latency benchmarks in README'
      ],
      relatedTopicIds: ['de-cdc', 'de-kafka', 'de-dbt', 'de-airflow', 'de-arch-tradeoffs']
    }
  ],
  interviewPreparation: [
    'Write a SQL query using window functions to find the top 3 products per category by revenue without subqueries.',
    'Explain the difference between fact and dimension tables, and when to use SCD Type 2.',
    'What causes a Spark shuffle, and how do you fix data skew on a large join?',
    'How do you make an Airflow DAG idempotent when backfilling historical dates?',
    'Compare CSV, Parquet, and Apache Iceberg — what problem does each solve?',
    'Explain Kafka consumer groups, partitions, and at-least-once vs exactly-once delivery.',
    'How do you design a data quality framework to catch silent upstream schema breaks?'
  ],
  recommendedResources: [
    { title: 'PostgreSQL Official Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
    { title: 'Apache Spark Documentation', type: 'documentation', url: 'https://spark.apache.org/docs/latest/' },
    { title: 'dbt Documentation', type: 'documentation', url: 'https://docs.getdbt.com/' },
    { title: 'Apache Airflow Documentation', type: 'documentation', url: 'https://airflow.apache.org/docs/' }
  ]
};
