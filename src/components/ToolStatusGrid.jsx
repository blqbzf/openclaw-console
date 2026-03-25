import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Wrench, CheckCircle, XCircle, AlertCircle, Tag, Filter } from 'lucide-react'

const ToolCard = ({ tool, index }) => {
  const isAvailable = tool.status === 'available'
  const isDuplicate = tool.duplicate
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.02 }}
      className="card"
      style={{ 
        padding: 14,
        position: 'relative',
        borderLeft: `3px solid ${isAvailable ? 'var(--accent-green)' : 'var(--accent-red)'}`,
        opacity: isAvailable ? 1 : 0.7
      }}
    >
      {isDuplicate && (
        <div style={{
          position: 'absolute',
          top: -6,
          right: -6,
          background: 'var(--accent-orange)',
          color: '#fff',
          fontSize: 10,
          padding: '2px 8px',
          borderRadius: 10,
          fontWeight: 600
        }}>
          重复
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <div style={{
          padding: 8,
          borderRadius: 8,
          background: isAvailable ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          border: `1px solid ${isAvailable ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
        }}>
          {isAvailable ? 
            <CheckCircle size={16} color="var(--accent-green)" /> : 
            <XCircle size={16} color="var(--accent-red)" />
          }
        </div>
        
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ 
            fontWeight: 600, 
            fontSize: 14, 
            marginBottom: 4,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {tool.name}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
            {tool.description || '无描述'}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {tool.tags?.map((tag, i) => (
              <span key={i} style={{
                fontSize: 10,
                padding: '2px 8px',
                background: 'var(--bg-tertiary)',
                borderRadius: 10,
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)'
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const ToolStatusGrid = ({ tools }) => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  const availableCount = tools.filter(t => t.status === 'available').length
  const unavailableCount = tools.filter(t => t.status !== 'available').length
  const duplicateCount = tools.filter(t => t.duplicate).length
  
  // 统计标签
  const allTags = [...new Set(tools.flatMap(t => t.tags || []))]
  const tagCount = allTags.length

  const filteredTools = tools.filter(tool => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'available' && tool.status === 'available') ||
                         (filter === 'unavailable' && tool.status !== 'available') ||
                         (filter === 'duplicate' && tool.duplicate)
    
    const matchesSearch = !searchTerm || 
                         tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesFilter && matchesSearch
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
            background: 'var(--accent-green)',
            borderRadius: 2
          }} />
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>工具状态</h2>
          <span style={{ 
            fontSize: 13, 
            color: 'var(--text-muted)',
            background: 'var(--bg-tertiary)',
            padding: '4px 12px',
            borderRadius: 20
          }}>
            {tools.length} 个工具
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            placeholder="搜索工具..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '6px 12px',
              background: 'var(--bg-tertiary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-primary)',
              fontSize: 13,
              width: 180,
              outline: 'none'
            }}
          />
          <button 
            className={`button ${filter === 'all' ? 'button-primary' : ''}`}
            onClick={() => setFilter('all')}
            style={{ fontSize: 12, padding: '6px 10px' }}
          >
            全部
          </button>
          <button 
            className={`button ${filter === 'available' ? 'button-primary' : ''}`}
            onClick={() => setFilter('available')}
            style={{ fontSize: 12, padding: '6px 10px' }}
          >
            可用 ({availableCount})
          </button>
          <button 
            className={`button ${filter === 'unavailable' ? 'button-primary' : ''}`}
            onClick={() => setFilter('unavailable')}
            style={{ fontSize: 12, padding: '6px 10px' }}
          >
            不可用 ({unavailableCount})
          </button>
          <button 
            className={`button ${filter === 'duplicate' ? 'button-primary' : ''}`}
            onClick={() => setFilter('duplicate')}
            style={{ fontSize: 12, padding: '6px 10px' }}
          >
            重复 ({duplicateCount})
          </button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid-4" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: 14 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>工具总数</div>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'JetBrains Mono' }}>{tools.length}</div>
        </div>
        <div className="card" style={{ padding: 14, borderLeft: '3px solid var(--accent-green)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>可用工具</div>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'JetBrains Mono', color: 'var(--accent-green)' }}>{availableCount}</div>
        </div>
        <div className="card" style={{ padding: 14, borderLeft: '3px solid var(--accent-red)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>不可用工具</div>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'JetBrains Mono', color: 'var(--accent-red)' }}>{unavailableCount}</div>
        </div>
        <div className="card" style={{ padding: 14, borderLeft: '3px solid var(--accent-orange)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>功能标签</div>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'JetBrains Mono', color: 'var(--accent-orange)' }}>{tagCount}</div>
        </div>
      </div>

      {/* 工具网格 */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 12,
        maxHeight: 500,
        overflowY: 'auto',
        padding: 4
      }}>
        {filteredTools.map((tool, index) => (
          <ToolCard key={tool.id} tool={tool} index={index} />
        ))}
      </div>

      {filteredTools.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: 40, 
          color: 'var(--text-muted)' 
        }}>
          没有匹配的工具
        </div>
      )}
    </div>
  )
}

export default ToolStatusGrid
