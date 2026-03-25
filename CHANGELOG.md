# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-03-26

### Added
- 🎉 Initial release of OpenClaw Console
- ✅ Real-time bot status monitoring
  - Display bot name, model, context usage, cache hit rate
  - Sort by name, usage, or risk level
  - Color-coded risk indicators (safe/warning/danger)
- ✅ Session management
  - Duplicate session detection
  - Cache anomaly detection (>100% cache usage)
  - One-click resolution buttons
- ✅ Quick actions panel
  - View system status
  - Gateway status check
  - Diagnostic tools
  - Log viewer
  - Gateway restart (with confirmation)
- ✅ Tool status grid
  - Search and filter tools
  - Show available/unavailable status
  - Detect duplicate tool functions
  - Tag-based filtering
- ✅ Data input modes
  - Text mode (paste openclaw status output)
  - JSON mode (structured data)
  - File upload support
- ✅ Auto-refresh support (30s interval)
- ✅ Dark theme with modern UI
- ✅ Responsive layout

### Technical Details
- React 18 with Vite 4
- Framer Motion for animations
- Lucide React for icons
- Express backend API
- CORS enabled
- Real-time command execution

### API Endpoints
- `GET  /api/sessions` - Get all sessions (JSON)
- `POST /api/sessions/resolve-duplicate` - Resolve duplicate sessions
- `POST /api/sessions/resolve-cache` - Resolve cache anomalies
- `GET  /api/status` - System status
- `GET  /api/gateway/status` - Gateway status
- `POST /api/gateway/restart` - Restart gateway
- `GET  /api/doctor` - Diagnostic check
- `GET  /api/logs` - View logs
- `POST /api/execute` - Execute openclaw commands

### Known Issues
- None at this time

### Security
- API only allows openclaw commands
- No authentication required (localhost only)
- CORS enabled for local development

---

## Future Roadmap

### [1.1.0] - Planned
- WebSocket support for real-time logs
- Authentication system
- Multi-server support
- Custom themes
- Export reports

### [1.2.0] - Planned
- Historical data charts
- Alert system
- Batch operations
- Plugin system
