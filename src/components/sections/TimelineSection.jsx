import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import './Experience.css'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }

/**
 * Shared timeline section layout used by Experience and Education sections.
 */
export default function TimelineSection({
  id,
  className = '',
  label,
  title,
  highlight,
  subtitle,
  items,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className={`section ${className}`.trim()} id={id} ref={ref}>
      <div className="container">
        <motion.div
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">{label}</p>
          <h2 className="section-title">
            {title} <span className="gradient-text">{highlight}</span>
          </h2>
          <p className="section-subtitle">{subtitle}</p>
        </motion.div>

        <div className="timeline">
          <div className="timeline__line" />
          {items.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={`${item.title}-${item.period}`}
                className={`timeline__item ${i % 2 === 0 ? 'timeline__item--left' : 'timeline__item--right'}`}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={fadeUp}
                transition={{ duration: 0.65, delay: i * 0.18 }}
              >
                <div className="timeline__connector">
                  <div
                    className="timeline__icon"
                    style={{
                      background: `${item.color}20`,
                      border: `2px solid ${item.color}`,
                      boxShadow: `0 0 20px ${item.color}40`,
                    }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                </div>

                <div className="timeline__card glass-card">
                  <div className="timeline__card-header">
                    <div>
                      <h3 className="timeline__title">{item.title}</h3>
                      <p className="timeline__org" style={{ color: item.color }}>{item.org}</p>
                    </div>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__meta-item">
                      <Calendar size={13} />
                      {item.period}
                    </span>
                    <span className="timeline__meta-item">
                      <MapPin size={13} />
                      {item.location}
                    </span>
                  </div>
                  <p className="timeline__desc">{item.description}</p>
                  {item.subjects && (
                    <ul className="timeline__subjects">
                      {item.subjects.map(({ subject, grade }) => (
                        <li key={subject} className="timeline__subject-row">
                          <span className="timeline__subject-name">{subject}</span>
                          <span className="timeline__subject-grade">{grade}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="timeline__tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
