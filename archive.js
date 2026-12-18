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
const lookup=new Map(catalogueEntries.map(r=>[r.id,normalized([r.title,r.subtitle,r.year,r.authors,r.type,r.source,r.note,r.doi].join(' '))]));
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
let stopAtlas;
function frontispiece(){
  main.innerHTML=`<section class="shore home-hero" aria-label="Юрий Борисович Баду">
    <div class="wrap banner">
      <a href="#bio" class="portrait" aria-label="Биография Юрия Борисовича Баду">${portrait}</a>
      <div class="lead">
        ${copper('Мерзлотовед, криолитолог.')}
        <h1>Юрий Борисович<br>Баду</h1>
        <p class="motto">${motto}</p>
        <p class="topic">${focusText}</p>
      </div>
    </div>
  </section>`+atlasMarkup();
  stopAtlas=startAtlas(main.querySelector('.atlas'));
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
    ${b.cover?binding(b):`<span class="paper" aria-hidden="true">${icon('book')}</span>`}
    <div class="edition"><span class="year">${b.year}</span>
      <a class="volume" href="#work/${b.id}"><span class="title">${esc(b.title)}</span></a>
      ${b.pdf?`<a class="read" href="#work/${b.id}" aria-label="Читать «${esc(b.title)}»">${icon('book')} Читать</a>`:''}
    </div>
  </div>`).join('')}</div>`;
}
function lineItem(r){
  const label = r.type;
  let source = r.source.replace(/^в журнале |^в сборнике /i,'').replace(/, издательство .*?\(М\.\)/,'');
  if(source.length>118) source=source.slice(0,116).replace(/\s+\S*$/,'')+'…';
  return `<a class="record" href="#work/${r.id}">
    <span class="year">${r.year}</span>
    <div><h2 lang="${/^[A-Za-z]/.test(r.title)?'en':'ru'}">${esc(r.title)}</h2>
    <p>${r.reviewOf?'Рецензия · ':''}${esc(person(r.authors))}<span class="source">${esc(source||label)}</span></p></div>
    <span class="action-label">${r.textUrl||r.pdf?'PDF':r.html?'Текст':''}${icon('arrow')}</span></a>`;
}
const workOrder=(a,b)=>b.year-a.year||Number(/^[A-Za-z]/.test(a.title))-Number(/^[A-Za-z]/.test(b.title));
let previous=null;
function catalogue(page,args){
  let query=args.get('q')||'';
  let kind=Object.hasOwn(groups,args.get('type'))?args.get('type'):query?'all':'books';
  let mode=args.get('view')==='list'?'list':'grid';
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
      <div class="journal-access" hidden>
        <label><input type="checkbox" id="local-pdfs"> Только с PDF на сайте <span></span></label>
        <a href="#work/${review.id}">Рецензия О. М. Лисицыной на книгу Баду ${icon('arrow')}</a>
      </div>
      <div id="results" aria-live="polite"></div>
    </section>`;
  const input=$('.search input');
  const onlyPDF=$('#local-pdfs');
  onlyPDF.checked=kind==='articles'&&args.get('pdf')==='1';
  input.value=query;
  function refresh(save=true){
    const terms=normalized(query).split(' ');
    const matches=r=>terms.every(word=>lookup.get(r.id).includes(word));
    const filtered=catalogueEntries.filter(matches);
    const choices=query?{all:['Все',''],...groups}:groups;
    const tabs=$('.filters');
    tabs.innerHTML=Object.entries(choices).map(([key,[text,type]])=>
      `<button data-type="${key}" aria-pressed="${kind===key}">${text} <small>${filtered.filter(r=>!type||r.type===type).length}</small></button>`).join('');
    const type=choices[kind][1];
    const articles=kind==='articles';
    $('.journal-access').hidden=!articles;
    const available=filtered.filter(r=>r.type==='Статья'&&r.pdf).length;
    $('.journal-access span').textContent='('+available+')';
    $('.journal-access a').hidden=!matches(review);
    const limited=articles&&onlyPDF.checked;
    const list=kind==='books'&&mode==='grid'?displayBooks.filter(matches):
      filtered.filter(r=>(!type||r.type===type)&&(!limited||r.pdf)).sort(workOrder);
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',mode===b.dataset.mode));
    $('#results').innerHTML=(!list.length?`<div class="empty"><h2>Ничего не найдено</h2><p>Попробуйте другое слово или смените раздел.</p><button class="button">Сбросить поиск</button></div>`:
      mode==='grid'&&kind==='books'?shelf(list):`<div class="rows ${mode}">${list.map(lineItem).join('')}</div>`);
    if($('.empty button'))$('.empty button').onclick=()=>{input.value='';search();input.focus();};
    if(save){
      const params=new URLSearchParams({type:kind,view:mode});
      if(query)params.set('q',query);
      if(limited)params.set('pdf','1');
      history.replaceState(null,'','#'+page+'?'+params);
    }
    previous={hash:location.hash||'#home',y:0};
  }
  function search(){
    query=input.value.trim();
    onlyPDF.checked=false;
    kind=query?'all':'books';
    refresh();
  }
  $('.search').onsubmit=e=>{e.preventDefault();search();};
  input.oninput=search;
  $('.filters').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    kind=b.dataset.type;
    refresh();
    $('[data-type="'+kind+'"]').focus({preventScroll:true});
  };
  $('.switch').onclick=e=>{
    const b=e.target.closest('button');
    if(b){mode=b.dataset.mode;refresh();}
  };
  onlyPDF.onchange=()=>refresh();
  $('.catalogue').onclick=e=>{if(e.target.closest('a'))previous.y=scrollY;};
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
  const pdfKey=work.key||work.id;
  const pdf=work.pdf?pdfPath(pdfKey):'';
  const talk=films.find(f=>f.record===work.id);
  const href=pdf||work.textUrl||work.html||work.reader||(talk?watch(talk):'');
  const link=local?work.doi||work.publisher||work.url:location.href;
  const page=Math.max(1,parseInt(args.get('page'),10)||1);
  const back=previous?.hash||(work.key?'#works':'#works?type=articles');
  const authors=person(work.authors);
  const type=work.key==='course'?'Учебное пособие':work.type;
  const source=work.source.replace(/^в журнале |^в сборнике /i,'');
  const cite=[authors, [work.title,work.subtitle].filter(Boolean).join('. ')+'.',work.key?source:work.year+'. '+source].filter(Boolean).join(' ');
  const actions=[
    pdf?`<a class="download" href="${pdf}" download="${esc(downloadName(work))}">${icon('download')} Скачать PDF <small>${fileSize(work)}</small></a>`:
      href?outside(href,talk?icon('play')+' Смотреть на YouTube':icon('book')+(work.html?' Читать статью':' Читать PDF')):'',
    link?`<button class="link-copy">${icon('link')} ${local?'Ссылка на источник':'Скопировать ссылку'}</button>`:'',
  ].join('');
  const tabs={};
  const details=pdf&&work.key==='zones'?'<p class="warning">Скан неполный. Пропущено 18 печатных страниц (55-56, 65-66, 159-162, 165-166, 169-170 и 201-206).</p>':'';
  const sources=[
    work.id===review.reviewOf&&`<a href="#work/${review.id}">Рецензия О. М. Лисицыной (2019) ${icon('arrow')}</a>`,
    work.reviewOf&&`<a href="#work/${work.reviewOf}">Книга Ю. Б. Баду (2018) ${icon('arrow')}</a>`,
    pdf&&work.textUrl&&outside(work.textUrl,'PDF на сайте журнала '+icon('open')),
    work.reader&&outside(work.reader,'BookOnLime '+icon('open')),
    work.publisher&&outside(work.publisher,'Издательство МГУ '+icon('open')),
    work.url&&outside(work.url,'ИСТИНА МГУ '+icon('open')),
    work.translation&&outside(work.translation,'Перевод в PDF '+icon('open')),
    work.doi&&outside(work.doi,'DOI '+icon('open'))
  ].filter(Boolean).join('');
  if(work.note)tabs.about=['О книге',`<p>${esc(work.note)}</p><p class="credit">Редакционная аннотация</p>
    ${work.key==='course'?'<p><a href="#photos/field">Фотоальбом из книги · 50 снимков '+icon('arrow')+'</a></p>':''}`];
  if(journalNotes[work.id])tabs.about=[work.reviewOf?'О рецензии':'О статье',
    `<p>${esc(journalNotes[work.id])}</p><p class="credit">Редакционная аннотация</p>`];
  tabs.cite=[work.key||work.type==='Статья'||work.type==='Тезисы'||work.reviewOf?'Как цитировать':'Описание',
    `<p>${esc(cite)}${work.doi?' '+esc(work.doi):''}</p><button class="copy-cite">${icon('copy')} Скопировать описание</button>`];
  const chosen=Object.hasOwn(tabs,args.get('part'))?args.get('part'):Object.keys(tabs)[0];
  const contents=args.get('part')==='contents'&&work.sections?'&amp;contents=1':'';
  main.innerHTML=`<section class="work-page${pdf?' with-pdf':''}">
    <div class="wrap"><div class="work-top"><a class="back" href="${esc(back)}">${icon('back')} ${previous?'Назад к трудам':work.key?'К книгам':'К трудам'}</a>
    <span class="work-kind">${esc(type)} · ${work.year}</span></div>
    <article class="detail">
    ${work.cover?`<aside>${binding(work)}</aside>`:''}
    <div class="data">
      <h1>${esc(work.title)}</h1>
      ${work.subtitle&&work.key!=='course'?'<p class="subtitle">'+esc(work.subtitle)+'</p>':''}
      <div class="byline"><p class="authors">${esc(authors==='Баду Ю. Б.'?'Ю. Б. Баду':authors)}</p>
      <p class="imprint">${esc(source).replace(/ISBN [0-9-]+/g,'<span class="isbn">$&</span>')}</p></div>
      ${work.role&& !['Автор монографии','Автор учебного пособия'].includes(work.role)?'<p class="role">Ю. Б. Баду · '+esc(work.role.toLowerCase())+'</p>':''}
      ${details}${work.issue?'<p class="warning">В ИСТИНЕ указан № 1. Статья есть в '+outside(work.issue,'оглавлении № 2')+'. Номер выпуска требует сверки.</p>':''}
      ${talk?.chapters?'<p class="credit">В описании видеозаписи указана другая дата семинара, 12 ноября 2020 года.</p>':''}
      ${work.key&&!pdf?'<p class="credit">Электронной копии в собрании пока нет.</p>':''}
    </div></article>
    <div class="actions">${actions}</div>
    ${pdf?`<iframe class="inline-reader" title="Чтение PDF. ${esc(work.title)}" allowfullscreen
      src="${esc(readerPath(pdfKey,page))}&amp;embed=1${contents}"></iframe>`:''}
    <div class="work-notes">
      <div class="tabs" role="group" aria-label="Информация о работе">${Object.entries(tabs).map(([part,[t]])=>`<button aria-controls="work-info" data-part="${part}">${t}</button>`).join('')}</div>
      <div class="panel" id="work-info"></div>
      <div class="references">${sources}</div>
    </div>
    </div></section>`;
  if(href&&!pdf)$('.actions a').className='button';
  if(link){
    const btn=$('.link-copy');
    if(local)btn.innerHTML=icon('link')+' Скопировать ссылку на источник';
    btn.onclick=()=>copyText(btn,local?link:location.href);
  }
  const frame=$('.inline-reader');
  const panel=$('.panel');
  function updateLink(){
    const query=args.toString();
    history.replaceState(null,'','#work/'+work.id+(query?'?'+query:''));
  }
  frame?.addEventListener('reader-page',event=>{
    if(!frame.isConnected)return;
    if(event.detail>1)args.set('page',event.detail);
    else args.delete('page');
    updateLink();
  });
  function selectPart(key){
    document.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',key===el.dataset.part));
    panel.innerHTML=tabs[key][1];
    if($('.copy-cite'))$('.copy-cite').onclick=()=>copyText($('.copy-cite'),cite+(work.doi?' '+work.doi:''));
  }
  selectPart(chosen);
  $('.tabs').onclick=e=>{
    const key=e.target.closest('button')?.dataset.part;
    if(key){selectPart(key);args.set('part',key);updateLink();}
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
    <p><a href="#work/72430128">О статье</a> · <a href="${esc(readerPath('72430128',2))}">«Криосфера Земли», 2017, с. 43 ${icon('book')}</a></p>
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
    <p>На сайте также доступны <a href="#works?type=articles&amp;pdf=1">семь статей из журнала «Криосфера Земли»</a> и <a href="#work/${review.id}">рецензия О. М. Лисицыной</a> на монографию Юрия Баду.</p>
    <p>В фотоальбоме собраны <a href="#photos/field">все 50 снимков из «Криолитологии»</a>. На вкладке <a href="#photos/people">«Учёный и коллеги»</a> можно найти снимки из университетского архива.</p>
    </article><article><h2>Источники</h2>
    <ul class="source-list">${['profile','press','dept','graduates','faculty','alumni'].map(k=>'<li>'+creditLink(k)+'</li>').join('')}</ul>
    </article></div>
    <div class="notes"><h2>О материалах</h2>
    <p>Собрание пополняется. В каталоге отдельно учтены статьи на русском языке и их переводы. Годы курсов соответствуют записям МГУ. В коллективных изданиях указана роль Юрия Борисовича. Краткие аннотации подготовлены для сайта.</p>
    <p>Архивные фотографии снабжены подписями и ссылками на источники. Для фотографий из «Криолитологии» доступна раскраска с помощью ImageGen. Цвета предположительные. Для научной работы используйте чёрно-белый оригинал из книги. Гравюры созданы с помощью генеративной модели. В основе портрета лежит ${outside(photos[0][4],'фотография из научного профиля')}. Пейзаж и полевой блокнот служат иллюстрациями.</p></div>
  </section>`;
}

const watch=(film,seconds)=>'https://www.youtube.com/watch?v='+film.id+(seconds?'&t='+seconds+'s':'');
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
          ${f.chapters?`<details><summary>Эпизоды доклада</summary><ol>${f.chapters.map(([n,t])=>'<li>'+outside(watch(f,n),time(n)+' '+t)+'</li>').join('')}</ol><a href="#photos/field?photo=7.16">Фотографии льда на Гыдане ${icon('arrow')}</a></details>`:''}</div>
        </div></article>`).join('')}
    </section>`;
  if(!local)document.querySelectorAll('.preview img').forEach(img=>{
    img.onerror=()=>{img.onerror=null;img.src='assets/shore.webp';};
  });
}
const pages={home:'Собрание трудов',bio:'Биография',works:'Научные труды',photos:'Фотографии',video:'Видео',about:'О собрании'};
function route(){
  main.onkeydown=null;
  stopAtlas?.();
  stopAtlas=null;
  closeMenu();
  const [path,query]=location.hash.slice(1).split('?');
  const [key,sub]=path.split('/');
  const args=new URLSearchParams(query);
  const work=key==='work'?catalogueEntries.find(w=>w.id===sub):null;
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
});
history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();
