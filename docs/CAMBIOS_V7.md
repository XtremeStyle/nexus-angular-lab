# Cambios finales — V7

Partimos de V6 Órbita. Se conserva su interfaz, los cinco ejercicios, las vistas y los complementos. No se incorporan nuevas funciones visuales ni dependencias.

- Recuperación del comportamiento del botón original de cambio de título con hora, adaptado a la longitud del campo. Permanece en Preferencias para no saturar el Laboratorio.
- Referencia didáctica de ListaComponent y título actualizada.
- Declaración explícita de Node compatible; recuperación controlada del lockfile original y una prueba de su adaptación. La descarga real no fue posible en el entorno actual; no se incluye un lockfile falso.
- README conciso centrado en los cinco ejercicios, recorrido de sustentación y lista de validación real. Se retira documentación histórica redundante de este paquete, conservada en las versiones previas.
- Lanzadores OpenCode actualizados para cerrar la validación sin rediseños ni funciones nuevas.
- Las comprobaciones aisladas pasan. La compilación no se pudo ejecutar por falta de dependencias y acceso a npm. La validación real sigue pendiente; no se atribuye a esta versión la confirmación del alumno sobre una anterior.
