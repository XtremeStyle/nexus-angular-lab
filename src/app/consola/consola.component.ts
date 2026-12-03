import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface LineaConsola { id: number; tipo: 'orden' | 'respuesta' | 'error'; texto: string; }

@Component({
  selector: 'app-consola', standalone: true, imports: [FormsModule],
  templateUrl: './consola.component.html', styleUrl: './consola.component.css'
})
export class ConsolaComponent {
  @Input() lineas: readonly LineaConsola[] = [];
  @Input() historial: readonly string[] = [];
  @Output() ejecutar = new EventEmitter<string>();
  entrada = '';
  readonly sugeridos = ['help', 'status', 'charge', 'reset', 'theme matrix', 'mission', 'coffee'];
  private cursor: number | null = null;
  private borrador = '';
  enviar(orden: string): void {
    if (!orden.trim()) return;
    this.ejecutar.emit(orden);
    this.entrada = ''; this.cursor = null; this.borrador = '';
  }
  navegar(evento: Event, direccion: number): void {
    evento.preventDefault();
    if (!this.historial.length) return;
    if (this.cursor === null) { this.borrador = this.entrada; this.cursor = this.historial.length; }
    this.cursor = Math.max(0, Math.min(this.historial.length, this.cursor + direccion));
    this.entrada = this.cursor === this.historial.length ? this.borrador : this.historial[this.cursor];
  }
}
