(() => {
  'use strict';

  const catalog = [
    ['RA-AV-001', 'Un recreo para todos', 'Inclusión', 'prototype'],
    ['RA-AV-002', 'El amigo que necesita más tiempo', 'Empatía', 'draft'],
    ['RA-AV-003', 'La mochila olvidada', 'Organización', 'draft'],
    ['RA-AV-004', 'Dos maneras de aprender', 'Neurodiversidad', 'draft'],
    ['RA-AV-005', 'El árbol de nuestro barrio', 'Medioambiente', 'draft'],
    ['RA-AV-006', 'Una regla para todos', 'Equidad', 'draft'],
    ['RA-AV-007', 'El equipo de Queñal', 'Cooperación', 'draft'],
    ['RA-AV-008', 'Cuando las palabras no salen', 'Comunicación', 'draft'],
    ['RA-AV-009', 'El último asiento', 'Convivencia', 'draft'],
    ['RA-AV-010', 'Una tarea diferente', 'Accesibilidad', 'draft'],
    ['RA-AV-011', 'El cumpleaños silencioso', 'Necesidades sensoriales', 'draft'],
    ['RA-AV-012', 'La promesa de un amigo', 'Responsabilidad', 'draft'],
    ['RA-AV-013', '¿Quién cuida el parque?', 'Ciudadanía', 'draft'],
    ['RA-AV-014', 'La biblioteca de todos', 'Lectura', 'draft'],
    ['RA-AV-015', 'El partido y sus reglas', 'Flexibilidad', 'draft'],
    ['RA-AV-016', 'Una exposición inesperada', 'Autonomía', 'draft'],
    ['RA-AV-017', 'El animal que necesita ayuda', 'Solidaridad', 'draft'],
    ['RA-AV-018', 'La excursión del colegio', 'Planificación', 'draft'],
    ['RA-AV-019', 'Cuando cambiamos de opinión', 'Pensamiento crítico', 'draft'],
    ['RA-AV-020', 'Muchos caminos para llegar', 'Diversidad', 'draft']
  ].map(([id, title, axis, status]) => ({ id, title, axis, status }));

  window.RaicesDecisionsData = {
    program: {
      id: 'raices-decisiones-v1',
      name: 'Pequeñas decisiones, grandes caminos',
      principle: 'La persona antes que el reto',
      method: [
        ['R', 'Reconocer'], ['A', 'Analizar'], ['Í', 'Imaginar'],
        ['C', 'Considerar'], ['E', 'Elegir y expresar'], ['S', 'Seguir aprendiendo']
      ],
      levels: ['Semillas', 'Brotes', 'Ramas', 'Horizontes', 'Raíces compartidas'],
      axes: ['Inclusión y convivencia', 'Educación emocional', 'Pensamiento crítico', 'Toma de decisiones', 'Autonomía', 'Cooperación', 'Ciudadanía', 'Creatividad']
    },
    catalog,
    activities: {
      'RA-AV-001': {
        id: 'RA-AV-001',
        title: 'Un recreo para todos',
        tier: 'libre',
        level: 'Brotes',
        mainAxis: 'Inclusión y convivencia',
        secondaryAxes: ['Educación emocional', 'Pensamiento crítico', 'Toma de decisiones'],
        situation: 'Queñal y sus compañeros tienen quince minutos de recreo. Algunas personas quieren jugar fútbol, otras quieren conversar y una compañera necesita un lugar tranquilo porque el ruido le incomoda. Todas desean disfrutar del mismo patio.',
        question: '¿Qué podría hacer el grupo?',
        alternatives: [
          { id: 'turnos', label: 'Organizar turnos para realizar diferentes actividades.' },
          { id: 'espacios', label: 'Dividir el patio en diferentes espacios.' },
          { id: 'tranquilo', label: 'Buscar juntos un juego más tranquilo.' },
          { id: 'preguntar', label: 'Preguntar qué necesita cada compañero antes de decidir.' }
        ],
        reflections: [
          '¿Qué te hizo pensar en esa posibilidad?',
          '¿Qué necesita cada compañero?',
          '¿Podríamos combinar varias ideas?',
          '¿Qué podría suceder después?'
        ],
        feedback: 'Existen diferentes maneras de compartir un espacio. Escuchar las necesidades de los demás puede ayudarnos a encontrar soluciones que permitan participar a más personas.',
        hint: 'Mira las necesidades de cada persona. Puedes combinar ideas; no existe una única respuesta correcta.',
        creative: 'Diseña un patio inclusivo mediante dibujos, tarjetas, bloques o materiales reciclados. Señala dónde podría jugar, conversar o descansar cada persona.',
        family: 'Conversen sobre cómo organizar los espacios compartidos en casa respetando diferentes necesidades.',
        journalPrompts: ['Mi idea', 'Otra idea que descubrí', 'Algo que quiero recordar', 'Una propuesta que podría poner en práctica']
      }
    }
  };
})();
