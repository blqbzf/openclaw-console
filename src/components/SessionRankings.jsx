import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Copy, Clock, TrendingUp, AlertCircle } from 'lucide-react'

const SessionCard = ({ session, type, index, onResolve }) => {
  const getTypeConfig = () => {
    if (type === 'high-context') {
      return {
        icon: TrendingUp,
        color: session.percent >= 90 ? 'var(--accent-red)' : 'var(--accent-yellow)',
        bgColor: session.percent >= 90 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(251, 191, 36, 0.1)',
        label: `${session.percent}% 上下文`
      }
    }
    if (type === 'duplicate') {
      return {
        icon: Copy,
        color: 'var(--accent-orange)',
        bgColor: 'rgba(249, 115, 22, 0.1)',
        label: `${session.count} 次重复`
      }
    }
    if (type === 'anomaly') {
      return {
        icon: AlertCircle,
        color: 'var(--accent-red)',
        bgColor: 'rgba(239, 68, 68, 0.1)',
        label: `缓存: ${session.cacheValue}%`
      }
    }
  }

  const config = getTypeConfig()
  const Icon = config.icon
  const showResolveButton = type === 'duplicate' || type === 'anomaly'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="card"
      style={{ 
        padding: '10px 14px',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'center',
        gap: 10,
        borderLeft: `3px solid ${config.color}`,
        minWidth: 0
      }}
    >
      <div style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        background: config.bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }}>
        <Icon size={16} color={config.color} />
      </div>

      <div style={{ 
        flex: 1, 
        minWidth: 0,
        overflow: 'hidden'
      }}>
        <div style={{ 
          fontWeight: 600, 
          fontSize: 12, 
          marginBottom: 2,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {session.name}
        </div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
          Bot: {session.bot} • {session.time}
        </div>
      </div>

      <div style={{ 
        fontSize: 11, 
        fontWeight: 600,
        color: config.color,
        fontFamily: 'JetBrains Mono',
        padding: '3px 10px',
        background: config.bgColor,
        borderRadius: 4,
        whiteSpace: 'nowrap',
        flexShrink: 0
      }}>
        {config.label}
      </div>

      {showResolveButton && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            console.log('[按钮点击] 类型:', type, '会话:', session)
            onResolve && onResolve(type, session)
          }}
          style={{
            padding: '5px 12px',
            background: config.color,
            border: 'none',
            borderRadius: 4,
            color: '#fff',
            fontSize: 11,
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            boxShadow: `0 2px 6px ${config.color}40`
          }}
        >
          解决
        </motion.button>
      )}
    </motion.div>
  )
}

const SessionRankings = ({ sessions, onResolve }) => {
  const { highContext, duplicate, anomaly } = sessions

  const handleResolve = (type, session) => {
    if (onResolve) {
      onResolve(type, session)
    } else {
      // 默认行为：弹窗提示
      const action = type === 'duplicate' ? '合并重复会话' : '重置缓存'
      alert(`即将执行：${action}\n\n会话: ${session.name}\nBot: ${session.bot}`)
    }
  }

  return (
    <div className="grid-3">
      {/* 高上下文会话 */}
      <div>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 8, 
          marginBottom: 12 
        }}>
          <TrendingUp size={16} color="var(--accent-yellow)" />
          <h3 style={{ fontSize: 14, fontWeight: 600 }}>高上下文占用</h3>
        </div>
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: 12, 
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          display: 'grid',
          gap: 8
        }}>
          {highContext.map((session, i) => (
            <SessionCard key={i} session={session} type="high-context" index={i} onResolve={handleResolve} />
          ))}
        </div>
      </div>

      {/* 重复会话 */}
      <div>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 8, 
          marginBottom: 12 
        }}>
          <Copy size={16} color="var(--accent-orange)" />
          <h3 style={{ fontSize: 14, fontWeight: 600 }}>重复会话</h3>
        </div>
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: 12, 
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          display: 'grid',
          gap: 8
        }}>
          {duplicate.map((session, i) => (
            <SessionCard key={i} session={session} type="duplicate" index={i} onResolve={handleResolve} />
          ))}
        </div>
      </div>

      {/* 异常缓存 */}
      <div>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 8, 
          marginBottom: 12 
        }}>
          <AlertCircle size={16} color="var(--accent-red)" />
          <h3 style={{ fontSize: 14, fontWeight: 600 }}>缓存异常</h3>
        </div>
        <div style={{ 
          background: 'var(--bg-secondary)', 
          padding: 12, 
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-color)',
          display: 'grid',
          gap: 8
        }}>
          {anomaly.map((session, i) => (
            <SessionCard key={i} session={session} type="anomaly" index={i} onResolve={handleResolve} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SessionRankings
