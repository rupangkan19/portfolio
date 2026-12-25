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
          src="/audioglobe-start.jpg"
          alt="Audioglobe's start screen: Real street recordings from around the world. Listen, drop a pin, see how close you got."
          width={993}
          height={558}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <Image
          src="/audioglobe-result.jpg"
          alt="The end of a round: a line on the map from the guess to Mexico City, with the distance and points"
          width={993}
          height={558}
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
          src="/sunspot.jpg"
          alt="SunSpot showing a 3D map coloured by hours of sun, next to one spot's result: 9 hours 35 minutes of direct sun today"
          width={1250}
          height={626}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <h3 className="project-title">SunSpot</h3>
        <p className="body-text">
          The forecast says sunny, but your balcony is in the shadow of the building next door. SunSpot
          tells you when a balcony, lawn or rooftop gets direct sun, and for how long. Two of us built it
          for AWS Winter Hacks 2026.
        </p>
        <div className="project-links">
          <a href="https://main.d2y3v5jq3ucq9s.amplifyapp.com" {...external} className="button-link">Open SunSpot</a>
          <a href="https://github.com/Samik123Mit/SunSpot" {...external} className="text-link">Code</a>
          <span className="meta-text">React, TypeScript, Python, AWS</span>
        </div>
      </article>

      <article className="project">
        <Image
          src="/bird-by-ear-question.jpg"
          alt="A round of Bird by Ear: a bird call playing, and four birds to choose from, named in Assamese and English"
          width={1120}
          height={624}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <Image
          src="/bird-by-ear-answer.jpg"
          alt="The answer: a black kite with its wings spread against a blue sky"
          width={1120}
          height={1086}
          sizes="(max-width: 768px) 100vw, 640px"
          className="project-shot"
        />
        <h3 className="project-title">Bird by Ear</h3>
        <p className="body-text">
          You hear a real bird call from India and guess the bird. Pick your state and you get the birds
          that live there, with their local names where I have them. The game covers 53 birds, with names
          in 12 languages so far.
        </p>
        <div className="project-links">
          <a href="https://rupangkan19.github.io/bird-by-ear/" {...external} className="button-link">Play Bird by Ear</a>
          <a href="https://github.com/rupangkan19/bird-by-ear" {...external} className="text-link">Code</a>
          <span className="meta-text">JavaScript</span>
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
