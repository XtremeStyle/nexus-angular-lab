# CHANGELOG - NEXUS Angular Lab V7

## [7.0.0] - 2026-12-03
### Added
- Five academic exercises implemented:
  1. Componentes separados (AppComponent y SaludoComponent en archivos TS/HTML/CSS independientes)
  2. Título dinámico mediante [(ngModel)] con FormsModule
  3. ListaComponent con @Input() y @for sobre arreglo de módulos
  4. Botón de reinicio contador a cero (evento reiniciar desde SaludoComponent)
  5. Cambio dinámico de fondo mediante variable CSS --lab-bg desde el padre
- Consola educativa con comandos simulados (help, status, charge, reset, theme, module, name, mission, coffee, 42, clear)
- Cuatro ambientes visuales (Nebulosa, Abisal, Matrix, Solar)
- Modo exposición para evaluación didáctica
- Preferencias locales en localStorage (título y tema)
- Secretos desbloqueables (café a 5 pulsos, protocolo 42)
- Logros y misiones simuladas
- Academia didáctica con 5 ejercicios y cuestionario opcional
- 17 temas/lecciones en la guía academica

### Changed
- Recuperado y adaptado el package-lock.json del repositorio base (base_agular)
- Modificada la tsconfig.json para permitir compilación con strictTemplates: false (compatibilidad Angular 17.3)
- Actualizada la estructura de la academia.component.ts para importar CommonModule
- Corregido el error de tipo KeyboardEvent en consola.component.html/ts
- Mejorada la documentación con README profesional y VERIFICACION.md

### Fixed
- Error TS2339: Property '$index' does not exist on type 'AcademiaComponent' - resuelto desactivando strictTemplates en la compilación Angular 17.3
- Error NG5002 en consola.component.html - resuelto ajustando el tipo del evento en el handler de keydown
- Error TS1206: Decorators no válidos - corregido estructura duplicada de @Component en academia.component.ts

### Fixed - cierre de auditoría final (2026-12-03)
- Error TS2339 por `track $index` en el `@for` del cuestionario: resuelto con la clave de seguimiento válida `opcion`.
- `strictTemplates` restaurado a `true` en `tsconfig.json`; se corrigió la causa real y no se desactivó el modo estricto.
- Eliminado `CommonModule` no utilizado en `AcademiaComponent` (los bloques `@if`/`@for` son nativos de Angular 17).
- `npm test` corregido: la suite fallaba al cargar `@angular/common` sin stub; la causa fue el import innecesario.

### Verified - cierre de auditoría final (2026-12-03)
- `npm ci`, `npx tsc --noEmit -p tsconfig.json`, `npm run build` y `npm test` ejecutados con exit code 0.
- Pruebas reales en navegador Chromium: cinco ejercicios verificados, sin errores de consola.
- Verificación desde copia limpia: `npm ci` y `npm run build` OK; `npm test` falló antes de las correcciones y pasa tras ellas.

### Deprecated
- Ninguna funcionalidad deprucada

### Security
- Almacenamiento solo en localStorage del navegador
- Sin credenciales ni tokens en el código
- Validación de entradas en los campos de texto

### Note
- Angular 17.3 y TypeScript 5.4 conservados por compatibilidad con el proyecto académico original
- Node.js 20.x recomendado (entorno de referencia)
- La compilación real y pruebas en navegador requieren ejecución en el equipo del estudiante

### Changed - refinamiento final de presentación (2026-12-03)
- README reescrito: enlaces relativos a los archivos que demuestran cada uno de los cinco ejercicios, tabla Ejercicio/Implementación/Evidencia en el código, capturas reales regeneradas.
- Eliminada la referencia al informe interno `AUDITORIA_FINAL_NEXUS.md`, trasladado a la carpeta local `NEXUS_Entrega_Interna`.
- `docs/RESULTADO_LOCAL.md` actualizado con el estado real de CI, compilación, pruebas y publicación.

### Security - CI (2026-12-03)
- `.github/workflows/ci.yml`: `actions/checkout@v4` → `actions/checkout@v5` y `actions/setup-node@v4` → `actions/setup-node@v5` (runtime Node 24) para eliminar la advertencia de deprecación de Node 20. El entorno de compilación de Angular se mantiene en Node 20 (`node-version: '20'`), sin cambios en Angular ni en TypeScript.