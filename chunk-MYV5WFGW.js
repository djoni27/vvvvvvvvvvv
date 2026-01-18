import{Ia as f,j as c,m as r}from"./chunk-JWSKO7WD.js";var d=class a{constructor(){this.settingsService=r(f);this.settings=this.settingsService.settings}formatOrderAsText(t){let n={cod:"\u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0625\u0633\u062A\u0644\u0627\u0645",baridi:"\u0628\u0631\u064A\u062F\u064A \u0645\u0648\u0628",visa:"\u0628\u0637\u0627\u0642\u0629 \u0641\u064A\u0632\u0627"}[t.paymentMethod]||t.paymentMethod,i=`
\u0637\u0644\u0628 \u062C\u062F\u064A\u062F \u0645\u0646 \u0645\u062A\u062C\u0631: ${this.settings().storeName}
================================
** \u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0632\u0628\u0648\u0646 **
\u0627\u0644\u0627\u0633\u0645: ${t.customer.name}
\u0627\u0644\u0647\u0627\u062A\u0641: ${t.customer.phone}
\u0627\u0644\u0648\u0644\u0627\u064A\u0629: ${t.customer.wilaya}, ${t.customer.city}
\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A: ${t.customer.email||"\u0644\u0645 \u064A\u062D\u062F\u062F"}
\u0634\u0631\u0643\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644: ${t.deliveryCompany}
\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u062F\u0641\u0639: ${n}
================================
** \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 **
`;return t.items.forEach(o=>{i+=`- ${o.name} (x${o.quantity}) - \u0627\u0644\u0633\u0639\u0631: ${o.price.toLocaleString()} \u062F.\u062C
`}),i+=`
================================
** \u0645\u0644\u062E\u0635 \u0627\u0644\u062F\u0641\u0639 **
\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0641\u0631\u0639\u064A: ${t.subtotal.toLocaleString()} \u062F.\u062C
\u0634\u062D\u0646 \u0644\u0644\u0648\u0644\u0627\u064A\u0629: ${t.shipping.toLocaleString()} \u062F.\u062C
\u0631\u0633\u0648\u0645 \u0634\u0631\u0643\u0629 \u0627\u0644\u062A\u0648\u0635\u064A\u0644: ${t.deliveryFee.toLocaleString()} \u062F.\u062C
--------------------------------
\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A \u0644\u0644\u062F\u0641\u0639: ${t.total.toLocaleString()} \u062F.\u062C
================================
    `,i.trim()}sendVerificationCode(t){let e=this.settings().notifications;if(e.method==="none"||!e.destination){console.log("Cannot send verification code, notification is disabled or not configured.");return}let n=`\u0631\u0645\u0632 \u0627\u0644\u062A\u062D\u0642\u0642 \u0627\u0644\u062E\u0627\u0635 \u0628\u0643 \u0644\u0645\u062A\u062C\u0631 ${this.settings().storeName} \u0647\u0648: ${t}`;this.sendMessage(n,e.destination,e.method)}sendOrderNotification(t){if(!t)return{sent:!1};let e=this.settings().notifications;if(e.method==="none")return console.log("Automatic notification is disabled."),{sent:!1,reason:"disabled"};if(!e.destination)return console.log("Automatic notification is not configured."),{sent:!1,reason:"unconfigured"};if(!e.verified)return console.log("Automatic notification is not verified."),{sent:!1,reason:"unverified"};let n=this.formatOrderAsText(t),i=e.destination;return this.sendMessage(n,i,e.method,t),{sent:!0}}sendMessage(t,e,n,i){let o=encodeURIComponent(t);switch(n){case"whatsapp":window.open(`https://wa.me/${e}?text=${o}`,"_blank");break;case"email":let m=i?`\u0637\u0644\u0628 \u062C\u062F\u064A\u062F \u0645\u0646 \u0645\u062A\u062C\u0631: ${this.settings().storeName}`:`\u0631\u0645\u0632 \u0627\u0644\u062A\u062D\u0642\u0642 \u0644\u0645\u062A\u062C\u0631: ${this.settings().storeName}`;window.location.href=`mailto:${e}?subject=${encodeURIComponent(m)}&body=${o}`;break;case"messenger":window.open(`https://m.me/${e}`,"_blank"),i||alert(`\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0631\u0645\u0632 \u0627\u0644\u062A\u062D\u0642\u0642. \u064A\u0631\u062C\u0649 \u0644\u0635\u0642\u0647 \u0641\u064A \u0645\u062D\u0627\u062F\u062B\u0629 Messenger: ${t}`);break;case"telegram":window.open(`https://t.me/share/url?url=_&text=${o}`,"_blank");break;case"webhook":let l=JSON.stringify(i?{text:t,order:i}:{text:t});fetch(e,{method:"POST",headers:{"Content-Type":"application/json"},body:l}).then(s=>{s.ok||console.error("Webhook request failed with status:",s.status)}).catch(s=>console.error("Webhook fetch failed:",s));break}}static{this.\u0275fac=function(e){return new(e||a)}}static{this.\u0275prov=c({token:a,factory:a.\u0275fac,providedIn:"root"})}};export{d as a};
