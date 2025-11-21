import { InterviewStatus, ConnectionStatus } from '@shared/types'

interface StatusIndicatorProps {
  interviewStatus: InterviewStatus
  connectionStatus: ConnectionStatus
}

function StatusIndicator({ interviewStatus, connectionStatus }: StatusIndicatorProps) {
  const getStatusText = () => {
    if (connectionStatus === 'connecting') return 'Connecting...'
    if (connectionStatus === 'error') return 'Connection error'
    if (interviewStatus === 'active') return 'Interview in progress'
    if (interviewStatus === 'paused') return 'Interview paused'
    if (interviewStatus === 'ended') return 'Interview ended'
    return 'Ready to start'
  }

  const getDotClass = () => {
    if (connectionStatus === 'connecting') return 'connecting'
    if (connectionStatus === 'error') return 'error'
    if (connectionStatus === 'connected') return 'connected'
    return ''
  }

  return (
    <div className="status-indicator">
      <div className={`status-dot ${getDotClass()}`} />
      <span className="status-text">{getStatusText()}</span>
    </div>
  )
}

export default StatusIndicator
