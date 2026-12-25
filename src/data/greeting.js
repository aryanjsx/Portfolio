export const greeting = {
  full_name: "Aryan Kumar",
  roles: ["Data Engineer", "AWS Data Engineer", "PySpark Developer", "Data Lake Architect"],
  headline: "I turn raw, messy data into reliable, query-ready platforms.",
  subTitle:
    "I am a Data Engineer who builds and operates cloud-native ETL/ELT pipelines on AWS. I work primarily with Python, PySpark, and SQL to turn raw XML, JSON, and CSV data into clean, query-ready Parquet datasets.",
  location: "Hyderabad, India",
  resumeLink: "/Aryan_Kumar_Resume.pdf",
  mail: "me@aryankr.in",
};

export const aboutSEO = {
  paragraph:
    "I am always eager to build reliable, cost-efficient data platforms. My interests include AWS, PySpark, data modelling, schema management, data quality, streaming ingestion, and pipeline observability.",
};

export const workflow = {
  title: "How I engineer data",
  subtitle:
    "Every dataset I ship goes through the same disciplined path, from the first raw byte to the dashboard that depends on it.",
  steps: [
    {
      id: "ingest",
      title: "Ingest",
      detail: "Event-driven landing of batch files and streams into a raw S3 zone.",
      icon: "mdi:tray-arrow-down",
    },
    {
      id: "transform",
      title: "Transform",
      detail: "PySpark on AWS Glue to parse, clean, dedupe and conform semi-structured data.",
      icon: "mdi:cog-transfer-outline",
    },
    {
      id: "validate",
      title: "Validate",
      detail: "Schema checks, data quality rules and error handling before anything is published.",
      icon: "mdi:shield-check-outline",
    },
    {
      id: "serve",
      title: "Serve",
      detail: "Partitioned Parquet, cataloged for Athena and modelled into Redshift for BI.",
      icon: "mdi:database-arrow-right-outline",
    },
    {
      id: "observe",
      title: "Observe",
      detail: "CloudWatch metrics, logs and SNS alerts so failures are loud and recoverable.",
      icon: "mdi:chart-timeline-variant-shimmer",
    },
  ],
  principles: [
    {
      title: "Reliability first",
      body: "Idempotent jobs, explicit schemas and alerting that tells you what broke and where.",
    },
    {
      title: "Cost-aware by design",
      body: "Columnar formats, smart partitioning and right-sized compute keep scans and bills small.",
    },
    {
      title: "Built to be queried",
      body: "Cataloged, documented datasets that analysts can trust without asking an engineer.",
    },
  ],
};
