# Work Calendar

Calendario laboral personal para Argentina. HTML, CSS y JavaScript nativos, sin dependencias, backend ni PWA.

## Uso

Abrir index.html en un navegador, o servir la carpeta con `python3 -m http.server 8000` y visitar http://localhost:8000. El almacenamiento de archivos file:// depende del navegador; se recomienda una URL HTTP estable.

Seleccionar una categoría y pulsar un día hábil. Pulsar nuevamente con la misma categoría o usar Borrar para quitarla. Los feriados y fines de semana no son editables como jornadas de trabajo.

La configuración anual permite cambiar los cupos y el porcentaje de oficina. Los valores iniciales son ejemplos editables: 23 vacaciones, 11 días off, 1 cumpleaños y 40% de presencialidad. El objetivo mensual se redondea hacia arriba después de descontar licencias; Programado también se considera licencia para este cálculo.

Los datos se guardan exclusivamente en localStorage, separados por año, bajo la clave work-calendar:v1. Exportar un backup JSON regularmente; importar reemplaza los datos locales previa confirmación. No se sincronizan dispositivos ni orígenes. No subir backups al repositorio.

## Feriados

2027 viene precargado según la Ley 27.399 y los traslados previstos por el régimen vigente al 1 de diciembre de 2026. Jueves Santo y feriados nacionales se tratan igual; se excluyen festividades religiosas particulares. Los días turísticos y el posible traslado de Soberanía Nacional están pendientes de confirmación oficial. La lista es editable; otros años se inician sin fechas precargadas.

- https://www.argentina.gob.ar/feriados
- https://www.argentina.gob.ar/normativa/nacional/ley-27399-281835/texto

## GitHub Pages

En Settings → Pages elegir Deploy from a branch, main, / (root), y guardar. La disponibilidad de Pages desde repositorios privados depende del plan de GitHub. Una web pública no publica los datos de localStorage, pero sí su código. No se requiere un workflow personalizado.
