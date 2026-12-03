# NEXUS / Sustentación de la actividad

## Antes de presentar

1. Sigue la instalación del README (lockfile y npm ci) y ejecuta npm run verify:delivery y npm start. Usa la lista de VERIFICACION.md para comprobar la versión real.
2. Abre http://localhost:4200 y deja abierto VS Code con src/app.
3. Activa Exponer. No es necesario mostrar primero las funciones opcionales.
4. Identifica tu nombre y grupo en el repositorio o medio de entrega. No se ha confirmado aquí el nombre académico del autor.

## Recorrido de aproximadamente dos minutos

| Orden | Acción | Explicación breve |
| --- | --- | --- |
| 1 | Abre Guía, ejercicio 01, y muestra app.component.{html,css,ts} y saludo/saludo.component.{html,css,ts} en VS Code. | El HTML define la vista, CSS el estilo y TS el estado y los eventos. templateUrl y styleUrl conectan los archivos. |
| 2 | Vuelve al Laboratorio y escribe otro nombre. | FormsModule habilita ngModel; el campo y el título se sincronizan. |
| 3 | Pausa un módulo y actívalo de nuevo. | El padre posee el arreglo modulos(); ListaComponent lo recibe mediante @Input y lo recorre mediante @for. El hijo emite el ID para actualizar el estado del padre. |
| 4 | Energiza tres veces y reinicia. | El hijo emite eventos; el padre modifica el signal del contador. El reset llama a contador.set(0). |
| 5 | Cambia de ambiente. | El padre enlaza --lab-bg y CSS aplica el nuevo color a la interfaz. |

## Cierre sugerido

NEXUS representa los cinco ejercicios como un laboratorio ficticio. Los controles pertenecen a componentes independientes que comparten estado reactivo. La identidad visual y los complementos son una extensión de la actividad, no un reemplazo de lo que pide el README.

La consola, las misiones, los logros, la telemetría y el cuestionario solo se muestran si interesa explicar trabajo adicional. No presentarlos como requisitos ni como pruebas certificadas. No afirmar que los interruptores controlan hardware o desactivan las tecnologías reales.

## Fuente académica

https://github.com/danielamq/base_agular#8-ejercicios
