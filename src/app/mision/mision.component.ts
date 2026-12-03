import { Component, EventEmitter, Input, Output } from '@angular/core';

export type MisionId = 'identidad' | 'energia' | 'modulos' | 'reset' | 'tema';
export interface Mision {
  id: MisionId;
  titulo: string;
  accion: string;
  concepto: string;
  destino: string;
}
export const MISIONES: readonly Mision[] = [
  { id: 'identidad', titulo: 'Bautiza el laboratorio', accion: 'Escribe un nombre distinto.', concepto: 'ngModel', destino: 'identidad' },
  { id: 'energia', titulo: 'Activa el reactor', accion: 'Registra tres pulsos.', concepto: 'signal / Output', destino: 'reactor' },
  { id: 'modulos', titulo: 'Cambia un módulo', accion: 'Activa o pausa un elemento.', concepto: 'Input / for', destino: 'modulos' },
  { id: 'reset', titulo: 'Reinicio controlado', accion: 'Reinicia con energía acumulada.', concepto: 'EventEmitter', destino: 'reactor' },
  { id: 'tema', titulo: 'Cambia la atmósfera', accion: 'Selecciona otro ambiente.', concepto: 'CSS variables', destino: 'ajustes' }
];

@Component({
  selector: 'app-mision', standalone: true,
  templateUrl: './mision.component.html', styleUrl: './mision.component.css'
})
export class MisionComponent {
  @Input() completadas: readonly MisionId[] = [];
  @Output() irA = new EventEmitter<string>();
  readonly misiones = MISIONES;
  get porcentaje(): number { return Math.round(this.completadas.length / this.misiones.length * 100); }
  get siguiente(): Mision | undefined { return this.misiones.find(m => !this.completadas.includes(m.id)); }
}
