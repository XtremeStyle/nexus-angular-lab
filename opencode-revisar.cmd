@echo off
setlocal
cd /d "%~dp0"
where opencode >nul 2>nul
if errorlevel 1 (
  echo OpenCode no esta instalado o no aparece en PATH. Consulta docs\OPENCODE.md.
  exit /b 1
)
call opencode run "Lee AGENTS.md, README.md, docs/OPENCODE.md, docs/ENTREGA.md y docs/VERIFICACION.md. Ejecuta la cola de cierre V7, recupera el lockfile, instala y compila con Node compatible, verifica los cinco ejercicios en navegador real y corrige solo fallos demostrables. Registra evidencia en docs/RESULTADO_LOCAL.md. No cambies Angular, no agregues funciones y no publiques."
exit /b %errorlevel%
