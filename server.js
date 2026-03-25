#!/usr/bin/env node
/**
 * OpenClaw Console Backend Server
 * 提供命令执行和会话管理 API
 */

const express = require('express');
const cors = require('cors');
const { exec } = require('child_process');

const app = express();
const PORT = 3003;

app.use(cors());
app.use(express.json());

// 执行 shell 命令的辅助函数
function executeCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, { maxBuffer: 1024 * 1024 * 10 }, (error, stdout, stderr) => {
      if (error) {
        resolve({
          success: false,
          error: error.message,
          stderr: stderr,
          stdout: stdout
        });
      } else {
        resolve({
          success: true,
          stdout: stdout,
          stderr: stderr
        });
      }
    });
  });
}

// API: 获取所有会话状态 (JSON格式)
app.get('/api/sessions', async (req, res) => {
  try {
    const result = await executeCommand('openclaw status --all-agents --json');
    if (result.success) {
      const data = JSON.parse(result.stdout);
      res.json(data);
    } else {
      res.status(500).json(result);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 解决重复会话
app.post('/api/sessions/resolve-duplicate', async (req, res) => {
  const { sessionName, botName } = req.body;
  
  try {
    const result = await executeCommand(
      `openclaw sessions cleanup --enforce --all-agents`
    );
    
    res.json({
      success: result.success,
      message: result.success ? `已清理重复会话: ${sessionName}` : `清理失败: ${result.error}`,
      details: result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 解决缓存异常
app.post('/api/sessions/resolve-cache', async (req, res) => {
  const { sessionName, botName } = req.body;
  
  try {
    const result = await executeCommand(
      `openclaw sessions cleanup --enforce --fix-missing --all-agents`
    );
    
    res.json({
      success: result.success,
      message: result.success ? `已重置缓存异常: ${sessionName}` : `重置失败: ${result.error}`,
      details: result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 执行任意 OpenClaw 命令
app.post('/api/execute', async (req, res) => {
  const { command } = req.body;
  
  // 安全检查：只允许 openclaw 命令
  if (!command.startsWith('openclaw ')) {
    return res.status(400).json({ 
      error: '只允许执行 openclaw 命令' 
    });
  }
  
  try {
    const result = await executeCommand(command);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 获取系统状态
app.get('/api/status', async (req, res) => {
  try {
    const result = await executeCommand('openclaw status');
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: Gateway 状态
app.get('/api/gateway/status', async (req, res) => {
  try {
    const result = await executeCommand('openclaw gateway status');
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 重启 Gateway
app.post('/api/gateway/restart', async (req, res) => {
  try {
    const result = await executeCommand('openclaw gateway restart');
    res.json({
      success: result.success,
      message: result.success ? 'Gateway 已重启' : `重启失败: ${result.error}`,
      details: result
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 诊断检查
app.get('/api/doctor', async (req, res) => {
  try {
    const result = await executeCommand('openclaw doctor');
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// API: 获取日志
app.get('/api/logs', async (req, res) => {
  try {
    const lines = req.query.lines || 100;
    const result = await executeCommand(`openclaw logs --lines ${lines}`);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🦞 OpenClaw Console Backend running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   GET  /api/sessions - 获取会话列表 (JSON)`);
  console.log(`   GET  /api/status - 系统状态`);
  console.log(`   POST /api/sessions/resolve-duplicate - 解决重复会话`);
  console.log(`   POST /api/sessions/resolve-cache - 解决缓存异常`);
  console.log(`   POST /api/execute - 执行命令`);
  console.log(`   GET  /api/gateway/status - Gateway 状态`);
  console.log(`   POST /api/gateway/restart - 重启 Gateway`);
  console.log(`   GET  /api/doctor - 诊断检查`);
  console.log(`   GET  /api/logs - 查看日志`);
});
