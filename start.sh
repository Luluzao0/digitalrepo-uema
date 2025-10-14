#!/bin/bash

echo "🚀 Iniciando UEMA Digital Repo - Expo Go Mode"
echo ""

# Verifica se o Node está instalado
if ! command -v node &> /dev/null
then
    echo "❌ Node.js não encontrado. Por favor, instale Node.js 18+"
    exit 1
fi

echo "✅ Node.js $(node --version) encontrado"
echo ""

# Verifica se está na raiz do projeto
if [ ! -f "package.json" ]; then
    echo "❌ Execute este script da raiz do projeto"
    exit 1
fi

# Instala dependências se necessário
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependências..."
    npm install
fi

# Pergunta o que o usuário quer iniciar
echo "🎯 O que você deseja iniciar?"
echo ""
echo "1) Backend (API)"
echo "2) Web (React)"
echo "3) Mobile (Expo Go)"
echo "4) Mobile com Túnel (para redes diferentes)"
echo "5) Tudo (Backend + Web)"
echo ""
read -p "Escolha uma opção (1-5): " choice

case $choice in
    1)
        echo ""
        echo "🔧 Iniciando Backend..."
        echo "➡️  API rodará em http://localhost:3001"
        cd apps/backend && npm install && npm start
        ;;
    2)
        echo ""
        echo "🌐 Iniciando Web..."
        echo "➡️  Web rodará em http://localhost:5173"
        cd apps/web && npm install && npm run dev
        ;;
    3)
        echo ""
        echo "📱 Iniciando Mobile com Expo Go..."
        echo "➡️  Escaneie o QR Code com o Expo Go"
        echo ""
        cd apps/mobile && npm install && npm start
        ;;
    4)
        echo ""
        echo "📱 Iniciando Mobile com Túnel..."
        echo "➡️  Use este modo se estiver em redes diferentes"
        echo ""
        cd apps/mobile && npm install && npm run start:tunnel
        ;;
    5)
        echo ""
        echo "🚀 Iniciando Backend e Web..."
        echo "➡️  Backend: http://localhost:3001"
        echo "➡️  Web: http://localhost:5173"
        echo ""
        npm run dev:all
        ;;
    *)
        echo "❌ Opção inválida"
        exit 1
        ;;
esac
