"use strict";

// Номера в первых десяти ссылках ?n=... относились к авторской подборке.
const legacyPhotos = ['7.13','7.14','7.16','7.17','7.18','7.2','7.3','4.8','3.4','5.6'];
const chapterNames = {
  2:'Основные типы криолитогенеза', 3:'Генетические типы мёрзлых толщ',
  4:'Криолитогенез в области денудации и сноса', 5:'Область стабилизации аккумуляции и сноса',
  7:'Криолитогенез макроледяных образований'
};

// Короткие заголовки для навигации. Полная подпись в каталоге взята из книги.
const photoTitles = {
  2:['Денудация и стабилизация','Область аккумуляции','Полигонально-блочный рельеф','Полигонально-валиковый рельеф'],
  3:['Слоистая текстура','Линзовидная текстура','Линзовидно-плетенчатая текстура','Сетчатая текстура','Угловато-прерывистая текстура','Базальная текстура'],
  4:['Полярный Урал','Каменные полосы Шпицбергена','Кольца на склоне','Кольцо на равнине','Базальты Северной Земли','Таймыр','Северная Земля','Горный Алтай','Выпуклое пятно-медальон','Плоское пятно-медальон'],
  5:['Двухъярусная жила','Бугор пучения','Северная Якутия','Грунтовая жила','След ледяной жилы','Сортировка обломков','Ледяные стебельки'],
  7:['Река Омолой','Нижняя часть жилы','Лёд синкриогенной жилы','Река Мус-Хая','Байджерахи','Растущая жила','Ледяные пояски','Реликтовые льды едомы','Башаринский ледник','Остатки ледника в морене','Разрез «Ледяная гора»','Река Юрибей','Озеро Нейто, северный Ямал','Шток повторной инъекции','Река Сеяха Мутная','Периптаветосе, левый фрагмент','Периптаветосе, правый фрагмент','Льдогрунтовый шток','Река Тадибеяха','Озеро Четыркуль','Северный Ямал','Подошва ледяной залежи','Слои пластового льда']
};

function bookAlbum(){
  return coursePhotos.map(([no,page,caption,credit,stem])=>{
    const [chapter,part]=no.split('.');
    const title=photoTitles[chapter][part-1];
    return {no,chapter,title,caption,credit:credit==='автора'?'Фото Ю. Б. Баду':'Фото '+credit,
      source:'«Криолитология», с. '+page, url:readerPath('course',page),
      file:'field/'+stem+'.jpeg',colorFile:'field/color/'+stem+'.webp'};
  });
}

function peopleAlbum(){
  return [photos[1],photos[0],photos[2],
    ['exhibit-0.jpg','Книжная выставка в МГУ','Читальный зал географического факультета. Выставка к 80-летию кафедры криолитологии и гляциологии, ноябрь 2024 года.','Географический факультет МГУ','https://t.me/msugeograph/1899'],
    ['exhibit-1.jpg','Книги Юрия Баду','На выставке в МГУ представлены «Криолитология», «Криогенная толща газоносных структур Ямала» и «Криолитогенез».','Географический факультет МГУ','https://t.me/msugeograph/1899']
  ].map(([file,title,caption,source,url])=>({file,title,caption,source,url}));
}

function photoIndex(list){
  return `<select class="photo-index" aria-label="Перейти к фотографии по главе и номеру">${Object.entries(chapterNames).map(([key,name])=>
    `<optgroup label="Глава ${key}. ${name}">${list.filter(p=>p.chapter===key).map(p=>
      `<option value="${p.no}">${p.no} · ${p.title}</option>`).join('')}</optgroup>`).join('')}</select>`;
}

function gallery(album,args){
  const field=album!=='people';
  const list=field?bookAlbum():peopleAlbum();
  const legacy=Number(args.get('n'))-1;
  const selected=args.get('photo')||legacyPhotos[legacy];
  let pos=field?list.findIndex(p=>p.no===selected):legacy;
  if(!list[pos])pos=0;
  let color=field && args.get('color')!=='0';
  const photoSrc=p=>'assets/'+(color?p.colorFile:p.file);
  const base=field?'#photos/field':'#photos/people';
  main.innerHTML=titleStrip('Фотографии','Фотоальбом')+`
    <section class="gallery wrap light-photos" aria-label="Фотографии">
      <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs><filter id="photo-light" color-interpolation-filters="sRGB">
          <feComponentTransfer>
            <feFuncR type="gamma" amplitude="1" exponent=".76"/>
            <feFuncG type="gamma" amplitude="1" exponent=".76"/>
            <feFuncB type="gamma" amplitude="1" exponent=".76"/>
          </feComponentTransfer>
        </filter></defs>
      </svg>
      <div class="tabs">
        <a href="#photos/field" ${field?'aria-current="page"':''}>«Криолитология»</a>
        <a href="#photos/people" ${field?'':'aria-current="page"'}>Учёный и коллеги</a>
        ${field?photoIndex(list):''}
      </div>
      <div class="spread">
        <div class="photo-slot">
          <div class="viewer">
            <button class="frame" aria-label="Увеличить снимок" aria-haspopup="dialog">
              <img alt="" draggable="false"><span class="zoom-icon" aria-hidden="true">${icon('search')}</span>
            </button>
            <div class="photo-bar">
              <div class="arrows">
                <button aria-label="Предыдущий снимок">${icon('back')}</button>
                <span class="counter"></span>
                <button aria-label="Следующий снимок">${icon('arrow')}</button>
              </div>
              <div class="photo-tools">
                <button class="photo-light" aria-label="Осветлить фотографии" aria-pressed="true" title="Вернуть исходную яркость">
                  <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
                </button>
                ${field?`<div class="photo-modes" role="group" aria-label="Версия снимка">
                <button data-color="0">Оригинал</button>
                <button data-color="1">Раскраска</button></div>`:''}
              </div>
            </div>
            <p class="color-note" hidden>Цвета подобраны с помощью ИИ и могут отличаться от реальных.</p>
            <p class="photo-status" role="status" hidden></p>
          </div>
        </div>
        <div class="description">
          <article aria-live="polite" aria-atomic="true"></article>
          <div class="thumbs" aria-label="Миниатюры">
            ${list.map((p,i)=>`<button data-index="${i}" aria-label="${p.no||i+1}. ${esc(p.title)}" title="${p.no||i+1}. ${esc(p.title)}">
              <img src="${photoSrc(p)}" alt="" loading="lazy"></button>`).join('')}
          </div>
          ${field?'<button class="all-photos" aria-expanded="false">Все 50 снимков</button>':''}
        </div>
      </div>
      <dialog class="lightbox" aria-label="Увеличенная фотография">
        <div class="lightbox-head"><strong aria-live="polite"></strong>
          <button class="close-photo" aria-label="Закрыть просмотр" autofocus>Закрыть <span aria-hidden="true">×</span></button>
        </div>
      </dialog>
    </section>`;
  const dialog=$('.lightbox'), viewer=$('.viewer'), frame=$('.frame'), slot=$('.photo-slot');
  const select=$('.photo-index'), all=$('.all-photos'), thumbs=Array.from(document.querySelectorAll('.thumbs button'));
  const modes=Array.from(document.querySelectorAll('.photo-modes button'));
  const status=$('.photo-status');
  const light=$('.photo-light');
  light.onclick=()=>{
    const on=$('.gallery').classList.toggle('light-photos');
    light.setAttribute('aria-pressed',on);
    light.title=on?'Вернуть исходную яркость':'Осветлить фотографии';
  };

  function updateThumbnails(){
    const expanded=all?.getAttribute('aria-expanded')==='true';
    thumbs.forEach((button,i)=>{
      button.hidden=!expanded && Math.floor(i/10)!==Math.floor(pos/10);
      button.setAttribute('aria-pressed',i===pos);
      if(!button.hidden){
        const src=photoSrc(list[i]);
        const img=button.querySelector('img');
        if(img.getAttribute('src')!==src)img.src=src;
      }
    });
  }
  function show(index,save=true){
    pos=(index+list.length)%list.length;
    const p=list[pos];
    const src=photoSrc(p);
    const img=new Image();
    img.draggable=false;
    img.alt=(color?'Раскраска. ':'')+p.caption;
    status.hidden=true;
    img.onerror=()=>{
      if(!img.isConnected)return;
      status.textContent='Не удалось загрузить снимок. Выберите его ещё раз.';
      status.hidden=false;
    };
    frame.querySelector('img').replaceWith(img);
    img.src=src;
    const number=countLabel(pos+1)+' / '+countLabel(list.length);
    $('.counter').textContent=number;
    $('.lightbox-head strong').textContent=(field?p.no+' · ':'')+p.title;
    $('.color-note').hidden=!color;
    modes.forEach((button,i)=>button.setAttribute('aria-pressed',Boolean(i)===color));
    const link=field?`<a href="${esc(p.url)}">${icon('book')} ${p.source}</a>`:outside(p.url,p.source+' '+icon('open'));
    const seminar=['7.16','7.17'].includes(p.no)?'<p>'+outside(watch(films[1],6765),'Обсуждение на семинаре, 1:52:45 '+icon('play'))+'</p>':'';
    $('.description article').innerHTML=`
      ${copper(field?'Глава '+p.chapter+' · Фото '+p.no:'Учёный и коллеги')}
      <h2>${esc(p.title)}</h2>
      ${p.caption===p.title+'.'?'':'<p>'+esc(p.caption)+'</p>'}
      ${field?`<p class="credit">${esc(p.credit)}</p>`:''}
      ${link}${seminar}`;
    if(select)select.value=p.no;
    updateThumbnails();
    if(save){
      const query=field?'photo='+p.no+'&color='+Number(color):'n='+(pos+1);
      history.replaceState(null,'',base+'?'+query);
    }
  }

  if(all)all.onclick=()=>{
    const expand=all.getAttribute('aria-expanded')!=='true';
    all.setAttribute('aria-expanded',expand);
    all.textContent=expand?'Свернуть миниатюры':'Все 50 снимков';
    updateThumbnails();
    if(!expand)frame.scrollIntoView({block:'nearest'});
  };
  thumbs.forEach((button,i)=>button.onclick=()=>{
    show(i);
    if(frame.getBoundingClientRect().top<0)frame.scrollIntoView({block:'start'});
  });
  if(select)select.onchange=()=>show(list.findIndex(p=>p.no===select.value));
  modes.forEach((button,i)=>button.onclick=()=>{color=Boolean(i);show(pos);});
  $('.arrows button').onclick=()=>show(pos-1);
  $('.arrows button:last-child').onclick=()=>show(pos+1);

  // В диалоге и на странице используется один просмотр с общей позицией.
  function toggleSize(){
    if(dialog.open){dialog.close();return;}
    slot.style.height=frame.offsetHeight+'px';
    dialog.append(viewer);
    frame.setAttribute('aria-label','Уменьшить снимок');
    dialog.showModal();
  }
  dialog.onclose=()=>{
    slot.append(viewer);
    slot.style.height='';
    frame.setAttribute('aria-label','Увеличить снимок');
    if(frame.isConnected)frame.focus({preventScroll:true});
  };
  $('.close-photo').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
  let start=null, swiped=false;
  frame.onpointerdown=e=>{
    swiped=false;
    start=e.isPrimary && e.button===0?{x:e.clientX,y:e.clientY}:null;
    if(start)frame.setPointerCapture(e.pointerId);
  };
  frame.onpointercancel=()=>{start=null;};
  // Горизонтальный жест не запускает инерционную прокрутку, которая забирает следующее касание.
  frame.addEventListener('touchmove',e=>{
    if(!start || e.touches.length!==1 || !e.cancelable)return;
    const {clientX,clientY}=e.touches[0];
    if(Math.abs(clientX-start.x)>Math.max(10,1.5*Math.abs(clientY-start.y)))e.preventDefault();
  },{passive:false});
  frame.onpointerup=e=>{
    if(!start)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    start=null;
    if(Math.abs(dx)>Math.max(38,1.5*Math.abs(dy))){
      swiped=true;
      show(pos+(dx<0?1:-1));
    }
  };
  frame.onclick=e=>{if(!swiped || !e.detail)toggleSize();swiped=false;};
  // Маршрутизатор передаёт фокус основному блоку.
  main.onkeydown=e=>{
    if(e.target===select||e.altKey||e.ctrlKey||e.metaKey)return;
    const key={ArrowRight:pos+1,ArrowLeft:pos-1,Home:0,End:list.length-1};
    if(!Object.hasOwn(key,e.key))return;
    e.preventDefault();
    show(key[e.key]);
    if(e.target.closest('.thumbs'))thumbs[pos].focus({preventScroll:true});
  };
  show(pos,false);
}
