'use client'
import Image from 'next/image'

const ACCENT = '#B91C1C'

export default function StorySection() {
  return (
    <div className="section-content">
      <div className="section-eyebrow" style={{ color: ACCENT }}>STORY</div>
      <h2 className="section-title">The Journey</h2>
      <p className="section-subtitle">
        From Tezpur to IIT Guwahati, from machine learning models to user
        experiences — building systems, stories, and a life driven by curiosity.
      </p>

      <p className="timeline-text" style={{ marginBottom: 36 }}>
        Hello! I&apos;m Rupangkan Mazumdar — an engineering undergraduate with a
        passion for Machine Learning and Software Development. I&apos;ve worked on
        projects ranging from deep learning and multimodal emotion recognition to
        transformer-based energy forecasting and full-stack web applications. I
        enjoy exploring both the theoretical and practical sides of technology,
        turning complex ideas into functional products. Beyond academics, I&apos;m
        deeply into problem-solving, quizzing, speedcubing, music, football, and
        cricket — I believe growth comes from consistently challenging yourself.
      </p>

      <div className="timeline">
        {/* Tezpur */}
        <div className="timeline-item">
          <div className="timeline-marker" style={{ background: ACCENT }} />
          <div className="timeline-body">
            <div className="timeline-meta">Origin · Assam, India</div>
            <h3 className="timeline-title">Tezpur</h3>
            <p className="timeline-text">
              A river town shaped by simplicity, curiosity, and long hours spent
              imagining bigger worlds.
            </p>
            <p className="timeline-text" style={{ fontStyle: 'italic', color: '#6B6B6B' }}>
              Tezpur taught me that ambition doesn&apos;t depend on where you start.
            </p>
          </div>
        </div>

        {/* IIT Guwahati */}
        <div className="timeline-item">
          <div className="timeline-marker" style={{ background: ACCENT }} />
          <div className="timeline-body">
            <div className="timeline-meta">Education · Guwahati, Assam</div>
            <h3 className="timeline-title">IIT Guwahati</h3>
            <p className="timeline-text">
              Electronics &amp; Electrical Engineering with a Minor in Computer
              Science. IIT taught me how to think — not just solve. From algorithms
              and machine learning to design and systems, I became obsessed with
              building things that feel elegant both technically and visually.
            </p>
            <p className="timeline-text" style={{ fontStyle: 'italic', color: '#6B6B6B' }}>
              B.Tech in Electrical Engineering · Expected graduation 2027.
            </p>
            <div className="timeline-tags">
              <span className="tag">EEE Major</span>
              <span className="tag">CSE Minor</span>
              <span className="tag">ML &amp; Systems</span>
              <span className="tag">Product Thinking</span>
            </div>
            <div className="timeline-photo-block">
              <Image
                src="/rupangkan-iit.jpg"
                alt="Rupangkan at IIT Guwahati"
                width={380}
                height={500}
                className="timeline-photo-img"
              />
            </div>
          </div>
        </div>

        {/* Adobe */}
        <div className="timeline-item">
          <div className="timeline-marker" style={{ background: ACCENT }} />
          <div className="timeline-body">
            <div className="timeline-meta">Work · Noida, India</div>
            <h3 className="timeline-title">Adobe Inc.</h3>
            <p className="timeline-text">
              Software Engineering Intern working on ML-powered user-facing
              systems. Bridging research and real-world products — building
              experiences where machine learning meets usability, scale, and
              creativity.
            </p>
            <div className="timeline-tags">
              <span className="tag">Software Engineering Intern</span>
              <span className="tag">Machine Learning</span>
              <span className="tag">Product Engineering</span>
              <span className="tag">2026</span>
            </div>
            <div className="timeline-photo-block">
              <Image
                src="/rupangkan.jpg"
                alt="Rupangkan at Adobe"
                width={380}
                height={480}
                className="timeline-photo-img"
              />
            </div>
          </div>
        </div>

        {/* Tokyo */}
        <div className="timeline-item">
          <div className="timeline-marker" style={{ background: ACCENT }} />
          <div className="timeline-body">
            <div className="timeline-meta">International · Japan</div>
            <h3 className="timeline-title">Tokyo</h3>
            <p className="timeline-text">
              Winning the Talent for Japan program changed the way I see the
              world. Tokyo felt like a place where discipline, craftsmanship, and
              imagination coexist — and it pushed me to think globally about
              technology, people, and design.
            </p>
            <div className="timeline-photo-block">
              <Image
                src="/rupangkan-tokyo.jpg"
                alt="Rupangkan in Tokyo, Japan"
                width={380}
                height={480}
                className="timeline-photo-img"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
