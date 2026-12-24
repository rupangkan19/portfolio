export default function ExperienceSection() {
  return (
    <div className="section-content">
      <h2 className="section-title">Where I&apos;ve worked</h2>
      <p className="section-subtitle">One internship so far, and the student clubs I helped run.</p>

      <ul className="row-list">
        <li>
          <h3>Adobe, Product Intern</h3>
          <p className="meta-text">May – July 2026, Noida</p>
          <p className="body-text" style={{ marginTop: 8 }}>
            I worked on the backend that powers search across Adobe&apos;s documentation: the pipelines that
            take documents in, the embeddings made from them, and vector search with Elasticsearch and
            pgvector.
          </p>
          <p className="body-text">
            My main piece used hashing to spot content the system had already processed, so the same text
            isn&apos;t embedded twice. It shipped to production.
          </p>
        </li>
      </ul>

      <h3 className="section-heading">At IIT Guwahati</h3>
      <ul className="row-list">
        <li>
          <h3>Coding Club, Club Coordinator</h3>
          <p className="meta-text">2024 – 2025</p>
          <p className="body-text" style={{ marginTop: 8 }}>
            Planned and ran technical events for more than 200 students, including a campus-wide machine
            learning workshop.
          </p>
        </li>
        <li>
          <h3>E-Cell, Senior Executive</h3>
          <p className="meta-text">2024 – 2025</p>
          <p className="body-text" style={{ marginTop: 8 }}>
            Led teams running hackathons and startup programmes on campus.
          </p>
        </li>
      </ul>
    </div>
  )
}
