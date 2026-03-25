# OpenClaw Console 🦞

> A modern web-based management console for OpenClaw multi-bot systems

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/React-18.2-61dafb)
![Vite](https://img.shields.io/badge/Vite-4.4-646cff)

## 📸 Screenshots

```
┌─────────────────────────────────────────────────────┐
│  🦞 OpenClaw Console - Multi-Bot Management Panel    │
├─────────────────────────────────────────────────────┤
│  📊 Overview Statistics                              │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐   │
│  │Token│ │Ctx│ │Avg│ │Risk│ │Tool│ │Avail│ │Bad│ │Dup│  │
│  └───┘ └───┘ └───┘ └───┘ └───┘ └───┘ └───┘ └───┘   │
├─────────────────────────────────────────────────────┤
│  🤖 Bot Status                                       │
│  ┌───────────────────────────────────────────────┐  │
│  │ houtu    │ ████████░░ 80% │ glm-5 │ 2m ago  │  │
│  │ blqbzf   │ ██████░░░░ 60% │ glm-5 │ 5m ago  │  │
│  └───────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────┤
│  🎯 Session Issues         │  🔧 Tool Status         │
│  ┌─────────────────────┐  │  ┌──────────────────┐  │
│  │ Duplicate Session   │  │  │ read      ✅     │  │
│  │ eer: 5 sessions     │  │  │ write     ✅     │  │
│  │ [🔴 Resolve]        │  │  │ exec      ✅     │  │
│  ├─────────────────────┤  │  │ web_search✅     │  │
│  │ Cache Anomaly       │  │  └──────────────────┘  │
│  │ eer: 507% cached    │  │                         │
│  │ [🔴 Resolve]        │  │                         │
│  └─────────────────────┘  │                         │
└─────────────────────────────────────────────────────┘
```

## ✨ Features

### 📊 Real-time Monitoring
- Bot status with context usage
- Cache hit rate tracking
- Risk level indicators
- Last active time

### 🔧 Session Management
- **Duplicate Detection**: Identify bots with multiple active sessions
- **Cache Anomalies**: Detect abnormal cache usage (>100%)
- **One-Click Resolution**: Fix issues with a single button

### ⚡ Quick Actions
- System status check
- Gateway management
- Diagnostic tools
- Log viewer
- Command execution

### 🛠️ Tool Status Grid
- Available/unavailable tool tracking
- Duplicate function detection
- Search and filter support
- Tag-based organization

### 🎨 Modern UI
- Dark theme
- Responsive layout
- Smooth animations
- Intuitive design

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16.0.0
- npm or yarn
- OpenClaw installed and configured

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd openclaw-console

# Install dependencies
npm install

# Start development server
npm start
```

### Access the Console

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:3003/api

## 📖 Usage

### 1. View Bot Status

The overview shows:
- Total tokens used
- Context capacity
- Average context usage
- High-risk bots
- Tool statistics

### 2. Resolve Session Issues

**Duplicate Sessions**:
1. Navigate to "Session Issues" panel
2. Click the 🔴 "Resolve" button
3. Confirm the action
4. Wait for cleanup to complete

**Cache Anomalies**:
1. Navigate to "Session Issues" panel
2. Click the 🔴 "Resolve" button
3. Confirm the action
4. Wait for cache reset

### 3. Quick Actions

Use the quick action buttons to:
- Check system status
- View gateway status
- Run diagnostics
- View logs
- Restart gateway

### 4. Tool Management

The tool grid shows:
- Available tools (✅)
- Unavailable tools (❌)
- Duplicate functions (marked with badge)

Use search and filters to find specific tools.

## 🔌 API Endpoints

### Sessions
```bash
# Get all sessions
GET /api/sessions

# Resolve duplicate sessions
POST /api/sessions/resolve-duplicate
Body: { "sessionName": "...", "botName": "..." }

# Resolve cache anomalies
POST /api/sessions/resolve-cache
Body: { "sessionName": "...", "botName": "..." }
```

### System
```bash
# Get system status
GET /api/status

# Get gateway status
GET /api/gateway/status

# Restart gateway
POST /api/gateway/restart

# Run diagnostics
GET /api/doctor

# View logs
GET /api/logs?lines=100

# Execute command
POST /api/execute
Body: { "command": "openclaw status" }
```

## 🛠️ Development

### Project Structure

```
openclaw-console/
├── src/
│   ├── components/         # React components
│   │   ├── OverviewCards.jsx
│   │   ├── BotStatusList.jsx
│   │   ├── SessionRankings.jsx
│   │   ├── ToolStatusGrid.jsx
│   │   ├── QuickActions.jsx
│   │   └── DataInput.jsx
│   ├── utils/             # Utility functions
│   │   └── parser.js      # Data parsing
│   ├── styles/            # CSS styles
│   │   └── global.css
│   ├── App.jsx            # Main app
│   └── main.jsx           # Entry point
├── server.js              # Backend API server
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── CHANGELOG.md           # Version history
└── README.md              # This file
```

### Build for Production

```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

### Environment Variables

Create a `.env` file:

```env
# Backend
PORT=3003

# Frontend
VITE_API_BASE=http://localhost:3003/api
```

## 📝 Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- OpenClaw - The underlying AI agent framework
- React - Frontend framework
- Vite - Build tool
- Framer Motion - Animation library
- Lucide - Icon library

## 📞 Support

- **Issues**: [GitHub Issues](your-repo-url/issues)
- **Discussions**: [GitHub Discussions](your-repo-url/discussions)
- **Documentation**: [Wiki](your-repo-url/wiki)

---

Made with ❤️ by [Your Name]
