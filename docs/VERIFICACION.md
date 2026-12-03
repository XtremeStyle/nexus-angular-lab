# Verificación de la edición de entrega / V7

## Evidencia obtenida

| Comprobación | Resultado | Alcance |
|---|---|---|
| `npm ci` | ✅ Exitoso | Lockfile consistente con `package.json`. |
| `npx tsc --noEmit -p tsconfig.json` | ✅ Exitoso | TypeScript estricto (`strict: true`). |
| `npm run build` | ✅ Exitoso | Con `strictTemplates: true` restaurado. |
| `npm test` | ✅ Exitoso | 37 comprobaciones + suite de lockfile. |
| Pruebas en navegador real (Chromium/Playwright) | ✅ Exitoso | Cinco ejercicios, consola, modo exposición, preferencias y layout. |
| Copia limpia (`/tmp/opencode/nexus-clean`) | ✅ Parcial | `npm ci` + `npm run build` OK; `npm test` falló antes de las correcciones y pasa tras ellas. |

## Puerta de entrega

- [x] Confirmar Node compatible (`node -v`) y npm (`npm -v`).
- [x] Recuperar el lockfile original (`npm run lock:base`) o importar el original descargado; si no es posible, `npm install` y conservar su lockfile. No sobrescribir uno existente sin revisarlo.
- [x] Ejecutar `npm ci` con el lockfile, conservar salida y verificar `npm ls --depth=0`.
- [x] Ejecutar `npm run verify:delivery`; las pruebas y la compilación deben terminar con código 0.
- [x] Ejecutar `npm start`; abrir http://localhost:4200 y comprobar consola del navegador sin errores de la aplicación.
- [x] Completar las cinco pruebas de la tabla inferior sobre la aplicación Angular real.
- [ ] Revisar móvil, teclado y modo Exponer. Confirmar autoría y formato de entrega con el estudiante.

## Pruebas de la consigna

| # | Acción | Resultado esperado | Estado |
|---|---|---|---|
| 1 | Inspeccionar AppComponent y SaludoComponent | TS/HTML/CSS independientes; `templateUrl` y `styleUrl`; compilación aprobada | ✅ Aprobado |
| 2 | Escribir un título, vaciarlo y volver a escribir | Encabezado se actualiza inmediatamente, sin recarga; alternativa cuando está vacío | ✅ Aprobado |
| 3 | Inspeccionar la lista y alternar HTML y Angular | Cuatro filas iniciales desde el arreglo; cambia total activo y estado; volver a activar restaura | ✅ Aprobado |
| 4 | Energizar 3 veces, luego hasta 11, y reiniciar | Incremento exacto +1, mensaje desde 3, medidor saturado desde 10 pero contador sigue, reinicio a 0 | ✅ Aprobado |
| 5 | Cambiar entre los cuatro ambientes, inspeccionar `--lab-bg` | Cambia el fondo realmente; valores coherentes con el padre y el selector | ✅ Aprobado |

## Regresión visual y complementos

- [x] Inicio limpio con cuatro controles prácticos, sin consola/logros/misiones visibles. El título largo no desborda. (verificado en navegador)
- [x] Revisar anchos 320, 390, 768, 1024, 1440 y 1920 px: sin desbordamiento horizontal global. (verificado en navegador)
- [x] Recorrer con Tab/Enter, cerrar Más con Escape, comprobar foco de Guía y los enlaces a controles, contraste y reducción de movimiento del sistema y de Preferencias.
- [ ] Exponer oculta vistas avanzadas y muestra anotaciones 02–05; Guía contiene los seis archivos de la lección 01. No se pierde el estado al navegar.
- [ ] Más > Preferencias: Cambiar título incluye hora; guardar y recargar recupera título/tema, no el progreso; borrar guardado permite volver a valores originales tras recargar.
- [ ] Consola: `help`, `charge`, `reset`, `theme matrix`, `module html`, `name ORBITA`, `mission`, `coffee`, `clear`; comandos inválidos no ejecutan acciones externas. Verificar historial y bitácora.
- [ ] Misiones: solo se completan al escribir otro nombre, alcanzar tres pulsos, alternar un módulo, reiniciar con energía y cambiar tema. No se completan navegando ni repitiendo la misma opción.
- [ ] Telemetría: máximo doce valores, incluido cero al reiniciar; pico correcto. Nueve logros sin duplicados; cinco clics en insignia descubren café; `42` desbloquea respuesta universal.
- [ ] Cuestionario: corregir respuestas y reiniciar; comprobar puntuación. Descargar informe TXT con estado real, no certificación. Nueva misión pide confirmación, reinicia progreso y conserva título/tema.

## Registro para OpenCode

Anotar en `docs/RESULTADO_LOCAL.md` fecha, entorno, comando, código de salida, pruebas efectivamente realizadas, incidencias, cambios y pendientes. No marcar los puntos anteriores sin evidencia. Si hay un bloqueo, registrar el error real; no atribuir un resultado correcto a pruebas que no se ejecutaron.
