# Arquivo: start-slt.ps1
Write-Host '🔧 Baixando e iniciando SteamFN SLT Proxy...'
Write-Host '🚀 Aguarde...'

# Verifica se Node.js existe
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host '❌ Node.js não encontrado. Baixando...'
    Start-Process "https://nodejs.org/dist/v20.9.0/node-v20.9.0-x64.msi" -Wait
    # Reinicie o PowerShell aqui para reconhecer o Node
}

# Baixa o proxy remoto
try {
    Invoke-WebRequest -Uri "https://raw.githubusercontent.com/seuuser/slt-proxy/main/steam-slt-proxy.js" -OutFile "$HOME\steam-slt-proxy.js" -UseBasicParsing
} catch {
    Write-Host '❌ Erro ao baixar o proxy. Use modo offline: https://github.com/seuuser/slt-proxy'
    exit 1
}

# Abre o servidor em segundo plano
Start-Process -FilePath "node" -ArgumentList "$HOME\steam-slt-proxy.js" -WindowStyle Hidden

Start-Sleep -Seconds 2
Write-Host '✅ Proxy iniciado!'
Write-Host '👉 Agora você pode ativar uma key na Steam. Ela já está interceptando.'
