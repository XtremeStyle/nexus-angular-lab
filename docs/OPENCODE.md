# Cierre con OpenCode

Esta es la edición académica V7; no se solicita otra fase de funcionalidades ni un rediseño. Usar la instalación de OpenCode ya configurada en el equipo del operador. No publicar, desplegar ni cambiar versiones de Angular sin autorización.

## Arranque

En Linux/Omarchy, desde la carpeta del proyecto:

```bash
nvm use 20 # solo si nvm y Node 20 ya están instalados
bash opencode-revisar.sh
```

En Windows, usa Node 20 y ejecuta `opencode-revisar.cmd` desde la carpeta. Si OpenCode no está en PATH, abre el agente desde tu instalación existente y copia la tarea del lanzador. No compartas claves, tokens ni configuraciones privadas.

## Cola de cierre

1. Lee README.md, AGENTS.md y docs/VERIFICACION.md. Comprueba Node compatible, conserva una copia/commit de referencia y verifica el proyecto original enlazado. No cambies el diseño por preferencia propia.
2. Recupera el lockfile original con `npm run lock:base` si aún no existe. El script solo adapta metadatos si las dependencias coinciden. Si no se puede recuperar, usa la alternativa documentada y conserva el archivo generado. Ejecuta `npm ci` si hay lockfile válido.
3. Ejecuta `npm run verify:delivery` y registra las salidas. Corrige exclusivamente errores reproducibles o defectos demostrables, sin debilitar TypeScript estricto ni las pruebas. Si aparece una alerta de dependencias, documenta el alcance; no uses `npm audit fix --force` ni migres Angular.
4. Ejecuta `npm start` y verifica la aplicación en un navegador real. Recorre todos los ejercicios de la tabla de VERIFICACION.md. Prueba 320/390/768/1440 px, teclado y Exponer. Si no tienes acceso a un navegador real, deja esos puntos pendientes.
5. Comprueba que los complementos siguen funcionando y que la interfaz inicial conserva su simplicidad. Repite las pruebas tras cualquier corrección.
6. Escribe `docs/RESULTADO_LOCAL.md` con evidencias, cambios, pruebas pendientes y veredicto. Confirma el nombre del autor y grupo con el operador si no están verificados; no los inventes. No anuncies una calificación ni aprobación final sin respaldo.

El objetivo es obtener una instalación reproducible, cinco ejercicios funcionales, una presentación clara y un repositorio académico limpio. No hagas commits remotos ni publiques nada sin autorización.
