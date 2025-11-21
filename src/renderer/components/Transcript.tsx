import { useEffect, useRef } from 'react'
import { TranscriptEntry } from '@shared/types'

interface TranscriptProps {
  entries: TranscriptEntry[]
}

function Transcript({ entries }: TranscriptProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new entries are added
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  if (entries.length === 0) {
    return (
      <div className="transcript">
        <div className="transcript-empty">
          <p>Waiting for the interview to begin...</p>
          <p>Your conversation will appear here.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="transcript">
      {entries.map((entry) => (
        <div key={entry.id} className={`transcript-entry ${entry.speaker}`}>
          <div className="transcript-speaker">
            {entry.speaker === 'ai' ? 'Interviewer' : 'You'}
          </div>
          <div className={`transcript-text ${!entry.isFinal ? 'pending' : ''}`}>
            {entry.text}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}

export default Transcript
