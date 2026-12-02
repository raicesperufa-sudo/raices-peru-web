# Auditoría de integración — Pequeñas decisiones, grandes caminos

Fecha: 1 de diciembre de 2026  
Rama de trabajo: `integracion-raices-pedagogica-2026-11-05`

## Resultado

El programa puede incorporarse dentro de **Aventuras con Queñal** sin crear otra aplicación ni sustituir la navegación actual. RAÍCES ya dispone de las piezas principales que el programa necesita: control Libre/Plus, voz común, registro contextual de evidencias, motor pedagógico, historial familiar y exportación local.

## Componentes existentes que se reutilizan

| Necesidad | Componente actual | Decisión |
|---|---|---|
| Entrada desde Jugar | `aventuras-quenal.html` | Añadir una tarjeta propia del programa dentro de esta experiencia. |
| Acceso Libre/Plus | `assets/site.js` (`RaicesAccess`) | Mantener el prototipo inicial libre; reservar futuras colecciones Plus sin bloquear apoyos de accesibilidad. |
| Narración | `assets/site.js` (`RaicesVoice`) | Reutilizar voz en español, velocidad regulable y control de detener. |
| Evidencias | `assets/pedagogia-raices.js` | Registrar elecciones, pistas, pausas, creación y transferencia solo en el dispositivo. |
| Decisiones pedagógicas | `assets/motor-pedagogico.js` | Conservar incertidumbre, apoyos proporcionales y ausencia de diagnósticos o notas. |
| Espacio familiar | `informe-familiar.html` | Mostrar el resumen de la sesión y permitir que una persona adulta decida guardar o exportar. |
| Aplicación instalable | `sw.js` | Incorporar la nueva página y sus recursos al shell de la PWA. |

## Brechas encontradas

1. No existía un esquema de datos propio para los cinco niveles, ocho ejes y veinte historias del programa.
2. No existía una experiencia completa de dilema abierto: las aventuras actuales usan mayormente preguntas con una respuesta prevista.
3. Faltaban las acciones explícitas «tengo otra idea», «necesito más tiempo», combinación de alternativas y bitácora voluntaria.
4. Faltaba separar con claridad un catálogo público funcional de los títulos todavía internos o en borrador.
5. Faltaba una prueba automática que comprobara que el módulo no califica, no diagnostica y no expone los borradores.

## Límites de seguridad y privacidad

- La bitácora es opcional, local y borrable.
- No se solicitan nombres, colegio, diagnósticos ni datos reales de menores.
- Las observaciones describen la interacción actual; no se presentan como capacidad general.
- Las alternativas de un dilema abierto no se marcan como correctas o incorrectas.
- El navegador estático no equivale a una arquitectura clínica o escolar segura.
- Las diecinueve historias todavía no desarrolladas permanecen en el catálogo interno y no se muestran como experiencias terminadas.

## Prioridad aprobada

1. Crear el esquema reutilizable del programa.
2. Implementar por completo `RA-AV-001 — Un recreo para todos`.
3. Integrarlo dentro de Aventuras con Queñal.
4. Probar escritorio, celular, teclado, persistencia local y control de acceso.
5. Desarrollar las siguientes historias solo a partir del mismo esquema validado.
