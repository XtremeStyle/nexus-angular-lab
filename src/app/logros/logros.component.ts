import { Component, Input } from '@angular/core';

export const LOGROS = [
  { id: 'primer-pulso', icono: 'ϟ', titulo: 'Primer contacto', pista: 'Registra tu primer pulso.' },
  { id: 'nominal', icono: '◎', titulo: 'Potencia nominal', pista: 'Alcanza diez pulsos.' },
  { id: 'orbita', icono: '✧', titulo: 'Órbita extrema', pista: 'Alcanza 25 pulsos en una carga.' },
  { id: 'explorador', icono: '◐', titulo: 'Cromonauta', pista: 'Visita los cuatro ambientes.' },
  { id: 'terminal', icono: '>_', titulo: 'Operador de consola', pista: 'Ejecuta un comando válido.' },
  { id: 'mision', icono: '✓', titulo: 'Misión cumplida', pista: 'Completa los cinco objetivos.' },
  { id: 'academia', icono: '⌘', titulo: 'Ingeniería inversa', pista: 'Responde correctamente las cinco preguntas.' },
  { id: 'cafe', icono: '☕', titulo: 'Protocolo clasificado', pista: 'Hay algo extraño en la insignia.' },
  { id: 'universo', icono: '42', titulo: 'Respuesta universal', pista: 'La respuesta a todo cabe en dos dígitos. Explora la consola.' }
] as const;
export type LogroId = typeof LOGROS[number]['id'];

@Component({ selector: 'app-logros', standalone: true, templateUrl: './logros.component.html', styleUrl: './logros.component.css' })
export class LogrosComponent {
  @Input() obtenidos: readonly LogroId[] = [];
  readonly catalogo = LOGROS;
  get porcentaje(): number { return Math.round(this.obtenidos.length / this.catalogo.length * 100); }
}
