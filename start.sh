#!/bin/bash

# OpenClaw Console 一键启动脚本

echo "🦞 启动 OpenClaw Console..."

# 检查是否已经在运行
if lsof -ti:3003 > /dev/null 2>&1; then
    echo "⚠️  后端服务器已在运行 (端口 3003)"
else
    echo "📦 启动后端服务器..."
    node server.js > /tmp/openclaw-server.log 2>&1 &
    sleep 2
    echo "✅ 后端服务器已启动"
fi

if lsof -ti:3001 > /dev/null 2>&1; then
    echo "⚠️  前端服务器已在运行 (端口 3001)"
else
    echo "🎨 启动前端开发服务器..."
    npm run dev > /tmp/openclaw-frontend.log 2>&1 &
    sleep 3
    echo "✅ 前端服务器已启动"
fi

echo ""
echo "🎉 OpenClaw Console 已启动！"
echo ""
echo "📊 前端界面: http://localhost:3001"
echo "🔧 后端 API: http://localhost:3003/api"
echo ""
echo "💡 提示: 首次访问可能需要刷新页面"
