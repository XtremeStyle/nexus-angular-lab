import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SaludoComponent } from './saludo/saludo.component';
import { ListaComponent, Modulo } from './lista/lista.component';
import { MisionComponent, MisionId, MISIONES } from './mision/mision.component';
import { CLAVE_PREFERENCIAS, interpretarPreferencias } from './preferencias';
import { ConsolaComponent, LineaConsola } from './consola/consola.component';
import { AcademiaComponent, PREGUNTAS, Respuestas, contarAciertos } from './academia/academia.component';
import { LogrosComponent, LOGROS, LogroId } from './logros/logros.component';

type Vista = 'inicio' | 'sistema' | 'academia' | 'herramientas' | 'sesion';
type Herramienta = 'consola' | 'bitacora' | 'logros';
type Tema = { id: string; nombre: string; fondo: string; acento: string; rgb: string; detalle: string };
type Evento = { id: number; hora: string; texto: string };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, SaludoComponent, ListaComponent, MisionComponent, ConsolaComponent, AcademiaComponent, LogrosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly navegacion: readonly { id: Vista; etiqueta: string; extra: boolean }[] = [
    { id: 'inicio', etiqueta: 'Laboratorio', extra: false },
    { id: 'sistema', etiqueta: 'Preferencias', extra: true },
    { id: 'academia', etiqueta: 'Guía', extra: false },
    { id: 'herramientas', etiqueta: 'Herramientas', extra: true },
    { id: 'sesion', etiqueta: 'Sesión', extra: true }
  ];
  vista = signal<Vista>('inicio');
  herramienta = signal<Herramienta>('consola');
  confirmarReinicio = signal(false);
  menuAbierto = signal(false);
  esVistaExtra(vista: Vista = this.vista()): boolean {
    return this.navegacion.some(item => item.id === vista && item.extra);
  }
  cerrarMenuAlSalir(event: FocusEvent): void {
    const contenedor = event.currentTarget as HTMLElement;
    const siguiente = event.relatedTarget as Node | null;
    if (!siguiente || !contenedor.contains(siguiente)) this.menuAbierto.set(false);
  }
  cambiarVista(vista: Vista): void {
    if (this.exposicion() && this.esVistaExtra(vista)) return;
    this.menuAbierto.set(false);
    this.confirmarReinicio.set(false);
    this.vista.set(vista);
    if (typeof document !== 'undefined') requestAnimationFrame(() => {
      if (this.vista() !== vista) return;
      document.getElementById(vista === 'academia' ? 'academia-vista-titulo' : vista + '-titulo')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }
  irAControl(destino: string): void {
    const mapa: Record<string, Vista> = { identidad: 'inicio', reactor: 'inicio', modulos: 'inicio', ajustes: 'inicio', arquitectura: 'academia' };
    const vista = mapa[destino];
    if (!vista) return;
    this.cambiarVista(vista);
    if (typeof document !== 'undefined') requestAnimationFrame(() => {
      if (this.vista() !== vista) return;
      const destinoEl = document.getElementById(destino);
      destinoEl?.scrollIntoView({ block: 'start', behavior: 'auto' });
      const control = destinoEl?.querySelector<HTMLElement>('input, button, a[href], summary');
      if (control) control.focus({ preventScroll: true });
      else if (destinoEl) { destinoEl.tabIndex = -1; destinoEl.focus({ preventScroll: true }); }
    });
  }
  abrirHerramienta(id: Herramienta): void {
    this.herramienta.set(id);
    this.cambiarVista('herramientas');
  }
  reiniciarSesionConfirmada(): void {
    this.nuevaMision();
    this.confirmarReinicio.set(false);
    this.cambiarVista('inicio');
  }
  // El padre conserva el estado reactivo del proyecto base.
  contador = signal(0);
  titulo = 'NEXUS LAB';
  private tituloInicial = this.titulo;
  readonly temas: Tema[] = [
    { id: 'nebula', nombre: 'Nebulosa', fondo: '#10131f', acento: '#b4a0ff', rgb: '180, 160, 255', detalle: '#25213d' },
    { id: 'ocean', nombre: 'Abisal', fondo: '#091c25', acento: '#70e2f5', rgb: '112, 226, 245', detalle: '#123943' },
    { id: 'matrix', nombre: 'Matrix', fondo: '#0c1b16', acento: '#8af0ae', rgb: '138, 240, 174', detalle: '#193d29' },
    { id: 'solar', nombre: 'Solar', fondo: '#241711', acento: '#ffc184', rgb: '255, 193, 132', detalle: '#493022' }
  ];
  tema = signal(this.temas[0]);
  modulos = signal<Modulo[]>([
    { id: 'html', nombre: 'HTML', etiqueta: '01 / Estructura', descripcion: 'Estructura y contenido.', icono: '<>', activo: true },
    { id: 'css', nombre: 'CSS', etiqueta: '02 / Motor visual', descripcion: 'Diseño, estilos y apariencia.', icono: '#', activo: true },
    { id: 'ts', nombre: 'TypeScript', etiqueta: '03 / Lógica', descripcion: 'Lógica, tipos y funciones.', icono: 'TS', activo: true },
    { id: 'ng', nombre: 'Angular', etiqueta: '04 / Núcleo', descripcion: 'Componentes y estado reactivo.', icono: 'NG', activo: true }
  ]);
  modulosActivos = computed(() => this.modulos().filter(m => m.activo).length);
  private siguienteEvento = 1;
  eventos = signal<Evento[]>([{ id: 0, hora: 'BOOT', texto: 'NEXUS iniciado. Ningún robot ha tomado el control.' }]);
  pulsos = signal(0);
  secreto = computed(() => this.pulsos() >= 5);

  misiones = signal<MisionId[]>([]);
  historial = signal<number[]>([0]);
  pico = signal(0);
  readonly puntosGrafica = computed(() => {
    const valores = this.historial();
    const maximo = Math.max(10, ...valores);
    return valores.map((n, i) => `${8 + i / Math.max(1, valores.length - 1) * 224},${52 - n / maximo * 44}`).join(' ');
  });
  estadoPreferencias = signal('Solo en este navegador; guardar es opcional.');
  estadoInforme = signal('');
  // V3: el mismo estado sirve a controles, consola, exposición y academia.
  exposicion = signal(false);
  movimientoReducido = signal(false);
  readonly totalLogros = LOGROS.length;
  logros = signal<LogroId[]>([]);
  logroReciente = signal('');
  private visitados = signal<string[]>([this.tema().id]);
  respuestas = signal<Respuestas>({});
  aciertos = computed(() => contarAciertos(this.respuestas()));
  private siguienteLinea = 1;
  lineas = signal<LineaConsola[]>([{ id: 0, tipo: 'respuesta', texto: 'NEXUS Shell v7.0 — escribe help. Entorno educativo, sin acceso al sistema.' }]);
  historialComandos = signal<string[]>([]);

  constructor() {
    try {
      if (typeof localStorage === 'undefined') return;
      const guardadas = interpretarPreferencias(localStorage.getItem(CLAVE_PREFERENCIAS), this.temas.map(t => t.id));
      if (guardadas) {
        this.titulo = guardadas.titulo;
        this.tema.set(this.temas.find(t => t.id === guardadas.temaId) ?? this.temas[0]);
        this.estadoPreferencias.set('Preferencias locales recuperadas.');
      }
    } catch { this.estadoPreferencias.set('El almacenamiento local no está disponible.'); }
    this.tituloInicial = this.titulo;
    this.visitados.set([this.tema().id]);
  }
  private completar(id: MisionId): void {
    if (!this.misiones().includes(id)) this.misiones.update(items => [...items, id]);
    if (this.misiones().length === MISIONES.length) this.desbloquear('mision');
  }
  private desbloquear(id: LogroId): void {
    if (this.logros().includes(id)) return;
    this.logros.update(items => [...items, id]);
    const logro = LOGROS.find(l => l.id === id);
    if (logro) this.logroReciente.set('Logro desbloqueado: ' + logro.titulo);
  }
  responderQuiz(respuesta: { id: string; opcion: number }): void {
    const pregunta = PREGUNTAS.find(p => p.id === respuesta.id);
    if (!pregunta || !Number.isInteger(respuesta.opcion) || respuesta.opcion < 0 || respuesta.opcion >= pregunta.opciones.length) return;
    this.respuestas.update(actual => ({ ...actual, [pregunta.id]: respuesta.opcion }));
    if (this.aciertos() === PREGUNTAS.length) this.desbloquear('academia');
  }
  reiniciarQuiz(): void { this.respuestas.set({}); }
  alternarExposicion(): void {
    this.exposicion.update(activo => !activo);
    this.menuAbierto.set(false);
    if (this.exposicion() && this.esVistaExtra()) this.cambiarVista('inicio');
  }
  alternarMovimiento(): void { this.movimientoReducido.update(activo => !activo); }
  private escribirConsola(orden: string, respuesta: string, error = false): void {
    const entrada: LineaConsola = { id: this.siguienteLinea++, tipo: 'orden', texto: orden };
    const salida: LineaConsola = { id: this.siguienteLinea++, tipo: error ? 'error' : 'respuesta', texto: respuesta };
    this.lineas.update(lineas => [entrada, salida, ...lineas].slice(0, 24));
  }
  ejecutarComando(raw: string): void {
    const orden = raw.trim().slice(0, 100);
    if (!orden) return;
    const separador = orden.search(/\s/);
    const verbo = (separador < 0 ? orden : orden.slice(0, separador)).toLowerCase();
    const arg = separador < 0 ? '' : orden.slice(separador).trim();
    const id = arg.toLowerCase();
    this.historialComandos.update(historial => [...historial, orden].slice(-30));
    let mensaje: string;
    let valido = true;
    if (arg && ['help', 'status', 'mission', 'coffee', 'clear'].includes(verbo)) {
      this.escribirConsola(orden, `Usa ${verbo} sin argumentos.`, true); return;
    }
    // Lista cerrada de acciones locales. No hay eval, shell, red ni acceso al equipo.
    switch (verbo) {
      case 'help':
        mensaje = 'help · status · charge (+1) · reset\ntheme <nebula|ocean|matrix|solar>\nmodule <html|css|ts|ng> · name <título>\nmission · coffee · clear'; break;
      case 'status':
        mensaje = `${this.titulo || 'NEXUS'} | Pulsos: ${this.contador()} | Pico: ${this.pico()} | Módulos: ${this.modulosActivos()}/${this.modulos().length} | Ambiente: ${this.tema().nombre}`; break;
      case 'charge':
        if (arg) { valido = false; mensaje = 'Usa charge sin argumentos; cada acción suma exactamente un pulso.'; break; }
        this.contadorActualizado(this.contador() + 1); mensaje = `Pulso registrado: ${this.contador()}.`; break;
      case 'reset':
        if (arg) { valido = false; mensaje = 'Usa reset sin argumentos.'; break; }
        this.reiniciarContador(); mensaje = 'Reactor restablecido a cero.'; break;
      case 'theme': {
        const tema = this.temas.find(t => t.id === id);
        if (!tema) { valido = false; mensaje = 'Ambiente desconocido. Usa theme nebula, ocean, matrix o solar.'; break; }
        this.cambiarTema(tema); mensaje = `Ambiente activo: ${tema.nombre}.`; break;
      }
      case 'module': {
        const modulo = this.modulos().find(m => m.id === id);
        if (!modulo) { valido = false; mensaje = 'Módulo desconocido. Usa module html, css, ts o ng.'; break; }
        this.alternarModulo(id); mensaje = `${modulo.nombre}: ${modulo.activo ? 'en pausa' : 'en línea'} (simulación).`; break;
      }
      case 'name':
        if (!arg || arg.length > 42) { valido = false; mensaje = 'Usa name seguido de un título de 1 a 42 caracteres.'; break; }
        this.titulo = arg; this.tituloEditado(arg); this.registrar('Identidad modificada desde la consola.'); mensaje = 'Identidad actualizada: ' + arg; break;
      case 'mission':
        mensaje = MISIONES.map(m => `${this.misiones().includes(m.id) ? '✓' : '·'} ${m.titulo}`).join('\n'); break;
      case 'coffee':
        mensaje = this.secreto() ? 'Café autorizado. Productividad imaginaria: +200%.' : 'Pista: la insignia NEXUS es más que un logotipo. Insiste.'; break;
      case '42':
        if (arg) { valido = false; mensaje = 'La respuesta universal no necesita argumentos.'; break; }
        this.desbloquear('universo'); mensaje = 'PROTOCOLO 42: respuesta encontrada. La pregunta sigue en desarrollo.'; break;
      case 'clear':
        this.lineas.set([]); this.desbloquear('terminal'); return;
      default:
        valido = false; mensaje = 'Comando no reconocido. Escribe help para consultar las acciones disponibles.';
    }
    if (valido) this.desbloquear('terminal');
    this.escribirConsola(orden, mensaje, !valido);
  }
  tituloEditado(valor: string): void {
    if (valor.trim() && valor.trim() !== this.tituloInicial.trim()) this.completar('identidad');
  }
  private registrarEnergia(valor: number): void {
    this.historial.update(items => [...items, valor].slice(-12));
    this.pico.update(max => Math.max(max, valor));
  }
  guardarPreferencias(): void {
    try {
      localStorage.setItem(CLAVE_PREFERENCIAS, JSON.stringify({ titulo: this.titulo, temaId: this.tema().id }));
      this.estadoPreferencias.set('Preferencias guardadas en este navegador.');
    } catch { this.estadoPreferencias.set('No fue posible guardar; el laboratorio sigue funcionando.'); }
  }
  borrarPreferencias(): void {
    try {
      localStorage.removeItem(CLAVE_PREFERENCIAS);
      this.estadoPreferencias.set('Preferencias eliminadas. La sesión actual no cambia.');
    } catch { this.estadoPreferencias.set('No fue posible acceder al almacenamiento local.'); }
  }
  construirInforme(): string {
    const filas = MISIONES.map(m => `${this.misiones().includes(m.id) ? '[x]' : '[ ]'} ${m.titulo} — ${m.concepto}`);
    return ['NEXUS / INFORME DE SESIÓN V7', `Fecha: ${new Date().toISOString()}`, `Laboratorio: ${this.titulo}`, `Ambiente: ${this.tema().nombre}`, `Pulsos actuales: ${this.contador()}`, `Pico: ${this.pico()}`, `Módulos activos: ${this.modulosActivos()}/${this.modulos().length}`, `Misiones: ${this.misiones().length}/${MISIONES.length}`, ...filas, `Logros desbloqueados: ${this.logros().length}/${LOGROS.length}`, ...LOGROS.map(l => `${this.logros().includes(l.id) ? '[x]' : '[ ]'} ${l.titulo}`), `Academia: ${this.aciertos()}/${PREGUNTAS.length} respuestas correctas`, 'Últimos eventos:', ...this.eventos().map(e => `${e.hora} ${e.texto}`), 'Simulación educativa. Este informe no certifica la compilación ni la evaluación académica.'].join('\n');
  }
  descargarInforme(): void {
    let url: string | undefined;
    try {
      url = URL.createObjectURL(new Blob([this.construirInforme()], { type: 'text/plain;charset=utf-8' }));
      const enlace = document.createElement('a');
      enlace.href = url; enlace.download = 'NEXUS-informe-sesion.txt';
      document.body.appendChild(enlace); enlace.click(); enlace.remove();
      this.estadoInforme.set('Se solicitó la descarga del informe.');
    } catch { this.estadoInforme.set('No se pudo iniciar la descarga.'); }
    finally { if (url) { const temporal = url; setTimeout(() => URL.revokeObjectURL(temporal), 1000); } }
  }
  nuevaMision(): void {
    this.misiones.set([]); this.historial.set([0]); this.pico.set(0); this.contador.set(0);
    this.modulos.update(items => items.map(m => ({ ...m, activo: true })));
    this.tituloInicial = this.titulo;
    this.pulsos.set(0); this.eventos.set([]); this.estadoInforme.set('');
    this.logros.set([]); this.logroReciente.set(''); this.visitados.set([this.tema().id]); this.respuestas.set({});
    this.historialComandos.set([]); this.lineas.set([{ id: this.siguienteLinea++, tipo: 'respuesta', texto: 'Nueva misión iniciada. Escribe help para explorar.' }]);
    this.registrar('Nueva misión. Sistema reiniciado; preferencias visuales conservadas.');
  }

  cambiarTitulo(): void {
    // Conserva el comportamiento del botón original: el título muestra la hora del clic.
    this.titulo = 'Título actualizado · ' + new Date().toLocaleTimeString('es-CO', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    this.registrar('Título actualizado mediante el evento de clic.');
  }
  contadorActualizado(nuevoValor: number): void {
    this.contador.set(nuevoValor);
    this.registrarEnergia(nuevoValor);
    if (nuevoValor >= 3) this.completar('energia');
    if (nuevoValor >= 1) this.desbloquear('primer-pulso');
    if (nuevoValor >= 10) this.desbloquear('nominal');
    if (nuevoValor >= 25) this.desbloquear('orbita');
    const mensaje = nuevoValor === 3 ? 'Tres pulsos. La ciencia está funcionando.' : nuevoValor === 10 ? 'Capacidad nominal alcanzada. El café sigue pendiente.' : `Pulso ${nuevoValor} registrado por el reactor.`;
    this.registrar(mensaje);
  }
  reiniciarContador(): void {
    if (this.contador() > 0) this.completar('reset');
    this.contador.set(0);
    this.registrarEnergia(0);
    this.registrar('Reactor reiniciado. Energía = 0.');
  }
  cambiarTema(tema: Tema): void {
    if (this.tema().id !== tema.id) this.completar('tema');
    this.tema.set(tema);
    if (!this.visitados().includes(tema.id)) this.visitados.update(items => [...items, tema.id]);
    if (this.visitados().length === this.temas.length) this.desbloquear('explorador');
    this.registrar(`Ambiente ${tema.nombre} activado.`);
  }
  alternarModulo(id: string): void {
    const modulo = this.modulos().find(m => m.id === id);
    if (!modulo) return;
    this.completar('modulos');
    this.modulos.update(items => items.map(m => m.id === id ? { ...m, activo: !m.activo } : m));
    this.registrar(`${modulo.nombre}: ${modulo.activo ? 'en pausa' : 'en línea'} (simulación).`);
  }
  pulsoSecreto(): void {
    if (this.secreto()) return;
    this.pulsos.update(n => n + 1);
    if (this.secreto()) { this.desbloquear('cafe'); this.registrar('PROTOCOLO CAFÉ desbloqueado. Rendimiento imaginario +200%.'); }
  }
  limpiarRegistro(): void {
    this.eventos.set([]);
  }
  private registrar(texto: string): void {
    const hora = new Date().toLocaleTimeString('es-CO', { hour12: false });
    const evento = { id: this.siguienteEvento++, hora, texto };
    this.eventos.update(items => [evento, ...items].slice(0, 6));
  }
}
