// Shared types between main and renderer processes

export type InterviewStatus = 'idle' | 'connecting' | 'active' | 'paused' | 'ended'

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

export type Speaker = 'user' | 'ai' | 'none'

export interface TranscriptEntry {
  id: string
  speaker: Speaker
  text: string
  timestamp: number
  isFinal: boolean
}

export interface InterviewConfig {
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
  duration: number // minutes
}

export interface AudioConfig {
  sampleRate: number
  channels: number
  bitDepth: number
}

export const DEFAULT_AUDIO_CONFIG: AudioConfig = {
  sampleRate: 16000,
  channels: 1,
  bitDepth: 16,
}

// WebSocket message types
export type WSMessageType =
  | 'session_start'
  | 'session_end'
  | 'transcript'
  | 'ai_response'
  | 'status'
  | 'error'
  | 'audio'

export interface WSMessage {
  type: WSMessageType
  payload?: unknown
  timestamp: number
}

export interface TranscriptMessage extends WSMessage {
  type: 'transcript'
  payload: {
    text: string
    isFinal: boolean
  }
}

export interface AIResponseMessage extends WSMessage {
  type: 'ai_response'
  payload: {
    text: string
    isComplete: boolean
  }
}

export interface ErrorMessage extends WSMessage {
  type: 'error'
  payload: {
    code: string
    message: string
  }
}

// Scoring types for real-time evaluation

export type ScoringDimension =
  | 'requirements'
  | 'high_level_design'
  | 'deep_dive'
  | 'scalability'
  | 'tradeoffs'
  | 'communication'

export const DIMENSION_CONFIG: Record<ScoringDimension, { label: string; weight: number; description: string }> = {
  requirements: {
    label: 'Requirements Gathering',
    weight: 0.15,
    description: 'Clarifying questions, scoping, understanding constraints',
  },
  high_level_design: {
    label: 'High-Level Design',
    weight: 0.20,
    description: 'Architecture, core components, data flow',
  },
  deep_dive: {
    label: 'Deep Dive Ability',
    weight: 0.20,
    description: 'Detailed component design, algorithms, data structures',
  },
  scalability: {
    label: 'Scalability & Performance',
    weight: 0.15,
    description: 'Bottlenecks, caching, sharding, load balancing',
  },
  tradeoffs: {
    label: 'Trade-off Analysis',
    weight: 0.15,
    description: 'Pros/cons discussion, justified decisions',
  },
  communication: {
    label: 'Communication',
    weight: 0.15,
    description: 'Clarity, structure, responding to feedback',
  },
}

export type SignalType = 'positive' | 'negative'

export interface EvaluationSignal {
  id: string
  dimension: ScoringDimension
  type: SignalType
  observation: string
  quote?: string // Specific thing the candidate said
  timestamp: number
  transcriptEntryId?: string // Link to specific transcript entry
}

export interface DimensionScore {
  dimension: ScoringDimension
  score: number // 1-5
  signals: EvaluationSignal[]
  feedback: string // Specific feedback for this dimension
}

export interface InterviewScore {
  overallScore: number // Weighted average, 1-5
  dimensions: DimensionScore[]
  summary: string // Overall feedback paragraph
  strengths: string[] // Top 2-3 things done well
  improvements: string[] // Top 2-3 areas to improve
  duration: number // Interview duration in seconds
  topic: string
  timestamp: number
}
