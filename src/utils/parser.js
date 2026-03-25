// 解析 OpenClaw sessions 数据
export function parseSessionsData(sessionsData) {
  if (!sessionsData || !sessionsData.sessions || !sessionsData.sessions.recent) {
    return null
  }

  const recent = sessionsData.sessions.recent
  
  // 统计 bots
  const botMap = new Map()
  recent.forEach(session => {
    const agentId = session.agentId
    if (!botMap.has(agentId)) {
      botMap.set(agentId, {
        id: agentId,
        name: agentId,
        sessions: [],
        totalTokens: 0,
        maxPercent: 0
      })
    }
    const bot = botMap.get(agentId)
    bot.sessions.push(session)
    bot.totalTokens += session.totalTokens || 0
    bot.maxPercent = Math.max(bot.maxPercent, session.percentUsed || 0)
  })

  // 转换为 bot 列表
  const bots = Array.from(botMap.values()).map(bot => {
    const latestSession = bot.sessions[0]
    const cachePercent = latestSession.cacheRead && latestSession.totalTokens
      ? Math.round((latestSession.cacheRead / latestSession.totalTokens) * 100)
      : 0
    
    return {
      id: bot.id,
      name: `${bot.name} (${latestSession.kind || 'direct'})`,
      model: latestSession.model || 'unknown',
      contextPercent: latestSession.percentUsed || 0,
      cached: cachePercent,
      lastActive: formatAge(latestSession.age),
      sessionCount: bot.sessions.length
    }
  })

  // 检测重复会话（同一 agent 有多个 session）
  const duplicate = []
  botMap.forEach((bot, agentId) => {
    if (bot.sessions.length > 1) {
      duplicate.push({
        name: bot.sessions[0].sessionId,
        bot: agentId,
        time: formatAge(bot.sessions[0].age),
        count: bot.sessions.length
      })
    }
  })

  // 检测缓存异常（>100%）
  const anomaly = []
  recent.forEach(session => {
    const cachePercent = session.cacheRead && session.totalTokens
      ? Math.round((session.cacheRead / session.totalTokens) * 100)
      : 0
    
    if (cachePercent > 100) {
      anomaly.push({
        name: session.sessionId,
        bot: session.agentId,
        time: formatAge(session.age),
        cacheValue: cachePercent
      })
    }
  })

  // 高上下文会话（>80%）
  const highContext = recent
    .filter(s => s.percentUsed > 80)
    .map(session => ({
      name: session.sessionId,
      bot: session.agentId,
      time: formatAge(session.age),
      percent: session.percentUsed
    }))
    .slice(0, 3)

  return {
    bots,
    sessions: {
      highContext,
      duplicate,
      anomaly
    },
    overview: {
      totalSessions: recent.length,
      totalBots: bots.length,
      highRiskBots: bots.filter(b => b.contextPercent > 80).length,
      duplicateSessions: duplicate.length,
      anomalySessions: anomaly.length
    }
  }
}

// 格式化年龄
function formatAge(ageMs) {
  if (!ageMs) return '未知'
  
  const seconds = Math.floor(ageMs / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days}天前`
  if (hours > 0) return `${hours}小时前`
  if (minutes > 0) return `${minutes}分钟前`
  return '刚刚'
}

// 格式化 tokens
export function formatTokens(tokens) {
  if (!tokens) return '0'
  if (tokens >= 1000000) return `${(tokens / 1000000).toFixed(1)}M`
  if (tokens >= 1000) return `${(tokens / 1000).toFixed(1)}K`
  return tokens.toString()
}
