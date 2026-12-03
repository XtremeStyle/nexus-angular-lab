import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Modulo {
  id: string;
  nombre: string;
  etiqueta: string;
  descripcion: string;
  icono: string;
  activo: boolean;
}

@Component({
  selector: 'app-lista',
  standalone: true,
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent {
  @Input() items: Modulo[] = [];
  @Output() alternar = new EventEmitter<string>();
}
