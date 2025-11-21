# AI Interviewer - Implementation Plan

## Overview

A real-time voice-based AI application for practicing system design interviews. The AI interviewer communicates via voice, providing an interactive and realistic interview experience.

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | React + Electron | Desktop application with audio capture/playback |
| Backend | Python (FastAPI) | WebSocket server, AI pipeline orchestration |
| STT | Deepgram | Real-time speech-to-text streaming |
| LLM | Claude (Anthropic) | Interview conversation and feedback |
| TTS | Cartesia | Ultra-low latency text-to-speech |

## Architecture

```
┌────────────────────────────────────────────────────────────────────────────┐
│                         ELECTRON + REACT FRONTEND                          │
│                                                                            │
│  ┌──────────────┐    ┌──────────────┐    ┌───────────────────────────┐    │
│  │  Microphone  │    │   Speaker    │    │      React UI             │    │
│  │  (Web Audio  │    │   (Audio     │    │  - Interview controls     │    │
│  │   API)       │    │   Context)   │    │  - Transcript display     │    │
│  └──────┬───────┘    └──────▲───────┘    │  - System design canvas   │    │
│         │                   │            └───────────────────────────┘    │
│         │ PCM chunks        │ PCM chunks                                  │
│         ▼                   │                                             │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │                    WebSocket Client                              │      │
│  │              (bidirectional audio + events)                      │      │
│  └─────────────────────────────────────────────────────────────────┘      │
└────────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ WebSocket (wss://)
                                    ▼
┌────────────────────────────────────────────────────────────────────────────┐
│                           PYTHON BACKEND                                   │
│                                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │                 FastAPI + WebSocket Server                       │      │
│  │                    (Session Manager)                             │      │
│  └─────────────────────────────────────────────────────────────────┘      │
│         │                                              ▲                   │
│         │ Audio stream                                 │ Audio stream      │
│         ▼                                              │                   │
│  ┌─────────────┐      ┌─────────────┐      ┌─────────────────┐            │
│  │  DEEPGRAM   │      │   CLAUDE    │      │    CARTESIA     │            │
│  │    STT      │─────▶│    LLM      │─────▶│      TTS        │            │
│  │ (streaming) │ text │ (streaming) │ text │  (streaming)    │            │
│  └─────────────┘      └──────┬──────┘      └─────────────────┘            │
│                              │                                             │
│                              ▼                                             │
│                    ┌─────────────────┐                                     │
│                    │ Interview State │                                     │
│                    │ - History       │                                     │
│                    │ - Topic context │                                     │
│                    │ - Scoring       │                                     │
│                    └─────────────────┘                                     │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Frontend Foundation (Electron + React)

### 1.1 Project Setup
- [ ] Initialize Electron project with React and TypeScript
- [ ] Configure Vite for React renderer process
- [ ] Set up project structure:
  ```
  src/
  ├── main/                    # Electron main process
  │   └── main.ts
  ├── renderer/                # React app
  │   ├── components/
  │   ├── hooks/
  │   ├── services/
  │   └── App.tsx
  ├── preload/                 # Electron preload scripts
  │   └── preload.ts
  └── shared/                  # Shared types/constants
      └── types.ts
  ```
- [ ] Configure electron-builder for packaging

### 1.2 Audio Capture System
- [ ] Create `useAudioCapture` hook using Web Audio API
- [ ] Implement MediaRecorder or AudioWorklet for PCM capture
- [ ] Configure audio format: 16-bit PCM, 16kHz, mono
- [ ] Add audio level visualization (optional)
- [ ] Handle microphone permissions

### 1.3 Audio Playback System
- [ ] Create `useAudioPlayback` hook
- [ ] Implement AudioContext for PCM playback
- [ ] Create audio buffer queue for streaming playback
- [ ] Handle playback interruption (when user starts speaking)

### 1.4 WebSocket Client
- [ ] Create `useWebSocket` hook for connection management
- [ ] Implement reconnection logic with exponential backoff
- [ ] Define message protocol:
  ```typescript
  // Events (JSON)
  { type: 'session_start', config: {...} }
  { type: 'transcript', text: string, is_final: boolean }
  { type: 'ai_response', text: string }
  { type: 'error', message: string }

  // Audio (Binary)
  ArrayBuffer of PCM audio chunks
  ```
- [ ] Handle binary audio frames (send mic, receive TTS)

### 1.5 Core UI Components
- [ ] `InterviewControls` - Start/stop interview, select topic
- [ ] `AudioControls` - Mute, volume, audio level indicator
- [ ] `Transcript` - Real-time conversation display
- [ ] `StatusIndicator` - Connection status, who's speaking
- [ ] `TopicSelector` - Choose system design problem

### 1.6 State Management
- [ ] Set up React Context or Zustand for global state
- [ ] Track: connection status, interview state, transcript history
- [ ] Handle interview lifecycle (idle → active → paused → ended)

---

## Phase 2: Backend Foundation (Python)

### 2.1 Project Setup
- [ ] Initialize Python project with Poetry or pip
- [ ] Set up FastAPI application structure:
  ```
  backend/
  ├── main.py
  ├── api/
  │   ├── websocket.py
  │   └── routes.py
  ├── services/
  │   ├── deepgram_stt.py
  │   ├── claude_llm.py
  │   ├── cartesia_tts.py
  │   └── audio_processor.py
  ├── core/
  │   ├── session.py
  │   ├── prompts.py
  │   └── config.py
  └── models/
      └── schemas.py
  ```
- [ ] Configure environment variables for API keys
- [ ] Set up logging

### 2.2 WebSocket Server
- [ ] Create WebSocket endpoint in FastAPI
- [ ] Implement session management (create, track, cleanup)
- [ ] Handle binary audio frames from client
- [ ] Route messages between services

### 2.3 Deepgram Integration (STT)
- [ ] Set up Deepgram SDK with streaming
- [ ] Configure for real-time transcription
- [ ] Handle interim and final transcripts
- [ ] Implement VAD (Voice Activity Detection) events

### 2.4 Claude Integration (LLM)
- [ ] Set up Anthropic SDK
- [ ] Create system prompts for interview personas
- [ ] Implement streaming responses
- [ ] Manage conversation history/context

### 2.5 Cartesia Integration (TTS)
- [ ] Set up Cartesia SDK with streaming
- [ ] Configure voice selection
- [ ] Stream audio chunks back to client
- [ ] Handle interruption (stop generation mid-stream)

### 2.6 Pipeline Orchestration
- [ ] Connect STT → LLM → TTS pipeline
- [ ] Implement turn-taking logic
- [ ] Handle user interruptions
- [ ] Add error handling and recovery

---

## Phase 3: Interview Logic

### 3.1 System Prompts
- [ ] Create base interviewer persona prompt
- [ ] Add system design problem templates
- [ ] Include evaluation rubric guidance
- [ ] Add follow-up question patterns

### 3.2 Interview Flow
- [ ] Implement interview state machine
- [ ] Add topic/problem selection
- [ ] Create interview phases (intro → problem → deep-dive → wrap-up)
- [ ] Time management and pacing

### 3.3 Feedback System
- [ ] Track key discussion points
- [ ] Generate end-of-interview feedback
- [ ] Score different dimensions (communication, technical depth, etc.)

---

## Phase 4: Polish and Features

### 4.1 UX Improvements
- [ ] Add visual feedback during AI "thinking"
- [ ] Implement smooth audio transitions
- [ ] Add keyboard shortcuts
- [ ] Create settings panel (voice selection, etc.)

### 4.2 Whiteboard/Canvas (Optional)
- [ ] Add simple drawing canvas
- [ ] Basic shapes for system diagrams
- [ ] Export/save diagrams

### 4.3 Session Management
- [ ] Save interview sessions locally
- [ ] Review past interviews
- [ ] Track progress over time

---

## Technical Specifications

### Audio Format
- Sample rate: 16kHz
- Bit depth: 16-bit
- Channels: Mono
- Format: Raw PCM (for streaming), WAV (for storage)

### WebSocket Protocol
```
Client → Server:
  - Binary: PCM audio chunks (4096 bytes recommended)
  - JSON: { type: 'start' | 'stop' | 'config', ... }

Server → Client:
  - Binary: PCM audio chunks from TTS
  - JSON: { type: 'transcript' | 'ai_text' | 'status' | 'error', ... }
```

### Latency Targets
| Component | Target |
|-----------|--------|
| Deepgram STT | < 300ms |
| Claude (first token) | < 500ms |
| Cartesia TTS | < 150ms |
| **Total end-to-end** | **< 1000ms** |

---

## API Keys Required

- `DEEPGRAM_API_KEY` - From [Deepgram Console](https://console.deepgram.com)
- `ANTHROPIC_API_KEY` - From [Anthropic Console](https://console.anthropic.com)
- `CARTESIA_API_KEY` - From [Cartesia](https://cartesia.ai)

---

## Current Status

**Phase:** 1 - Frontend Foundation
**Next Step:** 1.1 Project Setup - Initialize Electron + React + TypeScript project
