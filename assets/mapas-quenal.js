(() => {
  const library=window.RaicesTopicLibrary;
  if(!library)return;
  const coreTopics=[
    {id:'caballos',label:'Caballos',categories:'naturaleza ciencia',summary:'Observar señales, comparar necesidades y planear cuidados seguros.',fact:'La postura, las orejas, el movimiento y el entorno ofrecen señales que conviene observar antes de acercarse o actuar.',compare:'Un caballo y un poni pueden compartir necesidades de agua, alimento, espacio y cuidado aunque cambien su tamaño y su manera de moverse.',action:'Dibuja una ruta segura con agua, sombra, espacio y acompañamiento adulto; explica para qué sirve cada parte.',transfer:'Si cambia el lugar o el clima, conserva las preguntas de cuidado y adapta el plan a las nuevas condiciones.',attention:'Comparar no significa decidir cuál animal es mejor. Las señales orientan, pero no reemplazan la guía de una persona que conoce al animal.',image:'assets/ilustraciones-raices/aventura-caballos-01-v1.webp'},
    {id:'cohetes',label:'Cohetes',categories:'tecnologia ciencia espacio',summary:'Relacionar partes y funciones, ordenar una misión y revisar modelos.',fact:'Un modelo permite observar partes, imaginar funciones y probar relaciones sin confundirlo con un cohete real.',compare:'Cambiar una característica por vez ayuda a pensar qué diferencia produjo un efecto y qué información todavía falta.',action:'Construye un cohete de papel o bloques, señala sus partes y ordena una misión segura desde la revisión hasta el cierre.',transfer:'Propón otro destino y adapta la ruta, el diseño y las comprobaciones a las nuevas condiciones.',attention:'Un juguete o dibujo representa algunas relaciones, no el funcionamiento completo de un vehículo espacial real.',image:'assets/ilustraciones-raices/aventura-cohetes-01-v1.webp'},
    {id:'estrellas',label:'Estrellas',categories:'ciencia espacio historias',summary:'Reconocer patrones, representar relaciones y crear interpretaciones explicables.',fact:'Desde la Tierra algunas estrellas parecen formar patrones; observar posición, brillo y separación aparente ayuda a describirlos.',compare:'Los mismos puntos pueden conectarse de distintas maneras si la interpretación respeta el patrón y puede explicarse.',action:'Crea un patrón con puntos o cuentas, represéntalo en un dibujo y cuenta qué relaciones decidiste conservar.',transfer:'Busca otro patrón en una imagen diferente y explica qué relación reconoces y qué información aún no conoces.',attention:'Que dos estrellas parezcan cercanas en el cielo no demuestra que estén físicamente próximas entre sí.',image:'assets/ilustraciones-raices/aventura-estrellas-01-v1.webp'},
    {id:'semilla',label:'Plantas y semillas',categories:'naturaleza ciencia',summary:'Observar cambios, comparar condiciones y registrar una prueba en el tiempo.',fact:'El crecimiento depende de varias condiciones y puede necesitar tiempo; observar y registrar permite revisar una idea sin culpar a la semilla ni a quien la cuida.',compare:'Agua, luz, suelo, temperatura y tiempo pueden cambiar entre lugares. Compararlos ayuda a formular una prueba más clara.',action:'Prepara una observación segura con una maceta, fecha y dibujos; cambia solo una condición si quieres compararla.',transfer:'Usa el mismo registro con otra planta y decide qué condiciones pueden mantenerse y cuáles necesitan ajustarse.',attention:'Una observación aislada no demuestra una causa. Conviene cambiar una condición por vez y registrar durante varios días.',image:'assets/ilustraciones-raices/aventura-semilla-01-v2.webp'}
  ];
  const topics=[...coreTopics,...library.topics];
  const key='raices-mapas-progreso-v1';
  let reviewed=new Set(),active=null,voice=true;
  try{reviewed=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch(_){ }
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
  const imageFor=(topic)=>topic.image||library.packs[topic.id]?.scenes?.[0]?.image||'assets/personaje-quenal-v2.webp';
  const visualsFor=(topic)=>{
    const scenes=(library.packs?.[topic.id]?.scenes||[]).map(scene=>scene.image).filter(Boolean);
    const fallback=[imageFor(topic),'assets/ilustraciones-raices/atlas-porques-quenal-v1.webp','assets/personaje-quenal-v2.webp'];
    return [...new Set([...scenes,...fallback])].slice(0,3);
  };
  const questionFor=(topic)=>topic.question||`¿Por qué ${String(topic.focus||topic.summary).replace(/^cómo\s+/i,'').replace(/^qué\s+/i,'')}?`;
  const visualCopy=(topic)=>[
    {step:'1 · Mira',title:'¿Qué observas?',text:topic.fact},
    {step:'2 · Relaciona',title:'¿Qué cambia?',text:topic.compare},
    {step:'3 · Comprueba',title:'¿Cómo lo probarías?',text:topic.action}
  ];

  function render(filter='all'){
    $('#map-grid').innerHTML=topics.filter(t=>filter==='all'||t.categories.split(' ').includes(filter)).map(t=>`<button class="map-card" type="button" data-map="${t.id}"><img src="${imageFor(t)}" alt="Queñal presenta ${t.label.toLowerCase()}"><span><small>${reviewed.has(t.id)?'Revisado · Familia Plus':'Familia Plus'}</small><b>${t.label}</b><em>${t.summary}</em></span></button>`).join('');
    $$('[data-map]').forEach(btn=>btn.onclick=()=>open(btn.dataset.map));
  }
  function open(id){
    const topic=topics.find(t=>t.id===id);if(!topic)return;
    if(!(window.RaicesAccess?.require('plus',`Mapa: ${topic.label}`)??false))return;
    const prototypeTopics=new Set(['cohetes','inventos-prototipos','ingenieria-pequena','experimentos-casa','robots-movimiento','luz-sonido','ajustes-pruebas','materiales-reciclados','reto-inventor']);
    const destinations={'anatomia-sistemas':'cuerpo-raices.html','emociones-recursos':'mapa-emociones.html'};
    const destination=prototypeTopics.has(topic.id)?`taller-prototipo.html#${topic.id}`:(destinations[topic.id]||`aventuras-quenal.html#tema-${topic.id}`);
    active=topic;$('#detail-title').textContent=topic.label;$('#detail-summary').textContent=topic.summary;$('#detail-question').textContent=questionFor(topic);$('#detail-fact').textContent=topic.fact;$('#detail-compare').textContent=topic.compare;$('.alert p').textContent=topic.attention||'No confundas el modelo con toda la realidad ni elijas una respuesta sin explicar qué evidencia la sostiene.';$('#detail-action').textContent=topic.action;$('#detail-transfer').textContent=topic.transfer;const visualImages=visualsFor(topic),visualText=visualCopy(topic);$('#detail-visuals').innerHTML=visualText.map((item,index)=>`<figure><img src="${visualImages[index]}" alt="Escena ${index+1} para comprender ${topic.label.toLowerCase()}"><figcaption><small>${item.step}</small><b>${item.title}</b><p>${item.text}</p></figcaption></figure>`).join('');$('#detail-image').src=visualImages[0];$('#detail-image').alt=`Queñal explora ${topic.label.toLowerCase()}`;$('#explore-topic').href=destination;$('#explore-topic').textContent=prototypeTopics.has(topic.id)?'Construir o experimentar paso a paso':'Volver a explorar con Queñal';$('#detail-feedback').textContent=reviewed.has(topic.id)?'Este atlas ya fue revisado en este dispositivo. Puedes volver cuando quieras.':'';$('#map-detail').hidden=false;$('.catalog').hidden=true;history.replaceState(null,'',`#${topic.id}`);$('#map-detail').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function close(){$('#map-detail').hidden=true;$('.catalog').hidden=false;active=null;history.replaceState(null,'',location.pathname);$('.catalog').scrollIntoView({behavior:'smooth'})}
  function narration(){return `${active.label}. ${questionFor(active)} Primero mira la imagen. Descubrimos que ${active.fact} Ahora relaciona: ${active.compare}. Puedes probarlo así: ${active.action}. Recuerda: un modelo no contiene toda la realidad. En otra situación: ${active.transfer}.`}
  $('#category-filter').onchange=e=>render(e.target.value);
  $('#close-detail').onclick=close;
  $('#hear-map').onclick=()=>active&&voice&&window.RaicesVoice?.speak(narration(),{force:true,rate:.75});
  $('#mark-map').onclick=()=>{if(!active)return;reviewed.add(active.id);localStorage.setItem(key,JSON.stringify([...reviewed]));$('#detail-feedback').textContent='Mapa guardado como revisado. No es una nota: solo recuerda que ya lo exploraste.';render($('#category-filter').value);window.RaicesPedagogy?.record?.({activityId:`mapa-${active.id}`,activityTitle:`Mapa: ${active.label}`,sceneId:'cierre',type:'revision',detail:'Mapa visual revisado voluntariamente.',context:'biblioteca:mapas-quenal'})};
  $('#voice-toggle').onclick=()=>{voice=!voice;$('#voice-toggle').textContent=voice?'🔊 Voz activa':'🔇 Voz apagada';$('#voice-toggle').setAttribute('aria-pressed',String(voice));if(!voice)window.RaicesVoice?.stop()};
  render();const requested=decodeURIComponent(location.hash.slice(1));if(requested&&topics.some(t=>t.id===requested))setTimeout(()=>open(requested),100);
})();
