import Image from 'next/image'

const EXPLORED = [
  {
    name: 'Filling in missing parts of faces',
    text: 'A variational autoencoder in PyTorch that reconstructs missing regions of face photos, trained on CelebA.',
    href: 'https://github.com/rupangkan25/Inpainting-with-VAE',
  },
  {
    name: 'Recognising emotion from speech and text',
    text: 'Combines BERT text embeddings with audio features from the MELD dataset, then classifies emotion with a random forest.',
    href: 'https://github.com/rupangkan25/Multimodal-Analysis-using-meld-dataset',
  },
  {
    name: 'Forecasting energy demand in Delhi',
    text: 'Separate transformer models for different regions of the city, with their outputs combined.',
  },
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function WorkSection() {
  return (
    <div className="section-content">
      <h2 className="section-title">Things I&apos;ve built</h2>
      <p className="section-subtitle">
        Including this website: the cube is drawn live with Three.js, and it solves itself when you arrive.
      </p>

      <article className="project">
        <Image
          src="/audioglobe.jpg"
          alt="A round of Audioglobe: a dark world map with an audio player above it and a Guess button below"
          width={993}
          height={620}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <h3 className="project-title">Audioglobe</h3>
        <p className="body-text">
          I love GeoGuessr, where you work out a place from what you see. I wanted to do it by sound. You
          hear a real street recording, drop a pin on the map and find out how close you got.
        </p>
        <div className="project-links">
          <a href="https://audioglobe.pages.dev" {...external} className="button-link">Play Audioglobe</a>
          <span className="meta-text">JavaScript, MapLibre</span>
        </div>
      </article>

      <article className="project">
        <Image
          src="/speffz-trainer.jpg"
          alt="The trainer showing one cube sticker with its neighbour, and a keyboard of letters to answer with"
          width={993}
          height={620}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <h3 className="project-title">Speffz Blindfolded Trainer</h3>
        <p className="body-text">
          To solve a cube blindfolded, you give every sticker a letter and memorise the letters. I kept
          pausing to recall them, so I built the drill I needed: one sticker at a time, against the clock
          if you want it.
        </p>
        <div className="project-links">
          <a href="https://speffz-blindfolded-trainer.vercel.app" {...external} className="button-link">Try the trainer</a>
          <a href="https://github.com/rupangkan19/Speffz-Blinfolded-Trainer-2.0" {...external} className="text-link">Code</a>
          <span className="meta-text">React, TypeScript</span>
        </div>
      </article>

      <article className="project">
        <h3 className="project-title">FlyNow</h3>
        <p className="body-text">
          A flight booking website. I worked on the frontend: search filters, the booking flow, user
          dashboards and payments.
        </p>
        <div className="project-links">
          <a href="https://github.com/rupangkan25/FlyNow-Flight-Booking-Website" {...external} className="text-link">Code</a>
          <span className="meta-text">React, Node.js, MongoDB, Razorpay</span>
        </div>
      </article>

      <h3 className="section-heading">Experience</h3>
      <ul className="row-list">
        <li>
          <h3>Adobe, Software Engineering Intern</h3>
          <p className="meta-text">May – July 2026, Noida</p>
          <p className="body-text" style={{ marginTop: 8 }}>
            Worked on the search backend for Adobe&apos;s documentation: ingestion pipelines, hashing,
            embeddings and vector search, using Elasticsearch and pgvector.
          </p>
        </li>
      </ul>

      <h3 className="section-heading">Machine learning I&apos;ve explored</h3>
      <ul className="row-list">
        {EXPLORED.map(({ name, text, href }) => (
          <li key={name}>
            <h3>{href ? <a href={href} {...external} className="text-link">{name}</a> : name}</h3>
            <p className="body-text">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
