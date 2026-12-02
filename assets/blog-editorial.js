(function () {
  'use strict';

  const articles = {
    'tdah-puentes': {
      kicker: 'Segunda quincena de octubre · Familia y escuela',
      title: 'Comprender el TDAH y construir puentes entre la familia y la escuela',
      deck: 'Reconocer señales puede ser el primer paso. El siguiente es comprender necesidades, retirar barreras y organizar apoyos sin reducir a la persona a un diagnóstico.',
      image: 'assets/blog-tdah-puentes-raices.webp',
      alt: 'Familia, docente, estudiante y Queñal conversan alrededor de apoyos visuales en una escuela urbana',
      date: '31 de octubre de 2026',
      time: '14 min',
      body: `
        <p class="article-lead">Muchas familias empiezan reconociendo señales en sus hijos, pero después no saben cómo conseguir una evaluación, cómo conversar con el colegio o qué apoyos pueden solicitar. RAÍCES quiere ofrecer una ruta comprensible: observar, preguntar, registrar y construir acuerdos.</p>
        <h2>Señales para observar, no para diagnosticar</h2>
        <p>Distracción frecuente, olvidos, pérdida de objetos, movimiento constante, interrupciones y dificultad para esperar turnos pueden aparecer en el TDAH, pero también en otras situaciones. Para evaluar se consideran la persistencia, la intensidad, los contextos y el impacto en la vida cotidiana. No todos los niños con TDAH presentan hiperactividad.</p>
        <blockquote>No queremos que las familias aprendan solamente a reconocer síntomas. Queremos que aprendan a reconocer necesidades, fortalezas, barreras y posibilidades.</blockquote>
        <h2>De la conducta a una pregunta útil</h2>
        <table class="comparison-table"><thead><tr><th>Lo que observamos</th><th>Lo que conviene investigar</th></tr></thead><tbody>
          <tr><td>Se distrae con frecuencia</td><td>¿Qué estímulos interfieren? ¿Comprendió la consigna?</td></tr>
          <tr><td>Pierde sus útiles</td><td>¿Necesita un lugar fijo, una lista visual o una rutina breve?</td></tr>
          <tr><td>No termina las tareas</td><td>¿La dificultad aparece al comenzar, sostener o finalizar?</td></tr>
          <tr><td>Interrumpe conversaciones</td><td>¿Necesita apoyos para esperar o conservar su idea?</td></tr>
          <tr><td>Se mueve mucho</td><td>¿Puede participar mejor con pausas o movimiento planificado?</td></tr>
        </tbody></table>
        <h2>Qué respaldo existe en el Perú</h2>
        <p>La Ley N.º 30956 estableció medidas de sensibilización, atención, orientación familiar e inclusión educativa. El Plan Nacional para las Personas con TDAH 2024–2027, aprobado por el Decreto Supremo N.º 016-2024-SA, incluye detección oportuna, fortalecimiento de servicios y educación inclusiva.</p>
        <p>Tener un diagnóstico de TDAH no significa automáticamente contar con una discapacidad certificada. El certificado lo emiten establecimientos de salud autorizados; el Conadis administra el registro. Sin embargo, una conversación pedagógica sobre barreras y apoyos no debería esperar a la obtención de un carné.</p>
        <h2>Una responsabilidad compartida</h2>
        <table class="comparison-table"><thead><tr><th>Familia</th><th>Escuela</th></tr></thead><tbody>
          <tr><td>Compartir observaciones y fortalezas.</td><td>Escuchar sin prejuicios e identificar barreras.</td></tr>
          <tr><td>Favorecer hábitos razonables y revisar acuerdos.</td><td>Aplicar apoyos, ajustar estrategias y evaluar su utilidad.</td></tr>
          <tr><td>Escuchar la experiencia del niño y consultar si la dificultad persiste.</td><td>Proteger la dignidad y ofrecer maneras accesibles de participar.</td></tr>
        </tbody></table>
        <h2>Cuando el colegio no escucha</h2>
        <p>Conviene registrar hechos concretos, apoyos solicitados, responsables y fechas de revisión. Si existe violencia, discriminación o un incumplimiento, la familia puede acudir a los canales oficiales correspondientes. RAÍCES brinda información educativa; no reemplaza asesoría clínica o legal ni determina por sí sola que ocurrió una infracción.</p>
        <div class="series-callout"><strong>Principio RAÍCES</strong><p>No construimos una ruta alrededor del diagnóstico; construimos una ruta alrededor de la persona.</p></div>`,
      sources: [
        ['EsSalud: señales del TDAH en edad escolar', 'https://www.gob.pe/institucion/essalud/noticias/1207969-essalud-te-ensena-a-reconocer-las-senales-del-tdah-en-ninas-y-ninos-en-edad-escolar'],
        ['Ley N.º 30956', 'https://leyes.congreso.gob.pe/Documentos/2016_2021/ADLP/Texto_Consolidado/30956-TXM.pdf'],
        ['Plan Nacional para las Personas con TDAH 2024–2027', 'https://www.gob.pe/institucion/minsa/normas-legales/5973802-016-2024-sa'],
        ['Conadis: quién emite el certificado de discapacidad', 'https://www.gob.pe/institucion/conadis/noticias/840928-comunicado-el-conadis-aclara-que-no-evalua-califica-ni-otorga-certificados-de-discapacidad']
      ],
      next: ['DUA: ¿inclusión real o solamente una palabra en el papel?', 'dua-inclusion-real.html']
    },
    'dua': {
      kicker: 'Primera quincena de noviembre · Serie: La escuela también debe aprender',
      title: 'DUA: ¿inclusión real o solamente una palabra en el papel?',
      deck: 'Cuando una escuela dice que trabaja con educación inclusiva, ¿qué cambia realmente en sus aulas?',
      image: 'assets/blog-dua-inclusion-raices.webp',
      alt: 'Docente y estudiantes, junto a Queñal, participan mediante imágenes, bloques, conversación y escritura',
      date: '14 de noviembre de 2026',
      time: '10 min',
      body: `
        <p class="article-lead">La inclusión no se demuestra en una declaración institucional. Se hace visible en cómo se explica una consigna, cómo se acompaña un error, cómo se interviene ante una burla y cómo se permite demostrar lo aprendido.</p>
        <h2>El DUA no es una palabra decorativa</h2>
        <p>El Diseño Universal para el Aprendizaje propone planificar desde el inicio considerando la diversidad. Ofrece múltiples formas de participación, de representación de la información y de acción y expresión. No significa improvisar una actividad distinta para cada estudiante ni renunciar a aprendizajes importantes.</p>
        <blockquote>No es lo mismo evaluar lo aprendido que evaluar la capacidad de soportar una barrera.</blockquote>
        <h2>¿Los docentes están preparados?</h2>
        <p>Existen docentes comprometidos que se capacitan y ajustan sus prácticas. También existen aulas numerosas, jornadas exigentes y acompañamiento insuficiente. Reconocer esas condiciones no justifica el trato humillante. Una autoridad educativa puede ser firme sin llamar flojo, incapaz o problemático a un estudiante.</p>
        <h2>La inclusión también se juega en el recreo</h2>
        <p>No basta con adaptar una evaluación si durante el recreo un estudiante recibe burlas o queda sistemáticamente excluido. Las familias del aula también enseñamos convivencia: nuestros hijos observan cómo hablamos de quienes aprenden, se comunican o participan de otra manera.</p>
        <h2>¿Quién supervisa que los apoyos existan?</h2>
        <p>El Minedu establece políticas y orientaciones; las direcciones escolares organizan apoyos; los SAE internos y externos buscan reducir barreras; y las UGEL y direcciones regionales actúan dentro de sus competencias. En 2026 el Minedu informó la capacitación de 1335 especialistas de 18 regiones. Ese dato prueba actividad formativa, no que cada aula aplique correctamente el enfoque.</p>
        <p>En junio de 2025, la Defensoría del Pueblo reportó posibles incumplimientos de adecuaciones curriculares en instituciones de Los Olivos. Es un caso documentado que justifica vigilar la brecha entre norma y práctica, sin generalizarla a todas las escuelas.</p>
        <h2>Preguntas que una familia puede hacer</h2>
        <ul><li>¿Qué barreras educativas se identificaron?</li><li>¿Qué medidas concretas se aplicaron?</li><li>¿Cómo se revisará si funcionan?</li><li>¿Quién acompaña al docente?</li><li>¿Cómo participará el estudiante en las decisiones?</li><li>¿Cómo se protegerá su dignidad dentro del grupo?</li></ul>
        <div class="series-callout"><strong>La mirada de RAÍCES</strong><p>Una escuela inclusiva no es aquella donde todos hacen exactamente lo mismo, sino aquella que trabaja para que todos puedan aprender, participar y desarrollarse con dignidad.</p></div>`,
      sources: [
        ['CAST: Directrices DUA 3.0', 'https://udlguidelines.cast.org/'],
        ['Minedu: capacitación de 1335 especialistas en 18 regiones', 'https://www.gob.pe/institucion/minedu/noticias/1401988-minedu-capacita-a-mas-de-1300-especialistas-para-impulsar-la-educacion-inclusiva-en-las-escuelas'],
        ['Defensoría del Pueblo: supervisión en Los Olivos', 'https://www.defensoria.gob.pe/nota_de_prensa/nota-de-prensa-n-106-ogco-dp-2025/']
      ],
      next: ['Cuando las notas pesan más que los niños', 'cuando-las-notas-pesan.html']
    },
    'notas': {
      kicker: 'Segunda quincena de noviembre · Serie: La escuela también debe aprender',
      title: 'Cuando las notas pesan más que los niños',
      deck: 'El cierre escolar no debería convertirse en una carrera donde el bienestar y la dignidad queden atrás.',
      image: 'assets/blog-notas-bienestar-raices-v2.webp',
      alt: 'Queñal y una adulta organizan una tarea en pasos breves con espacio para agua, descanso y conversación',
      date: '28 de noviembre de 2026',
      time: '10 min',
      body: `
        <p class="article-lead">Al final del año se acumulan evaluaciones, proyectos y tareas. Motivar a un estudiante no es lo mismo que asustarlo. Cuando toda la atención se concentra en una nota, algunos niños comienzan a creer que una dificultad describe quiénes son.</p>
        <h2>El cuerpo también habla</h2>
        <p>El estrés excesivo puede acompañarse de dolor de cabeza, malestar gástrico, dificultades para dormir, irritabilidad o problemas de concentración. Ningún síntoma debe atribuirse automáticamente a la escuela. Si es persistente, intenso o preocupante, corresponde buscar evaluación profesional.</p>
        <h2>Cuando la escuela presiona y la casa confirma el mensaje</h2>
        <p>Frases como «si no apruebas, perderás tus vacaciones» pueden intentar enseñar responsabilidad, pero también generar miedo y vergüenza. Repetir exigencias sin comprender la dificultad no garantiza aprendizaje.</p>
        <h2>Amar no significa eliminar responsabilidades</h2>
        <p>Los niños necesitan compromisos, límites y oportunidades para desarrollar constancia. Podemos explicar una consecuencia académica real sin convertirla en amenaza; establecer horarios sin eliminar el descanso; y mostrar que el afecto familiar no depende de una calificación.</p>
        <h2>Cinco cambios que podemos comenzar hoy</h2>
        <ol><li><strong>Escuchar antes de organizar:</strong> preguntar qué preocupa y qué cuesta más.</li><li><strong>Priorizar antes de acumular:</strong> reforzar aprendizajes concretos.</li><li><strong>Trabajar en pasos alcanzables:</strong> comprender una actividad antes de añadir diez.</li><li><strong>Reconocer avances reales:</strong> perseverancia, responsabilidad y capacidad de pedir ayuda.</li><li><strong>Compartir decisiones con la escuela:</strong> revisar estrategias cuando el esfuerzo es desproporcionado.</li></ol>
        <blockquote>Tu aprendizaje y tus responsabilidades importan. Tus dificultades no cambian cuánto te queremos ni el respeto que mereces.</blockquote>
        <p>La autonomía no nace de hacer todo solos. Se construye mediante oportunidades de practicar, equivocarse, recibir orientación y volver a intentar.</p>`,
      sources: [
        ['OMS: signos y efectos del estrés', 'https://www.who.int/es/news-room/questions-and-answers/item/stress'],
        ['Minedu: RVM N.º 048-2024-MINEDU', 'https://www.gob.pe/institucion/minedu/normas-legales/5518274-048-2-24-minedu']
      ],
      next: ['Liderar el aula sin levantar la voz', 'liderar-aula-sin-gritar.html']
    },
    'liderar': {
      kicker: 'Primera semana de diciembre · Serie: La escuela también debe aprender',
      title: 'Liderar el aula sin levantar la voz',
      deck: 'Neuroeducación, respeto y estrategias para enseñar sin convertir la clase en una sucesión interminable de exigencias.',
      image: 'assets/blog-liderar-aula-raices.webp',
      alt: 'Docente guía una clase activa mientras Queñal y sus compañeros realizan una pausa breve de movimiento',
      date: '2 de diciembre de 2026',
      time: '11 min',
      body: `
        <p class="article-lead">Que un estudiante esté sentado y en silencio no significa necesariamente que esté aprendiendo. La atención, la comprensión y el aprendizaje no pueden medirse únicamente por la quietud del cuerpo.</p>
        <h2>La autoridad no necesita humillar</h2>
        <p>Liderar un aula requiere normas claras, organización e intervención ante conflictos. Una autoridad respetuosa puede ser firme, coherente y predecible sin recurrir al miedo.</p>
        <h2>Cinco habilidades para el liderazgo educativo</h2>
        <ul><li><strong>Autoconocimiento:</strong> reconocer qué situaciones generan tensión.</li><li><strong>Autorregulación:</strong> detener una reacción impulsiva y elegir una intervención.</li><li><strong>Asertividad:</strong> comunicar instrucciones y límites con claridad.</li><li><strong>Empatía:</strong> considerar perspectivas sin renunciar al objetivo educativo.</li><li><strong>Compromiso:</strong> acompañar con coherencia y seguimiento.</li></ul>
        <h2>Qué puede aportar la neuroeducación</h2>
        <p>No toda actividad es más eficaz por llevar la palabra «neuro». Las decisiones pedagógicas deben combinar investigación educativa, conocimiento del desarrollo y observación del aula. Entre las estrategias que pueden explorarse están la activación de conocimientos previos, la enseñanza explícita, la práctica distribuida, la recuperación y la evaluación formativa.</p>
        <h2>Los recreos cerebrales</h2>
        <p>Una pausa breve y planificada puede incluir movimiento, un cambio de postura, observación o descanso sensorial. La evidencia es prometedora, pero variable: no existe una pausa universalmente eficaz. La persona puede necesitar movimiento o preferir una alternativa silenciosa.</p>
        <h2>Una clase de 45 minutos, como ejemplo flexible</h2>
        <ol><li><strong>Apertura:</strong> recuperar una idea conocida y explicar la finalidad.</li><li><strong>Desarrollo:</strong> explicación breve, demostración y práctica acompañada.</li><li><strong>Pausa:</strong> dos o tres minutos voluntarios de movimiento o descanso.</li><li><strong>Aplicación:</strong> problemas graduados y apoyos diferenciados.</li><li><strong>Cierre:</strong> reconocer qué se comprendió y qué conviene practicar.</li></ol>
        <h2>Evaluar para comprender</h2>
        <p>La evaluación diagnóstica ayuda a conocer el punto de partida; la formativa permite ajustar la enseñanza; y la sumativa valora aprendizajes al final de un periodo. La tecnología puede apoyar estos procesos, pero no debe diagnosticar ni etiquetar a estudiantes.</p>
        <blockquote>Liderar sin levantar la voz no es perder autoridad. Es construir una autoridad que enseña con claridad, sostiene límites y permite aprender de los errores.</blockquote>`,
      sources: [
        ['Revisión sistemática 2025 sobre pausas activas escolares', 'https://pubmed.ncbi.nlm.nih.gov/39949553/'],
        ['Metaanálisis 2026 sobre atención y funciones ejecutivas', 'https://pubmed.ncbi.nlm.nih.gov/42635812/']
      ],
      next: ['Desaprobar no debería significar quedar excluido', 'desaprobar-no-es-excluir.html']
    },
    'recuperacion': {
      kicker: '11 de diciembre de 2026 · Serie: La escuela también debe aprender',
      title: 'Desaprobar no debería significar quedar excluido',
      deck: 'Recuperación escolar, clases particulares y el derecho a aprender con apoyos y dignidad.',
      image: 'assets/blog-recuperacion-raices.webp',
      alt: 'Familia, docente y Queñal organizan una ruta breve de recuperación con aprendizaje, apoyo y una meta',
      date: '11 de diciembre de 2026',
      time: '12 min',
      body: `
        <p class="article-lead">Desaprobar una competencia o necesitar recuperación pedagógica no define la inteligencia, el valor ni el futuro de un estudiante. Sí indica que existen aprendizajes pendientes y que conviene revisar cómo se enseñaron, practicaron y evaluaron.</p>
        <h2>¿Las clases particulares son siempre la respuesta?</h2>
        <p>No. Pueden ayudar cuando responden a una necesidad concreta y aplican una estrategia adecuada. Repetir exactamente las mismas actividades que no funcionaron puede prolongar la frustración. Antes de matricular a un niño en múltiples clases, conviene definir qué habilidad necesita desarrollar y cómo se observará el progreso.</p>
        <h2>Las vacaciones también son parte de la vida</h2>
        <p>Descansar, jugar, dormir y compartir no deberían convertirse automáticamente en premios reservados para quienes aprueban. Un plan de recuperación puede incluir sesiones breves y metas claras sin eliminar todas las experiencias de bienestar.</p>
        <h2>DUA, apoyos y ajustes no son lo mismo para todos</h2>
        <p>El DUA planifica diferentes vías de participación, representación y expresión para el conjunto del alumnado. Los apoyos individualizados y ajustes razonables responden a barreras específicas. Ofrecerlos no significa aprobar automáticamente: permite identificar los aprendizajes reales con criterios claros.</p>
        <h2>La nueva normativa sobre disciplina escolar</h2>
        <p>El Decreto Supremo N.º 021-2026-MINEDU, publicado el 7 de noviembre de 2026, aprobó lineamientos aplicables a instituciones públicas y privadas de Educación Básica. Entre sus garantías están la proporcionalidad, la consideración individual, la prohibición de castigos humillantes y discriminatorios, y la obligación de no negar apoyos o necesidades básicas como castigo.</p>
        <div class="series-callout"><strong>Alcance correcto</strong><p>Esta norma regula disciplina escolar; no crea por sí sola un nuevo régimen de promoción o recuperación. Para esos temas deben revisarse las normas específicas de evaluación.</p></div>
        <h2>Qué puede hacer una familia</h2>
        <ol><li>Escuchar y registrar qué ocurrió, cuándo y quiénes participaron.</li><li>Solicitar una conversación formal con el docente y la dirección.</li><li>Pedir por escrito apoyos, medidas educativas y fechas de revisión.</li><li>Acudir a los canales oficiales si existe violencia, discriminación o incumplimiento.</li><li>Buscar atención profesional ante angustia persistente o señales de salud.</li></ol>
        <blockquote>Hay cosas que necesitas aprender y responsabilidades que debes asumir. Tu esfuerzo importa, y tu dignidad también.</blockquote>
        <h2>Directorio de orientación</h2>
        <ul class="help-directory"><li><strong>SíseVe</strong><span>Violencia escolar.</span><a href="https://www.gob.pe/62013-siseve" target="_blank" rel="noopener noreferrer">Abrir canal oficial</a></li><li><strong>Identicole</strong><span>Consultas y reclamos educativos.</span><a href="https://identicole.minedu.gob.pe/" target="_blank" rel="noopener noreferrer">Abrir Identicole</a></li><li><strong>Indecopi</strong><span>Servicio educativo privado.</span><a href="https://consumidor.gob.pe/presenta-tu-reclamo-educacion/" target="_blank" rel="noopener noreferrer">Ver orientación</a></li><li><strong>Defensoría del Pueblo</strong><span>Orientación sobre derechos.</span><a href="https://www.defensoria.gob.pe/" target="_blank" rel="noopener noreferrer">Abrir Defensoría</a></li></ul>`,
      sources: [
        ['DS N.º 021-2026-MINEDU', 'https://www.drepuno.gob.pe/web/archivos/2026/Comunicaciones/Normas/DS%20N%20021-2026-MINEDU.pdf'],
        ['Minedu: RVM N.º 048-2024-MINEDU', 'https://www.gob.pe/institucion/minedu/normas-legales/5518274-048-2-24-minedu'],
        ['Minedu: reportar violencia escolar en SíseVe', 'https://www.gob.pe/62013-siseve']
      ],
      next: ['Volver al Blog RAÍCES', 'blog.html']
    }
  };

  const extensions = {
    'tdah-puentes': {
      heading: 'Del diagnóstico al puente: una ruta que sí se puede revisar',
      intro: 'Un apoyo útil no empieza con una etiqueta ni termina al entregar un informe. Empieza al describir una situación concreta y continúa cuando familia, escuela y estudiante revisan juntos si la ayuda realmente facilita participar, organizarse o aprender.',
      mapTitle: 'Mapa de acuerdos entre familia y escuela',
      nodes: [
        ['1 · Observar', 'Describir qué sucede, en qué momento y qué ya ayuda.'],
        ['2 · Preguntar', 'Escuchar al estudiante y distinguir necesidad, barrera y contexto.'],
        ['3 · Acordar', 'Elegir uno o dos apoyos claros, responsables y una fecha de revisión.'],
        ['4 · Revisar', 'Conservar lo útil, ajustar lo insuficiente y registrar cambios concretos.']
      ],
      recommendation: '<strong>Recomendación práctica:</strong> llevar a la reunión una hoja breve con tres columnas: situación observada, apoyo que ya funciona y acuerdo que se probará durante una o dos semanas. Evita reunir solo errores y permite evaluar algo específico.',
      cloud: 'La persona es más amplia que cualquier diagnóstico. Miramos necesidades, fortalezas, vínculos y contextos antes de decidir un apoyo.'
    },
    dua: {
      heading: 'Cómo se reconoce una inclusión que ocurre de verdad',
      intro: 'El DUA se vuelve concreto cuando cambia las decisiones de planificación. No basta con entregar una ficha distinta al final: conviene anticipar dónde puede aparecer una barrera y ofrecer formas comprensibles de acceder, participar y mostrar lo aprendido.',
      mapTitle: 'Cuadro sinóptico de una clase accesible',
      nodes: [
        ['Propósito común', 'Definir qué aprendizaje es esencial y qué elementos pueden variar.'],
        ['Acceso', 'Combinar explicación oral, texto claro, ejemplos, objetos o apoyos visuales.'],
        ['Participación', 'Ofrecer maneras seguras de preguntar, colaborar, moverse o hacer una pausa.'],
        ['Expresión', 'Permitir demostrar comprensión con una respuesta oral, escrita, visual o práctica cuando corresponda.']
      ],
      recommendation: '<strong>Recomendación práctica:</strong> escoger una sola clase y revisar tres preguntas: ¿quién podría quedar fuera?, ¿qué apoyo beneficiaría a más personas? y ¿cómo sabremos si aumentó la participación sin reducir el propósito?',
      cloud: 'Apoyar no es hacer todo más fácil. Es retirar barreras innecesarias para que el esfuerzo se concentre en aprender.'
    },
    notas: {
      heading: 'Del apuro a un plan posible',
      intro: 'Cuando el calendario aprieta, acumular tareas puede producir más actividad sin producir más comprensión. Un plan razonable diferencia lo urgente de lo importante, protege el descanso y define cuándo corresponde pedir apoyo adicional.',
      mapTitle: 'Mapa para acompañar el cierre escolar',
      nodes: [
        ['Escuchar', 'Identificar qué preocupa, qué duele y en qué parte exacta aparece la dificultad.'],
        ['Priorizar', 'Elegir el aprendizaje central antes de añadir nuevas tareas.'],
        ['Dosificar', 'Alternar trabajo breve, agua, movimiento o descanso según la necesidad.'],
        ['Coordinar', 'Compartir con la escuela avances, barreras y ajustes que necesitan revisión.'],
        ['Cuidar', 'Consultar si los síntomas físicos o emocionales son intensos, persistentes o preocupantes.']
      ],
      recommendation: '<strong>Recomendación práctica:</strong> preparar un bloque visible de 20 a 30 minutos con una meta concreta, una pausa acordada y un cierre breve: «qué comprendí, qué falta y qué ayuda necesito». El tiempo puede reducirse según la persona.',
      cloud: 'La responsabilidad puede crecer sin amenazas. El afecto, la dignidad y el derecho al descanso no dependen de una nota.'
    },
    liderar: {
      heading: 'Una secuencia para sostener la clase sin escalar el conflicto',
      intro: 'La autoridad respetuosa no es pasividad. Organiza, anticipa, interviene y repara. La diferencia está en que corrige la situación sin convertir una conducta o un momento difícil en la identidad del estudiante.',
      mapTitle: 'Mapa de liderazgo pedagógico',
      nodes: [
        ['Regularse', 'Bajar el volumen propio, observar y elegir una intervención proporcional.'],
        ['Orientar', 'Dar una instrucción breve, visible y comprobable.'],
        ['Activar', 'Modelar, practicar con apoyo y permitir participación real.'],
        ['Pausar', 'Ofrecer movimiento o descanso sensorial sin imponer una única opción.'],
        ['Retroalimentar', 'Describir el avance y el siguiente paso sin humillar ni comparar.']
      ],
      recommendation: '<strong>Recomendación práctica:</strong> durante una semana, probar una sola rutina de apertura y una sola pausa voluntaria. Registrar qué cambió en el inicio, la participación y el cierre antes de añadir nuevas estrategias.',
      cloud: 'La calma no elimina los límites. Permite sostenerlos con claridad, proporcionalidad y respeto por la persona.'
    },
    recuperacion: {
      heading: 'Recuperar significa volver a enseñar, no repetir el castigo',
      intro: 'Un plan de recuperación debe señalar la habilidad pendiente, la forma de apoyo y la evidencia que permitirá revisar el avance. Si solo aumenta la cantidad de tareas, puede ocultar la dificultad en lugar de resolverla.',
      mapTitle: 'Cuadro sinóptico de una recuperación con propósito',
      nodes: [
        ['Precisar', 'Nombrar el aprendizaje pendiente con palabras comprensibles.'],
        ['Enseñar', 'Elegir una explicación, representación o ejemplo diferente.'],
        ['Practicar', 'Proponer pocas actividades graduadas con retroalimentación cercana.'],
        ['Comprobar', 'Recoger una evidencia pertinente, no solamente horas de trabajo.'],
        ['Ajustar', 'Revisar el plan y mantener descanso, juego, vínculos y necesidades básicas.']
      ],
      recommendation: '<strong>Recomendación práctica:</strong> solicitar un plan escrito de una página: competencia o habilidad pendiente, dos acciones de apoyo, responsable, plazo razonable y criterio de revisión. Así la recuperación deja de ser una amenaza indefinida.',
      cloud: 'Una dificultad académica pide una nueva oportunidad de aprender. Nunca autoriza a retirar dignidad, necesidades básicas o pertenencia.'
    }
  };

  const root = document.querySelector('[data-editorial-article]');
  if (!root) return;
  const article = articles[root.dataset.editorialArticle];
  if (!article) return;

  document.querySelector('[data-article-kicker]').textContent = article.kicker;
  document.querySelector('[data-article-title]').textContent = article.title;
  document.querySelector('[data-article-deck]').textContent = article.deck;
  document.querySelector('[data-article-date]').textContent = article.date;
  document.querySelector('[data-article-time]').textContent = `Lectura: ${article.time}`;
  const hero = document.querySelector('[data-article-image]');
  hero.src = article.image;
  hero.alt = article.alt;
  const articleBody = document.querySelector('[data-article-body]');
  const extension = extensions[root.dataset.editorialArticle];
  articleBody.innerHTML = article.body;
  if (extension) {
    const section = document.createElement('section');
    section.className = 'article-extension';
    section.innerHTML = `
      <h2>${extension.heading}</h2>
      <p>${extension.intro}</p>
      <figure class="concept-map">
        <figcaption>${extension.mapTitle}</figcaption>
        <div>${extension.nodes.map(([title, text], index) => `<article><span>${index + 1}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div>
      </figure>
      <aside class="editorial-recommendation"><span aria-hidden="true">✦</span><p>${extension.recommendation}</p></aside>
      <aside class="raices-cloud"><img src="assets/isotipo-raices.webp" alt=""><div><strong>Nube RAÍCES</strong><p>${extension.cloud}</p><small>La persona antes que el diagnóstico · apoyos proporcionales · autonomía contextual</small></div></aside>`;
    articleBody.append(section);
  }
  document.querySelector('[data-article-sources]').innerHTML = `<h2>Fuentes y alcance</h2><p>Contenido educativo e informativo. No sustituye evaluación clínica, asesoría legal ni la revisión individual de cada situación.</p><ul>${article.sources.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></li>`).join('')}</ul>`;
  const next = document.querySelector('[data-article-next]');
  next.href = article.next[1];
  next.textContent = article.next[0] + ' →';
}());
