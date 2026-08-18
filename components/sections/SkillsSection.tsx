'use client'

const ACCENT = '#C2612E'

const DOMAINS = [
  {
    title: 'Programming Languages',
    chips: ['C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    title: 'Machine Learning & Data Science',
    chips: [
      'PyTorch', 'TensorFlow', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib',
      'Deep Learning', 'Computer Vision', 'NLP', 'Transformers', 'VAEs', 'Time Series Forecasting',
    ],
  },
  {
    title: 'Web Development',
    chips: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'Three.js', 'GSAP', 'Tailwind CSS', 'HTML', 'CSS', 'REST APIs'],
  },
  {
    title: 'Tools & Platforms',
    chips: ['Git', 'GitHub', 'VS Code', 'Postman', 'Jupyter Notebook', 'Linux', 'LaTeX', 'Firebase'],
  },
]

export default function SkillsSection() {
  return (
    <div className="section-content">
      <div className="section-eyebrow" style={{ color: ACCENT }}>TECHNICAL STACK</div>
      <h2 className="section-title">Technical Stack</h2>
      <p className="section-subtitle">
        The tools, frameworks, and technologies I use to turn ideas into
        scalable products and interactive experiences.
      </p>

      <div className="skill-domains">
        {DOMAINS.map(({ title, chips }) => (
          <div key={title} className="skill-domain">
            <div className="skill-domain-title">{title}</div>
            <div className="skill-chips">
              {chips.map(chip => (
                <span key={chip} className="chip">{chip}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
