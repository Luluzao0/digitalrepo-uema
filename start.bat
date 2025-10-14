@echo off
echo.
echo ================================================
echo   UEMA Digital Repo - Expo Go Mode
echo ================================================
echo.

REM Verifica Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] Node.js nao encontrado. Instale Node.js 18+
    pause
    exit /b 1
)

echo [OK] Node.js instalado
node --version
echo.

REM Verifica se está na raiz
if not exist "package.json" (
    echo [X] Execute este script da raiz do projeto
    pause
    exit /b 1
)

REM Instala dependências se necessário
if not exist "node_modules" (
    echo [+] Instalando dependencias...
    call npm install
)

REM Menu
echo.
echo O que voce deseja iniciar?
echo.
echo 1) Backend (API)
echo 2) Web (React)
echo 3) Mobile (Expo Go)
echo 4) Mobile com Tunel (redes diferentes)
echo 5) Tudo (Backend + Web)
echo.

set /p choice="Escolha uma opcao (1-5): "

if "%choice%"=="1" (
    echo.
    echo [+] Iniciando Backend...
    echo [^>] API rodara em http://localhost:3001
    echo.
    cd apps\backend
    call npm install
    call npm start
) else if "%choice%"=="2" (
    echo.
    echo [+] Iniciando Web...
    echo [^>] Web rodara em http://localhost:5173
    echo.
    cd apps\web
    call npm install
    call npm run dev
) else if "%choice%"=="3" (
    echo.
    echo [+] Iniciando Mobile com Expo Go...
    echo [^>] Escaneie o QR Code com o Expo Go
    echo.
    echo DICA: Certifique-se de estar na mesma rede Wi-Fi
    echo.
    cd apps\mobile
    call npm install
    call npm start
) else if "%choice%"=="4" (
    echo.
    echo [+] Iniciando Mobile com Tunel...
    echo [^>] Use este modo se estiver em redes diferentes
    echo.
    cd apps\mobile
    call npm install
    call npm run start:tunnel
) else if "%choice%"=="5" (
    echo.
    echo [+] Iniciando Backend e Web...
    echo [^>] Backend: http://localhost:3001
    echo [^>] Web: http://localhost:5173
    echo.
    call npm run dev:all
) else (
    echo [X] Opcao invalida
    pause
    exit /b 1
)
