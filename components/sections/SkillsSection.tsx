const SKILLS = [
  { title: 'Languages', items: 'C++, Python, JavaScript, TypeScript, SQL' },
  { title: 'Web', items: 'React, Next.js, Node.js, Three.js', used: 'This site and the Speffz trainer, among others' },
  { title: 'Machine learning', items: 'PyTorch, Scikit-learn, transformers, autoencoders', used: 'The machine learning projects' },
  { title: 'Search and data', items: 'Elasticsearch, pgvector, embeddings, ingestion pipelines', used: 'My internship at Adobe' },
]

export default function SkillsSection() {
  return (
    <div className="section-content">
      <h2 className="section-title">What I work with</h2>
      <p className="section-subtitle">The tools I&apos;ve used on real projects, and where.</p>

      <ul className="row-list">
        {SKILLS.map(({ title, items, used }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p className="body-text">{items}</p>
            {used && <p className="meta-text" style={{ marginTop: 4 }}>Used in: {used}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}
