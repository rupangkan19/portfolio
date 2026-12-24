import Image from 'next/image'

const ACCENT = '#B91C1C'

function Stop({ meta, title, children }: { meta: string; title: string; children: React.ReactNode }) {
  return (
    <div className="timeline-item">
      <div className="timeline-marker" style={{ background: ACCENT }} />
      <div className="timeline-body">
        <h3 className="timeline-title">{title}</h3>
        <p className="meta-text" style={{ marginBottom: 8 }}>{meta}</p>
        {children}
      </div>
    </div>
  )
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="timeline-photo-block">
      <Image src={src} alt={alt} width={420} height={560} className="timeline-photo-img" />
    </div>
  )
}

export default function StorySection() {
  return (
    <div className="section-content">
      <h2 className="section-title">How I got here</h2>
      <p className="section-subtitle">
        I like puzzles, and I like making things. Most of what I do sits somewhere between the two.
      </p>

      <div className="timeline">
        <Stop title="Tezpur" meta="Assam, India">
          <p className="body-text">
            I grew up in a river town. It taught me that ambition doesn&apos;t depend on where you start.
          </p>
        </Stop>

        <Stop title="IIT Guwahati" meta="B.Tech, graduating 2027">
          <p className="body-text">
            I study Electronics and Electrical Engineering, with a minor in Computer Science. This is
            where I got into algorithms, machine learning and building for the web.
          </p>
          <h4 className="timeline-subtitle">Japan</h4>
          <p className="meta-text" style={{ marginBottom: 8 }}>Talent for Japan, winner, 2025</p>
          <p className="body-text">
            Winning the Talent for Japan programme took me to Japan. It felt like a place where
            discipline, craftsmanship and imagination live side by side.
          </p>
          <Photo src="/tokyo-station.jpg" alt="Rupangkan in a dark suit outside the red-brick Tokyo Station building" />
          <Photo src="/talent-for-japan.jpg" alt="Rupangkan in Japan in winter, wearing a Talent for Japan badge, with snowy mountains behind" />
        </Stop>

        <Stop title="Internship at Adobe" meta="Noida, May – July 2026">
          <p className="body-text">
            My first time building for production, on the search behind Adobe&apos;s documentation.
          </p>
        </Stop>
      </div>
    </div>
  )
}
