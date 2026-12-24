/**
 * Portfolio AI Assistant API Service
 * Handles HTTP and Server-Sent Events (SSE) communication with the FastAPI RAG backend
 */

export interface ChatHistoryTurn {
  sender: 'user' | 'assistant';
  text: string;
}

export interface ChatResponse {
  answer: string;
  sources: string[];
  error?: string | null;
}

export interface HealthResponse {
  status: string;
  version: string;
  vector_store: string;
  ready: boolean;
}

export interface StreamChatCallbacks {
  onMeta?: (sources: string[]) => void;
  onChunk: (text: string) => void;
  onDone?: (sources: string[]) => void;
}

// When deployed on Vercel, API is served from the same domain (relative paths).
// In local dev, Vite proxy forwards /api and /health to http://127.0.0.1:8000.
// VITE_API_BASE_URL can still be set optionally if an external backend is used.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ''
).replace(/\/$/, '');

function buildChatPayload(message: string, history: ChatHistoryTurn[]) {
  const trimmed = message.trim();
  if (!trimmed) {
    throw new Error('Message cannot be empty');
  }

  const recentHistory = history
    .filter((turn) => turn.text.trim().length > 0)
    .slice(-6)
    .map((turn) => ({
      sender: turn.sender,
      text: turn.text.slice(0, 8000),
    }));

  return {
    message: trimmed,
    history: recentHistory,
  };
}

async function extractErrorDetail(response: Response): Promise<string> {
  let errorDetail = 'Failed to generate response. Please try again.';
  try {
    const errJson = await response.json();
    if (errJson.detail) {
      errorDetail =
        typeof errJson.detail === 'string'
          ? errJson.detail
          : JSON.stringify(errJson.detail);
    }
  } catch {
    // Keep default error message if response body is not JSON
  }
  return errorDetail;
}

/**
 * Check health status of the backend API
 */
export async function checkBackendHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Health check failed with status: ${response.status}`);
  }

  return response.json();
}

/**
 * Send user query to the non-streaming RAG backend endpoint (/api/chat)
 */
export async function sendChatMessage(
  message: string,
  history: ChatHistoryTurn[] = [],
  signal?: AbortSignal
): Promise<ChatResponse> {
  const payload = buildChatPayload(message, history);

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (!response.ok) {
    throw new Error(await extractErrorDetail(response));
  }

  return response.json();
}

/**
 * Stream user query response incrementally from /api/chat/stream via Server-Sent Events (SSE)
 */
export async function streamChatMessage(
  message: string,
  history: ChatHistoryTurn[],
  callbacks: StreamChatCallbacks,
  signal?: AbortSignal
): Promise<void> {
  const payload = buildChatPayload(message, history);

  const response = await fetch(`${API_BASE_URL}/api/chat/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
    },
    body: JSON.stringify(payload),
    signal,
  });

  if (response.status === 404 || response.status === 405) {
    const fallback = await sendChatMessage(message, history, signal);
    const sources = Array.isArray(fallback.sources) ? fallback.sources : [];
    callbacks.onMeta?.(sources);
    if (fallback.answer) {
      callbacks.onChunk(fallback.answer);
    }
    callbacks.onDone?.(sources);
    return;
  }

  if (!response.ok) {
    throw new Error(await extractErrorDetail(response));
  }

  if (!response.body) {
    throw new Error('Streaming is not supported by this browser response.');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let latestSources: string[] = [];
  let finished = false;

  const processEventBlock = (block: string) => {
    const lines = block.split(/\r?\n/);
    let eventType = 'message';
    const dataLines: string[] = [];

    for (const line of lines) {
      if (!line || line.startsWith(':')) continue;
      if (line.startsWith('event:')) {
        eventType = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart());
      }
    }

    if (dataLines.length === 0) return;

    const rawData = dataLines.join('\n');
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawData) as Record<string, unknown>;
    } catch {
      if (eventType === 'chunk') {
        callbacks.onChunk(rawData);
      }
      return;
    }

    if (eventType === 'meta') {
      latestSources = Array.isArray(parsed.sources)
        ? (parsed.sources as string[])
        : [];
      callbacks.onMeta?.(latestSources);
    } else if (eventType === 'chunk') {
      if (typeof parsed.text === 'string' && parsed.text.length > 0) {
        callbacks.onChunk(parsed.text);
      }
    } else if (eventType === 'done') {
      finished = true;
      const doneSources = Array.isArray(parsed.sources)
        ? (parsed.sources as string[])
        : latestSources;
      callbacks.onDone?.(doneSources);
    } else if (eventType === 'error') {
      const errMessage =
        typeof parsed.message === 'string' && parsed.message
          ? parsed.message
          : 'An error occurred while streaming the response.';
      throw new Error(errMessage);
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() ?? '';

      for (const block of blocks) {
        if (block.trim()) {
          processEventBlock(block);
        }
      }
    }

    buffer += decoder.decode();
    if (buffer.trim()) {
      processEventBlock(buffer);
    }

    if (!finished) {
      callbacks.onDone?.(latestSources);
    }
  } finally {
    try {
      await reader.cancel();
    } catch {
      // Stream may already be closed or aborted
    }
    reader.releaseLock();
  }
}
