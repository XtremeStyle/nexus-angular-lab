# NEXUS — reglas para desarrollo y auditoría

Proyecto académico derivado de https://github.com/danielamq/base_agular. Lee README.md, docs/VERIFICACION.md, docs/ENTREGA.md y docs/OPENCODE.md antes de tocar archivos. Mantén una copia de seguridad o commit local.

- Mantén Angular 17.3, TypeScript 5.4 y arquitectura standalone. No añadas dependencias ni migres por iniciativa propia; Node 20.x desde 20.9 es el entorno de referencia.
- Los cinco ejercicios son obligatorios: AppComponent y SaludoComponent separados en TS/HTML/CSS, `[(ngModel)]` en el título, ListaComponent con `@Input()` y `@for`, contador +1 y reset a cero, fondo mediante variable CSS del padre. Conserva el botón original de cambio de título con hora.
- El estado vive en el padre, los hijos reciben datos y emiten eventos. Mantén los cuatro controles principales visibles en Laboratorio, Guía y Exponer, y los complementos en Más. No agregues funciones ni satures la interfaz.
- Los módulos y la consola son simulaciones educativas, no controlan hardware ni ejecutan comandos del sistema. Las preferencias se guardan solo por acción expresa; sin backend, claves ni datos personales.
- Respeta navegación por teclado, foco, reducción de movimiento y pantallas pequeñas. Evita rediseños no solicitados. Corrige solo problemas demostrables.
- No alteres pruebas para ocultar fallos. No desactives compilación estricta ni uses `npm audit fix --force`. Recupera o conserva el lockfile y sigue el procedimiento de instalación del README.
- Ejecuta npm test, npm run build y las comprobaciones manuales del documento de verificación; registra evidencia y errores exactos en docs/RESULTADO_LOCAL.md. Una prueba de lógica simulada no demuestra la compilación ni integración Angular.
- No inventes identidad, notas, resultados ni afirmaciones sobre la profesora. No publiques, envíes ni despliegues nada sin autorización.
