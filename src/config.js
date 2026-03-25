// API 配置
export const API_BASE = 'http://localhost:3003/api'

// 调用后端 API
export async function resolveSession(type, session) {
  const endpoint = type === 'duplicate' 
    ? '/sessions/resolve-duplicate' 
    : '/sessions/resolve-cache'
  
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionName: session.name,
        botName: session.bot
      })
    })
    
    if (!response.ok) {
      throw new Error('API 请求失败')
    }
    
    return await response.json()
  } catch (error) {
    throw error
  }
}

// 执行 OpenClaw 命令
export async function executeOpenClawCommand(command) {
  try {
    const response = await fetch(`${API_BASE}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command })
    })
    
    if (!response.ok) {
      throw new Error('API 请求失败')
    }
    
    return await response.json()
  } catch (error) {
    throw error
  }
}
