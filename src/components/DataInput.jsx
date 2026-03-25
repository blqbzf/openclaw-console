import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Code, Upload, RefreshCw } from 'lucide-react'

const DataInput = ({ onTextSubmit, onJsonSubmit }) => {
  const [mode, setMode] = useState('text')
  const [textContent, setTextContent] = useState('')
  const [jsonContent, setJsonContent] = useState('')

  const handleTextSubmit = () => {
    if (textContent.trim() && onTextSubmit) {
      onTextSubmit(textContent)
    }
  }

  const handleJsonSubmit = () => {
    try {
      const data = JSON.parse(jsonContent)
      if (onJsonSubmit) {
        onJsonSubmit(data)
      }
    } catch (e) {
      alert('JSON 格式错误: ' + e.message)
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target.result
        if (file.name.endsWith('.json')) {
          setJsonContent(content)
          setMode('json')
        } else {
          setTextContent(content)
          setMode('text')
        }
      }
      reader.readAsText(file)
    }
  }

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
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>数据输入</h2>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button 
            className={`button ${mode === 'text' ? 'button-primary' : ''}`}
            onClick={() => setMode('text')}
            style={{ fontSize: 13, padding: '6px 12px' }}
          >
            <FileText size={14} />
            文本模式
          </button>
          <button 
            className={`button ${mode === 'json' ? 'button-primary' : ''}`}
            onClick={() => setMode('json')}
            style={{ fontSize: 13, padding: '6px 12px' }}
          >
            <Code size={14} />
            JSON 模式
          </button>
          <label className="button" style={{ fontSize: 13, padding: '6px 12px', cursor: 'pointer' }}>
            <Upload size={14} />
            上传文件
            <input 
              type="file" 
              accept=".txt,.json,.log"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        {mode === 'text' ? (
          <>
            <div style={{ 
              marginBottom: 12, 
              color: 'var(--text-secondary)', 
              fontSize: 13 
            }}>
              粘贴 <code style={{ 
                background: 'var(--bg-tertiary)', 
                padding: '2px 6px', 
                borderRadius: 4 
              }}>openclaw status</code> 的输出文本
            </div>
            <textarea
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="粘贴 openclaw status 输出..."
              style={{
                width: '100%',
                height: 200,
                padding: 14,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 13,
                resize: 'vertical',
                outline: 'none'
              }}
            />
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="button button-primary"
                onClick={handleTextSubmit}
                disabled={!textContent.trim()}
              >
                <RefreshCw size={14} />
                解析数据
              </button>
            </div>
          </>
        ) : (
          <>
            <div style={{ 
              marginBottom: 12, 
              color: 'var(--text-secondary)', 
              fontSize: 13 
            }}>
              输入或粘贴结构化 JSON 数据
            </div>
            <textarea
              value={jsonContent}
              onChange={(e) => setJsonContent(e.target.value)}
              placeholder={'{\n  "bots": [],\n  "tools": [],\n  "sessions": []\n}'}
              style={{
                width: '100%',
                height: 200,
                padding: 14,
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: 13,
                resize: 'vertical',
                outline: 'none'
              }}
            />
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="button button-primary"
                onClick={handleJsonSubmit}
                disabled={!jsonContent.trim()}
              >
                <RefreshCw size={14} />
                加载 JSON
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default DataInput
