# Mapa de integración — Pequeñas decisiones, grandes caminos

## Ubicación dentro de RAÍCES

`App RAÍCES → Jugar → Aprendiendo con Queñal → Pequeñas decisiones, grandes caminos`

No se añade una sección principal nueva. El programa conserva la navegación, el diseño y los controles existentes.

## Arquitectura funcional

| Capa | Archivo | Responsabilidad |
|---|---|---|
| Entrada | `aventuras-quenal.html` | Presenta el programa dentro de la ruta actual. |
| Vista | `decisiones-raices.html` | Catálogo aprobado, aventura, reflexión, actividad y bitácora. |
| Datos | `assets/decisiones-raices-data.js` | Niveles, ejes, método RAÍCES, catálogo estable y contenido aprobado. |
| Interacción | `assets/decisiones-raices.js` | Navegación por pasos, alternativas combinables, apoyos, voz y almacenamiento local. |
| Presentación | `assets/decisiones-raices.css` | Diseño responsivo y accesible coherente con la marca. |
| Evidencia | `assets/pedagogia-raices.js` | Registro contextual y resumen familiar. |
| PWA | `sw.js` | Disponibilidad de los recursos del módulo en la aplicación instalada. |

## Método RAÍCES aplicado

1. **R — Reconocer:** comprender la situación y las necesidades visibles.
2. **A — Analizar:** mirar distintas perspectivas sin etiquetar personas.
3. **Í — Imaginar:** proponer una o varias posibilidades.
4. **C — Considerar:** anticipar consecuencias y apoyos.
5. **E — Elegir y expresar:** explicar una decisión o una idea propia.
6. **S — Seguir aprendiendo:** crear, conversar y llevar la idea a otro contexto.

## Niveles flexibles

- Semillas: imágenes, narración breve y alternativas sencillas.
- Brotes: historias, preguntas guiadas y secuencias.
- Ramas: perspectivas y consecuencias.
- Horizontes: argumentación, dilemas y proyectos.
- Raíces compartidas: conversación familiar o educativa.

Los niveles orientan el tipo de apoyo; no funcionan como barreras rígidas por edad.

## Estado del catálogo

- `RA-AV-001`: prototipo funcional completo y visible.
- `RA-AV-002` a `RA-AV-020`: identificadores y títulos reservados internamente; no se presentan como actividades terminadas.

## Próxima expansión recomendada

Después de validar `RA-AV-001`, producir en este orden:

1. `RA-AV-002 — El amigo que necesita más tiempo`.
2. `RA-AV-003 — La mochila olvidada`.
3. Una segunda variante de nivel de `RA-AV-001` para comprobar que el motor adapta la profundidad sin cambiar la filosofía.
