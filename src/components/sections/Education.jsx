import { GraduationCap } from 'lucide-react'
import TimelineSection from './TimelineSection'

const education = [
  {
    icon: GraduationCap,
    title: 'BSc (Hons) in IT — Specialization in Data Science',
    org: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: '2022 — 2026 · Class of 2026',
    location: 'Malabe, Sri Lanka',
    color: '#00d4ff',
    description: 'Graduated on September 17, 2026 (Class of 2026) with a Bachelor of Science (Honours) in Information Technology specializing in Data Science. Focused on Machine Learning, Massive Data Processing, and Data Mining.',
    tags: ['Data Science', 'Machine Learning', 'Big Data', 'Statistics'],
  },
  {
    icon: GraduationCap,
    title: 'Higher Diploma in Information Technology',
    org: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: '2022 — Jul 2024',
    location: 'Malabe, Sri Lanka',
    color: '#00ff88',
    description: 'Completed the Higher Diploma in Information Technology in July 2024, establishing a strong foundation in software engineering, database management systems, data structures, and applied analytics.',
    tags: ['Information Technology', 'Software Engineering', 'Databases', 'Analytics'],
  },
  {
    icon: GraduationCap,
    title: 'G.C.E. Advanced Level — Physical Science',
    org: "St. Sylvester's College, Kandy",
    period: '2019 — 2021',
    location: 'Kandy, Sri Lanka',
    color: '#7b2ff7',
    description: 'Completed the G.C.E. Advanced Level examination in the Physical Science stream, building a strong foundation in analytical thinking and problem solving.',
    subjects: [
      { subject: 'Combined Mathematics', grade: 'S' },
      { subject: 'Chemistry',            grade: 'C' },
      { subject: 'Physics',              grade: 'S' },
    ],
    tags: ['Mathematics', 'Physics', 'Chemistry'],
  },
]

export default function Education() {
  return (
    <TimelineSection
      id="education"
      className="education grid-bg"
      label="Academic Background"
      title="Education &"
      highlight="Qualifications"
      subtitle="Academic milestones and qualifications that shaped my journey in Data Science and IT."
      items={education}
    />
  )
}
