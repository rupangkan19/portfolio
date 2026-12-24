const CUBING = [
  { label: '3x3 personal best', value: '6.8 seconds' },
  { label: 'Peak national rank', value: '27' },
  { label: 'WCA competition medals', value: '17' },
  { label: 'Cubing since', value: '2016' },
]

export default function LifeSection() {
  return (
    <div className="section-content">
      <h2 className="section-title">Away from code</h2>
      <p className="section-subtitle">The cube on this site isn&apos;t just decoration.</p>

      <h3 className="project-title">Speedcubing</h3>
      <dl className="facts">
        {CUBING.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="body-text">
        I also enjoy Pyraminx, Megaminx, 2x2 and one-handed solving, and I can solve a 3x3 blindfolded.{' '}
        <a
          href="https://www.worldcubeassociation.org/persons/2018MAZU07"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          See my WCA profile
        </a>
      </p>

      <h3 className="section-heading">Quizzing</h3>
      <p className="body-text">
        I&apos;ve been quizzing since school, but it got serious at IIT Guwahati. I represented the institute
        at the Inter IIT Cultural Meet at IIT Patna in 2024, and at Nihilanth, the inter IIT-IIM quiz
        festival. In 2025 I hosted the freshers&apos; quiz.
      </p>

      <h3 className="section-heading">Music</h3>
      <p className="body-text">
        I taught myself guitar, and I&apos;ll play and sing pretty much anything. No stage, just evenings
        jamming with friends.
      </p>

      <h3 className="section-heading">And the rest</h3>
      <p className="body-text">
        Football, cricket, travelling, and long conversations over chai and street food.
      </p>
    </div>
  )
}
