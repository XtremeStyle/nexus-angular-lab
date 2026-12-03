# Verificación de la edición de entrega / V7

## Evidencia obtenida

| Comprobación | Resultado | Alcance |
|---|---|---|
| Inspección de los cinco ejercicios | Implementados | Código fuente; no es una nota ni prueba del navegador. |
| `NODE_PATH="$(npm root -g)" npm test` | 37 comprobaciones de estructura/lógica aprobadas + suite de lockfile aprobada | Node 22.16.0, TypeScript global 5.8.3, primitivas Angular simuladas; lockfile sintético solo para pruebas. |
| Comprobación estricta de TypeScript | Aprobada de forma aislada | Declaraciones Angular simuladas, TypeScript 5.8.3, `noEmit`, `importHelpers` desactivado solo en configuración temporal por falta de tslib. No valida plantillas ni el compilador Angular. |
| Acceso a npm y al lockfile original | Bloqueado | curl: `Could not resolve host` para registry.npmjs.org y raw.githubusercontent.com. |
| `npm run build` | Pendiente / no ejecutable | `sh: 1: ng: not found`; no están instaladas las dependencias. |
| `npm start`, navegador real, OpenCode | Pendiente | Ejecutar en el equipo del estudiante. |

El alumno confirmó que una versión anterior funcionaba, pero eso no acredita esta versión. Angular 17.3 no tiene compatibilidad oficial con Node 22: ejecutar la validación real con Node 20.x desde 20.9, o Node 18.x desde 18.13. Mantener Angular 17.3 y TypeScript 5.4 del proyecto base. No usar el historial de versiones anteriores como evidencia de V7.

## Puerta de entrega (obligatoria antes de afirmar que funciona)

- [ ] Confirmar Node compatible (`node -v`) y npm (`npm -v`).
- [ ] Recuperar el lockfile original (`npm run lock:base`) o importar el original descargado; si no es posible, `npm install` y conservar su lockfile. No sobrescribir uno existente sin revisarlo.
- [ ] Ejecutar `npm ci` con el lockfile, conservar salida y verificar `npm ls --depth=0`.
- [ ] Ejecutar `npm run verify:delivery`; las pruebas y la compilación deben terminar con código 0.
- [ ] Ejecutar `npm start`; abrir http://localhost:4200 y comprobar consola del navegador sin errores de la aplicación.
- [ ] Completar las cinco pruebas de la tabla inferior sobre la aplicación Angular real.
- [ ] Revisar móvil, teclado y modo Exponer. Confirmar autoría y formato de entrega con el estudiante.

## Pruebas de la consigna

| # | Acción | Resultado esperado | Estado |
|---|---|---|---|
| 1 | Inspeccionar AppComponent y SaludoComponent | TS/HTML/CSS independientes; `templateUrl` y `styleUrl`; compilación aprobada | Pendiente de compilación |
| 2 | Escribir un título, vaciarlo y volver a escribir | Encabezado se actualiza inmediatamente, sin recarga; alternativa cuando está vacío | Pendiente de navegador |
| 3 | Inspeccionar la lista y alternar HTML y Angular | Cuatro filas iniciales desde el arreglo; cambia total activo y estado; volver a activar restaura | Pendiente de navegador |
| 4 | Energizar 3 veces, luego hasta 11, y reiniciar | Incremento exacto +1, mensaje desde 3, medidor saturado desde 10 pero contador sigue, reinicio a 0 | Pendiente de navegador |
| 5 | Cambiar entre los cuatro ambientes, inspeccionar `--lab-bg` | Cambia el fondo realmente; valores coherentes con el padre y el selector | Pendiente de navegador |

## Regresión visual y complementos

- [ ] Inicio limpio con cuatro controles prácticos, sin consola/logros/misiones visibles. El título largo no desborda.
- [ ] Revisar anchos 320, 390, 768 y 1440 px: sin desbordamiento horizontal global; botones y menú accesibles.
- [ ] Recorrer con Tab/Enter, cerrar Más con Escape, comprobar foco de Guía y los enlaces a controles, contraste y reducción de movimiento del sistema y de Preferencias.
- [ ] Exponer oculta vistas avanzadas y cuestionario, muestra anotaciones 02–05; Guía contiene los seis archivos de la lección 01. No se pierde el estado al navegar.
- [ ] Más > Preferencias: Cambiar título incluye hora; guardar y recargar recupera título/tema, no el progreso; borrar guardado permite volver a valores originales tras recargar.
- [ ] Consola: `help`, `charge`, `reset`, `theme matrix`, `module html`, `name ORBITA`, `mission`, `clear`; comandos inválidos no ejecutan acciones externas. Verificar historial y bitácora.
- [ ] Misiones: solo se completan al escribir otro nombre, alcanzar tres pulsos, alternar un módulo, reiniciar con energía y cambiar tema. No se completan navegando ni repitiendo la misma opción.
- [ ] Telemetría: máximo doce valores, incluido cero al reiniciar; pico correcto. Nueve logros sin duplicados; cinco clics en insignia descubren café; `42` desbloquea respuesta universal.
- [ ] Cuestionario: corregir respuestas y reiniciar; comprobar puntuación. Descargar informe TXT con estado real, no certificación. Nueva misión pide confirmación, reinicia progreso y conserva título/tema.

## Registro para OpenCode

Anotar en `docs/RESULTADO_LOCAL.md` fecha, entorno, comando, código de salida, pruebas efectivamente realizadas, incidencias, cambios y pendientes. No marcar los puntos anteriores sin evidencia. Si hay un bloqueo, registrar el error real; no atribuir un resultado correcto a pruebas que no se ejecutaron.
