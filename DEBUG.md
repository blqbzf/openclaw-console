# OpenClaw Console 调试指南

## 当前问题诊断

### 症状
点击"解决"按钮没有反应

### 可能原因
1. ✅ 后端 API 正常（已验证）
2. ✅ 前端代码逻辑正确
3. ⚠️  可能是数据解析或显示问题

## 调试步骤

### 1. 打开调试页面
```bash
open /Users/mac/.openclaw/workspace-houtu/openclaw-console/test-frontend.html
```

### 2. 测试 API 调用
点击以下按钮：
- "加载会话数据" - 查看是否正确解析重复会话和缓存异常
- "测试重复会话解决" - 测试 API 是否真的被调用
- "测试缓存异常解决" - 测试缓存异常 API
- "测试 Gateway 状态" - 验证后端连接

### 3. 检查浏览器控制台
打开 http://localhost:3002，按 F12 打开开发者工具：
- **Console 标签页** - 查看 JavaScript 错误
- **Network 标签页** - 查看网络请求是否发送

### 4. 手动测试 API
```bash
# 测试重复会话解决
curl -X POST http://localhost:3003/api/sessions/resolve-duplicate \
  -H "Content-Type: application/json" \
  -d '{"sessionName":"test","botName":"houtu"}'

# 测试缓存异常解决
curl -X POST http://localhost:3003/api/sessions/resolve-cache \
  -H "Content-Type: application/json" \
  -d '{"sessionName":"test","botName":"houtu"}'
```

## 常见问题

### Q: 点击按钮后什么都没发生
**A:** 检查浏览器控制台是否有 JavaScript 错误

### Q: 显示"网络错误: Failed to fetch"
**A:**
1. 确认后端服务正在运行：`curl http://localhost:3003/api/status`
2. 检查 CORS 配置
3. 查看后端日志：`tail -f /tmp/server.log`

### Q: API 返回成功但界面没更新
**A:**
1. 检查 `fetchSystemStatus()` 是否被调用
2. 查看命令输出区是否显示"数据已刷新"
3. 手动刷新页面

## 验证数据

### 检查是否有重复会话
```bash
curl -s http://localhost:3003/api/sessions | jq '
  .sessions.recent | group_by(.agentId) | map(select(length > 1))
'
```

### 检查是否有缓存异常
```bash
curl -s http://localhost:3003/api/sessions | jq '
  .sessions.recent[] | select(.cacheRead > .totalTokens) | {agent: .agentId, cacheRead, totalTokens}
'
```

## 日志查看

### 后端日志
```bash
tail -f /tmp/server.log
```

### 前端日志
浏览器控制台 → Console 标签页

## 服务管理

### 重启服务
```bash
cd /Users/mac/.openclaw/workspace-houtu/openclaw-console
pkill -f "vite" && pkill -f "server.js"
node server.js > /tmp/server.log 2>&1 &
npm run dev > /tmp/vite.log 2>&1 &
```

### 查看服务状态
```bash
ps aux | grep -E "vite|server.js"
```

## 下一步

如果以上调试都无法解决问题，请提供：
1. 浏览器控制台的完整错误信息
2. Network 标签页中的请求详情
3. 后端日志 `/tmp/server.log` 的最后 20 行
