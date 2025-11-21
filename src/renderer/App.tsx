import { useState, useRef } from 'react'
import {
  InterviewStatus,
  ConnectionStatus,
  TranscriptEntry,
  InterviewScore,
  EvaluationSignal,
} from '@shared/types'
import Header from './components/Header'
import InterviewControls from './components/InterviewControls'
import Transcript from './components/Transcript'
import AudioControls from './components/AudioControls'
import StatusIndicator from './components/StatusIndicator'
import ScoreScreen from './components/ScoreScreen'

// Mock score data for demonstration - will be replaced with real scoring from backend
const generateMockScore = (topic: string, duration: number): InterviewScore => {
  const mockSignals: EvaluationSignal[] = [
    {
      id: '1',
      dimension: 'requirements',
      type: 'positive',
      observation: 'Asked about expected scale and user base',
      quote: 'What kind of scale are we targeting? Millions of users?',
      timestamp: Date.now() - 300000,
    },
    {
      id: '2',
      dimension: 'requirements',
      type: 'positive',
      observation: 'Clarified read vs write ratio',
      timestamp: Date.now() - 280000,
    },
    {
      id: '3',
      dimension: 'high_level_design',
      type: 'positive',
      observation: 'Drew clear component diagram with API gateway, services, and databases',
      timestamp: Date.now() - 200000,
    },
    {
      id: '4',
      dimension: 'scalability',
      type: 'negative',
      observation: 'Did not initially consider caching layer',
      timestamp: Date.now() - 150000,
    },
    {
      id: '5',
      dimension: 'scalability',
      type: 'positive',
      observation: 'Good discussion of database sharding strategy when prompted',
      quote: 'We could shard by user ID to distribute the load evenly',
      timestamp: Date.now() - 120000,
    },
    {
      id: '6',
      dimension: 'tradeoffs',
      type: 'positive',
      observation: 'Discussed CAP theorem tradeoffs',
      timestamp: Date.now() - 100000,
    },
    {
      id: '7',
      dimension: 'communication',
      type: 'positive',
      observation: 'Structured explanation with clear sections',
      timestamp: Date.now() - 50000,
    },
  ]

  return {
    overallScore: 3.7,
    topic,
    duration,
    timestamp: Date.now(),
    summary:
      "You demonstrated solid system design fundamentals with good attention to requirements gathering and high-level architecture. Your communication was clear and well-structured. The main area for improvement is proactively considering performance optimizations like caching without being prompted.",
    strengths: [
      'Strong requirements gathering - asked clarifying questions before diving in',
      'Clear and structured communication throughout',
      'Good understanding of database sharding concepts',
    ],
    improvements: [
      'Proactively consider caching and performance optimizations',
      'Dive deeper into failure scenarios and recovery mechanisms',
      'Discuss monitoring and observability earlier in the design',
    ],
    dimensions: [
      {
        dimension: 'requirements',
        score: 4.2,
        feedback:
          'Excellent job asking clarifying questions about scale, user behavior, and constraints before starting the design.',
        signals: mockSignals.filter((s) => s.dimension === 'requirements'),
      },
      {
        dimension: 'high_level_design',
        score: 3.8,
        feedback:
          'Good overall architecture with clear separation of concerns. Consider discussing API design in more detail.',
        signals: mockSignals.filter((s) => s.dimension === 'high_level_design'),
      },
      {
        dimension: 'deep_dive',
        score: 3.5,
        feedback:
          'Showed ability to go deeper when prompted, but could be more proactive about diving into critical components.',
        signals: mockSignals.filter((s) => s.dimension === 'deep_dive'),
      },
      {
        dimension: 'scalability',
        score: 3.4,
        feedback:
          'Good discussion of sharding, but missed caching initially. Consider bottlenecks earlier in the process.',
        signals: mockSignals.filter((s) => s.dimension === 'scalability'),
      },
      {
        dimension: 'tradeoffs',
        score: 3.8,
        feedback:
          'Good awareness of CAP theorem and consistency tradeoffs. Could explore more alternatives.',
        signals: mockSignals.filter((s) => s.dimension === 'tradeoffs'),
      },
      {
        dimension: 'communication',
        score: 4.0,
        feedback:
          'Clear, structured explanation. Good use of diagrams and organized thought process.',
        signals: mockSignals.filter((s) => s.dimension === 'communication'),
      },
    ],
  }
}

function App() {
  const [interviewStatus, setInterviewStatus] = useState<InterviewStatus>('idle')
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected')
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([])
  const [isMuted, setIsMuted] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState<string>('')
  const [interviewScore, setInterviewScore] = useState<InterviewScore | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const interviewStartTime = useRef<number>(0)

  const handleStartInterview = () => {
    setInterviewStatus('connecting')
    setConnectionStatus('connecting')
    setInterviewScore(null)
    interviewStartTime.current = Date.now()

    // Simulate connection for now
    setTimeout(() => {
      setConnectionStatus('connected')
      setInterviewStatus('active')
      setTranscript([
        {
          id: '1',
          speaker: 'ai',
          text: "Hello! I'm your AI interviewer today. Let's practice a system design interview. Are you ready to begin?",
          timestamp: Date.now(),
          isFinal: true,
        },
      ])
    }, 1000)
  }

  const handleEndInterview = () => {
    setInterviewStatus('ended')
    setConnectionStatus('disconnected')
    setIsAnalyzing(true)

    // Simulate score generation - will be replaced with real backend call
    const duration = Math.floor((Date.now() - interviewStartTime.current) / 1000)
    setTimeout(() => {
      const topicLabels: Record<string, string> = {
        'url-shortener': 'Design a URL Shortener',
        twitter: 'Design Twitter',
        uber: 'Design Uber',
        'chat-system': 'Design a Chat System',
        'rate-limiter': 'Design a Rate Limiter',
        'notification-system': 'Design a Notification System',
        'news-feed': 'Design a News Feed',
        'search-autocomplete': 'Design Search Autocomplete',
      }
      const score = generateMockScore(
        topicLabels[selectedTopic] || selectedTopic,
        duration
      )
      setInterviewScore(score)
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleStartNewInterview = () => {
    setInterviewStatus('idle')
    setConnectionStatus('disconnected')
    setTranscript([])
    setSelectedTopic('')
    setInterviewScore(null)
    setIsAnalyzing(false)
  }

  const handleToggleMute = () => {
    setIsMuted(!isMuted)
  }

  // Render analyzing state
  if (isAnalyzing) {
    return (
      <div className="app">
        <Header />
        <main className="main-content">
          <div className="interview-container">
            <div className="loading-screen">
              <div className="loading-spinner" />
              <p className="loading-text">Analyzing your interview...</p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // Render score screen
  if (interviewStatus === 'ended' && interviewScore) {
    return (
      <div className="app">
        <Header />
        <main className="main-content">
          <div className="interview-container">
            <ScoreScreen score={interviewScore} onStartNew={handleStartNewInterview} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="interview-container">
          <StatusIndicator
            interviewStatus={interviewStatus}
            connectionStatus={connectionStatus}
          />

          {interviewStatus === 'idle' ? (
            <InterviewControls
              selectedTopic={selectedTopic}
              onTopicChange={setSelectedTopic}
              onStartInterview={handleStartInterview}
            />
          ) : (
            <>
              <Transcript entries={transcript} />

              <div className="controls-bar">
                <AudioControls isMuted={isMuted} onToggleMute={handleToggleMute} />

                {interviewStatus === 'active' && (
                  <button className="btn btn-danger" onClick={handleEndInterview}>
                    End Interview
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
