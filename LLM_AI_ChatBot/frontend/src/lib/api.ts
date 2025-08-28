export type Message = { role: 'user'|'assistant'|'system', content: string, timestamp?: number }

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export async function chat(messages: Message[]) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ messages })
    })
    
    if (!res.ok) {
      const errorText = await res.text()
      let errorMessage = 'Request failed'
      
      try {
        const errorJson = JSON.parse(errorText)
        errorMessage = errorJson.detail || errorMessage
      } catch {
        errorMessage = errorText || `HTTP ${res.status}: ${res.statusText}`
      }
      
      throw new Error(errorMessage)
    }
    
    const data = await res.json()
    return data as { output: string, tool_calls?: any[] }
  } catch (error) {
    console.error('API Error:', error)
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Network error occurred')
  }
}

// Health check function
export async function healthCheck() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`)
    if (!res.ok) {
      throw new Error(`Health check failed: ${res.status}`)
    }
    return await res.json()
  } catch (error) {
    console.error('Health check failed:', error)
    throw error
  }
}

// File upload function (for future use)
export async function uploadFile(file: File) {
  try {
    const formData = new FormData()
    formData.append('file', file)
    
    const res = await fetch(`${API_BASE_URL}/api/upload`, {
      method: 'POST',
      body: formData
    })
    
    if (!res.ok) {
      throw new Error(`Upload failed: ${res.status}`)
    }
    
    return await res.json()
  } catch (error) {
    console.error('Upload error:', error)
    throw error
  }
}
