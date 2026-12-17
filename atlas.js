"use strict";

// Научные остановки идут в порядке поездки. Номера страниц отсчитываются от начала PDF.
const stations = [
  {x:254,y:148, place:'Харасавэй', region:'Ямал', label:[10,-19], name:'Ледяные клинья',
   art:'wedge', book:'harasavey', page:204, caption:'Харасавэй, том 1',
   note:'В разрезе ледяная жила похожа на клин. У поверхности её ширина может достигать нескольких метров, а книзу жила сужается.',
   trail:'M254 148 Q261 163 276 166 Q291 169 285 183 Q279 194 284 211'},
  {x:284,y:211, place:'Бованенково', region:'Ямал', label:[-4,16], name:'Ледяные шлиры',
   art:'lenses', book:'bovanenkovo', page:108, caption:'Бованенково, том 2',
   note:'В керне с глубины 53 метров видны шлиры. Эти тонкие прослойки льда в тёмно-серой глине не толще миллиметра.',
   trail:'M284 211 C306 209 303 237 339 232'},
  {x:339,y:232, place:'оз. Нейто', region:'Ямал', label:[4,16], name:'Пластовые льды',
   art:'sheet', book:'course', page:522, caption:'Криолитология',
   note:'В обнажении у озера Нейто Юрий Баду сфотографировал верхнюю поверхность пласта льда в морских отложениях.',
   trail:'M339 232 C319 215 308 195 323 179 Q334 163 332 152 C330 137 352 133 383 145',
   finish:'Сабетта'},
  {x:488,y:96, place:'п-ов Явай', region:'Гыдан', label:[-2,-19], name:'Полигональные льды',
   art:'network', book:'gydan', page:102, caption:'Гыданский полуостров',
   note:'На побережье Гыданской губы ледяные жилы образуют сеть. На поверхности тундры видны замкнутые многоугольники.',
   approach:'M461 150 C464 133 450 121 467 111 Q477 106 488 96',
   trail:'M488 96 C476 111 474 132 488 142 S517 156 527 169 Q541 188 559 186 Q602 195 622 151'},
  {x:622,y:151, place:'р. Периптаветосе', region:'Гыдан', label:[-17,-19], name:'Погребённый лёд',
   art:'buried', book:'course', page:524, caption:'Криолитология',
   note:'В обнажении на реке Периптаветосе Юрий Баду увидел пласт льда и предположил, что это остаток погребённого айсберга.',
   trail:'M622 151 C648 159 647 174 647 193 S644 239 613 245 C571 253 536 240 537 276 Q538 302 556 320',
   heading:-1, finish:'Антипаюта'}
];

const trails=stations.flatMap(s=>s.approach?[s.approach,s.trail]:[s.trail]);

// Виньетки на одном листе. Положение задаётся по центру основания рисунка.
function etching(kind,x,y,size){
  const cell=['rig','port','herd','tents','ship','station'].indexOf(kind);
  return `<svg x="${x-size/2}" y="${y-size}" width="${size}" height="${size}"
    viewBox="${cell%3*512} ${cell<3?0:512} 512 512" overflow="hidden">
    <use href="#atlas-symbols"/>
  </svg>`;
}
function windRose(){
  const rays=Array.from({length:16},(_,i)=>{
    const r=i%2?12:i%4?17:23;
    return `<g transform="rotate(${22.5*i})"><path d="M-2.6 0L0 -${r} 2.6 0Z" fill="#fffcf1"/>
      <path d="M0 0V-${r}L2.6 0Z" fill="currentColor"/></g>`;
  });
  return `<g transform="translate(622 52)" stroke="currentColor" stroke-width=".4">
    <circle r="18.8" fill="#fffcf1" fill-opacity=".55"/><circle fill="none" r="17.4" stroke-width="1.6" stroke-dasharray=".45 1.07"/>
    <circle r="16" fill="none"/>${rays.join('')}<circle r="2" fill="#a4421e"/>
    <g stroke="none" text-anchor="middle" font-family="Literata,serif" font-weight="600" font-size="7" fill="currentColor">
      <text y="-25">С</text><text y="30">Ю</text><text x="-27" y="2">З</text><text x="27" y="2">В</text>
    </g></g>`;
}

// Точки месторождений отмечают районы. Вышка служит условным знаком.
const deposits=[
  ['Северо-Тамбейское',390,73,18,0,10],
  ['Западно-Тамбейское',352,91,16,-11,8],
  ['Южно-Тамбейское',379,113,19,8,5],
  ['Харасавэйское',273,154,28],
  ['Крузенштернское',252,190,22,6,10],
  ['Бованенковское',296,206,30],
  ['Новопортовское',376,335,28,0,9],
  ['Утреннее',498,204,30,2,9],
  ['Геофизическое',478,265,30,4,10],
  ['Трёхбугорное',488,300,22,2,9]
];
function industry(kind,x,y,width){
  const index=['yamal','arctic','locomotive','carrier'].indexOf(kind);
  const height=width*2/3;
  return `<svg x="${x-width/2}" y="${y-height}" width="${width}" height="${height}"
    viewBox="${index%2*768} ${index<2?0:512} 768 512" overflow="hidden">
    <use href="#industrial-symbols"/>
  </svg>`;
}

function atlasGround(){
  return `<defs>
    <image id="atlas-symbols" href="assets/atlas-icons.webp" width="1536" height="1024"/>
    <image id="industrial-symbols" href="assets/atlas-industry.webp" width="1536" height="1024"/>
    <filter id="ink-cut" color-interpolation-filters="sRGB" x="-2%" y="-2%" width="104%" height="104%">
      <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -5 0 0 5 0"/>
    </filter>
    <path id="gydan-bay" d="M490 107 C507 135 520 135 562 147"/>
    <path id="rail" d="M284 216 Q289 236 307 253 C316 264 289 278 307 292 S329 322 331 334 L334 350"/>
    <path id="road" d="M254 148 L265 162 270 176 280 190 284 211"/>
    <path id="anchor" d="M0 -6a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0 -3M0 -3V6M-3 -1H3M-5 1Q-5 4 0 6Q5 4 5 1M-6 3l1 -2 1 2M4 3l1 -2 1 2"/>
    ${trails.map((trail,i)=>`<path id="leg-${i}" d="${trail}"/>`).join('')}
  </defs>
  <image class="terrain" href="assets/atlas-oblique.webp" x="165" y="0" width="500" height="350" opacity=".87" preserveAspectRatio="none"/>
  <g fill="none" stroke="#14324e" stroke-linejoin="round">
    <use href="#rail" stroke="#fff9e9" stroke-width="4.1"/>
    <use href="#rail" stroke-width="2.8"/><use href="#rail" stroke="#fff9e9" stroke-width="1.55" stroke-dasharray="2.6 2.6"/>
    <path d="M326 329L329 345M334 328L337 344" stroke-width="1.4"/>
    <use href="#road" stroke-width="2.8"/><use href="#road" stroke="#fff9e9" stroke-width="1.5"/>
    <circle cx="284" cy="216" r="2.8" fill="#fff9e9"/>
    <circle cx="305" cy="251" r="2.8" fill="#fff9e9"/>
  </g>
  <g class="trails" fill="none" stroke-linecap="round">
    ${trails.map((_,i)=>`<use href="#leg-${i}" stroke="#fffbec" stroke-width="2.5"/><use href="#leg-${i}" stroke="#9c4424" stroke-width="1.1" stroke-dasharray="2 3"/>`).join('')}
  </g>
  <path class="travel-line" fill="none" stroke="#bd5223" stroke-width="1.6" stroke-linecap="round" pathLength="1"/>
  <g class="etchings">
    ${etching('ship',264,76,57)}
    ${etching('station',369,31,17)}
    ${deposits.map(([name,x,y,size])=>`<g><title>${name} месторождение</title>${etching('rig',x,y,size)}</g>`).join('')}
    ${industry('yamal',381,153,58)}
    ${industry('arctic',465,164,64)}
    ${industry('carrier',421,101,34)}
    ${industry('locomotive',302,300,40)}
    ${etching('herd',368,292,52)}
    ${etching('tents',643,294,37)}
    ${etching('herd',592,307,61)}
  </g>
  <g class="chart-labels">
    <text class="water sea" transform="translate(265 97) rotate(-24)">Карское море</text>
    <text class="water" transform="translate(431 250) rotate(-88)">Обская губа</text>
    <text class="water fine"><textPath href="#gydan-bay" startOffset="50%" textLength="65" lengthAdjust="spacingAndGlyphs">Гыданская губа</textPath></text>
    <text class="region" transform="translate(374 206) rotate(-16)">Ямал</text>
    <text class="region" transform="translate(588 219) rotate(-11)">Гыдан</text>
    <text x="369" y="39" class="fine">о. Белый</text>
    <text class="lng" x="376" y="161">Ямал СПГ</text>
    <text class="lng" x="477" y="171">Арктик СПГ 2</text>
    <text x="383" y="171" class="port-label">Сабетта</text>
    <text x="461" y="181" class="port-label">Утренний</text>
    ${deposits.filter(f=>f.length===6).map(([name,x,y,,dx,dy])=>`<text class="deposit" x="${x+dx}" y="${y+dy}">${name}</text>`).join('')}
    <text x="271" y="238" class="fine">ст. Карская</text>
    <text x="269" y="258" class="fine">ст. Бованенково</text>
    <text x="299" y="328" class="fine">мост через Юрибей</text>
    <text x="300" y="344" class="fine">к ст. Обская</text>
    <text class="terminus" x="558" y="340">Антипаюта</text>
    <text x="609" y="316" class="fine">Оленьи пастбища</text>
  </g>
  <g fill="#fdf8ec" stroke="currentColor" stroke-width="1.3">
    <circle cx="383" cy="145" r="2.6"/><circle cx="461" cy="150" r="2.6"/><circle cx="556" cy="320" r="2.6"/>
  </g>
  <g class="port-sign" fill="none" stroke="#0d355b" stroke-width="1.1" stroke-linecap="round">
    <use href="#anchor" x="411" y="159"/><use href="#anchor" x="433" y="170"/>
  </g>${windRose()}`;
}

function convoy(){
  // Вездеход и гусеничный прицеп. Оси колёс совпадают с центрами вращения.
  const rollers=(n)=>Array.from({length:n},(_,i)=>`<g transform="translate(${i*6} 0)">
    <circle r="2.5" fill="#47607b" stroke="#ece6d4" stroke-width=".6"/>
    <path class="spoke" d="M0 -2v4M-2 0h4" stroke="white" stroke-width=".55"/></g>`).join('');
  return `<g class="convoy" fill="#163150" stroke="#142d48" stroke-width=".85" stroke-linejoin="round">
    <ellipse cy="1.5" rx="19" ry="1.8" fill-opacity=".25" stroke="none"/>
    <path d="M-14 -9H15L10 0H-10Z" fill="#ece7d6"/>
    <path d="M-11 -6H11Q16 -6 12 -1L10 1H-10L-14 -3Q-15 -6 -11 -6Z" stroke="#fff7df"/>
    <g transform="translate(-9 -2.7)">${rollers(4)}</g>
    <g class="chassis">
      <path d="M-15 -7V-16L-13 -18H1V-20H9L13 -13H16L17 -7Z" stroke="#fffaec" stroke-width="1.25"/>
      <path d="M1 -7V-19H9L13 -13H16V-7Z" fill="#b65526"/>
      <path d="M3 -17H8L10 -13H3Z M10 -17L13 -13H12Z M-12 -15h4v3h-4Z M-5 -15h4v3h-4Z" stroke-width=".55" fill="#e7f1f6"/>
      <path d="M-15 -8H16M-14 -10H0M-13 -16H0M-12 -19H0" stroke="#c2cecf" stroke-width=".55"/>
      <path d="M-11 -18V-28" stroke-width=".65"/><path d="M-11 -28L-19 -26L-11 -23" fill="#b54116" stroke="#f6ead7" stroke-width=".45"/>
      <circle cx="16" cy="-10" r="1.35" fill="#ffe39a"/>
    </g>
    <g class="powder" fill="#f9f4e6" stroke="none"><circle cx="-16" cy="-2" r="2.4"/><circle cx="-21" cy="-4" r="2"/><circle cx="-24" cy="-1" r="1.6"/></g>
  </g>
  <g class="trailer" stroke="#102942" fill="#163150" stroke-width=".8">
    <path d="M-10 -6H10L6 0H-6Z"/>
    <g transform="translate(-6 -2.7)">${rollers(3)}</g>
    <path d="M-10 -6V-14L-8 -16H7L10 -13V-6Z" stroke="#fff9e6"/>
    <path d="M-9 -8H9M-6 -16V-8M6 -16V-8" stroke="#cdccc1"/>
    <path d="M-4 -13H-1V-10H-4Z M1 -13H4V-10H1Z" fill="#e6ecec" stroke="none"/>
  </g>`;
}

function atlasMarkup(){
  return `<section class="atlas" aria-labelledby="atlas-title">
    <div class="atlas-intro">
      <h2 id="atlas-title">Подземная мерзлота</h2>
      <p>В мёрзлых породах Ямала и Гыдана лёд образует тонкие прослойки, клинья и многометровые пласты.</p>
      <p>Юрий Баду посвятил жизнь изучению этих толщ. В их строении он искал следы древних морей.</p>
    </div>
    <div class="atlas-window" id="arctic-map">
      <svg class="chart" viewBox="207 0 458 350" preserveAspectRatio="none" role="group" aria-label="Карта районов исследований. Выберите одну из пяти точек">
        <g aria-hidden="true">${atlasGround()}${convoy()}</g>
        ${stations.map(({x,y,place,name,label:[dx,dy,align]},i)=>`<g transform="translate(${x} ${y})" class="site-mark" role="button" tabindex="0"
          aria-label="${place}, ${name.toLowerCase()}" aria-pressed="false">
          <title>${place}. ${name}</title>
          <circle class="pulse" r="10"/>
          <circle class="pin" r="4.2"/>
          <circle fill="currentColor" r="2.7"/>
          <text text-anchor="${align||'middle'}" x="${dx}" y="${dy}">${place}</text>
          <circle r="13" fill="transparent"/>
        </g>`).join('')}
      </svg>
    </div>
    <button class="enlarge" aria-expanded="false" aria-controls="arctic-map">
      <svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <circle cx="10" cy="10" r="7.2"/><path d="M15 15l7 7M6 10h8"/><path class="plus" d="M10 6v8"/>
      </svg><span>Увеличить карту</span>
    </button>
    <div class="atlas-reader" role="group" aria-label="Примеры подземных льдов" aria-roledescription="карусель">
      <div class="plates" aria-hidden="true">
        ${stations.map((s,i)=>`<img src="assets/ice-${s.art}.webp" alt="" ${i?'fetchpriority="low"':''}>`).join('')}
      </div>
      <div class="transport">
        <button class="prev-ice" aria-label="Предыдущий пример">${icon('back')}</button>
        <span class="ordinal"></span><span class="duration"><i></i></span><span>${countLabel(stations.length)}</span>
        <button class="next-ice" aria-label="Следующий пример">${icon('arrow')}</button>
        <button class="motion"><svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>${icon('play')}</button>
      </div>
      <div class="observation" aria-live="off" aria-atomic="true">
        <p class="locality"></p><h3></h3><p class="description-ice"></p>
        <a class="book-source"></a>
      </div>
    </div>
  </section>
  <div class="atlas-key">
    <ul aria-label="Условные обозначения">
      <li><i class="key-stop"></i>Район наблюдений</li>
      <li><i class="key-route"></i>Условный маршрут</li>
      <li><i class="key-road"></i>Автодорога</li>
      <li><i class="key-rail"></i>Железная дорога</li>
      ${[['rig','Месторождение'],['port','Порт, терминал'],['herd','Оленьи пастбища']].map(([k,t])=>`<li><svg viewBox="0 0 32 32" aria-hidden="true">${etching(k,16,32,32)}</svg>${t}</li>`).join('')}
    </ul>
    <details><summary>О карте и источниках</summary>
      <p>Маршрут партии вымышлен. На Ямале путь ведёт от Харасавэя через Бованенково и озеро Нейто к Сабетте. На Гыдане партия едет от «Арктик СПГ 2» через полуостров Явай и реку Периптаветосе к Антипаюте. Цветные точки указывают районы исследований. Вид с юга на Карское море. Высота берегов и размеры сооружений преувеличены. Рисунки передают общий вид льда, без масштаба. Точные описания и полевые фотографии можно найти в книгах по ссылке под каждым рисунком.</p>
      <p>В основе гравюры лежат очертания берегов ${outside('https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/','Natural Earth')}. На карту нанесены ${outside('https://www.gsprom.ru/projects/oil-and-gas-fields/','месторождения')}, ${outside('https://yamaltransstroy.com/obekty/obustroystvo-senoman-aptskikh-zalezhey-kharasaveyskogo-gkm-rekonstruktsiya-i-stroitelstvo-avtomobiln/','автодорога Харасавэй - Бованенково')}, ${outside('https://lgt.ru/projects/zhd-linii-obshchego-polzovaniya/dostroyka-zheleznodorozhnoy-linii-obskaya-bovanenkovo','железная дорога')} и ${outside('https://www.aari.ru/assets/files/1577/cspfhv-1577-tezisy-2024-22-23-10-10web.pdf#page=89','портовые сооружения')}. Стада на рисунке обозначают ${outside('https://rscf.ru/project/25-24-00075/','пастбища')} без указания их границ.</p>
      <p>На противоположных берегах Обской губы расположены ${outside('https://www.novatek.ru/common/upload/doc/Novatek_AR25_rus.pdf#page=18','«Ямал СПГ» и «Арктик СПГ 2»')}. Их сырьевая база, соответственно, Южно-Тамбейское и Утреннее месторождения. Железная дорога идёт от станции Обская через Бованенково до станции Карская. На гравюре показан северный участок.</p>
      <p>Условные знаки обозначают месторождения независимо от стадии освоения. На Ямале отмечены Харасавэйское, Бованенковское, Крузенштернское, ${outside('https://reports.geologyscience.ru/kadastr_view_one.php?id=37948','Северо-Тамбейское')}, ${outside('https://reports.geologyscience.ru/kadastr_view_one.php?id=35741','Западно-Тамбейское')}, Южно-Тамбейское и ${outside('https://reports.geologyscience.ru/kadastr_view_one.php?id=44622','Новопортовское')}. На Гыдане показаны Утреннее, ${outside('https://www.novatek.ru/common/upload/doc/Strategy30RUS%281%29.pdf#page=28','Геофизическое и Трёхбугорное')}.</p>
      <p>Иллюстрации созданы с помощью ImageGen. <a href="#photos/field?photo=7.13">Полевые фотографии из «Криолитологии» ${icon('arrow')}</a></p>
    </details>
  </div>`;
}

// Один такт управляет и перемещением партии, и сменой иллюстраций.
function startAtlas(root){
  const find=selector=>root.querySelector(selector);
  const marks=[...root.querySelectorAll('.site-mark')];
  const plates=[...root.querySelectorAll('.plates img')];
  const motion=find('.motion'), progress=find('.duration i'), source=find('.book-source');
  const vehicle=find('.convoy'), trailer=find('.trailer');
  const line=find('.travel-line');
  const less=matchMedia('(prefers-reduced-motion: reduce)');
  const legs=new Map(trails.map((trail,i)=>{
    const path=find('#leg-'+i);
    return [trail,{path,length:path.getTotalLength()}];
  }));
  // Отдельный подъезд от завода не создаёт шестого примера в карусели.
  const stopMs=2750, yamalMs=9750, gydanMs=yamalMs/.8;
  let current=0, elapsed=0, previousTime, leg, approachMs, driveMs, totalMs;
  let playing=!less.matches, visible=false, raf=0;

  function position(node,d,scale){
    const path=leg.path;
    const p=path.getPointAtLength(d);
    const a=path.getPointAtLength(d-2), b=path.getPointAtLength(d+2);
    // На крутых поворотах сохраняем направление кабины до конца участка.
    const sign=stations[current].heading??1;
    const slope=Math.atan2((b.y-a.y)*sign,Math.abs(b.x-a.x));
    node.setAttribute('transform',`translate(${p.x} ${p.y}) rotate(${slope*13}) scale(${sign*scale} ${scale})`);
  }
  function draw(){
    const station=stations[current];
    const approaching=elapsed<approachMs;
    const trail=approaching?station.approach:station.trail;
    if(leg!==legs.get(trail)){
      leg=legs.get(trail);
      line.setAttribute('d',trail);
    }
    const movingMs=approaching?elapsed:elapsed-approachMs-stopMs;
    const t=Math.max(0,Math.min(1,movingMs/(approaching?approachMs:driveMs)));
    const fraction=t+t*t-t**3;
    const d=leg.length*fraction;
    line.style.strokeDasharray=fraction+' 1';
    position(vehicle,d,.77);
    position(trailer,Math.max(0,d-24),.72);
    trailer.style.opacity=Math.min(1,Math.max(0,Math.min((d-23)/7,(leg.length-d)/8)));
    progress.style.transform='scaleX('+elapsed/totalMs+')';
    root.classList.toggle('driving',t>0&&t<1);
  }
  const enlarge=find('.enlarge'), frame=find('.atlas-window');
  function centerSite(){
    if(root.classList.contains('expanded')){
      frame.scrollLeft=(stations[current].x-207)/458*frame.scrollWidth-frame.clientWidth/2;
    }
  }
  enlarge.onclick=()=>{
    const expanded=root.classList.toggle('expanded');
    enlarge.setAttribute('aria-expanded',expanded);
    enlarge.querySelector('span').textContent=expanded?'Свернуть карту':'Увеличить карту';
    centerSite();
    if(expanded){
      playing=false;
      sync();
      frame.scrollIntoView({block:'start'});
    }
  };
  function show(i){
    current=(i+stations.length)%stations.length;
    const s=stations[current];
    approachMs=s.approach?5000:0;
    driveMs=s.region==='Гыдан'?gydanMs:yamalMs;
    totalMs=approachMs+stopMs+driveMs+(s.finish?1500:0);
    marks.forEach((mark,j)=>{
      mark.setAttribute('aria-pressed',j===current);
      plates[j].classList.toggle('on',j===current);
    });
    find('.locality').textContent=s.region+' · '+s.place;
    find('.ordinal').textContent=countLabel(current+1);
    find('.observation h3').textContent=s.name;
    find('.description-ice').textContent=s.note;
    source.href=readerPath(s.book,s.page);
    source.innerHTML=icon('book')+' '+s.caption+', с. '+s.page+' '+icon('open');
    source.title=bookByKey(s.book).title;
    elapsed=playing?0:approachMs;
    centerSite();
    draw();
  }
  function tick(now){
    if(previousTime!==undefined) elapsed+=Math.min(100,now-previousTime);
    previousTime=now;
    if(elapsed>=totalMs)show(current+1);
    else draw();
    raf=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(raf);
    previousTime=undefined;
    const moving=playing && visible && !document.hidden;
    root.classList.toggle('running',moving);
    root.classList.toggle('paused',!playing);
    motion.title=playing?'Приостановить показ':'Продолжить показ';
    motion.setAttribute('aria-label',motion.title);
    find('.observation').setAttribute('aria-live',playing?'off':'polite');
    if(moving)raf=requestAnimationFrame(tick);
  }
  function choose(i){
    playing=false;
    sync();
    show(i);
  }
  function onPreference(){
    if(less.matches){
      playing=false;
      sync();
    }
  }
  motion.onclick=()=>{playing=!playing;sync();};
  find('.prev-ice').onclick=()=>choose(current-1);
  find('.next-ice').onclick=()=>choose(current+1);
  marks.forEach((mark,i)=>{
    mark.onclick=()=>choose(i);
    mark.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        choose(i);
      }
    };
  });
  root.onkeydown=e=>{
    if(e.key==='Escape' && root.classList.contains('expanded'))enlarge.click();
    if(e.altKey||e.metaKey||e.ctrlKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    choose(current+(e.key==='ArrowLeft'?-1:1));
    if(marks.includes(e.target))marks[current].focus({preventScroll:true});
  };
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
  document.addEventListener('visibilitychange',sync);
  less.addEventListener('change',onPreference);
  window.addEventListener('resize',centerSite);
  show(0);
  sync();
  observer.observe(root);
  return ()=>{
    playing=false;
    observer.disconnect();
    cancelAnimationFrame(raf);
    document.removeEventListener('visibilitychange',sync);
    less.removeEventListener('change',onPreference);
    window.removeEventListener('resize',centerSite);
  };
}
