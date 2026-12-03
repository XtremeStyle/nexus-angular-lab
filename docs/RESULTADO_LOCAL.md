# Resultado local — NEXUS Angular Lab V7 (cierre de auditoría y refinamiento)

Fecha: 2026-12-03 (cierre de auditoría) · 2026-12-03 (refinamiento final de presentación).
Proyecto: NEXUS Angular Lab / Órbita (derivado de https://github.com/danielamq/base_agular).

## Entorno

| Variable | Valor |
|---|---|
| OS | Linux (Hyprland/Omarchy) |
| Node.js | v26.8.2 (recomendado para la entrega: 20.x desde 20.9 o 18.x desde 18.13) |
| npm | 11.19.1 |
| Angular CLI | 17.3.17 |
| Angular | 17.3.12 |
| TypeScript | 5.4.5 |

## Comandos ejecutados y resultados

| # | Comando | Código de salida | Resultado |
|---|---|---|---|
| 1 | `npm ci` | 0 | OK. Lockfile consistente con `package.json`. |
| 2 | `npx tsc --noEmit -p tsconfig.json` | 0 | OK. TypeScript estricto (`strict: true`). |
| 3 | `npm run build` | 0 | OK. Con `strictTemplates: true`. |
| 4 | `npm test` | 0 | OK. 37 comprobaciones + suite de adaptación de lockfile. |
| 5 | `npm ci` + `npm run build` + `npm test` en copia limpia final | 0 / 0 / 0 | OK. |

## Evidencias funcionales

| # | Evidencia | Resultado |
|---|---|---|
| 1 | Compilación real de Angular (`ng build`) con `strictTemplates: true` | ✅ Exitosa, sin errores. |
| 2 | `tsc --noEmit` con `strict: true` | ✅ Sin errores. |
| 3 | `npm test` | ✅ 37 comprobaciones OK + suite lockfile OK. |
| 4 | Pruebas en navegador real (Chromium headless, Playwright) | ✅ Cinco ejercicios verificados; cero errores de consola. |
| 5 | `npm ci` reproducible | ✅ Exitosa. |

## Incidencias detectadas y corregidas

1. Error TS2339 por `@for` con `track $index` en el cuestionario: resuelto con clave de seguimiento válida (`track opcion`).
2. `strictTemplates` desactivado: restaurado a `true` (se corrigió la causa real).
3. `npm test` en fallo por import `CommonModule` innecesario: eliminado.

## Pruebas reales en navegador (resumen)

- Cinco ejercicios verificados; consola, modo exposición, preferencias y layout validados.
- Capturas regeneradas con la aplicación compilada (`dist/`) y Chromium real (laboratorio escritorio/móvil, Guía, modo exposición).

## Estado final

- TypeScript estricto: ✅ activo (`strict: true`, `strictTemplates: true`).
- Compilación: ✅ exitosa.
- Pruebas automatizadas: ✅ exitosas.
- Pruebas en navegador: ✅ exitosas.
- GitHub Actions: ✅ run `47208971372` (commit `854e80b`) concluído en `success` tras actualizar acciones a `@v5` (Node 24).
- Repositorio: ✅ público y accesible sin autenticación.

## Pendientes

- Revisión visual manual de capturas por el usuario.
- Dispositivos reales (móvil físico, teclado hardware) — verificación en Chromium headless.
