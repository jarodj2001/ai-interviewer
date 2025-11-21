# AI Interviewer

Real-time voice-based AI application for practicing system design interviews.

## Quick Reference

- **Implementation Plan:** See [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) for detailed phases and tasks
- **Current Phase:** Frontend Foundation (Electron + React)

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Electron + React + TypeScript |
| Backend | Python + FastAPI |
| Speech-to-Text | Deepgram (streaming) |
| LLM | Claude (Anthropic) |
| Text-to-Speech | Cartesia |
| Communication | WebSockets (bidirectional audio) |

## Project Structure

```
ai-interviewer/
├── CLAUDE.md                    # This file
├── IMPLEMENTATION_PLAN.md       # Detailed implementation plan
├── src/                         # Frontend (Electron + React)
│   ├── main/                    # Electron main process
│   ├── renderer/                # React application
│   ├── preload/                 # Electron preload scripts
│   └── shared/                  # Shared types
└── backend/                     # Python backend
    ├── api/                     # WebSocket and REST endpoints
    ├── services/                # Deepgram, Claude, Cartesia integrations
    ├── core/                    # Session management, prompts
    └── models/                  # Pydantic schemas
```

## Architecture Overview

```
User Voice → Mic → WebSocket → Deepgram STT → Claude LLM → Cartesia TTS → WebSocket → Speaker
```

Real-time bidirectional audio streaming with sub-1-second latency target.

## Key Technical Decisions

- **Audio format:** 16-bit PCM, 16kHz, mono
- **WebSocket protocol:** JSON for events, binary for audio chunks
- **All services use streaming** for minimal latency

## Development Commands

```bash
# Frontend (once set up)
npm install
npm run dev          # Development mode
npm run build        # Build for production

# Backend (once set up)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Environment Variables

```bash
# Backend (.env)
DEEPGRAM_API_KEY=
ANTHROPIC_API_KEY=
CARTESIA_API_KEY=
```

## Conventions

- TypeScript for all frontend code
- Python type hints throughout backend
- Prefer streaming APIs over batch for all AI services
- Use React hooks for audio and WebSocket logic
