#!/usr/bin/env bash
set -eu
cd -- "$(dirname -- "$0")"
if ! command -v opencode >/dev/null 2>&1; then
  printf '%s\n' 'OpenCode no esta instalado o no aparece en PATH. Consulta docs/OPENCODE.md.' >&2
  exit 1
fi
opencode run "Lee AGENTS.md, README.md, docs/OPENCODE.md, docs/ENTREGA.md y docs/VERIFICACION.md. Ejecuta la cola de cierre V7, recupera el lockfile, instala y compila con Node compatible, verifica los cinco ejercicios en navegador real y corrige solo fallos demostrables. Registra evidencia en docs/RESULTADO_LOCAL.md. No cambies Angular, no agregues funciones y no publiques."
