# NEXUS — Angular Lab / Órbita

**Versión 7.0 · Edición de entrega académica**

Laboratorio interactivo desarrollado a partir del [proyecto base de Angular de la profesora](https://github.com/danielamq/base_agular). Los cinco ejercicios se representan mediante un reactor, una lista de módulos simulados, una identidad editable y cuatro ambientes. La aplicación no controla hardware real ni necesita un servidor de datos.

## Ejecutar

Requisitos: Node.js 20.x (desde 20.9; recomendado para esta actividad) o 18.x desde 18.13, y npm. Angular 17.3 y TypeScript 5.4 se conservan por compatibilidad con el material de clase; son versiones antiguas, no se recomienda su uso para una nueva aplicación de producción.

```bash
# Dentro de la carpeta del proyecto, con Node 20 activo:
npm run lock:base   # solo si no existe package-lock.json: recupera el del repositorio base
npm ci
npm run verify:delivery
npm start
```

Abre **http://localhost:4200**. No hace falta instalar Angular CLI globalmente. `npm run verify:delivery` ejecuta las pruebas (`npm test`) y la compilación de producción (`npm run build`).

`lock:base` recupera el lockfile del repositorio original y comprueba que las dependencias declaradas coincidan antes de adaptar el nombre y la versión del proyecto. No reemplaza un lockfile existente. Si ya existe, omite ese paso. Si GitHub no responde, descarga el [archivo original](https://raw.githubusercontent.com/danielamq/base_agular/master/package-lock.json) y usa `npm run lock:base -- --from ruta/al/package-lock.json`. Como alternativa, `npm install` genera un lockfile nuevo: en ese caso las versiones transitivas pueden diferir de las del proyecto base. Conserva el lockfile resultante para futuras instalaciones con `npm ci`.

## Verificación

Resultados reales obtenidos en el equipo de desarrollo (Node 26.8.2, npm 11.19.1; validación reproducible con Node 20.x recomendado):

| Comprobación | Resultado |
|---|---|
| `npm ci` | ✅ Exitoso. Lockfile consistente con `package.json`. |
| `npx tsc --noEmit -p tsconfig.json` | ✅ Exitoso. TypeScript estricto (`strict: true`). |
| `npm run build` | ✅ Exitoso. `strictTemplates: true`. Bundle principal: ~227 kB. |
| `npm test` | ✅ Exitoso. 37 comprobaciones de estructura/lógica + suite de adaptación de lockfile. |

Pruebas reales en navegador (Chromium headless mediante Playwright): los cinco ejercicios verificados funcionalmente, consola de comandos, modo exposición, preferencias y navegación por teclado, sin errores en consola ni desbordamientos detectados en anchos de 320 px a 1920 px.

## Los cinco ejercicios

| # | Requisito | Dónde está implementado | Cómo demostrarlo |
|---|---|---|---|
| 1 | Separar lógica, vista y estilos de los dos componentes originales | `src/app/app.component.{ts,html,css}` y `src/app/saludo/saludo.component.{ts,html,css}` | Abrir Guía, lección 01, y mostrar los archivos en el editor. |
| 2 | Actualizar el título al escribir (two-way binding) | `app.component.ts` y `.html`: `FormsModule`, `[(ngModel)]="titulo"` | Escribir otro nombre y observar el encabezado. |
| 3 | ListaComponent con arreglo de entrada y `@for` | `src/app/lista/`, `@Input() items`, `[items]="modulos()"` | Pausar y reactivar un módulo. |
| 4 | Reiniciar el contador a cero | `saludo/`: evento `reiniciar`; `app.component.ts`: `contador.set(0)` | Energizar tres veces y reiniciar. |
| 5 | Cambiar el fondo mediante variable CSS desde el padre | `app.component.html` y `.css`: `[style.--lab-bg]`, `var(--lab-bg)` | Escoger otro ambiente y comprobar el cambio de fondo. |

Los controles de los ejercicios 2–5 están en **Laboratorio**. En **Guía** se explica también el primero. Activa **Exponer** para mostrar las referencias técnicas junto a los controles. Se conserva el botón de cambio de título con hora del proyecto original en Más > Preferencias.

## Capturas

| Escritorio | Móvil |
|---|---|
| ![NEXUS laboratorio escritorio](docs/capturas/nexus-lab-1280.png) | ![NEXUS laboratorio móvil](docs/capturas/nexus-lab-390.png) |

Capturas reales de la aplicación en ejecución. Sin información personal.

## Organización

- `src/index.html` y `src/main.ts`: entrada de la SPA y arranque de Angular.
- `src/app/`: componente raíz y estado de la aplicación.
- `src/app/saludo/` y `src/app/lista/`: componentes hijos que reciben datos y emiten eventos.
- `src/app/academia/`, `mision/`, `consola/` y `logros/`: guía y complementos opcionales.
- `tests/`: comprobaciones de estructura, lógica aislada y recuperación del lockfile.
- `docs/`: verificación, entrega, auditoría y cambios.

Angular usa componentes standalone. El padre mantiene el contador y los módulos; los hijos reciben valores por `@Input` y devuelven acciones por `@Output`. Los cuatro temas usan propiedades CSS heredadas. No se añaden bibliotecas a las dependencias de clase.

## Complementos

El menú Más contiene preferencias locales voluntarias, consola educativa, bitácora, logros y sesión. Las misiones y telemetría son opcionales. No sustituyen los requisitos ni constituyen una calificación o prueba académica. El modo Exponer permite ocultar los complementos sin perder el estado.

## Estado de verificación

Se ejecutaron 37 comprobaciones de lógica/estructura con primitivas de Angular simuladas y una suite adicional de adaptación del lockfile con datos sintéticos. Con la restauración de `strictTemplates: true` y la corrección de los mecanismos reales (`@for` con clave de seguimiento válida, sin `CommonModule` innecesario), la compilación real de Angular, la instalación reproducible y las pruebas en navegador fueron verificadas con éxito. Consulta `docs/VERIFICACION.md`, `docs/RESULTADO_LOCAL.md` y `AUDITORIA_FINAL_NEXUS.md` antes de entregar.

## Fuente y materiales de clase

- [Proyecto base y ejercicios](https://github.com/danielamq/base_agular#8-ejercicios)
- [Presentación de HTML, CSS y JavaScript](https://prezi.com/page/ux6yYwWu7p6eLMXHrWhKBv/html-css-y-js?referral_token=QMXB2TlnB3FN)
- [Compatibilidad de versiones de Angular](https://angular.dev/reference/versions)
