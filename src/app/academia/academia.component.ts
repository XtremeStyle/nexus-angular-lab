import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MisionId } from '../mision/mision.component';

interface Leccion { id: string; titulo: string; concepto: string; archivo: string; codigo: string; explicacion: string; demo: string; destino: string; mision?: MisionId; }
export const LECCIONES: readonly Leccion[] = [
  { id: 'arquitectura', titulo: 'Separar los archivos', concepto: '01 / HTML · CSS · TypeScript', archivo: 'app.component.ts / saludo.component.ts', codigo: "@Component({\n  templateUrl: './app.component.html',\n  styleUrl: './app.component.css'\n})", explicacion: 'La plantilla define la estructura, la hoja de estilos controla su aspecto y TypeScript contiene el estado y la lógica. Angular conecta los tres mediante el decorador.', demo: 'Abre los tres archivos de AppComponent y los tres de SaludoComponent. Comprueba templateUrl y styleUrl.', destino: 'arquitectura' },
  { id: 'identidad', titulo: 'Título dinámico', concepto: '02 / Two-way binding', archivo: 'app.component.html / .ts', codigo: '<input [(ngModel)]="titulo">\n<h1>{{ titulo }}</h1>', explicacion: 'FormsModule permite que el valor del campo y la propiedad del componente permanezcan sincronizados. La interpolación muestra el título actualizado.', demo: 'Escribe un nombre distinto para el laboratorio. Mira cómo cambia el encabezado.', destino: 'identidad', mision: 'identidad' },
  { id: 'lista', titulo: 'Lista desde el padre', concepto: '03 / @Input · @for', archivo: 'lista.component.ts / .html', codigo: '@Input() items: Modulo[] = [];\n\n@for (item of items; track item.id) {\n  <li class="module">{{ item.nombre }}</li>\n}', explicacion: 'El padre envía modulos() a ListaComponent mediante [items]. El hijo recibe el arreglo con @Input() y lo recorre con @for. La clave item.id identifica cada fila.', demo: 'Activa o pausa un módulo. El padre actualiza el arreglo y ListaComponent muestra su nuevo estado.', destino: 'modulos', mision: 'modulos' },
  { id: 'reset', titulo: 'Reiniciar el contador', concepto: '04 / Signal · EventEmitter', archivo: 'saludo.component.ts / app.component.ts', codigo: '@Output() reiniciar = new EventEmitter<void>();\nreset(): void { this.reiniciar.emit(); }\n\n// En el padre:\nthis.contador.set(0);', explicacion: 'El componente hijo no modifica el estado del padre directamente: emite un evento. El padre procesa el evento y actualiza el signal que alimenta el reactor.', demo: 'Pulsa Energizar varias veces y luego Reiniciar. El contador vuelve a cero.', destino: 'reactor', mision: 'reset' },
  { id: 'tema', titulo: 'Cambiar el fondo', concepto: '05 / CSS custom properties', archivo: 'app.component.html / .css', codigo: '<div [style.--lab-bg]="tema().fondo">\n\n/* CSS */\nbackground-color: var(--lab-bg);', explicacion: 'El padre asigna una propiedad CSS personalizada a partir del tema elegido. Los estilos y los componentes descendientes usan los valores heredados.', demo: 'Escoge otro ambiente y comprueba que el fondo y el acento cambien.', destino: 'ajustes', mision: 'tema' }
];
export interface Pregunta { id: string; texto: string; opciones: readonly string[]; correcta: number; explicacion: string; }
export const PREGUNTAS: readonly Pregunta[] = [
  { id: 'arch', texto: '¿Qué archivo contiene la lógica y el estado de un componente?', opciones: ['HTML', 'TypeScript', 'CSS'], correcta: 1, explicacion: 'TypeScript define las propiedades y los métodos; HTML y CSS se encargan de la estructura y presentación.' },
  { id: 'binding', texto: '¿Qué permite modificar el título desde el campo de texto?', opciones: ['@for', 'Una variable CSS', '[(ngModel)]'], correcta: 2, explicacion: 'ngModel enlaza el valor del campo con la propiedad del componente en ambas direcciones.' },
  { id: 'input', texto: '¿Cómo recibe ListaComponent su arreglo desde el padre?', opciones: ['@Input()', '@Output()', 'localStorage'], correcta: 0, explicacion: '@Input() declara una entrada que el padre puede alimentar mediante un enlace de propiedad.' },
  { id: 'output', texto: '¿Qué mecanismo usa SaludoComponent para solicitar el reinicio?', opciones: ['Una petición HTTP', 'EventEmitter mediante @Output()', 'Modificar directamente el DOM'], correcta: 1, explicacion: 'El hijo emite el evento y el padre actualiza el signal del contador.' },
  { id: 'css', texto: '¿Qué cambia el fondo del laboratorio en tiempo real?', opciones: ['Recompilar todo Angular', 'Un servidor remoto', 'Una variable CSS enlazada desde el padre'], correcta: 2, explicacion: 'El estilo enlazado actualiza --lab-bg y CSS aplica ese valor sin recompilar.' }
];
export type Respuestas = Readonly<Record<string, number>>;
export function contarAciertos(respuestas: Respuestas): number { return PREGUNTAS.filter(p => respuestas[p.id] === p.correcta).length; }

@Component({ selector: 'app-academia', standalone: true, imports: [CommonModule], templateUrl: './academia.component.html', styleUrl: './academia.component.css' })
export class AcademiaComponent {
  @Input() titulo = '';
  @Input() contador = 0;
  @Input() modulosActivos = 0;
  @Input() totalModulos = 0;
  @Input() tema = '';
  @Input() completadas: readonly MisionId[] = [];
  @Input() respuestas: Respuestas = {};
  @Input() exposicion = false;
  @Output() responder = new EventEmitter<{ id: string; opcion: number }>();
  @Output() reiniciarQuiz = new EventEmitter<void>();
  @Output() irA = new EventEmitter<string>();
  readonly lecciones = LECCIONES;
  readonly preguntas = PREGUNTAS;
  paso = 0;
  get leccion(): Leccion { return this.lecciones[this.paso]; }
  get aciertos(): number { return contarAciertos(this.respuestas); }
  seleccionar(paso: number): void { this.paso = Math.max(0, Math.min(this.lecciones.length - 1, paso)); }
  get evidencia(): string {
    switch (this.leccion.id) {
      case 'identidad': return 'Título actual: ' + (this.titulo.trim() || '(sin nombre)');
      case 'lista': return `Módulos en línea: ${this.modulosActivos}/${this.totalModulos}`;
      case 'reset': return `Contador actual: ${this.contador} pulsos`;
      case 'tema': return 'Ambiente actual: ' + this.tema;
      default: return 'Revisión en el editor: AppComponent y SaludoComponent';
    }
  }
}
