'use client'

const ACCENT = '#1B52C9'

const interests = [
  {
    icon: '⬛',
    title: 'Speedcubing',
    body: 'The perfect mix of logic, intuition, and repetition. Speedcubing taught me to stay calm under pressure and find elegance in complexity.',
  },
  {
    icon: '🎵',
    title: 'Music',
    body: 'I sing, play guitar, and explore music across languages and moods. Music became my way of understanding emotion beyond words.',
  },
  {
    icon: '❓',
    title: 'Quizzing',
    body: 'Competitive quizzing trained me to connect ideas across domains — science, history, culture, technology, and beyond.',
  },
  {
    icon: '✈️',
    title: 'Travel',
    body: 'From Assam to Tokyo, every place has changed how I think. Travel, for me, is less about destinations and more about perspective.',
  },
  {
    icon: '⚽',
    title: 'Football & Cricket',
    body: 'Team sports keep me grounded. Football and cricket taught me coordination, resilience, and how individual effort fits into a bigger game plan.',
  },
  {
    icon: '💻',
    title: 'Competitive Programming',
    body: 'I love wrestling with algorithmic problems and data structures. Competitive programming sharpens my problem-solving instincts and patience.',
  },
  {
    icon: '🍜',
    title: 'Food & Conversations',
    body: 'Some of the best ideas begin over chai, street food, or late-night conversations. I value people who are passionate about what they build.',
  },
]

export default function LifeSection() {
  return (
    <div className="section-content">
      <div className="section-eyebrow" style={{ color: ACCENT }}>LIFE</div>
      <h2 className="section-title">Beyond the Code</h2>
      <p className="section-subtitle">
        Technology is only one part of who I am. Curiosity shows up
        everywhere — in puzzles, music, conversations, and the way I experience
        the world.
      </p>

      <div className="interests-list">
        {interests.map(({ icon, title, body }) => (
          <div key={title} className="interest-item">
            <div className="interest-icon">{icon}</div>
            <div className="interest-body">
              <div className="interest-title">{title}</div>
              <p className="interest-text">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
