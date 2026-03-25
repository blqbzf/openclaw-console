// 获取系统状态 - 修复版本
const fetchSystemStatus = async () => {
  try {
    const response = await fetch(`${API_BASE}/sessions`)
    if (response.ok) {
      const sessionsData = await response.json()
      console.log('原始数据:', sessionsData)
      
      const parsed = parseSessionsData(sessionsData)
      console.log('解析后:', parsed)
      
      if (parsed && parsed.bots && parsed.bots.length > 0) {
        const newData = {
          overview: {
            totalTokens: sessionsData.sessions?.count * 10000 || 0,
            totalContext: '8.4M',
            avgContextPercent: Math.round(
              parsed.bots.reduce((sum, b) => sum + b.contextPercent, 0) / parsed.bots.length
            ),
            highRiskBots: parsed.bots.filter(b => b.contextPercent > 80).length,
            totalTools: 26,
            availableTools: 24,
            unavailableTools: 2,
            duplicateTools: 3
          },
          bots: parsed.bots,
          sessions: parsed.sessions,
          tools: mockData.tools
        }
        
        console.log('更新数据:', newData)
        setData(newData)
      } else {
        console.error('解析失败或无数据')
      }
      
      setLastUpdate(new Date())
    }
  } catch (error) {
    console.error('获取状态失败:', error)
    setCommandOutput(`❌ 获取状态失败: ${error.message}`)
  }
}
