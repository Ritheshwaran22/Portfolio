/**
 * Portfolio AI Assistant API Service
 * Handles HTTP communication with the FastAPI RAG backend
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

// When deployed on Vercel, API is served from the same domain (relative paths).
// In local dev, Vite proxy forwards /api and /health to http://127.0.0.1:8000.
// VITE_API_BASE_URL can still be set optionally if an external backend is used.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || ''
).replace(/\/$/, '');

/**
 * Check health status of the backend API
 */
export async function checkBackendHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Health check failed with status: ${response.status}`);
  }

  return response.json();
}

/**
 * Send user query to the RAG backend endpoint (/api/chat)
 */
export async function sendChatMessage(
  message: string,
  history: ChatHistoryTurn[] = []
): Promise<ChatResponse> {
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

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({
      message: trimmed,
      history: recentHistory,
    }),
  });

  if (!response.ok) {
    let errorDetail = 'Failed to generate response. Please try again.';
    try {
      const errJson = await response.json();
      if (errJson.detail) {
        errorDetail = typeof errJson.detail === 'string' ? errJson.detail : JSON.stringify(errJson.detail);
      }
    } catch {
      // Keep default error message if response body is not JSON
    }
    throw new Error(errorDetail);
  }

  return response.json();
}
