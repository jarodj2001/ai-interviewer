import {
  InterviewScore,
  DimensionScore,
  DIMENSION_CONFIG,
  ScoringDimension,
} from '@shared/types'

interface ScoreScreenProps {
  score: InterviewScore
  onStartNew: () => void
}

function getScoreLabel(score: number): string {
  if (score >= 4.5) return 'Exceptional'
  if (score >= 3.5) return 'Strong'
  if (score >= 2.5) return 'Meets Expectations'
  if (score >= 1.5) return 'Needs Improvement'
  return 'Poor'
}

function getScoreColor(score: number): string {
  if (score >= 4) return 'var(--success)'
  if (score >= 3) return 'var(--accent-primary)'
  if (score >= 2) return 'var(--warning)'
  return 'var(--danger)'
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

function DimensionCard({ dimensionScore }: { dimensionScore: DimensionScore }) {
  const config = DIMENSION_CONFIG[dimensionScore.dimension]
  const positiveSignals = dimensionScore.signals.filter((s) => s.type === 'positive')
  const negativeSignals = dimensionScore.signals.filter((s) => s.type === 'negative')

  return (
    <div className="dimension-card">
      <div className="dimension-header">
        <div className="dimension-info">
          <h4>{config.label}</h4>
          <p className="dimension-description">{config.description}</p>
        </div>
        <div
          className="dimension-score"
          style={{ color: getScoreColor(dimensionScore.score) }}
        >
          {dimensionScore.score.toFixed(1)}
        </div>
      </div>

      <div className="dimension-feedback">{dimensionScore.feedback}</div>

      {(positiveSignals.length > 0 || negativeSignals.length > 0) && (
        <div className="dimension-signals">
          {positiveSignals.length > 0 && (
            <div className="signals-group positive">
              <h5>What you did well</h5>
              <ul>
                {positiveSignals.map((signal) => (
                  <li key={signal.id}>
                    {signal.observation}
                    {signal.quote && (
                      <span className="signal-quote">"{signal.quote}"</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {negativeSignals.length > 0 && (
            <div className="signals-group negative">
              <h5>Areas to improve</h5>
              <ul>
                {negativeSignals.map((signal) => (
                  <li key={signal.id}>
                    {signal.observation}
                    {signal.quote && (
                      <span className="signal-quote">"{signal.quote}"</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function ScoreScreen({ score, onStartNew }: ScoreScreenProps) {
  const orderedDimensions: ScoringDimension[] = [
    'requirements',
    'high_level_design',
    'deep_dive',
    'scalability',
    'tradeoffs',
    'communication',
  ]

  return (
    <div className="score-screen">
      <div className="score-header">
        <h2>Interview Complete</h2>
        <p className="score-topic">{score.topic}</p>
        <p className="score-duration">Duration: {formatDuration(score.duration)}</p>
      </div>

      <div className="overall-score-section">
        <div
          className="overall-score"
          style={{ color: getScoreColor(score.overallScore) }}
        >
          {score.overallScore.toFixed(1)}
        </div>
        <div className="overall-label">{getScoreLabel(score.overallScore)}</div>
        <div className="score-scale">out of 5.0</div>
      </div>

      <div className="summary-section">
        <p>{score.summary}</p>
      </div>

      <div className="highlights-section">
        {score.strengths.length > 0 && (
          <div className="highlights-card strengths">
            <h3>Strengths</h3>
            <ul>
              {score.strengths.map((strength, i) => (
                <li key={i}>{strength}</li>
              ))}
            </ul>
          </div>
        )}

        {score.improvements.length > 0 && (
          <div className="highlights-card improvements">
            <h3>Areas to Improve</h3>
            <ul>
              {score.improvements.map((improvement, i) => (
                <li key={i}>{improvement}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="dimensions-section">
        <h3>Detailed Breakdown</h3>
        <div className="dimensions-grid">
          {orderedDimensions.map((dim) => {
            const dimScore = score.dimensions.find((d) => d.dimension === dim)
            return dimScore ? (
              <DimensionCard key={dim} dimensionScore={dimScore} />
            ) : null
          })}
        </div>
      </div>

      <div className="score-actions">
        <button className="btn btn-primary" onClick={onStartNew}>
          Start New Interview
        </button>
      </div>
    </div>
  )
}

export default ScoreScreen
