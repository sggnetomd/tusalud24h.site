/* Raíces de Bienestar — interactividad */
(function(){
  "use strict";

  /* ── Menú móvil ── */
  const toggle=document.querySelector(".nav-toggle");
  const nav=document.querySelector(".site-nav");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{
      const open=nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded",open);
    });
  }

  /* ── Cookies ── */
  const bar=document.querySelector(".cookie-bar");
  if(bar&&!localStorage.getItem("rdb_cookies_v1")){
    bar.classList.add("is-visible");
    bar.querySelectorAll("[data-cookie]").forEach(btn=>{
      btn.addEventListener("click",()=>{
        localStorage.setItem("rdb_cookies_v1",btn.dataset.cookie);
        bar.classList.remove("is-visible");
      });
    });
  }

  /* ── Newsletter (simulado) ── */
  document.querySelectorAll(".news-form").forEach(form=>{
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const input=form.querySelector("input[type=email]");
      if(!input||!input.value.includes("@"))return;
      let ok=form.querySelector(".form-ok");
      if(!ok){ok=document.createElement("p");ok.className="form-ok";form.after(ok);}
      ok.textContent="¡Gracias! Revisa tu bandeja de entrada.";
      input.value="";
    });
  });

  /* ── Contacto ── */
  const cf=document.querySelector(".contact-form");
  if(cf){
    cf.addEventListener("submit",e=>{
      e.preventDefault();
      let valid=true;
      cf.querySelectorAll("[required]").forEach(f=>{
        const wrap=f.closest(".field");
        if(!f.value.trim()){wrap&&wrap.classList.add("error");valid=false;}
        else{wrap&&wrap.classList.remove("error");}
      });
      if(!valid)return;
      const name=cf.querySelector("[name=name]");
      const email=cf.querySelector("[name=email]");
      const msg=cf.querySelector("[name=message]");
      if(name&&email&&msg){
        const subject=encodeURIComponent("Contacto desde Raíces de Bienestar");
        const body=encodeURIComponent("Nombre: "+name.value+"\n\n"+msg.value);
        window.location.href="mailto:contacto@example.com?subject="+subject+"&body="+body;
      }
    });
  }

  /* ── Filtros de artículos ── */
  document.querySelectorAll(".filters").forEach(wrap=>{
    const chips=wrap.querySelectorAll(".chip");
    const cards=wrap.closest(".section,.page-head")?.parentElement?.querySelectorAll(".card[data-tema]")||[];
    const empty=wrap.closest(".section,.page-head")?.parentElement?.querySelector(".empty");
    chips.forEach(chip=>{
      chip.addEventListener("click",()=>{
        const active=chip.classList.toggle("is-active");
        chips.forEach(c=>{if(c!==chip)c.classList.remove("is-active");});
        const tema=active?chip.dataset.tema:null;
        let shown=0;
        cards.forEach(c=>{c.style.display=(!tema||c.dataset.tema===tema)?"":"none";if(c.style.display!=="none")shown++;});
        if(empty)empty.style.display=shown?"none":"";
      });
    });
  });

  /* ── UTM forwarding al checkout ── */
  const params=new URLSearchParams(window.location.search);
  if(params.toString()){
    document.querySelectorAll('a[href*="#go-checkout"]').forEach(a=>{
      const u=new URL(a.href,location.origin);
      params.forEach((v,k)=>u.searchParams.set(k,v));
      a.href=u.toString();
    });
  }

  /* ── Año en el footer ── */
  document.querySelectorAll("[data-year]").forEach(el=>{el.textContent=new Date().getFullYear();});

})();
