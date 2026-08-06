$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Start-Process -WindowStyle Hidden -FilePath 'node.exe' -ArgumentList 'src/server.mjs' -WorkingDirectory (Join-Path $root 'server')
Start-Process -WindowStyle Hidden -FilePath 'npm.cmd' -ArgumentList 'run','dev','--','--host','127.0.0.1','--port','5174' -WorkingDirectory (Join-Path $root 'web-app')
Start-Sleep -Seconds 3
Write-Host '前端: http://127.0.0.1:5174'
Write-Host '接口: http://127.0.0.1:5180/api/health'
Write-Host '测试账号: admin / admin123'
