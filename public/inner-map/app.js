(() => {
  'use strict';
  const $=(selector,root=document)=>root.querySelector(selector);
  const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width:760px)');
  const connection=navigator.connection;
  const saveData=Boolean(connection?.saveData);
  const allowMotion=()=>!reduced.matches;
  const bookingDialog=$('#bookingDialog');
  const bookingForm=$('#bookingForm');
  const bookingPhone='971561131029';

  // Lenis smooths vertical wheel input only, preserving native touch, gallery and reduced motion.
  let lenis = null;
  function configureLenis() {
    if (reduced.matches || saveData || !window.Lenis) {
      lenis?.destroy();
      lenis = null;
      return;
    }
    if (lenis) return;
    lenis = new window.Lenis({
      autoRaf: true,
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.105,
      anchors: { offset: -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 84) - 12 },
      prevent: node => node instanceof Element && Boolean(node.closest('.mobile-nav__panel,.booking-dialog')),
      allowNestedScroll: false
    });
    if(bookingDialog?.open)lenis.stop();
  }
  configureLenis();
  reduced.addEventListener('change', configureLenis);
  window.addEventListener('pageshow', () => lenis?.resize());

  // Read page geometry only when the layout changes, not on every scroll event.
  const header=$('.site-header'), reading=$('.reading-progress'), hero=$('.hero');
  const booking=$('.booking'), action=$('.booking-action'), bookingLink=$('.booking-link');
  const timeline=$('.timeline'), timelineLine=$('.timeline-progress');
  let scrollRAF=0, measureRAF=0, pageMax=1, heroEnd=0, bookingActionTop=0, bookingEnd=0, timelineTop=0, timelineHeight=1, vh=innerHeight;
  let lastCompact=null,lastFloat=null;
  function measure(){
    measureRAF=0;const y=scrollY;vh=innerHeight;
    pageMax=Math.max(1,document.documentElement.scrollHeight-vh);
    heroEnd=hero.getBoundingClientRect().bottom+y;
    bookingActionTop=action.getBoundingClientRect().top+y;
    bookingEnd=booking.getBoundingClientRect().bottom+y;
    const t=timeline.getBoundingClientRect();timelineTop=t.top+y;timelineHeight=Math.max(1,t.height);
    queueScroll();
  }
  function queueMeasure(){if(!measureRAF)measureRAF=requestAnimationFrame(measure);}
  function scrollFrame(){
    scrollRAF=0;const y=Math.max(0,scrollY);
    const compact=y>40;
    if(compact!==lastCompact){header.classList.toggle('is-solid',compact);lastCompact=compact;}
    const floating=mobile.matches&&y>heroEnd-24&&y<bookingEnd&&bookingActionTop-y>vh-92;
    if(floating!==lastFloat){bookingLink.classList.toggle('is-floating',floating);lastFloat=floating;}
    reading.style.transform='scaleX('+Math.min(1,y/pageMax)+')';
    if(y+vh>timelineTop&&y<timelineTop+timelineHeight){
      const fraction=Math.min(1,Math.max(0,(y+vh*.65-timelineTop)/timelineHeight));
      timelineLine.style.transform='scaleY('+fraction+')';
    }
  }
  function queueScroll(){if(!scrollRAF)scrollRAF=requestAnimationFrame(scrollFrame);}
  addEventListener('scroll',queueScroll,{passive:true});
  addEventListener('resize',queueMeasure,{passive:true});
  addEventListener('orientationchange',queueMeasure,{passive:true});
  if('ResizeObserver' in window){const observer=new ResizeObserver(queueMeasure);observer.observe($('main'));}
  document.fonts?.ready.then(queueMeasure);
  addEventListener('load',queueMeasure,{once:true});measure();

  // Existing Nawal navigation and language selector.
  const navToggle=$('#navToggle'),mobileNav=$('#mobileNav'),panel=$('.mobile-nav__panel');
  const navLinks=$$('[data-en][data-ar]'); let navLang='ar',menuOpen=false;
  try { navLang = localStorage.getItem('nawal-lang') === 'en' ? 'en' : 'ar'; } catch {}
  function applyNavLang(){
    document.documentElement.dataset.navLang=navLang;
    navLinks.forEach(el=>el.textContent=el.dataset[navLang]);
    $('.lang-toggle').textContent=navLang==='ar'?'EN':'عربي';
    $('.lang-toggle').setAttribute('aria-label',navLang==='ar'?'Switch navigation to English':'تبديل القائمة إلى العربية');
    panel.dir=navLang==='ar'?'rtl':'ltr';
  }
  applyNavLang();
  $('.lang-toggle').addEventListener('click',()=>{
    navLang=navLang==='ar'?'en':'ar';
    try { localStorage.setItem('nawal-lang',navLang); } catch {}
    applyNavLang();
  });
  function motion(el,fromY=22,duration=680,delay=0,opacity=.44){
    if(!allowMotion()||!el?.animate)return;
    // Readable even before motion; a bounded, compositor-only entrance.
    el.animate([{opacity,transform:'translate3d(0,'+fromY+'px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],
      {duration,delay,easing:'cubic-bezier(.19,1,.22,1)',fill:'backwards'});
  }
  function setNav(open,restore=true){
    if(open===menuOpen)return;menuOpen=open;
    if(open){
      mobileNav.inert=false;mobileNav.setAttribute('aria-hidden','false');mobileNav.classList.add('is-open');
      navToggle.setAttribute('aria-expanded','true');navToggle.setAttribute('aria-label','إغلاق القائمة');
      document.body.classList.add('nav-open');
      lenis?.stop();
      $$('.mobile-nav__list li').forEach((el,i)=>motion(el,8,340,i*24));
      $('.mobile-nav__close').focus({preventScroll:true});
    }else{
      if(restore)navToggle.focus({preventScroll:true});
      mobileNav.classList.remove('is-open');mobileNav.setAttribute('aria-hidden','true');mobileNav.inert=true;
      navToggle.setAttribute('aria-expanded','false');navToggle.setAttribute('aria-label','فتح القائمة');
      document.body.classList.remove('nav-open');
      lenis?.start();
    }
  }
  navToggle.addEventListener('click',()=>setNav(!menuOpen));
  $$('[data-nav-close],.mobile-nav__link',mobileNav).forEach(el=>el.addEventListener('click',()=>setNav(false)));
  document.addEventListener('keydown',e=>{
    if(!menuOpen)return;
    if(e.key==='Escape'){e.preventDefault();setNav(false);}
    if(e.key==='Tab'){
      const items=$$('a[href],button',panel),first=items[0],last=items.at(-1);
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  matchMedia('(min-width:981px)').addEventListener('change',e=>{if(e.matches&&menuOpen)setNav(false,false);});


  // Every booking entry point opens this one accessible dialog.
  // Form values stay in the page only; the visitor chooses to send them in WhatsApp.
  if(bookingDialog&&bookingForm){
    const triggers=$$('[data-book]');
    const title=$('#bookingDialogTitle');
    let opener=null,backdropDown=false;
    const digits=value=>value.replace(/[٠-٩۰-۹]/g,char=>String(char.charCodeAt(0)-(char.charCodeAt(0)>=0x6f0?0x6f0:0x660)));
    const clean=value=>value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ').replace(/\s+/g,' ').trim();
    const phoneText=value=>digits(clean(value));
    const phoneDigits=value=>phoneText(value).replace(/[\s().-]/g,'');
    const fields=[
      {input:$('#bookingName'),value:clean,validate:value=>value.length>=2?'':'يرجى إدخال اسمكِ.'},
      {input:$('#bookingAge'),value:value=>digits(clean(value)),validate:value=>/^\d{1,3}$/.test(value)&&Number(value)>=1&&Number(value)<=120?'':'يرجى إدخال عمر صحيح.'},
      {input:$('#bookingCountry'),value:clean,validate:value=>value.length>=2?'':'يرجى إدخال البلد.'},
      {input:$('#bookingPhone'),value:phoneDigits,validate:(value,raw)=>/^\+?[0-9\s().-]+$/.test(phoneText(raw))&&/^\+?\d{7,15}$/.test(value)?'':'يرجى إدخال رقم تواصل صحيح.'}
    ];
    function validateField(field){
      const value=field.value(field.input.value);
      const error=field.validate(value,field.input.value);
      const message=document.getElementById(field.input.getAttribute('aria-describedby'));
      field.input.setAttribute('aria-invalid',error?'true':'false');
      message.textContent=error;message.hidden=!error;
      return {value,error};
    }
    fields.forEach(field=>field.input.addEventListener('input',()=>{
      if(field.input.getAttribute('aria-invalid')==='true')validateField(field);
    }));
    function openBooking(trigger){
      if(bookingDialog.open)return;
      opener=trigger;
      if(menuOpen)setNav(false,false);
      bookingDialog.showModal();
      document.documentElement.classList.add('booking-modal-open');
      document.body.classList.add('booking-modal-open');
      lenis?.stop();
      bookingDialog.scrollTop=0;
      title.focus({preventScroll:true});
    }
    triggers.forEach(button=>button.addEventListener('click',event=>{
      event.preventDefault();
      openBooking(button);
    }));
    $('[data-book-close]',bookingDialog).addEventListener('click',()=>bookingDialog.close());
    const outside=event=>{
      const r=bookingDialog.getBoundingClientRect();
      return event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom;
    };
    bookingDialog.addEventListener('pointerdown',event=>{backdropDown=event.target===bookingDialog&&outside(event);});
    bookingDialog.addEventListener('click',event=>{
      if(backdropDown&&event.target===bookingDialog&&outside(event))bookingDialog.close();
      backdropDown=false;
    });
    bookingDialog.addEventListener('close',()=>{
      document.documentElement.classList.remove('booking-modal-open');
      document.body.classList.remove('booking-modal-open');
      if(!menuOpen){lenis?.start();lenis?.resize();}
      if(opener?.isConnected)opener.focus({preventScroll:true});
      opener=null;
    });
    bookingForm.addEventListener('submit',event=>{
      event.preventDefault();
      const results=fields.map(validateField);
      const firstInvalid=results.findIndex(result=>result.error);
      if(firstInvalid!==-1){fields[firstInvalid].input.focus();return;}
      const [name,age,country,phone]=results.map(result=>result.value);
      const message=[
        '*طلب حجز | بوصلة الداخل*',
        'دبي — 23 يناير 2027',
        '',
        '*الاسم:* '+name,
        '*العمر:* '+Number(age),
        '*البلد:* '+country,
        '*رقم التواصل:* '+phone
      ].join('\n');
      // A direct, user-initiated navigation works on WhatsApp mobile and web.
      window.location.assign('https://wa.me/'+bookingPhone+'?text='+encodeURIComponent(message));
    });
  }

  // Start nearby photographs earlier; keep native responsive srcsets and decoding.
  function warmImage(img,priority='low'){
    if(!img||img.complete&&img.naturalWidth)return;
    if(img.loading==='eager'){if(priority!=='low')img.fetchPriority=priority;return;}
    img.fetchPriority=priority;img.loading='eager';
  }
  const track=$('.gallery-track'),progress=$('.gallery-progress span'),prev=$('.gallery-button.prev'),next=$('.gallery-button.next');
  const cards=$$('.gallery-slide',track),photos=cards.map(card=>$('img',card));
  let galleryRAF=0,cardStep=1,trackWidth=1,trackMax=0,trackSize=1,activeIndex=0,requestedIndex=null,drag=null,settledIndex=0,settleTimer=0;
  function measureGallery(){
    trackWidth=Math.max(1,track.clientWidth);
    trackSize=Math.max(1,track.scrollWidth);trackMax=Math.max(0,trackSize-trackWidth);
    cardStep=cards.length>1?Math.max(1,cards[1].offsetLeft-cards[0].offsetLeft):trackWidth;
    progress.style.width=(trackWidth/trackSize*100)+'%';queueGallery();
  }
  function warmAround(index){
    const from=Math.max(0,index-1),to=Math.min(photos.length-1,index+2);
    for(let i=from;i<=to;i++)warmImage(photos[i],i===index?'auto':'low');
  }
  function galleryFrame(){
    galleryRAF=0;const x=Math.max(0,track.scrollLeft);
    prev.disabled=x<=2;next.disabled=trackMax-x<3;
    progress.style.transform='translateX('+(x/trackWidth*100)+'%)';
    const index=Math.max(0,Math.min(cards.length-1,Math.round(x/cardStep)));
    if(index!==activeIndex){activeIndex=index;warmAround(index);}
  }
  function queueGallery(){if(!galleryRAF)galleryRAF=requestAnimationFrame(galleryFrame);}
  function scrollToIndex(index){
    index=Math.max(0,Math.min(cards.length-1,index));requestedIndex=index;warmAround(index);
    track.scrollTo({left:Math.min(trackMax,index*cardStep),behavior:reduced.matches?'auto':'smooth'});
  }
  function move(direction){
    const index=requestedIndex??Math.round(track.scrollLeft/cardStep);
    if(direction>0&&trackMax-track.scrollLeft<2)return;
    if(direction<0&&track.scrollLeft<2)return;
    scrollToIndex(index+direction);
  }
  prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
  function settleGallery(){
    clearTimeout(settleTimer);requestedIndex=null;queueGallery();
    const index=Math.max(0,Math.min(cards.length-1,Math.round(track.scrollLeft/cardStep)));
    if(index===settledIndex)return;settledIndex=index;
    const img=photos[index];
    if(allowMotion()&&cards[index].dataset.photoState==='revealed'&&img?.complete&&img.naturalWidth&&img.animate&&!img.getAnimations?.().some(a=>a.playState==='running')){
      img.animate([{transform:'scale(1.055)'},{transform:'scale(1)'}],{duration:830,easing:'cubic-bezier(.19,1,.22,1)'});
    }
  }
  track.addEventListener('scroll',()=>{
    queueGallery();clearTimeout(settleTimer);
    settleTimer=setTimeout(settleGallery,150);
  },{passive:true});
  track.addEventListener('scrollend',settleGallery,{passive:true});
  track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});
  addEventListener('resize',measureGallery,{passive:true});
  track.addEventListener('touchstart',()=>{requestedIndex=null;},{passive:true});
  // Mouse drag only. Touch scrolling remains native, and vertical scrolling isn't intercepted.
  track.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='mouse'||e.button!==0)return;
    requestedIndex=null;drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft,moved:false};track.setPointerCapture(e.pointerId);
  });
  track.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    if(Math.abs(dx)>5&&!drag.moved){drag.moved=true;track.classList.add('is-dragging');}
    if(drag.moved){e.preventDefault();track.scrollLeft=drag.left-dx;}
  });
  function endDrag(e){
    if(!drag||drag.id!==e.pointerId)return;
    const moved=drag.moved;drag=null;
    if(track.hasPointerCapture(e.pointerId))track.releasePointerCapture(e.pointerId);
    track.classList.remove('is-dragging');
    if(moved)scrollToIndex(Math.round(track.scrollLeft/cardStep));
  }
  ['pointerup','pointercancel','lostpointercapture'].forEach(name=>track.addEventListener(name,endDrag));
  measureGallery();
  const idle=(cb)=>'requestIdleCallback' in window?requestIdleCallback(cb,{timeout:600}):setTimeout(cb,100);
  if('IntersectionObserver' in window){
    const nearing=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){warmImage(e.target);nearing.unobserve(e.target);}
    }),{rootMargin:'1450px 0px'});
    $$('main img[loading="lazy"]').filter(img=>!track.contains(img)).forEach(img=>nearing.observe(img));
    const galleryNear=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      galleryNear.disconnect();warmAround(0);
      if(saveData)return;
      let i=3;
      function batch(){if(i>=photos.length)return;warmImage(photos[i++]);if(i<photos.length)warmImage(photos[i++]);if(i<photos.length)idle(batch);}
      idle(batch);
    },{rootMargin:'1600px 0px'});
    galleryNear.observe($('.venue'));
  }else{photos.forEach(img=>warmImage(img));}

  // Separate network loading from the image arrival timeline.
  const easing='cubic-bezier(.22,1,.36,1)';
  function revealHero(img){
    if(!allowMotion()||!img?.animate||!img.complete||!img.naturalWidth)return;
    img.dataset.motionPlayed='true';
    const frame=img.closest('.hero-media');
    img.animate([
      {transform:'scale(1.15) translate3d(0,1.5%,0)',opacity:.76},
      {transform:'scale(1) translate3d(0,0,0)',opacity:1}
    ],{duration:1800,easing:'cubic-bezier(.19,1,.22,1)'});
    const shutter=document.createElement('span');
    shutter.className='photo-shutter';shutter.setAttribute('aria-hidden','true');
    frame.append(shutter);
    const a=shutter.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],
      {duration:1250,easing:'cubic-bezier(.19,1,.22,1)',fill:'forwards'});
    a.onfinish=a.oncancel=()=>shutter.remove();
  }
  const photoFrames=$$('.experience-image,.portrait,.gallery-slide,.closing-image');
  let arrivalObserver;
  function finishPhoto(frame){
    const curtain=$('.photo-arrival-curtain',frame);
    if(curtain){curtain.getAnimations?.().forEach(a=>a.cancel());curtain.remove();}
    frame.dataset.photoState='revealed';
  }
  function startPhoto(frame){
    if(frame.dataset.photoState!=='pending')return;
    arrivalObserver?.unobserve(frame);
    const img=$('img',frame),curtain=$('.photo-arrival-curtain',frame);
    if(!allowMotion()||!img?.animate||!curtain){finishPhoto(frame);return;}
    frame.dataset.photoState='revealing';
    img.dataset.motionPlayed='true';
    warmImage(img,'auto');
    const galleryShot=frame.classList.contains('gallery-slide');
    const closingShot=frame.classList.contains('closing-image');
    const portrait=frame.classList.contains('portrait');
    const narrow=mobile.matches;
    const duration=galleryShot?(narrow?770:900):closingShot?1200:narrow?940:1130;
    const travel=portrait?'1.5%':'2%';
    const zoom=galleryShot?1.12:portrait?1.15:1.18;
    const axis=galleryShot?'X':'Y';
    const wipe=curtain.animate([{transform:'scale'+axis+'(1)'},{transform:'scale'+axis+'(0)'}],
      {duration,easing,fill:'forwards'});
    img.animate([
      {transform:'scale('+zoom+') translate3d(0,'+travel+',0)'},
      {transform:'scale(1) translate3d(0,0,0)'}
    ],{duration:duration+360,easing,fill:'none'});
    wipe.onfinish=wipe.oncancel=()=>{curtain.remove();frame.dataset.photoState='revealed';};
    if(!img.complete||!img.naturalWidth){
      img.addEventListener('load',()=>{
        if(allowMotion()&&frame.dataset.photoState!=='pending'){
          img.animate([{opacity:.22},{opacity:1}],{duration:340,easing:'ease-out'});
        }
      },{once:true});
    }
  }
  function preparePhotographs(){
    if(!allowMotion()||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
    // Observe the stable frame; actual intersection with the visible viewport is required.
    arrivalObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const frame=entry.target;
        const r=entry.intersectionRect,b=entry.boundingClientRect;
        const gallery=frame.classList.contains('gallery-slide');
        const minHeight=Math.min(64,b.height*.11);
        const minWidth=gallery?Math.min(54,b.width*.10):Math.min(72,b.width*.15);
        if(r.height>=minHeight&&r.width>=minWidth)startPhoto(frame);
      });
    },{rootMargin:'-'+Math.round(header.getBoundingClientRect().height)+'px 0px 0px 0px',
       threshold:[0,.035,.075,.12,.20,.34,.55,.8,1]});
    for(const frame of photoFrames){
      const img=$('img',frame);
      if(!img)continue;
      frame.dataset.photoState='pending';
      const curtain=document.createElement('span');
      curtain.className='photo-arrival-curtain';
      curtain.setAttribute('aria-hidden','true');
      frame.append(curtain);
      arrivalObserver.observe(frame);
    }
    reduced.addEventListener('change',e=>{
      if(!e.matches)return;
      arrivalObserver?.disconnect();
      for(const frame of photoFrames){
        finishPhoto(frame);
        $('img',frame)?.getAnimations?.().forEach(a=>a.cancel());
      }
    });
  }
  preparePhotographs();
  if(allowMotion()&&!location.hash){
    const heroItems=[$('.hero .eyebrow'),...$$('.hero h1 span'),$('.hero-lead'),$('.hero-description'),$('.hero-meta'),$('.hero .cta')];
    heroItems.forEach((el,i)=>motion(el,i===1||i===2?42:23,i===1||i===2?1050:760,i*78,.32));
    const heroImg=$('.hero-image');
    const intro=()=>{if(scrollY<heroEnd-40)revealHero(heroImg);};
    if(heroImg.complete&&heroImg.naturalWidth)intro();else heroImg.addEventListener('load',intro,{once:true});
  }
  if('IntersectionObserver' in window&&allowMotion()){
    const textEntrance=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(!e.isIntersecting)return;textEntrance.unobserve(e.target);
      const el=e.target,index=Number(el.dataset.motionIndex||0);
      motion(el,mobile.matches?25:36,mobile.matches?735:920,Math.min(105,index*32),.42);
    }),{threshold:.08,rootMargin:'0px 0px 0px 0px'});
    $$('.reflection-title h2,.reflection-list p,.reflection-end,.experience-copy>*,.benefits-heading>*,.benefit,.hosts-section>h2,.host-copy>*,.hosts-quote,.venue-intro>div>*,.venue-description,.schedule-head>*,.timeline-row,.booking-price .english-display,.booking-price h2,.price,.booking-inclusions h3,.booking-inclusions li,.closing-copy>*').forEach((el,i)=>{
      el.dataset.motionIndex=i%4;textEntrance.observe(el);
    });
    const readingRows=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('is-reading',e.isIntersecting)),{rootMargin:'-28% 0px -35% 0px'});
    $$('.reflection-list p,.timeline-row').forEach(el=>readingRows.observe(el));
  }
})();
