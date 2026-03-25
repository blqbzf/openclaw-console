import React from 'react'
import { motion } from 'framer-motion'
import { Bot, Clock, Cpu, Database, ChevronUp, ChevronDown } from 'lucide-react'

const BotCard = ({ bot, index }) => {
  const getRiskStatus = (percent) => {
    if (percent >= 90) return { label: '危险', class: 'status-danger' }
    if (percent >= 70) return { label: '预警', class: 'status-warning' }
    return { label: '安全', class: 'status-safe' }
  }

  const getProgressColor = (percent) => {
    if (percent >= 90) return 'var(--accent-red)'
    if (percent >= 70) return 'var(--accent-yellow)'
    return 'var(--accent-green)'
  }

  const risk = getRiskStatus(bot.contextPercent)
  const progressColor = getProgressColor(bot.contextPercent)

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card"
      style={{ 
        padding: '16px 20px',
        display: 'grid',
        gridTemplateColumns: '1fr 180px 140px 120px 100px',
        alignItems: 'center',
        gap: 20,
        transition: 'all 0.2s'
      }}
    >
      {/* Bot 名称和模型 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(139, 92, 246, 0.2))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid var(--border-color)'
        }}>
          <Bot size={20} color="var(--accent-blue)" />
        </div>
        <div>
          <div style={{ fontWeight: 600, marginBottom: 2 }}>{bot.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>
            {bot.model}
          </div>
        </div>
      </div>

      {/* 上下文占比 */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>上下文占比</span>
          <span style={{ 
            fontSize: 14, 
            fontWeight: 600, 
            fontFamily: 'JetBrains Mono',
            color: progressColor
          }}>
            {bot.contextPercent}%
          </span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ 
              width: `${bot.contextPercent}%`, 
              background: `linear-gradient(90deg, ${progressColor}, ${progressColor}dd)`
            }}
          />
        </div>
      </div>

      {/* Cached */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>缓存命中率</div>
        <div style={{ 
          fontSize: 16, 
          fontWeight: 600,
          fontFamily: 'JetBrains Mono',
          color: bot.cached > 50 ? 'var(--accent-green)' : 'var(--text-secondary)'
        }}>
          {bot.cached}%
        </div>
      </div>

      {/* 最后活跃 */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Clock size={14} color="var(--text-muted)" />
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{bot.lastActive}</span>
      </div>

      {/* 风险标签 */}
      <div className={`status-badge ${risk.class}`}>
        {risk.label}
      </div>
    </motion.div>
  )
}

const BotStatusList = ({ bots, sortBy, onSort }) => {
  const sortedBots = [...bots].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'context') return b.contextPercent - a.contextPercent
    if (sortBy === 'risk') {
      const riskOrder = (p) => p >= 90 ? 2 : p >= 70 ? 1 : 0
      return riskOrder(b.contextPercent) - riskOrder(a.contextPercent)
    }
    return 0
  })

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        marginBottom: 20 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 4,
            height: 20,
            background: 'var(--accent-purple)',
            borderRadius: 2
          }} />
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>Bot 状态</h2>
          <span style={{ 
            fontSize: 13, 
            color: 'var(--text-muted)',
            background: 'var(--bg-tertiary)',
            padding: '4px 12px',
            borderRadius: 20
          }}>
            {bots.length} 个实例
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button 
            className={`button ${sortBy === 'name' ? 'button-primary' : ''}`}
            onClick={() => onSort('name')}
            style={{ fontSize: 13, padding: '6px 12px' }}
          >
            名称
          </button>
          <button 
            className={`button ${sortBy === 'context' ? 'button-primary' : ''}`}
            onClick={() => onSort('context')}
            style={{ fontSize: 13, padding: '6px 12px' }}
          >
            占比
          </button>
          <button 
            className={`button ${sortBy === 'risk' ? 'button-primary' : ''}`}
            onClick={() => onSort('risk')}
            style={{ fontSize: 13, padding: '6px 12px' }}
          >
            风险
          </button>
        </div>
      </div>

      <div style={{ 
        display: 'grid', 
        gap: 12,
        background: 'var(--bg-secondary)',
        padding: 16,
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)'
      }}>
        {sortedBots.map((bot, index) => (
          <BotCard key={bot.id} bot={bot} index={index} />
        ))}
      </div>
    </div>
  )
}

export default BotStatusList
