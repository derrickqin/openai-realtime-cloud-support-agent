# OpenAI Realtime Cloud Support Agent

An experimental, independent extension of the [OpenAI Realtime Agents example](https://github.com/openai/openai-realtime-agents), demonstrating voice-based cloud troubleshooting with user-controlled visual context and a supervisor model.

This is a personal demonstration, not an official OpenAI product or a production support service. Use synthetic incidents only.

## Features

- Browser voice interaction using the upstream Realtime Agents SDK and WebRTC.
- Permission-based screen sharing with a local preview.
- On-demand JPEG capture, adaptive compression and explicit review before image submission.
- Generic cloud support agent with a read-only supervisor consultation tool.
- Editable transcript and generated Markdown support handoff.
- Local downloads instead of server-side screenshot or summary storage.

## Architecture

```mermaid
flowchart LR
  U[Browser microphone] <-->|WebRTC audio| R[Realtime voice agent]
  S[Screen preview] --> C[Capture and review]
  C -->|Explicit submission| R
  R -->|Redacted issue| A[Next.js cloud-assist API]
  A --> M[Supervisor model]
  M --> A
  A --> R
  T[Reviewed transcript] --> A
  A --> H[Editable handoff]
  H --> D[Local Markdown download]
```

The upstream examples remain available via the scenario selector. The cloud support scenario is the default.

## Local setup

Requires Node.js 20+, npm, a compatible browser and an OpenAI API key with access to the configured models.

```bash
npm ci
export OPENAI_API_KEY=your_key_here
npm run dev
```

Open http://localhost:3000. Optionally set `CLOUD_SUPERVISOR_MODEL` to a supported Responses API model (default: gpt-4.1-mini).

## Synthetic demonstration

1. Open a mock cloud error in a separate browser tab (for example, a fabricated storage permission error).
2. Describe the symptoms to the voice agent.
3. Choose the demo tab in the browser's screen sharing dialog.
4. Capture a frame, inspect it for sensitive information, then explicitly submit it.
5. Ask the agent to interpret the image and propose read-only checks.
6. Prepare and redact the transcript, generate a handoff and download the Markdown.

## Security and limitations

- Do not share real customer screens, credentials, account identifiers or confidential logs.
- Images and reviewed transcripts are transmitted to OpenAI only when requested; voice and upstream agent traffic are sent as part of the connected session.
- Generated screenshots and summaries are not stored by the new backend.
- The upstream debugging interface can display conversation and tool data; avoid sensitive inputs.
- Production API routes are disabled by default. Enabling `ENABLE_CLOUD_DEMO=true` is not authentication. Before any public deployment, implement authentication, rate limits, request limits and model allowlists for all upstream endpoints.
- The inherited SDK is pinned by the upstream lockfile. Realtime model compatibility and end-to-end behavior require live testing. This repository is a prototype, not a production-ready service.

## Attribution and history

Based on OpenAI's MIT-licensed Realtime Agents example at upstream commit [137f89e](https://github.com/openai/openai-realtime-agents/commit/137f89ea3651c87804d2c42527c8787377ab7dc6). The original upstream history and copyright notice are preserved.

The cloud-support extension was newly implemented for this demonstration; its commit timestamps reflect the actual migration and implementation dates. See LICENSE.
