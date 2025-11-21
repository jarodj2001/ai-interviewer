interface InterviewControlsProps {
  selectedTopic: string
  onTopicChange: (topic: string) => void
  onStartInterview: () => void
}

const TOPICS = [
  { value: '', label: 'Select a topic...' },
  { value: 'url-shortener', label: 'Design a URL Shortener' },
  { value: 'twitter', label: 'Design Twitter' },
  { value: 'uber', label: 'Design Uber' },
  { value: 'chat-system', label: 'Design a Chat System' },
  { value: 'rate-limiter', label: 'Design a Rate Limiter' },
  { value: 'notification-system', label: 'Design a Notification System' },
  { value: 'news-feed', label: 'Design a News Feed' },
  { value: 'search-autocomplete', label: 'Design Search Autocomplete' },
]

function InterviewControls({
  selectedTopic,
  onTopicChange,
  onStartInterview,
}: InterviewControlsProps) {
  return (
    <div className="interview-controls">
      <h2>Practice System Design</h2>
      <p>
        Start a real-time voice interview with an AI interviewer.
        Select a topic below and practice explaining your system design approach.
      </p>

      <div className="topic-selector">
        <label htmlFor="topic">Interview Topic</label>
        <select
          id="topic"
          value={selectedTopic}
          onChange={(e) => onTopicChange(e.target.value)}
        >
          {TOPICS.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <button
        className="btn btn-primary"
        onClick={onStartInterview}
        disabled={!selectedTopic}
      >
        Start Interview
      </button>
    </div>
  )
}

export default InterviewControls
