import{a as E,i as f,A as U,S as X,N as K,P as Q,b as Y}from"./assets/vendor-U7RKvRu8.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function r(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(n){if(n.ep)return;n.ep=!0;const o=r(n);fetch(n.href,o)}})();const I=document.querySelector(".loader-more"),P=document.querySelector(".loader-more-container"),D=document.querySelector(".furniture-list"),T=document.querySelector(".load-more-btn");let l=1,d=null;const $=8;window.allFurnitures=window.allFurnitures||[];async function Z(){try{const t=(await E("https://furniture-store.b.goit.study/api/categories")).data;t.unshift({_id:"0",name:"Всі товари"}),document.querySelectorAll(".category-card").forEach((s,n)=>{const o=t[n];if(!o)return;s.dataset.id=o._id;const c=s.querySelector(".category-title");c&&(c.textContent=o.name)})}catch{f.show({message:"Sorry, something went wrong. Please try again!",position:"topRight",messageColor:"#fff",titleColor:"#fff",color:"#ef4040",iconUrl:"../images/our-furniture/bi_x-octagon-2.svg",maxWidth:432})}}async function v(e=1,t){try{se(),M();let r=`https://furniture-store.b.goit.study/api/furnitures?limit=${$}&page=${e}`;t&&t!=="0"&&(r+=`&category=${t}`);const n=(await E(r)).data;ee(n),d===null&&(d=Math.ceil(n.totalItems/$)),e>=d?M():oe()}catch{f.show({message:"Sorry, something went wrong. Please try again!",position:"topRight",messageColor:"#fff",titleColor:"#fff",color:"#ef4040",iconUrl:"../images/our-furniture/bi_x-octagon-2.svg",maxWidth:432})}finally{ne()}}function ee(e){const t=e.furnitures;window.allFurnitures=[...new Map([...window.allFurnitures,...t].map(s=>[s._id,s])).values()];const r=t.map(s=>{const{_id:n,name:o,description:c,price:G,images:J}=s;return`
    <li class="furniture-card" id="${n}"> 
  <img src="${J[0]}" alt="${c}" class="furniture-image" />
      <p class="furniture-name">${o}</p>
      <div class="color-wrap">
        <span class="grey-color"></span>
        <span class="beige-color"></span>
        <span class="black-color"></span>
      </div>
      <p class="furniture-price">${G} грн</p>
  <button class="details-btn" type="button">Детальніше</button>
</li>`}).join("");D.insertAdjacentHTML("beforeend",r)}async function te(e){const t=e.target.closest(".category-card");if(!t)return;document.querySelectorAll(".category-card.active").forEach(s=>s.classList.remove("active")),t.classList.add("active");const r=t.dataset.id;ie(),l=1,r==="0"?(d=null,v(l)):(d=null,v(l,r))}function re(){l+=1,v(l)}function se(){I.classList.remove("hidden"),P.style.display="flex"}function ne(){I.classList.add("hidden"),P.style.display="none"}function oe(){T.classList.remove("hidden")}function M(){T.classList.add("hidden")}function ie(){D.innerHTML="",window.allFurnitures=[]}const ae=document.querySelector(".categories-list"),ce=document.querySelector(".load-more-btn");ce.addEventListener("click",re);ae.addEventListener("click",te);Z();v(l);document.addEventListener("DOMContentLoaded",()=>{const e=document.querySelector(".hero__button"),t=document.querySelector("#reviews");e&&t&&e.addEventListener("click",()=>{t.scrollIntoView({behavior:"smooth",block:"start"})})});const S=document.querySelector("[data-menu]"),O=document.querySelector("[data-menu-open]"),le=document.querySelector("[data-menu-close]"),de=document.querySelectorAll(".mobile-nav-list a, .mobile-btn");function ue(){S.classList.add("is-open"),document.body.style.overflow="hidden",document.addEventListener("keydown",V),document.addEventListener("click",F)}function y(){S.classList.remove("is-open"),document.body.style.overflow="",document.removeEventListener("keydown",V),document.removeEventListener("click",F)}function V(e){e.key==="Escape"&&y()}function F(e){!S.contains(e.target)&&!O.contains(e.target)&&y()}O.addEventListener("click",ue);le.addEventListener("click",y);de.forEach(e=>{e.addEventListener("click",t=>{t.preventDefault();const r=e.getAttribute("href"),s=document.querySelector(r);s&&(y(),s.scrollIntoView({behavior:"smooth"}))})});const me=`<div id="order-backdrop" class="backdrop" aria-hidden="true">\r
  <div\r
    class="modal-order"\r
    role="dialog"\r
    aria-labelledby="order-title"\r
    aria-modal="true"\r
  >\r
    <button class="modal-button-close" aria-label="Закрити модальне вікно">\r
      <img src="./img/close.svg" alt="">\r
    </button>\r
\r
    <h2 class="title-order" id="order-title">\r
      Замовити зворотний <br />зв’язок\r
    </h2>\r
\r
    <form class="modal-form" novalidate>\r
      <div class="modal-div-input_label">\r
        <label class="modal-label" for="user-name">Ім’я*</label>\r
        <input\r
          class="modal-input"\r
          id="user-name"\r
          name="user-name"\r
          type="text"\r
          placeholder="Дмитро"\r
          required\r
        />\r
      </div>\r
\r
      <div class="modal-div-input_label">\r
        <label class="modal-label" for="user-phone">Телефон*</label>\r
        <input\r
          class="modal-input"\r
          id="user-phone"\r
          name="user-phone"\r
          type="tel"\r
          placeholder="+38 (099) 123 22 11"\r
          required\r
        />\r
      </div>\r
\r
      <div class="modal-div-input_label">\r
        <label class="modal-label" for="user-comment">Коментар</label>\r
        <textarea\r
          class="modal-texarea"\r
          id="user-comment"\r
          name="user-comment"\r
          placeholder="Type your message..."\r
        ></textarea>\r
      </div>\r
\r
      <button class="modal-btn" type="submit">Надіслати заявку</button>\r
    </form>\r
  </div>\r
</div>\r
`,fe="/JS-project/assets/icons-D_v9p-EB.svg";let k=null,q=null;async function j(){try{if(!document.getElementById("svg-sprite")){const n=await(await fetch(fe)).text(),o=document.createElement("div");o.id="svg-sprite",o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.innerHTML=n,document.body.prepend(o)}document.getElementById("order-backdrop")||document.body.insertAdjacentHTML("beforeend",me);const e=document.getElementById("order-backdrop"),t=e?.querySelector(".modal-button-close"),r=e?.querySelector(".modal-form");e?.addEventListener("click",s=>{s.target===e&&u()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&e?.classList.contains("is-open")&&u()}),t?.addEventListener("click",u),r?.addEventListener("submit",ge),pe(e)}catch(e){console.error("Помилка завантаження модалки:",e)}}function u(){const e=document.getElementById("order-backdrop");e&&(e.classList.remove("is-open"),document.body.classList.remove("no-scroll"),e.querySelector(".modal-form")?.reset(),k=null,q=null)}function ve(e){if(!e.name||e.name.length<2)throw new Error("Імʼя має містити щонайменше 2 символи");if(!/^\+?\d{10,15}$/.test(e.phone))throw new Error("Введіть коректний номер телефону")}async function he(e,t){return new Promise((r,s)=>{setTimeout(()=>{Math.random()<.85?r({ok:!0,json:async()=>({message:"Замовлення успішно прийнято"})}):s(new Error("Сервер тимчасово недоступний"))},800)})}async function ge(e){e.preventDefault();const t=e.target,r={name:t.elements["user-name"]?.value?.trim()||"",phone:t.elements["user-phone"]?.value?.trim()||"",comment:t.elements["user-comment"]?.value?.trim()||"",furnitureId:k,marker:q};try{ve(r);const s=await he("/orders",r);if(!s.ok){const n=await s.json().catch(()=>({}));throw new Error(n?.message||"Помилка запиту")}f.success({title:"Успіх",message:"Форма успішно відправлена",position:"topRight"}),u()}catch(s){f.error({title:"Помилка",message:s?.message||"Щось пішло не так",position:"topRight"})}}function C(e=!0,t=null,r=null){const s=document.getElementById("order-backdrop");s&&(s.classList.toggle("is-open",e),document.body.classList.toggle("no-scroll",e),e&&(k=t,q=r,s.querySelector("#user-name")?.focus()))}function pe(e){if(!e)return;e.querySelectorAll("button").forEach(r=>{r.style.cursor="pointer",r.addEventListener("mouseenter",()=>r.classList.add("hover")),r.addEventListener("mouseleave",()=>r.classList.remove("hover")),r.addEventListener("focus",()=>r.classList.add("focus")),r.addEventListener("blur",()=>r.classList.remove("focus")),r.addEventListener("mousedown",()=>r.classList.add("active")),r.addEventListener("mouseup",()=>r.classList.remove("active")),r.addEventListener("mouseout",()=>r.classList.remove("active"))})}j();const h=document.querySelector(".modal"),H=document.querySelector(".modal_close"),x=document.querySelector(".modal_main-image img"),R=document.querySelector(".modal_title"),ye=document.querySelector(".modal_category"),be=document.querySelector(".modal_price"),we=document.querySelector(".modal_description"),w=document.querySelector(".modal_rate"),L=document.querySelector(".color-checkboxes"),Le=document.querySelector(".modal_sizes"),a=document.querySelector(".modal_order-btn"),N=document.querySelector(".modal_thumbnails"),Ee=document.querySelector(".furniture-list");let g=0,m=[];function z(e){e.key==="Escape"&&b()}function W(){if(!m.length)return;x.src=m[g],x.alt=R.textContent||"Фото товару";const e=m.map((t,r)=>({src:t,i:r})).filter(({i:t})=>t!==g).map(({src:t,i:r})=>`
      <img class="thumbnail-img" src="${t}" alt="thumb ${r}" data-index="${r}">
    `).join("");N.innerHTML=e}N?.addEventListener("click",e=>{const t=e.target.closest(".thumbnail-img");t&&(g=Number(t.dataset.index),W())});Ee?.addEventListener("click",e=>{const t=e.target.closest(".details-btn");if(!t)return;const r=t.closest(".furniture-card");if(!r)return;const s=r.dataset.id||r.id;if(!s||!window.allFurnitures)return;const n=window.allFurnitures.find(o=>o._id===s);n&&Se(n)});function Se(e){if(R.textContent=e.name||"Без назви",ye.textContent=e.type||"Тип невідомий",be.textContent=`${e.price} грн`||"Ціна невідома",we.textContent=e.description||"Опис відсутній",a.dataset.model=e.name||"",a.setAttribute("data-modal-open",""),a.setAttribute("data-id",e._id),a.setAttribute("data-marker","product-modal"),w&&typeof e.rate=="number"){const t=Math.round(e.rate*10)/10,r=Math.min(5,t)/5*100;w.innerHTML=`
      <div class="star-rating" style="--star-fill: ${r}%"></div>
      <span class="rating-text">${t.toFixed(1)}</span>
    `}else w.innerHTML="";L&&Array.isArray(e.color)?L.innerHTML=e.color.map((t,r)=>{const s=`color-${r}`;return`
          <input type="radio" id="${s}" name="color" data-color="${t}" ${r===0?"checked":""} />
          <label for="${s}" style="background-color: ${t}"></label>
        `}).join(""):L.innerHTML="",Le.textContent=`Розміри: ${e.sizes||"невідомі"}`,m=Array.isArray(e.images)?e.images.slice():[],g=0,W(),a.dataset.id=e._id||"",h.classList.remove("visually-hidden"),H.focus(),document.body.style.overflow="hidden",document.addEventListener("keydown",z)}function b(){h.classList.add("visually-hidden"),document.body.style.overflow="",document.removeEventListener("keydown",z)}H?.addEventListener("click",b);h?.addEventListener("click",e=>{e.target===h&&b()});a.addEventListener("click",()=>{const e=document.querySelector('.color-checkboxes input[type="radio"]:checked'),t=e?e.dataset.color:null;t&&a.setAttribute("data-color",t),a.dataset.model&&a.setAttribute("data-model",a.dataset.model),b();const r=new CustomEvent("open-order-modal",{detail:{model:a.dataset.model||"",color:t}});document.dispatchEvent(r)});function ke(){document.addEventListener("DOMContentLoaded",()=>{new U(".accordion",{duration:300,showMultiple:!1}).open(0)})}document.addEventListener("DOMContentLoaded",async()=>{await j(),document.addEventListener("click",e=>{const t=e.target.closest("[data-modal-open]");t&&C(!0,t.dataset.id??null,t.dataset.marker??null)}),document.addEventListener("open-order-modal",e=>{C(!0,null,"product-modal")})});ke();const i="/JS-project/assets/iconsa-DiTGRDqn.svg";let qe=document.querySelector(".swiper-wrapper"),p;async function $e(){try{return(await E.get("https://furniture-store.b.goit.study/api/feedbacks")).data.feedbacks}catch(e){return console.error("Помилка отримання відгуків:",e),[]}}try{const r=(await $e()).slice(0,10).map(s=>`
          <div class="reviews-item swiper-slide ">
            <div class="star-containers">
              <div class="rating value-${Me(s.rate)}">
                <div class="star-container">
                    <div class="star">
                        <svg class="icon icon-slider star-filled" width="13" height="13">
                            <use href="${i}#icon-Vector"></use>
                        </svg>
                        <svg class="icon icon-slider star-half" width="13" height="13">
                            <use href="${i}#icon-Vector-half"></use>
                        </svg>
                        <svg class="icon icon-slider star-empty" width="13" height="13">
                            <use href="${i}#icon-field-star"></use>
                        </svg>
                    </div>
                    <div class="star">
                        <svg class="icon icon-slider star-filled" width="13" height="13">
                            <use href="${i}#icon-Vector"></use>
                        </svg>
                        <svg class="icon icon-slider star-half" width="13" height="13">
                            <use href="${i}#icon-Vector-half"></use>
                        </svg>
                        <svg class="icon icon-slider star-empty" width="13" height="13">
                            <use href="${i}#icon-field-star"></use>
                        </svg>
                    </div>
                    <div class="star">
                        <svg class="icon icon-slider star-filled" width="13" height="13">
                            <use href="${i}#icon-Vector"></use>
                        </svg>
                        <svg class="icon icon-slider star-half" width="13" height="13">
                            <use href="${i}#icon-Vector-half"></use>
                        </svg>
                        <svg class="icon icon-slider star-empty" width="13" height="13">
                            <use href="${i}#icon-field-star"></use>
                        </svg>
                    </div>
                    <div class="star">
                        <svg class="icon icon-slider star-filled" width="13" height="13">
                            <use href="${i}#icon-Vector"></use>
                        </svg>
                        <svg class="icon icon-slider star-half" width="13" height="13">
                            <use href="${i}#icon-Vector-half"></use>
                        </svg>
                        <svg class="icon icon-slider star-empty" width="13" height="13">
                            <use href="${i}#icon-field-star"></use>
                        </svg>
                    </div>
                    <div class="star">
                        <svg class="icon icon-slider star-filled" width="13" height="13">
                            <use href="${i}#icon-Vector"></use>
                        </svg>
                        <svg class="icon icon-slider star-half" width="13" height="13">
                            <use href="${i}#icon-Vector-half"></use>
                        </svg>
                        <svg class="icon icon-slider star-empty" width="13" height="13">
                            <use href="${i}#icon-field-star"></use>
                        </svg>
                    </div>
                    </div>
              </div>
            </div>
            <p class="reviews-text">${s.descr}</p>
            <p class="reviews-reviewer">${s.name}</p>
          </div>
        `).join("");qe.insertAdjacentHTML("beforeend",r),Ce(),p=new X(".reviews-swiper",{modules:[K,Q,Y],infinite:!1,slidesPerView:3,direction:"horizontal",loop:!1,pagination:{el:".reviews-actual-slide",clickable:!0,renderBullet:function(s,n){const o=this.activeIndex||0,c=s===o?"icon-active":"";return`
        <svg class="icon icon-Dot ${n}" width="8" height="8">
          <use href="${i}#icon-Dot"></use>
        </svg>
      `},bulletClass:"icon-Dot",bulletActiveClass:"icon-active",dynamicBullets:!1},navigation:{nextEl:".after",prevEl:".before"},scrollbar:{el:".swiper-scrollbar",draggable:!0}}),B(),p.on("slideChange",()=>{B()})}catch{}finally{}function Me(e){return e>=3.3&&e<=3.7?3.5:e>=3.8&&e<=4.2?4:Math.round(e*2)/2}function Ce(){document.querySelectorAll(".rating").forEach(t=>{const r=Array.from(t.classList).find(n=>n.startsWith("value-"));if(!r)return;const s=parseFloat(r.replace("value-",""));console.log("Original value:",s),s%1!==0&&t.classList.add("half"),t.classList.remove(r),t.classList.add(`value-${Math.floor(s)}`)})}const A=document.querySelector(".before"),_=document.querySelector(".after");function B(){p.isBeginning?A.classList.add("disabled"):A.classList.remove("disabled"),p.isEnd?_.classList.add("disabled"):_.classList.remove("disabled")}
//# sourceMappingURL=index.js.map
