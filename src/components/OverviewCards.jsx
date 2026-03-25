import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Cpu, HardDrive, AlertTriangle, Wrench, CheckCircle, XCircle, Layers } from 'lucide-react'

const StatCard = ({ icon: Icon, label, value, unit, trend, color = 'blue', delay = 0 }) => {
  const colorMap = {
    blue: { bg: 'rgba(0, 212, 255, 0.1)', border: 'rgba(0, 212, 255, 0.3)', icon: '#00d4ff' },
    purple: { bg: 'rgba(139, 92, 246, 0.1)', border: 'rgba(139, 92, 246, 0.3)', icon: '#8b5cf6' },
    green: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', icon: '#10b981' },
    yellow: { bg: 'rgba(251, 191, 36, 0.1)', border: 'rgba(251, 191, 36, 0.3)', icon: '#fbbf24' },
    red: { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', icon: '#ef4444' },
  }

  const colors = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="card"
      style={{ 
        borderLeft: `3px solid ${colors.icon}`,
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ 
        position: 'absolute', 
        top: -20, 
        right: -20, 
        opacity: 0.05,
        transform: 'rotate(-15deg)'
      }}>
        <Icon size={100} />
      </div>
      
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{
          padding: 10,
          borderRadius: 10,
          background: colors.bg,
          border: `1px solid ${colors.border}`
        }}>
          <Icon size={20} color={colors.icon} />
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ 
            fontSize: 13, 
            color: 'var(--text-secondary)', 
            marginBottom: 6,
            fontWeight: 500
          }}>
            {label}
          </div>
          <div style={{ 
            fontSize: 28, 
            fontWeight: 700, 
            fontFamily: 'JetBrains Mono, monospace',
            color: 'var(--text-primary)'
          }}>
            {value}
            {unit && <span style={{ fontSize: 16, marginLeft: 4, color: 'var(--text-muted)' }}>{unit}</span>}
          </div>
          {trend && (
            <div style={{ 
              fontSize: 12, 
              color: trend > 0 ? 'var(--accent-green)' : 'var(--accent-red)',
              marginTop: 4
            }}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const OverviewCards = ({ data }) => {
  const stats = [
    { 
      icon: Activity, 
      label: 'Token 使用总量', 
      value: data.totalTokens || '1.2M', 
      unit: '',
      color: 'blue',
      trend: 12.5
    },
    { 
      icon: Cpu, 
      label: '总上下文容量', 
      value: data.totalContext || '8.4M', 
      unit: '',
      color: 'purple' 
    },
    { 
      icon: HardDrive, 
      label: '平均上下文占比', 
      value: data.avgContextPercent || 67, 
      unit: '%',
      color: data.avgContextPercent > 80 ? 'red' : data.avgContextPercent > 60 ? 'yellow' : 'green'
    },
    { 
      icon: AlertTriangle, 
      label: '高风险 Bot', 
      value: data.highRiskBots || 2, 
      unit: '',
      color: 'red' 
    },
    { 
      icon: Wrench, 
      label: '工具总数', 
      value: data.totalTools || 26, 
      unit: '',
      color: 'blue' 
    },
    { 
      icon: CheckCircle, 
      label: '可用工具', 
      value: data.availableTools || 24, 
      unit: '',
      color: 'green' 
    },
    { 
      icon: XCircle, 
      label: '不可用工具', 
      value: data.unavailableTools || 2, 
      unit: '',
      color: 'red' 
    },
    { 
      icon: Layers, 
      label: '重复功能', 
      value: data.duplicateTools || 3, 
      unit: '',
      color: 'yellow' 
    },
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
          background: 'var(--accent-blue)',
          borderRadius: 2
        }} />
        <h2 style={{ fontSize: 18, fontWeight: 600 }}>总览统计</h2>
      </div>
      
      <div className="grid-4">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} delay={index * 0.05} />
        ))}
      </div>
    </div>
  )
}

export default OverviewCards
