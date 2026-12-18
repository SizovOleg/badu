'use strict';
const $ = selector => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const embedded=params.has('embed')&&window.parent!==window;
const host=embedded?window.frameElement:null;
if(embedded){
  document.documentElement.classList.add('embedded');
  $('header').hidden=true;
  const expand=$('#expand');
  if(document.fullscreenEnabled){
    expand.hidden=false;
    expand.onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      }catch(error){console.error(error);}
    };
    document.addEventListener('fullscreenchange',()=>{
      const full=Boolean(document.fullscreenElement);
      expand.title=full?'Выйти из полноэкранного режима':'На весь экран';
      expand.setAttribute('aria-label',expand.title);
      expand.setAttribute('aria-pressed',full);
    });
  }
}
const journal=params.has('article');
const publication=journal
  ? catalogueEntries.find(item=>journalPDF(item.id)&&item.id===params.get('article'))
  : books.find(item=>item.pdf&&item.key===params.get('book'));
const pdfKey=publication?.key||publication?.id;
const requested = Math.max(1,parseInt(params.get('page'),10)||1);
const statusBox = $('#message');
const number = $('#number');
const chapters = $('#chapters');
const search = $('#search');
const searchInput = $('#search input');
function showMessage(text){
  $('#message p').textContent=text;
  statusBox.hidden=false;
}
function failure(error){
  console.error(error);
  showMessage('Не удалось показать документ. Можно открыть PDF отдельно или скачать его.');
}
function prepare(){
  const url=pdfPath(pdfKey);
  document.title=publication.title+' | Чтение';
  $('h1').textContent=publication.title;
  $('.back').href='index.html#work/'+publication.id;
  if(journal){
    $('.back span').textContent=publication.reviewOf?'К рецензии':'К статье';
    chapters.hidden=true;
    $('#scroll').setAttribute('aria-label','Страницы публикации');
    for(const el of [$('#search summary'),searchInput])el.setAttribute('aria-label','Найти в публикации');
    $('#search summary').title='Найти в публикации';
  }
  $('#download').href=url;
  $('#download').hidden=false;
  $('#download').download=downloadName(publication);
  $('#download small').textContent=fileSize(publication);
  $('#notice').hidden=embedded||pdfKey!=='zones';
  $('#message a').href=url+'#page='+requested;
  $('#message a').hidden=false;
  return url;
}
function openFile(url){
  const frame=document.createElement('iframe');
  frame.title=publication.title;
  frame.src=url+'#page='+requested;
  $('#scroll').replaceWith(frame);
  statusBox.hidden=true;
}
async function openOnline(url){
  const style=document.createElement('link');
  style.rel='stylesheet';
  style.href='pdfjs/web/pdf_viewer.css';
  const styles=new Promise((resolve,reject)=>{
    style.onload=resolve;
    style.onerror=()=>reject(new Error('Не загрузились стили PDF.js'));
  });
  document.head.prepend(style);
  const pdf=await import('./pdfjs/build/pdf.min.mjs');
  pdf.GlobalWorkerOptions.workerSrc=new URL('pdfjs/build/pdf.worker.min.mjs',location.href).href;
  const [{PDFViewer,PDFSinglePageViewer,EventBus,PDFLinkService,PDFFindController}]=await Promise.all([import('./pdfjs/web/pdf_viewer.mjs'),styles]);
  const container=$('#scroll');
  const eventBus=new EventBus();
  const linkService=new PDFLinkService({eventBus});
  const findController=new PDFFindController({eventBus,linkService});
  const Viewer=embedded?PDFSinglePageViewer:PDFViewer;
  const viewer=new Viewer({container,viewer:$('#viewer'),eventBus,linkService,findController,removePageBorders:true});
  linkService.setViewer(viewer);
  const task=pdf.getDocument({
    url,wasmUrl:'./pdfjs/wasm/',standardFontDataUrl:'./pdfjs/standard_fonts/',iccUrl:'./pdfjs/iccs/',
    rangeChunkSize:262144,disableStream:true,disableAutoFetch:true,isEvalSupported:false
  });
  const doc=await task.promise;
  const count=doc.numPages;
  const clamp=n=>Math.min(count,Math.max(1,Number(n)||1));
  number.max=count;
  $('#pages').textContent='/ '+count;
  const contents=$('.contents');
  const sections=journal?[]:[[1,'Начало книги'],...(publication.sections||[])];
  function jump(n){
    viewer.currentPageNumber=clamp(n);
    container.focus({preventScroll:true});
  }
  for(const [n,label] of sections){
    const a=document.createElement('a');
    a.href=readerPath(pdfKey,n);
    a.textContent=label;
    const mark=document.createElement('b');
    mark.textContent=n;
    a.append(mark);
    a.onclick=e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey)return;
      e.preventDefault();
      chapters.open=false;
      jump(n);
    };
    contents.append(a);
  }
  function displayPage(n){
    number.value=n;
    $('#prev').disabled=n<=1;
    $('#next').disabled=n>=count;
    const active=sections.reduce((index,[start],i)=>start<=n?i:index,0);
    [...contents.children].forEach((a,i)=>{
      if(active===i)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    if(host){
      host.dispatchEvent(new CustomEvent('reader-page',{detail:n}));
    }else if(!embedded){
      const address=readerPath(pdfKey,n);
      if(!location.href.endsWith(address))history.replaceState(null,'',address);
    }
    $('#message a').href=url+'#page='+n;
  }
  const initialFactor=Number(getComputedStyle(document.documentElement).getPropertyValue('--site-scale'))||1;
  let automatic=true;
  function fitPage(){
    if(embedded){
      viewer.currentScaleValue='page-fit';
      return;
    }
    viewer.currentScaleValue=container.clientWidth<820?'page-width':'auto';
    viewer.currentScale=viewer.currentScale*initialFactor;
  }
  function changeScale(factor){
    automatic=false;
    viewer.currentScale=Math.max(.3,Math.min(4,viewer.currentScale*factor));
  }
  eventBus.on('pagesinit',()=>{
    $('nav').hidden=false;
    fitPage();
    const n=clamp(requested);
    viewer.currentPageNumber=n;
    if(embedded&&params.has('contents')&&!journal)chapters.open=true;
    displayPage(n);
    viewer.update();
  });
  eventBus.on('pagechanging',e=>displayPage(e.pageNumber));
  eventBus.on('scalechanging',e=>$('#fit').textContent=Math.round(100*e.scale)+'%');
  eventBus.on('pagerendered',e=>{
    if(e.pageNumber!==viewer.currentPageNumber)return;
    if(e.error)failure(e.error);
    else {
      // В сканах размеры листов различаются. Меняем масштаб после смены листа в PDF.js.
      if(embedded&&automatic)fitPage();
      statusBox.hidden=true;
    }
  });
  $('#jump').onsubmit=e=>{e.preventDefault();jump(number.value);};
  number.onfocus=()=>number.select();
  number.onblur=()=>{number.value=viewer.currentPageNumber;};
  $('#prev').onclick=()=>jump(viewer.currentPageNumber-1);
  $('#next').onclick=()=>jump(viewer.currentPageNumber+1);
  $('#out').onclick=()=>changeScale(1/1.2);
  $('#in').onclick=()=>changeScale(1.2);
  if(embedded){
    $('#fit').title='Показать страницу целиком';
    $('#fit').setAttribute('aria-label',$('#fit').title);
    let start=null;
    container.addEventListener('touchstart',e=>{
      start=automatic&&e.touches.length===1?e.touches[0]:null;
    },{passive:true});
    container.addEventListener('touchend',e=>{
      if(!start)return;
      const dx=e.changedTouches[0].clientX-start.clientX;
      const dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>Math.max(48,Math.abs(dy)*2))jump(viewer.currentPageNumber+(dx<0?1:-1));
    },{passive:true});
  }
  $('#fit').onclick=()=>{
    automatic=embedded;
    if(embedded)fitPage();
    else viewer.currentScaleValue='page-width';
  };
  window.addEventListener('resize',()=>{
    if(automatic)fitPage();
    else if(viewer.currentScaleValue==='page-width')viewer.currentScaleValue='page-width';
    viewer.update();
  });
  function find(backwards){
    const query=searchInput.value.trim();
    if(!query)return;
    eventBus.dispatch('find',{type:'again',query,caseSensitive:false,highlightAll:true,findPrevious:backwards,entireWord:false});
  }
  const result=$('#search output');
  function matches({matchesCount}){
    if(matchesCount?.total)result.textContent=matchesCount.current+' из '+matchesCount.total;
  }
  eventBus.on('updatefindmatchescount',matches);
  eventBus.on('updatefindcontrolstate',e=>{
    if(e.state===1)result.textContent='Совпадений нет';
    else if(e.state===3)result.textContent='Поиск…';
    else matches(e);
  });
  $('#search form').onsubmit=e=>{e.preventDefault();find(false);};
  $('#earlier').onclick=()=>find(true);
  search.ontoggle=()=>{
    if(search.open){chapters.open=false;searchInput.focus();}
    else {eventBus.dispatch('findbarclose',{});result.textContent='';}
  };
  chapters.ontoggle=()=>{if(chapters.open)search.open=false;};
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('details'))chapters.open=search.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){search.open=chapters.open=false;container.focus();return;}
    if(e.key.toLowerCase()==='f'&&(e.ctrlKey||e.metaKey)){e.preventDefault();search.open=true;searchInput.select();return;}
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,summary,button'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'||(embedded&&automatic&&['PageUp','PageDown'].includes(e.key))){
      e.preventDefault();
      jump(viewer.currentPageNumber+(['ArrowLeft','PageUp'].includes(e.key)?-1:1));
    }
  });
  linkService.setDocument(doc);
  viewer.setDocument(doc);
}
if(!publication)showMessage('Такой публикации нет в электронной библиотеке. Вернитесь к списку трудов.');
else {
  const url=prepare();
  if(location.protocol==='file:')openFile(url);
  else openOnline(url).catch(failure);
}
