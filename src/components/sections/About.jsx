import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Cpu, Globe, Users } from 'lucide-react'
import coverImg from '../../assets/cover.jpg'
import './About.css'

const stats = [
  { icon: Code2, value: '15+', label: 'Projects Built' },
  { icon: Globe, value: '4+', label: 'Years Coding' },
  { icon: Cpu, value: '10+', label: 'Certificates' },
  { icon: Users, value: '100%', label: 'Dedication' },
]

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } } }

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="section about grid-bg" id="about" ref={ref}>
      {/* Background cover image blended smoothly into the dark theme */}
      <div className="about__bg" aria-hidden="true">
        <img src={coverImg} alt="" className="about__bg-img" />
        <div className="about__bg-overlay" />
      </div>

      <div className="container about__container">
        <div className="about__top-grid">
          <div className="about__text-col">
            {/* Heading */}
            <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} transition={{ duration: 0.6 }}>
              <p className="section-label">About Me</p>
              <h2 className="section-title">Crafting <span className="gradient-text">Digital</span> Experiences</h2>
              <p className="section-subtitle about__subtitle">Passionate about turning data into insights and building intelligent systems.</p>
            </motion.div>

            {/* Bio paragraphs */}
            <motion.div className="about__bio-block" initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} transition={{ delay: 0.15 }}>
              <p className="about__bio">
                I'm <strong style={{ color: 'var(--text-primary)' }}>Harsha Waduthanthri</strong>, a passionate, enthusiastic, and dedicated Data Science graduate from{' '}
                <strong style={{ color: 'var(--accent-cyan)' }}>SLIIT, Malabe</strong> (Class of 2026), with a strong focus on data analysis, machine learning, data engineering, and business intelligence.
              </p>
              <p className="about__bio">
                I have built ML prediction models, end-to-end BI data warehouse solutions, and data-driven applications, gaining hands-on industry experience as an{' '}
                <strong style={{ color: 'var(--accent-cyan)' }}>IT Intern at E. B. Creasy &amp; Co. PLC</strong> working with SAP ERP, SSIS ETL pipelines, SQL Server data warehousing, Salesforce data integration, and Microsoft Power Platform, as well as an{' '}
                <strong style={{ color: 'var(--accent-green)' }}>AI &amp; Backend Development Intern at SparQ Corporate</strong> building Spring Boot microservices, PostgreSQL backends, and AI-powered workflows.
              </p>
            </motion.div>
          </div>

          <div className="about__visual-spacer" aria-hidden="true" />
        </div>

        {/* Stats */}
        <motion.div className="about__stats" initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} transition={{ delay: 0.25 }}>
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="about__stat glass-card">
              <Icon size={22} className="about__stat-icon" />
              <span className="about__stat-value gradient-text">{value}</span>
              <span className="about__stat-label">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Info grid */}
        <motion.div className="about__info-grid" initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp} transition={{ delay: 0.35 }}>
          <div className="about__info-item"><span className="about__info-key">Education</span><span>BSc (Hons) IT — SLIIT</span></div>
          <div className="about__info-item"><span className="about__info-key">Specialization</span><span>Data Science</span></div>
          <div className="about__info-item"><span className="about__info-key">Location</span><span>Sri Lanka 🇱🇰</span></div>
          <div className="about__info-item"><span className="about__info-key">Status</span><span style={{ color: 'var(--accent-green)' }}>Open to Opportunities</span></div>
        </motion.div>

      </div>
    </section>
  )
}
