import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, RefreshCw, Settings, Bell, Activity } from 'lucide-react'

import OverviewCards from './components/OverviewCards'
import BotStatusList from './components/BotStatusList'
import ToolStatusGrid from './components/ToolStatusGrid'
import SessionRankings from './components/SessionRankings'
import QuickActions from './components/QuickActions'
import DataInput from './components/DataInput'
import { parseSessionsData, formatTokens } from './utils/parser'

const API_BASE = 'http://localhost:3003/api'

// 模拟工具数据
const mockTools = [
  { id: 1, name: 'read', status: 'available', description: '读取文件内容', tags: ['文件', 'IO'], duplicate: false },
  { id: 2, name: 'write', status: 'available', description: '写入文件', tags: ['文件', 'IO'], duplicate: false },
  { id: 3, name: 'edit', status: 'available', description: '编辑文件', tags: ['文件', 'IO'], duplicate: false },
  { id: 4, name: 'exec', status: 'available', description: '执行命令', tags: ['系统', '命令'], duplicate: false },
  { id: 5, name: 'web_search', status: 'available', description: '网页搜索', tags: ['搜索', '网络'], duplicate: false },
  { id: 6, name: 'tavily-search', status: 'available', description: 'Tavily 搜索', tags: ['搜索', '网络'], duplicate: true },
]

function App() {
  const [data, setData] = useState({
    overview: {
      totalTokens: 0,
      totalContext: '0',
      avgContextPercent: 0,
      highRiskBots: 0,
      totalTools: 26,
      availableTools: 24,
      unavailableTools: 2,
      duplicateTools: 3
    },
    bots: [],
    sessions: {
      highContext: [],
      duplicate: [],
      anomaly: []
    },
    tools: mockTools
  })
  
  const [sortBy, setSortBy] = useState('risk')
  const [autoRefresh, setAutoRefresh] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())
  const [commandOutput, setCommandOutput] = useState('点击上方按钮执行命令，输出将显示在此处...')

  // 自动刷新
  useEffect(() => {
    fetchSystemStatus()
    
    if (autoRefresh) {
      const interval = setInterval(fetchSystemStatus, 30000)
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  // 获取系统状态
  const fetchSystemStatus = async () => {
    try {
      const response = await fetch(`${API_BASE}/sessions`)
      if (response.ok) {
        const sessionsData = await response.json()
        const parsed = parseSessionsData(sessionsData)
        
        if (parsed && parsed.bots.length > 0) {
          setData(prev => ({
            ...prev,
            overview: {
              ...prev.overview,
              totalTokens: sessionsData.sessions?.count * 10000 || 0,
              avgContextPercent: Math.round(
                parsed.bots.reduce((sum, b) => sum + b.contextPercent, 0) / parsed.bots.length
              ),
              highRiskBots: parsed.bots.filter(b => b.contextPercent > 80).length,
            },
            bots: parsed.bots,
            sessions: parsed.sessions
          }))
          setCommandOutput(`✅ 数据已刷新 (${parsed.bots.length} 个 Bot)`)
        }
        
        setLastUpdate(new Date())
      }
    } catch (error) {
      console.error('获取状态失败:', error)
      setCommandOutput(`❌ 获取状态失败: ${error.message}`)
    }
  }

  // 处理会话问题解决
  const handleSessionResolve = async (type, session) => {
    const confirmMsg = type === 'duplicate' 
      ? `确认合并重复会话？\n\n会话: ${session.name}\nBot: ${session.bot}`
      : `确认重置缓存异常？\n\n会话: ${session.name}\nBot: ${session.bot}\n\n这将清理缓存并重建会话状态。`
    
    if (!window.confirm(confirmMsg)) {
      return
    }

    try {
      const endpoint = type === 'duplicate' 
        ? `${API_BASE}/sessions/resolve-duplicate`
        : `${API_BASE}/sessions/resolve-cache`
      
      setCommandOutput(`正在${type === 'duplicate' ? '合并重复会话' : '重置缓存'}...`)
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionName: session.name,
          botName: session.bot
        })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setCommandOutput(`✅ ${result.message}\n\n${result.details?.stdout || '操作成功'}`)
        setTimeout(() => {
          fetchSystemStatus()
        }, 2000)
      } else {
        setCommandOutput(`❌ 操作失败: ${result.error || result.stderr}`)
      }
    } catch (error) {
      setCommandOutput(`❌ 网络错误: ${error.message}`)
    }
  }

  // 处理快捷操作
  const handleQuickAction = async (actionId, command) => {
    setCommandOutput(`执行: ${command}...`)
    
    try {
      const response = await fetch(`${API_BASE}/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command })
      })
      
      const result = await response.json()
      
      if (result.success) {
        setCommandOutput(result.stdout || result.stderr || '命令执行成功')
      } else {
        setCommandOutput(`错误: ${result.error || result.stderr}`)
      }
    } catch (error) {
      setCommandOutput(`网络错误: ${error.message}`)
    }
  }

  // 处理文本输入
  const handleTextSubmit = (text) => {
    console.log('解析文本:', text.substring(0, 100))
    setCommandOutput('文本已接收，解析功能开发中...')
  }

  // 处理 JSON 输入
  const handleJsonSubmit = (jsonData) => {
    console.log('加载 JSON:', jsonData)
    setCommandOutput('JSON 已接收，数据加载功能开发中...')
  }

  return (
    <div className="gradient-mesh" style={{ minHeight: '100vh' }}>
      {/* 顶部导航 */}
      <header style={{
        background: 'rgba(10, 14, 26, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        padding: '16px 32px',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          maxWidth: 1600,
          margin: '0 auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)'
            }}>
              <Terminal size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 20, letterSpacing: '-0.5px' }}>
                OpenClaw Console
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                多 Bot 管理控制台 v1.0
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* 自动刷新开关 */}
            <div 
              onClick={() => setAutoRefresh(!autoRefresh)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 14px',
                background: autoRefresh ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-tertiary)',
                border: `1px solid ${autoRefresh ? 'var(--accent-green)' : 'var(--border-color)'}`,
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              <RefreshCw 
                size={14} 
                color={autoRefresh ? 'var(--accent-green)' : 'var(--text-muted)'}
                style={{ animation: autoRefresh ? 'spin 2s linear infinite' : 'none' }}
              />
              <span style={{ 
                fontSize: 13, 
                color: autoRefresh ? 'var(--accent-green)' : 'var(--text-secondary)' 
              }}>
                自动刷新
              </span>
            </div>

            {/* 状态指示器 */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)'
            }}>
              <Activity size={14} color="var(--accent-green)" />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                最后更新: {lastUpdate.toLocaleTimeString()}
              </span>
            </div>

            {/* 通知 */}
            <button className="button" style={{ padding: 10 }}>
              <Bell size={18} />
            </button>

            {/* 设置 */}
            <button className="button" style={{ padding: 10 }}>
              <Settings size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main style={{ 
        maxWidth: 1600, 
        margin: '0 auto', 
        padding: '32px 32px 64px',
        display: 'grid',
        gap: 32
      }}>
        {/* 总览统计 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <OverviewCards data={data.overview} />
        </motion.section>

        {/* Bot 状态区 */}
        {data.bots.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <BotStatusList 
              bots={data.bots} 
              sortBy={sortBy}
              onSort={setSortBy}
            />
          </motion.section>
        )}

        {/* 会话排行 + 工具状态（两列布局） */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 32 }}
        >
          <SessionRankings 
            sessions={data.sessions}
            onResolve={handleSessionResolve}
          />
          <ToolStatusGrid tools={data.tools} />
        </motion.section>

        {/* 快捷操作区 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <QuickActions 
            onAction={handleQuickAction}
            commandOutput={commandOutput}
          />
        </motion.section>

        {/* 数据输入区 */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <DataInput 
            onTextSubmit={handleTextSubmit}
            onJsonSubmit={handleJsonSubmit}
          />
        </motion.section>
      </main>

      {/* 全局样式 - 旋转动画 */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin {
          animation: spin 2s linear infinite;
        }
      `}</style>
    </div>
  )
}

export default App
