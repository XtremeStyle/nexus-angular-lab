// Verificacion local de estructura y logica de clases. NO sustituye ng build
// ni una prueba de integracion Angular: las primitivas reactivas se simulan.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const appPath = 'src/app/app.component';
const childPath = 'src/app/saludo/saludo.component';
const listPath = 'src/app/lista/lista.component';
const missionPath = 'src/app/mision/mision.component';
let checks = 0;
const test = (name, fn) => { fn(); checks++; console.log('OK - ' + name); };
for (const base of [appPath, childPath, listPath, missionPath, "src/app/consola/consola.component", "src/app/academia/academia.component", "src/app/logros/logros.component"]) {
  test('Archivos separados: ' + base.split('/').at(-1), () => {
    const name = base.split('/').at(-1);
    assert.ok(read(base + '.ts').includes(`templateUrl: './${name}.html'`));
    assert.ok(read(base + '.ts').includes(`styleUrl: './${name}.css'`));
    assert.ok(read(base + '.html').length > 0 && read(base + '.css').length > 0);
  });
}
test('Two-way binding y FormsModule', () => {
  assert.ok(read(appPath + '.html').includes('[(ngModel)]="titulo"'));
  assert.ok(read(appPath + '.ts').includes('imports: [FormsModule'));
});
test('Lista: array, @Input y @for', () => {
  assert.match(read(listPath + '.ts'), /@Input\(\) items: Modulo\[\]/);
  assert.ok(read(listPath + '.html').includes('@for (item of items; track item.id)'));
  assert.ok(read(appPath + '.html').includes('[items]="modulos()"'));
});
test('Comunicacion y reset padre-hijo', () => {
  assert.ok(read(appPath + '.html').includes('[contador]="contador()"'));
  assert.ok(read(appPath + '.html').includes('(incrementar)="contadorActualizado($event)"'));
  assert.ok(read(appPath + '.html').includes('(reiniciar)="reiniciarContador()"'));
  assert.ok(read(childPath + '.html').includes('(click)="reset()"'));
});
test('V5: los cuatro controles practicos estan en la vista inicial', () => {
  const html = read(appPath + '.html');
  const inicio = html.indexOf('aria-labelledby="inicio-titulo"');
  const sistema = html.indexOf('aria-labelledby="sistema-titulo"');
  assert.ok(inicio >= 0 && sistema > inicio);
  const laboratorio = html.slice(inicio, sistema);
  for (const id of ['identidad', 'reactor', 'modulos', 'ajustes']) assert.ok(laboratorio.includes(`id="${id}"`));
  assert.ok(laboratorio.includes('[(ngModel)]="titulo"'));
  assert.ok(laboratorio.includes('<app-saludo'));
  assert.ok(laboratorio.includes('<app-lista'));
  assert.ok(laboratorio.includes('(click)="cambiarTema(opcion)"'));
  assert.ok(!laboratorio.includes('<app-mision') && !laboratorio.includes('telemetry-disclosure'));
});
test('V6: referencias didacticas condicionadas a Exponer', () => {
  const html = read(appPath + '.html');
  assert.match(html, /@if \(exposicion\(\)\) \{ <code>02 · ngModel/);
  assert.match(html, /@if \(exposicion\(\)\) \{ <code>05 · CSS/);
  assert.ok(html.includes('04 · &#64;Output') && html.includes('03 · &#64;Input / &#64;for'));
});
test('V6: guia identifica los seis archivos y acceso a la actividad original', () => {
  const html = read('src/app/academia/academia.component.html');
  for (const component of ['app', 'saludo']) for (const ext of ['html','css','ts']) assert.ok(html.includes(`${component}.component.${ext}`));
  assert.ok(html.includes('https://github.com/danielamq/base_agular#8-ejercicios'));
  assert.ok(html.includes('(click)="irA.emit(leccion.destino)"'));
});
test('Variable CSS del fondo controlada por el padre', () => {
  assert.ok(read(appPath + '.html').includes('[style.--lab-bg]="tema().fondo"'));
  assert.ok(read(appPath + '.css').includes('background-color: var(--lab-bg)'));
});
let ts;
try { ts = require('typescript'); } catch { console.warn('Instala TypeScript (npm install) para las pruebas de logica.'); process.exitCode = 1; }
if (ts) {
  function signal(initial) { let value = initial; const getter = () => value; getter.set = v => { value = v; }; getter.update = f => { value = f(value); }; return getter; }
  function EventEmitter() { this.listeners = []; this.emit = value => this.listeners.forEach(fn => fn(value)); this.subscribe = fn => this.listeners.push(fn); }
  const core = { Component: () => cls => cls, Input: () => () => {}, Output: () => () => {}, EventEmitter, signal, computed: fn => fn };
  const loaded = new Map();
  const storage = new Map();
  let storageBlocked = false;
  const localStorage = { getItem: k => { if (storageBlocked) throw Error('denied'); return storage.get(k) ?? null; }, setItem: (k,v) => { if (storageBlocked) throw Error('denied'); storage.set(k,v); }, removeItem: k => { if (storageBlocked) throw Error('denied'); storage.delete(k); } };
  function load(base) {
    if (loaded.has(base)) return loaded.get(base);
    const out = ts.transpileModule(read(base + '.ts'), { fileName: base + '.ts', reportDiagnostics: true, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, experimentalDecorators: true, useDefineForClassFields: false } });
    const errors = (out.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
    assert.equal(errors.length, 0, errors.map(d => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n'));
    const module = { exports: {} };
    const stubRequire = id => {
      if (id === '@angular/core') return core;
      if (id === '@angular/forms') return { FormsModule: class {} };
      if (id.startsWith('.')) return load(path.posix.normalize(path.posix.join(path.posix.dirname(base), id)));
      throw Error('Import inesperado: ' + id);
    };
    vm.runInNewContext(out.outputText, { exports: module.exports, module, require: stubRequire, console, Date, localStorage }, { filename: base + '.ts' });
    loaded.set(base, module.exports); return module.exports;
  }
  const { AppComponent } = load(appPath);
  const { SaludoComponent } = load(childPath);
  const { ListaComponent } = load(listPath);
  const { MisionComponent } = load(missionPath);
  const { CLAVE_PREFERENCIAS, interpretarPreferencias } = load('src/app/preferencias');
  const app = new AppComponent();
  const child = new SaludoComponent();
  child.incrementar.subscribe(n => { app.contadorActualizado(n); child.contador = app.contador(); });
  child.reiniciar.subscribe(() => { app.reiniciarContador(); child.contador = app.contador(); });
  test('Contador inicial en cero, incremento +1, estado a los tres pulsos', () => {
    assert.equal(app.contador(), 0); child.sumar(); child.sumar(); child.sumar();
    assert.equal(app.contador(), 3); assert.equal(child.porcentaje, 30); assert.equal(child.estado, 'ENERGÍA ESTABLE');
  });
  test('Carga visual limitada a 100%, contador sin tope artificial', () => {
    for (let i=0; i<8; i++) child.sumar();
    assert.equal(app.contador(), 11); assert.equal(child.porcentaje, 100);
  });
  test('Reset restablece contador y carga visual', () => { child.reset(); assert.equal(app.contador(), 0); assert.equal(child.porcentaje, 0); });
  test('Cuatro temas distintos cambian el fondo', () => {
    assert.equal(new Set(app.temas.map(t => t.fondo)).size, 4);
    app.temas.forEach(t => { app.cambiarTema(t); assert.equal(app.tema().id, t.id); });
  });
  test('Lista emite eventos y cambia el total de modulos activos', () => {
    const list = new ListaComponent(); list.items = app.modulos();
    list.alternar.subscribe(id => app.alternarModulo(id));
    assert.equal(app.modulosActivos(), 4); list.alternar.emit('html'); assert.equal(app.modulosActivos(), 3); list.alternar.emit('html'); assert.equal(app.modulosActivos(), 4);
    app.alternarModulo('no-existe'); assert.equal(app.modulosActivos(), 4);
  });
  test('Titulo editable y boton original con hora del clic', () => { app.titulo = 'Prueba'; assert.equal(app.titulo, 'Prueba'); app.cambiarTitulo(); assert.match(app.titulo, /^Título actualizado · \d{2}:\d{2}:\d{2}$/); assert.ok(app.titulo.length <= 42); assert.match(app.eventos()[0].texto, /evento de clic/); });
  test('Secreto: desbloqueo solo en quinto pulso y sin repeticiones', () => {
    for(let i=0;i<4;i++) app.pulsoSecreto(); assert.equal(app.secreto(), false); app.pulsoSecreto(); assert.equal(app.secreto(), true);
    const eventId = app.eventos()[0].id; app.pulsoSecreto(); assert.equal(app.eventos()[0].id,eventId);
  });
  test('Bitacora: maximo seis eventos y limpieza', () => { assert.equal(app.eventos().length, 6); app.limpiarRegistro(); assert.equal(app.eventos().length, 0); });
  test('Misiones empiezan vacias y no acreditan acciones que no cambian el estado', () => {
    const a = new AppComponent(); a.tituloEditado(''); a.tituloEditado(' NEXUS LAB '); a.reiniciarContador(); a.cambiarTema(a.tema()); a.alternarModulo('desconocido');
    assert.equal(a.misiones().length, 0);
  });
  test('Misiones se completan con las acciones correctas, una sola vez', () => {
    const a = new AppComponent(); a.titulo = 'ORBITA'; a.tituloEditado(a.titulo); a.tituloEditado('ORBITA 2');
    a.contadorActualizado(1); a.contadorActualizado(2); assert.ok(!a.misiones().includes('energia')); a.contadorActualizado(3); a.contadorActualizado(4);
    a.alternarModulo('ng'); a.alternarModulo('ng'); a.reiniciarContador(); a.cambiarTema(a.temas[1]); a.cambiarTema(a.temas[2]);
    assert.equal(a.misiones().length, 5); const m = new MisionComponent(); m.completadas = a.misiones(); assert.equal(m.porcentaje, 100); assert.equal(m.siguiente, undefined);
  });
  test('Telemetria conserva las 12 ultimas lecturas, incluso reinicios y pico historico', () => {
    const a = new AppComponent(); for(let i=1;i<=25;i++) a.contadorActualizado(i); a.reiniciarContador();
    assert.equal(a.historial().length, 12); assert.equal(a.historial().at(-1), 0); assert.equal(a.pico(),25);
    const points=a.puntosGrafica().split(' '); assert.equal(points.length,12); assert.equal(points.at(-1),'232,52');
    for(const point of points) { const [x,y]=point.split(',').map(Number); assert.ok(x>=8&&x<=232&&y>=8&&y<=52); }
  });
  test('Informe distingue misiones completadas, pendientes y simulacion', () => {
    const a = new AppComponent(); a.titulo='ORBITA'; a.tituloEditado(a.titulo); a.contadorActualizado(1);
    const text=a.construirInforme(); assert.match(text,/Misiones: 1\/5/); assert.match(text,/\[x\] Bautiza/); assert.match(text,/\[ \] Activa/); assert.match(text,/no certifica/); assert.match(text,/Pulsos actuales: 1/);
  });
  test('Preferencias se guardan solo bajo accion expresa y no restauran progreso', () => {
    storage.clear(); const a = new AppComponent(); a.titulo='ORBITA'; a.tituloEditado(a.titulo); a.cambiarTema(a.temas[3]); a.contadorActualizado(3); assert.equal(storage.size,0);
    a.guardarPreferencias(); assert.ok(storage.has(CLAVE_PREFERENCIAS)); const b=new AppComponent(); assert.equal(b.titulo,'ORBITA'); assert.equal(b.tema().id,'solar'); assert.equal(b.misiones().length,0); assert.equal(b.contador(),0);
    b.borrarPreferencias(); assert.equal(storage.size,0); assert.equal(b.tema().id,'solar'); assert.equal(new AppComponent().tema().id,'nebula');
  });
  test('Preferencias invalidas o almacenamiento bloqueado no impiden iniciar', () => {
    for(const raw of ['x','null','[]','{"titulo":1,"temaId":"solar"}','{"titulo":"x","temaId":"fake"}']) assert.equal(interpretarPreferencias(raw,['solar']),null);
    storage.set(CLAVE_PREFERENCIAS,'malformado'); assert.equal(new AppComponent().titulo,'NEXUS LAB'); storage.clear(); storageBlocked=true;
    try { const a=new AppComponent(); a.guardarPreferencias(); a.borrarPreferencias(); assert.equal(a.contador(),0); assert.match(a.estadoPreferencias(),/No fue posible/); } finally { storageBlocked=false; }
  });
  test('Nueva mision reinicia el recorrido y conserva preferencias visuales', () => {
    const a=new AppComponent(); a.titulo='ORBITA'; a.tituloEditado(a.titulo); a.cambiarTema(a.temas[1]); a.contadorActualizado(3); a.alternarModulo('html'); for(let i=0;i<5;i++) a.pulsoSecreto(); a.nuevaMision();
    assert.equal(a.contador(),0); assert.equal(a.pico(),0); assert.equal(a.historial().length,1); assert.equal(a.misiones().length,0); assert.equal(a.secreto(),false); assert.equal(a.modulosActivos(),4); assert.equal(a.titulo,'ORBITA'); assert.equal(a.tema().id,'ocean'); a.tituloEditado('ORBITA'); assert.equal(a.misiones().length,0);
  });

  test('V3: consola opera sobre el mismo estado y no ejecuta ordenes externas', () => {
    const a = new AppComponent(); a.ejecutarComando('charge'); a.ejecutarComando('charge');
    assert.equal(a.contador(), 2); assert.ok(a.logros().includes('terminal')); assert.ok(a.logros().includes('primer-pulso'));
    a.ejecutarComando('charge 99'); a.ejecutarComando('rm -rf /'); assert.equal(a.contador(), 2); assert.equal(a.lineas()[1].tipo, 'error');
    a.ejecutarComando('theme matrix'); assert.equal(a.tema().id, 'matrix'); a.ejecutarComando('module html'); assert.equal(a.modulosActivos(), 3);
    a.ejecutarComando('name Órbita'); assert.equal(a.titulo, 'Órbita'); a.ejecutarComando('reset'); assert.equal(a.contador(), 0);
    a.ejecutarComando('clear'); assert.equal(a.lineas().length, 0);
  });
  test('V3: logros se desbloquean por hitos sin duplicados', () => {
    const a = new AppComponent(); for(let i=1;i<=25;i++) a.contadorActualizado(i);
    assert.ok(a.logros().includes('nominal')); assert.ok(a.logros().includes('orbita')); assert.equal(a.logros().length, 3);
    a.temas.forEach(t => a.cambiarTema(t)); assert.ok(a.logros().includes('explorador'));
    a.ejecutarComando('42'); a.ejecutarComando('42'); assert.equal(a.logros().filter(id => id === 'universo').length, 1);
    for(let i=0;i<5;i++) a.pulsoSecreto(); assert.ok(a.logros().includes('cafe'));
  });
  test('V3: academia verifica respuestas, permite corregir y conserva logro obtenido', () => {
    const a = new AppComponent(); const { PREGUNTAS } = load('src/app/academia/academia.component');
    a.responderQuiz({id:'arch',opcion:0}); assert.equal(a.aciertos(),0);
    a.responderQuiz({id:'arch',opcion:99}); assert.equal(a.aciertos(),0);
    PREGUNTAS.forEach(p => a.responderQuiz({id:p.id,opcion:p.correcta})); assert.equal(a.aciertos(),5); assert.ok(a.logros().includes('academia'));
    a.reiniciarQuiz(); assert.equal(a.aciertos(),0); assert.ok(a.logros().includes('academia'));
  });
  test('V3: modo de exposición y movimiento no alteran el estado de los ejercicios', () => {
    const a = new AppComponent(); a.contadorActualizado(1); a.alternarExposicion(); a.alternarMovimiento();
    assert.equal(a.exposicion(),true); assert.equal(a.movimientoReducido(),true); assert.equal(a.contador(),1);
    a.alternarExposicion(); assert.equal(a.exposicion(),false);
  });
  test('V3: nueva misión reinicia recompensas, consola y cuestionario', () => {
    const a = new AppComponent(); a.ejecutarComando('42'); a.responderQuiz({id:'arch',opcion:1});
    assert.ok(a.logros().length>0); assert.equal(a.aciertos(),1); a.nuevaMision();
    assert.equal(a.logros().length,0); assert.equal(a.aciertos(),0); assert.equal(a.historialComandos().length,0); assert.equal(a.lineas().length,1);
    assert.match(a.construirInforme(),/Logros desbloqueados: 0\/9/);
  });

  test('V5: cambiar vistas y accesos no modifica los ejercicios', () => {
    const a = new AppComponent(); a.contadorActualizado(1); a.cambiarVista('sistema');
    assert.equal(a.vista(), 'sistema'); a.irAControl('reactor'); assert.equal(a.vista(), 'inicio');
    a.irAControl('modulos'); assert.equal(a.vista(), 'inicio'); a.irAControl('ajustes'); assert.equal(a.vista(), 'inicio'); a.irAControl('arquitectura'); assert.equal(a.vista(), 'academia');
    assert.equal(a.contador(), 1); assert.equal(a.misiones().length, 0);
  });
  test('V5: exposición restringe vistas avanzadas sin perder datos', () => {
    const a = new AppComponent(); a.ejecutarComando('charge'); a.abrirHerramienta('logros');
    assert.equal(a.vista(), 'herramientas'); assert.equal(a.herramienta(), 'logros');
    a.menuAbierto.set(true); a.alternarExposicion(); assert.equal(a.vista(), 'inicio'); assert.equal(a.menuAbierto(), false); a.cambiarVista('sesion'); assert.equal(a.vista(), 'inicio'); a.cambiarVista('sistema'); assert.equal(a.vista(), 'inicio');
    a.alternarExposicion(); a.cambiarVista('herramientas'); assert.equal(a.contador(), 1); assert.equal(a.herramienta(), 'logros');
  });
  test('V4: cancelar y confirmar reinicio tienen efectos distintos', () => {
    const a = new AppComponent(); a.contadorActualizado(3); a.cambiarVista('sesion'); a.confirmarReinicio.set(true);
    a.confirmarReinicio.set(false); assert.equal(a.contador(), 3); a.confirmarReinicio.set(true); a.reiniciarSesionConfirmada();
    assert.equal(a.contador(), 0); assert.equal(a.vista(), 'inicio'); assert.equal(a.confirmarReinicio(), false);
  });

}
console.log(`\n${checks} comprobaciones completadas. Falta verificar ng build y la integracion real en el navegador.`);
