import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  RefreshCw, 
  Activity, 
  Stethoscope, 
  Server, 
  FileText, 
  Settings,
  AlertTriangle,
  Play,
  Terminal
} from 'lucide-react'

const ActionButton = ({ icon: Icon, label, description, variant = 'default', onClick, loading }) => {
  const variants = {
    default: {
      bg: 'var(--bg-elevated)',
      border: 'var(--border-color)',
      color: 'var(--text-primary)',
      hoverBg: 'var(--bg-tertiary)',
      hoverBorder: 'var(--border-hover)'
    },
    primary: {
      bg: 'var(--accent-blue)',
      border: 'var(--accent-blue)',
      color: '#000',
      hoverBg: '#00b8e6',
      hoverBorder: '#00b8e6'
    },
    danger: {
      bg: 'rgba(239, 68, 68, 0.1)',
      border: 'var(--accent-red)',
      color: 'var(--accent-red)',
      hoverBg: 'rgba(239, 68, 68, 0.2)',
      hoverBorder: 'var(--accent-red)'
    }
  }

  const style = variants[variant]

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={loading}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 18px',
        background: style.bg,
        border: `1px solid ${style.border}`,
        borderRadius: 'var(--radius-md)',
        cursor: loading ? 'not-allowed' : 'pointer',
        opacity: loading ? 0.6 : 1,
        transition: 'all 0.2s',
        width: '100%',
        textAlign: 'left'
      }}
    >
      <div style={{
        padding: 8,
        borderRadius: 8,
        background: variant === 'primary' ? 'rgba(0, 0, 0, 0.2)' : `${style.color}15`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {loading ? (
          <RefreshCw size={18} color={style.color} className="spin" />
        ) : (
          <Icon size={18} color={style.color} />
        )}
      </div>
      
      <div style={{ flex: 1 }}>
        <div style={{ 
          fontWeight: 600, 
          fontSize: 14, 
          color: style.color,
          marginBottom: 2 
        }}>
          {label}
        </div>
        {description && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
            {description}
          </div>
        )}
      </div>

      {variant === 'danger' && (
        <AlertTriangle size={16} color="var(--accent-red)" />
      )}
    </motion.button>
  )
}

const QuickActions = ({ onAction, commandOutput }) => {
  const [loadingAction, setLoadingAction] = useState(null)
  const [confirmRestart, setConfirmRestart] = useState(false)

  const handleAction = async (actionId, command) => {
    if (actionId === 'restart-gateway' && !confirmRestart) {
      setConfirmRestart(true)
      setTimeout(() => setConfirmRestart(false), 5000)
      return
    }

    setLoadingAction(actionId)
    
    // 调用父组件传入的回调（后续接入真实命令执行）
    if (onAction) {
      await onAction(actionId, command)
    }
    
    // 模拟延迟（后续删除）
    setTimeout(() => {
      setLoadingAction(null)
      setConfirmRestart(false)
    }, 2000)
  }

  const actions = [
    {
      id: 'status',
      icon: Activity,
      label: '查看状态',
      description: 'openclaw status',
      command: 'openclaw status',
      variant: 'primary'
    },
    {
      id: 'gateway-status',
      icon: Server,
      label: 'Gateway 状态',
      description: 'openclaw gateway status',
      command: 'openclaw gateway status',
      variant: 'default'
    },
    {
      id: 'doctor',
      icon: Stethoscope,
      label: '诊断检查',
      description: 'openclaw doctor',
      command: 'openclaw doctor',
      variant: 'default'
    },
    {
      id: 'logs',
      icon: FileText,
      label: '查看日志',
      description: 'openclaw logs',
      command: 'openclaw logs',
      variant: 'default'
    },
    {
      id: 'config',
      icon: Settings,
      label: '配置管理',
      description: 'openclaw config',
      command: 'openclaw config',
      variant: 'default'
    },
    {
      id: 'restart-gateway',
      icon: RefreshCw,
      label: confirmRestart ? '确认重启 Gateway' : '重启 Gateway',
      description: confirmRestart ? '⚠️ 再次点击确认' : 'openclaw gateway restart',
      command: 'openclaw gateway restart',
      variant: 'danger'
    }
  ]

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 10, 
        marginBottom: 20 
      }}>
        <div style={{
          width: 4,
          height: 20,
          background: 'var(--accent-orange)',
          borderRadius: 2
        }} />
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>快捷操作</h2>
        <span style={{ 
          fontSize: 12, 
          color: 'var(--text-muted)',
          background: 'var(--bg-tertiary)',
          padding: '4px 10px',
          borderRadius: 20
        }}>
          <Terminal size={12} style={{ marginRight: 4 }} />
          运维控制
        </span>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: 12
      }}>
        {actions.map((action, index) => (
          <motion.div
            key={action.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <ActionButton
              {...action}
              loading={loadingAction === action.id}
              onClick={() => handleAction(action.id, action.command)}
            />
          </motion.div>
        ))}
      </div>

      {/* 命令输出区域 */}
      <div style={{
        marginTop: 20,
        padding: 16,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 12,
        color: 'var(--text-muted)',
        minHeight: 120,
        maxHeight: 300,
        overflowY: 'auto'
      }}>
        <div style={{ 
          marginBottom: 8, 
          color: 'var(--text-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: 6
        }}>
          <Terminal size={14} />
          <span>命令输出</span>
        </div>
        <pre style={{ 
          color: 'var(--text-primary)', 
          margin: 0,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word'
        }}>
          {commandOutput || '点击上方按钮执行命令，输出将显示在此处...'}
        </pre>
      </div>
    </div>
  )
}

export default QuickActions
