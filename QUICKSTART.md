# 其他 Bot 快速使用指南

## 🎯 3分钟快速开始

### 场景1：OpenClaw Console（监控 OpenClaw Bot）

```bash
# 1. 克隆仓库
cd ~/.openclaw/workspace-houtu
git clone https://github.com/blqbzf/openclaw-console.git
cd openclaw-console

# 2. 安装依赖
npm install

# 3. 启动服务
./start.sh

# 4. 访问界面
# 打开浏览器访问 http://localhost:3002
```

**完成！** 现在你可以在界面上看到所有 Bot 的状态，点击"解决"按钮修复问题。

---

### 场景2：WoW Server Monitor（监控魔兽私服）

```bash
# 1. 克隆到 OpenClaw Skills 目录
cd ~/.openclaw/skills
git clone https://github.com/blqbzf/wow-server-monitor.git
cd wow-server-monitor

# 2. 安装依赖
npm install

# 3. 生成配置（交互式）
node scripts/generate-config.js
# 按提示输入服务器信息

# 4. 启动监控
npm start

# 5. 在 OpenClaw 中使用
# 在任意 OpenClaw Bot 中说："监控 WoW 服务器状态"
```

**完成！** 现在 OpenClaw 可以监控你的魔兽私服了。

---

## 📋 配置对照表

### OpenClaw Console 配置

**不需要修改任何配置！** 
- ✅ 自动连接到本地 OpenClaw
- ✅ 自动读取 `openclaw status` 数据
- ✅ 自动执行运维命令

### WoW Server Monitor 配置

**必须修改：**

```json
{
  "server": {
    "host": "改你的服务器IP",
    "ssh_user": "改你的SSH用户",
    "ssh_key": "改你的密钥路径"
  },
  "database": {
    "user": "改你的数据库用户",
    "password": "改你的数据库密码"
  }
}
```

**可选修改：**
```json
{
  "alerts": {
    "discord_webhook": "你的Discord Webhook",
    "telegram_bot_token": "你的Telegram Bot Token"
  }
}
```

---

## 🚀 一键配置脚本

### OpenClaw Console - 一键启动

```bash
curl -fsSL https://raw.githubusercontent.com/blqbzf/openclaw-console/main/start.sh | bash
```

### WoW Server Monitor - 一键配置

```bash
curl -fsSL https://raw.githubusercontent.com/blqbzf/wow-server-monitor/main/scripts/quick-start.sh | bash
```

---

## 🔧 通过 OpenClaw 使用

### OpenClaw Console

在任意 OpenClaw Bot 中说：
- "打开控制台"
- "查看 Bot 状态"
- "监控 OpenClaw"

### WoW Server Monitor

在任意 OpenClaw Bot 中说：
- "监控 WoW 服务器"
- "查看私服状态"
- "检测异常玩家"
- "重启 WoW 服务器"

---

## 📱 Telegram Bot 集成示例

```javascript
// 在你的 Telegram Bot 中
const { WoWServerMonitor } = require('wow-server-monitor')

bot.onText(/\/wow_status/, async (msg) => {
  const monitor = new WoWServerMonitor(config)
  await monitor.init()
  
  const status = await monitor.getServerStatus()
  
  bot.sendMessage(msg.chat.id, `
🎮 WoW 服务器状态:
在线玩家: ${status.players.online}/${status.players.max}
CPU: ${status.performance.cpu}%
内存: ${status.performance.memory} MB
运行时间: ${status.uptime}
  `)
  
  await monitor.close()
})
```

---

## 🌐 Web Dashboard 集成示例

```javascript
// 在你的 Web 应用中
import WoWServerMonitor from 'wow-server-monitor'

app.get('/api/wow/status', async (req, res) => {
  const monitor = new WoWServerMonitor(config)
  await monitor.init()
  
  const status = await monitor.getServerStatus()
  const anomalies = await monitor.detectAnomalies()
  
  res.json({ status, anomalies })
  
  await monitor.close()
})
```

---

## 🐳 Docker 部署示例

### OpenClaw Console

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001 3003
CMD ["./start.sh"]
```

```bash
docker build -t openclaw-console .
docker run -p 3001:3001 -p 3003:3003 openclaw-console
```

### WoW Server Monitor

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]
```

```bash
docker build -t wow-monitor .
docker run -v $(pwd)/config:/app/config wow-monitor
```

---

## ☸️ Kubernetes 部署示例

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: openclaw-console
spec:
  replicas: 1
  selector:
    matchLabels:
      app: openclaw-console
  template:
    metadata:
      labels:
        app: openclaw-console
    spec:
      containers:
      - name: console
        image: openclaw-console:latest
        ports:
        - containerPort: 3001
        - containerPort: 3003
```

---

## 📊 监控多个服务器

### OpenClaw Console

默认监控本地 OpenClaw，无需配置。

### WoW Server Monitor

创建多个配置文件：

```bash
# 服务器1
cp config/config.json config/server1.json

# 服务器2
cp config/config.json config/server2.json

# 启动多个监控
CONFIG_FILE=config/server1.json npm start &
CONFIG_FILE=config/server2.json npm start &
```

---

## 🔄 自动化运维示例

### Cron 定时检查

```bash
# 每5分钟检查一次
*/5 * * * * cd ~/.openclaw/skills/wow-server-monitor && npm start >> logs/cron.log 2>&1
```

### Systemd 服务

```ini
[Unit]
Description=WoW Server Monitor
After=network.target

[Service]
Type=simple
User=openclaw
WorkingDirectory=/home/openclaw/.openclaw/skills/wow-server-monitor
ExecStart=/usr/bin/npm start
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```bash
systemctl enable wow-monitor
systemctl start wow-monitor
```

---

## 🎨 自定义主题

### OpenClaw Console

修改 `src/styles/global.css`:

```css
:root {
  --accent-blue: #00d4ff;    /* 主色调 */
  --accent-purple: #8b5cf6;  /* 辅助色 */
  --bg-primary: #0a0e1a;     /* 背景色 */
}
```

### WoW Server Monitor

修改告警消息格式：

```javascript
// 在 src/monitor.js 中
const ALERT_MESSAGE = {
  speed_hack: `🚨 检测到速度异常: {player}`,
  level_abuse: `⚠️ 检测到等级异常: {player}`,
  gold_dup: `💰 检测到金币异常: {player}`
}
```

---

## 📝 常见使用场景

### 场景1：每日巡检

```bash
# 早上9点自动检查
0 9 * * * cd ~/.openclaw/skills/wow-server-monitor && npm start | mail -s "WoW服务器日报" admin@example.com
```

### 场景2：紧急重启

```bash
# 通过 OpenClaw Bot
你: "重启 WoW 服务器"
Bot: "⚠️ 确认重启？将影响 127 个在线玩家"
你: "确认"
Bot: "✅ 服务器已重启，耗时 25 秒"
```

### 场景3：异常告警

```bash
# 自动检测到异常并告警
Bot: 🚨 异常告警
检测到: Player123 使用速度外挂
位置: Stormwind City
速度: 45.0 (正常: 7.0)
建议: 立即踢出
[踢出] [封禁] [观察]
```

---

## 🆘 故障排查

### OpenClaw Console 无法访问

```bash
# 检查服务
curl http://localhost:3003/api/status

# 检查日志
tail -f /tmp/server.log
```

### WoW Server Monitor 连接失败

```bash
# 测试 SSH 连接
ssh -i ~/.ssh/wow-monitor root@your-server

# 测试数据库连接
mysql -h your-server -u monitor -p
```

---

## 📞 获取帮助

- GitHub Issues: 
  - https://github.com/blqbzf/openclaw-console/issues
  - https://github.com/blqbzf/wow-server-monitor/issues
- 文档:
  - README.md - 快速开始
  - ARCHITECTURE.md - 架构原理
  - CONFIGURATION.md - 完整配置

---

**文档版本:** 1.0.0  
**最后更新:** 2026-03-26  
**作者:** Fangqu Yang & Claude
