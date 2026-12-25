export const skills = {
  title: "The stack, layer by layer",
  subtitle:
    "Tools I use to move data from raw landing zones to governed, query-ready tables, grouped the way a pipeline actually flows.",
  layers: [
    {
      id: "ingest",
      stage: "01",
      title: "Ingest",
      summary: "Land batch files and streaming events reliably, the moment they arrive.",
      tools: [
        { name: "Amazon Kinesis", icon: "logos:aws-kinesis" },
        { name: "AWS Lambda", icon: "logos:aws-lambda" },
        { name: "Amazon S3", icon: "logos:aws-s3" },
        { name: "XML / JSON / CSV", icon: "mdi:code-json" },
      ],
    },
    {
      id: "process",
      stage: "02",
      title: "Transform",
      summary: "Clean, validate and reshape large semi-structured datasets with distributed compute.",
      tools: [
        { name: "Apache Spark", icon: "devicon:apachespark" },
        { name: "PySpark", icon: "logos:python" },
        { name: "AWS Glue", icon: "logos:aws-glue" },
        { name: "Python", icon: "logos:python" },
      ],
    },
    {
      id: "store",
      stage: "03",
      title: "Store & Catalog",
      summary: "Partitioned, columnar data lakes with automated schema discovery.",
      tools: [
        { name: "Parquet", icon: "simple-icons:apacheparquet" },
        { name: "Glue Data Catalog", icon: "logos:aws-glue" },
        { name: "Glue Crawlers", icon: "logos:aws-glue" },
        { name: "MySQL", icon: "logos:mysql" },
      ],
    },
    {
      id: "serve",
      stage: "04",
      title: "Serve & Query",
      summary: "Warehouse models and ad hoc SQL for analytics, BI and validation.",
      tools: [
        { name: "Amazon Redshift", icon: "logos:aws-redshift" },
        { name: "Amazon Athena", icon: "logos:aws-athena" },
        { name: "SQL", icon: "mdi:database-search" },
      ],
    },
    {
      id: "operate",
      stage: "05",
      title: "Observe & Ship",
      summary: "Monitoring, alerting, infrastructure as code and CI/CD for production pipelines.",
      tools: [
        { name: "CloudWatch", icon: "logos:aws-cloudwatch" },
        { name: "Amazon SNS", icon: "logos:aws-sns" },
        { name: "Terraform", icon: "logos:terraform-icon" },
        { name: "GitLab CI/CD", icon: "logos:gitlab-icon" },
        { name: "Git", icon: "logos:git-icon" },
        { name: "Linux", icon: "logos:linux-tux" },
      ],
    },
  ],
  marquee: [
    "Python",
    "PySpark",
    "SQL",
    "Apache Spark",
    "AWS Glue",
    "Amazon S3",
    "Amazon Redshift",
    "Amazon Athena",
    "AWS Lambda",
    "Amazon Kinesis",
    "CloudWatch",
    "Parquet",
    "Data Lakes",
    "ETL / ELT",
    "Data Modelling",
    "Data Quality",
    "Terraform",
  ],
};

export function getTechnologyCount() {
  const names = new Set();
  skills.layers.forEach((layer) => layer.tools.forEach((tool) => names.add(tool.name)));
  return names.size;
}
