import { Briefcase } from 'lucide-react'
import TimelineSection from './TimelineSection'

const experiences = [
  {
    icon: Briefcase,
    title: 'IT Intern',
    org: 'E. B. Creasy & Co. PLC',
    period: 'Jul 2026 — Present',
    location: 'Colombo 10, Sri Lanka',
    color: '#00d4ff',
    description: 'Gained hands-on exposure to SAP ERP core business processes and data structures. Designed and developed SSIS ETL pipelines to extract, transform, and load sales data from Salesforce into a SQL Server data warehouse built using SSMS with staging, data cleansing, and dimensional modeling, automating incremental loads via SQL Server Agent jobs. Developed automated flows and projects using Microsoft Power Platform based on user requirements.',
    tags: ['SAP ERP', 'SQL Server', 'SSIS', 'SSMS', 'Salesforce', 'Power Automate'],
  },
  {
    icon: Briefcase,
    title: 'AI & Backend Development Intern',
    org: 'SparQ Corporate',
    period: 'Sep 2025 — Mar 2026',
    location: 'Remote',
    color: '#00ff88',
    description: 'Developed microservice-based backends using Spring Boot and PostgreSQL. Integrated AI components into backend workflows, built chatbots for booking systems, and implemented AI-driven graph description generation. Optimized SQL-backed REST APIs for high performance.',
    tags: ['Spring Boot', 'PostgreSQL', 'Microservices', 'AI Integration', 'Java'],
  },
]

export default function Experience() {
  return (
    <TimelineSection
      id="experience"
      className="experience"
      label="My Journey"
      title="Work"
      highlight="Experience"
      subtitle="Hands-on industry experience building data engineering, AI, and backend solutions."
      items={experiences}
    />
  )
}
