'use client'

const ACCENT = '#D4A500'

const PROJECTS = [
  {
    name: 'Facial Image Inpainting (VAE)',
    role: 'Deep Learning · Computer Vision',
    description:
      'Built a custom Variational AutoEncoder in PyTorch to perform facial image inpainting on the CelebA dataset. The model learns latent representations of facial features and reconstructs missing image regions while preserving visual realism.',
    tech: ['PyTorch', 'Python', 'Deep Learning', 'Computer Vision'],
  },
  {
    name: 'Multimodal Emotion Recognition',
    role: 'NLP · Audio · Classical ML',
    description:
      'Developed an emotion recognition pipeline on the MELD dataset by combining textual and audio information. Processed BERT-based text embeddings and audio feature encodings, applied deep autoencoders for dimensionality reduction, and trained Random Forest classifiers for emotion prediction.',
    tech: ['Python', 'BERT', 'Scikit-Learn', 'Deep Autoencoders', 'Random Forest'],
  },
  {
    name: 'Energy Demand Forecasting (Transformers)',
    role: 'Time Series · Transformers',
    description:
      'Designed a transformer-based forecasting framework to predict energy demand fluctuations across different regions of Delhi. Trained separate encoder-based transformer models and combined their outputs to improve forecasting accuracy.',
    tech: ['PyTorch', 'Transformers', 'Time Series Forecasting', 'Machine Learning'],
  },
  {
    name: 'FlyNow – Flight Booking Platform',
    role: 'Full-Stack · MERN',
    description:
      'Developed responsive frontend components for a modern flight booking website using the MERN stack. Contributed to booking workflows, user dashboards, flight filtering interfaces, payment integration, and overall UI/UX improvements.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
  },
]

export default function WorkSection() {
  return (
    <div className="section-content">
      <div className="section-eyebrow" style={{ color: ACCENT }}>EXPERIENCE</div>
      <h2 className="section-title">Experience</h2>
      <p className="section-subtitle">
        Building intelligent systems and human-centered products at the
        intersection of machine learning and software engineering — turning
        research ideas into experiences that real people use.
      </p>

      <div className="work-card">
        <div className="work-card-header">
          <div>
            <div className="work-company">Adobe Inc.</div>
            <div className="work-role">Software Engineering Intern</div>
          </div>
          <div className="work-meta">
            <div>Noida, India</div>
            <div>May – July 2026</div>
          </div>
        </div>
        <div className="work-divider" style={{ background: ACCENT }} />
        <p className="work-description">
          Working on ML-powered features inside Adobe&apos;s ecosystem, focusing
          on real-world user impact rather than isolated research benchmarks.
        </p>
        <ul className="focus-list" style={{ marginTop: 12 }}>
          <li>· Collaborate with product managers, designers, and engineers to understand product requirements and workflows.</li>
          <li>· Participate in product discussions, feature planning, and user-centric problem-solving.</li>
          <li>· Translate business requirements and user needs into actionable product and engineering insights.</li>
          <li>· Work within modern product development processes and Agile methodologies at industry scale.</li>
          <li>· Strengthen skills in stakeholder communication, product thinking, and data-driven decision making.</li>
        </ul>
      </div>

      <div className="focus-label" style={{ marginBottom: 16, fontSize: 12 }}>
        Featured Projects
      </div>

      {PROJECTS.map(({ name, role, description, tech }) => (
        <div key={name} className="work-card">
          <div className="work-card-header">
            <div>
              <div className="work-company" style={{ fontSize: 17 }}>{name}</div>
              <div className="work-role">{role}</div>
            </div>
          </div>
          <div className="work-divider" style={{ background: ACCENT }} />
          <p className="work-description">{description}</p>
          <div className="timeline-tags" style={{ marginTop: 14 }}>
            {tech.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </div>
      ))}

      <div className="focus-grid">
        <div className="focus-area">
          <div className="focus-label">Machine Learning</div>
          <ul className="focus-list">
            <li>Variational Autoencoders (VAEs)</li>
            <li>NLP &amp; Transformer Models</li>
            <li>Multimodal Emotion Recognition</li>
            <li>Time Series Forecasting</li>
            <li>PyTorch · TensorFlow · Scikit-learn</li>
            <li>Feature Engineering &amp; Model Optimization</li>
          </ul>
        </div>
        <div className="focus-area">
          <div className="focus-label">Frontend</div>
          <ul className="focus-list">
            <li>React · Next.js · JavaScript</li>
            <li>Node.js · Express · MongoDB (MERN)</li>
            <li>Three.js · GSAP</li>
            <li>Responsive UI/UX Systems</li>
            <li>REST APIs &amp; Payment Integration</li>
            <li>Interactive Web Experiences</li>
          </ul>
        </div>
      </div>

      <div className="currently-section">
        <div className="currently-label">Currently</div>
        <div className="currently-value">Building at Adobe Experience Platform</div>
      </div>
    </div>
  )
}
