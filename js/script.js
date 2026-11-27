

(function(){
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- counting preloader: 000 -> 100 in about 2.5 seconds, always
     three digits, then it fades and the hero is revealed. The element
     only renders when JS is on (html.js gate in CSS); a CSS failsafe
     fades it at 5.5s and the timer below dismisses it at 5s no matter
     what, so it can never trap the page. Skipped under reduced motion. ---- */
  var preloader=document.getElementById("preloader");
  if(preloader){
    if(reduceMotion){
      preloader.parentNode.removeChild(preloader);
    }else{
      var preNum=document.getElementById("pre-num"),
          preDone=false;
      document.body.style.overflow="hidden";
      function dismissPreloader(){
        if(preDone)return; preDone=true;
        document.body.style.overflow="";
        preloader.classList.add("done");
        setTimeout(function(){if(preloader.parentNode)preloader.parentNode.removeChild(preloader);},600);
      }
      setTimeout(dismissPreloader,5000);
      var preStart=null, preDur=2500;
      function preTick(t){
        if(preDone)return;
        if(!preStart)preStart=t;
        var p=Math.min((t-preStart)/preDur,1), v=Math.round(p*100);
        if(preNum)preNum.textContent=("00"+v).slice(-3);
        if(p<1)requestAnimationFrame(preTick);
        else setTimeout(dismissPreloader,250);
      }
      requestAnimationFrame(preTick);
    }
  }

  /* ---- mobile menu ---- */
  var body=document.body, burger=document.getElementById("burger"),
      nav=document.getElementById("site-nav"), backdrop=document.getElementById("menu-backdrop"),
      menuClose=document.getElementById("menu-close");
  function closeMenu(){body.classList.remove("menu-open");if(burger){burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Open menu");}
    if(burger&&nav&&nav.contains(document.activeElement))burger.focus();}
  function openMenu(){body.classList.add("menu-open");if(burger){burger.setAttribute("aria-expanded","true");burger.setAttribute("aria-label","Close menu");}
    var first=nav?nav.querySelector(".nav-link"):null;if(first)first.focus();}
  if(burger)burger.addEventListener("click",function(){body.classList.contains("menu-open")?closeMenu():openMenu();});
  if(menuClose)menuClose.addEventListener("click",closeMenu);
  if(backdrop)backdrop.addEventListener("click",closeMenu);
  if(nav)nav.querySelectorAll("a").forEach(function(l){l.addEventListener("click",closeMenu);});
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"){closeMenu();return;}
    if(e.key==="Tab"&&body.classList.contains("menu-open")&&nav){
      var items=[burger,menuClose].concat([].slice.call(nav.querySelectorAll("a"))).filter(Boolean);
      if(!items.length)return;
      var i=items.indexOf(document.activeElement);
      if(e.shiftKey&&(i<=0)){e.preventDefault();items[items.length-1].focus();}
      else if(!e.shiftKey&&(i===items.length-1||i===-1)){e.preventDefault();items[0].focus();}
    }
  });
  var mq=window.matchMedia("(min-width: 901px)");
  function onMQ(e){if(e.matches)closeMenu();}
  if(mq.addEventListener)mq.addEventListener("change",onMQ);else if(mq.addListener)mq.addListener(onMQ);

  /* ---- header state + scroll progress ----
     One scroll listener for the whole page. Everything it runs is
     queued into a single animation frame, so a fast scroll can never
     make the handlers fire more often than the screen refreshes.
     The sizes those handlers need are measured once (and again on
     resize / full load) instead of being read back on every scroll,
     which used to force the browser to recalculate the layout
     mid-scroll. Per frame the handlers only read window.scrollY and
     write transforms and classes. ---- */
  var header=document.getElementById("header"), prog=document.getElementById("scroll-progress"),
      hero=document.querySelector(".hero");
  var heroH=0, pageH=1;
  function measurePage(){
    if(hero)heroH=hero.offsetHeight;
    pageH=Math.max(document.documentElement.scrollHeight-window.innerHeight,1);
  }
  function onScroll(){
    var y=window.scrollY||0;
    header.classList.toggle("scrolled",y>30);
    if(prog)prog.style.transform="scaleX("+(y/pageH)+")";
    if(hero)hero.classList.toggle("is-past",y>heroH*.55);
  }
  var scrollFns=[], resizeFns=[], resizeTimer=null, scrollQueued=false;
  function runScroll(){
    scrollQueued=false;
    onScroll();
    scrollFns.forEach(function(f){f();});
  }
  function onScrollAll(){
    if(scrollQueued)return;
    scrollQueued=true;
    requestAnimationFrame(runScroll);
  }
  function onResizeAll(){if(resizeTimer)clearTimeout(resizeTimer);
    resizeTimer=setTimeout(function(){resizeFns.forEach(function(f){f();});},150);}
  window.addEventListener("scroll",onScrollAll,{passive:true});
  window.addEventListener("resize",onResizeAll);
  measurePage();
  resizeFns.push(measurePage);
  window.addEventListener("load",measurePage);
  runScroll();

  /* ---- active nav link ---- */
  var links=[].slice.call(document.querySelectorAll("#site-nav .nav-link"));
  var secs=links.map(function(l){return document.querySelector(l.getAttribute("href"));}).filter(Boolean);
  if("IntersectionObserver" in window && secs.length){
    var so=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(en.isIntersecting){
          links.forEach(function(l){l.classList.toggle("active",l.getAttribute("href")==="#"+en.target.id);});
        }
      });
    },{rootMargin:"-38% 0px -55% 0px"});
    secs.forEach(function(s){so.observe(s);});
  }

  /* ---- scroll reveals ---- */
  var rvEls=[].slice.call(document.querySelectorAll(".rv,.rv-l,.rv-r,.rv-zoom"));
  function revealAll(){rvEls.forEach(function(el){el.classList.add("in");});}
  if("IntersectionObserver" in window && !reduceMotion){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
    },{threshold:.08,rootMargin:"0px 0px 12% 0px"});
    rvEls.forEach(function(el){io.observe(el);});
  }else{
    revealAll();
  }

  /* ---- How I Work border beams: one travelling gold light per step card ----
     Spans are added here so the HTML text stays untouched. CSS @supports hides
     the beam where offset-path is unavailable; staggered negative delays put
     each beam at a different point of its loop from page load. */
  if(!reduceMotion){
    document.querySelectorAll(".process .step").forEach(function(card,i){
      var beam=document.createElement("span");
      beam.className="border-beam";
      beam.setAttribute("aria-hidden","true");
      beam.style.animationDelay=(-1.5*i)+"s";
      card.appendChild(beam);
    });
  }

  /* ---- (1) hero heading: word-by-word entrance (motion only) ----
     Each word is wrapped in a .hero-word span on load; the heading text itself
     is untouched. The old line-level mask classes come off so the words drive
     the entrance. Skipped entirely under reduced motion. */
  if(!reduceMotion){
    var h1=document.querySelector(".hero h1");
    if(h1){
      var wi=0;
      h1.querySelectorAll(".headline-line > span").forEach(function(line){
        line.classList.remove("appear","appear--mask");
        line.style.removeProperty("--d");
      });
      (function wrap(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(child){
          if(child.nodeType===3){
            child.textContent.split(/(\s+)/).forEach(function(part){
              if(!part)return;
              if(/^\s+$/.test(part)){node.insertBefore(document.createTextNode(part),child);}
              else{var w=document.createElement("span");w.className="hero-word";
                w.style.setProperty("--wi",wi++);w.textContent=part;
                node.insertBefore(w,child);}
            });
            node.removeChild(child);
          }else if(child.nodeType===1){wrap(child);}
        });
      })(h1);
    }
  }

  /* ---- (1) scroll indicator chevron: added to the existing .scroll-cue ---- */
  var cue=document.querySelector(".scroll-cue");
  if(cue&&!cue.querySelector(".scroll-chev")){
    var chev=document.createElement("span");
    chev.className="scroll-chev";chev.setAttribute("aria-hidden","true");
    chev.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>';
    cue.appendChild(chev);
  }

  /* ---- (3) education timeline: gold line draws down with scroll ----
     Track + dots are added inside #certificates .wrap (position:relative),
     in its left padding gutter. Line scaleY follows scroll progress through
     the section; each dot lights up as the line reaches it. Static + fully
     drawn under reduced motion. */
  var edu=document.getElementById("certificates");
  if(edu){
    var eduWrap=edu.querySelector(".wrap"),
        eduHeads=[].slice.call(edu.querySelectorAll(".cert-group-head")),
        eduTl=document.createElement("div"), eduLine=document.createElement("div"),
        eduDots=[];
    eduTl.className="edu-timeline";eduTl.setAttribute("aria-hidden","true");
    eduLine.className="edu-line";eduTl.appendChild(eduLine);
    eduHeads.forEach(function(){
      var d=document.createElement("span");d.className="edu-dot";eduTl.appendChild(d);eduDots.push(d);
    });
    if(eduWrap)eduWrap.appendChild(eduTl);
    var eduFrac=[], eduTop=0, eduH=1;
    function eduLayout(){
      if(!eduHeads.length)return;
      var first=eduHeads[0].offsetTop+eduHeads[0].offsetHeight/2,
          lastEl=edu.querySelector(".cert-wide")||eduHeads[eduHeads.length-1],
          last=lastEl.offsetTop+lastEl.offsetHeight,
          h=Math.max(last-first,40);
      eduTl.style.top=first+"px";eduTl.style.height=h+"px";
      eduFrac=eduDots.map(function(d,i){
        var top=eduHeads[i].offsetTop+eduHeads[i].offsetHeight/2-first;
        d.style.top=top+"px";return top/h;
      });
      /* the section's own place on the page is measured here too, so
         the scroll handler below never has to ask for it mid-scroll */
      eduTop=edu.getBoundingClientRect().top+window.scrollY;
      eduH=Math.max(edu.offsetHeight,1);
    }
    function eduScroll(){
      var p=(window.scrollY+window.innerHeight*.75-eduTop)/(eduH*.92);
      p=Math.max(0,Math.min(1,p));
      eduLine.style.transform="scaleY("+p+")";
      eduDots.forEach(function(d,i){d.classList.toggle("lit",p>0&&p>=Math.max((eduFrac[i]||0)-.02,0));});
    }
    if(reduceMotion){eduLayout();eduLine.style.transform="scaleY(1)";eduDots.forEach(function(d){d.classList.add("lit");});}
    else{
      eduLayout();eduScroll();
      scrollFns.push(eduScroll);
      resizeFns.push(function(){eduLayout();eduScroll();});
      window.addEventListener("load",function(){eduLayout();eduScroll();});
    }
  }

  /* ---- experience timeline: same gold draw as Education, with a single
     dot for the one SecureNet card — the line runs the height of the
     card. Track is added inside #experience .wrap (relative), in
     its left padding gutter, so no layout changes. ---- */
  var exp=document.getElementById("experience");
  if(exp){
    var expWrap=exp.querySelector(".wrap"),
        expCard=exp.querySelector(".exp-card"),
        expTl=document.createElement("div"), expLine=document.createElement("div"),
        expDot=document.createElement("span");
    expTl.className="edu-timeline";expTl.setAttribute("aria-hidden","true");
    expLine.className="edu-line";expTl.appendChild(expLine);
    expDot.className="edu-dot";expTl.appendChild(expDot);
    if(expWrap)expWrap.appendChild(expTl);
    var expTop=0, expH=1;
    function expLayout(){
      if(!expCard)return;
      var first=expCard.offsetTop+46,
          h=Math.max(expCard.offsetTop+expCard.offsetHeight-first,40);
      expTl.style.top=first+"px";expTl.style.height=h+"px";
      expDot.style.top="0px";
      expTop=exp.getBoundingClientRect().top+window.scrollY;
      expH=Math.max(exp.offsetHeight,1);
    }
    function expScroll(){
      var p=(window.scrollY+window.innerHeight*.75-expTop)/(expH*.92);
      p=Math.max(0,Math.min(1,p));
      expLine.style.transform="scaleY("+p+")";
      expDot.classList.toggle("lit",p>0);
    }
    if(reduceMotion){expLayout();expLine.style.transform="scaleY(1)";expDot.classList.add("lit");}
    else{
      expLayout();expScroll();
      scrollFns.push(expScroll);
      resizeFns.push(function(){expLayout();expScroll();});
      window.addEventListener("load",function(){expLayout();expScroll();});
    }
  }

  /* ---- (4) skills bridge flowing light: glowing segment travelling each
     connector path (cloned so the original paths are untouched). The two
     segments run in opposite directions via alternate; hidden on mobile
     with the connectors themselves. Skipped under reduced motion. ---- */
  if(!reduceMotion){
    var conn=document.querySelector(".skills-connect");
    if(conn){
      conn.querySelectorAll("path").forEach(function(p,i){
        var flow=p.cloneNode(false);
        flow.setAttribute("class","bridge-flow");
        flow.style.animationDelay=(-3.5*i)+"s";
        conn.appendChild(flow);
      });
    }
  }

  /* ---- counters ---- */
  function runCounter(el){
    if(el.getAttribute("data-done"))return;
    el.setAttribute("data-done","1");
    var target=parseInt(el.getAttribute("data-count"),10)||0;
    if(reduceMotion){el.textContent=target;return;}
    var start=null,dur=1500;
    function tick(t){
      if(!start)start=t;
      var p=Math.min((t-start)/dur,1), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(target*e);
      if(p<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters=document.querySelectorAll("[data-count]");
  if("IntersectionObserver" in window){
    var cio=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){runCounter(en.target);cio.unobserve(en.target);}});
    },{threshold:.5});
    counters.forEach(function(c){cio.observe(c);});
  }else{counters.forEach(runCounter);}

  /* ---- skill card spotlight + tilt ---- */
  if(window.matchMedia("(pointer: fine)").matches && !reduceMotion){
    document.querySelectorAll(".skill-card").forEach(function(card){
      card.addEventListener("pointermove",function(e){
        var r=card.getBoundingClientRect();
        card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
        card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
        var rx=((e.clientY-r.top)/r.height-.5)*-5, ry=((e.clientX-r.left)/r.width-.5)*5;
        card.style.transform="perspective(900px) rotateX("+rx+"deg) rotateY("+ry+"deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave",function(){card.style.transform="";});
    });
  }

  /* ---- marquee: duplicate for seamless loop ---- */
  var track=document.getElementById("marquee-track");
  if(track){track.innerHTML+=track.innerHTML;}

  /* ---- footer: live Pakistan time, ticking every second ---- */
  var footClock=document.getElementById("foot-clock");
  if(footClock){
    var pktFmt=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false,hourCycle:"h23"});
    function tickClock(){
      /* the format gives HH:MM:SS — the footer only shows HH:MM */
      footClock.textContent=pktFmt.format(new Date()).slice(0,5)+" PKT · Pakistan";
    }
    tickClock();
    setInterval(tickClock,1000);
  }

  /* ---- footer: click the email to copy it ---- */
  var footEmail=document.getElementById("foot-email"),
      copyHint=document.getElementById("foot-copy-hint");
  if(footEmail&&copyHint){
    var copyTimer=null;
    footEmail.addEventListener("click",function(){
      var email=footEmail.getAttribute("data-copy");
      function copied(){
        copyHint.textContent="COPIED ✓";
        if(copyTimer)clearTimeout(copyTimer);
        copyTimer=setTimeout(function(){copyHint.textContent="CLICK TO COPY";},2000);
      }
      function fallbackCopy(){
        var ta=document.createElement("textarea");
        ta.value=email;
        ta.style.position="fixed"; ta.style.opacity="0";
        document.body.appendChild(ta); ta.select();
        try{document.execCommand("copy");}catch(err){}
        document.body.removeChild(ta);
        copied();
      }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(email).then(copied,fallbackCopy);
      }else{fallbackCopy();}
    });
  }

  /* ---- smooth anchor scrolling: glide to the section instead of jumping.
     scrollIntoView respects each section's scroll-margin-top, so the target
     never hides under the fixed header. ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click",function(e){
      var id=a.getAttribute("href");
      if(!id||id.length<2)return;
      var target=document.querySelector(id);
      if(!target)return;
      e.preventDefault();
      target.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});
      if(window.history&&history.pushState)history.pushState(null,"",id);
    });
  });

  /* ---- contact form -> Formspree ---- */
  var form=document.getElementById("contact-form"), sent=document.getElementById("form-sent"),
      note=document.getElementById("form-note");
  if(form){
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var name=document.getElementById("f-name").value.trim(),
          email=document.getElementById("f-email").value.trim(),
          msg=document.getElementById("f-msg").value.trim(),
          hp=document.getElementById("f-company");
      if(hp&&hp.value.trim()){form.style.display="none";sent.style.display="block";sent.classList.add("show");return;}
      if(!name||!email||!msg){
        note.textContent="Please fill in your name, email and a short message first.";
        note.style.color="#ffb3b3";
        return;
      }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        note.textContent="Please enter a valid email address.";
        note.style.color="#ffb3b3";
        return;
      }
      function mailtoFallback(){
        var subject=encodeURIComponent("Website message from "+name),
            body=encodeURIComponent(msg);
        note.innerHTML='Formspree did not respond — <a href="mailto:hafizumairx@gmail.com?subject='+subject+'&body='+body+'">email me directly instead</a>.';
        note.style.color="#ffb3b3";
      }
      var btn=form.querySelector('button[type="submit"]');
      if(btn)btn.disabled=true;
      fetch(form.action,{method:"POST",body:new FormData(form),headers:{"Accept":"application/json"}})
        .then(function(res){
          if(res.ok){
            form.style.display="none"; sent.style.display="block"; sent.classList.add("show");
          }else{
            mailtoFallback();
          }
        })
        .catch(function(){mailtoFallback();})
        .then(function(){ if(btn)btn.disabled=false; });
    });
    var reset=document.getElementById("sent-reset");
    if(reset)reset.addEventListener("click",function(ev){
      ev.preventDefault(); sent.style.display="none"; sent.classList.remove("show"); form.style.display="block"; form.reset();
      note.textContent="No sign-up required. Your message goes straight to my inbox."; note.style.color="";
    });
  }

  /* ---- hero smoke video: respect reduced motion, a hidden tab and
     scrolling past the hero — it only ever plays while it is on
     screen, so it costs nothing once the visitor has moved on ---- */
  var heroVideo=document.getElementById("hero-video");
  if(heroVideo){
    if(reduceMotion){
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    }else{
      var heroOnScreen=true;
      function playVideo(){
        if(document.hidden||!heroOnScreen)return;
        var p=heroVideo.play();if(p&&p.catch)p.catch(function(){});
      }
      document.addEventListener("visibilitychange",function(){
        if(document.hidden){heroVideo.pause();}
        else{playVideo();}
      });
      if("IntersectionObserver" in window&&hero){
        new IntersectionObserver(function(es){
          es.forEach(function(en){
            heroOnScreen=en.isIntersecting;
            if(heroOnScreen)playVideo();else heroVideo.pause();
          });
        },{threshold:.05}).observe(hero);
      }
    }
  }

  /* ---- project galleries: Prev / Next, dots, keys, swipe — one system for every card ---- */
  document.querySelectorAll("[data-gallery]").forEach(function(gal){
    var track=gal.querySelector(".gallery-track"),
        slides=track?[].slice.call(track.children):[],
        dotsWrap=gal.querySelector(".gallery-dots"),
        count=gal.querySelector(".gallery-count"),
        prev=gal.querySelector("[data-gallery-prev]"),
        next=gal.querySelector("[data-gallery-next]"),
        idx=0, total=slides.length, dots=[];
    if(!track||!total)return;
    if(dotsWrap){
      slides.forEach(function(s,i){
        var d=document.createElement("button");
        d.type="button"; d.className="gallery-dot";
        d.setAttribute("aria-label","Show screenshot "+(i+1)+" of "+total);
        d.addEventListener("click",function(){show(i);});
        dotsWrap.appendChild(d); dots.push(d);
      });
    }
    function show(n){
      idx=((n%total)+total)%total;
      track.style.transform="translateX("+(-idx*100)+"%)";
      slides.forEach(function(s,i){s.setAttribute("aria-hidden",i===idx?"false":"true");s.classList.toggle("is-active",i===idx);});
      dots.forEach(function(d,i){
        d.classList.toggle("on",i===idx);
        d.setAttribute("aria-current",i===idx?"true":"false");
      });
      if(count)count.textContent=(idx+1)+" / "+total;
    }
    if(prev)prev.addEventListener("click",function(){show(idx-1);});
    if(next)next.addEventListener("click",function(){show(idx+1);});
    gal.addEventListener("keydown",function(e){
      if(e.key==="ArrowLeft")show(idx-1);
      else if(e.key==="ArrowRight")show(idx+1);
    });
    var tx=null;
    gal.addEventListener("touchstart",function(e){tx=e.changedTouches[0].clientX;},{passive:true});
    gal.addEventListener("touchend",function(e){
      if(tx===null)return;
      var dx=e.changedTouches[0].clientX-tx;
      if(Math.abs(dx)>42)show(dx<0?idx+1:idx-1);
      tx=null;
    },{passive:true});
    show(0);
  });

  /* ---- (1) gold custom cursor with context labels ----
     Desktop fine-pointer devices only, and never under reduced motion:
     on touch devices nothing here runs and no behaviour changes. The
     native pointer is left visible; the gold disc floats above the
     pointer tip on labelled targets so the words underneath stay
     readable. Motion is a lerped rAF follow — transform only. */
  if(window.matchMedia("(pointer: fine)").matches && !reduceMotion){
    var cursor=document.getElementById("gold-cursor"),
        cursorLabel=document.getElementById("cursor-label");
    if(cursor&&cursorLabel){
      document.body.classList.add("cursor-on");
      var cx=-100, cy=-100, tx=-100, ty=-100, cursorRaf=null;
      function cursorLoop(){
        cx+=(tx-cx)*.2; cy+=(ty-cy)*.2;
        cursor.style.transform="translate3d("+cx+"px,"+cy+"px,0)";
        if(Math.abs(tx-cx)>.1||Math.abs(ty-cy)>.1)cursorRaf=requestAnimationFrame(cursorLoop);
        else cursorRaf=null;
      }
      function cursorWake(){if(cursorRaf===null)cursorRaf=requestAnimationFrame(cursorLoop);}
      function labelFor(el){
        if(!el||!el.closest)return "";
        if(el.closest(".foot-talk"))return "SAY HI";
        if(el.closest("[data-copy]"))return "COPY";
        if(el.closest('[data-cursor="code"]'))return "VIEW CODE";
        if(el.closest('a[href*="github.com"]'))return "VIEW CODE";
        if(el.closest('a[href*="maham-wedding-invitation"]'))return "VISIT SITE";
        if(el.closest('a[href^="mailto:"]'))return "COPY";
        if(el.closest('a[href="#contact"]'))return "SAY HELLO";
        if(el.closest(".proj"))return "VIEW CASE";
        return "";
      }
      /* which coloured web card is under the pointer, if any — the
         labelled disc then wears that card's colour (see disc-* CSS) */
      var discClasses=["disc-coral","disc-amber","disc-green","disc-grey"];
      function discFor(el){
        if(!el||!el.closest)return "";
        if(el.closest(".wc-coral"))return "disc-coral";
        if(el.closest(".wc-amber"))return "disc-amber";
        if(el.closest(".wc-green"))return "disc-green";
        if(el.closest(".wc-grey"))return "disc-grey";
        return "";
      }
      window.addEventListener("pointermove",function(e){
        if(e.pointerType&&e.pointerType!=="mouse"&&e.pointerType!=="pen")return;
        tx=e.clientX; ty=e.clientY;
        cursor.classList.add("is-visible");
        cursorWake();
      },{passive:true});
      document.addEventListener("pointerover",function(e){
        var label=labelFor(e.target),
            interactive=e.target&&e.target.closest?e.target.closest("a,button,.gallery,[data-gallery]"):null,
            isBig=e.target&&e.target.closest?!!e.target.closest(".foot-talk,[data-copy]"):false,
            disc=discFor(e.target);
        discClasses.forEach(function(c){cursor.classList.toggle(c,c===disc);});
        cursor.classList.toggle("is-big",isBig);
        if(label){cursorLabel.textContent=label;cursor.classList.add("is-labeled");cursor.classList.remove("is-hover");}
        else{
          cursor.classList.remove("is-labeled");
          cursor.classList.toggle("is-hover",!!interactive);
        }
      });
      document.addEventListener("mouseleave",function(){cursor.classList.remove("is-visible","is-big","disc-coral","disc-amber","disc-green","disc-grey");});
      document.addEventListener("mouseenter",function(){cursor.classList.add("is-visible");});
    }
  }

  /* ---- (3) scroll-scrubbed About statement ----
     The existing introduction paragraph, word for word: JS wraps each
     word in a span and lights the words Ivory one by one as the
     statement travels through the viewport (scroll-linked, via the
     shared scroll handler). Key words wear italic gold serif. Skipped
     entirely under reduced motion — the paragraph keeps its normal
     colour and is fully readable. */
  if(!reduceMotion){
    var statement=document.querySelector(".scrub-statement");
    if(statement){
      var goldWords={beautiful:1,safe:1,cybersecurity:1},
          scrubWords=[];
      (function wrapWords(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(child){
          if(child.nodeType===3){
            child.textContent.split(/(\s+)/).forEach(function(part){
              if(!part)return;
              if(/^\s+$/.test(part)){node.insertBefore(document.createTextNode(part),child);}
              else{
                var w=document.createElement("span");
                w.className="w";
                var key=part.replace(/[^A-Za-z-]/g,"").toLowerCase();
                if(goldWords[key])w.classList.add("gold");
                w.textContent=part;
                node.insertBefore(w,child);
                scrubWords.push(w);
              }
            });
            node.removeChild(child);
          }else if(child.nodeType===1){wrapWords(child);}
        });
      })(statement);
      statement.classList.add("scrub-on");
      var lastLit=-1;
      function scrubUpdate(){
        var rect=statement.getBoundingClientRect(),
            vh=window.innerHeight,
            start=vh*.86, end=vh*.4,
            p=(start-rect.top)/Math.max(rect.height+(start-end),1);
        p=Math.max(0,Math.min(1,p));
        var lit=Math.round(p*scrubWords.length);
        if(lit===lastLit)return;
        lastLit=lit;
        scrubWords.forEach(function(w,i){w.classList.toggle("lit",i<lit);});
      }
      scrubUpdate();
      scrollFns.push(scrubUpdate);
      resizeFns.push(scrubUpdate);
    }
  }

  /* ---- particle network background ---- */
  var canvas=document.getElementById("bg-canvas");
  if(canvas && !reduceMotion){
    var ctx=canvas.getContext("2d"), W=0,H=0, pts=[], mouse={x:-9999,y:-9999};
    function resize(){
      /* the drawing is scaled for retina screens but capped at 1.5x —
         past that the extra pixels cost far more than they show */
      var dpr=Math.min(window.devicePixelRatio||1,1.5);
      W=window.innerWidth; H=window.innerHeight;
      canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var cap=W<768?30:85, n=Math.min(cap,Math.floor(W*H/22000));
      pts=[];
      for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,
        vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.4+.4});
    }
    resizeFns.push(resize);resize();
    window.addEventListener("pointermove",function(e){mouse.x=e.clientX;mouse.y=e.clientY;},{passive:true});
    var LINK=130, rafId=null, heroShown=true;
    function startParticles(){if(rafId===null&&heroShown&&!document.hidden)rafId=requestAnimationFrame(frame);}
    function stopParticles(){if(rafId!==null){cancelAnimationFrame(rafId);rafId=null;}}
    document.addEventListener("visibilitychange",function(){if(document.hidden)stopParticles();else startParticles();});
    /* the network belongs to the top of the page: once the hero has
       scrolled away the loop stops (the last frame stays painted, so
       the backdrop is still there) and starts again on the way back */
    if("IntersectionObserver" in window&&hero){
      new IntersectionObserver(function(es){
        es.forEach(function(en){
          heroShown=en.isIntersecting;
          if(heroShown)startParticles();else stopParticles();
        });
      },{threshold:0}).observe(hero);
    }
    function frame(){
      ctx.clearRect(0,0,W,H);
      var i,j,p,q,dx,dy,d;
      for(i=0;i<pts.length;i++){
        p=pts[i];
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>W)p.vx*=-1;
        if(p.y<0||p.y>H)p.vy*=-1;
        dx=p.x-mouse.x;dy=p.y-mouse.y;d=dx*dx+dy*dy;
        if(d<12000){p.x+=dx*.012;p.y+=dy*.012;}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.2832);
        ctx.fillStyle="rgba(255,255,255,.5)";ctx.fill();
      }
      for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){
        p=pts[i];q=pts[j];dx=p.x-q.x;dy=p.y-q.y;d=dx*dx+dy*dy;
        if(d<LINK*LINK){
          ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
          ctx.strokeStyle="rgba(255,255,255,"+(0.10*(1-d/(LINK*LINK)))+")";
          ctx.lineWidth=1;ctx.stroke();
        }
      }
      rafId=requestAnimationFrame(frame);
    }
    startParticles();
  }
})();
