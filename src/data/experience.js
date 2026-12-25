export const experience = {
  title: "Experience",
  subtitle: "Where I build data platforms",
  description:
    "I design and operate cloud-native ETL/ELT pipelines on AWS, turning raw XML, JSON and CSV feeds into reliable, query-ready datasets for analytics and BI.",
  sections: [
    {
      title: "Full Time",
      experiences: [
        {
          title: "Data Engineer",
          company: "LTIMindtree",
          company_url: "https://www.ltimindtree.com/",
          logo_path: "lti.jpg",
          startDate: "2024-08-01",
          endDate: null,
          duration: "Aug 2024 - Present",
          location: "Hyderabad, India",
          // Headline numbers shown above the highlights, e.g. { value: "40%", label: "faster Glue jobs" }.
          impact: [],
          highlights: [
            "Designed and built scalable ETL pipelines with PySpark, AWS Glue and Amazon S3 that ingest, clean and transform XML and JSON into optimized, partitioned Parquet datasets.",
            "Developed batch pipelines for large volumes of structured and semi-structured data serving downstream analytics workloads.",
            "Configured AWS Glue Crawlers and the Glue Data Catalog to automate metadata discovery and schema management across the data lake.",
            "Built event-driven, serverless workflows with AWS Lambda that orchestrate processing as new files arrive.",
            "Loaded curated datasets into Amazon Redshift for reporting and used Amazon Athena for validation, ad hoc analysis and troubleshooting.",
            "Added data quality checks, schema validation and error handling to improve pipeline reliability and debuggability.",
            "Tuned Spark transformations and partitioning strategies to improve job performance and reduce processing cost.",
            "Configured CloudWatch monitoring, logging and alerts for production pipelines, and worked with Kinesis for near-real-time ingestion.",
          ],
          tech: [
            "PySpark",
            "AWS Glue",
            "Amazon S3",
            "Lambda",
            "Redshift",
            "Athena",
            "Kinesis",
            "CloudWatch",
          ],
          color: "#22d3ee",
        },
      ],
    },
  ],
};
