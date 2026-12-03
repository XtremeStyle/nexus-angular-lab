import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-saludo',
  standalone: true,
  templateUrl: './saludo.component.html',
  styleUrl: './saludo.component.css'
})
export class SaludoComponent {
  // El padre envía el valor. El hijo solo solicita cambios mediante eventos.
  @Input() contador: number = 0;
  @Output() incrementar = new EventEmitter<number>();
  @Output() reiniciar = new EventEmitter<void>();
  readonly marcas = Array.from({ length: 36 }, (_, i) => i * 10);
  get porcentaje(): number { return Math.min(this.contador * 10, 100); }
  get estado(): string {
    return this.contador >= 10 ? 'CAPACIDAD NOMINAL' : this.contador >= 3 ? 'ENERGÍA ESTABLE' : 'EN ESPERA';
  }
  sumar(): void { this.incrementar.emit(this.contador + 1); }
  reset(): void { this.reiniciar.emit(); }
}
