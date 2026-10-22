/**
 * Portfolio AI Assistant API Service
 * Handles HTTP communication with the FastAPI RAG backend
 */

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

// Fallback to local FastAPI server if VITE_API_BASE_URL is not set
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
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
export async function sendChatMessage(message: string): Promise<ChatResponse> {
  const trimmed = message.trim();
  if (!trimmed) {
    throw new Error('Message cannot be empty');
  }

  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify({ message: trimmed }),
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
