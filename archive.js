"use strict";
const $ = selector => document.querySelector(selector);
const main = $('main');
const nameFull = 'Юрий Борисович Баду';
const bookByKey = key => books.find(b=>b.key===key);
const featureKeys = ['course','genesis','ice','harasavey'];
const displayBooks = [...featureKeys.map(bookByKey), ...books.filter(b=>!featureKeys.includes(b.key))];
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const outside = (url,text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const glyphs = {
  download:'M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4',
  arrow:'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',
  search:'M17 17l5 5M19 10.8a8.2 8.2 0 1 1-16.4 0 8.2 8.2 0 1 1 16.4 0',
  book:'M12 6Q7 2 1 4v15q6-2 11 2 5-4 11-2V4q-6-2-11 2v15',
  grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z', list:'M8 5h14M8 12h14M8 19h14M2 5h1M2 12h1M2 19h1',
  copy:'M8 8h12v13H8ZM4 16H3V3h12v1', link:'M14 9a4 4 0 0 0-6 1l-4 4a4.5 4.5 0 0 0 6 6l2-2M10 15a4 4 0 0 0 6-1l4-4a4.5 4.5 0 1 0-6-6l-2 2',
  play:'M7 4v16l13-8Z', open:'M5 19 19 5M6 5h13v13'
};
function icon(key){
  return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key]}"/></svg>`;
}
const portrait = '<img src="assets/portrait.webp" alt="Гравюра по фотографии Ю. Б. Баду">';


const countLabel = n => String(n).padStart(2,'0');
const groups={books:['Книги','Книга'],articles:['Статьи','Статья'],talks:['Доклады','Доклад'],abstracts:['Тезисы','Тезисы'],courses:['Курсы','Курс']};
const normalized=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
const lookup=new Map(works.map(r=>[r.id,normalized([r.title,r.subtitle,r.year,r.authors,r.type,r.source,r.note].join(' '))]));
const person=(s)=>s.replace(/([А-ЯЁ]\.)([А-ЯЁ]\.)/g,'$1 $2');
const menu=$('.menu');
function closeMenu(){
  $('header').classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}
menu.onclick=()=>menu.setAttribute('aria-expanded',$('header').classList.toggle('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
$('.skip').onclick=e=>{e.preventDefault();main.focus();};
$('a[href="#top"]').onclick=e=>{e.preventDefault();scrollTo(0,0);$('.brand').focus();};
const creditLink=(key,text)=>outside(dossier[key][1],(text||dossier[key][0])+' '+icon('open'));
const copper=t=>`<div class="copper">${t}</div>`;
const motto='В поисках следов морских трансгрессий';
const focusText='Строение и льдистость толщ вечномёрзлых пород над газоносными залежами севера Западной Сибири.';
function frontispiece(){
  const ornament='<svg viewBox="0 0 260 20" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M0 10h111m38 0h111M127 10l-5-3-5 3 5 3zm6 0 5-3 5 3-5 3zm-3-2-3-4 3-3 3 3zm0 4-3 4 3 3 3-3z"/></svg>';
  main.innerHTML=`<section class="diary" aria-label="Собрание трудов Юрия Борисовича Баду">
    <div class="leaves">
      <div class="engraving" role="img" aria-label="Геологи с молотком и лопатой изучают обнажение многолетнемёрзлых пород на берегу"></div>
      <div class="front">
        <div class="author">
          <a class="etched" href="#bio" aria-label="Биография Юрия Борисовича Баду">${portrait}</a>
          <div><p class="discipline">Мерзлотовед, криолитолог.</p>
            <h1>Юрий<br>Борисович<br>Баду</h1>
          </div>
        </div>
        <p class="motto">${motto}</p>
        ${ornament}
        <p class="topic">${focusText}</p>
        <a class="bio-link" href="#bio">Биография ${icon('arrow')}</a>
      </div>
      <div class="bookmark" aria-hidden="true"></div>
      <div class="islands">
        <a class="papers" href="#works">
          <span class="vignette" aria-hidden="true"></span>
          <span><b>Научные труды ${icon('open')}</b><small>Книги, статьи и доклады</small></span>
        </a>
        <a class="snapshot" href="#photos/field?n=4">
          <span class="print"><img alt="Обнажение льда на Гыдане. Фото Ю. Б. Баду" src="assets/field/badu-7-17.jpeg"><i></i><i></i><i></i><i></i></span>
          <span><b>Фотографии ${icon('open')}</b><small>Полевые наблюдения</small></span>
        </a>
        <a class="footage" href="#video">
          <span class="vignette" aria-hidden="true"></span>
          <span><b>Видео ${icon('open')}</b><small>Лекции и семинары</small></span>
        </a>
      </div>
    </div>
  </section>`;
}
function hero(){
  return `<div class="shore bio-hero"><div class="wrap banner">
    <a href="#photos/people" class="portrait" aria-label="Фотографии">${portrait}</a>
    <div class="lead">${copper('Биография')}
      <h1>Юрий Борисович <br>Баду</h1>
      <p>Мерзлотовед, криолитолог.<br>Кандидат географических наук, доцент.</p>
    </div></div></div>`;
}
function titleStrip(title,label='',desc=''){
  return `<div class="strip shore"><div class="wrap">${copper(label)}<h1>${title}</h1>${desc?'<p>'+desc+'</p>':''}</div></div>`;
}
function binding(b){
  if(!b.cover)return `<span class="paper"><small>${b.year}</small>${esc(b.title)}</span>`;
  if(!local&&b.key==='gas')return '<span class="binding"><img src="assets/books/gas.jpg" alt="Титульный лист"></span>';
  return `<span class="binding ${b.key}"><img src="assets/${b.cover}" alt=""></span>`;
}
function shelf(list){
  return `<div class="shelf">${list.map(b=>`<div class="shelf-entry">
    <a class="volume" href="#work/${b.id}">${binding(b)}<span class="title">${esc(b.title)}</span></a>
    <div class="edition"><span class="year">${b.year}</span>
    ${b.pdf?`<a class="read" href="${esc(readerPath(b.key))}" aria-label="Читать «${esc(b.title)}»">${icon('book')} Читать</a>`:''}</div>
  </div>`).join('')}</div>`;
}
function lineItem(r){
  const label = r.type;
  let source = r.source.replace(/^в журнале |^в сборнике /i,'').replace(/, издательство .*?\(М\.\)/,'');
  if(source.length>118) source=source.slice(0,116).replace(/\s+\S*$/,'')+'…';
  return `<a class="record" href="#work/${r.id}">
    <span class="year">${r.year}</span>
    <div><h2 lang="${/^[A-Za-z]/.test(r.title)?'en':'ru'}">${esc(r.title)}</h2>
    <p>${esc(person(r.authors))} <span>·</span> ${esc(source||label)}</p></div>
    <span class="action-label">${r.textUrl||r.pdf?'PDF':r.html?'Текст':''}${icon('arrow')}</span></a>`;
}
const workOrder=(a,b)=>b.year-a.year||Number(/^[A-Za-z]/.test(a.title))-Number(/^[A-Za-z]/.test(b.title));
let previous=null;
function catalogue(page,args){
  let query=args.get('q')||'';
  let kind=Object.hasOwn(groups,args.get('type'))?args.get('type'):query?'all':'books';
  let mode=args.get('view')==='list'?'list':args.get('view')==='grid'?'grid':kind==='books'?'grid':'list';
  main.innerHTML=titleStrip('Научные труды')+`
    <section class="wrap catalogue" aria-label="Каталог публикаций">
      <form role="search" class="search">
        <label>${icon('search')}<input type="search" aria-label="Название, автор или год" autocomplete="off" placeholder="Название, автор или год"></label>
        <button class="button">Найти</button>
      </form>
      <div class="bar"><div class="filters" role="group" aria-label="Вид работы"></div>
        <div class="switch" role="group" aria-label="Отображение результатов">
          <button data-mode="grid" title="Плиткой" aria-label="Плиткой">${icon('grid')}</button>
          <button data-mode="list" title="Списком" aria-label="Списком">${icon('list')}</button>
        </div>
      </div>
      <div id="results" aria-live="polite"></div>
    </section>`;
  const input=$('.search input');
  input.value=query;
  function refresh(save=true){
    const terms=normalized(query).split(' ');
    const matches=r=>terms.every(word=>lookup.get(r.id).includes(word));
    const filtered=works.filter(matches);
    const choices=query?{all:['Все',''],...groups}:groups;
    const tabs=$('.filters');
    tabs.innerHTML=Object.entries(choices).map(([key,[text,type]])=>
      `<button data-type="${key}" aria-pressed="${kind===key}">${text} <small>${filtered.filter(r=>!type||r.type===type).length}</small></button>`).join('');
    const type=choices[kind][1];
    const list=kind==='books'&&mode==='grid'?displayBooks.filter(matches):filtered.filter(r=>!type||r.type===type).sort(workOrder);
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',mode===b.dataset.mode));
    $('#results').innerHTML=(!list.length?`<div class="empty"><h2>Ничего не найдено</h2><p>Попробуйте другое слово или смените раздел.</p><button class="button">Сбросить поиск</button></div>`:
      mode==='grid'&&kind==='books'?shelf(list):`<div class="rows ${mode}">${list.map(lineItem).join('')}</div>`);
    if($('.empty button'))$('.empty button').onclick=()=>{input.value='';search();input.focus();};
    if(save){
      const params=new URLSearchParams({type:kind,view:mode});
      if(query)params.set('q',query);
      history.replaceState(null,'','#'+page+'?'+params);
    }
    previous={hash:location.hash||'#home',y:0};
  }
  function search(){
    query=input.value.trim();
    kind=query?'all':'books';
    mode=kind==='books'?'grid':'list';
    refresh();
  }
  $('.search').onsubmit=e=>{e.preventDefault();search();};
  input.oninput=search;
  $('.filters').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    kind=b.dataset.type;
    mode=kind==='books'?'grid':'list';
    refresh();
    $('[data-type="'+kind+'"]').focus({preventScroll:true});
  };
  $('.switch').onclick=e=>{
    const b=e.target.closest('button');
    if(b){mode=b.dataset.mode;refresh();}
  };
  $('#results').onclick=e=>{if(e.target.closest('a'))previous.y=scrollY;};
  refresh(false);
}

function copyText(btn,value) {
  const label=btn.innerHTML;
  const success=()=>{btn.textContent='Скопировано';setTimeout(()=>{btn.innerHTML=label;},1900);};
  const fallback=()=>{
    const field=document.createElement('textarea');
    field.value=value;
    field.setAttribute('aria-label','Текст для копирования');
    btn.after(field);field.select();
    if(document.execCommand('copy')){field.remove();success();}
    else {btn.textContent='Скопируйте выделенный текст';btn.disabled=true;}
  };
  if(navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(success,fallback);
  else fallback();
}
function detail(work,args){
  const pdf=work.pdf?pdfPath(work.key):'';
  const talk=films.find(f=>f.record===work.id);
  const href=pdf||work.textUrl||work.html||work.reader||(talk?watch(talk):'');
  const link=local?work.doi||work.publisher||work.url:location.href.split('?')[0];
  const back=previous?.hash||(work.key?'#works':'#works?type=articles');
  const authors=person(work.authors);
  const type=work.key==='course'?'Учебное пособие':work.type;
  const source=work.source.replace(/^в журнале |^в сборнике /i,'');
  const cite=[authors, [work.title,work.subtitle].filter(Boolean).join('. ')+'.',work.key?source:work.year+'. '+source].filter(Boolean).join(' ');
  const actions=[
    pdf?`<a href="${readerPath(work.key)}">${icon('book')} Читать на сайте</a>
      <a class="download" href="${pdf}" download="${esc(downloadName(work))}">${icon('download')} Скачать PDF <small>${fileSize(work)}</small></a>`:
      href?outside(href,talk?icon('play')+' Смотреть на YouTube':icon('book')+(work.html?' Читать статью':' Читать PDF')):'',
    link?`<button class="link-copy">${icon('link')} ${local?'Ссылка на источник':'Скопировать ссылку'}</button>`:'',
  ].join('');
  const tabs={};
  const details=pdf&&work.key==='zones'?'<p class="warning">Скан неполный. Пропущено 18 печатных страниц (55-56, 65-66, 159-162, 165-166, 169-170 и 201-206).</p>':'';
  const sources=[
    work.reader&&outside(work.reader,'BookOnLime '+icon('open')),
    work.publisher&&outside(work.publisher,'Издательство МГУ '+icon('open')),
    work.url&&outside(work.url,'ИСТИНА МГУ '+icon('open')),
    work.translation&&outside(work.translation,'Перевод в PDF '+icon('open')),
    work.doi&&outside(work.doi,'DOI '+icon('open'))
  ].filter(Boolean).join('');
  if(work.note)tabs.about=['О книге',`<p>${esc(work.note)}</p><p class="credit">Редакционная аннотация</p>
    ${work.key==='course'?'<p><a href="#photos/field">Полевые снимки из книги '+icon('arrow')+'</a></p>':''}`];
  if(work.sections) tabs.contents=['Содержание',`<p class="credit">Избранные разделы.${pdf?' Нумерация по файлу PDF.':''}</p>
    ${work.sections.map(([n,t])=>`<a href="${esc(readerPath(work.key,n))}"><span class="chapter">${esc(t)}<b>${n}</b></span></a>`).join('')}`];
  tabs.cite=[work.key||work.type==='Статья'||work.type==='Тезисы'?'Как цитировать':'Описание',
    `<p>${esc(cite)}${work.doi?' '+esc(work.doi):''}</p><button class="copy-cite">${icon('copy')} Скопировать описание</button>`];
  const chosen=Object.hasOwn(tabs,args.get('part'))?args.get('part'):Object.keys(tabs)[0];
  main.innerHTML=`<section class="work-page">
    <div class="wrap"><a class="back" href="${esc(back)}">${icon('back')} ${previous?'Назад к трудам':work.key?'К книгам':'К трудам'}</a>
    <article class="detail ${work.key?'':'plain'}">
    ${work.key?`<aside>${pdf?'<a href="'+readerPath(work.key)+'">'+binding(work)+'</a>':binding(work)}</aside>`:''}
    <div class="data">${copper(type+' <span>·</span> '+work.year)}
      <h1 class="${work.title.length>28?'long':''}">${esc(work.title)}</h1>
      ${work.subtitle&&work.key!=='course'?'<p class="subtitle">'+esc(work.subtitle)+'</p>':''}
      <p class="authors">${esc(authors==='Баду Ю. Б.'?'Ю. Б. Баду':authors)}</p>
      <p class="imprint">${esc(source).replace(/ISBN [0-9-]+/g,'<span style="display:inline-block">$&</span>')}</p>
      ${work.role&& !['Автор монографии','Автор учебного пособия'].includes(work.role)?'<p class="role">Ю. Б. Баду · '+esc(work.role.toLowerCase())+'</p>':''}
      ${details}${work.issue?'<p class="warning">В ИСТИНЕ указан № 1. Статья есть в '+outside(work.issue,'оглавлении № 2')+'. Номер выпуска требует сверки.</p>':''}
      ${talk?.chapters?'<p class="credit">В описании видеозаписи указана другая дата семинара, 12 ноября 2020 года.</p>':''}
      ${work.key&&!pdf?'<p class="credit">Электронной копии в собрании пока нет.</p>':''}
      <div class="actions">${actions}</div>
      <div class="tabs" role="group" aria-label="Информация о работе">${Object.entries(tabs).map(([part,[t]])=>`<button data-part="${part}">${t}</button>`).join('')}</div>
      <div class="panel"></div>
      <div class="references">${sources}</div>
    </div></article></div></section>`;
  if(href)$('.actions a').className='button';
  if(pdf)$('aside a').setAttribute('aria-label','Читать PDF');
  if(link){
    const btn=$('.link-copy');
    if(local)btn.innerHTML=icon('link')+' Скопировать ссылку на источник';
    btn.onclick=()=>copyText(btn,link);
  }
  function selectPart(key){
    document.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',key===el.dataset.part));
    $('.panel').innerHTML=tabs[key][1];
    if($('.copy-cite'))$('.copy-cite').onclick=()=>copyText($('.copy-cite'),cite+(work.doi?' '+work.doi:''));
  }
  selectPart(chosen);
  $('.tabs').onclick=e=>{
    const key=e.target.closest('button')?.dataset.part;
    if(key){selectPart(key);history.replaceState(null,'','#work/'+work.id+'?part='+key);}
  };
}
function biography(){
  main.innerHTML=hero()+`<div class="wrap bio-body">
    <aside><a href="#photos/people" class="next">Фотографии ${icon('arrow')}</a>
      <a href="#video" class="next">Лекции и доклады ${icon('arrow')}</a>
      <a href="#works" class="next">Научные труды ${icon('arrow')}</a>
    </aside>
    <article><h2>Научный путь</h2>
    <ol class="timeline">${milestones.map(([y,t,key])=>`<li><b>${y}</b><div><p>${t}</p>${key.startsWith('#')?`<a href="${key}">${key==='#video'?'Смотреть лекцию':key.startsWith('#photos')?'Фотографии':'Открыть книгу'} ${icon('arrow')}</a>`:creditLink(key)}</div></li>`).join('')}</ol>
    <h2>Наблюдения на Ямале</h2>
    <p>В 1977 году на Ямале Юрий Борисович наблюдал, как со дна озёр поднимаются пузырьки газа. Через сорок лет он вернулся к этим наблюдениям в статье о газопроявлениях в морских отложениях полуострова.</p>
    <p><a href="#work/72430128">О статье</a> · ${outside(fullTexts['72430128']+'#page=2','«Криосфера Земли», 2017, с. 43 '+icon('open'))}</p>
    <h2>Работа со студентами</h2>
    <p>В МГУ Юрий Баду читал курсы по криолитологии и криологии Земли. Под его руководством студенты исследовали подземные льды, температуру и засолённость мёрзлых пород Ямала.</p>
    <p>${creditLink('teaching')}</p>
    </article></div>`;
}
function about(){
  main.innerHTML=`<section class="about wrap"><div class="about-intro"><div>${copper('')}<h1>О собрании</h1><p>Цифровой архив научных трудов, лекций и фотографий Юрия Борисовича Баду.</p></div><img src="assets/notebook.webp" alt=""></div>
    <div class="info"><article><h2>Как пользоваться</h2>
    <p>Введите в <a href="#works">каталоге</a> часть названия, фамилию соавтора или год. Откройте карточку работы, чтобы найти текст и скопировать библиографическое описание.</p>
    <p>Восемь книг можно читать на сайте и скачивать в PDF. Выберите главу в оглавлении или введите номер страницы файла. Например, откройте <a href="${esc(readerPath('course',480))}">раздел о криолитологических зонах</a> в «Криолитологии».</p>
    <p>В фотоальбоме собраны <a href="#photos/field">полевые фотографии Юрия Баду</a>. На вкладке <a href="#photos/people">«Учёный и коллеги»</a> можно найти снимки из университетского архива.</p>
    </article><article><h2>Источники</h2>
    <ul class="source-list">${['profile','press','dept','graduates','faculty','alumni'].map(k=>'<li>'+creditLink(k)+'</li>').join('')}</ul>
    </article></div>
    <div class="notes"><h2>О материалах</h2>
    <p>Собрание пополняется. В каталоге отдельно учтены статьи на русском языке и их переводы. Годы курсов соответствуют записям МГУ. В коллективных изданиях указана роль Юрия Борисовича. Краткие аннотации подготовлены для сайта.</p>
    <p>Архивные фотографии снабжены подписями и ссылками на источники. Гравюры созданы с помощью генеративной модели. В основе портрета лежит ${outside(photos[0][4],'фотография из научного профиля')}. Пейзаж и полевой блокнот служат иллюстрациями.</p></div>
  </section>`;
}

const watch=(film,seconds)=>'https://www.youtube.com/watch?v='+film.id+(seconds?'&t='+seconds+'s':'');
const albums={
  people:[photos[1],photos[0],photos[2],
    ['exhibit-0.jpg','Книжная выставка в МГУ','Читальный зал географического факультета. Выставка к 80-летию кафедры криолитологии и гляциологии, ноябрь 2024 года.','Географический факультет МГУ','https://t.me/msugeograph/1899'],
    ['exhibit-1.jpg','Книги Юрия Баду','На выставке в МГУ представлены «Криолитология», «Криогенная толща газоносных структур Ямала» и «Криолитогенез».','Географический факультет МГУ','https://t.me/msugeograph/1899']],
  field:fieldPhotos.map(([no,p,title,caption])=>['field/badu-'+no.replace('.','-')+'.jpeg',title,caption,
    '«Криолитология», фото '+no,readerPath('course',p),no])
};
function gallery(album,args){
  const field=album==='field'||(!local&&album!=='people');
  const list=field?albums.field:albums.people;
  const base='#photos/'+(field?'field':'people');
  let pos=Math.max(0,Math.min(list.length-1,parseInt(args.get('n'),10)-1||0));
  const tabs=`<div class="tabs"><a href="#photos/people" ${!field?'aria-current="page"':''}>Учёный и коллеги</a>
      <a href="#photos/field" ${field?'aria-current="page"':''}>Снимки Ю. Б. Баду</a></div>`;
  if(!local&&!field){
    main.innerHTML=titleStrip('Фотографии','Фотоальбом')+`<section class="gallery wrap">${tabs}
      <div class="photo-links">${list.slice(0,4).map(([,title,caption,source,url])=>
        `<article><h2>${title}</h2><p>${caption}</p>${outside(url,'Открыть фото · '+source+' '+icon('open'))}</article>`).join('')}</div></section>`;
    return;
  }
  main.innerHTML=titleStrip('Фотографии','Фотоальбом')+`
    <section class="gallery wrap" aria-label="Фотографии">
      ${tabs}
      <div class="spread">
        <a class="frame" target="_blank" rel="noopener" title="Открыть снимок в полном размере"><img alt=""></a>
        <div class="description">
          <article aria-live="polite"></article>
          <div class="arrows"><button aria-label="Предыдущий снимок">${icon('back')}</button><button aria-label="Следующий снимок">${icon('arrow')}</button></div>
          <div class="thumbs">${list.map(([file,title],i)=>`<button aria-label="${i+1}. ${esc(title)}"><img src="assets/${file}" alt=""></button>`).join('')}</div>
        </div></div>
    </section>`;
  function show(index,save=true){
    pos=(index+list.length)%list.length;
    const [file,title,caption,source,url,no]=list[pos];
    $('.frame').href=$('.frame img').src='assets/'+file;
    $('.frame img').alt=title+'. '+caption;
    const photoLink=url.startsWith('reader.html')?`<a href="${url}">${source}</a>`:outside(url,source+' '+icon('open'));
    $('.description article').innerHTML=`<div class="counter">${countLabel(pos+1)} / ${countLabel(list.length)}</div>
      <h2>${title}</h2><p>${caption}</p>${field?'<p class="credit">Фото Ю. Б. Баду</p>':''}${photoLink}
      ${['7.16','7.17'].includes(no)?'<p>'+outside(watch(films[1],6765),'Обсуждение в семинаре, 1:52:45 '+icon('play'))+'</p>':''}`;
    document.querySelectorAll('.thumbs button').forEach((b,i)=>b.setAttribute('aria-pressed',pos===i));
    if(save)history.replaceState(null,'',base+'?n='+(pos+1));
  }
  document.querySelectorAll('.thumbs button').forEach((b,i)=>b.onclick=()=>show(i));
  $('.arrows button').onclick=()=>show(pos-1);
  $('.arrows button:last-child').onclick=()=>show(pos+1);
  show(pos,false);
}
function video(){
  const time=n=>[Math.floor(n/3600),countLabel(Math.floor(n/60)%60),countLabel(n%60)].join(':');
  main.innerHTML=titleStrip('Видео','Лекции и выступления')+`
    <section class="wrap films" aria-label="Видеозаписи">
      ${films.map(f=>`<article class="film">
        <a class="preview" href="${watch(f)}" target="_blank" rel="noopener" aria-label="Смотреть на YouTube. ${f.title}">
          <img alt="" referrerpolicy="no-referrer" src="${local?'assets/'+f.image:'https://i.ytimg.com/vi/'+f.id+'/hqdefault.jpg'}"><span class="play">${icon('play')}</span><span class="runtime">${f.length}</span>
        </a>
        <div>${copper(f.date+(f.chapters?' · по описанию записи':''))}<h2>${f.title}</h2><p>${f.info}</p>
          <div class="watch">${outside(watch(f),'Смотреть на YouTube '+icon('open'))}
          ${f.chapters?`<details><summary>Эпизоды доклада</summary><ol>${f.chapters.map(([n,t])=>'<li>'+outside(watch(f,n),time(n)+' '+t)+'</li>').join('')}</ol><a href="#photos/field?n=3">Фотографии льда на Гыдане ${icon('arrow')}</a></details>`:''}</div>
        </div></article>`).join('')}
    </section>`;
  if(!local)document.querySelectorAll('.preview img').forEach(img=>{
    img.onerror=()=>{img.onerror=null;img.src='assets/shore.webp';};
  });
}
const pages={home:'Собрание трудов',bio:'Биография',works:'Научные труды',photos:'Фотографии',video:'Видео',about:'О собрании'};
function route(){
  closeMenu();
  const [path,query]=location.hash.slice(1).split('?');
  const [key,sub]=path.split('/');
  const args=new URLSearchParams(query);
  const work=key==='work'?works.find(w=>w.id===sub):null;
  const page=work?'work':key==='home'&&query?'works':Object.hasOwn(pages,key)?key:'home';
  document.body.classList.toggle('title-page',page==='home');
  const y=(previous&&previous.hash===(location.hash||'#home'))?previous.y:0;
  if(page!=='work')previous=null;
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+(work?'works':page))a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(work)detail(work,args);
  else if(page==='home')frontispiece();
  else if(page==='bio')biography();
  else if(page==='photos')gallery(sub,args);
  else if(page==='video')video();
  else if(page==='about')about();
  else catalogue(page,args);
  document.title=(work?.title||pages[page])+' | '+nameFull;
  main.focus({preventScroll:true});
  scrollTo(0,y);
}
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('header.open')){closeMenu();menu.focus();}
  if(e.altKey||e.ctrlKey||e.metaKey||!$('.arrows'))return;
  if(e.key==='ArrowRight')$('.arrows button:last-child').click();
  if(e.key==='ArrowLeft')$('.arrows button').click();
});
history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();
