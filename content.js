
const PROFILE = {Hello, I'm
    name: "Sejal Patil",
    role: "Data Engineer",
    status: "AZURE • DATABRICKS • MICROSOFT FABRIC",

    intro: "I build data pipelines and lakehouse solutions using Azure, Databricks, Microsoft Fabric, PySpark and SQL. My work includes ingesting data from APIs, SQL Server and ERP systems, handling incremental loads with Delta Lake, and modeling fact and dimension tables for reporting. I also build data quality and reconciliation checks, automate deployments with CI/CD, and secure access to the data.",

    about: `I build data platforms that turn messy, high-volume data into information people can trust. Over the past 4+ years, I've worked with insurance, automotive and manufacturing data, building Lakehouse solutions with Azure, Databricks and Microsoft Fabric.

My work covers the whole journey: ingesting data from APIs, databases and real-time streams, transforming it with PySpark and Delta Lake, and modeling it for reporting in Power BI. I care about data quality, governance and pipelines that are easy to maintain, with incremental loads, automated checks and CI/CD built in.`,

    photo: "./image.jpeg",
    email: "patilsejal1706@gmail.com",
    linkedin: "https://www.linkedin.com/in/sejal-patill/",
    github: "https://github.com/Sejalmp1"
};

const STATS = [
    ["4+", "Years of experience"],
    ["3", "Featured projects"],
    ["4", "Certifications"]
];

const PROJECTS = [
    {
        id: "manufacturing",
        title: "Metadata-Driven Manufacturing Lakehouse",
        category: "Batch Data Engineering",
        summary: "A reusable Azure lakehouse pipeline for manufacturing data across MES, ERP, QMS and DMS.",
        tools: ["Azure Data Factory", "Azure Databricks", "PySpark", "Delta Lake", "ADLS"],
        github: "https://github.com/Sejalmp1/Metadata-Driven-Manufacturing-Lakehouse",
        problem: "Manual onboarding of source tables creates repetitive pipeline development and maintenance.",
        process: [
            "Configure source metadata and watermarks.",
            "Ingest data through Azure Data Factory into Bronze.",
            "Transform and validate records using PySpark in Silver.",
            "Build business-ready Gold tables."
        ],
        skills: ["Metadata-driven ETL", "Incremental ingestion", "Medallion architecture"],
        gallery: ["./manufacturing.png"]
    },
 
   {
    id: "musicstream",
    title: "MusicStream Batch ETL Lakehouse",
    category: "Batch Data Engineering",
    summary: "A batch data engineering project for processing music data and preparing it for downstream analytics.",
    tools: ["Databricks", "PySpark", "Delta Lake"],
    github: "https://github.com/Sejalmp1/MusicStream-Incremental-Streaming-ETL-Lakehouse",
    process: [
        "Ingest music data from source datasets.",
        "Process and transform music records using batch ETL.",
        "Organize transformed data for downstream analytics."
    ],
    skills: [
        "Batch ETL",
        "Data transformation",
        "Lakehouse architecture"
    ],
    gallery: ["./musicstream-batch-etl.png"]
   },

    {
        id: "azure-medallion",
        title: "Azure Data Pipeline with Medallion Architecture",
        category: "Azure Data Engineering",
        summary: "An Azure data pipeline implementing Bronze, Silver and Gold layers.",
        tools: ["Azure Data Factory", "Azure Databricks", "PySpark", "Delta Lake"],
        github: "https://github.com/Sejalmp1/Azure-Data-Pipeline-with-Medallion-Architecture",
        process: [
            "Ingest raw source data.",
            "Clean and transform data in the Silver layer.",
            "Prepare curated Gold datasets for reporting."
        ],
        skills: ["Azure", "ETL", "Medallion architecture"],
        gallery: ["./azure-medallion-pipeline.png"]
    }
];

const SKILLS = [
    {
        title: "Cloud & Data Platforms",
        items: ["Microsoft Azure", "Azure Data Factory", "ADLS Gen2", "Azure Synapse", "Microsoft Fabric"]
    },
    {
        title: "Databricks & Engineering",
        items: ["PySpark", "Spark SQL", "Delta Lake", "Unity Catalog", "Databricks Workflows"]
    },
    {
        title: "Data Integration",
        items: ["ETL", "Incremental loading", "Metadata-driven pipelines", "Data quality"]
    },
    {
        title: "Analytics",
        items: ["SQL", "Power BI", "DAX", "Data modeling"]
    },
    {
        title: "DevOps",
        items: ["Git", "GitHub Actions", "CI/CD"]
    }
];

const CERTIFICATIONS = [
    {
        name: "Generative AI Fundamentals",
        issuer: "Databricks",
        code: "",
        link: "https://credentials.databricks.com/5831f7a2-9590-45a7-8451-85773efaa493#acc.RKjiPsUL"
    },
    {
        name: "Databricks Data Engineer Associate",
        issuer: "Databricks",
        code: "",
        link: "https://credentials.databricks.com/f6b52861-1964-44f9-8986-f00d9307eb0e"
    },
    {
        name: "Fabric Data Engineer Associate",
        issuer: "Microsoft",
        code: "DP-700",
        link: "https://learn.microsoft.com/en-us/users/patilsejalbencognizant-1151/credentials/e8c3d36b71056e29"
    },
    {
        name: "Azure Data Fundamentals",
        issuer: "Microsoft",
        code: "DP-900",
        link: "https://learn.microsoft.com/en-us/users/patilsejalbencognizant-1151/credentials/b9560295830feab6"
    }
];

const EXPERIENCE = [
    {
        date: "2022 – 2025",
        title: "Data Engineer",
        org: "Cognizant",
        description: "Developed and supported Azure and Databricks data pipelines for manufacturing and banking use cases."
    },
    {
        date: "Education",
        title: "Master’s in Data Science & Analytics",
        org: "MIT World Peace University",
        description: "Advanced study in data science and analytics."
    },
    {
        date: "Education",
        title: "Bachelor’s in Computer Engineering",
        org: "Savitribai Phule Pune University",
        description: "Computer engineering education."
    }
];
