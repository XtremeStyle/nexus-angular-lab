# Resultado local — NEXUS Angular Lab V7 (cierre de auditoría)

Fecha: 2026-12-03
Sesión: auditoría independiente, correcciones y verificación final.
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
| 1 | `npm ci` | 0 | OK. Lockfile consistente con `package.json`; 807 paquetes instalados. |
| 2 | `npx tsc --noEmit -p tsconfig.json` | 0 | OK. TypeScript estricto (`strict: true`) sin errores. |
| 3 | `npm run build` | 0 | OK. Compilación de producción correcta con `strictTemplates: true`. |
| 4 | `npm test` | 0 | OK. 37 comprobaciones + suite de adaptación de lockfile. |

## Evidencias funcionales

| # | Evidencia | Resultado |
|---|---|---|
| 1 | Compilación real de Angular (`ng build`) con `strictTemplates: true` | ✅ Exitosa, sin errores. |
| 2 | `tsc --noEmit` con `strict: true` | ✅ Sin errores. |
| 3 | `npm test` (tests lógicos con primitivas simuladas + estructura) | ✅ 37 comprobaciones OK. |
| 4 | Pruebas en navegador real (Chromium headless, Playwright) | ✅ Cinco ejercicios verificados; cero errores de consola; layout correcto. |
| 5 | `npm ci` reproducible | ✅ Exitoso. |

## Incidencias detectadas y corregidas

1. `src/app/academia/academia.component.html` — Error de plantilla con `strictTemplates: true`:
   - **Error:** `TS2339: Property '$index' does not exist on type 'AcademiaComponent'`.
   - **Causa:** el `@for` del cuestionario usaba `track $index`, que no es un identificador válido de seguimiento en Angular 17.3.
   - **Corrección:** `@for (opcion of pregunta.opciones; track opcion; let j = $index)`.
2. `tsconfig.json` — `strictTemplates` estaba en `false`.
   - **Corrección:** restaurado a `true`.
   - **Evidencia posterior:** `ng build` exitosa con el valor restaurado.
3. `src/app/academia/academia.component.ts` — import de `CommonModule` no utilizado (los bloques `@for`/`@if` son nativos de Angular 17; no se necesitaba `*ngFor`/`*ngIf`).
   - **Corrección:** eliminado el import y la entrada de `imports`.
   - **Efecto adicional:** `npm test` vuelve a ejecutarse correctamente (antes fallaba el stub de módulos de Angular para `@angular/common`).

## Pruebas reales en navegador (resumen)

- Carga inicial sin errores de consola.
- Ejercicio 2: el encabezado se actualiza al escribir el título (`[(ngModel)]` / `FormsModule`).
- Ejercicio 4: el contador incrementa de uno en uno y el reinicio vuelve a cero.
- Ejercicio 3: se renderizan cuatro módulos desde el arreglo del padre; alternar persiste.
- Ejercicio 5: el fondo calculado cambia con la variable CSS `--lab-bg` del tema.
- Consola: comandos válidos y comandos rechazados sin ejecución externa.
- Modo exposición, preferencias y navegación por teclado verificados.

Detalle completo en `AUDITORIA_FINAL_NEXUS.md`.

## Estado final

- TypeScript estricto: ✅ activo (`strict: true`, `strictTemplates: true`).
- Compilación: ✅ exitosa.
- Pruebas automatizadas: ✅ exitosas.
- Pruebas en navegador: ✅ exitosas.
- Pendiente: capturas revisadas visualmente por el operador; validación en dispositivos reales no disponible en este entorno.

## Pendientes

- Ejecución del workflow de GitHub Actions en GitHub y registro del run.
- Publicación del repositorio y verificación pública.
- Revisión visual manual de las capturas por el usuario.
