var Gi=Object.defineProperty;var C=(o,e,t)=>()=>{if(t)throw t[0];try{return o&&(e=o(o=0)),e}catch(r){throw t=[r],r}};var Hr=(o,e)=>{for(var t in e)Gi(o,t,{get:e[t],enumerable:!0})};var st,nt,qt,Wr,Fe,Kr,m,Yr,Vt,Ut=C(()=>{st=globalThis,nt=st.ShadowRoot&&(st.ShadyCSS===void 0||st.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,qt=Symbol(),Wr=new WeakMap,Fe=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==qt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(nt&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Wr.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Wr.set(t,e))}return e}toString(){return this.cssText}},Kr=o=>new Fe(typeof o=="string"?o:o+"",void 0,qt),m=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((r,i,a)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+o[a+1],o[0]);return new Fe(t,o,qt)},Yr=(o,e)=>{if(nt)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),i=st.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=t.cssText,o.appendChild(r)}},Vt=nt?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Kr(t)})(o):o});var ji,Xi,Zi,Ji,Qi,eo,lt,Gr,to,ro,qe,Ht,Xr,jr,te,dt=C(()=>{Ut();Ut();({is:ji,defineProperty:Xi,getOwnPropertyDescriptor:Zi,getOwnPropertyNames:Ji,getOwnPropertySymbols:Qi,getPrototypeOf:eo}=Object),lt=globalThis,Gr=lt.trustedTypes,to=Gr?Gr.emptyScript:"",ro=lt.reactiveElementPolyfillSupport,qe=(o,e)=>o,Ht={toAttribute(o,e){switch(e){case Boolean:o=o?to:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},Xr=(o,e)=>!ji(o,e),jr={attribute:!0,type:String,converter:Ht,reflect:!1,useDefault:!1,hasChanged:Xr};Symbol.metadata??=Symbol("metadata"),lt.litPropertyMetadata??=new WeakMap;te=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=jr){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&Xi(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){let{get:i,set:a}=Zi(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:i,set(s){let n=i?.call(this);a?.call(this,s),this.requestUpdate(e,n,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??jr}static _$Ei(){if(this.hasOwnProperty(qe("elementProperties")))return;let e=eo(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(qe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(qe("properties"))){let t=this.properties,r=[...Ji(t),...Qi(t)];for(let i of r)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let i of r)t.unshift(Vt(i))}else e!==void 0&&t.push(Vt(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Yr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){let a=(r.converter?.toAttribute!==void 0?r.converter:Ht).toAttribute(t,r.type);this._$Em=e,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,t){let r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let a=r.getPropertyOptions(i),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Ht;this._$Em=i;let n=s.fromAttribute(t,a.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(e,t,r,i=!1,a){if(e!==void 0){let s=this.constructor;if(i===!1&&(a=this[e]),r??=s.getPropertyOptions(e),!((r.hasChanged??Xr)(a,t)||r.useDefault&&r.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:a},s){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),a!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,a]of r){let{wrapped:s}=a,n=this[i];s!==!0||this._$AL.has(i)||n===void 0||this.C(i,void 0,a,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};te.elementStyles=[],te.shadowRootOptions={mode:"open"},te[qe("elementProperties")]=new Map,te[qe("finalized")]=new Map,ro?.({ReactiveElement:te}),(lt.reactiveElementVersions??=[]).push("2.1.2")});function li(o,e){if(!jt(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jr!==void 0?Jr.createHTML(e):e}function xe(o,e,t=o,r){if(e===M)return e;let i=r!==void 0?t._$Co?.[r]:t._$Cl,a=He(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(o),i._$AT(o,t,r)),r!==void 0?(t._$Co??=[])[r]=i:t._$Cl=i),i!==void 0&&(e=xe(o,i._$AS(o,e.values),i,r)),e}var Kt,Zr,ct,Jr,Yt,re,Gt,io,ye,Ue,He,jt,oi,Wt,Ve,Qr,ei,be,ti,ri,ai,Xt,l,si,ni,M,c,ii,ge,di,We,ht,Se,_e,pt,ut,mt,vt,ci,oo,$e,ie=C(()=>{Kt=globalThis,Zr=o=>o,ct=Kt.trustedTypes,Jr=ct?ct.createPolicy("lit-html",{createHTML:o=>o}):void 0,Yt="$lit$",re=`lit$${Math.random().toFixed(9).slice(2)}$`,Gt="?"+re,io=`<${Gt}>`,ye=document,Ue=()=>ye.createComment(""),He=o=>o===null||typeof o!="object"&&typeof o!="function",jt=Array.isArray,oi=o=>jt(o)||typeof o?.[Symbol.iterator]=="function",Wt=`[ 	
\f\r]`,Ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Qr=/-->/g,ei=/>/g,be=RegExp(`>|${Wt}(?:([^\\s"'>=/]+)(${Wt}*=${Wt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ti=/'/g,ri=/"/g,ai=/^(?:script|style|textarea|title)$/i,Xt=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),l=Xt(1),si=Xt(2),ni=Xt(3),M=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),ii=new WeakMap,ge=ye.createTreeWalker(ye,129);di=(o,e)=>{let t=o.length-1,r=[],i,a=e===2?"<svg>":e===3?"<math>":"",s=Ve;for(let n=0;n<t;n++){let d=o[n],p,h,u=-1,v=0;for(;v<d.length&&(s.lastIndex=v,h=s.exec(d),h!==null);)v=s.lastIndex,s===Ve?h[1]==="!--"?s=Qr:h[1]!==void 0?s=ei:h[2]!==void 0?(ai.test(h[2])&&(i=RegExp("</"+h[2],"g")),s=be):h[3]!==void 0&&(s=be):s===be?h[0]===">"?(s=i??Ve,u=-1):h[1]===void 0?u=-2:(u=s.lastIndex-h[2].length,p=h[1],s=h[3]===void 0?be:h[3]==='"'?ri:ti):s===ri||s===ti?s=be:s===Qr||s===ei?s=Ve:(s=be,i=void 0);let f=s===be&&o[n+1].startsWith("/>")?" ":"";a+=s===Ve?d+io:u>=0?(r.push(p),d.slice(0,u)+Yt+d.slice(u)+re+f):d+re+(u===-2?n:f)}return[li(o,a+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},We=class o{constructor({strings:e,_$litType$:t},r){let i;this.parts=[];let a=0,s=0,n=e.length-1,d=this.parts,[p,h]=di(e,t);if(this.el=o.createElement(p,r),ge.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=ge.nextNode())!==null&&d.length<n;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(Yt)){let v=h[s++],f=i.getAttribute(u).split(re),y=/([.?@])?(.*)/.exec(v);d.push({type:1,index:a,name:y[2],strings:f,ctor:y[1]==="."?pt:y[1]==="?"?ut:y[1]==="@"?mt:_e}),i.removeAttribute(u)}else u.startsWith(re)&&(d.push({type:6,index:a}),i.removeAttribute(u));if(ai.test(i.tagName)){let u=i.textContent.split(re),v=u.length-1;if(v>0){i.textContent=ct?ct.emptyScript:"";for(let f=0;f<v;f++)i.append(u[f],Ue()),ge.nextNode(),d.push({type:2,index:++a});i.append(u[v],Ue())}}}else if(i.nodeType===8)if(i.data===Gt)d.push({type:2,index:a});else{let u=-1;for(;(u=i.data.indexOf(re,u+1))!==-1;)d.push({type:7,index:a}),u+=re.length-1}a++}}static createElement(e,t){let r=ye.createElement("template");return r.innerHTML=e,r}};ht=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??ye).importNode(t,!0);ge.currentNode=i;let a=ge.nextNode(),s=0,n=0,d=r[0];for(;d!==void 0;){if(s===d.index){let p;d.type===2?p=new Se(a,a.nextSibling,this,e):d.type===1?p=new d.ctor(a,d.name,d.strings,this,e):d.type===6&&(p=new vt(a,this,e)),this._$AV.push(p),d=r[++n]}s!==d?.index&&(a=ge.nextNode(),s++)}return ge.currentNode=ye,i}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},Se=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=xe(this,e,t),He(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==M&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):oi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&He(this._$AH)?this._$AA.nextSibling.data=e:this.T(ye.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,i=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=We.createElement(li(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(t);else{let a=new ht(i,this),s=a.u(this.options);a.p(t),this.T(s),this._$AH=a}}_$AC(e){let t=ii.get(e.strings);return t===void 0&&ii.set(e.strings,t=new We(e)),t}k(e){jt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,i=0;for(let a of e)i===t.length?t.push(r=new o(this.O(Ue()),this.O(Ue()),this,this.options)):r=t[i],r._$AI(a),i++;i<t.length&&(this._$AR(r&&r._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=Zr(e).nextSibling;Zr(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},_e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,a){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=a,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=c}_$AI(e,t=this,r,i){let a=this.strings,s=!1;if(a===void 0)e=xe(this,e,t,0),s=!He(e)||e!==this._$AH&&e!==M,s&&(this._$AH=e);else{let n=e,d,p;for(e=a[0],d=0;d<a.length-1;d++)p=xe(this,n[r+d],t,d),p===M&&(p=this._$AH[d]),s||=!He(p)||p!==this._$AH[d],p===c?e=c:e!==c&&(e+=(p??"")+a[d+1]),this._$AH[d]=p}s&&!i&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},pt=class extends _e{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},ut=class extends _e{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},mt=class extends _e{constructor(e,t,r,i,a){super(e,t,r,i,a),this.type=5}_$AI(e,t=this){if((e=xe(this,e,t,0)??c)===M)return;let r=this._$AH,i=e===c&&r!==c||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,a=e!==c&&(r===c||i);i&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},vt=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){xe(this,e)}},ci={M:Yt,P:re,A:Gt,C:1,L:di,R:ht,D:oi,V:xe,I:Se,H:_e,N:ut,U:mt,B:pt,F:vt},oo=Kt.litHtmlPolyfillSupport;oo?.(We,Se),(Kt.litHtmlVersions??=[]).push("3.3.3");$e=(o,e,t)=>{let r=t?.renderBefore??e,i=r._$litPart$;if(i===void 0){let a=t?.renderBefore??null;r._$litPart$=i=new Se(e.insertBefore(Ue(),a),a,void 0,t??{})}return i._$AI(o),i}});var Zt,b,ao,hi=C(()=>{dt();dt();ie();ie();Zt=globalThis,b=class extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$e(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return M}};b._$litElement$=!0,b.finalized=!0,Zt.litElementHydrateSupport?.({LitElement:b});ao=Zt.litElementPolyfillSupport;ao?.({LitElement:b});(Zt.litElementVersions??=[]).push("4.2.2")});var pi=C(()=>{});var w=C(()=>{dt();ie();hi();pi()});function Te(o){let e=new MouseEvent("click",{bubbles:!0});return o.dispatchEvent(e),e}function Ie(o){return o.currentTarget!==o.target||o.composedPath()[0]!==o.target||o.target.disabled?!1:!so(o)}function so(o){let e=Jt;return e&&(o.preventDefault(),o.stopImmediatePropagation()),no(),e}async function no(){Jt=!0,await null,Jt=!1}var Jt,ft=C(()=>{Jt=!1});function mi(o){return o.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}function T(o){for(let e of ui)o.createProperty(e,{attribute:mi(e),reflect:!0});o.addInitializer(e=>{let t={hostConnected(){e.setAttribute("role","presentation")}};e.addController(t)})}var ui,ka,H=C(()=>{ui=["ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],ka=ui.map(mi)});function W(o){class e extends o{get[I](){return this[Qt]||(this[Qt]=this.attachInternals()),this[Qt]}}return e}var I,Qt,Y=C(()=>{I=Symbol("internals"),Qt=Symbol("privateInternals")});function bt(o){o.addInitializer(e=>{let t=e;t.addEventListener("click",async r=>{let{type:i,[I]:a}=t,{form:s}=a;if(!s||i==="button"||t.disabled||t.href||(await new Promise(d=>{setTimeout(d)}),r.defaultPrevented))return;if(i==="reset"){s.reset();return}let n=d=>{Object.defineProperty(d,"submitter",{configurable:!0,enumerable:!0,get:()=>t})};s.addEventListener("submit",n,{capture:!0,once:!0}),t.name&&a.setFormValue(t.value);try{s.requestSubmit()}finally{t.name&&a.setFormValue(null),s.removeEventListener("submit",n,{capture:!0})}})})}var er=C(()=>{w();Y();});var tr,ne=C(()=>{w();tr=class extends b{connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return l`<span class="shadow"></span>`}static styles=[m`
      :host,
      .shadow,
      .shadow::before,
      .shadow::after {
        border-radius: inherit;
        inset: 0;
        position: absolute;
        transition-duration: inherit;
        transition-property: inherit;
        transition-timing-function: inherit;
      }
      :host {
        display: flex;
        pointer-events: none;
        transition-property:
          box-shadow, opacity, border-radius, border-start-start-radius, border-start-end-radius,
          border-end-start-radius, border-end-end-radius;
      }
      .shadow::before,
      .shadow::after {
        content: '';
        transition-property:
          box-shadow, opacity, border-radius, border-start-start-radius, border-start-end-radius,
          border-end-start-radius, border-end-end-radius;
        --_level: var(--md-elevation-level, 0);
        --_shadow-color: var(--md-elevation-shadow-color, var(--md-sys-color-shadow, #000));
      }
      .shadow::before {
        box-shadow: 0px
          calc(1px * (clamp(0, var(--_level), 1) + clamp(0, var(--_level) - 3, 1) + 2 * clamp(0, var(--_level) - 4, 1)))
          calc(1px * (2 * clamp(0, var(--_level), 1) + clamp(0, var(--_level) - 2, 1) + clamp(0, var(--_level) - 4, 1)))
          0px var(--_shadow-color);
        opacity: 0.3;
      }
      .shadow::after {
        box-shadow: 0px
          calc(1px * (clamp(0, var(--_level), 1) + clamp(0, var(--_level) - 1, 1) + 2 * clamp(0, var(--_level) - 2, 3)))
          calc(1px * (3 * clamp(0, var(--_level), 2) + 2 * clamp(0, var(--_level) - 2, 3)))
          calc(1px * (clamp(0, var(--_level), 4) + 2 * clamp(0, var(--_level) - 4, 1))) var(--_shadow-color);
        opacity: 0.15;
      }
    `]};customElements.define("md-elevation",tr)});var vi,fi,ze,rr=C(()=>{w();vi=Symbol("attachableController");fi=new MutationObserver(o=>{for(let e of o)e.target[vi]?.hostConnected()});ze=class{get htmlFor(){return this.host.getAttribute("for")}set htmlFor(e){e===null?this.host.removeAttribute("for"):this.host.setAttribute("for",e)}get control(){return this.host.hasAttribute("for")?!this.htmlFor||!this.host.isConnected?null:this.host.getRootNode().querySelector(`#${this.htmlFor}`):this.currentControl||this.host.parentElement}set control(e){e?this.attach(e):this.detach()}constructor(e,t){this.host=e,this.onControlChange=t,this.currentControl=null,e.addController(this),e[vi]=this,fi?.observe(e,{attributeFilter:["for"]})}attach(e){e!==this.currentControl&&(this.setCurrentControl(e),this.host.removeAttribute("for"))}detach(){this.setCurrentControl(null),this.host.setAttribute("for","")}hostConnected(){this.setCurrentControl(this.control)}hostDisconnected(){this.setCurrentControl(null)}setCurrentControl(e){this.onControlChange(this.currentControl,e),this.currentControl=e}}});var lo,ir,bi,G=C(()=>{w();rr();lo=["focusin","focusout","pointerdown"],ir=class extends b{static properties={visible:{type:Boolean,reflect:!0},inward:{type:Boolean,reflect:!0}};constructor(){super(),this.visible=!1,this.inward=!1,this.attachableController=new ze(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}handleEvent(e){if(!e[bi]){switch(e.type){default:return;case"focusin":this.visible=this.control?.matches(":focus-visible")??!1;break;case"focusout":case"pointerdown":this.visible=!1;break}e[bi]=!0}}onControlChange(e,t){if(!!1)for(let r of lo)e?.removeEventListener(r,this),t?.addEventListener(r,this)}update(e){e.has("visible")&&this.dispatchEvent(new Event("visibility-changed")),super.update(e)}static styles=[m`
      :host {
        animation-delay: 0s, calc(var(--md-focus-ring-duration, 600ms) * 0.25);
        animation-duration:
          calc(var(--md-focus-ring-duration, 600ms) * 0.25), calc(var(--md-focus-ring-duration, 600ms) * 0.75);
        animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
        box-sizing: border-box;
        color: var(--md-focus-ring-color, var(--md-sys-color-secondary, #625b71));
        display: none;
        pointer-events: none;
        position: absolute;
      }
      :host([visible]) {
        display: flex;
      }
      :host(:not([inward])) {
        animation-name: outward-grow, outward-shrink;
        border-end-end-radius: calc(
          var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) +
            var(--md-focus-ring-outward-offset, 2px)
        );
        border-end-start-radius: calc(
          var(--md-focus-ring-shape-end-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) +
            var(--md-focus-ring-outward-offset, 2px)
        );
        border-start-end-radius: calc(
          var(--md-focus-ring-shape-start-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) +
            var(--md-focus-ring-outward-offset, 2px)
        );
        border-start-start-radius: calc(
          var(--md-focus-ring-shape-start-start, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) +
            var(--md-focus-ring-outward-offset, 2px)
        );
        inset: calc(-1 * var(--md-focus-ring-outward-offset, 2px));
        outline: var(--md-focus-ring-width, 3px) solid currentColor;
      }
      :host([inward]) {
        animation-name: inward-grow, inward-shrink;
        border-end-end-radius: calc(
          var(--md-focus-ring-shape-end-end, var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))) - var(
              --md-focus-ring-inward-offset,
              0px
            )
        );
        border-end-start-radius: calc(
          var(
              --md-focus-ring-shape-end-start,
              var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))
            ) - var(--md-focus-ring-inward-offset, 0px)
        );
        border-start-end-radius: calc(
          var(
              --md-focus-ring-shape-start-end,
              var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))
            ) - var(--md-focus-ring-inward-offset, 0px)
        );
        border-start-start-radius: calc(
          var(
              --md-focus-ring-shape-start-start,
              var(--md-focus-ring-shape, var(--md-sys-shape-corner-full, 9999px))
            ) - var(--md-focus-ring-inward-offset, 0px)
        );
        border: var(--md-focus-ring-width, 3px) solid currentColor;
        inset: var(--md-focus-ring-inward-offset, 0px);
      }
      @keyframes outward-grow {
        from {
          outline-width: 0;
        }
        to {
          outline-width: var(--md-focus-ring-active-width, 8px);
        }
      }
      @keyframes outward-shrink {
        from {
          outline-width: var(--md-focus-ring-active-width, 8px);
        }
      }
      @keyframes inward-grow {
        from {
          border-width: 0;
        }
        to {
          border-width: var(--md-focus-ring-active-width, 8px);
        }
      }
      @keyframes inward-shrink {
        from {
          border-width: var(--md-focus-ring-active-width, 8px);
        }
      }
      @media (prefers-reduced-motion) {
        :host {
          animation: none;
        }
      }
    `]},bi=Symbol("handledByFocusRing");customElements.define("md-focus-ring",ir)});var j,Re,le,gt=C(()=>{j={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Re=o=>(...e)=>({_$litDirective$:o,values:e}),le=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}});var x,gi=C(()=>{ie();gt();x=Re(class extends le{constructor(o){if(super(o),o.type!==j.ATTRIBUTE||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(e=>o[e]).join(" ")+" "}update(o,[e]){if(this.st===void 0){this.st=new Set,o.strings!==void 0&&(this.nt=new Set(o.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}let t=o.element.classList;for(let r of this.st)r in e||(t.remove(r),this.st.delete(r));for(let r in e){let i=!!e[r];i===this.st.has(r)||this.nt?.has(r)||(i?(t.add(r),this.st.add(r)):(t.remove(r),this.st.delete(r)))}return M}})});var R=C(()=>{gi()});function yi(){let o=null;return{start(){return o?.abort(),o=new AbortController,o.signal},finish(){o=null}}}var D,Oe=C(()=>{D={STANDARD:"cubic-bezier(0.2, 0, 0, 1)",STANDARD_ACCELERATE:"cubic-bezier(.3,0,1,1)",STANDARD_DECELERATE:"cubic-bezier(0,0,0,1)",EMPHASIZED:"cubic-bezier(.3,0,0,1)",EMPHASIZED_ACCELERATE:"cubic-bezier(.3,0,.8,.15)",EMPHASIZED_DECELERATE:"cubic-bezier(.05,.7,.1,1)"}});var co,xi,ho,po,uo,mo,vo,fo,B,bo,go,yo,or,Q=C(()=>{w();R();rr();Oe();co=450,xi=225,ho=.2,po=10,uo=75,mo=.35,vo="::after",fo="forwards";(function(o){o[o.INACTIVE=0]="INACTIVE",o[o.TOUCH_DELAY=1]="TOUCH_DELAY",o[o.HOLDING=2]="HOLDING",o[o.WAITING_FOR_CLICK=3]="WAITING_FOR_CLICK"})(B||(B={}));bo=["click","contextmenu","pointercancel","pointerdown","pointerenter","pointerleave","pointerup"],go=150,yo=window.matchMedia("(forced-colors: active)"),or=class extends b{static properties={disabled:{type:Boolean,reflect:!0},hovered:{type:Boolean,reflect:!0},pressed:{type:Boolean,reflect:!0},rippleSize:{type:String,reflect:!0},rippleScale:{type:String,reflect:!0}};constructor(){super(),this.disabled=!1,this.hovered=!1,this.pressed=!1,this.rippleSize="",this.rippleScale="",this.initialSize=0,this.state=B.INACTIVE,this.checkBoundsAfterContextMenu=!1,this.attachableController=new ze(this,this.onControlChange.bind(this))}get htmlFor(){return this.attachableController.htmlFor}set htmlFor(e){this.attachableController.htmlFor=e}get control(){return this.attachableController.control}set control(e){this.attachableController.control=e}attach(e){this.attachableController.attach(e)}detach(){this.attachableController.detach()}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){let e={hovered:this.hovered,pressed:this.pressed};return l`<div @click=${this.handleEvent} class="surface ${x(e)}"></div>`}update(e){e.has("disabled")&&this.disabled&&(this.hovered=!1,this.pressed=!1),super.update(e)}handlePointerenter(e){this.shouldReactToEvent(e)&&(this.hovered=!0)}handlePointerleave(e){this.shouldReactToEvent(e)&&(this.hovered=!1,this.state!==B.INACTIVE&&this.endPressAnimation())}handlePointerup(e){if(this.shouldReactToEvent(e)){if(this.state===B.HOLDING){this.state=B.WAITING_FOR_CLICK;return}if(this.state===B.TOUCH_DELAY){this.state=B.WAITING_FOR_CLICK,this.startPressAnimation(this.rippleStartEvent);return}}}async handlePointerdown(e){if(this.shouldReactToEvent(e)){if(this.rippleStartEvent=e,!this.isTouch(e)){this.state=B.WAITING_FOR_CLICK,this.startPressAnimation(e);return}this.checkBoundsAfterContextMenu&&!this.inBounds(e)||(this.checkBoundsAfterContextMenu=!1,this.state=B.TOUCH_DELAY,await new Promise(t=>{setTimeout(t,go)}),this.state===B.TOUCH_DELAY&&(this.state=B.HOLDING,this.startPressAnimation(e)))}}handleClick(){if(!this.disabled){if(this.state===B.WAITING_FOR_CLICK){this.endPressAnimation();return}this.state===B.INACTIVE&&(this.startPressAnimation(),this.endPressAnimation())}}handlePointercancel(e){this.shouldReactToEvent(e)&&this.endPressAnimation()}handleContextmenu(){this.disabled||(this.checkBoundsAfterContextMenu=!0,this.endPressAnimation())}determineRippleSize(){let{height:e,width:t}=this.getBoundingClientRect(),r=Math.max(e,t),i=Math.max(mo*r,uo),a=Math.floor(r*ho),n=Math.sqrt(t**2+e**2)+po;this.initialSize=a,this.rippleScale=`${(n+i)/a}`,this.rippleSize=`${a}px`}getNormalizedPointerEventCoords(e){let{scrollX:t,scrollY:r}=window,{left:i,top:a}=this.getBoundingClientRect(),s=t+i,n=r+a,{pageX:d,pageY:p}=e;return{x:d-s,y:p-n}}getTranslationCoordinates(e){let{height:t,width:r}=this.getBoundingClientRect(),i={x:(r-this.initialSize)/2,y:(t-this.initialSize)/2},a;return e instanceof PointerEvent?a=this.getNormalizedPointerEventCoords(e):a={x:r/2,y:t/2},a={x:a.x-this.initialSize/2,y:a.y-this.initialSize/2},{startPoint:a,endPoint:i}}startPressAnimation(e){if(this.mdRoot||(this.mdRoot=this.renderRoot.querySelector(".surface")),!this.mdRoot)return;this.pressed=!0,this.growAnimation?.cancel(),this.determineRippleSize();let{startPoint:t,endPoint:r}=this.getTranslationCoordinates(e),i=`${t.x}px, ${t.y}px`,a=`${r.x}px, ${r.y}px`;this.growAnimation=this.mdRoot.animate({top:[0,0],left:[0,0],height:[this.rippleSize,this.rippleSize],width:[this.rippleSize,this.rippleSize],transform:[`translate(${i}) scale(1)`,`translate(${a}) scale(${this.rippleScale})`]},{pseudoElement:vo,duration:co,easing:D.STANDARD,fill:fo})}async endPressAnimation(){this.rippleStartEvent=void 0,this.state=B.INACTIVE;let e=this.growAnimation,t=1/0;if(typeof e?.currentTime=="number"?t=e.currentTime:e?.currentTime&&(t=e.currentTime.to("ms").value),t>=xi){this.pressed=!1;return}await new Promise(r=>{setTimeout(r,xi-t)}),this.growAnimation===e&&(this.pressed=!1)}shouldReactToEvent(e){if(this.disabled||!e.isPrimary||this.rippleStartEvent&&this.rippleStartEvent.pointerId!==e.pointerId)return!1;if(e.type==="pointerenter"||e.type==="pointerleave")return!this.isTouch(e);let t=e.buttons===1;return this.isTouch(e)||t}inBounds({x:e,y:t}){let{top:r,left:i,bottom:a,right:s}=this.getBoundingClientRect();return e>=i&&e<=s&&t>=r&&t<=a}isTouch({pointerType:e}){return e==="touch"}async handleEvent(e){if(!yo?.matches)switch(e.type){case"click":this.handleClick();break;case"contextmenu":this.handleContextmenu();break;case"pointercancel":this.handlePointercancel(e);break;case"pointerdown":await this.handlePointerdown(e);break;case"pointerenter":this.handlePointerenter(e);break;case"pointerleave":this.handlePointerleave(e);break;case"pointerup":this.handlePointerup(e);break;default:break}}onControlChange(e,t){if(!!1)for(let r of bo)e?.removeEventListener(r,this),t?.addEventListener(r,this)}static styles=[m`
      :host {
        display: flex;
        margin: auto;
        pointer-events: none;
      }
      :host([disabled]) {
        display: none;
      }
      @media (forced-colors: active) {
        :host {
          display: none;
        }
      }
      :host,
      .surface {
        border-radius: inherit;
        position: absolute;
        inset: 0;
        overflow: hidden;
      }
      .surface {
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        transform: translateZ(0);
        transition-duration: inherit;
        transition-timing-function: inherit;
        transition-property:
          border-radius, border-start-start-radius, border-start-end-radius, border-end-start-radius,
          border-end-end-radius;
      }
      .surface::before,
      .surface::after {
        content: '';
        opacity: 0;
        position: absolute;
      }
      .surface::before {
        background-color: var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));
        inset: 0;
        transition:
          opacity 15ms linear,
          background-color 15ms linear;
      }
      .surface::after {
        background: radial-gradient(
          closest-side,
          var(--md-ripple-pressed-color, var(--md-sys-color-on-surface, #1d1b20)) max(100% - 70px, 65%),
          transparent 100%
        );
        transform-origin: center center;
        transition: opacity 375ms linear;
      }
      .hovered::before {
        background-color: var(--md-ripple-hover-color, var(--md-sys-color-on-surface, #1d1b20));
        opacity: var(--md-ripple-hover-opacity, 0.08);
      }
      .pressed::after {
        opacity: var(--md-ripple-pressed-opacity, 0.12);
        transition-duration: 105ms;
      }
    `]};customElements.define("md-ripple",or)});var ar,xo,Le,is,yt=C(()=>{w();ft();H();er();Y();ne();G();Q();ar=150,xo=W(b),Le=class extends xo{static formAssociated=!0;static shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};renderElevationOrOutline(){if(this.color==="elevated")return l`<md-elevation></md-elevation>`;if(this.color==="outlined")return l`<div class="outlined"></div>`}static properties={size:{type:String,noAccessor:!0},shape:{type:String,reflect:!0},color:{type:String,reflect:!0},pressed:{type:Boolean,reflect:!0},disabled:{type:Boolean,noAccessor:!0},href:{type:String},target:{type:String},trailingIcon:{type:Boolean,attribute:"trailing-icon",reflect:!0},hasIcon:{type:Boolean,attribute:"has-icon",reflect:!0},type:{type:String},value:{type:String},selected:{type:Boolean,reflect:!0},toggle:{type:Boolean,reflect:!0},checkmark:{type:Boolean,reflect:!0}};get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get form(){return this[I].form}get labels(){return this[I].labels}#i=!1;#o=0;#e=0;#t=null;get disabled(){return this.hasAttribute("disabled")||this.#i}set disabled(e){let t=this.disabled;this.toggleAttribute("disabled",!!e),this.disabled&&this.#r(),this.requestUpdate("disabled",t)}formDisabledCallback(e){let t=this.disabled;this.#i=e,this.disabled&&this.#r(),this.requestUpdate("disabled",t)}get size(){return this.getAttribute("size")||"small"}set size(e){let t=e||"",r=this.getAttribute("size")??"";if(t===r)return;let i=r||"small";t?this.setAttribute("size",t):this.removeAttribute("size"),this.requestUpdate("size",i)}attributeChangedCallback(e,t,r){if(e==="disabled"){let i=t!==null;r!==null&&this.#r(),this.requestUpdate(e,i);return}if(e==="size"){t!==r&&this.requestUpdate("size",t||"small");return}super.attributeChangedCallback(e,t,r)}get buttonElement(){return this.shadowRoot.querySelector("#button")||this.shadowRoot.querySelector("#link")}constructor(){super(),this.shape="round",this.color="filled",this.pressed=!1,this.href="",this.target="",this.trailingIcon=!1,this.hasIcon=!1,this.type="submit",this.value="",this.selected=!1,this.toggle=!1,this.checkmark=!1,this.handlePress=this.handlePress.bind(this),this.handleRelease=this.handleRelease.bind(this),this.handleClick=this.handleClick.bind(this),this.handleActivationClick=e=>{!Ie(e)||!this.buttonElement||(this.focus(),Te(this.buttonElement))}}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerdown",this.handlePress),this.addEventListener("pointerup",this.handleRelease),this.addEventListener("pointercancel",this.#a),this.addEventListener("pointerleave",this.#a),this.addEventListener("click",this.handleClick),this.addEventListener("keydown",this.handleActivationClick)}disconnectedCallback(){super.disconnectedCallback(),this.#r(),this.removeEventListener("pointerdown",this.handlePress),this.removeEventListener("pointerup",this.handleRelease),this.removeEventListener("pointercancel",this.#a),this.removeEventListener("pointerleave",this.#a),this.removeEventListener("click",this.handleClick),this.removeEventListener("keydown",this.handleActivationClick)}focus(){this.buttonElement?.focus()}blur(){this.buttonElement?.blur()}get classes(){return{pressed:this.pressed,disabled:this.disabled}}render(){let e=this.disabled&&!this.href,t=this.href?this.renderLink():this.renderButton(),r=this.href?"link":"button";return l`
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${r}></md-focus-ring>
      <md-ripple for=${r} ?disabled="${e}"></md-ripple>
      ${this.renderElevationOrOutline()} ${t}
    `}#r(){this.#e&&(clearTimeout(this.#e),this.#e=0),this.#t=null,this.#o=0,this.pressed&&(this.pressed=!1)}#a=e=>{!this.pressed||this.#e||e&&this.#t!==null&&e.pointerId!==this.#t||this.#r()};handlePress(e){if(!(this.disabled&&!this.href)){if(e){if(e.isPrimary===!1||e.pointerType==="mouse"&&e.buttons!==void 0&&e.buttons!==1)return;this.#t=e.pointerId??null}this.#e&&(clearTimeout(this.#e),this.#e=0),this.#o=typeof performance<"u"?performance.now():Date.now(),this.pressed=!0}}handleRelease(e){if(e&&this.#t!==null&&e.pointerId!==void 0&&e.pointerId!==this.#t||(this.#t=null,!this.pressed))return;let t=typeof performance<"u"?performance.now():Date.now(),r=this.#o>0?t-this.#o:ar;if(r>=ar){this.pressed=!1;return}this.#e&&clearTimeout(this.#e),this.#e=setTimeout(()=>{this.#e=0,this.pressed=!1},ar-r)}handleClick(){this.disabled||!this.toggle||(this.selected=!this.selected,this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))}renderButton(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:r}=this;return l`<button
      id="button"
      class="button"
      ?disabled=${this.disabled}
      aria-label="${e||c}"
      aria-haspopup="${t||c}"
      aria-expanded="${r||c}"
      aria-pressed="${this.toggle?this.selected:c}">
      ${this.renderContent()}
    </button>`}renderLink(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:r}=this;return l`<a
      id="link"
      class="button"
      aria-label="${e||c}"
      aria-haspopup="${t||c}"
      aria-expanded="${r||c}"
      aria-pressed="${this.toggle?this.selected:c}"
      href=${this.href}
      target=${this.target||c}
      >${this.renderContent()}
    </a>`}renderContent(){let e=l`<slot name="icon" @slotchange="${this.handleSlotChange}"></slot>`,t=this.checkmark&&this.selected?l`<svg class="checkmark" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M6.75 12.127L3.623 9l-1.06 1.057L6.75 14.25l9-9-1.057-1.06z"></path>
          </svg>`:null;return l`
      <span class="touch"></span>
      ${this.trailingIcon?c:t||e}
      <span class="label"><slot></slot></span>
      ${this.trailingIcon?e:c}
    `}handleSlotChange(){let e=this.renderRoot?.querySelector('slot[name="icon"]');e&&(this.hasIcon=e.assignedElements({flatten:!0}).length>0)}static styles=[m`
      :host {
        --_size-height: 40px;
        --_container-height: var(--md-button-container-height, var(--_size-height));
        --_full-shape: calc(var(--_container-height) / 2);
        --_square-shape: 12px;
        --_pressed-shape: 8px;
        --_shape-transition-duration: var(--md-button-shape-transition-duration, 200ms);
        --_shape-transition-easing: var(--md-button-shape-transition-easing, cubic-bezier(0.2, 0, 0, 1));
        --_color-transition-duration: 150ms;

        --_container-shape-start-start: var(
          --md-button-container-shape-start-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-button-container-shape-start-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-button-container-shape-end-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-button-container-shape-end-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );

        --_base-shape-start-start: min(var(--_container-shape-start-start), var(--_full-shape));
        --_base-shape-start-end: min(var(--_container-shape-start-end), var(--_full-shape));
        --_base-shape-end-end: min(var(--_container-shape-end-end), var(--_full-shape));
        --_base-shape-end-start: min(var(--_container-shape-end-start), var(--_full-shape));

        --_resolved-shape-start-start: var(--_base-shape-start-start);
        --_resolved-shape-start-end: var(--_base-shape-start-end);
        --_resolved-shape-end-end: var(--_base-shape-end-end);
        --_resolved-shape-end-start: var(--_base-shape-end-start);
      }

      @media (prefers-reduced-motion: reduce) {
        :host {
          --_shape-transition-duration: 0s;
        }
      }
    `,m`
      :host([color='filled']) {
        --_container-color: var(--md-button-container-color, var(--md-sys-color-primary, #6750a4));
        --_container-elevation: var(--md-button-container-elevation, 0);
        --_container-shadow-color: var(--md-button-container-shadow-color, var(--md-sys-color-shadow, #000));
        --_disabled-container-color: var(--md-button-disabled-container-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-container-elevation: var(--md-button-disabled-container-elevation, 0);
        --_disabled-container-opacity: var(--md-button-disabled-container-opacity, 0.12);
        --_disabled-label-text-color: var(
          --md-button-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-button-disabled-label-text-opacity, 0.38);
        --_focus-container-elevation: var(--md-button-focus-container-elevation, 0);
        --_focus-label-text-color: var(--md-button-focus-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_hover-container-elevation: var(--md-button-hover-container-elevation, 1);
        --_hover-label-text-color: var(--md-button-hover-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_hover-state-layer-color: var(--md-button-hover-state-layer-color, var(--md-sys-color-on-primary, #fff));
        --_hover-state-layer-opacity: var(--md-button-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-button-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_label-text-font: var(
          --md-button-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-button-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
        --_label-text-weight: var(
          --md-button-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-container-elevation: var(--md-button-pressed-container-elevation, 0);
        --_pressed-label-text-color: var(--md-button-pressed-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_pressed-state-layer-color: var(--md-button-pressed-state-layer-color, var(--md-sys-color-on-primary, #fff));
        --_pressed-state-layer-opacity: var(--md-button-pressed-state-layer-opacity, 0.12);
        --_disabled-icon-color: var(--md-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-icon-opacity: var(--md-button-disabled-icon-opacity, 0.38);
        --_focus-icon-color: var(--md-button-focus-icon-color, var(--md-sys-color-on-primary, #fff));
        --_hover-icon-color: var(--md-button-hover-icon-color, var(--md-sys-color-on-primary, #fff));
        --_icon-color: var(--md-button-icon-color, var(--md-sys-color-on-primary, #fff));
        --_icon-size: var(--md-button-icon-size, 20px);
        --_pressed-icon-color: var(--md-button-pressed-icon-color, var(--md-sys-color-on-primary, #fff));
        --_container-shape-start-start: var(
          --md-button-container-shape-start-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-button-container-shape-start-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-button-container-shape-end-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-button-container-shape-end-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_leading-space: var(--md-button-leading-space, 16px);
        --_trailing-space: var(--md-button-trailing-space, 16px);
        --_with-leading-icon-leading-space: var(--md-button-with-leading-icon-leading-space, 16px);
        --_with-leading-icon-trailing-space: var(--md-button-with-leading-icon-trailing-space, 24px);
        --_with-trailing-icon-leading-space: var(--md-button-with-trailing-icon-leading-space, 24px);
        --_with-trailing-icon-trailing-space: var(--md-button-with-trailing-icon-trailing-space, 16px);
      }
      :host([color='filled'][toggle]:not([selected])) {
        --_container-color: var(
          --md-button-unselected-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_label-text-color: var(--md-button-unselected-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_icon-color: var(--md-button-unselected-icon-color, var(--md-sys-color-primary, #6750a4));
        --_hover-state-layer-color: var(
          --md-button-unselected-hover-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_pressed-state-layer-color: var(
          --md-button-unselected-pressed-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
      }
      :host([color='filled'][selected]) {
        --_container-color: var(--md-button-selected-container-color, var(--md-sys-color-primary, #6750a4));
        --_label-text-color: var(--md-button-selected-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_icon-color: var(--md-button-selected-icon-color, var(--md-sys-color-on-primary, #fff));
        --_hover-state-layer-color: var(
          --md-button-selected-hover-state-layer-color,
          var(--md-sys-color-on-primary, #fff)
        );
        --_pressed-state-layer-color: var(
          --md-button-selected-pressed-state-layer-color,
          var(--md-sys-color-on-primary, #fff)
        );
      }
    `,m`
      :host([color='tonal']) {
        --_container-color: var(
          --md-filled-tonal-button-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_container-elevation: var(--md-filled-tonal-button-container-elevation, 0);
        --_container-shadow-color: var(
          --md-filled-tonal-button-container-shadow-color,
          var(--md-sys-color-shadow, #000)
        );
        --_disabled-container-color: var(
          --md-filled-tonal-button-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-container-elevation: var(--md-filled-tonal-button-disabled-container-elevation, 0);
        --_disabled-container-opacity: var(--md-filled-tonal-button-disabled-container-opacity, 0.12);
        --_disabled-label-text-color: var(
          --md-filled-tonal-button-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-filled-tonal-button-disabled-label-text-opacity, 0.38);
        --_focus-container-elevation: var(--md-filled-tonal-button-focus-container-elevation, 0);
        --_focus-label-text-color: var(
          --md-filled-tonal-button-focus-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_hover-container-elevation: var(--md-filled-tonal-button-hover-container-elevation, 1);
        --_hover-label-text-color: var(
          --md-filled-tonal-button-hover-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_hover-state-layer-color: var(
          --md-filled-tonal-button-hover-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_hover-state-layer-opacity: var(--md-filled-tonal-button-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(
          --md-filled-tonal-button-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_label-text-font: var(
          --md-filled-tonal-button-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-filled-tonal-button-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(
          --md-filled-tonal-button-label-text-size,
          var(--md-sys-typescale-label-large-size, 0.875rem)
        );
        --_label-text-weight: var(
          --md-filled-tonal-button-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-container-elevation: var(--md-filled-tonal-button-pressed-container-elevation, 0);
        --_pressed-label-text-color: var(
          --md-filled-tonal-button-pressed-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_pressed-state-layer-color: var(
          --md-filled-tonal-button-pressed-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_pressed-state-layer-opacity: var(--md-filled-tonal-button-pressed-state-layer-opacity, 0.12);
        --_disabled-icon-color: var(
          --md-filled-tonal-button-disabled-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-icon-opacity: var(--md-filled-tonal-button-disabled-icon-opacity, 0.38);
        --_focus-icon-color: var(
          --md-filled-tonal-button-focus-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_hover-icon-color: var(
          --md-filled-tonal-button-hover-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_icon-color: var(--md-filled-tonal-button-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));
        --_icon-size: var(--md-filled-tonal-button-icon-size, 20px);
        --_pressed-icon-color: var(
          --md-filled-tonal-button-pressed-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_container-shape-start-start: var(
          --md-filled-tonal-button-container-shape-start-start,
          var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-filled-tonal-button-container-shape-start-end,
          var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-filled-tonal-button-container-shape-end-end,
          var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-filled-tonal-button-container-shape-end-start,
          var(--md-filled-tonal-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_leading-space: var(--md-filled-tonal-button-leading-space, 24px);
        --_trailing-space: var(--md-filled-tonal-button-trailing-space, 24px);
        --_with-leading-icon-leading-space: var(--md-filled-tonal-button-with-leading-icon-leading-space, 16px);
        --_with-leading-icon-trailing-space: var(--md-filled-tonal-button-with-leading-icon-trailing-space, 24px);
        --_with-trailing-icon-leading-space: var(--md-filled-tonal-button-with-trailing-icon-leading-space, 24px);
        --_with-trailing-icon-trailing-space: var(--md-filled-tonal-button-with-trailing-icon-trailing-space, 16px);
      }
      :host([color='tonal'][toggle]:not([selected])) {
        --_container-color: var(
          --md-filled-tonal-button-unselected-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_label-text-color: var(
          --md-filled-tonal-button-unselected-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_icon-color: var(
          --md-filled-tonal-button-unselected-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-color: var(
          --md-filled-tonal-button-unselected-hover-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-color: var(
          --md-filled-tonal-button-unselected-pressed-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
      }
      :host([color='tonal'][selected]) {
        --_container-color: var(
          --md-filled-tonal-button-selected-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_label-text-color: var(
          --md-filled-tonal-button-selected-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_icon-color: var(
          --md-filled-tonal-button-selected-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
      }
    `,m`
      :host([color='elevated']) {
        --_container-color: var(
          --md-elevated-button-container-color,
          var(--md-sys-color-surface-container-low, #f7f2fa)
        );
        --_container-elevation: var(--md-elevated-button-container-elevation, 1);
        --_container-shadow-color: var(--md-elevated-button-container-shadow-color, var(--md-sys-color-shadow, #000));
        --_disabled-container-color: var(
          --md-elevated-button-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-container-elevation: var(--md-elevated-button-disabled-container-elevation, 0);
        --_disabled-container-opacity: var(--md-elevated-button-disabled-container-opacity, 0.12);
        --_disabled-label-text-color: var(
          --md-elevated-button-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-elevated-button-disabled-label-text-opacity, 0.38);
        --_focus-container-elevation: var(--md-elevated-button-focus-container-elevation, 1);
        --_focus-label-text-color: var(
          --md-elevated-button-focus-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-container-elevation: var(--md-elevated-button-hover-container-elevation, 2);
        --_hover-label-text-color: var(
          --md-elevated-button-hover-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-state-layer-color: var(
          --md-elevated-button-hover-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-state-layer-opacity: var(--md-elevated-button-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-elevated-button-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_label-text-font: var(
          --md-elevated-button-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-elevated-button-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(
          --md-elevated-button-label-text-size,
          var(--md-sys-typescale-label-large-size, 0.875rem)
        );
        --_label-text-weight: var(
          --md-elevated-button-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-container-elevation: var(--md-elevated-button-pressed-container-elevation, 1);
        --_pressed-label-text-color: var(
          --md-elevated-button-pressed-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_pressed-state-layer-color: var(
          --md-elevated-button-pressed-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_pressed-state-layer-opacity: var(--md-elevated-button-pressed-state-layer-opacity, 0.12);
        --_disabled-icon-color: var(--md-elevated-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-icon-opacity: var(--md-elevated-button-disabled-icon-opacity, 0.38);
        --_focus-icon-color: var(--md-elevated-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));
        --_hover-icon-color: var(--md-elevated-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));
        --_icon-color: var(--md-elevated-button-icon-color, var(--md-sys-color-primary, #6750a4));
        --_icon-size: var(--md-elevated-button-icon-size, 20px);
        --_pressed-icon-color: var(--md-elevated-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));
        --_container-shape-start-start: var(
          --md-elevated-button-container-shape-start-start,
          var(--md-elevated-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-elevated-button-container-shape-start-end,
          var(--md-elevated-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-elevated-button-container-shape-end-end,
          var(--md-elevated-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-elevated-button-container-shape-end-start,
          var(--md-elevated-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_leading-space: var(--md-elevated-button-leading-space, 24px);
        --_trailing-space: var(--md-elevated-button-trailing-space, 24px);
        --_with-leading-icon-leading-space: var(--md-elevated-button-with-leading-icon-leading-space, 16px);
        --_with-leading-icon-trailing-space: var(--md-elevated-button-with-leading-icon-trailing-space, 24px);
        --_with-trailing-icon-leading-space: var(--md-elevated-button-with-trailing-icon-leading-space, 24px);
        --_with-trailing-icon-trailing-space: var(--md-elevated-button-with-trailing-icon-trailing-space, 16px);
      }
      :host([color='elevated'][toggle]:not([selected])) {
        --_container-color: var(
          --md-elevated-button-unselected-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_label-text-color: var(
          --md-elevated-button-unselected-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_icon-color: var(--md-elevated-button-unselected-icon-color, var(--md-sys-color-primary, #6750a4));
      }

      :host([color='elevated'][selected]) {
        --_container-color: var(--md-elevated-button-selected-container-color, var(--md-sys-color-primary, #6750a4));
        --_label-text-color: var(--md-elevated-button-selected-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_icon-color: var(--md-elevated-button-selected-icon-color, var(--md-sys-color-on-primary, #fff));
        --_hover-state-layer-color: var(
          --md-elevated-button-selected-hover-state-layer-color,
          var(--md-sys-color-on-primary, #fff)
        );
        --_pressed-state-layer-color: var(
          --md-elevated-button-selected-pressed-state-layer-color,
          var(--md-sys-color-on-primary, #fff)
        );
      }

      md-elevation {
        transition-duration: var(--_shape-transition-duration);
        transition-timing-function: var(--_shape-transition-easing);
        inset: 0;
        pointer-events: none;
        position: absolute;
        --md-elevation-level: var(--_container-elevation);
        --md-elevation-shadow-color: var(--_container-shadow-color);
      }

      :host([disabled]) md-elevation {
        transition: none;
        --md-elevation-level: var(--_disabled-container-elevation);
      }

      :host(:focus-within:not([disabled])) md-elevation {
        --md-elevation-level: var(--_focus-container-elevation);
      }

      :host(:hover:not([disabled])) md-elevation {
        --md-elevation-level: var(--_hover-container-elevation);
      }

      :host(:active:not([disabled])) md-elevation {
        --md-elevation-level: var(--_pressed-container-elevation);
      }
    `,m`
      :host([color='text']) {
        --_disabled-label-text-color: var(
          --md-button-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-button-disabled-label-text-opacity, 0.38);
        --_focus-label-text-color: var(--md-button-focus-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_hover-label-text-color: var(--md-button-hover-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_hover-state-layer-color: var(--md-button-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));
        --_hover-state-layer-opacity: var(--md-button-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-button-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_label-text-font: var(
          --md-button-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-button-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-button-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
        --_label-text-weight: var(
          --md-button-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-label-text-color: var(--md-button-pressed-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-state-layer-color: var(--md-button-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-state-layer-opacity: var(--md-button-pressed-state-layer-opacity, 0.12);
        --_disabled-icon-color: var(--md-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-icon-opacity: var(--md-button-disabled-icon-opacity, 0.38);
        --_focus-icon-color: var(--md-button-focus-icon-color, var(--md-sys-color-primary, #6750a4));
        --_hover-icon-color: var(--md-button-hover-icon-color, var(--md-sys-color-primary, #6750a4));
        --_icon-color: var(--md-button-icon-color, var(--md-sys-color-primary, #6750a4));
        --_icon-size: var(--md-button-icon-size, 20px);
        --_pressed-icon-color: var(--md-button-pressed-icon-color, var(--md-sys-color-primary, #6750a4));
        --_container-shape-start-start: var(
          --md-button-container-shape-start-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-button-container-shape-start-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-button-container-shape-end-end,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-button-container-shape-end-start,
          var(--md-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_leading-space: var(--md-button-leading-space, 12px);
        --_trailing-space: var(--md-button-trailing-space, 12px);
        --_with-leading-icon-leading-space: var(--md-button-with-leading-icon-leading-space, 12px);
        --_with-leading-icon-trailing-space: var(--md-button-with-leading-icon-trailing-space, 16px);
        --_with-trailing-icon-leading-space: var(--md-button-with-trailing-icon-leading-space, 16px);
        --_with-trailing-icon-trailing-space: var(--md-button-with-trailing-icon-trailing-space, 12px);
        --_container-color: transparent;
        --_disabled-container-color: transparent;
        --_disabled-container-opacity: 0;
      }
      /* This is for things like the snackbar, will use opposite colors */
      :host([color='text'].inverse) {
        --_label-text-color: var(--md-button-label-text-color, var(--md-sys-color-inverse-primary, #d0bcff));
        --_hover-label-text-color: var(
          --md-button-hover-label-text-color,
          var(--md-sys-color-inverse-primary, #d0bcff)
        );
        --_focus-label-text-color: var(
          --md-button-focus-label-text-color,
          var(--md-sys-color-inverse-primary, #d0bcff)
        );
        --_pressed-label-text-color: var(
          --md-button-pressed-label-text-color,
          var(--md-sys-color-inverse-primary, #d0bcff)
        );
      }
      :host([color='text'][selected]) {
        --_container-color: var(
          --md-text-button-selected-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_label-text-color: var(
          --md-text-button-selected-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_icon-color: var(--md-text-button-selected-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));
      }
    `,m`
      :host([color='outlined']) {
        --_disabled-label-text-color: var(
          --md-outlined-button-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-outlined-button-disabled-label-text-opacity, 0.38);
        --_disabled-outline-color: var(
          --md-outlined-button-disabled-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-outline-opacity: var(--md-outlined-button-disabled-outline-opacity, 0.12);
        --_focus-label-text-color: var(
          --md-outlined-button-focus-label-text-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_hover-label-text-color: var(
          --md-outlined-button-hover-label-text-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_hover-state-layer-color: var(
          --md-outlined-button-hover-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-state-layer-opacity: var(--md-outlined-button-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(
          --md-outlined-button-label-text-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_label-text-font: var(
          --md-outlined-button-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-outlined-button-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(
          --md-outlined-button-label-text-size,
          var(--md-sys-typescale-label-large-size, 0.875rem)
        );
        --_label-text-weight: var(
          --md-outlined-button-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_outline-color: var(--md-outlined-button-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-outlined-button-outline-width, 1px);
        --_pressed-label-text-color: var(
          --md-outlined-button-pressed-label-text-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_pressed-outline-color: var(--md-outlined-button-pressed-outline-color, var(--md-sys-color-outline, #79747e));
        --_pressed-state-layer-color: var(
          --md-outlined-button-pressed-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_pressed-state-layer-opacity: var(--md-outlined-button-pressed-state-layer-opacity, 0.12);
        --_disabled-icon-color: var(--md-outlined-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-icon-opacity: var(--md-outlined-button-disabled-icon-opacity, 0.38);
        --_focus-icon-color: var(
          --md-outlined-button-focus-icon-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_hover-icon-color: var(
          --md-outlined-button-hover-icon-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_icon-color: var(--md-outlined-button-icon-color, var(--md-sys-color-on-surface-variant, #6750a4));
        --_icon-size: var(--md-outlined-button-icon-size, 20px);
        --_pressed-icon-color: var(
          --md-outlined-button-pressed-icon-color,
          var(--md-sys-color-on-surface-variant, #6750a4)
        );
        --_container-shape-start-start: var(
          --md-outlined-button-container-shape-start-start,
          var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-start-end: var(
          --md-outlined-button-container-shape-start-end,
          var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-end: var(
          --md-outlined-button-container-shape-end-end,
          var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_container-shape-end-start: var(
          --md-outlined-button-container-shape-end-start,
          var(--md-outlined-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
        );
        --_leading-space: var(--md-outlined-button-leading-space, 24px);
        --_trailing-space: var(--md-outlined-button-trailing-space, 24px);
        --_with-leading-icon-leading-space: var(--md-outlined-button-with-leading-icon-leading-space, 16px);
        --_with-leading-icon-trailing-space: var(--md-outlined-button-with-leading-icon-trailing-space, 24px);
        --_with-trailing-icon-leading-space: var(--md-outlined-button-with-trailing-icon-leading-space, 24px);
        --_with-trailing-icon-trailing-space: var(--md-outlined-button-with-trailing-icon-trailing-space, 16px);
        --_container-color: transparent;
        --_disabled-container-color: transparent;
        --_disabled-container-opacity: 0;
      }

      :host([color='outlined'][selected]) {
        --_container-color: var(
          --md-outlined-button-selected-container-color,
          var(--md-sys-color-inverse-surface, #313033)
        );
        --_label-text-color: var(
          --md-outlined-button-selected-label-text-color,
          var(--md-sys-color-inverse-on-surface, #f4eff4)
        );
        --_icon-color: var(--md-outlined-button-selected-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4));
        --_outline-color: var(--md-outlined-button-selected-outline-color, transparent);
      }

      .outlined {
        inset: 0;
        border-style: solid;
        position: absolute;
        box-sizing: border-box;
        border-color: var(--_outline-color);
        pointer-events: none;
        transition:
          border-color var(--_color-transition-duration) linear,
          opacity var(--_color-transition-duration) linear,
          border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
      }

      :host(:active:not([disabled])) .outlined {
        border-color: var(--_pressed-outline-color);
      }

      :host([disabled]) .outlined {
        border-color: var(--_disabled-outline-color);
        opacity: var(--_disabled-outline-opacity);
      }

      @media (forced-colors: active) {
        :host([disabled]) .background {
          border-color: GrayText;
        }

        :host([disabled]) .outlined {
          opacity: 1;
        }
      }

      .outlined,
      md-ripple {
        border-width: var(--_outline-width, 0px);
      }

      md-ripple {
        inline-size: calc(100% - 2 * var(--_outline-width, 0px));
        block-size: calc(100% - 2 * var(--_outline-width, 0px));
        border-style: solid;
        border-color: rgba(0, 0, 0, 0);
      }
    `,m`
      :host,
      .background,
      .outlined,
      .button,
      md-ripple,
      md-elevation {
        border-start-start-radius: var(--_resolved-shape-start-start);
        border-start-end-radius: var(--_resolved-shape-start-end);
        border-end-start-radius: var(--_resolved-shape-end-start);
        border-end-end-radius: var(--_resolved-shape-end-end);
      }

      :host {
        height: var(--_container-height);
        padding-left: 16px;
        padding-right: 16px;
        font-weight: 500;
        font-size: 14px;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        gap: 8px;
        align-items: center;
        outline: none;
        place-content: center;
        place-items: center;
        position: relative;
        font-family: var(--_label-text-font);
        line-height: var(--_label-text-line-height);
        text-overflow: ellipsis;
        text-wrap: nowrap;
        user-select: none;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        vertical-align: top;
        --md-ripple-hover-color: var(--_hover-state-layer-color);
        --md-ripple-pressed-color: var(--_pressed-state-layer-color);
        --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
        --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
        transition:
          border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
      }

      md-ripple {
        transition:
          border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
      }

      md-focus-ring {
        --md-focus-ring-shape-start-start: var(--_resolved-shape-start-start);
        --md-focus-ring-shape-start-end: var(--_resolved-shape-start-end);
        --md-focus-ring-shape-end-end: var(--_resolved-shape-end-end);
        --md-focus-ring-shape-end-start: var(--_resolved-shape-end-start);
      }

      :host([disabled]) {
        cursor: default;
        pointer-events: none;
        --_shape-transition-duration: 0s;
      }

      .button {
        cursor: inherit;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border: none;
        outline: none;
        -webkit-appearance: none;
        vertical-align: middle;
        background: rgba(0, 0, 0, 0);
        text-decoration: none;
        min-width: calc(64px - var(--_leading-space, 16px) - var(--_trailing-space, 16px));
        width: 100%;
        z-index: 0;
        height: 100%;
        font: inherit;
        color: var(--_label-text-color);
        padding: 0;
        gap: inherit;
        text-transform: inherit;
        transition: color var(--_color-transition-duration) linear;
      }

      .button::-moz-focus-inner {
        padding: 0;
        border: 0;
      }

      :host(:hover:not([disabled])) .button {
        color: var(--_hover-label-text-color);
      }

      :host(:focus-within:not([disabled])) .button {
        color: var(--_focus-label-text-color);
      }

      :host(:active:not([disabled])) .button {
        color: var(--_pressed-label-text-color);
      }

      .background {
        background-color: var(--_container-color);
        inset: 0;
        position: absolute;
        pointer-events: none;
        transition:
          background-color var(--_color-transition-duration) linear,
          opacity var(--_color-transition-duration) linear,
          border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
          border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
      }

      .label {
        overflow: hidden;
      }

      :is(.button, .label, .label slot),
      .label ::slotted(*) {
        text-overflow: inherit;
      }

      :host([disabled]) .label {
        color: var(--_disabled-label-text-color);
        opacity: var(--_disabled-label-text-opacity);
      }

      :host([disabled]) .background {
        background-color: var(--_disabled-container-color);
        opacity: var(--_disabled-container-opacity);
      }

      @media (forced-colors: active) {
        .background {
          border: 1px solid CanvasText;
        }

        :host([disabled]) {
          --_disabled-icon-color: GrayText;
          --_disabled-icon-opacity: 1;
          --_disabled-container-opacity: 1;
          --_disabled-label-text-color: GrayText;
          --_disabled-label-text-opacity: 1;
        }
      }

      :host([has-icon]:not([trailing-icon])) {
        padding-inline-start: var(--_with-leading-icon-leading-space);
        padding-inline-end: var(--_with-leading-icon-trailing-space);
      }

      :host([has-icon][trailing-icon]) {
        padding-inline-start: var(--_with-trailing-icon-leading-space);
        padding-inline-end: var(--_with-trailing-icon-trailing-space);
      }

      ::slotted([slot='icon']) {
        display: inline-flex;
        position: relative;
        writing-mode: horizontal-tb;
        fill: currentColor;
        flex-shrink: 0;
        color: var(--_icon-color);
        font-size: var(--_icon-size);
        inline-size: var(--_icon-size);
        block-size: var(--_icon-size);
        transition: color var(--_color-transition-duration) linear;
      }

      :host(:hover:not([disabled])) ::slotted([slot='icon']) {
        color: var(--_hover-icon-color);
      }

      :host(:focus-within:not([disabled])) ::slotted([slot='icon']) {
        color: var(--_focus-icon-color);
      }

      :host(:active:not([disabled])) ::slotted([slot='icon']) {
        color: var(--_pressed-icon-color);
      }

      :host([disabled]) ::slotted([slot='icon']) {
        color: var(--_disabled-icon-color);
        opacity: var(--_disabled-icon-opacity);
      }

      .checkmark {
        writing-mode: horizontal-tb;
        fill: currentColor;
        flex-shrink: 0;
        color: var(--_icon-color);
        font-size: var(--_icon-size, 18px);
        inline-size: var(--_icon-size, 18px);
        block-size: var(--_icon-size, 18px);
        transition: color var(--_color-transition-duration) linear;
      }

      :host(:hover:not([disabled])) .checkmark {
        color: var(--_hover-icon-color);
      }

      :host(:focus-within:not([disabled])) .checkmark {
        color: var(--_focus-icon-color);
      }

      :host(:active:not([disabled])) .checkmark {
        color: var(--_pressed-icon-color);
      }

      :host([disabled]) .checkmark {
        color: var(--_disabled-icon-color);
        opacity: var(--_disabled-icon-opacity);
      }

      .touch {
        position: absolute;
        top: 50%;
        height: 48px;
        left: 0;
        right: 0;
        transform: translateY(-50%);
      }

      :host([touch-target='wrapper']) {
        margin: max(0px, (48px - var(--_container-height)) / 2) 0;
      }

      :host([touch-target='none']) .touch {
        display: none;
      }
    `,m`
      :host([size='extra-small']) {
        --_size-height: 32px;
        --_square-shape: 12px;
        --_pressed-shape: 8px;
        padding-left: 12px;
        padding-right: 12px;
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        border-width: 1px;
      }
      :host(:not([size])),
      :host([size='small']) {
        --_size-height: 40px;
        --_square-shape: 12px;
        --_pressed-shape: 8px;
        padding-left: 16px;
        padding-right: 16px;
        font-weight: 500;
        font-size: 14px;
        line-height: 20px;
        border-width: 1px;
      }
      :host([size='medium']) {
        --_size-height: 56px;
        --_square-shape: 16px;
        --_pressed-shape: 12px;
        padding-left: 24px;
        padding-right: 24px;
        font-weight: 500;
        font-size: 16px;
        line-height: 24px;
        border-width: 1px;
        --_icon-size: 24px;
      }
      :host([size='large']) {
        --_size-height: 96px;
        --_square-shape: 28px;
        --_pressed-shape: 16px;
        padding-left: 48px;
        padding-right: 48px;
        font-weight: 400;
        font-size: 24px;
        line-height: 32px;
        border-width: 2px;
        --_icon-size: 32px;
      }
      :host([size='extra-large']) {
        --_size-height: 136px;
        --_square-shape: 28px;
        --_pressed-shape: 16px;
        padding-left: 64px;
        padding-right: 64px;
        font-weight: 400;
        font-size: 32px;
        line-height: 40px;
        border-width: 3px;
        --_icon-size: 40px;
      }
    `,m`
      /* Standalone square rest state, or standalone round toggle when selected */
      :host(:not([group-position]):not([pressed])[shape='square']:not([selected])),
      :host(:not([group-position]):not([pressed]):not([shape='square'])[selected]) {
        --_resolved-shape-start-start: min(var(--_square-shape), var(--_base-shape-start-start));
        --_resolved-shape-start-end: min(var(--_square-shape), var(--_base-shape-start-end));
        --_resolved-shape-end-end: min(var(--_square-shape), var(--_base-shape-end-end));
        --_resolved-shape-end-start: min(var(--_square-shape), var(--_base-shape-end-start));
      }

      /* Standalone square toggle when selected morphs to full pill */
      :host(:not([group-position]):not([pressed])[shape='square'][selected]) {
        --_resolved-shape-start-start: var(--_base-shape-start-start);
        --_resolved-shape-start-end: var(--_base-shape-start-end);
        --_resolved-shape-end-end: var(--_base-shape-end-end);
        --_resolved-shape-end-start: var(--_base-shape-end-start);
      }

      /* Standalone pressed state sharpens corners for tactile feedback */
      :host(:not([group-position])[pressed]) {
        --_resolved-shape-start-start: min(var(--_pressed-shape), var(--_base-shape-start-start));
        --_resolved-shape-start-end: min(var(--_pressed-shape), var(--_base-shape-start-end));
        --_resolved-shape-end-end: min(var(--_pressed-shape), var(--_base-shape-end-end));
        --_resolved-shape-end-start: min(var(--_pressed-shape), var(--_base-shape-end-start));
      }

      /* Connected button group positions resolve directly from group-assigned container-shape tokens */
      :host([group-position]) {
        --_resolved-shape-start-start: var(--_base-shape-start-start);
        --_resolved-shape-start-end: var(--_base-shape-start-end);
        --_resolved-shape-end-end: var(--_base-shape-end-end);
        --_resolved-shape-end-start: var(--_base-shape-end-start);
      }
    `]},is=Le.styles;T(Le),bt(Le);customElements.define("md-button",Le)});function sr(o,e=!0){return e&&getComputedStyle(o).getPropertyValue("direction").trim()==="rtl"}var _i=C(()=>{});var ki={};Hr(ki,{IconButton:()=>de,iconButtonStyles:()=>wi});var wi,_o,nr,wo,de,Ke=C(()=>{G();Q();w();R();H();er();_i();Y();wi=[m`
    :host {
      display: inline-flex;
      outline: none;
      -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
      vertical-align: top;
      position: relative;
      z-index: 0;
      justify-content: center;
      align-items: center;

      /* Default size (small) */
      --_size: 40px;
      --_container-height: var(--md-icon-button-container-height, var(--_size));
      --_container-width: var(--md-icon-button-container-width, var(--_size));
      height: var(--_container-height);
      width: var(--_container-width);
      --_icon-size: 24px;
      --_resolved-icon-size: var(--md-icon-button-icon-size, var(--_icon-size));
      --md-badge-anchor-size: var(--_resolved-icon-size);

      --_full-shape: calc(min(var(--_container-height), var(--_container-width)) / 2);
      --_square-shape: 12px;
      --_pressed-shape: 8px;
      --_shape-transition-duration: var(--md-icon-button-shape-transition-duration, 200ms);
      --_shape-transition-easing: var(--md-icon-button-shape-transition-easing, cubic-bezier(0.2, 0, 0, 1));
      --_color-transition-duration: 150ms;

      --_container-shape-start-start: var(
        --md-icon-button-container-shape-start-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-start-end: var(
        --md-icon-button-container-shape-start-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-end: var(
        --md-icon-button-container-shape-end-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-start: var(
        --md-icon-button-container-shape-end-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );

      --_base-shape-start-start: min(var(--_container-shape-start-start), var(--_full-shape));
      --_base-shape-start-end: min(var(--_container-shape-start-end), var(--_full-shape));
      --_base-shape-end-end: min(var(--_container-shape-end-end), var(--_full-shape));
      --_base-shape-end-start: min(var(--_container-shape-end-start), var(--_full-shape));

      --_resolved-shape-start-start: var(--_base-shape-start-start);
      --_resolved-shape-start-end: var(--_base-shape-start-end);
      --_resolved-shape-end-end: var(--_base-shape-end-end);
      --_resolved-shape-end-start: var(--_base-shape-end-start);

      transition:
        color var(--_color-transition-duration) linear,
        border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
    }

    @media (prefers-reduced-motion: reduce) {
      :host {
        --_shape-transition-duration: 0s;
      }
    }

    :host,
    .background,
    .outlined,
    .icon-button,
    md-ripple {
      border-start-start-radius: var(--_resolved-shape-start-start);
      border-start-end-radius: var(--_resolved-shape-start-end);
      border-end-start-radius: var(--_resolved-shape-end-start);
      border-end-end-radius: var(--_resolved-shape-end-end);
    }

    :host([disabled]) {
      pointer-events: none;
      cursor: default;
      --_shape-transition-duration: 0s;
    }

    .icon-button {
      place-items: center;
      background: none;
      border: none;
      box-sizing: border-box;
      cursor: pointer;
      display: flex;
      place-content: center;
      outline: none;
      padding: 0;
      position: relative;
      text-decoration: none;
      user-select: none;
      z-index: 0;
      width: 100%;
      height: 100%;
      color: inherit;
    }

    .icon ::slotted(*) {
      --md-icon-size: var(--_resolved-icon-size);
      font-size: var(--_resolved-icon-size);
      height: var(--_resolved-icon-size);
      width: var(--_resolved-icon-size);
      font-weight: inherit;
      color: currentColor;
    }

    /* Fix for slot="selected" content falling back to default slot if unassigned behavior occurs */
    .icon:not(.icon--selected) ::slotted([slot]) {
      display: none !important;
    }

    .background {
      background-color: var(--_container-color, transparent);
      inset: 0;
      position: absolute;
      width: 100%;
      height: 100%;
      pointer-events: none;
      transition:
        background-color var(--_color-transition-duration) linear,
        opacity var(--_color-transition-duration) linear,
        border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
    }

    .outlined {
      inset: 0;
      border-style: solid;
      position: absolute;
      box-sizing: border-box;
      border-color: var(--_outline-color);
      border-width: var(--_outline-width);
      pointer-events: none;
      transition:
        border-color var(--_color-transition-duration) linear,
        border-width var(--_color-transition-duration) linear,
        opacity var(--_color-transition-duration) linear,
        border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
    }

    md-ripple {
      transition:
        border-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-start-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-start-radius var(--_shape-transition-duration) var(--_shape-transition-easing),
        border-end-end-radius var(--_shape-transition-duration) var(--_shape-transition-easing);
    }

    md-focus-ring {
      --md-focus-ring-shape-start-start: var(--_resolved-shape-start-start);
      --md-focus-ring-shape-start-end: var(--_resolved-shape-start-end);
      --md-focus-ring-shape-end-end: var(--_resolved-shape-end-end);
      --md-focus-ring-shape-end-start: var(--_resolved-shape-end-start);
    }

    .flip-icon .icon {
      transform: scaleX(-1);
    }

    .icon {
      display: inline-flex;
    }

    .icon-button::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: max(48px, 100%);
      height: max(48px, 100%);
      transform: translate(-50%, -50%);
      background: transparent;
    }

    :host([touch-target='none']) .icon-button::before {
      display: none;
    }

    :host([touch-target='wrapper']) {
      margin: max(0px, (48px - var(--_size)) / 2);
    }

    @media (forced-colors: active) {
      :host([disabled]) {
        --_disabled-icon-opacity: 1;
      }
    }
  `,m`
    :host([color='standard']) {
      color: var(--_icon-color);
      --_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
      --_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);
      --_selected-focus-icon-color: var(
        --md-icon-button-selected-focus-icon-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_selected-hover-icon-color: var(
        --md-icon-button-selected-hover-icon-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_selected-hover-state-layer-color: var(
        --md-icon-button-selected-hover-state-layer-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_selected-hover-state-layer-opacity: var(--md-icon-button-selected-hover-state-layer-opacity, 0.08);
      --_selected-icon-color: var(--md-icon-button-selected-icon-color, var(--md-sys-color-primary, #6750a4));
      --_selected-pressed-icon-color: var(
        --md-icon-button-selected-pressed-icon-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_selected-pressed-state-layer-color: var(
        --md-icon-button-selected-pressed-state-layer-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_selected-pressed-state-layer-opacity: var(--md-icon-button-selected-pressed-state-layer-opacity, 0.12);

      --_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_hover-state-layer-color: var(
        --md-icon-button-hover-state-layer-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);
      --_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_pressed-state-layer-color: var(
        --md-icon-button-pressed-state-layer-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);

      --_container-shape-start-start: var(
        --md-icon-button-container-shape-start-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-start-end: var(
        --md-icon-button-container-shape-start-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-end: var(
        --md-icon-button-container-shape-end-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-start: var(
        --md-icon-button-container-shape-end-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );

      --md-ripple-hover-color: var(--_hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
    }

    :host([color='standard']:hover:not([disabled])) {
      color: var(--_hover-icon-color);
    }
    :host([color='standard']:focus:not([disabled])) {
      color: var(--_focus-icon-color);
    }
    :host([color='standard']:active:not([disabled])) {
      color: var(--_pressed-icon-color);
    }
    :host([color='standard'][disabled]) {
      color: var(--_disabled-icon-color);
    }
    :host([color='standard'][disabled]) .icon {
      opacity: var(--_disabled-icon-opacity);
    }

    :host([color='standard'][selected]) {
      --md-ripple-hover-color: var(--_selected-hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity);
    }
    :host([color='standard'][selected]:not([disabled])) {
      color: var(--_selected-icon-color);
    }
    :host([color='standard'][selected]:not([disabled]):hover) {
      color: var(--_selected-hover-icon-color);
    }
    :host([color='standard'][selected]:not([disabled]):focus) {
      color: var(--_selected-focus-icon-color);
    }
    :host([color='standard'][selected]:not([disabled]):active) {
      color: var(--_selected-pressed-icon-color);
    }
  `,m`
    :host([color='outlined']) {
      color: var(--_icon-color);
      --_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
      --_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);
      --_disabled-selected-container-color: var(
        --md-icon-button-disabled-selected-container-color,
        var(--md-sys-color-on-surface, #1d1b20)
      );
      --_disabled-selected-container-opacity: var(--md-icon-button-disabled-selected-container-opacity, 0.12);
      --_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);
      --_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);
      --_selected-container-color: var(
        --md-icon-button-selected-container-color,
        var(--md-sys-color-inverse-surface, #322f35)
      );
      --_selected-focus-icon-color: var(
        --md-icon-button-selected-focus-icon-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_selected-hover-icon-color: var(
        --md-icon-button-selected-hover-icon-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_selected-hover-state-layer-color: var(
        --md-icon-button-selected-hover-state-layer-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_selected-icon-color: var(
        --md-icon-button-selected-icon-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_selected-pressed-icon-color: var(
        --md-icon-button-selected-pressed-icon-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_selected-pressed-state-layer-color: var(
        --md-icon-button-selected-pressed-state-layer-color,
        var(--md-sys-color-inverse-on-surface, #f5eff7)
      );
      --_disabled-outline-color: var(--md-icon-button-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));
      --_disabled-outline-opacity: var(--md-icon-button-disabled-outline-opacity, 0.12);
      --_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_hover-state-layer-color: var(
        --md-icon-button-hover-state-layer-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_outline-color: var(--md-icon-button-outline-color, var(--md-sys-color-outline, #79747e));
      --_outline-width: var(--md-icon-button-outline-width, 1px);
      --_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-surface, #1d1b20));
      --_pressed-state-layer-color: var(
        --md-icon-button-pressed-state-layer-color,
        var(--md-sys-color-on-surface, #1d1b20)
      );

      --_container-shape-start-start: var(
        --md-icon-button-container-shape-start-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-start-end: var(
        --md-icon-button-container-shape-start-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-end: var(
        --md-icon-button-container-shape-end-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-start: var(
        --md-icon-button-container-shape-end-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );

      --md-ripple-hover-color: var(--_hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
    }

    :host([color='outlined']:hover:not([disabled])) {
      color: var(--_hover-icon-color);
    }
    :host([color='outlined']:focus:not([disabled])) {
      color: var(--_focus-icon-color);
    }
    :host([color='outlined']:active:not([disabled])) {
      color: var(--_pressed-icon-color);
    }
    :host([color='outlined'][disabled]) {
      color: var(--_disabled-icon-color);
    }
    :host([color='outlined'][disabled]) .outlined {
      border-color: var(--_disabled-outline-color);
      opacity: var(--_disabled-outline-opacity);
    }
    :host([color='outlined'][disabled]) .icon {
      opacity: var(--_disabled-icon-opacity);
    }

    :host([color='outlined'][selected]) .outlined {
      border-width: 0;
    }

    :host([color='outlined'][selected]) {
      --md-ripple-hover-color: var(--_selected-hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
    }

    :host([color='outlined'][selected]:not([disabled])) {
      color: var(--_selected-icon-color);
    }
    :host([color='outlined'][selected]:not([disabled]):hover) {
      color: var(--_selected-hover-icon-color);
    }
    :host([color='outlined'][selected]:not([disabled]):focus) {
      color: var(--_selected-focus-icon-color);
    }
    :host([color='outlined'][selected]:not([disabled]):active) {
      color: var(--_selected-pressed-icon-color);
    }

    :host([color='outlined'][selected]:not([disabled])) .background {
      background-color: var(--_selected-container-color);
    }
    :host([color='outlined'][selected][disabled]) .background {
      background-color: var(--_disabled-selected-container-color);
      opacity: var(--_disabled-selected-container-opacity);
    }
  `,m`
    :host([color='tonal']) {
      --_container-color: var(--md-icon-button-container-color, var(--md-sys-color-secondary-container, #e8def8));
      --_disabled-container-color: var(
        --md-icon-button-disabled-container-color,
        var(--md-sys-color-on-surface, #1d1b20)
      );
      --_disabled-container-opacity: var(--md-icon-button-disabled-container-opacity, 0.12);
      --_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
      --_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);
      --_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));
      --_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));
      --_hover-state-layer-color: var(
        --md-icon-button-hover-state-layer-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);
      --_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-secondary-container, #1d192b));
      --_pressed-icon-color: var(
        --md-icon-button-pressed-icon-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_pressed-state-layer-color: var(
        --md-icon-button-pressed-state-layer-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);
      --_selected-container-color: var(
        --md-icon-button-selected-container-color,
        var(--md-sys-color-secondary-container, #e8def8)
      );
      --_toggle-selected-focus-icon-color: var(
        --md-icon-button-toggle-selected-focus-icon-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_toggle-selected-hover-icon-color: var(
        --md-icon-button-toggle-selected-hover-icon-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_toggle-selected-hover-state-layer-color: var(
        --md-icon-button-toggle-selected-hover-state-layer-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_toggle-selected-icon-color: var(
        --md-icon-button-toggle-selected-icon-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_toggle-selected-pressed-icon-color: var(
        --md-icon-button-toggle-selected-pressed-icon-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_toggle-selected-pressed-state-layer-color: var(
        --md-icon-button-toggle-selected-pressed-state-layer-color,
        var(--md-sys-color-on-secondary-container, #1d192b)
      );
      --_unselected-container-color: var(
        --md-icon-button-unselected-container-color,
        var(--md-sys-color-surface-container-highest, #e6e0e9)
      );
      --_toggle-focus-icon-color: var(
        --md-icon-button-toggle-focus-icon-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_toggle-hover-icon-color: var(
        --md-icon-button-toggle-hover-icon-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_toggle-hover-state-layer-color: var(
        --md-icon-button-toggle-hover-state-layer-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_toggle-icon-color: var(--md-icon-button-toggle-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      --_toggle-pressed-icon-color: var(
        --md-icon-button-toggle-pressed-icon-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );
      --_toggle-pressed-state-layer-color: var(
        --md-icon-button-toggle-pressed-state-layer-color,
        var(--md-sys-color-on-surface-variant, #49454f)
      );

      --_container-shape-start-start: var(
        --md-icon-button-container-shape-start-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-start-end: var(
        --md-icon-button-container-shape-start-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-end: var(
        --md-icon-button-container-shape-end-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-start: var(
        --md-icon-button-container-shape-end-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );

      color: var(--_icon-color);
      --md-ripple-hover-color: var(--_hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
    }

    :host([color='tonal']:hover:not([disabled])) {
      color: var(--_hover-icon-color);
    }
    :host([color='tonal']:focus:not([disabled])) {
      color: var(--_focus-icon-color);
    }
    :host([color='tonal']:active:not([disabled])) {
      color: var(--_pressed-icon-color);
    }
    :host([color='tonal'][disabled]) {
      color: var(--_disabled-icon-color);
    }
    :host([color='tonal'][disabled]) .background {
      background-color: var(--_disabled-container-color);
      opacity: var(--_disabled-container-opacity);
    }
    :host([color='tonal'][disabled]) .icon {
      opacity: var(--_disabled-icon-opacity);
    }

    /* Toggle logic for tonal */
    :host([color='tonal'][toggle]) {
      --md-ripple-hover-color: var(--_toggle-hover-state-layer-color);
      --md-ripple-pressed-color: var(--_toggle-pressed-state-layer-color);
    }
    :host([color='tonal'][toggle]:not([disabled])) {
      color: var(--_toggle-icon-color);
    }
    :host([color='tonal'][toggle]:not([disabled]):hover) {
      color: var(--_toggle-hover-icon-color);
    }
    :host([color='tonal'][toggle]:not([disabled]):focus) {
      color: var(--_toggle-focus-icon-color);
    }
    :host([color='tonal'][toggle]:not([disabled]):active) {
      color: var(--_toggle-pressed-icon-color);
    }
    :host([color='tonal'][toggle]:not([disabled])) .background {
      background-color: var(--_unselected-container-color);
    }

    /* Selected (Tonal) */
    :host([color='tonal'][selected]) {
      --md-ripple-hover-color: var(--_toggle-selected-hover-state-layer-color);
      --md-ripple-pressed-color: var(--_toggle-selected-pressed-state-layer-color);
    }
    :host([color='tonal'][selected]:not([disabled])) {
      color: var(--_toggle-selected-icon-color);
    }
    :host([color='tonal'][selected]:not([disabled]):hover) {
      color: var(--_toggle-selected-hover-icon-color);
    }
    :host([color='tonal'][selected]:not([disabled]):focus) {
      color: var(--_toggle-selected-focus-icon-color);
    }
    :host([color='tonal'][selected]:not([disabled]):active) {
      color: var(--_toggle-selected-pressed-icon-color);
    }
    :host([color='tonal'][selected]:not([disabled])) .background {
      background-color: var(--_selected-container-color);
    }
  `,m`
    :host([color='filled']) {
      --_container-color: var(--md-icon-button-container-color, var(--md-sys-color-primary, #6750a4));
      --_disabled-container-color: var(
        --md-icon-button-disabled-container-color,
        var(--md-sys-color-on-surface, #1d1b20)
      );
      --_disabled-container-opacity: var(--md-icon-button-disabled-container-opacity, 0.12);
      --_disabled-icon-color: var(--md-icon-button-disabled-icon-color, var(--md-sys-color-on-surface, #1d1b20));
      --_disabled-icon-opacity: var(--md-icon-button-disabled-icon-opacity, 0.38);
      --_focus-icon-color: var(--md-icon-button-focus-icon-color, var(--md-sys-color-on-primary, #fff));
      --_hover-icon-color: var(--md-icon-button-hover-icon-color, var(--md-sys-color-on-primary, #fff));
      --_hover-state-layer-color: var(--md-icon-button-hover-state-layer-color, var(--md-sys-color-on-primary, #fff));
      --_hover-state-layer-opacity: var(--md-icon-button-hover-state-layer-opacity, 0.08);
      --_icon-color: var(--md-icon-button-icon-color, var(--md-sys-color-on-primary, #fff));
      --_pressed-icon-color: var(--md-icon-button-pressed-icon-color, var(--md-sys-color-on-primary, #fff));
      --_pressed-state-layer-color: var(
        --md-icon-button-pressed-state-layer-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_pressed-state-layer-opacity: var(--md-icon-button-pressed-state-layer-opacity, 0.12);
      --_selected-container-color: var(--md-icon-button-selected-container-color, var(--md-sys-color-primary, #6750a4));
      --_toggle-selected-focus-icon-color: var(
        --md-icon-button-toggle-selected-focus-icon-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_toggle-selected-hover-icon-color: var(
        --md-icon-button-toggle-selected-hover-icon-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_toggle-selected-hover-state-layer-color: var(
        --md-icon-button-toggle-selected-hover-state-layer-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_toggle-selected-icon-color: var(
        --md-icon-button-toggle-selected-icon-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_toggle-selected-pressed-icon-color: var(
        --md-icon-button-toggle-selected-pressed-icon-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_toggle-selected-pressed-state-layer-color: var(
        --md-icon-button-toggle-selected-pressed-state-layer-color,
        var(--md-sys-color-on-primary, #fff)
      );
      --_unselected-container-color: var(
        --md-icon-button-unselected-container-color,
        var(--md-sys-color-surface-container-highest, #e6e0e9)
      );
      --_toggle-focus-icon-color: var(--md-icon-button-toggle-focus-icon-color, var(--md-sys-color-primary, #6750a4));
      --_toggle-hover-icon-color: var(--md-icon-button-toggle-hover-icon-color, var(--md-sys-color-primary, #6750a4));
      --_toggle-hover-state-layer-color: var(
        --md-icon-button-toggle-hover-state-layer-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_toggle-icon-color: var(--md-icon-button-toggle-icon-color, var(--md-sys-color-primary, #6750a4));
      --_toggle-pressed-icon-color: var(
        --md-icon-button-toggle-pressed-icon-color,
        var(--md-sys-color-primary, #6750a4)
      );
      --_toggle-pressed-state-layer-color: var(
        --md-icon-button-toggle-pressed-state-layer-color,
        var(--md-sys-color-primary, #6750a4)
      );

      --_container-shape-start-start: var(
        --md-icon-button-container-shape-start-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-start-end: var(
        --md-icon-button-container-shape-start-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-end: var(
        --md-icon-button-container-shape-end-end,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );
      --_container-shape-end-start: var(
        --md-icon-button-container-shape-end-start,
        var(--md-icon-button-container-shape, var(--md-sys-shape-corner-full, var(--_full-shape)))
      );

      color: var(--_icon-color);
      --md-ripple-hover-color: var(--_hover-state-layer-color);
      --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
      --md-ripple-pressed-color: var(--_pressed-state-layer-color);
      --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
    }

    :host([color='filled']:hover:not([disabled])) {
      color: var(--_hover-icon-color);
    }
    :host([color='filled']:focus:not([disabled])) {
      color: var(--_focus-icon-color);
    }
    :host([color='filled']:active:not([disabled])) {
      color: var(--_pressed-icon-color);
    }
    :host([color='filled'][disabled]) {
      color: var(--_disabled-icon-color);
    }
    :host([color='filled'][disabled]) .background {
      background-color: var(--_disabled-container-color);
      opacity: var(--_disabled-container-opacity);
    }
    :host([color='filled'][disabled]) .icon {
      opacity: var(--_disabled-icon-opacity);
    }

    /* Toggle logic for filled */
    :host([color='filled'][toggle]) {
      --md-ripple-hover-color: var(--_toggle-hover-state-layer-color);
      --md-ripple-pressed-color: var(--_toggle-pressed-state-layer-color);
    }
    :host([color='filled'][toggle]:not([disabled])) {
      color: var(--_toggle-icon-color);
    }
    :host([color='filled'][toggle]:not([disabled]):hover) {
      color: var(--_toggle-hover-icon-color);
    }
    :host([color='filled'][toggle]:not([disabled]):focus) {
      color: var(--_toggle-focus-icon-color);
    }
    :host([color='filled'][toggle]:not([disabled]):active) {
      color: var(--_toggle-pressed-icon-color);
    }
    :host([color='filled'][toggle]:not([disabled])) .background {
      background-color: var(--_unselected-container-color);
    }

    /* Selected (Filled) */
    :host([color='filled'][selected]) {
      --md-ripple-hover-color: var(--_toggle-selected-hover-state-layer-color);
      --md-ripple-pressed-color: var(--_toggle-selected-pressed-state-layer-color);
    }
    :host([color='filled'][selected]:not([disabled])) {
      color: var(--_toggle-selected-icon-color);
    }
    :host([color='filled'][selected]:not([disabled]):hover) {
      color: var(--_toggle-selected-hover-icon-color);
    }
    :host([color='filled'][selected]:not([disabled]):focus) {
      color: var(--_toggle-selected-focus-icon-color);
    }
    :host([color='filled'][selected]:not([disabled]):active) {
      color: var(--_toggle-selected-pressed-icon-color);
    }
    :host([color='filled'][selected]:not([disabled])) .background {
      background-color: var(--_selected-container-color);
    }
  `,m`
    :host([size='extra-small']) {
      --_size: 32px;
      --_icon-size: 20px;
      --_square-shape: 12px;
      --_pressed-shape: 8px;
    }
    :host(:not([size])),
    :host([size='small']) {
      --_size: 40px;
      --_icon-size: 24px;
      --_square-shape: 12px;
      --_pressed-shape: 8px;
    }
    :host([size='medium']) {
      --_size: 56px;
      --_icon-size: 24px;
      --_square-shape: 16px;
      --_pressed-shape: 12px;
    }
    :host([size='large']) {
      --_size: 96px;
      --_icon-size: 32px;
      --_square-shape: 28px;
      --_pressed-shape: 16px;
    }
    :host([size='extra-large']) {
      --_size: 136px;
      --_icon-size: 40px;
      --_square-shape: 28px;
      --_pressed-shape: 16px;
    }

    /* Standalone square rest state, or standalone round toggle when selected */
    :host(:not([group-position]):not([pressed])[shape='square']:not([selected])),
    :host(:not([group-position]):not([pressed]):not([shape='square'])[selected]) {
      --_resolved-shape-start-start: min(var(--_square-shape), var(--_base-shape-start-start));
      --_resolved-shape-start-end: min(var(--_square-shape), var(--_base-shape-start-end));
      --_resolved-shape-end-end: min(var(--_square-shape), var(--_base-shape-end-end));
      --_resolved-shape-end-start: min(var(--_square-shape), var(--_base-shape-end-start));
    }

    /* Standalone square toggle when selected morphs to full circle */
    :host(:not([group-position]):not([pressed])[shape='square'][selected]) {
      --_resolved-shape-start-start: var(--_base-shape-start-start);
      --_resolved-shape-start-end: var(--_base-shape-start-end);
      --_resolved-shape-end-end: var(--_base-shape-end-end);
      --_resolved-shape-end-start: var(--_base-shape-end-start);
    }

    /* Standalone pressed state sharpens corners */
    :host(:not([group-position])[pressed]) {
      --_resolved-shape-start-start: min(var(--_pressed-shape), var(--_base-shape-start-start));
      --_resolved-shape-start-end: min(var(--_pressed-shape), var(--_base-shape-start-end));
      --_resolved-shape-end-end: min(var(--_pressed-shape), var(--_base-shape-end-end));
      --_resolved-shape-end-start: min(var(--_pressed-shape), var(--_base-shape-end-start));
    }

    :host([group-position]) {
      --_resolved-shape-start-start: var(--_base-shape-start-start);
      --_resolved-shape-start-end: var(--_base-shape-start-end);
      --_resolved-shape-end-end: var(--_base-shape-end-end);
      --_resolved-shape-end-start: var(--_base-shape-end-start);
    }
  `],_o=wi,nr=150,wo=W(b),de=class extends wo{static properties={disabled:{type:Boolean,noAccessor:!0},flipIconInRtl:{type:Boolean,attribute:"flip-icon-in-rtl"},href:{type:String},target:{type:String},ariaLabelSelected:{type:String,attribute:"aria-label-selected"},toggle:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0},pressed:{type:Boolean,reflect:!0},shape:{type:String,reflect:!0},type:{type:String},value:{type:String},flipIcon:{type:Boolean},color:{type:String,reflect:!0},size:{type:String,noAccessor:!0}};constructor(){super(),this.flipIconInRtl=!1,this.href="",this.target="",this.ariaLabelSelected="",this.toggle=!1,this.selected=!1,this.pressed=!1,this.shape="round",this.type="submit",this.value="",this.flipIcon=sr(this,this.flipIconInRtl),this.color="standard",this.handlePress=this.handlePress.bind(this),this.handleRelease=this.handleRelease.bind(this),this.handleClick=this.handleClick.bind(this)}get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get form(){return this[I].form}get labels(){return this[I].labels}#i=!1;#o=0;#e=0;#t=null;get disabled(){return this.hasAttribute("disabled")||this.#i}set disabled(e){let t=this.disabled;this.toggleAttribute("disabled",!!e),this.disabled&&this.#r(),this.requestUpdate("disabled",t)}formDisabledCallback(e){let t=this.disabled;this.#i=e,this.disabled&&this.#r(),this.requestUpdate("disabled",t)}get size(){return this.getAttribute("size")||"small"}set size(e){let t=e||"",r=this.getAttribute("size")??"";if(t===r)return;let i=r||"small";t?this.setAttribute("size",t):this.removeAttribute("size"),this.requestUpdate("size",i)}attributeChangedCallback(e,t,r){if(e==="disabled"){let i=t!==null;r!==null&&this.#r(),this.requestUpdate(e,i);return}if(e==="size"){t!==r&&this.requestUpdate("size",t||"small");return}super.attributeChangedCallback(e,t,r)}get buttonElement(){return this.shadowRoot.querySelector("#button")||this.shadowRoot.querySelector("#link")}willUpdate(){this.href&&(this.disabled=!1)}connectedCallback(){this.flipIcon=sr(this,this.flipIconInRtl),super.connectedCallback(),this.addEventListener("pointerdown",this.handlePress),this.addEventListener("pointerup",this.handleRelease),this.addEventListener("pointercancel",this.#a),this.addEventListener("pointerleave",this.#a),this.addEventListener("click",this.handleClick)}disconnectedCallback(){super.disconnectedCallback(),this.#r(),this.removeEventListener("pointerdown",this.handlePress),this.removeEventListener("pointerup",this.handleRelease),this.removeEventListener("pointercancel",this.#a),this.removeEventListener("pointerleave",this.#a),this.removeEventListener("click",this.handleClick)}#r(){this.#e&&(clearTimeout(this.#e),this.#e=0),this.#t=null,this.#o=0,this.pressed&&(this.pressed=!1)}#a=e=>{!this.pressed||this.#e||e&&this.#t!==null&&e.pointerId!==this.#t||this.#r()};handlePress(e){if(!(this.disabled&&!this.href)){if(e){if(e.isPrimary===!1||e.pointerType==="mouse"&&e.buttons!==void 0&&e.buttons!==1)return;this.#t=e.pointerId??null}this.#e&&(clearTimeout(this.#e),this.#e=0),this.#o=typeof performance<"u"?performance.now():Date.now(),this.pressed=!0}}handleRelease(e){if(e&&this.#t!==null&&e.pointerId!==void 0&&e.pointerId!==this.#t||(this.#t=null,!this.pressed))return;let t=typeof performance<"u"?performance.now():Date.now(),r=this.#o>0?t-this.#o:nr;if(r>=nr){this.pressed=!1;return}this.#e&&clearTimeout(this.#e),this.#e=setTimeout(()=>{this.#e=0,this.pressed=!1},nr-r)}render(){let{ariaLabel:e,ariaHasPopup:t,ariaExpanded:r}=this,i=e&&this.ariaLabelSelected,a=this.toggle?this.selected:c,s=c;this.href||(s=i&&this.selected?this.ariaLabelSelected:e);let n=this.href?this.renderLink():this.renderButton(s,a),d=this.href?"link":"button";return l`
      <div class="background"></div>
      <md-focus-ring part="focus-ring" for=${d}></md-focus-ring>
      <md-ripple for=${d} ?disabled="${!this.href&&this.disabled}"></md-ripple>
      ${this.renderOutline()} ${n}
      <slot name="badge"></slot>
    `}renderOutline(){return this.color==="outlined"?l`<div class="outlined"></div>`:c}renderButton(e,t){return l`<button
      class="icon-button ${x(this.getRenderClasses())}"
      id="button"
      aria-label="${e||c}"
      aria-haspopup="${this.ariaHasPopup||c}"
      aria-expanded="${this.ariaExpanded||c}"
      aria-pressed="${t}"
      ?disabled="${this.disabled}">
      ${this.selected?this.renderSelectedIcon():this.renderIcon()} ${this.renderTouchTarget()}
    </button>`}renderLink(){return l`<a
      class="icon-button ${x(this.getRenderClasses())}"
      id="link"
      href="${this.href}"
      target="${this.target||c}"
      aria-label="${this.ariaLabel||c}">
      ${this.selected?this.renderSelectedIcon():this.renderIcon()} ${this.renderTouchTarget()}
    </a>`}getRenderClasses(){return{"flip-icon":this.flipIcon}}renderIcon(){return l`<span class="icon"><slot></slot></span>`}renderSelectedIcon(){return l`<span class="icon icon--selected"
      ><slot name="selected"><slot></slot></slot
    ></span>`}renderTouchTarget(){return c}async handleClick(e){await 0,!(!this.toggle||this.disabled||e.defaultPrevented)&&(this.selected=!this.selected,this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))}static styles=_o};T(de),bt(de);de.formAssociated=!0;de.shadowRootOptions={mode:"open",delegatesFocus:!0};customElements.define("md-icon-button",de)});function V(o,e){e.bubbles&&(!o.shadowRoot||e.composed)&&e.stopPropagation();let t=Reflect.construct(e.constructor,[e.type,e]),r=o.dispatchEvent(t);return r||e.preventDefault(),r}var we=C(()=>{});var cr,kt=C(()=>{w();cr=class extends b{static properties={inset:{type:Boolean,reflect:!0},insetStart:{type:Boolean,reflect:!0,attribute:"inset-start"},insetEnd:{type:Boolean,reflect:!0,attribute:"inset-end"}};constructor(){super(...arguments),this.inset=!1,this.insetStart=!1,this.insetEnd=!1}static styles=[m`
      :host {
        box-sizing: border-box;
        color: var(--md-divider-color, var(--md-sys-color-outline-variant, #cac4d0));
        display: flex;
        height: var(--md-divider-thickness, 1px);
        width: 100%;
      }
      :host([inset]),
      :host([inset-start]) {
        padding-inline-start: 16px;
      }
      :host([inset]),
      :host([inset-end]) {
        padding-inline-end: 16px;
      }
      :host::before {
        background: currentColor;
        content: '';
        height: 100%;
        width: 100%;
      }
      @media (forced-colors: active) {
        :host::before {
          background: CanvasText;
        }
      }
    `]};customElements.define("md-divider",cr)});var Dr,tt=C(()=>{w();Dr=class extends b{render(){return l`<slot></slot>`}connectedCallback(){if(super.connectedCallback(),this.getAttribute("aria-hidden")==="false"){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}static styles=[m`
      :host {
        font-size: var(--md-icon-size, 24px);
        width: var(--md-icon-size, 24px);
        height: var(--md-icon-size, 24px);
        color: inherit;
        font-variation-settings: inherit;
        font-weight: 400;
        font-family: var(--md-icon-font, Material Symbols Outlined);
        display: inline-flex;
        font-style: normal;
        place-items: center;
        place-content: center;
        line-height: 1;
        overflow: hidden;
        letter-spacing: normal;
        text-transform: none;
        user-select: none;
        white-space: nowrap;
        word-wrap: normal;
        flex-shrink: 0;
        -webkit-font-smoothing: antialiased;
        text-rendering: optimizeLegibility;
        -moz-osx-font-smoothing: grayscale;
      }

      ::slotted(svg) {
        fill: currentColor;
      }

      ::slotted(*) {
        height: 100%;
        width: 100%;
      }
    `]};customElements.define("md-icon",Dr)});var ra,ia,Mt,qi=C(()=>{kt();ne();w();R();H();we();Oe();ra={dialog:[[[{transform:"translateY(-50px)"},{transform:"translateY(0)"}],{duration:500,easing:D.EMPHASIZED}]],scrim:[[[{opacity:0},{opacity:.32}],{duration:500,easing:"linear"}]],container:[[[{opacity:0},{opacity:1}],{duration:50,easing:"linear",pseudoElement:"::before"}],[[{height:"35%"},{height:"100%"}],{duration:500,easing:D.EMPHASIZED,pseudoElement:"::before"}]],headline:[[[{opacity:0},{opacity:0,offset:.2},{opacity:1}],{duration:250,easing:"linear",fill:"forwards"}]],content:[[[{opacity:0},{opacity:0,offset:.2},{opacity:1}],{duration:250,easing:"linear",fill:"forwards"}]],actions:[[[{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:300,easing:"linear",fill:"forwards"}]],elevation:[[[{opacity:0},{opacity:0,offset:.2},{opacity:1}],{duration:150,easing:"linear",fill:"forwards"}]]},ia={dialog:[[[{transform:"translateY(0)"},{transform:"translateY(-50px)"}],{duration:150,easing:D.EMPHASIZED_ACCELERATE}]],scrim:[[[{opacity:.32},{opacity:0}],{duration:150,easing:"linear"}]],container:[[[{height:"100%"},{height:"35%"}],{duration:150,easing:D.EMPHASIZED_ACCELERATE,pseudoElement:"::before"}],[[{opacity:"1"},{opacity:"0"}],{delay:100,duration:50,easing:"linear",pseudoElement:"::before"}]],headline:[[[{opacity:1},{opacity:0}],{duration:100,easing:"linear",fill:"forwards"}]],content:[[[{opacity:1},{opacity:0}],{duration:100,easing:"linear",fill:"forwards"}]],actions:[[[{opacity:1},{opacity:0}],{duration:100,easing:"linear",fill:"forwards"}]],elevation:[[[{opacity:1},{opacity:0}],{duration:100,easing:"linear",fill:"forwards"}]]},Mt=class extends b{static properties={open:{type:Boolean,reflect:!0},quick:{type:Boolean,reflect:!0},returnValue:{type:String},type:{type:String},stacked:{type:Boolean,reflect:!0},preventScrimClose:{type:Boolean,reflect:!0,attribute:"prevent-scrim-close"},fullscreen:{type:Boolean,reflect:!0},isAtScrollTop:{state:!0},isAtScrollBottom:{state:!0},hasHeadline:{state:!0},hasActions:{state:!0},hasIcon:{state:!0}};get open(){return this.isOpen}set open(e){e!==this.isOpen&&(this.isOpen=e,e?(this.setAttribute("open",""),this.show()):(this.removeAttribute("open"),this.close()))}constructor(){super(),this.quick=!1,this.returnValue="",this.type="",this.stacked=!1,this.preventScrimClose=!1,this.fullscreen=!1,this.getOpenAnimation=()=>ra,this.getCloseAnimation=()=>ia,this.isOpen=!1,this.isOpening=!1,this.isConnectedPromise=this.getIsConnectedPromise(),this.isAtScrollTop=!1,this.isAtScrollBottom=!1,this.nextClickIsFromContent=!1,this.hasHeadline=!1,this.hasActions=!1,this.hasIcon=!1,this.escapePressedWithoutCancel=!1,this.addEventListener("submit",this.handleSubmit),this.addEventListener("focus",()=>{this.dialog?.focus()}),this.addEventListener("blur",()=>{this.dialog?.blur()})}async show(){this.isOpening=!0,await this.isConnectedPromise,await this.updateComplete;let e=this.dialog;if(e.open||!this.isOpening){this.isOpening=!1;return}if(!this.dispatchEvent(new Event("open",{cancelable:!0}))){this.open=!1;return}e.showModal(),this.open=!0,this.scroller&&(this.scroller.scrollTop=0),this.querySelector("[autofocus]")?.focus(),await this.animateDialog(this.getOpenAnimation()),this.dispatchEvent(new Event("opened")),this.isOpening=!1}async close(e=this.returnValue){if(this.isOpening=!1,!this.isConnected){this.open=!1;return}await this.updateComplete;let t=this.dialog;if(!t.open||this.isOpening){this.open=!1;return}let r=this.returnValue;if(this.returnValue=e,!this.dispatchEvent(new Event("close",{cancelable:!0}))){this.returnValue=r;return}await this.animateDialog(this.getCloseAnimation()),t.close(e),this.open=!1,this.dispatchEvent(new Event("closed"))}connectedCallback(){super.connectedCallback(),this.isConnectedPromiseResolve()}disconnectedCallback(){super.disconnectedCallback(),this.isConnectedPromise=this.getIsConnectedPromise()}render(){let e=this.open&&!(this.isAtScrollTop&&this.isAtScrollBottom),t={"has-headline":this.hasHeadline,"has-actions":this.hasActions,"has-icon":this.hasIcon,scrollable:e,"show-top-divider":e&&!this.isAtScrollTop,"show-bottom-divider":e&&!this.isAtScrollBottom,stacked:this.stacked,fullscreen:this.fullscreen},{ariaLabel:r}=this;return l`
      <div class="scrim"></div>
      <dialog
        class=${x(t)}
        aria-label=${r||c}
        aria-labelledby=${this.hasHeadline?"headline":c}
        role=${this.type==="alert"?"alertdialog":c}
        @cancel=${this.handleCancel}
        @click=${this.handleDialogClick}
        @close=${this.handleClose}
        @keydown=${this.handleKeydown}
        .returnValue=${this.returnValue||c}>
        <md-elevation part="elevation"></md-elevation>
        <div class="container" @click=${this.handleContentClick}>
          <div class="headline">
            <div class="icon" aria-hidden="true">
              <slot name="icon" @slotchange=${this.handleIconChange}></slot>
            </div>
            <h2 id="headline" aria-hidden=${!this.hasHeadline||c}>
              <slot name="headline" @slotchange=${this.handleHeadlineChange}></slot>
            </h2>
            <md-divider></md-divider>
          </div>
          <div class="scroller">
            <div class="content">
              <div class="top anchor"></div>
              <slot name="content"></slot>
              <div class="bottom anchor"></div>
            </div>
          </div>
          <div class="actions">
            <md-divider></md-divider>
            <slot name="actions" @slotchange=${this.handleActionsChange}></slot>
          </div>
        </div>
      </dialog>
    `}firstUpdated(){this.intersectionObserver=new IntersectionObserver(e=>{for(let t of e)this.handleAnchorIntersection(t)},{root:this.scroller}),this.intersectionObserver.observe(this.topAnchor),this.intersectionObserver.observe(this.bottomAnchor)}handleDialogClick(){if(this.nextClickIsFromContent){this.nextClickIsFromContent=!1;return}this.type==="alert"||this.preventScrimClose||!this.dispatchEvent(new Event("cancel",{cancelable:!0}))||this.close()}handleContentClick(){this.nextClickIsFromContent=!0}handleSubmit(e){let t=e.target,{submitter:r}=e;t.method!=="dialog"||!r||this.close(r.getAttribute("value")??this.returnValue)}handleCancel(e){if(e.target!==this.dialog)return;this.escapePressedWithoutCancel=!1;let t=!V(this,e);e.preventDefault(),!t&&this.close()}handleClose(){this.escapePressedWithoutCancel&&(this.escapePressedWithoutCancel=!1,this.dialog?.dispatchEvent(new Event("cancel",{cancelable:!0})))}handleKeydown(e){e.key==="Escape"&&(this.escapePressedWithoutCancel=!0,setTimeout(()=>{this.escapePressedWithoutCancel=!1}))}async animateDialog(e){if(this.cancelAnimations?.abort(),this.cancelAnimations=new AbortController,this.quick)return;let{dialog:t,scrim:r,container:i,headline:a,content:s,actions:n,elevation:d}=this;if(!t||!r||!i||!a||!s||!n)return;let{container:p,dialog:h,scrim:u,headline:v,content:f,actions:y,elevation:_}=e,E=[[t,h??[]],[r,u??[]],[i,p??[]],[a,v??[]],[s,f??[]],[n,y??[]],...d?[[d,_??[]]]:[]],k=[];for(let[g,S]of E)for(let $ of S){let z=g.animate(...$);this.cancelAnimations.signal.addEventListener("abort",()=>{z.cancel()}),k.push(z)}await Promise.all(k.map(g=>g.finished.catch(()=>{})))}handleHeadlineChange(e){let t=e.target;this.hasHeadline=t.assignedElements().length>0}handleActionsChange(e){let t=e.target;this.hasActions=t.assignedElements().length>0}handleIconChange(e){let t=e.target;this.hasIcon=t.assignedElements().length>0}handleAnchorIntersection(e){let{target:t,isIntersecting:r}=e;t===this.topAnchor&&(this.isAtScrollTop=r),t===this.bottomAnchor&&(this.isAtScrollBottom=r)}getIsConnectedPromise(){return new Promise(e=>{this.isConnectedPromiseResolve=e})}get topAnchor(){return this.renderRoot?.querySelector(".top.anchor")}get bottomAnchor(){return this.renderRoot?.querySelector(".bottom.anchor")}get dialog(){return this.renderRoot?.querySelector("dialog")}get scrim(){return this.renderRoot?.querySelector(".scrim")}get container(){return this.renderRoot?.querySelector(".container")}get scroller(){return this.renderRoot?.querySelector(".scroller")}get headline(){return this.renderRoot?.querySelector(".headline")}get content(){return this.renderRoot?.querySelector(".content")}get actions(){return this.renderRoot?.querySelector(".actions")}get elevation(){return this.renderRoot?.querySelector("md-elevation")}static styles=[m`
      :host {
        border-start-start-radius: var(
          --md-dialog-container-shape-start-start,
          var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px))
        );
        border-start-end-radius: var(
          --md-dialog-container-shape-start-end,
          var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px))
        );
        border-end-end-radius: var(
          --md-dialog-container-shape-end-end,
          var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px))
        );
        border-end-start-radius: var(
          --md-dialog-container-shape-end-start,
          var(--md-dialog-container-shape, var(--md-sys-shape-corner-extra-large, 28px))
        );
        display: contents;
        margin: auto;
        max-height: var(--md-dialog-container-max-height, min(560px, calc(100% - 48px)));
        max-width: var(--md-dialog-container-max-width, min(560px, calc(100% - 48px)));
        min-height: var(--md-dialog-container-min-height, 140px);
        min-width: var(--md-dialog-container-min-width, 280px);
        position: fixed;
        height: fit-content;
        width: fit-content;
      }
      dialog {
        background: transparent;
        border: none;
        border-radius: inherit;
        box-sizing: border-box;
        flex-direction: column;
        height: inherit;
        margin: inherit;
        max-height: inherit;
        max-width: inherit;
        min-height: inherit;
        min-width: inherit;
        outline: none;
        overflow: visible;
        padding: 0;
        width: inherit;
      }
      dialog[open] {
        display: flex;
      }
      dialog::backdrop {
        background: none;
        overflow: hidden;
        overscroll-behavior: contain;
      }
      md-elevation {
        border-radius: inherit;
        inset: 0;
        pointer-events: none;
        position: absolute;
        --md-elevation-level: var(--md-dialog-container-elevation, 3);
        --md-elevation-shadow-color: var(--md-dialog-container-shadow-color, var(--md-sys-color-shadow, #000));
      }
      .scrim {
        background: var(--md-dialog-scrim-color, var(--md-sys-color-scrim, #000));
        display: none;
        inset: 0;
        opacity: var(--md-dialog-scrim-opacity, 32%);
        pointer-events: none;
        position: fixed;
        z-index: 1;
      }
      :host([open]) .scrim {
        display: flex;
      }
      h2 {
        all: unset;
        align-self: stretch;
      }
      .headline {
        align-items: center;
        color: var(--md-dialog-headline-color, var(--md-sys-color-on-surface, #1d1b20));
        display: flex;
        flex-direction: column;
        font-family: var(
          --md-dialog-headline-font,
          var(--md-sys-typescale-headline-small-font, var(--md-ref-typeface-brand, Roboto))
        );
        font-size: var(--md-dialog-headline-size, var(--md-sys-typescale-headline-small-size, 1.5rem));
        line-height: var(--md-dialog-headline-line-height, var(--md-sys-typescale-headline-small-line-height, 2rem));
        font-weight: var(
          --md-dialog-headline-weight,
          var(--md-sys-typescale-headline-small-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        letter-spacing: var(--md-dialog-headline-tracking, var(--md-sys-typescale-headline-small-tracking, 0));
        position: relative;
      }
      slot[name='headline']::slotted(*) {
        align-items: center;
        align-self: stretch;
        box-sizing: border-box;
        display: flex;
        gap: 8px;
        padding: 24px 24px 0;
      }
      .icon {
        display: flex;
      }
      slot[name='icon']::slotted(*) {
        color: var(--md-dialog-icon-color, var(--md-sys-color-secondary, #625b71));
        fill: currentColor;
        font-size: var(--md-dialog-icon-size, 24px);
        margin-top: 24px;
        height: var(--md-dialog-icon-size, 24px);
        width: var(--md-dialog-icon-size, 24px);
      }
      .has-icon slot[name='headline']::slotted(*) {
        justify-content: center;
        text-align: center;
        padding-top: 16px;
      }
      .scrollable slot[name='headline']::slotted(*) {
        padding-bottom: 16px;
      }
      .scrollable.has-headline slot[name='content']::slotted(*) {
        padding-top: 8px;
      }
      /* Keep overflow: visible on <dialog> so <md-elevation>'s shadow is not clipped;
         contain scroll chaining on .container and .scroller (which establish scroll containers). */
      .container {
        border-radius: inherit;
        display: flex;
        flex-direction: column;
        flex-grow: 1;
        overflow: hidden;
        overscroll-behavior: contain;
        position: relative;
        transform-origin: top;
      }
      .container::before {
        background: var(--md-dialog-container-color, var(--md-sys-color-surface-container-high, #ece6f0));
        border-radius: inherit;
        content: '';
        inset: 0;
        position: absolute;
      }
      .scroller {
        display: flex;
        flex: 1;
        flex-direction: column;
        overflow: hidden;
        overscroll-behavior: contain;
        z-index: 1;
      }
      .scrollable .scroller {
        overflow-y: scroll;
      }
      .content {
        color: var(--md-dialog-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        font-family: var(
          --md-dialog-supporting-text-font,
          var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto))
        );
        font-size: var(--md-dialog-supporting-text-size, var(--md-sys-typescale-body-medium-size, 0.875rem));
        line-height: var(
          --md-dialog-supporting-text-line-height,
          var(--md-sys-typescale-body-medium-line-height, 1.25rem)
        );
        font-weight: var(
          --md-dialog-supporting-text-weight,
          var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        letter-spacing: var(--md-dialog-supporting-text-tracking, var(--md-sys-typescale-body-medium-tracking, 0.25px));
        height: min-content;
        position: relative;
      }
      slot[name='content']::slotted(*) {
        box-sizing: border-box;
        padding: 24px;
      }
      .anchor {
        position: absolute;
      }
      .top.anchor {
        top: 0;
      }
      .bottom.anchor {
        bottom: 0;
      }
      .actions {
        position: relative;
      }
      slot[name='actions']::slotted(*) {
        box-sizing: border-box;
        display: flex;
        gap: 8px;
        justify-content: flex-end;
        padding: 16px 24px 24px;
      }
      :host([stacked]) slot[name='actions']::slotted(*),
      dialog.stacked slot[name='actions']::slotted(*) {
        flex-direction: column-reverse;
        align-items: stretch;
      }
      .has-actions slot[name='content']::slotted(*) {
        padding-bottom: 8px;
      }
      md-divider {
        display: none;
        position: absolute;
      }
      .has-headline.show-top-divider .headline md-divider,
      .has-actions.show-bottom-divider .actions md-divider {
        display: flex;
      }
      .headline md-divider {
        bottom: 0;
      }
      .actions md-divider {
        top: 0;
      }
      /* Full-screen dialog variant */
      :host([fullscreen]) {
        border-radius: 0;
        height: 100%;
        max-height: 100%;
        max-width: 100%;
        min-height: 100%;
        min-width: 100%;
        width: 100%;
      }
      dialog.fullscreen {
        border-radius: 0;
        height: 100%;
        max-height: 100%;
        max-width: 100%;
        min-height: 100%;
        min-width: 100%;
        width: 100%;
      }
      :host([fullscreen]) md-elevation,
      dialog.fullscreen md-elevation {
        --md-elevation-level: 0;
        display: none;
      }
      :host([fullscreen]) .scrim {
        display: none !important;
      }
      @media (forced-colors: active) {
        dialog {
          outline: 2px solid WindowText;
        }
      }
    `]};T(Mt);customElements.define("md-dialog",Mt)});var Br,Vi=C(()=>{w();R();tt();Ke();Br=class extends b{static properties={value:{type:String,reflect:!0},min:{type:String},max:{type:String},open:{type:Boolean,reflect:!0},displayDate:{state:!0},view:{state:!0},hideHeader:{type:Boolean,attribute:"hide-header"}};constructor(){super(),this.value="",this.displayDate=new Date,this.view="day",this.hideHeader=!1}updated(e){if(e.has("value")&&this.value){let t=new Date(this.value);isNaN(t.getTime())||(this.displayDate=new Date(t))}}get _displayDate(){return this.displayDate||new Date}render(){return l`
      <div class="container">
        ${this.hideHeader?c:this.renderHeader()} ${this.renderContent()} ${this.renderActions()}
      </div>
    `}renderHeader(){let e=this.value?new Date(this.value):null;e&&e.setMinutes(e.getMinutes()+e.getTimezoneOffset());let t=e&&!isNaN(e.getTime())?new Intl.DateTimeFormat("en-US",{weekday:"short",month:"short",day:"numeric"}).format(e):"Select date";return l`
      <div class="header">
        <div class="subhead">Select date</div>
        <div class="headline">${t}</div>
      </div>
    `}renderContent(){return l`
      <div class="content">
        ${this.renderControls()} ${this.view==="day"?this.renderCalendar():this.renderYearList()}
      </div>
    `}renderControls(){let e=this._displayDate,t=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}).format(e);return l`
      <div class="controls">
        <div class="period-selector" @click=${this.toggleView}>
          <span>${t}</span>
          <md-icon class="dropdown-icon">${this.view==="year"?"arrow_drop_up":"arrow_drop_down"}</md-icon>
        </div>
        <div class="arrows">
          <md-icon-button @click=${this.prevMonth} ?disabled=${this.view!=="day"}>
            <md-icon>chevron_left</md-icon>
          </md-icon-button>
          <md-icon-button @click=${this.nextMonth} ?disabled=${this.view!=="day"}>
            <md-icon>chevron_right</md-icon>
          </md-icon-button>
        </div>
      </div>
    `}renderCalendar(){let e=this._displayDate,t=e.getFullYear(),r=e.getMonth(),i=new Date(t,r,1),a=new Date(t,r+1,0),s=i.getDay(),n=a.getDate(),d=[];for(let h=0;h<s;h++)d.push(l`<div class="day empty"></div>`);for(let h=1;h<=n;h++){let u=new Date(t,r,h),v=this.formatDate(u),f=this.value===v,y=this.isToday(u),_=this.isDateDisabled(u),E={day:!0,selected:f,today:y,disabled:_};d.push(l` <div class=${x(E)} @click=${()=>!_&&this.selectDate(u)}>${h}</div> `)}return l`
      <div class="calendar">
        <div class="weekdays">${["S","M","T","W","T","F","S"].map(h=>l`<div class="weekday">${h}</div>`)}</div>
        <div class="days">${d}</div>
      </div>
    `}renderYearList(){let e=[],t=new Date().getFullYear(),r=t-100,i=t+100;for(let a=r;a<=i;a++){let s=this._displayDate.getFullYear()===a;e.push(l`
        <div class="year ${s?"selected":""}" @click=${()=>this.selectYear(a)}>${a}</div>
      `)}return l`<div class="year-list">${e}</div>`}renderActions(){return l`
      <div class="actions">
        <slot name="actions"></slot>
      </div>
    `}toggleView(){this.view=this.view==="day"?"year":"day"}prevMonth(){let e=new Date(this._displayDate);e.setMonth(e.getMonth()-1),this.displayDate=e}nextMonth(){let e=new Date(this._displayDate);e.setMonth(e.getMonth()+1),this.displayDate=e}selectDate(e){this.isDateDisabled(e)||(this.value=this.formatDate(e),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}selectYear(e){let t=new Date(this._displayDate);t.setFullYear(e),this.displayDate=t,this.view="day"}formatDate(e){let t=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),i=String(e.getDate()).padStart(2,"0");return`${t}-${r}-${i}`}isToday(e){let t=new Date;return e.getDate()===t.getDate()&&e.getMonth()===t.getMonth()&&e.getFullYear()===t.getFullYear()}isDateDisabled(e){let t=this.formatDate(e);return!!(this.min&&t<this.min||this.max&&t>this.max)}static styles=m`
    :host {
      display: inline-block;
      background-color: var(--md-sys-color-surface-container-high, #ece6f0);
      border-radius: 16px;
      overflow: hidden;
      /* width: 320px; */ /* Let it be sized by content or container */
    }

    .container {
      display: flex;
      flex-direction: column;
      width: 320px;
    }

    .header {
      padding: 16px 24px;
      color: var(--md-sys-color-on-surface-variant);
    }

    .subhead {
      font-size: 12px; /* label-medium */
      line-height: 16px;
      letter-spacing: 0.5px;
      font-weight: 500;
      color: var(--md-sys-color-on-surface-variant);
    }

    .headline {
      font-size: 32px; /* headline-large */
      line-height: 40px;
      color: var(--md-sys-color-on-surface);
      margin-top: 4px;
    }

    .content {
      padding: 0 12px 12px;
    }

    .controls {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 48px;
      margin-bottom: 8px;
    }

    .period-selector {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 8px;
      border-radius: 24px; /* Full */
      font-weight: 500;
      font-size: 14px; /* label-large */
      color: var(--md-sys-color-on-surface-variant);
    }

    .period-selector:hover {
      background-color: var(--md-sys-color-surface-variant); /* slightly darker */
    }

    .dropdown-icon {
      font-size: 18px;
      margin-left: 4px;
    }

    .arrows {
      display: flex;
    }

    .calendar {
      display: flex;
      flex-direction: column;
    }

    .weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      margin-bottom: 4px;
    }

    .weekday {
      text-align: center;
      font-size: 12px;
      color: var(--md-sys-color-on-surface-variant);
      width: 40px;
      height: 24px;
      line-height: 24px;
    }

    .days {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      row-gap: 4px;
    }

    .day {
      width: 40px;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 50%;
      cursor: pointer;
      font-size: 14px;
      color: var(--md-sys-color-on-surface);
      position: relative;
    }

    .day:hover {
      background-color: var(--md-sys-color-surface-variant);
    }

    .day.empty {
      pointer-events: none;
    }

    .day.disabled {
      color: var(--md-sys-color-on-surface-variant);
      opacity: 0.38;
      pointer-events: none;
    }

    .day.today {
      border: 1px solid var(--md-sys-color-primary);
      color: var(--md-sys-color-primary);
      box-sizing: border-box;
      line-height: 38px; /* adjust for border */
    }

    .day.selected {
      background-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
    }

    .day.selected:hover {
      background-color: var(--md-sys-color-primary); /* Keep it primary on hover if selected */
    }

    .year-list {
      height: 250px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .year {
      padding: 12px 24px;
      cursor: pointer;
      border-radius: 16px;
      font-size: 16px;
    }

    .year:hover {
      background-color: var(--md-sys-color-surface-variant);
    }

    .year.selected {
      background-color: var(--md-sys-color-primary);
      color: var(--md-sys-color-on-primary);
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      padding: 8px 12px;
      gap: 8px;
    }
  `};customElements.define("md-date-picker",Br)});var Fr,Ui=C(()=>{w();R();Fr=class extends b{static properties={value:{type:String,reflect:!0},format:{type:Number},view:{state:!0},period:{state:!0}};constructor(){super(),this.value="00:00",this.format=12,this.view="hour",this.period="AM"}updated(e){e.has("value")&&this.value&&this.syncFromValue()}syncFromValue(){if(!this.value)return;let[e,t]=this.value.split(":").map(Number);if(!(isNaN(e)||isNaN(t))&&this.format===12){this.period=e>=12?"PM":"AM";let r=e%12;r===0&&(r=12)}}get _parsedTime(){if(!this.value)return{h:0,m:0};let[e,t]=this.value.split(":").map(Number);return{h:isNaN(e)?0:e,m:isNaN(t)?0:t}}render(){return l` <div class="container">${this.renderHeader()} ${this.renderClock()} ${this.renderActions()}</div> `}renderHeader(){let{h:e,m:t}=this._parsedTime,r=e;this.format===12&&(r=e%12,r===0&&(r=12));let i=String(t).padStart(2,"0"),a={active:this.view==="hour"},s={active:this.view==="minute"},n=this.period==="AM",d=this.period==="PM";return l`
      <div class="header">
        <div class="time-display">
          <span class="time-part ${x(a)}" @click=${()=>this.view="hour"}>${r}</span>
          <span class="separator">:</span>
          <span class="time-part ${x(s)}" @click=${()=>this.view="minute"}
            >${i}</span
          >
        </div>
        ${this.format===12?l`
              <div class="period-selector">
                <div class="period ${n?"active":""}" @click=${()=>this.setPeriod("AM")}>AM</div>
                <div class="period ${d?"active":""}" @click=${()=>this.setPeriod("PM")}>PM</div>
              </div>
            `:c}
      </div>
    `}renderClock(){let e=this.view==="hour"?this.getHourNumbers():this.getMinuteNumbers(),t=this.getHandRotation();return l`
      <div
        class="clock-face"
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}>
        <div class="center-dot"></div>
        <div class="hand" style="transform: rotate(${t}deg)">
          <div class="hand-line"></div>
          <div class="hand-circle"></div>
        </div>
        ${e.map(r=>l`
            <div class="number ${r.selected?"selected":""}" style="left: ${r.x}px; top: ${r.y}px">${r.label}</div>
          `)}
      </div>
    `}getHourNumbers(){let{h:e}=this._parsedTime,t=100,r=128,i=[],a=this.format===12,s=12;for(let n=1;n<=12;n++){let d=(n*30-90)*(Math.PI/180),p=r+t*Math.cos(d),h=r+t*Math.sin(d),u=n;u===12&&!a&&(u=0);let v=!1;if(a){let f=e%12;f===0&&(f=12),f===n&&(v=!0)}i.push({label:n,x:p,y:h,selected:v})}return i}getMinuteNumbers(){let{m:e}=this._parsedTime,t=100,r=128,i=[];for(let a=0;a<12;a++){let s=a*5,n=(a*30-90)*(Math.PI/180),d=r+t*Math.cos(n),p=r+t*Math.sin(n),h=e===s;i.push({label:String(s).padStart(2,"0"),x:d,y:p,selected:h})}return i}getHandRotation(){let{h:e,m:t}=this._parsedTime;return this.view==="hour"?e%12*30:t*6}renderActions(){return l`
      <div class="actions">
        <slot name="actions"></slot>
      </div>
    `}setPeriod(e){if(this.period===e)return;this.period=e;let{h:t,m:r}=this._parsedTime;e==="AM"&&t>=12?t-=12:e==="PM"&&t<12&&(t+=12),this.updateValue(t,r)}updateValue(e,t){let r=`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}`;this.value=r,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}handlePointerDown(e){this._isDragging=!0;try{e.currentTarget?.setPointerCapture?.(e.pointerId)}catch{}this.setClockTimeFromEvent(e)}handlePointerMove(e){this._isDragging&&(e.preventDefault(),this.setClockTimeFromEvent(e))}handlePointerUp(e){if(this._isDragging){try{e.currentTarget?.releasePointerCapture?.(e.pointerId)}catch{}this._isDragging=!1,this.view==="hour"&&(this.view="minute")}}setClockTimeFromEvent(e){let t=this.shadowRoot.querySelector(".clock-face").getBoundingClientRect(),r=t.width/2,i=t.height/2,a=e.clientX-t.left-r,s=e.clientY-t.top-i,n=Math.atan2(s,a)*(180/Math.PI)+90;if(n<0&&(n+=360),this.view==="hour"){let d=Math.round(n/30);d===0&&(d=12),this.period==="PM"&&d!==12&&(d+=12),this.period==="AM"&&d===12&&(d=0);let{m:p}=this._parsedTime;this.updateValue(d,p)}else{let d=Math.round(n/6);d===60&&(d=0);let{h:p}=this._parsedTime;this.updateValue(p,d)}}static styles=m`
    :host {
      display: inline-block;
      background-color: var(--md-sys-color-surface-container-high, #ece6f0);
      border-radius: 28px;
      overflow: hidden;
      user-select: none;
    }

    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 320px; /* Standard width? */
      padding-bottom: 24px;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 24px 0;
      gap: 12px;
    }

    .time-display {
      display: flex;
      align-items: baseline;
      font-size: 57px; /* display-large */
      line-height: 64px;
      color: var(--md-sys-color-on-surface);
    }

    .time-part {
      cursor: pointer;
      border-radius: 8px;
      padding: 0 4px;
      background-color: transparent;
    }

    .time-part.active {
      background-color: var(--md-sys-color-primary-container, #eaddff);
      color: var(--md-sys-color-on-primary-container, #21005d);
    }

    .separator {
      margin: 0 4px;
    }

    .period-selector {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--md-sys-color-outline, #79747e);
      border-radius: 8px;
      overflow: hidden;
    }

    .period {
      padding: 8px 10px;
      font-size: 16px;
      cursor: pointer;
      color: var(--md-sys-color-on-surface-variant);
    }

    .period:hover {
      background-color: var(--md-sys-color-surface-variant);
    }

    .period.active {
      background-color: var(--md-sys-color-tertiary-container, #ffd8e4);
      color: var(--md-sys-color-on-tertiary-container, #31111d);
    }

    .clock-face {
      position: relative;
      width: 256px;
      height: 256px;
      background-color: var(--md-sys-color-surface-variant, #e7e0ec);
      border-radius: 50%;
      cursor: pointer;
      touch-action: none; /* Prevent scrolling while dragging */
    }

    .center-dot {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 10px;
      height: 10px;
      background-color: var(--md-sys-color-primary, #6750a4);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      z-index: 2;
    }

    .hand {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 2px;
      height: 100px; /* Radius */
      background-color: transparent;
      transform-origin: bottom center;
      /* Rotate from bottom center which is clock center */
      /* Note: height is radius. We need to position it so bottom is at center. */
      /* top: 50% - 100px = top position */
      margin-top: -100px;
      /* Actually simpler: wrapper 0 height at center? */
      pointer-events: none;
    }

    .hand-line {
      width: 2px;
      height: 100%;
      background-color: var(--md-sys-color-primary, #6750a4);
      margin: 0 auto;
    }

    .hand-circle {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background-color: var(--md-sys-color-primary, #6750a4);
      position: absolute;
      top: -24px; /* Center circle at tip */
      left: 50%;
      transform: translateX(-50%);
      opacity: 0.8; /* See number through it? M3 usually solid but behind text. */
      /* Actually in M3, the selected number is white text on primary circle. */
      /* The hand circle is the background for the selected number. */
      z-index: 1;
    }

    .number {
      position: absolute;
      width: 48px;
      height: 48px;
      line-height: 48px;
      text-align: center;
      transform: translate(-50%, -50%);
      font-size: 16px;
      color: var(--md-sys-color-on-surface);
      pointer-events: none;
      z-index: 3; /* Above hand circle */
    }

    .number.selected {
      color: var(--md-sys-color-on-primary, #ffffff);
    }

    .actions {
      display: none; /* Embedded doesn't enforce actions, dialog does */
    }
  `};customElements.define("md-time-picker",Fr)});var Hi={};Hr(Hi,{DateTimePickerDialog:()=>Dt});var Dt,Wi=C(()=>{w();qi();yt();Vi();Ui();Dt=class extends b{static properties={open:{type:Boolean,reflect:!0},value:{type:String,reflect:!0},type:{type:String,reflect:!0},min:{type:String},max:{type:String},format:{type:Number},_date:{state:!0},_time:{state:!0}};constructor(){super(),this.open=!1,this.value="",this.type="date",this.min="",this.max="",this.format=12,this._date="",this._time=""}updated(e){e.has("open")&&this.open?this.syncInternalState():e.has("value")&&!this.open&&this.syncInternalState()}syncInternalState(){if(this.type==="date")this._date=this.value||"";else if(this.type==="time")this._time=this.value||"00:00";else if(this.type==="datetime-local")if(this.value&&typeof this.value=="string"){let[e,t]=this.value.split("T");this._date=e||"",this._time=t||""}else this._date="",this._time=""}render(){return l`
      <md-dialog ?open=${this.open} @close=${this.handleClose} .quick=${!0} class="dialog">
        <div slot="headline">${this.getHeadline()}</div>
        <div slot="content" class="content">${this.renderPickers()}</div>
        <div slot="actions">
          <md-button @click=${this.cancel} color="text">Cancel</md-button>
          <md-button @click=${this.confirm} color="text">OK</md-button>
        </div>
      </md-dialog>
    `}getHeadline(){return this.type==="date"?"Select Date":this.type==="time"?"Select Time":"Select Date and Time"}renderPickers(){return this.type==="date"?l`<md-date-picker
        .value=${this._date}
        .min=${this.min}
        .max=${this.max}
        @change=${this.handleDateChange}
        hide-header></md-date-picker>`:this.type==="time"?l`<md-time-picker
        .value=${this._time}
        .format=${this.format}
        @change=${this.handleTimeChange}></md-time-picker>`:l`
      <div class="combined-pickers">
        <md-date-picker
          .value=${this._date}
          .min=${this.min}
          .max=${this.max}
          @change=${this.handleDateChange}
          hide-header></md-date-picker>
        <div class="separator"></div>
        <md-time-picker .value=${this._time} @change=${this.handleTimeChange}></md-time-picker>
      </div>
    `}handleDateChange(e){this._date=e.target.value,this.type==="date"?this.value=this._date:this.updateValue()}handleTimeChange(e){this._time=e.target.value,this.type==="time"?this.value=this._time:this.updateValue()}updateValue(){this.type==="datetime-local"&&this._date&&this._time&&(this.value=`${this._date}T${this._time}`)}confirm(){if(this.type==="datetime-local"){let e=this._date||this.renderRoot.querySelector("md-date-picker")?.value||"",t=this._time||this.renderRoot.querySelector("md-time-picker")?.value||"00:00";if(!e)return;this._date=e,this._time=t,this.value=`${e}T${t}`}else if(this.type==="date"){let e=this._date||this.renderRoot.querySelector("md-date-picker")?.value||"";e&&(this._date=e,this.value=e)}else if(this.type==="time"){let e=this._time||this.renderRoot.querySelector("md-time-picker")?.value||"00:00";this._time=e,this.value=e}this.open=!1,this.dispatchEvent(new Event("change",{bubbles:!0})),this.dispatchEvent(new Event("confirm",{bubbles:!0,composed:!0}))}cancel(){this.open=!1,this.dispatchEvent(new Event("cancel",{bubbles:!0,composed:!0}))}handleClose(){this.open=!1,this.dispatchEvent(new Event("close",{bubbles:!0,composed:!0}))}show(){this.open=!0}close(){this.open=!1}static styles=m`
    md-dialog {
      position: absolute;
      z-index: 1000;
      --md-dialog-container-max-width: 800px;
    }

    .combined-pickers {
      display: flex;
      flex-direction: column;
      gap: 24px;
      align-items: center;
      justify-content: center;
    }

    .separator {
      width: 100%;
      height: 1px;
      background-color: var(--md-sys-color-outline-variant, #cac4d0);
      display: block;
    }

    @media (min-width: 650px) {
      .combined-pickers {
        flex-direction: row;
        align-items: flex-start;
        flex-wrap: nowrap;
      }
      .separator {
        width: 1px;
        height: auto;
        align-self: stretch;
      }
    }
  `};customElements.define("md-datetime-picker-dialog",Dt)});yt();Ke();ne();w();var lr=class extends b{static properties={type:{type:String,reflect:!0}};constructor(){super(),this.type="outlined"}render(){return l`
      <md-elevation part="elevation"></md-elevation>
      <div class="background"></div>
      <slot></slot>
      <div class="outline ${this.type}"></div>
    `}static styles=[m`
      :host {
        border-radius: var(--_container-shape, 12px);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        position: relative;
        z-index: 0;
      }
      md-elevation,
      .background,
      .outline {
        border-radius: inherit;
        inset: 0;
        pointer-events: none;
        position: absolute;
      }
      .background {
        background: var(--_container-color);
        z-index: -1;
      }
      .outline {
        border: 1px solid rgba(0, 0, 0, 0);
        z-index: 1;
      }
      md-elevation {
        z-index: -1;
        --md-elevation-level: var(--_container-elevation);
        --md-elevation-shadow-color: var(--_container-shadow-color);
      }
      slot {
        border-radius: inherit;
      }

      .outline.outlined {
        border-color: var(--_outline-color);
        border-width: var(--_outline-width);
      }
    `,m`
      :host([type='elevated']) {
        --_container-color: var(--md-elevated-card-container-color, var(--md-sys-color-surface-container-low, #f7f2fa));
        --_container-elevation: var(--md-elevated-card-container-elevation, 1);
        --_container-shadow-color: var(--md-elevated-card-container-shadow-color, var(--md-sys-color-shadow, #000));
        --_container-shape: var(--md-elevated-card-container-shape, var(--md-sys-shape-corner-medium, 12px));
        filter: drop-shadow(0px 1px 2px var(--_container-shadow-color));
      }
      :host([type='elevated']:hover) {
        --_container-elevation: var(--md-elevated-card-hover-container-elevation, 2);
      }
      :host([type='elevated']:focus) {
        --_container-elevation: var(--md-elevated-card-focus-container-elevation, 1);
      }
      :host([type='elevated']:active) {
        --_container-elevation: var(--md-elevated-card-pressed-container-elevation, 1);
      }
    `,m`
      :host([type='filled']) {
        --_container-color: var(
          --md-filled-card-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_container-elevation: var(--md-filled-card-container-elevation, 0);
        --_container-shadow-color: var(--md-filled-card-container-shadow-color, var(--md-sys-color-shadow, #000));
        --_container-shape: var(--md-filled-card-container-shape, var(--md-sys-shape-corner-medium, 12px));
      }
    `,m`
      :host([type='outlined']) {
        --_container-color: var(--md-card-container-color, var(--md-sys-color-surface, #fef7ff));
        --_container-elevation: var(--md-card-container-elevation, 0);
        --_container-shadow-color: var(--md-card-container-shadow-color, var(--md-sys-color-shadow, #000));
        --_container-shape: var(--md-card-container-shape, var(--md-sys-shape-corner-medium, 12px));
        --_outline-color: var(--md-card-outline-color, var(--md-sys-color-outline-variant, #cac4d0));
        --_outline-width: var(--md-card-outline-width, 1px);
      }
    `]};customElements.define("md-card",lr);G();Q();w();R();H();ft();we();w();Y();var ce=Symbol("createValidator"),he=Symbol("getValidityAnchor"),dr=Symbol("privateValidator"),oe=Symbol("privateSyncValidity"),xt=Symbol("privateCustomValidationMessage");function Pe(o){var e;class t extends o{constructor(){super(...arguments),this[e]=""}get validity(){return this[oe](),this[I].validity}get validationMessage(){return this[oe](),this[I].validationMessage}get willValidate(){return this[oe](),this[I].willValidate}checkValidity(){return this[oe](),this[I].checkValidity()}reportValidity(){return this[oe](),this[I].reportValidity()}setCustomValidity(i){this[xt]=i,this[oe]()}requestUpdate(i,a,s){super.requestUpdate(i,a,s),this[oe]()}firstUpdated(i){super.firstUpdated(i),this[oe]()}[(e=xt,oe)](){if(!1)return;this[dr]||(this[dr]=this[ce]());let{validity:i,validationMessage:a}=this[dr].getValidity(),s=!!this[xt],n=this[xt]||a;this[I].setValidity({...i,customError:s},n,this[he]()??void 0)}[ce](){throw new Error("Implement [createValidator]")}[he](){throw new Error("Implement [getValidityAnchor]")}}return t}Y();Y();var X=Symbol("getFormValue"),_t=Symbol("getFormState");function pe(o){class e extends o{static properties={disabled:{type:Boolean,reflect:!0},name:{type:String}};get form(){return this[I].form}get labels(){return this[I].labels}get name(){return this.getAttribute("name")??""}set name(r){this.setAttribute("name",r)}get disabled(){return this.hasAttribute("disabled")}set disabled(r){this.toggleAttribute("disabled",r)}attributeChangedCallback(r,i,a){if(r==="name"||r==="disabled"){let s=r==="disabled"?i!==null:i;this.requestUpdate(r,s);return}super.attributeChangedCallback(r,i,a)}requestUpdate(r,i,a){super.requestUpdate(r,i,a),this[I].setFormValue(this[X](),this[_t]())}[X](){throw new Error("Implement [getFormValue]")}[_t](){return this[X]()}formDisabledCallback(r){this.disabled=r}}return e.formAssociated=!0,e}var ue=class{constructor(e){this.getCurrentState=e,this.currentValidity={validity:{},validationMessage:""}}getValidity(){let e=this.getCurrentState();if(!(!this.prevState||!this.equals(this.prevState,e)))return this.currentValidity;let{validity:r,validationMessage:i}=this.computeValidity(e);return this.prevState=this.copy(e),this.currentValidity={validationMessage:i,validity:{badInput:r.badInput,customError:r.customError,patternMismatch:r.patternMismatch,rangeOverflow:r.rangeOverflow,rangeUnderflow:r.rangeUnderflow,stepMismatch:r.stepMismatch,tooLong:r.tooLong,tooShort:r.tooShort,typeMismatch:r.typeMismatch,valueMissing:r.valueMissing}},this.currentValidity}};var wt=class extends ue{computeValidity(e){return this.checkboxControl||(this.checkboxControl=document.createElement("input"),this.checkboxControl.type="checkbox"),this.checkboxControl.checked=e.checked,this.checkboxControl.required=e.required,{validity:this.checkboxControl.validity,validationMessage:this.checkboxControl.validationMessage}}equals(e,t){return e.checked===t.checked&&e.required===t.required}copy({checked:e,required:t}){return{checked:e,required:t}}};var ko=Pe(pe(W(b))),Ye=class extends ko{static properties={selected:{type:Boolean},icons:{type:Boolean},showOnlySelectedIcon:{type:Boolean,attribute:"show-only-selected-icon"},required:{type:Boolean},value:{type:String}};constructor(){super(),this.selected=!1,this.icons=!1,this.showOnlySelectedIcon=!1,this.required=!1,this.value="on",this.addEventListener("click",e=>{!Ie(e)||!this.input||(this.focus(),Te(this.input))})}render(){return l`
      <div class="switch ${x(this.getRenderClasses())}">
        <input
          id="switch"
          class="touch"
          type="checkbox"
          role="switch"
          aria-label=${this.ariaLabel||c}
          ?checked=${this.selected}
          ?disabled=${this.disabled}
          ?required=${this.required}
          @input=${this.handleInput}
          @change=${this.handleChange} />

        <md-focus-ring part="focus-ring" for="switch"></md-focus-ring>
        <span class="track"> ${this.renderHandle()} </span>
      </div>
    `}getRenderClasses(){return{selected:this.selected,unselected:!this.selected,disabled:this.disabled}}renderHandle(){let e={"with-icon":this.showOnlySelectedIcon?this.selected:this.icons};return l`
      ${this.renderTouchTarget()}
      <span class="handle-container">
        <md-ripple for="switch" ?disabled="${this.disabled}"></md-ripple>
        <span class="handle ${x(e)}"> ${this.shouldShowIcons()?this.renderIcons():l``} </span>
      </span>
    `}renderIcons(){return l`
      <div class="icons">${this.renderOnIcon()} ${this.showOnlySelectedIcon?l``:this.renderOffIcon()}</div>
    `}renderOnIcon(){return l`
      <slot class="icon icon--on" name="on-icon">
        <svg viewBox="0 0 24 24">
          <path d="M9.55 18.2 3.65 12.3 5.275 10.675 9.55 14.95 18.725 5.775 20.35 7.4Z" />
        </svg>
      </slot>
    `}renderOffIcon(){return l`
      <slot class="icon icon--off" name="off-icon">
        <svg viewBox="0 0 24 24">
          <path
            d="M6.4 19.2 4.8 17.6 10.4 12 4.8 6.4 6.4 4.8 12 10.4 17.6 4.8 19.2 6.4 13.6 12 19.2 17.6 17.6 19.2 12 13.6Z" />
        </svg>
      </slot>
    `}renderTouchTarget(){return l`<span class="touch"></span>`}shouldShowIcons(){return this.icons||this.showOnlySelectedIcon}handleInput(e){let t=e.target;this.selected=t.checked}handleChange(e){V(this,e)}[X](){return this.selected?this.value:null}[_t](){return String(this.selected)}formResetCallback(){this.selected=this.hasAttribute("selected")}formStateRestoreCallback(e){this.selected=e==="true"}[ce](){return new wt(()=>({checked:this.selected,required:this.required}))}[he](){return this.input}static styles=[m`
      @layer styles, hcm;
      @layer styles {
        :host {
          display: inline-flex;
          outline: none;
          vertical-align: top;
          -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
          cursor: pointer;
        }
        :host([disabled]) {
          cursor: default;
        }
        :host([touch-target='wrapper']) {
          margin: max(0px, (48px - var(--md-switch-track-height, 32px))/2) 0px;
        }
        md-focus-ring {
          --md-focus-ring-shape-start-start: var(
            --md-switch-track-shape-start-start,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          --md-focus-ring-shape-start-end: var(
            --md-switch-track-shape-start-end,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          --md-focus-ring-shape-end-end: var(
            --md-switch-track-shape-end-end,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          --md-focus-ring-shape-end-start: var(
            --md-switch-track-shape-end-start,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
        }
        .switch {
          align-items: center;
          display: inline-flex;
          flex-shrink: 0;
          position: relative;
          width: var(--md-switch-track-width, 52px);
          height: var(--md-switch-track-height, 32px);
          border-start-start-radius: var(
            --md-switch-track-shape-start-start,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-start-end-radius: var(
            --md-switch-track-shape-start-end,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-end-end-radius: var(
            --md-switch-track-shape-end-end,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-end-start-radius: var(
            --md-switch-track-shape-end-start,
            var(--md-switch-track-shape, var(--md-sys-shape-corner-full, 9999px))
          );
        }
        input {
          appearance: none;
          height: 48px;
          outline: none;
          margin: 0;
          position: absolute;
          width: 100%;
          z-index: 1;
          cursor: inherit;
        }
        :host([touch-target='none']) input {
          display: none;
        }
      }
      @layer styles {
        .track {
          position: absolute;
          width: 100%;
          height: 100%;
          box-sizing: border-box;
          border-radius: inherit;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .track::before {
          content: '';
          display: flex;
          position: absolute;
          height: 100%;
          width: 100%;
          border-radius: inherit;
          box-sizing: border-box;
          transition-property: opacity, background-color;
          transition-timing-function: linear;
          transition-duration: 67ms;
        }
        .disabled .track {
          background-color: rgba(0, 0, 0, 0);
          border-color: rgba(0, 0, 0, 0);
        }
        .disabled .track::before,
        .disabled .track::after {
          transition: none;
          opacity: var(--md-switch-disabled-track-opacity, 0.12);
        }
        .disabled .track::before {
          background-clip: content-box;
        }
        .selected .track::before {
          background-color: var(--md-switch-selected-track-color, var(--md-sys-color-primary, #6750a4));
        }
        .selected:hover .track::before {
          background-color: var(--md-switch-selected-hover-track-color, var(--md-sys-color-primary, #6750a4));
        }
        .selected:focus-within .track::before {
          background-color: var(--md-switch-selected-focus-track-color, var(--md-sys-color-primary, #6750a4));
        }
        .selected:active .track::before {
          background-color: var(--md-switch-selected-pressed-track-color, var(--md-sys-color-primary, #6750a4));
        }
        .selected.disabled .track {
          background-clip: border-box;
        }
        .selected.disabled .track::before {
          background-color: var(--md-switch-disabled-selected-track-color, var(--md-sys-color-on-surface, #1d1b20));
        }
        .unselected .track::before {
          background-color: var(--md-switch-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
          border-color: var(--md-switch-track-outline-color, var(--md-sys-color-outline, #79747e));
          border-style: solid;
          border-width: var(--md-switch-track-outline-width, 2px);
        }
        .unselected:hover .track::before {
          background-color: var(--md-switch-hover-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
          border-color: var(--md-switch-hover-track-outline-color, var(--md-sys-color-outline, #79747e));
        }
        .unselected:focus-visible .track::before {
          background-color: var(--md-switch-focus-track-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
          border-color: var(--md-switch-focus-track-outline-color, var(--md-sys-color-outline, #79747e));
        }
        .unselected:active .track::before {
          background-color: var(
            --md-switch-pressed-track-color,
            var(--md-sys-color-surface-container-highest, #e6e0e9)
          );
          border-color: var(--md-switch-pressed-track-outline-color, var(--md-sys-color-outline, #79747e));
        }
        .unselected.disabled .track::before {
          background-color: var(
            --md-switch-disabled-track-color,
            var(--md-sys-color-surface-container-highest, #e6e0e9)
          );
          border-color: var(--md-switch-disabled-track-outline-color, var(--md-sys-color-on-surface, #1d1b20));
        }
      }
      @layer hcm {
        @media (forced-colors: active) {
          .selected .track::before {
            background: ButtonText;
            border-color: ButtonText;
          }
          .disabled .track::before {
            border-color: GrayText;
            opacity: 1;
          }
          .disabled.selected .track::before {
            background: GrayText;
          }
        }
      }
      @layer styles {
        .handle-container {
          display: flex;
          place-content: center;
          place-items: center;
          position: relative;
          transition: margin 300ms cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        .selected .handle-container {
          margin-inline-start: calc(var(--md-switch-track-width, 52px) - var(--md-switch-track-height, 32px));
        }
        .unselected .handle-container {
          margin-inline-end: calc(var(--md-switch-track-width, 52px) - var(--md-switch-track-height, 32px));
        }
        .disabled .handle-container {
          transition: none;
        }
        .handle {
          border-start-start-radius: var(
            --md-switch-handle-shape-start-start,
            var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-start-end-radius: var(
            --md-switch-handle-shape-start-end,
            var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-end-end-radius: var(
            --md-switch-handle-shape-end-end,
            var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          border-end-start-radius: var(
            --md-switch-handle-shape-end-start,
            var(--md-switch-handle-shape, var(--md-sys-shape-corner-full, 9999px))
          );
          height: var(--md-switch-handle-height, 16px);
          width: var(--md-switch-handle-width, 16px);
          transform-origin: center;
          transition-property: height, width;
          transition-duration: 250ms, 250ms;
          transition-timing-function: cubic-bezier(0.2, 0, 0, 1), cubic-bezier(0.2, 0, 0, 1);
          z-index: 0;
        }
        .handle::before {
          content: '';
          display: flex;
          inset: 0;
          position: absolute;
          border-radius: inherit;
          box-sizing: border-box;
          transition: background-color 67ms linear;
        }
        .disabled .handle,
        .disabled .handle::before {
          transition: none;
        }
        .selected .handle {
          height: var(--md-switch-selected-handle-height, 24px);
          width: var(--md-switch-selected-handle-width, 24px);
        }
        .handle.with-icon {
          height: var(--md-switch-with-icon-handle-height, 24px);
          width: var(--md-switch-with-icon-handle-width, 24px);
        }
        .selected:not(.disabled):active .handle,
        .unselected:not(.disabled):active .handle {
          height: var(--md-switch-pressed-handle-height, 28px);
          width: var(--md-switch-pressed-handle-width, 28px);
          transition-timing-function: linear;
          transition-duration: 100ms;
        }
        .selected .handle::before {
          background-color: var(--md-switch-selected-handle-color, var(--md-sys-color-on-primary, #fff));
        }
        .selected:hover .handle::before {
          background-color: var(
            --md-switch-selected-hover-handle-color,
            var(--md-sys-color-primary-container, #eaddff)
          );
        }
        .selected:focus-within .handle::before {
          background-color: var(
            --md-switch-selected-focus-handle-color,
            var(--md-sys-color-primary-container, #eaddff)
          );
        }
        .selected:active .handle::before {
          background-color: var(
            --md-switch-selected-pressed-handle-color,
            var(--md-sys-color-primary-container, #eaddff)
          );
        }
        .selected.disabled .handle::before {
          background-color: var(--md-switch-disabled-selected-handle-color, var(--md-sys-color-surface, #fef7ff));
          opacity: var(--md-switch-disabled-selected-handle-opacity, 1);
        }
        .unselected .handle::before {
          background-color: var(--md-switch-handle-color, var(--md-sys-color-outline, #79747e));
        }
        .unselected:hover .handle::before {
          background-color: var(--md-switch-hover-handle-color, var(--md-sys-color-on-surface-variant, #49454f));
        }
        .unselected:focus-within .handle::before {
          background-color: var(--md-switch-focus-handle-color, var(--md-sys-color-on-surface-variant, #49454f));
        }
        .unselected:active .handle::before {
          background-color: var(--md-switch-pressed-handle-color, var(--md-sys-color-on-surface-variant, #49454f));
        }
        .unselected.disabled .handle::before {
          background-color: var(--md-switch-disabled-handle-color, var(--md-sys-color-on-surface, #1d1b20));
          opacity: var(--md-switch-disabled-handle-opacity, 0.38);
        }
        md-ripple {
          border-radius: var(--md-switch-state-layer-shape, var(--md-sys-shape-corner-full, 9999px));
          height: var(--md-switch-state-layer-size, 40px);
          inset: unset;
          width: var(--md-switch-state-layer-size, 40px);
        }
        .selected md-ripple {
          --md-ripple-hover-color: var(
            --md-switch-selected-hover-state-layer-color,
            var(--md-sys-color-primary, #6750a4)
          );
          --md-ripple-pressed-color: var(
            --md-switch-selected-pressed-state-layer-color,
            var(--md-sys-color-primary, #6750a4)
          );
          --md-ripple-hover-opacity: var(--md-switch-selected-hover-state-layer-opacity, 0.08);
          --md-ripple-pressed-opacity: var(--md-switch-selected-pressed-state-layer-opacity, 0.12);
        }
        .unselected md-ripple {
          --md-ripple-hover-color: var(--md-switch-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));
          --md-ripple-pressed-color: var(
            --md-switch-pressed-state-layer-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --md-ripple-hover-opacity: var(--md-switch-hover-state-layer-opacity, 0.08);
          --md-ripple-pressed-opacity: var(--md-switch-pressed-state-layer-opacity, 0.12);
        }
      }
      @layer hcm {
        @media (forced-colors: active) {
          .unselected .handle::before {
            background: ButtonText;
          }
          .disabled .handle::before {
            opacity: 1;
          }
          .disabled.unselected .handle::before {
            background: GrayText;
          }
        }
      }
      @layer styles {
        .icons {
          position: relative;
          height: 100%;
          width: 100%;
        }
        .icon {
          position: absolute;
          inset: 0;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: center;
          fill: currentColor;
          transition:
            fill 67ms linear,
            opacity 33ms linear,
            transform 167ms cubic-bezier(0.2, 0, 0, 1);
          opacity: 0;
        }
        .disabled .icon {
          transition: none;
        }
        .selected .icon--on,
        .unselected .icon--off {
          opacity: 1;
        }
        .unselected .handle:not(.with-icon) .icon--on {
          transform: rotate(-45deg);
        }
        .icon--off {
          width: var(--md-switch-icon-size, 16px);
          height: var(--md-switch-icon-size, 16px);
          color: var(--md-switch-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .unselected:hover .icon--off {
          color: var(--md-switch-hover-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .unselected:focus-within .icon--off {
          color: var(--md-switch-focus-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .unselected:active .icon--off {
          color: var(--md-switch-pressed-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
        }
        .unselected.disabled .icon--off {
          color: var(--md-switch-disabled-icon-color, var(--md-sys-color-surface-container-highest, #e6e0e9));
          opacity: var(--md-switch-disabled-icon-opacity, 0.38);
        }
        .icon--on {
          width: var(--md-switch-selected-icon-size, 16px);
          height: var(--md-switch-selected-icon-size, 16px);
          color: var(--md-switch-selected-icon-color, var(--md-sys-color-on-primary-container, #21005d));
        }
        .selected:hover .icon--on {
          color: var(--md-switch-selected-hover-icon-color, var(--md-sys-color-on-primary-container, #21005d));
        }
        .selected:focus-within .icon--on {
          color: var(--md-switch-selected-focus-icon-color, var(--md-sys-color-on-primary-container, #21005d));
        }
        .selected:active .icon--on {
          color: var(--md-switch-selected-pressed-icon-color, var(--md-sys-color-on-primary-container, #21005d));
        }
        .selected.disabled .icon--on {
          color: var(--md-switch-disabled-selected-icon-color, var(--md-sys-color-on-surface, #1d1b20));
          opacity: var(--md-switch-disabled-selected-icon-opacity, 0.38);
        }
      }
      @layer hcm {
        @media (forced-colors: active) {
          .icon--off {
            fill: Canvas;
          }
          .icon--on {
            fill: ButtonText;
          }
          .disabled.unselected .icon--off,
          .disabled.selected .icon--on {
            opacity: 1;
          }
          .disabled .icon--on {
            fill: GrayText;
          }
        }
      }
    `]};T(Ye);Ye.shadowRootOptions={mode:"open",delegatesFocus:!0};customElements.define("md-switch",Ye);ne();G();Q();w();R();ie();gt();var Ei="important",Eo=" !"+Ei,F=Re(class extends le{constructor(o){if(super(o),o.type!==j.ATTRIBUTE||o.name!=="style"||o.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((e,t)=>{let r=o[t];return r==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(o,[e]){let{style:t}=o.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?t.removeProperty(r):t[r]=null);for(let r in e){let i=e[r];if(i!=null){this.ft.add(r);let a=typeof i=="string"&&i.endsWith(Eo);r.includes("-")||a?t.setProperty(r,a?i.slice(0,-11):i,a?Ei:""):t[r]=i}}return M}});H();ft();we();Y();var Ao=pe(W(b)),Ge=class extends Ao{static properties={min:{type:Number},max:{type:Number},value:{type:Number},valueStart:{type:Number,attribute:"value-start"},valueEnd:{type:Number,attribute:"value-end"},valueLabel:{type:String,attribute:"value-label"},valueLabelStart:{type:String,attribute:"value-label-start"},valueLabelEnd:{type:String,attribute:"value-label-end"},ariaLabelStart:{type:String,attribute:"aria-label-start"},ariaValueTextStart:{type:String,attribute:"aria-valuetext-start"},ariaLabelEnd:{type:String,attribute:"aria-label-end"},ariaValueTextEnd:{type:String,attribute:"aria-valuetext-end"},step:{type:Number},ticks:{type:Boolean},labeled:{type:Boolean},range:{type:Boolean}};get nameStart(){return this.getAttribute("name-start")??this.name}set nameStart(e){this.setAttribute("name-start",e)}get nameEnd(){return this.getAttribute("name-end")??this.nameStart}set nameEnd(e){this.setAttribute("name-end",e)}get inputStart(){return this.renderRoot?.querySelector("input.start")}get handleStart(){return this.renderRoot?.querySelector(".handle.start")}get inputEnd(){return this.renderRoot?.querySelector("input.end")}get handleEnd(){return this.renderRoot?.querySelector(".handle.end")}get rippleStart(){return queryAsync(this,"md-ripple.start")}get rippleEnd(){return queryAsync(this,"md-ripple.end")}get renderAriaLabelStart(){let{ariaLabel:e}=this;return this.ariaLabelStart||e&&`${e} start`||this.valueLabelStart||String(this.valueStart)}get renderAriaValueTextStart(){return this.ariaValueTextStart||this.valueLabelStart||String(this.valueStart)}get renderAriaLabelEnd(){let{ariaLabel:e}=this;return this.range?this.ariaLabelEnd||e&&`${e} end`||this.valueLabelEnd||String(this.valueEnd):e||this.valueLabel||String(this.value)}get renderAriaValueTextEnd(){if(this.range)return this.ariaValueTextEnd||this.valueLabelEnd||String(this.valueEnd);let{ariaValueText:e}=this;return e||this.valueLabel||String(this.value)}constructor(){super(),this.min=0,this.max=100,this.valueLabel="",this.valueLabelStart="",this.valueLabelEnd="",this.ariaLabelStart="",this.ariaValueTextStart="",this.ariaLabelEnd="",this.ariaValueTextEnd="",this.step=1,this.ticks=!1,this.labeled=!1,this.range=!1,this.handleStartHover=!1,this.handleEndHover=!1,this.startOnTop=!1,this.handlesOverlapping=!1,this.ripplePointerId=1,this.isRedispatchingEvent=!1,this.addEventListener("click",e=>{!Ie(e)||!this.inputEnd||(this.focus(),Te(this.inputEnd))})}focus(){this.inputEnd?.focus()}willUpdate(e){this.renderValueStart=e.has("valueStart")?this.valueStart:this.inputStart?.valueAsNumber;let t=e.has("valueEnd")&&this.range||e.has("value");this.renderValueEnd=t?this.range?this.valueEnd:this.value:this.inputEnd?.valueAsNumber,e.get("handleStartHover")!==void 0?this.toggleRippleHover(this.rippleStart,this.handleStartHover):e.get("handleEndHover")!==void 0&&this.toggleRippleHover(this.rippleEnd,this.handleEndHover)}updated(e){if(this.range&&(this.renderValueStart=this.inputStart.valueAsNumber),this.renderValueEnd=this.inputEnd.valueAsNumber,this.range){let t=(this.max-this.min)/3;if(this.valueStart===void 0){this.inputStart.valueAsNumber=this.min+t;let r=this.inputStart.valueAsNumber;this.valueStart=this.renderValueStart=r}if(this.valueEnd===void 0){this.inputEnd.valueAsNumber=this.min+2*t;let r=this.inputEnd.valueAsNumber;this.valueEnd=this.renderValueEnd=r}}else this.value??(this.value=this.renderValueEnd);if(e.has("range")||e.has("renderValueStart")||e.has("renderValueEnd")||this.isUpdatePending){let t=this.handleStart?.querySelector(".handleNub"),r=this.handleEnd?.querySelector(".handleNub");this.handlesOverlapping=Co(t,r)}this.performUpdate()}render(){let e=this.step===0?1:this.step,t=Math.max(this.max-this.min,e),r=this.range?((this.renderValueStart??this.min)-this.min)/t:0,i=((this.renderValueEnd??this.min)-this.min)/t,a={"--_start-fraction":String(r),"--_end-fraction":String(i),"--_tick-count":String(t/e)},s={ranged:this.range},n=this.valueLabelStart||String(this.renderValueStart),d=(this.range?this.valueLabelEnd:this.valueLabel)||String(this.renderValueEnd),p={start:!0,value:this.renderValueStart,ariaLabel:this.renderAriaLabelStart,ariaValueText:this.renderAriaValueTextStart,ariaMin:this.min,ariaMax:this.valueEnd??this.max},h={start:!1,value:this.renderValueEnd,ariaLabel:this.renderAriaLabelEnd,ariaValueText:this.renderAriaValueTextEnd,ariaMin:this.range?this.valueStart??this.min:this.min,ariaMax:this.max},u={start:!0,hover:this.handleStartHover,label:n},v={start:!1,hover:this.handleEndHover,label:d},f={hover:this.handleStartHover||this.handleEndHover};return l` <div class="container ${x(s)}" style=${F(a)}>
      ${this.range?this.renderInput(p):c} ${this.renderInput(h)}
      ${this.renderTrack()}
      <div class="handleContainerPadded">
        <div class="handleContainerBlock">
          <div class="handleContainer ${x(f)}">
            ${this.range?this.renderHandle(u):c} ${this.renderHandle(v)}
          </div>
        </div>
      </div>
    </div>`}renderTrack(){return l`
      <div class="track"></div>
      ${this.ticks?l`<div class="tickmarks"></div>`:c}
    `}renderLabel(e){return l`<div class="label" aria-hidden="true">
      <span class="labelContent" part="label">${e}</span>
    </div>`}renderHandle({start:e,hover:t,label:r}){let i=!this.disabled&&e===this.startOnTop,a=!this.disabled&&this.handlesOverlapping,s=e?"start":"end";return l`<div
      class="handle ${x({[s]:!0,hover:t,onTop:i,isOverlapping:a})}">
      <md-focus-ring part="focus-ring" for=${s}></md-focus-ring>
      <md-ripple for=${s} class=${s} ?disabled=${this.disabled}></md-ripple>
      <div class="handleNub">
        <md-elevation part="elevation"></md-elevation>
      </div>
      ${this.labeled?this.renderLabel(r):c}
    </div>`}renderInput({start:e,value:t,ariaLabel:r,ariaValueText:i,ariaMin:a,ariaMax:s}){let n=e?"start":"end";return l`<input
      type="range"
      class="${x({start:e,end:!e})}"
      @focus=${this.handleFocus}
      @pointerdown=${this.handleDown}
      @pointerup=${this.handleUp}
      @pointerenter=${this.handleEnter}
      @pointermove=${this.handleMove}
      @pointerleave=${this.handleLeave}
      @keydown=${this.handleKeydown}
      @keyup=${this.handleKeyup}
      @input=${this.handleInput}
      @change=${this.handleChange}
      id=${n}
      .disabled=${this.disabled}
      .min=${String(this.min)}
      aria-valuemin=${a}
      .max=${String(this.max)}
      aria-valuemax=${s}
      .step=${String(this.step)}
      .value=${String(t)}
      .tabIndex=${e?1:0}
      aria-label=${r||c}
      aria-valuetext=${i} />`}async toggleRippleHover(e,t){let r=await e;r&&(t?r.handlePointerenter(new PointerEvent("pointerenter",{isPrimary:!0,pointerId:this.ripplePointerId})):r.handlePointerleave(new PointerEvent("pointerleave",{isPrimary:!0,pointerId:this.ripplePointerId})))}handleFocus(e){this.updateOnTop(e.target)}startAction(e){let t=e.target,r=t===this.inputStart?this.inputEnd:this.inputStart;this.action={canFlip:e.type==="pointerdown",flipped:!1,target:t,fixed:r,values:new Map([[t,t.valueAsNumber],[r,r?.valueAsNumber]])}}finishAction(e){this.action=void 0}handleKeydown(e){this.startAction(e)}handleKeyup(e){this.finishAction(e)}handleDown(e){this.startAction(e),this.ripplePointerId=e.pointerId;let t=e.target===this.inputStart;this.handleStartHover=!this.disabled&&t&&!!this.handleStart,this.handleEndHover=!this.disabled&&!t&&!!this.handleEnd}async handleUp(e){if(!this.action)return;let{target:t,values:r,flipped:i}=this.action;await new Promise(requestAnimationFrame),t!==void 0&&(t.focus(),i&&t.valueAsNumber!==r.get(t)&&t.dispatchEvent(new Event("change",{bubbles:!0}))),this.finishAction(e)}handleMove(e){this.handleStartHover=!this.disabled&&Ai(e,this.handleStart),this.handleEndHover=!this.disabled&&Ai(e,this.handleEnd)}handleEnter(e){this.handleMove(e)}handleLeave(){this.handleStartHover=!1,this.handleEndHover=!1}updateOnTop(e){this.startOnTop=e.classList.contains("start")}needsClamping(){if(!this.action)return!1;let{target:e,fixed:t}=this.action;return e===this.inputStart?e.valueAsNumber>t.valueAsNumber:e.valueAsNumber<t.valueAsNumber}isActionFlipped(){let{action:e}=this;if(!e)return!1;let{target:t,fixed:r,values:i}=e;return e.canFlip&&i.get(t)===i.get(r)&&this.needsClamping()&&(e.canFlip=!1,e.flipped=!0,e.target=r,e.fixed=t),e.flipped}flipAction(){if(!this.action)return!1;let{target:e,fixed:t,values:r}=this.action,i=e.valueAsNumber!==t.valueAsNumber;return e.valueAsNumber=t.valueAsNumber,t.valueAsNumber=r.get(t),i}clampAction(){if(!this.needsClamping()||!this.action)return!1;let{target:e,fixed:t}=this.action;return e.valueAsNumber=t.valueAsNumber,!0}handleInput(e){if(this.isRedispatchingEvent)return;let t=!1,r=!1;this.range&&(this.isActionFlipped()&&(t=!0,r=this.flipAction()),this.clampAction()&&(t=!0,r=!1));let i=e.target;this.updateOnTop(i),this.range?(this.valueStart=this.inputStart.valueAsNumber,this.valueEnd=this.inputEnd.valueAsNumber):this.value=this.inputEnd.valueAsNumber,t&&e.stopPropagation(),r&&(this.isRedispatchingEvent=!0,V(i,e),this.isRedispatchingEvent=!1)}handleChange(e){let t=e.target,{target:r,values:i}=this.action??{};r&&r.valueAsNumber===i.get(t)||V(this,e),this.finishAction(e)}[X](){if(this.range){let e=new FormData;return e.append(this.nameStart,String(this.valueStart)),e.append(this.nameEnd,String(this.valueEnd)),e}return String(this.value)}formResetCallback(){if(this.range){let t=this.getAttribute("value-start");this.valueStart=t!==null?Number(t):void 0;let r=this.getAttribute("value-end");this.valueEnd=r!==null?Number(r):void 0;return}let e=this.getAttribute("value");this.value=e!==null?Number(e):void 0}formStateRestoreCallback(e){if(Array.isArray(e)){let[[,t],[,r]]=e;this.valueStart=Number(t),this.valueEnd=Number(r),this.range=!0;return}this.value=Number(e),this.range=!1}static styles=[m`
      :host {
        --_active-track-color: var(--md-slider-active-track-color, var(--md-sys-color-primary, #6750a4));
        --_active-track-height: var(--md-slider-active-track-height, 4px);
        --_active-track-shape: var(--md-slider-active-track-shape, var(--md-sys-shape-corner-full, 9999px));
        --_disabled-active-track-color: var(
          --md-slider-disabled-active-track-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-active-track-opacity: var(--md-slider-disabled-active-track-opacity, 0.38);
        --_disabled-handle-color: var(--md-slider-disabled-handle-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-handle-elevation: var(--md-slider-disabled-handle-elevation, 0);
        --_disabled-inactive-track-color: var(
          --md-slider-disabled-inactive-track-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-inactive-track-opacity: var(--md-slider-disabled-inactive-track-opacity, 0.12);
        --_focus-handle-color: var(--md-slider-focus-handle-color, var(--md-sys-color-primary, #6750a4));
        --_handle-color: var(--md-slider-handle-color, var(--md-sys-color-primary, #6750a4));
        --_handle-elevation: var(--md-slider-handle-elevation, 1);
        --_handle-height: var(--md-slider-handle-height, 20px);
        --_handle-shadow-color: var(--md-slider-handle-shadow-color, var(--md-sys-color-shadow, #000));
        --_handle-shape: var(--md-slider-handle-shape, var(--md-sys-shape-corner-full, 9999px));
        --_handle-width: var(--md-slider-handle-width, 20px);
        --_hover-handle-color: var(--md-slider-hover-handle-color, var(--md-sys-color-primary, #6750a4));
        --_hover-state-layer-color: var(--md-slider-hover-state-layer-color, var(--md-sys-color-primary, #6750a4));
        --_hover-state-layer-opacity: var(--md-slider-hover-state-layer-opacity, 0.08);
        --_inactive-track-color: var(
          --md-slider-inactive-track-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_inactive-track-height: var(--md-slider-inactive-track-height, 4px);
        --_inactive-track-shape: var(--md-slider-inactive-track-shape, var(--md-sys-shape-corner-full, 9999px));
        --_label-container-color: var(--md-slider-label-container-color, var(--md-sys-color-primary, #6750a4));
        --_label-container-height: var(--md-slider-label-container-height, 28px);
        --_pressed-handle-color: var(--md-slider-pressed-handle-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-state-layer-color: var(--md-slider-pressed-state-layer-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-state-layer-opacity: var(--md-slider-pressed-state-layer-opacity, 0.12);
        --_state-layer-size: var(--md-slider-state-layer-size, 40px);
        --_with-overlap-handle-outline-color: var(
          --md-slider-with-overlap-handle-outline-color,
          var(--md-sys-color-on-primary, #fff)
        );
        --_with-overlap-handle-outline-width: var(--md-slider-with-overlap-handle-outline-width, 1px);
        --_with-tick-marks-active-container-color: var(
          --md-slider-with-tick-marks-active-container-color,
          var(--md-sys-color-on-primary, #fff)
        );
        --_with-tick-marks-container-size: var(--md-slider-with-tick-marks-container-size, 2px);
        --_with-tick-marks-disabled-container-color: var(
          --md-slider-with-tick-marks-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_with-tick-marks-inactive-container-color: var(
          --md-slider-with-tick-marks-inactive-container-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_label-text-color: var(--md-slider-label-text-color, var(--md-sys-color-on-primary, #fff));
        --_label-text-font: var(
          --md-slider-label-text-font,
          var(--md-sys-typescale-label-medium-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-slider-label-text-line-height,
          var(--md-sys-typescale-label-medium-line-height, 1rem)
        );
        --_label-text-size: var(--md-slider-label-text-size, var(--md-sys-typescale-label-medium-size, 0.75rem));
        --_label-text-weight: var(
          --md-slider-label-text-weight,
          var(--md-sys-typescale-label-medium-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_start-fraction: 0;
        --_end-fraction: 0;
        --_tick-count: 0;
        display: inline-flex;
        vertical-align: middle;
        min-inline-size: 200px;
        --md-elevation-level: var(--_handle-elevation);
        --md-elevation-shadow-color: var(--_handle-shadow-color);
      }
      md-focus-ring {
        height: 48px;
        inset: unset;
        width: 48px;
      }
      md-elevation {
        transition-duration: 250ms;
      }
      @media (prefers-reduced-motion) {
        .label {
          transition-duration: 0;
        }
      }
      :host([disabled]) {
        opacity: var(--_disabled-active-track-opacity);
        --md-elevation-level: var(--_disabled-handle-elevation);
      }
      .container {
        flex: 1;
        display: flex;
        align-items: center;
        position: relative;
        block-size: var(--_state-layer-size);
        pointer-events: none;
        touch-action: none;
      }
      .track,
      .tickmarks {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
      }
      .track::before,
      .tickmarks::before,
      .track::after,
      .tickmarks::after {
        position: absolute;
        content: '';
        inset-inline-start: calc(var(--_state-layer-size) / 2 - var(--_with-tick-marks-container-size));
        inset-inline-end: calc(var(--_state-layer-size) / 2 - var(--_with-tick-marks-container-size));
        background-size: calc((100% - var(--_with-tick-marks-container-size) * 2) / var(--_tick-count)) 100%;
      }
      .track::before,
      .tickmarks::before {
        block-size: var(--_inactive-track-height);
        border-radius: var(--_inactive-track-shape);
      }
      .track::before {
        background: var(--_inactive-track-color);
      }
      .tickmarks::before {
        background-image: radial-gradient(
          circle at var(--_with-tick-marks-container-size) center,
          var(--_with-tick-marks-inactive-container-color) 0,
          var(--_with-tick-marks-inactive-container-color) calc(var(--_with-tick-marks-container-size) / 2),
          transparent calc(var(--_with-tick-marks-container-size) / 2)
        );
      }
      :host([disabled]) .track::before {
        opacity: calc(1 / var(--_disabled-active-track-opacity) * var(--_disabled-inactive-track-opacity));
        background: var(--_disabled-inactive-track-color);
      }
      .track::after,
      .tickmarks::after {
        block-size: var(--_active-track-height);
        border-radius: var(--_active-track-shape);
        clip-path: inset(
          0
            calc(
              var(--_with-tick-marks-container-size) * min((1 - var(--_end-fraction)) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * (1 - var(--_end-fraction))
            )
            0
            calc(
              var(--_with-tick-marks-container-size) * min(var(--_start-fraction) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * var(--_start-fraction)
            )
        );
      }
      .track::after {
        background: var(--_active-track-color);
      }
      .tickmarks::after {
        background-image: radial-gradient(
          circle at var(--_with-tick-marks-container-size) center,
          var(--_with-tick-marks-active-container-color) 0,
          var(--_with-tick-marks-active-container-color) calc(var(--_with-tick-marks-container-size) / 2),
          transparent calc(var(--_with-tick-marks-container-size) / 2)
        );
      }
      .track:dir(rtl)::after {
        clip-path: inset(
          0
            calc(
              var(--_with-tick-marks-container-size) * min(var(--_start-fraction) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * var(--_start-fraction)
            )
            0
            calc(
              var(--_with-tick-marks-container-size) * min((1 - var(--_end-fraction)) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * (1 - var(--_end-fraction))
            )
        );
      }
      .tickmarks:dir(rtl)::after {
        clip-path: inset(
          0
            calc(
              var(--_with-tick-marks-container-size) * min(var(--_start-fraction) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * var(--_start-fraction)
            )
            0
            calc(
              var(--_with-tick-marks-container-size) * min((1 - var(--_end-fraction)) * 1000000000, 1) +
                (100% - var(--_with-tick-marks-container-size) * 2) * (1 - var(--_end-fraction))
            )
        );
      }
      :host([disabled]) .track::after {
        background: var(--_disabled-active-track-color);
      }
      :host([disabled]) .tickmarks::before {
        background-image: radial-gradient(
          circle at var(--_with-tick-marks-container-size) center,
          var(--_with-tick-marks-disabled-container-color) 0,
          var(--_with-tick-marks-disabled-container-color) calc(var(--_with-tick-marks-container-size) / 2),
          transparent calc(var(--_with-tick-marks-container-size) / 2)
        );
      }
      .handleContainerPadded {
        position: relative;
        block-size: 100%;
        inline-size: 100%;
        padding-inline: calc(var(--_state-layer-size) / 2);
      }
      .handleContainerBlock {
        position: relative;
        block-size: 100%;
        inline-size: 100%;
      }
      .handleContainer {
        position: absolute;
        inset-block-start: 0;
        inset-block-end: 0;
        inset-inline-start: calc(100% * var(--_start-fraction));
        inline-size: calc(100% * (var(--_end-fraction) - var(--_start-fraction)));
      }
      .handle {
        position: absolute;
        block-size: var(--_state-layer-size);
        inline-size: var(--_state-layer-size);
        border-radius: var(--_handle-shape);
        display: flex;
        place-content: center;
        place-items: center;
      }
      .handleNub {
        position: absolute;
        height: var(--_handle-height);
        width: var(--_handle-width);
        border-radius: var(--_handle-shape);
        background: var(--_handle-color);
      }
      :host([disabled]) .handleNub {
        background: var(--_disabled-handle-color);
      }
      input.end:focus ~ .handleContainerPadded .handle.end > .handleNub,
      input.start:focus ~ .handleContainerPadded .handle.start > .handleNub {
        background: var(--_focus-handle-color);
      }
      .container > .handleContainerPadded .handle.hover > .handleNub {
        background: var(--_hover-handle-color);
      }
      :host(:not([disabled])) input.end:active ~ .handleContainerPadded .handle.end > .handleNub,
      :host(:not([disabled])) input.start:active ~ .handleContainerPadded .handle.start > .handleNub {
        background: var(--_pressed-handle-color);
      }
      .onTop.isOverlapping .label,
      .onTop.isOverlapping .label::before {
        outline: var(--_with-overlap-handle-outline-color) solid var(--_with-overlap-handle-outline-width);
      }
      .onTop.isOverlapping .handleNub {
        border: var(--_with-overlap-handle-outline-color) solid var(--_with-overlap-handle-outline-width);
      }
      .handle.start {
        inset-inline-start: calc(0px - var(--_state-layer-size) / 2);
      }
      .handle.end {
        inset-inline-end: calc(0px - var(--_state-layer-size) / 2);
      }
      .label {
        position: absolute;
        box-sizing: border-box;
        display: flex;
        padding: 4px;
        place-content: center;
        place-items: center;
        border-radius: var(--md-sys-shape-corner-full, 9999px);
        color: var(--_label-text-color);
        font-family: var(--_label-text-font);
        font-size: var(--_label-text-size);
        line-height: var(--_label-text-line-height);
        font-weight: var(--_label-text-weight);
        inset-block-end: 100%;
        min-inline-size: var(--_label-container-height);
        min-block-size: var(--_label-container-height);
        background: var(--_label-container-color);
        transition: transform 100ms cubic-bezier(0.2, 0, 0, 1);
        transform-origin: center bottom;
        transform: scale(0);
      }
      :host(:focus-within) .label,
      .handleContainer.hover .label,
      :where(:has(input:active)) .label {
        transform: scale(1);
      }
      .label::before,
      .label::after {
        position: absolute;
        display: block;
        content: '';
        background: inherit;
      }
      .label::before {
        inline-size: calc(var(--_label-container-height) / 2);
        block-size: calc(var(--_label-container-height) / 2);
        bottom: calc(var(--_label-container-height) / -10);
        transform: rotate(45deg);
      }
      .label::after {
        inset: 0px;
        border-radius: inherit;
      }
      .labelContent {
        z-index: 1;
      }
      input[type='range'] {
        opacity: 0;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        position: absolute;
        box-sizing: border-box;
        height: 100%;
        width: 100%;
        margin: 0;
        background: rgba(0, 0, 0, 0);
        cursor: pointer;
        pointer-events: auto;
        appearance: none;
      }
      input[type='range']:focus {
        outline: none;
      }
      ::-webkit-slider-runnable-track {
        -webkit-appearance: none;
      }
      ::-moz-range-track {
        appearance: none;
      }
      ::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        block-size: var(--_handle-height);
        inline-size: var(--_handle-width);
        opacity: 0;
        z-index: 2;
      }
      input.end::-webkit-slider-thumb {
        --_track-and-knob-padding: calc((var(--_state-layer-size) - var(--_handle-width)) / 2);
        --_x-translate: calc(
          var(--_track-and-knob-padding) - 2 * var(--_end-fraction) * var(--_track-and-knob-padding)
        );
        transform: translateX(var(--_x-translate));
      }
      input.end:dir(rtl)::-webkit-slider-thumb {
        transform: translateX(calc(-1 * var(--_x-translate)));
      }
      input.start::-webkit-slider-thumb {
        --_track-and-knob-padding: calc((var(--_state-layer-size) - var(--_handle-width)) / 2);
        --_x-translate: calc(
          var(--_track-and-knob-padding) - 2 * var(--_start-fraction) * var(--_track-and-knob-padding)
        );
        transform: translateX(var(--_x-translate));
      }
      input.start:dir(rtl)::-webkit-slider-thumb {
        transform: translateX(calc(-1 * var(--_x-translate)));
      }
      ::-moz-range-thumb {
        appearance: none;
        block-size: var(--_state-layer-size);
        inline-size: var(--_state-layer-size);
        transform: scaleX(0);
        opacity: 0;
        z-index: 2;
      }
      .ranged input.start {
        clip-path: inset(
          0
            calc(
              100% -
                (
                  var(--_state-layer-size) / 2 + (100% - var(--_state-layer-size)) *
                    (var(--_start-fraction) + (var(--_end-fraction) - var(--_start-fraction)) / 2)
                )
            )
            0 0
        );
      }
      .ranged input.start:dir(rtl) {
        clip-path: inset(
          0 0 0
            calc(
              100% -
                (
                  var(--_state-layer-size) / 2 + (100% - var(--_state-layer-size)) *
                    (var(--_start-fraction) + (var(--_end-fraction) - var(--_start-fraction)) / 2)
                )
            )
        );
      }
      .ranged input.end {
        clip-path: inset(
          0 0 0
            calc(
              var(--_state-layer-size) / 2 + (100% - var(--_state-layer-size)) *
                (var(--_start-fraction) + (var(--_end-fraction) - var(--_start-fraction)) / 2)
            )
        );
      }
      .ranged input.end:dir(rtl) {
        clip-path: inset(
          0
            calc(
              var(--_state-layer-size) / 2 + (100% - var(--_state-layer-size)) *
                (var(--_start-fraction) + (var(--_end-fraction) - var(--_start-fraction)) / 2)
            )
            0 0
        );
      }
      .onTop {
        z-index: 1;
      }
      .handle {
        --md-ripple-hover-color: var(--_hover-state-layer-color);
        --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
        --md-ripple-pressed-color: var(--_pressed-state-layer-color);
        --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
      }
      md-ripple {
        border-radius: 50%;
        height: var(--_state-layer-size);
        width: var(--_state-layer-size);
      }
    `,m`
      @media (forced-colors: active) {
        :host {
          --md-slider-active-track-color: CanvasText;
          --md-slider-disabled-active-track-color: GrayText;
          --md-slider-disabled-active-track-opacity: 1;
          --md-slider-disabled-handle-color: GrayText;
          --md-slider-disabled-inactive-track-color: GrayText;
          --md-slider-disabled-inactive-track-opacity: 1;
          --md-slider-focus-handle-color: CanvasText;
          --md-slider-handle-color: CanvasText;
          --md-slider-handle-shadow-color: Canvas;
          --md-slider-hover-handle-color: CanvasText;
          --md-slider-hover-state-layer-color: Canvas;
          --md-slider-hover-state-layer-opacity: 1;
          --md-slider-inactive-track-color: Canvas;
          --md-slider-label-container-color: Canvas;
          --md-slider-label-text-color: CanvasText;
          --md-slider-pressed-handle-color: CanvasText;
          --md-slider-pressed-state-layer-color: Canvas;
          --md-slider-pressed-state-layer-opacity: 1;
          --md-slider-with-overlap-handle-outline-color: CanvasText;
        }
        .label,
        .label::before {
          border: var(--_with-overlap-handle-outline-color) solid var(--_with-overlap-handle-outline-width);
        }
        :host(:not([disabled])) .track::before {
          border: 1px solid var(--_active-track-color);
        }
        .tickmarks::before {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='CanvasText'%3E%3Ccircle cx='2' cy='2'  r='1'/%3E%3C/svg%3E");
        }
        .tickmarks::after {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='Canvas'%3E%3Ccircle cx='2' cy='2' r='1'/%3E%3C/svg%3E");
        }
        :host([disabled]) .tickmarks::before {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='Canvas'%3E%3Ccircle cx='2' cy='2'  r='1'/%3E%3C/svg%3E");
        }
      }
    `]};T(Ge);Ge.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};function Ai({x:o,y:e},t){if(!t)return!1;let{top:r,left:i,bottom:a,right:s}=t.getBoundingClientRect();return o>=i&&o<=s&&e>=r&&e<=a}function Co(o,e){if(!(o&&e))return!1;let t=o.getBoundingClientRect(),r=e.getBoundingClientRect();return!(t.top>r.bottom||t.right<r.left||t.bottom<r.top||t.left>r.right)}customElements.define("md-slider",Ge);w();kt();w();R();var So={fromAttribute(o){return o??""},toAttribute(o){return o!=null&&String(o)!==""?String(o):null}},hr=class extends b{static properties={value:{type:String,reflect:!0,converter:So},inline:{type:Boolean,reflect:!0}};#i=null;constructor(){super(...arguments),this.value="",this.inline=!1,!!1&&typeof this.attachInternals=="function"&&(this.#i=this.attachInternals())}willUpdate(){let e=this.value!==null&&this.value!==void 0&&String(this.value)!=="";this.#i?.states&&(e?this.#i.states.add("large"):this.#i.states.delete("large"))}render(){let e=this.value!==null&&this.value!==void 0&&String(this.value)!=="";return l`<div class="md3-badge ${x({"md3-badge--large":e})}">
      ${e?l`<p class="md3-badge__value">${this.value}</p>`:c}
    </div>`}static styles=[m`
      :host {
        --_color: var(--md-badge-color, var(--md-sys-color-error, #b3261e));
        --_large-color: var(--md-badge-large-color, var(--md-sys-color-error, #b3261e));
        --_large-label-text-color: var(--md-badge-large-label-text-color, var(--md-sys-color-on-error, #fff));
        --_large-label-text-font: var(
          --md-badge-large-label-text-font,
          var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_large-label-text-line-height: var(
          --md-badge-large-label-text-line-height,
          var(--md-sys-typescale-label-small-line-height, 1rem)
        );
        --_large-label-text-size: var(
          --md-badge-large-label-text-size,
          var(--md-sys-typescale-label-small-size, 0.6875rem)
        );
        --_large-label-text-tracking: var(
          --md-badge-large-label-text-tracking,
          var(--md-sys-typescale-label-small-tracking, 0.03125rem)
        );
        --_large-label-text-weight: var(
          --md-badge-large-label-text-weight,
          var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_large-shape: var(--md-badge-large-shape, var(--md-sys-shape-corner-full, 9999px));
        --_large-size: var(--md-badge-large-size, 16px);
        --_shape: var(--md-badge-shape, var(--md-sys-shape-corner-full, 9999px));
        --_size: var(--md-badge-size, 6px);
        --_anchor-offset: calc(var(--md-badge-anchor-size, 24px) / 2);
        pointer-events: none;
      }
      :host(:not([inline])) {
        display: inline-flex;
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: 50%;
        margin-block-start: calc(0px - var(--_anchor-offset));
        margin-inline-start: calc(var(--_anchor-offset) - var(--_size));
      }
      :host(:not([inline]):is([value]:not([value='']), :state(large))) {
        margin-block-start: calc(14px - var(--_anchor-offset) - var(--_large-size));
        margin-inline-start: calc(var(--_anchor-offset) - 12px);
      }
      :host([inline]) {
        display: inline-flex;
        position: static;
        align-items: center;
        vertical-align: middle;
      }
      .md3-badge {
        position: static;
        box-sizing: border-box;
        background-color: var(--_color);
        border-radius: var(--_shape);
        height: var(--_size);
      }
      .md3-badge:not(.md3-badge--large) {
        width: var(--_size);
      }
      .md3-badge.md3-badge--large {
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--_large-color);
        border-radius: var(--_large-shape);
        height: var(--_large-size);
        min-width: var(--_large-size);
        padding-inline: 4px;
        color: var(--_large-label-text-color);
      }
      .md3-badge__value {
        margin: 0;
        text-align: center;
        white-space: nowrap;
        font-family: var(--_large-label-text-font);
        font-size: var(--_large-label-text-size);
        line-height: var(--_large-label-text-line-height);
        letter-spacing: var(--_large-label-text-tracking);
        font-weight: var(--_large-label-text-weight);
      }
    `]};customElements.define("md-badge",hr);ne();G();Q();w();R();Oe();function O(o,e){let{slot:t,selector:r}=e??{},i=`slot${t?`[name=${t}]`:":not([name])"}`,s=o.renderRoot?.querySelector(i)?.assignedElements(e)??[];return r===void 0?s:s.filter(n=>n.matches(r))}function Me(o,e){let{slot:t}=e??{},r=`slot${t?`[name=${t}]`:":not([name])"}`;return o.renderRoot?.querySelector(r)?.assignedNodes(e)??[]}var De=Symbol("indicator"),ur=Symbol("animateIndicator"),pr=class extends b{static properties={type:{type:String,reflect:!0},isTab:{type:Boolean,reflect:!0,attribute:"md-tab"},active:{type:Boolean,reflect:!0},selected:{type:Boolean,noAccessor:!0},hasIcon:{type:Boolean,attribute:"has-icon"},iconOnly:{type:Boolean,attribute:"icon-only"},inlineIcon:{type:Boolean,attribute:"inline-icon"},showBadge:{type:Boolean,attribute:"show-badge"},badgeValue:{type:String,attribute:"badge-value"},hasBadge:{type:Boolean,state:!0},href:{type:String},target:{type:String}};get selected(){return this.active}set selected(e){this.active=e}constructor(){super(),this.type="secondary",this.isTab=!0,this.active=!1,this.hasIcon=!1,this.iconOnly=!1,this.inlineIcon=!1,this.showBadge=!1,this.badgeValue="",this.hasBadge=!1,this.href="",this.target="",this.internals=this.attachInternals(),this.internals.role="tab",this.addEventListener("keydown",this.handleKeydown.bind(this))}connectedCallback(){super.connectedCallback(),this.isTab&&!this.hasAttribute("md-tab")&&this.setAttribute("md-tab","")}get fullWidthIndicator(){return this.type!=="primary"}get isAnchoredBadge(){return this.hasIcon&&(this.iconOnly||this.type==="primary"&&!this.inlineIcon)}get[De](){return this.renderRoot?.querySelector(".indicator")??null}render(){let e=l`<div class="indicator"></div>`,t=this.isAnchoredBadge,i=this.showBadge||!!this.badgeValue||this.hasBadge;return l`<div class="button" role="presentation" @click=${this.handleContentClick}>
      <md-focus-ring part="focus-ring" inward .control=${this}></md-focus-ring>
      <md-elevation part="elevation"></md-elevation>
      <md-ripple .control=${this}></md-ripple>
      <div class="content ${x(this.getContentClasses())}" role="presentation">
        <span class="icon-box ${x({"has-icon":this.hasIcon})}">
          <slot name="icon" @slotchange=${this.handleIconSlotChange}></slot>
          ${t?this.renderBadge(!1):c}
        </span>
        <slot @slotchange=${this.handleSlotChange}></slot>
        ${t?c:l`<span class="badge-inline ${x({visible:i})}">${this.renderBadge(!0)}</span>`}
        ${this.fullWidthIndicator?c:e}
      </div>
      ${this.fullWidthIndicator?e:c} ${this.href?this.renderLink():c}
    </div>`}renderBadge(e){let t=this.showBadge||!!this.badgeValue;return l`
      ${t?l`<md-badge ?inline=${e} .value=${this.badgeValue}></md-badge>`:c}
      <slot name="badge" @slotchange=${this.handleBadgeSlotChange}></slot>
    `}renderLink(){let{ariaLabel:e}=this;return l`
      <a
        class="link"
        id="link"
        href=${this.href}
        target=${this.target||c}
        tabindex="-1"
        aria-label=${e||c}></a>
    `}getContentClasses(){let e={"has-icon":this.hasIcon,"has-label":!this.iconOnly};return this.type==="primary"&&(e={...this.getContentClassesPrimary(),...e}),e}getContentClassesPrimary(){return{stacked:!this.inlineIcon}}updated(){this.internals.ariaSelected=String(this.active),this.syncSlottedBadges()}syncSlottedBadges(){let e=!this.isAnchoredBadge;for(let t of this.assignedBadges)"inline"in t?t.inline=e:t.toggleAttribute("inline",e)}async handleKeydown(e){await 0,!e.defaultPrevented&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.href?this.renderRoot.querySelector("a.link")?.click():this.click())}handleContentClick(e){this.href||(e.stopPropagation(),this.click())}[ur](e){if(!this[De])return;this[De].getAnimations().forEach(r=>{r.cancel()});let t=this.getKeyframes(e);t!==null&&this[De].animate(t,{duration:250,easing:D.EMPHASIZED})}getKeyframes(e){let t=$o();if(!this.active)return t?[{opacity:1},{transform:"none"}]:null;let r={},i=e[De]?.getBoundingClientRect()??{},a=i.left,s=i.width,n=this[De].getBoundingClientRect(),d=n.left,p=n.width,h=s/p;return!t&&a!==void 0&&d!==void 0&&Number.isFinite(h)?r.transform=`translateX(${(a-d).toFixed(4)}px) scaleX(${h.toFixed(4)})`:r.opacity=0,[r,{transform:"none"}]}handleSlotChange(){this.iconOnly=!1;for(let e of this.assignedDefaultNodes){let t=e.nodeType===Node.TEXT_NODE&&!!e.wholeText.match(/\S/);if(e.nodeType===Node.ELEMENT_NODE||t)return}this.iconOnly=!0}handleIconSlotChange(){this.hasIcon=this.assignedIcons.length>0}handleBadgeSlotChange(){this.hasBadge=this.assignedBadges.length>0,this.syncSlottedBadges()}get assignedIcons(){return O(this,{flatten:!0,slot:"icon"})}get assignedBadges(){return O(this,{flatten:!0,slot:"badge"})}get assignedDefaultNodes(){return Me(this,{flatten:!0})}static styles=[m`
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        outline: none;
        padding: 0 16px;
        position: relative;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        vertical-align: middle;
        user-select: none;
        font-family: var(--_label-text-font);
        font-size: var(--_label-text-size);
        line-height: var(--_label-text-line-height);
        font-weight: var(--_label-text-weight);
        letter-spacing: var(--_label-text-tracking);
        color: var(--_label-text-color);
        z-index: 0;
        --md-ripple-hover-color: var(--_hover-state-layer-color);
        --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
        --md-ripple-pressed-color: var(--_pressed-state-layer-color);
        --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
        --md-elevation-level: var(--_container-elevation);
      }
      md-focus-ring {
        --md-focus-ring-shape: 8px;
      }
      :host([active]) md-focus-ring {
        margin-bottom: calc(var(--_active-indicator-height) + 1px);
      }
      .link {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        outline: none;
        z-index: 1;
      }
      .button::before {
        background: var(--_container-color);
        content: '';
        inset: 0;
        position: absolute;
        z-index: -1;
      }
      .button::before,
      md-ripple,
      md-elevation {
        border-start-start-radius: var(--_container-shape-start-start);
        border-start-end-radius: var(--_container-shape-start-end);
        border-end-end-radius: var(--_container-shape-end-end);
        border-end-start-radius: var(--_container-shape-end-start);
      }
      .content {
        position: relative;
        box-sizing: border-box;
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        height: var(--_container-height);
        font-family: var(--_label-text-font);
        gap: 8px;
      }
      .icon-box {
        display: contents;
      }
      .icon-box.has-icon {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .badge-inline {
        display: contents;
      }
      .badge-inline.visible {
        display: inline-flex;
        align-items: center;
        margin-inline-start: -4px;
      }
      .indicator {
        position: absolute;
        box-sizing: border-box;
        z-index: -1;
        transform-origin: bottom left;
        background: var(--_active-indicator-color);
        border-radius: var(--_active-indicator-shape);
        height: var(--_active-indicator-height);
        inset: auto 0 0 0;
        opacity: 0;
      }
      ::slotted([slot='icon']) {
        display: inline-flex;
        position: relative;
        writing-mode: horizontal-tb;
        fill: currentColor;
        color: var(--_icon-color);
        --md-icon-size: var(--_icon-size);
        font-size: var(--_icon-size);
        width: var(--_icon-size);
        height: var(--_icon-size);
      }
      :host(:hover) {
        color: var(--_hover-label-text-color);
        cursor: pointer;
      }
      :host(:hover) ::slotted([slot='icon']) {
        color: var(--_hover-icon-color);
      }
      :host(:focus) {
        color: var(--_focus-label-text-color);
      }
      :host(:focus) ::slotted([slot='icon']) {
        color: var(--_focus-icon-color);
      }
      :host(:active) {
        color: var(--_pressed-label-text-color);
      }
      :host(:active) ::slotted([slot='icon']) {
        color: var(--_pressed-icon-color);
      }
      :host([active]) .indicator {
        opacity: 1;
      }
      :host([active]) {
        color: var(--_active-label-text-color);
        --md-ripple-hover-color: var(--_active-hover-state-layer-color);
        --md-ripple-hover-opacity: var(--_active-hover-state-layer-opacity);
        --md-ripple-pressed-color: var(--_active-pressed-state-layer-color);
        --md-ripple-pressed-opacity: var(--_active-pressed-state-layer-opacity);
      }
      :host([active]) ::slotted([slot='icon']) {
        color: var(--_active-icon-color);
      }
      :host([active]:hover) {
        color: var(--_active-hover-label-text-color);
      }
      :host([active]:hover) ::slotted([slot='icon']) {
        color: var(--_active-hover-icon-color);
      }
      :host([active]:focus) {
        color: var(--_active-focus-label-text-color);
      }
      :host([active]:focus) ::slotted([slot='icon']) {
        color: var(--_active-focus-icon-color);
      }
      :host([active]:active) {
        color: var(--_active-pressed-label-text-color);
      }
      :host([active]:active) ::slotted([slot='icon']) {
        color: var(--_active-pressed-icon-color);
      }
      :host,
      ::slotted(*) {
        white-space: nowrap;
      }
      @media (forced-colors: active) {
        .indicator {
          background: CanvasText;
        }
      }
    `,m`
      :host {
        --_active-indicator-color: var(--md-secondary-tab-active-indicator-color, var(--md-sys-color-primary, #6750a4));
        --_active-indicator-height: var(--md-secondary-tab-active-indicator-height, 2px);
        --_active-label-text-color: var(
          --md-secondary-tab-active-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_container-color: var(--md-secondary-tab-container-color, var(--md-sys-color-surface, #fef7ff));
        --_container-elevation: var(--md-secondary-tab-container-elevation, 0);
        --_container-height: var(--md-secondary-tab-container-height, 48px);
        --_focus-label-text-color: var(
          --md-secondary-tab-focus-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-label-text-color: var(
          --md-secondary-tab-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-color: var(
          --md-secondary-tab-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-opacity: var(--md-secondary-tab-hover-state-layer-opacity, 0.08);
        --_label-text-font: var(
          --md-secondary-tab-label-text-font,
          var(--md-sys-typescale-title-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-secondary-tab-label-text-line-height,
          var(--md-sys-typescale-title-small-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-secondary-tab-label-text-size, var(--md-sys-typescale-title-small-size, 0.875rem));
        --_label-text-tracking: var(
          --md-secondary-tab-label-text-tracking,
          var(--md-sys-typescale-title-small-tracking, 0.00625rem)
        );
        --_label-text-weight: var(
          --md-secondary-tab-label-text-weight,
          var(--md-sys-typescale-title-small-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-label-text-color: var(
          --md-secondary-tab-pressed-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_pressed-state-layer-color: var(
          --md-secondary-tab-pressed-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_pressed-state-layer-opacity: var(--md-secondary-tab-pressed-state-layer-opacity, 0.12);
        --_active-focus-icon-color: var(
          --md-secondary-tab-active-focus-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-focus-label-text-color: var(
          --md-secondary-tab-active-focus-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-hover-icon-color: var(
          --md-secondary-tab-active-hover-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-hover-label-text-color: var(
          --md-secondary-tab-active-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-hover-state-layer-color: var(
          --md-secondary-tab-active-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-hover-state-layer-opacity: var(--md-secondary-tab-active-hover-state-layer-opacity, 0.08);
        --_active-icon-color: var(--md-secondary-tab-active-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_active-indicator-shape: var(--md-secondary-tab-active-indicator-shape, 0);
        --_active-pressed-icon-color: var(
          --md-secondary-tab-active-pressed-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-pressed-label-text-color: var(
          --md-secondary-tab-active-pressed-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-pressed-state-layer-color: var(
          --md-secondary-tab-active-pressed-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_active-pressed-state-layer-opacity: var(--md-secondary-tab-active-pressed-state-layer-opacity, 0.12);
        --_label-text-color: var(--md-secondary-tab-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_focus-icon-color: var(--md-secondary-tab-focus-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-icon-color: var(--md-secondary-tab-hover-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_icon-size: var(--md-secondary-tab-icon-size, 24px);
        --_icon-color: var(--md-secondary-tab-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_pressed-icon-color: var(--md-secondary-tab-pressed-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_container-shape-start-start: var(
          --md-secondary-tab-container-shape-start-start,
          var(--md-secondary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-start-end: var(
          --md-secondary-tab-container-shape-start-end,
          var(--md-secondary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-end-end: var(
          --md-secondary-tab-container-shape-end-end,
          var(--md-secondary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-end-start: var(
          --md-secondary-tab-container-shape-end-start,
          var(--md-secondary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
      }
    `,m`
      :host([type='primary']) {
        --_active-indicator-color: var(--md-primary-tab-active-indicator-color, var(--md-sys-color-primary, #6750a4));
        --_active-indicator-height: var(--md-primary-tab-active-indicator-height, 3px);
        --_active-indicator-shape: var(--md-primary-tab-active-indicator-shape, 3px 3px 0px 0px);
        --_active-hover-state-layer-color: var(
          --md-primary-tab-active-hover-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_active-hover-state-layer-opacity: var(--md-primary-tab-active-hover-state-layer-opacity, 0.08);
        --_active-pressed-state-layer-color: var(
          --md-primary-tab-active-pressed-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_active-pressed-state-layer-opacity: var(--md-primary-tab-active-pressed-state-layer-opacity, 0.12);
        --_container-color: var(--md-primary-tab-container-color, var(--md-sys-color-surface, #fef7ff));
        --_container-elevation: var(--md-primary-tab-container-elevation, 0);
        --_container-height: var(--md-primary-tab-container-height, 48px);
        --_with-icon-and-label-text-container-height: var(
          --md-primary-tab-with-icon-and-label-text-container-height,
          64px
        );
        --_hover-state-layer-color: var(
          --md-primary-tab-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-opacity: var(--md-primary-tab-hover-state-layer-opacity, 0.08);
        --_pressed-state-layer-color: var(
          --md-primary-tab-pressed-state-layer-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_pressed-state-layer-opacity: var(--md-primary-tab-pressed-state-layer-opacity, 0.12);
        --_active-focus-icon-color: var(--md-primary-tab-active-focus-icon-color, var(--md-sys-color-primary, #6750a4));
        --_active-hover-icon-color: var(--md-primary-tab-active-hover-icon-color, var(--md-sys-color-primary, #6750a4));
        --_active-icon-color: var(--md-primary-tab-active-icon-color, var(--md-sys-color-primary, #6750a4));
        --_active-pressed-icon-color: var(
          --md-primary-tab-active-pressed-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_icon-size: var(--md-primary-tab-icon-size, 24px);
        --_focus-icon-color: var(--md-primary-tab-focus-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-icon-color: var(--md-primary-tab-hover-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_icon-color: var(--md-primary-tab-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_pressed-icon-color: var(--md-primary-tab-pressed-icon-color, var(--md-sys-color-on-surface, #1d1b20));
        --_label-text-font: var(
          --md-primary-tab-label-text-font,
          var(--md-sys-typescale-title-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-primary-tab-label-text-line-height,
          var(--md-sys-typescale-title-small-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-primary-tab-label-text-size, var(--md-sys-typescale-title-small-size, 0.875rem));
        --_label-text-tracking: var(
          --md-primary-tab-label-text-tracking,
          var(--md-sys-typescale-title-small-tracking, 0.00625rem)
        );
        --_label-text-weight: var(
          --md-primary-tab-label-text-weight,
          var(--md-sys-typescale-title-small-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_active-focus-label-text-color: var(
          --md-primary-tab-active-focus-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_active-hover-label-text-color: var(
          --md-primary-tab-active-hover-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_active-label-text-color: var(--md-primary-tab-active-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_active-pressed-label-text-color: var(
          --md-primary-tab-active-pressed-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_focus-label-text-color: var(
          --md-primary-tab-focus-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-label-text-color: var(
          --md-primary-tab-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_label-text-color: var(--md-primary-tab-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_pressed-label-text-color: var(
          --md-primary-tab-pressed-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_container-shape-start-start: var(
          --md-primary-tab-container-shape-start-start,
          var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-start-end: var(
          --md-primary-tab-container-shape-start-end,
          var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-end-end: var(
          --md-primary-tab-container-shape-end-end,
          var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-end-start: var(
          --md-primary-tab-container-shape-end-start,
          var(--md-primary-tab-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
      }
      :host([type='primary']) .content {
        min-width: var(--md-primary-tab-active-indicator-min-width, 24px);
      }
      .content.stacked.has-icon {
        flex-direction: column;
        gap: 2px;
      }
      .content.stacked.has-icon.has-label {
        height: var(--_with-icon-and-label-text-container-height);
      }
    `]};function $o(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}customElements.define("md-tab",pr);var mr=class extends b{static properties={activeTabIndex:{type:Number,attribute:"active-tab-index",noAccessor:!0},autoActivate:{type:Boolean,attribute:"auto-activate"},scrollable:{type:Boolean,reflect:!0}};get tabs(){return O(this,{flatten:!0,selector:"[md-tab]"})}get slotElement(){return this.renderRoot?.querySelector("slot")??null}get tabsScrollerElement(){return this.renderRoot?.querySelector(".tabs")??null}get activeTab(){return this.tabs.find(e=>e.active)??null}set activeTab(e){e&&this.activateTab(e)}get activeTabIndex(){return this.tabs.findIndex(e=>e.active)}set activeTabIndex(e){let t=()=>{let r=this._pendingActiveTabIndex!==void 0?this._pendingActiveTabIndex:e;if(this.tabs.length===0){this._pendingActiveTabIndex=r;return}this._pendingActiveTabIndex=void 0;let i=this.tabs[r];i&&this.activateTab(i)};if(!this.slotElement){this._pendingActiveTabIndex=e,this.updateComplete.then(()=>{this._pendingActiveTabIndex!==void 0&&t()});return}this._pendingActiveTabIndex=void 0,t()}get focusedTab(){return this.tabs.find(e=>e.matches(":focus-within"))}constructor(){super(),this.autoActivate=!1,this.scrollable=!1,this._pendingActiveTabIndex=void 0,this.internals=this.attachInternals(),this.internals.role="tablist",this.addEventListener("keydown",this.handleKeydown.bind(this)),this.addEventListener("keyup",this.handleKeyup.bind(this)),this.addEventListener("focusout",this.handleFocusout.bind(this))}async scrollToTab(e){await this.updateComplete;let{tabs:t}=this;if(e??(e=this.activeTab),!e||!t.includes(e)||!this.tabsScrollerElement)return;for(let f of this.tabs)await f.updateComplete;let r=e.offsetLeft,i=e.offsetWidth,a=this.tabsScrollerElement.scrollLeft,s=this.offsetWidth,n=parseFloat(getComputedStyle(this.tabsScrollerElement).paddingInlineStart)||0,d=Math.max(48,n),p=r-d,h=r+i-s+d,u=Math.min(p,Math.max(h,a)),v=this.focusedTab?"auto":"instant";this.tabsScrollerElement.scrollTo({behavior:v,top:0,left:u})}render(){return l`
      <div class="tabs">
        <slot @slotchange=${this.handleSlotChange} @click=${this.handleTabClick}></slot>
      </div>
      <md-divider part="divider"></md-divider>
    `}async handleTabClick(e){let t=e.target;await 0,!(e.defaultPrevented||!To(t)||t.active)&&this.activateTab(t)}activateTab(e){let{tabs:t}=this,r=this.activeTab;if(!(!t.includes(e)||r===e)){this._pendingActiveTabIndex=void 0;for(let i of t)i.active=i===e;if(r){if(!this.dispatchEvent(new Event("change",{bubbles:!0,cancelable:!0}))){for(let a of t)a.active=a===r;return}e[ur](r)}this.updateFocusableTab(e),this.scrollToTab(e)}}updateFocusableTab(e){for(let t of this.tabs)t.tabIndex=t===e?0:-1}async handleKeydown(e){await 0;let t=e.key==="ArrowLeft",r=e.key==="ArrowRight",i=e.key==="Home",a=e.key==="End";if(e.defaultPrevented||!t&&!r&&!i&&!a)return;let{tabs:s}=this;if(s.length<2)return;e.preventDefault();let n;if(i||a)n=i?0:s.length-1;else{let h=getComputedStyle(this).direction==="rtl"?t:r,{focusedTab:u}=this;if(!u)n=h?0:s.length-1;else{let v=this.tabs.indexOf(u);n=h?v+1:v-1,n>=s.length?n=0:n<0&&(n=s.length-1)}}let d=s[n];d.focus(),this.autoActivate?this.activateTab(d):this.updateFocusableTab(d)}handleKeyup(){this.scrollToTab(this.focusedTab??this.activeTab)}handleFocusout(){if(this.matches(":focus-within"))return;let{activeTab:e}=this;e&&this.updateFocusableTab(e)}async handleSlotChange(){if(this.tabs.length===0){let t=this.slotElement?.assignedElements({flatten:!0})??[];t.length>0&&await Promise.all(t.map(r=>r.updateComplete))}if(this._pendingActiveTabIndex!==void 0&&this.tabs.length>0){let t=this.tabs[this._pendingActiveTabIndex];if(this._pendingActiveTabIndex=void 0,t){this.activateTab(t);return}}let e=this.tabs[0];if(!this.activeTab&&e){this.activateTab(e);return}this.activeTab&&this.updateFocusableTab(this.activeTab),this.scrollToTab(this.activeTab)}static styles=[m`
      :host {
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        overflow: auto;
        scroll-behavior: smooth;
        scrollbar-width: none;
        position: relative;
      }
      :host([hidden]) {
        display: none;
      }
      :host::-webkit-scrollbar,
      .tabs::-webkit-scrollbar {
        display: none;
      }
      .tabs {
        align-items: end;
        box-sizing: border-box;
        display: flex;
        height: 100%;
        overflow: inherit;
        position: relative;
        scroll-behavior: inherit;
        scrollbar-width: inherit;
        justify-content: space-between;
        width: 100%;
      }
      :host([scrollable]) .tabs {
        justify-content: flex-start;
        padding-inline-start: var(--md-tabs-scrollable-offset, 52px);
      }
      ::slotted(*) {
        flex: 1;
      }
      :host([scrollable]) ::slotted(*) {
        flex: 0 0 auto;
      }
      ::slotted([active]) {
        z-index: 1;
      }
    `]};function To(o){return o instanceof HTMLElement&&o.hasAttribute("md-tab")}customElements.define("md-tabs",mr);w();R();H();var Io=["--_l1-head","--_l1-tail","--_l2-head","--_l2-tail"],zo=(()=>{if(typeof CSS>"u"||typeof CSS.registerProperty!="function")return!1;for(let o of Io)try{CSS.registerProperty({name:o,syntax:"<number>",inherits:!0,initialValue:"-0.1"})}catch{}return!0})(),Ci=m`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='10' viewBox='0 0 40 10'%3E%3Cpath d='M -20 5 C -12.72 9 -7.28 9 0 5 S 12.72 1 20 5 S 32.72 9 40 5 S 52.72 1 60 5' fill='none' stroke='black' stroke-width='4'/%3E%3C/svg%3E")`,Si=m`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='10' viewBox='0 0 20 10'%3E%3Cpath d='M -10 5 C -6.36 9 -3.64 9 0 5 S 6.36 1 10 5 S 16.36 9 20 5 S 26.36 1 30 5' fill='none' stroke='black' stroke-width='4'/%3E%3C/svg%3E")`,Ro=m`
  :host(:not([type])),
  :host([type='circular']) {
    --_active-indicator-color: var(
      --md-circular-progress-active-indicator-color,
      var(--md-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4))
    );
    --_track-color: var(
      --md-circular-progress-track-color,
      var(--md-progress-track-color, var(--md-sys-color-secondary-container, #e8def8))
    );
    --_four-color-one: var(
      --md-circular-progress-four-color-active-indicator-one-color,
      var(--md-sys-color-primary, #6750a4)
    );
    --_four-color-two: var(
      --md-circular-progress-four-color-active-indicator-two-color,
      var(--md-sys-color-primary-container, #eaddff)
    );
    --_four-color-three: var(
      --md-circular-progress-four-color-active-indicator-three-color,
      var(--md-sys-color-tertiary, #7d5260)
    );
    --_four-color-four: var(
      --md-circular-progress-four-color-active-indicator-four-color,
      var(--md-sys-color-tertiary-container, #ffd8e4)
    );
    --_size: var(--md-circular-progress-size, var(--md-progress-size, 48px));
    --_track-gap: var(--md-circular-progress-track-gap, var(--md-progress-track-gap, 4px));
    display: inline-flex;
    vertical-align: middle;
    width: var(--_size);
    height: var(--_size);
    min-width: 24px;
    min-height: 24px;
    position: relative;
    align-items: center;
    justify-content: center;
    contain: layout style;
  }

  .circular.progress {
    position: absolute;
    inset: 0;
    margin: 0;
  }

  .circular svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
    overflow: visible;
  }

  .circular .track,
  .circular .active-track {
    fill: none;
    stroke-linecap: round;
  }

  .circular .track {
    stroke: var(--_track-color);
  }

  .circular .active-track {
    stroke: var(--_active-indicator-color);
  }

  .circular .wavy-circle {
    stroke-linejoin: round;
  }

  .circular.progress:not(.indeterminate):not(.wavy) .active-track,
  .circular.progress:not(.indeterminate):not(.wavy) .track {
    transition:
      stroke-dasharray 500ms cubic-bezier(0, 0, 0.2, 1),
      stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1),
      opacity 150ms linear;
  }

  /* Flat Circular Indeterminate (SVG period-360 math with exact gap on both ends) */
  .circular.progress.indeterminate:not(.wavy) svg {
    animation: circular-linear-rotate 1568.235ms linear infinite;
  }

  .circular.progress.indeterminate:not(.wavy) .active-track {
    animation: circular-indeterminate-active 1333ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  .circular.progress.indeterminate.four-color:not(.wavy) .active-track {
    animation:
      circular-indeterminate-active 1333ms cubic-bezier(0.4, 0, 0.2, 1) infinite,
      circular-four-color 5332ms linear infinite;
  }

  .circular.progress.indeterminate:not(.wavy) .track {
    animation: circular-indeterminate-track 1333ms cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  .circular.progress.indeterminate.four-color.wavy .active-track {
    animation: circular-four-color var(--_used-circular-four-color-duration, 6000ms) linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .circular.progress:not(.indeterminate):not(.wavy) .active-track,
    .circular.progress:not(.indeterminate):not(.wavy) .track {
      transition: none;
    }

    .circular.progress.indeterminate:not(.wavy) svg {
      animation-duration: 6s;
    }

    .circular.progress.indeterminate:not(.wavy) .active-track {
      animation: none;
      stroke-dasharray: 90 270;
      stroke-dashoffset: 0;
    }

    .circular.progress.indeterminate.four-color:not(.wavy) .active-track {
      animation: circular-four-color 12s linear infinite;
      stroke-dasharray: 90 270;
      stroke-dashoffset: 0;
    }

    .circular.progress.indeterminate.four-color.wavy .active-track {
      --_used-circular-four-color-duration: 12s;
    }

    .circular.progress.indeterminate:not(.wavy) .track {
      animation: none;
      stroke-dasharray: var(--_ind-reduced-track, 219.07) var(--_ind-reduced-track-comp, 140.93);
      stroke-dashoffset: var(--_ind-reduced-offset, -115.46);
    }
  }

  @media (forced-colors: active) {
    :host([type='circular']) {
      forced-color-adjust: none;
    }
    .circular .active-track {
      stroke: CanvasText;
    }
    .circular .track {
      stroke: GrayText;
    }
  }

  @keyframes circular-linear-rotate {
    from {
      transform: rotate(-90deg);
    }
    to {
      transform: rotate(270deg);
    }
  }

  @keyframes circular-indeterminate-active {
    0% {
      stroke-dasharray: 20 340;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 260 100;
      stroke-dashoffset: -50;
    }
    100% {
      stroke-dasharray: 20 340;
      stroke-dashoffset: -360;
    }
  }

  @keyframes circular-indeterminate-track {
    0% {
      stroke-dasharray: 289.07 70.93;
      stroke-dashoffset: -45.46;
    }
    50% {
      stroke-dasharray: 49.07 310.93;
      stroke-dashoffset: -335.46;
    }
    100% {
      stroke-dasharray: 289.07 70.93;
      stroke-dashoffset: -405.46;
    }
  }

  @keyframes circular-four-color {
    0%,
    15% {
      stroke: var(--_four-color-one);
    }
    25%,
    40% {
      stroke: var(--_four-color-two);
    }
    50%,
    65% {
      stroke: var(--_four-color-three);
    }
    75%,
    90% {
      stroke: var(--_four-color-four);
    }
    100% {
      stroke: var(--_four-color-one);
    }
  }
`,Oo=m`
  :host([type='linear']) {
    --_active-indicator-color: var(
      --md-linear-progress-active-indicator-color,
      var(--md-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4))
    );
    --_active-indicator-height: var(
      --md-linear-progress-active-indicator-height,
      var(--md-progress-active-indicator-thickness, 4px)
    );
    --_active-indicator-shape: var(
      --md-linear-progress-active-indicator-shape,
      var(--md-progress-active-indicator-shape, var(--md-sys-shape-corner-full, 9999px))
    );
    --_track-color: var(
      --md-linear-progress-track-color,
      var(--md-progress-track-color, var(--md-sys-color-secondary-container, #e8def8))
    );
    --_track-height: var(--md-linear-progress-track-height, var(--md-progress-track-thickness, 4px));
    --_track-shape: var(
      --md-linear-progress-track-shape,
      var(--md-progress-track-shape, var(--md-sys-shape-corner-full, 9999px))
    );
    --_track-gap: var(--md-linear-progress-track-gap, var(--md-progress-track-gap, 4px));
    --_stop-color: var(
      --md-linear-progress-stop-indicator-color,
      var(--md-progress-stop-indicator-color, var(--_active-indicator-color))
    );
    --_stop-size: var(--md-linear-progress-stop-indicator-size, var(--md-progress-stop-indicator-size, 4px));
    --_four-color-one: var(
      --md-linear-progress-four-color-active-indicator-one-color,
      var(--md-sys-color-primary, #6750a4)
    );
    --_four-color-two: var(
      --md-linear-progress-four-color-active-indicator-two-color,
      var(--md-sys-color-primary-container, #eaddff)
    );
    --_four-color-three: var(
      --md-linear-progress-four-color-active-indicator-three-color,
      var(--md-sys-color-tertiary, #7d5260)
    );
    --_four-color-four: var(
      --md-linear-progress-four-color-active-indicator-four-color,
      var(--md-sys-color-tertiary-container, #ffd8e4)
    );
    --_used-indeterminate-bar-duration: 1750ms;
    display: flex;
    position: relative;
    min-width: 40px;
    height: max(var(--_track-height), var(--_active-indicator-height));
    contain: layout style paint;
  }

  :host([type='linear']:dir(rtl)) {
    transform: scaleX(-1);
  }

  [hidden] {
    display: none !important;
  }

  .linear.progress {
    direction: ltr;
    position: absolute;
    inset: 0;
    container-type: inline-size;
    border-radius: var(--_track-shape);
    overflow: hidden;
    display: flex;
    align-items: center;
    margin: 0;
  }

  .linear .bar,
  .linear .track-segment,
  .linear .dots {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  .linear .bar {
    height: var(--_active-indicator-height);
    border-radius: var(--_active-indicator-shape);
    overflow: hidden;
  }

  .linear .bar-inner {
    position: absolute;
    inset: 0;
    background: var(--_active-indicator-color);
    border-radius: inherit;
  }

  .linear .track-segment {
    height: var(--_track-height);
    background: var(--_track-color);
    border-radius: var(--_track-shape);
  }

  /* Determinate transitions */
  .linear.progress:not(.indeterminate) .primary-bar,
  .linear.progress:not(.indeterminate) .inactive-track {
    transition:
      left 250ms cubic-bezier(0.4, 0, 0.2, 1),
      width 250ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  .linear .secondary-bar,
  .linear .indeterminate-tracks,
  .linear .indeterminate-track {
    display: none;
  }

  .linear .indeterminate-tracks {
    position: absolute;
    left: 0;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    height: var(--_track-height);
    border-radius: var(--_track-shape);
    overflow: hidden;
  }

  .linear .stop-indicator {
    position: absolute;
    right: max(0px, calc((var(--_track-height) - var(--_stop-size)) / 2));
    top: 50%;
    transform: translateY(-50%);
    width: var(--_stop-size);
    height: var(--_stop-size);
    border-radius: 50%;
    background: var(--_stop-color);
    pointer-events: none;
  }

  .linear .dots {
    height: var(--_track-height);
    animation: linear-buffering 250ms linear infinite;
    background-color: var(--_track-color);
    background-repeat: repeat-x;
    -webkit-mask-image: url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");
    mask-image: url("data:image/svg+xml,%3Csvg version='1.1' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 5 2' preserveAspectRatio='xMinYMin slice'%3E%3Ccircle cx='1' cy='1' r='1'/%3E%3C/svg%3E");
  }

  /* --- Indeterminate Linear (M3 2-bar disjoint curves + 4px gap track segments) --- */
  .linear.progress.indeterminate .inactive-track {
    display: none;
  }

  .linear.progress.indeterminate .secondary-bar,
  .linear.progress.indeterminate .indeterminate-tracks,
  .linear.progress.indeterminate .indeterminate-track {
    display: block;
  }

  .linear.progress.indeterminate.registered-props {
    animation:
      m3-l1-head 1750ms infinite,
      m3-l1-tail 1750ms infinite,
      m3-l2-head 1750ms infinite,
      m3-l2-tail 1750ms infinite;
  }

  /* Direct standard left/right keyframes ensure WebKit/Safari 26 animates every frame
     even when Shadow DOM custom-property keyframes skip descendant calc() invalidation. */
  .linear.progress.indeterminate .primary-bar {
    width: auto;
    animation:
      m3-l1-tail-left 1750ms infinite,
      m3-l1-head-right 1750ms infinite;
  }

  .linear.progress.indeterminate .secondary-bar {
    width: auto;
    animation:
      m3-l2-tail-left 1750ms infinite,
      m3-l2-head-right 1750ms infinite;
  }

  .linear.progress.indeterminate .track-0 {
    right: 0;
    width: auto;
    margin-left: var(--_track-gap);
    animation: m3-l1-head-left 1750ms infinite;
  }

  .linear.progress.indeterminate .track-1 {
    width: auto;
    margin-left: var(--_track-gap);
    margin-right: var(--_track-gap);
    animation:
      m3-l2-head-left 1750ms infinite,
      m3-l1-tail-right 1750ms infinite;
  }

  .linear.progress.indeterminate .track-2 {
    left: 0;
    width: auto;
    margin-right: var(--_track-gap);
    animation: m3-l2-tail-right 1750ms infinite;
  }

  .linear.progress.indeterminate.four-color .bar-inner {
    animation: linear-four-color 3500ms linear infinite;
  }

  /* --- M3 Expressive Wavy Linear --- */
  :host([shape='wavy'][type='linear']) {
    --_wave-height: var(--md-linear-progress-wave-height, var(--md-progress-wave-height, 10px));
    --_wavelength: var(--md-linear-progress-wavelength, var(--md-progress-wavelength, 40px));
    --_indeterminate-wavelength: var(
      --md-linear-progress-indeterminate-wavelength,
      var(--md-linear-progress-wavelength, var(--md-progress-wavelength, 20px))
    );
    --_wave-duration: var(--md-linear-progress-wave-duration, var(--md-progress-wave-duration, 2s));
    --_indeterminate-wave-duration: var(
      --md-linear-progress-indeterminate-wave-duration,
      var(--md-linear-progress-wave-duration, var(--md-progress-wave-duration, 1.5s))
    );
    --_used-wave-duration: var(--_wave-duration);
    height: var(--_wave-height);
  }

  .linear.progress.wavy {
    border-radius: 0;
  }

  .linear.progress.wavy .bar {
    height: var(--_wave-height);
    border-radius: calc(var(--_active-indicator-height) / 2);
  }

  .linear.progress.wavy .bar-inner {
    inset: 0 auto 0 calc(-1 * var(--_wavelength));
    width: calc(100cqi + var(--_wavelength) * 2);
    border-radius: 0;
    -webkit-mask-image: ${Ci};
    mask-image: ${Ci};
    -webkit-mask-size: var(--_wavelength) 100%;
    mask-size: var(--_wavelength) 100%;
    -webkit-mask-repeat: repeat-x;
    mask-repeat: repeat-x;
    animation: wavy-linear-move var(--_used-wave-duration) linear infinite;
    will-change: transform;
  }

  .linear.progress.wavy.indeterminate {
    --_used-wave-duration: var(--_indeterminate-wave-duration);
  }

  .linear.progress.wavy.indeterminate .bar-inner {
    --_wavelength: var(--_indeterminate-wavelength);
    -webkit-mask-image: ${Si};
    mask-image: ${Si};
    -webkit-mask-size: var(--_wavelength) 100%;
    mask-size: var(--_wavelength) 100%;
  }

  /* Anchor indeterminate wavy mask in track coordinates so moving bars window across the wave
     rather than dragging the wave mask at bar-tail velocity. Direct cqi keyframes guarantee
     track-anchoring in Safari 26 without relying on custom-property calc() invalidation. */
  .linear.progress.wavy.indeterminate.registered-props .primary-bar .bar-inner {
    inset: 0 auto 0 calc(var(--_l1-tail) * -100cqi - var(--_wavelength));
    margin-left: calc(-1 * var(--_wavelength));
    width: calc(100cqi + var(--_wavelength) * 2);
    animation:
      wavy-linear-move var(--_used-wave-duration) linear infinite,
      m3-l1-tail-cqi var(--_used-indeterminate-bar-duration) infinite;
  }

  .linear.progress.wavy.indeterminate.registered-props .secondary-bar .bar-inner {
    inset: 0 auto 0 calc(var(--_l2-tail) * -100cqi - var(--_wavelength));
    margin-left: calc(-1 * var(--_wavelength));
    width: calc(100cqi + var(--_wavelength) * 2);
    animation:
      wavy-linear-move var(--_used-wave-duration) linear infinite,
      m3-l2-tail-cqi var(--_used-indeterminate-bar-duration) infinite;
  }

  .linear.progress.wavy.indeterminate.four-color .bar-inner {
    animation:
      wavy-linear-move var(--_used-wave-duration) linear infinite,
      linear-four-color var(--_used-four-color-duration, 3500ms) linear infinite;
  }

  .linear.progress.wavy.indeterminate.registered-props.four-color .primary-bar .bar-inner {
    animation:
      wavy-linear-move var(--_used-wave-duration) linear infinite,
      m3-l1-tail-cqi var(--_used-indeterminate-bar-duration) infinite,
      linear-four-color var(--_used-four-color-duration, 3500ms) linear infinite;
  }

  .linear.progress.wavy.indeterminate.registered-props.four-color .secondary-bar .bar-inner {
    animation:
      wavy-linear-move var(--_used-wave-duration) linear infinite,
      m3-l2-tail-cqi var(--_used-indeterminate-bar-duration) infinite,
      linear-four-color var(--_used-four-color-duration, 3500ms) linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    :host([type='linear']) {
      --_used-indeterminate-bar-duration: 6s;
    }

    .linear.progress:not(.indeterminate) .primary-bar,
    .linear.progress:not(.indeterminate) .inactive-track {
      transition: none;
    }

    .linear.progress.indeterminate.registered-props,
    .linear.progress.indeterminate .primary-bar,
    .linear.progress.indeterminate .secondary-bar,
    .linear.progress.indeterminate .indeterminate-track {
      animation-duration: 6s;
    }

    :host([shape='wavy'][type='linear']) {
      --_used-wave-duration: max(6s, var(--_wave-duration));
      --_used-four-color-duration: 12s;
    }

    .linear.progress.wavy.indeterminate {
      --_used-wave-duration: max(6s, var(--_indeterminate-wave-duration));
    }

    @supports (animation-duration: calc(1s * sign(1s))) {
      :host([shape='wavy'][type='linear']) {
        --_used-wave-duration: calc(sign(var(--_wave-duration)) * max(6s, var(--_wave-duration)));
      }

      .linear.progress.wavy.indeterminate {
        --_used-wave-duration: calc(
          sign(var(--_indeterminate-wave-duration)) * max(6s, var(--_indeterminate-wave-duration))
        );
      }
    }

    .linear .dots {
      animation-duration: 1.5s;
    }
  }

  @media (forced-colors: active) {
    :host([type='linear']) {
      forced-color-adjust: none;
    }
    .linear .bar-inner,
    .linear .stop-indicator,
    .linear .dots {
      background-color: CanvasText;
    }
    .linear .track-segment {
      background-color: GrayText;
    }
  }

  @keyframes m3-l1-head {
    0% {
      --_l1-head: -0.1;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    57.14%,
    100% {
      --_l1-head: 1.1;
    }
  }

  @keyframes m3-l1-tail {
    0%,
    14.29% {
      --_l1-tail: -0.1;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    71.43%,
    100% {
      --_l1-tail: 1.1;
    }
  }

  @keyframes m3-l2-head {
    0%,
    37.14% {
      --_l2-head: -0.1;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    85.71%,
    100% {
      --_l2-head: 1.1;
    }
  }

  @keyframes m3-l2-tail {
    0%,
    51.43% {
      --_l2-tail: -0.1;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    100% {
      --_l2-tail: 1.1;
    }
  }

  @keyframes m3-l1-head-right {
    0% {
      right: 110%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    57.14%,
    100% {
      right: -10%;
    }
  }

  @keyframes m3-l1-head-left {
    0% {
      left: -10%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    57.14%,
    100% {
      left: 110%;
    }
  }

  @keyframes m3-l1-tail-left {
    0%,
    14.29% {
      left: -10%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    71.43%,
    100% {
      left: 110%;
    }
  }

  @keyframes m3-l1-tail-right {
    0%,
    14.29% {
      right: 110%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    71.43%,
    100% {
      right: -10%;
    }
  }

  @keyframes m3-l2-head-right {
    0%,
    37.14% {
      right: 110%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    85.71%,
    100% {
      right: -10%;
    }
  }

  @keyframes m3-l2-head-left {
    0%,
    37.14% {
      left: -10%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    85.71%,
    100% {
      left: 110%;
    }
  }

  @keyframes m3-l2-tail-left {
    0%,
    51.43% {
      left: -10%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    100% {
      left: 110%;
    }
  }

  @keyframes m3-l2-tail-right {
    0%,
    51.43% {
      right: 110%;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    100% {
      right: -10%;
    }
  }

  @keyframes m3-l1-tail-cqi {
    0%,
    14.29% {
      left: 10cqi;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    71.43%,
    100% {
      left: -110cqi;
    }
  }

  @keyframes m3-l2-tail-cqi {
    0%,
    51.43% {
      left: 10cqi;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    100% {
      left: -110cqi;
    }
  }

  @keyframes linear-buffering {
    0% {
      transform: translateY(-50%) translateX(10px);
    }
    100% {
      transform: translateY(-50%) translateX(0px);
    }
  }

  @keyframes wavy-linear-move {
    from {
      transform: translate3d(0px, 0px, 0px);
    }
    to {
      transform: translate3d(var(--_wavelength, 40px), 0px, 0px);
    }
  }

  @keyframes linear-four-color {
    0%,
    15% {
      background-color: var(--_four-color-one);
    }
    25%,
    40% {
      background-color: var(--_four-color-two);
    }
    50%,
    65% {
      background-color: var(--_four-color-three);
    }
    75%,
    90% {
      background-color: var(--_four-color-four);
    }
    100% {
      background-color: var(--_four-color-one);
    }
  }
`,N=Math.PI*2,Lo=1333,$i=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)")??null:null,Et=1500,ke=6e3,vr=.1,fr=.87,Ti=1500,Ii=300,At=class extends b{static properties={type:{type:String,reflect:!0},value:{type:Number},max:{type:Number},indeterminate:{type:Boolean,reflect:!0},fourColor:{type:Boolean,attribute:"four-color",reflect:!0},buffer:{type:Number},shape:{type:String,reflect:!0},_boxSize:{state:!0},_strokeWidth:{state:!0},_trackGap:{state:!0},_waveAmplitude:{state:!0},_waveDurationMs:{state:!0}};static styles=[Ro,Oo];constructor(){super(),this.type="circular",this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1,this.buffer=0,this.shape="flat",this._boxSize=48,this._strokeWidth=4,this._trackGap=4,this._waveAmplitude=1.6,this._waveDurationMs=Et,this._wavyAnimationActive=!1,this._wavyRafId=0,this._wavyLastTs=0,this._wavyPhase=0,this._wavyElapsedMs=0,this._wavyPathEl=null,this._wavyTrackEl=null,this._customTrackAnim=null,this._customTrackKey="",this._resizeObserver=null,this._intersectionObserver=null,this._cvSkipped=!1,this._ioOffscreen=!1,this._isOffscreen=!1,this._onContentVisibilityChange=e=>{this._cvSkipped=!!e.skipped,this._isOffscreen=this._cvSkipped||this._ioOffscreen,this._updateWavyAnimationState()}}get clampedFraction(){return!Number.isFinite(this.max)||this.max<=0||!Number.isFinite(this.value)?0:Math.max(0,Math.min(1,this.value/this.max))}get clampedBufferFraction(){return!Number.isFinite(this.max)||this.max<=0||!Number.isFinite(this.buffer)?0:Math.max(0,Math.min(1,this.buffer/this.max))}connectedCallback(){super.connectedCallback(),this._setupResizeObserver(),this._setupVisibilityObserver(),this.hasUpdated&&(this._syncCircularMetrics(),this._updateWavyAnimationState(),this._syncCustomCircularTrackAnimation())}firstUpdated(){this._syncCircularMetrics(),this._updateWavyAnimationState(),this._syncCustomCircularTrackAnimation()}updated(e){e.has("type")||e.has("shape")||e.has("indeterminate")?(this._wavyPathEl=null,this._wavyTrackEl=null,this._setupResizeObserver(),this._syncCircularMetrics(),this._updateWavyAnimationState()):(e.has("value")||e.has("max"))&&this._updateWavyAnimationState(),this._syncCustomCircularTrackAnimation()}disconnectedCallback(){super.disconnectedCallback(),this._stopWavyAnimation(),this._stopCustomCircularTrackAnimation(),this._teardownResizeObserver(),this._teardownVisibilityObserver()}_setupVisibilityObserver(){typeof document>"u"||("oncontentvisibilityautostatechange"in this&&this.addEventListener("contentvisibilityautostatechange",this._onContentVisibilityChange),typeof IntersectionObserver<"u"&&!this._intersectionObserver&&(this._intersectionObserver=new IntersectionObserver(e=>{let t=e[e.length-1];t&&(this._ioOffscreen=!t.isIntersecting,this._isOffscreen=this._cvSkipped||this._ioOffscreen,this._updateWavyAnimationState())},{rootMargin:"200px"}),this._intersectionObserver.observe(this)))}_teardownVisibilityObserver(){this.removeEventListener("contentvisibilityautostatechange",this._onContentVisibilityChange),this._intersectionObserver&&(this._intersectionObserver.disconnect(),this._intersectionObserver=null),this._cvSkipped=!1,this._ioOffscreen=!1,this._isOffscreen=!1}_stopCustomCircularTrackAnimation(){this._customTrackAnim&&(this._customTrackAnim.cancel(),this._customTrackAnim=null,this._customTrackKey="")}_syncCustomCircularTrackAnimation(){if(!(this.type!=="linear"&&this.shape!=="wavy"&&this.indeterminate)||this._prefersReducedMotion()){this._stopCustomCircularTrackAnimation();return}let{stroke:t,gap:r,circumference:i}=this._getCircularGeometry(),a=r>0?r+t:0,s=Math.min(80,a/i*360),n=Math.max(0,340-2*s);if(Math.abs(n-289.07)<.2){this._stopCustomCircularTrackAnimation();return}let d=this.renderRoot?.querySelector(".circular .track");if(!d||typeof d.animate!="function")return;let p=Math.max(0,100-2*s),h=`${n.toFixed(2)}:${s.toFixed(2)}`;if(this._customTrackAnim&&this._customTrackKey===h)return;this._stopCustomCircularTrackAnimation();let u=d.animate([{strokeDasharray:`${n.toFixed(2)} ${(360-n).toFixed(2)}`,strokeDashoffset:`${-(20+s).toFixed(2)}`,easing:"cubic-bezier(0.4, 0, 0.2, 1)"},{strokeDasharray:`${p.toFixed(2)} ${(360-p).toFixed(2)}`,strokeDashoffset:`${-(310+s).toFixed(2)}`,easing:"cubic-bezier(0.4, 0, 0.2, 1)"},{strokeDasharray:`${n.toFixed(2)} ${(360-n).toFixed(2)}`,strokeDashoffset:`${-(380+s).toFixed(2)}`}],{duration:Lo,iterations:1/0,easing:"linear"}),f=this.renderRoot?.querySelector(".circular .active-track")?.getAnimations?.(),y=f?.find(_=>_.animationName==="circular-indeterminate-active")??f?.[0];y&&y.startTime!==null&&(u.startTime=y.startTime),this._customTrackAnim=u,this._customTrackKey=h}_setupResizeObserver(){if(this.type==="linear"){this._teardownResizeObserver();return}this._resizeObserver||typeof ResizeObserver>"u"||(this._resizeObserver=new ResizeObserver(()=>{this._syncCircularMetrics()}),this._resizeObserver.observe(this))}_teardownResizeObserver(){this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null)}_syncCircularMetrics(){if(this.type==="linear"||typeof window>"u")return;let e=this.getBoundingClientRect(),t=window.getComputedStyle(this),r=je(t.width)||je(t.getPropertyValue("--md-circular-progress-size"))||48,i=e.width>0?e.width:r,a=t.getPropertyValue("--md-circular-progress-track-gap").trim()||t.getPropertyValue("--md-progress-track-gap").trim(),s=a?Math.max(0,je(a,4)):4,n=t.getPropertyValue("--md-circular-progress-track-thickness").trim()||t.getPropertyValue("--md-progress-active-indicator-thickness").trim()||t.getPropertyValue("--md-progress-track-thickness").trim(),d=t.getPropertyValue("--md-circular-progress-active-indicator-width").trim(),p=i<32?Math.max(2.5,i/40*4):4;if(n)p=Math.max(1,je(n,4));else if(d)if(d.endsWith("px"))p=Math.max(1,parseFloat(d)||4);else{let y=parseFloat(d);if(Number.isFinite(y)&&y>0){let _=i>=40?8:0;p=Math.max(1,y/100*Math.max(16,i-_))}}let h=t.getPropertyValue("--md-circular-progress-wave-amplitude").trim()||t.getPropertyValue("--md-progress-wave-amplitude").trim(),u=h?Math.max(0,je(h,1.6)):1.6*(i/48),v=t.getPropertyValue("--md-circular-progress-wave-duration").trim()||t.getPropertyValue("--md-progress-wave-duration").trim(),f=v?Po(v,Et):Et;Math.abs(this._boxSize-i)>.05&&(this._boxSize=i),Math.abs(this._strokeWidth-p)>.05&&(this._strokeWidth=p),Math.abs(this._trackGap-s)>.05&&(this._trackGap=s),Math.abs(this._waveAmplitude-u)>.05&&(this._waveAmplitude=u),Math.abs(this._waveDurationMs-f)>.5&&(this._waveDurationMs=f,this._updateWavyAnimationState())}_getCircularGeometry(){let e=this._boxSize||48,t=this._strokeWidth||4,r=Math.max(0,this._trackGap??4),i=this.shape==="wavy",a=e/2,s=e/2;if(i){let h=this._waveAmplitude??1.6,u=e>=40?2:1,v=Math.max(4,e/2-u-h-t/2),f=N*v,y=Math.max(4,Math.round(f/14.5));return{size:e,cx:a,cy:s,r:v,stroke:t,gap:r,amp:h,frequency:y,circumference:f}}let n=e>=40?4:Math.max(0,(e-24)/16*4),d=Math.max(4,e/2-n-t/2),p=N*d;return{size:e,cx:a,cy:s,r:d,stroke:t,gap:r,amp:0,frequency:0,circumference:p}}_prefersReducedMotion(){return $i?$i.matches:typeof window<"u"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}_updateWavyAnimationState(){if(this._isOffscreen){this._stopWavyAnimation();return}this.shape==="wavy"&&this.type!=="linear"&&(this.indeterminate||this.clampedFraction>0)?this.indeterminate||this._waveDurationMs>0?this._startWavyAnimation():(this._stopWavyAnimation(),this._wavyPhase=0,this._renderWavyCircularFrame(this._prefersReducedMotion())):this._stopWavyAnimation()}_startWavyAnimation(){if(this._wavyAnimationActive||typeof requestAnimationFrame>"u")return;this._wavyAnimationActive=!0,this._wavyLastTs=0;let e=t=>{if(!this._wavyAnimationActive)return;this._wavyLastTs===0&&(this._wavyLastTs=t);let r=Math.min((t-this._wavyLastTs)/1e3,.1);this._wavyLastTs=t;let i=this._prefersReducedMotion(),a=Math.max(0,r),s=this._waveDurationMs<=0?0:i?Math.max(6e3,this._waveDurationMs):this._waveDurationMs;s>0&&(this._wavyPhase=(this._wavyPhase+a*1e3/s*N)%N),this._wavyElapsedMs=(this._wavyElapsedMs+a*1e3)%ke,this._renderWavyCircularFrame(i),this._wavyRafId=requestAnimationFrame(e)};this._wavyRafId=requestAnimationFrame(e)}_renderWavyCircularFrame(e=!1){this._wavyPathEl||(this._wavyPathEl=this.renderRoot?.querySelector(".active-track.wavy-circle")),this._wavyTrackEl||(this._wavyTrackEl=this.renderRoot?.querySelector(".circular .track"));let t=this._wavyPathEl,r=this._wavyTrackEl;if(!t)return;let{cx:i,cy:a,r:s,stroke:n,gap:d,amp:p,frequency:h,circumference:u}=this._getCircularGeometry(),v=d>0?d+n:0,f=0,y=0;if(this.indeterminate?{startAngle:f,sweepAngle:y}=Mo(this._wavyElapsedMs,e):y=this.clampedFraction*N,y<=.001?(t.setAttribute("d",""),t.setAttribute("opacity","0")):(t.setAttribute("d",zi(i,a,s,p,h,this._wavyPhase,f,y)),t.setAttribute("opacity","1")),r)if(y<=.001)r.setAttribute("stroke-dasharray",`${u} 0`),r.setAttribute("stroke-dashoffset","0"),r.setAttribute("opacity","1");else if(y>=N-.001)r.setAttribute("stroke-dasharray",`0 ${u}`),r.setAttribute("opacity","0");else{let _=y/N*u,k=f%N/N*u+_+v,g=Math.max(0,u-_-2*v);r.setAttribute("stroke-dasharray",`${g} ${u-g}`),r.setAttribute("stroke-dashoffset",`${-k}`),r.setAttribute("opacity",g>.1?"1":"0")}}_stopWavyAnimation(){this._wavyAnimationActive=!1,this._wavyRafId&&typeof cancelAnimationFrame<"u"&&(cancelAnimationFrame(this._wavyRafId),this._wavyRafId=0)}render(){let{ariaLabel:e,ariaValueText:t}=this;return l`
      <div
        class="progress ${x(this.getRenderClasses())}"
        role="progressbar"
        aria-label=${e||c}
        aria-valuetext=${t||c}
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?c:this.value}>
        ${this.type==="linear"?this.renderLinearIndicator():this.renderCircularIndicator()}
      </div>
    `}getRenderClasses(){let e=this.type==="linear";return{indeterminate:this.indeterminate,"four-color":this.fourColor,circular:!e,linear:e,wavy:this.shape==="wavy","registered-props":zo}}renderCircularIndicator(){let{size:e,cx:t,cy:r,r:i,stroke:a,gap:s,amp:n,frequency:d,circumference:p}=this._getCircularGeometry(),h=this.shape==="wavy",u=s>0?s+a:0;if(!h&&this.indeterminate){let g=Math.min(80,u/p*360),S=Math.max(0,340-2*g),$=Math.max(0,100-2*g),z=Math.max(0,270-2*g),P={"--_ind-track-max":`${S.toFixed(2)}`,"--_ind-track-max-comp":`${(360-S).toFixed(2)}`,"--_ind-track-min":`${$.toFixed(2)}`,"--_ind-track-min-comp":`${(360-$).toFixed(2)}`,"--_ind-offset-0":`${-(20+g).toFixed(2)}`,"--_ind-offset-50":`${-(310+g).toFixed(2)}`,"--_ind-offset-100":`${-(380+g).toFixed(2)}`,"--_ind-reduced-track":`${z.toFixed(2)}`,"--_ind-reduced-track-comp":`${(360-z).toFixed(2)}`,"--_ind-reduced-offset":`${-(90+g).toFixed(2)}`};return l`
        <svg viewBox="0 0 ${e} ${e}" style=${F(P)}>
          <circle class="track" cx=${t} cy=${r} r=${i} stroke-width=${a} pathLength="360"></circle>
          <circle class="active-track" cx=${t} cy=${r} r=${i} stroke-width=${a} pathLength="360"></circle>
        </svg>
      `}let v=this.indeterminate?.25:this.clampedFraction,f=`${p} 0`,y=0,_=1;if(v>=1)f=`0 ${p}`,_=0;else if(v>0){let g=v*p,S=g+u,$=Math.max(0,p-g-2*u);f=`${$} ${p-$}`,y=-S,_=$>.1?1:0}if(h){let g=v*N,S=g>.001?zi(t,r,i,n,d,this._wavyPhase,0,g):"";return l`
        <svg viewBox="0 0 ${e} ${e}">
          <circle
            class="track"
            cx=${t}
            cy=${r}
            r=${i}
            stroke-width=${a}
            stroke-dasharray=${f}
            stroke-dashoffset=${y}
            opacity=${_}></circle>
          <path
            class="active-track wavy-circle"
            stroke-width=${a}
            d=${S}
            opacity=${g>.001?1:0}></path>
        </svg>
      `}let E=`0 ${p}`,k=0;if(v>=1)E=`${p} 0`,k=1;else if(v>0){let g=v*p;E=`${g} ${p-g}`,k=1}return l`
      <svg viewBox="0 0 ${e} ${e}">
        <circle
          class="track"
          cx=${t}
          cy=${r}
          r=${i}
          stroke-width=${a}
          stroke-dasharray=${f}
          stroke-dashoffset=${y}
          opacity=${_}></circle>
        <circle
          class="active-track"
          cx=${t}
          cy=${r}
          r=${i}
          stroke-width=${a}
          stroke-dasharray=${E}
          stroke-dashoffset="0"
          opacity=${k}></circle>
      </svg>
    `}renderLinearIndicator(){let e=this.clampedFraction,t=this.clampedBufferFraction,r=!this.indeterminate&&this.buffer>0&&t<1&&e<1,i={},a={},s={};if(!this.indeterminate){e<=0?(i.left="0px",i.width="0px",i.opacity="0"):e>=1?(i.left="0px",i.width="100%"):(i.left="0px",i.width=`max(var(--_active-indicator-height), ${e*100}%)`);let p=r?`${t*100}%`:"100%",h=e>0?`calc(max(var(--_active-indicator-height), ${e*100}%) + var(--_track-gap))`:"0px";if(e>=1||r&&t<=e?(a.left="100%",a.width="0px"):e<=0?(a.left="0px",a.width=p):(a.left=h,a.width=`max(0px, calc(${p} - ${h}))`),r){let u=`calc(${t*100}% + var(--_track-gap))`,v=e>0?`max(${h}, ${u})`:u;s.left=v,s.width=`max(0px, calc(100% - ${v}))`}}let n=!r,d=this.indeterminate||e>=1||r;return l`
      <div class="dots" ?hidden=${n} style=${F(s)}></div>
      <div class="track-segment inactive-track" style=${F(a)}></div>
      <div class="indeterminate-tracks">
        <div class="track-segment indeterminate-track track-0"></div>
        <div class="track-segment indeterminate-track track-1"></div>
        <div class="track-segment indeterminate-track track-2"></div>
      </div>
      <div class="stop-indicator" ?hidden=${d}></div>
      <div class="bar primary-bar" style=${F(i)}>
        <div class="bar-inner"></div>
      </div>
      <div class="bar secondary-bar">
        <div class="bar-inner"></div>
      </div>
    `}};T(At);customElements.get("md-progress")||customElements.define("md-progress",At);function je(o,e=0){if(!o)return e;let t=parseFloat(o);return Number.isFinite(t)?t:e}function Po(o,e=Et){if(o==null)return e;let t=String(o).trim().toLowerCase();if(!t)return e;if(t.endsWith("ms")){let i=parseFloat(t);return Number.isFinite(i)&&i>=0?i:e}if(t.endsWith("s")){let i=parseFloat(t);return Number.isFinite(i)&&i>=0?i*1e3:e}let r=parseFloat(t);return Number.isFinite(r)&&r>=0?r:e}function br(o,e,t,r,i){if(i<=0)return 0;if(i>=1)return 1;let a=0,s=1,n=i;for(let p=0;p<8;p++){let h=1-n,u=3*h*h*n*o+3*h*n*n*t+n*n*n-i;if(Math.abs(u)<1e-6)break;u<0?a=n:s=n;let v=3*h*h*o+6*h*n*(t-o)+3*n*n*(1-t),f=Math.abs(v)>1e-6?n-u/v:(a+s)*.5;n=f>a&&f<s?f:(a+s)*.5}let d=1-n;return 3*d*d*n*e+3*d*n*n*r+n*n*n}function Mo(o,e=!1){let t=(o%ke+ke)%ke;if(e)return{startAngle:t/ke*N,sweepAngle:Math.PI*.5};let r=ke/2,i;if(t<r){let h=br(.2,0,0,1,t/r);i=vr+(fr-vr)*h}else{let h=br(.2,0,0,1,(t-r)/r);i=fr-(fr-vr)*h}let a=1080*(t/ke),s=Math.min(3,Math.floor(t/Ti)),n=t-s*Ti,d=n<Ii?br(.05,.7,.1,1,n/Ii):1,p=(s+d)*90;return{startAngle:(a+p)%360*Math.PI/180,sweepAngle:i*N}}function zi(o,e,t,r,i,a,s=0,n=N){if(!Number.isFinite(n)||n<=.001)return"";let d=Math.min(N,Math.max(0,n)),p=d>=N-.001,h=r*Math.min(1,d/.35),u=Math.max(96,i*16),v=p?u:Math.max(16,Math.ceil(d/N*u)),f=[],y=p?v:v+1;for(let _=0;_<y;_++){let k=_/v*d,g=s+k,S=t+h*Math.sin(i*k-a),$=o+S*Math.cos(g),z=e+S*Math.sin(g);f.push(`${_===0?"M":"L"} ${$.toFixed(2)} ${z.toFixed(2)}`)}return p&&f.push("Z"),f.join(" ")}function Do(o,e){return new CustomEvent("close-menu",{bubbles:!0,composed:!0,detail:{initiator:o,reason:e,itemPath:[o]}})}var yr=Do;var gr={SPACE:"Space",ENTER:"Enter"},xr={CLICK_SELECTION:"click-selection",KEYDOWN:"keydown"},No={ESCAPE:"Escape",SPACE:gr.SPACE,ENTER:gr.ENTER};function Ct(o){return Object.values(No).some(e=>e===o)}function Ri(o){return Object.values(gr).some(e=>e===o)}function Xe(o,e){let t=new Event("md-contains",{bubbles:!0,composed:!0}),r=[],i=s=>{r=s.composedPath()};return e.addEventListener("md-contains",i),o.dispatchEvent(t),e.removeEventListener("md-contains",i),r.length>0}var q={NONE:"none",LIST_ROOT:"list-root",FIRST_ITEM:"first-item",LAST_ITEM:"last-item"};ne();G();w();R();Oe();function _r(o,e=ae){let t=Ze(o,e);return t&&(t.tabIndex=0,t.focus()),t}function wr(o,e=ae){let t=kr(o,e);return t&&(t.tabIndex=0,t.focus()),t}function me(o,e=ae){for(let t=0;t<o.length;t++){let r=o[t];if(r.tabIndex===0&&e(r))return{item:r,index:t}}return null}function Ze(o,e=ae){for(let t of o)if(e(t))return t;return null}function kr(o,e=ae){for(let t=o.length-1;t>=0;t--){let r=o[t];if(e(r))return r}return null}function Bo(o,e,t=ae,r=!0){for(let i=1;i<o.length;i++){let a=(i+e)%o.length;if(a<e&&!r)return null;let s=o[a];if(t(s))return s}return o[e]?o[e]:null}function Fo(o,e,t=ae,r=!0){for(let i=1;i<o.length;i++){let a=(e-i+o.length)%o.length;if(a>e&&!r)return null;let s=o[a];if(t(s))return s}return o[e]?o[e]:null}function Er(o,e,t=ae,r=!0){if(e){let i=Bo(o,e.index,t,r);return i&&(i.tabIndex=0,i.focus()),i}else return _r(o,t)}function Ar(o,e,t=ae,r=!0){if(e){let i=Fo(o,e.index,t,r);return i&&(i.tabIndex=0,i.focus()),i}else return wr(o,t)}function Oi(){return new Event("request-activation",{bubbles:!0,composed:!0})}function ae(o){return!o.disabled}var L={ArrowDown:"ArrowDown",ArrowLeft:"ArrowLeft",ArrowUp:"ArrowUp",ArrowRight:"ArrowRight",Home:"Home",End:"End"},Ne=class{constructor(e){this.handleKeydown=h=>{let u=h.key;if(h.defaultPrevented||!this.isNavigableKey(u))return;let v=this.items;if(!v.length)return;let f=me(v,this.isActivatable);h.preventDefault();let y=this.isRtl(),_=y?L.ArrowRight:L.ArrowLeft,E=y?L.ArrowLeft:L.ArrowRight,k=null;switch(u){case L.ArrowDown:case E:k=Er(v,f,this.isActivatable,this.wrapNavigation());break;case L.ArrowUp:case _:k=Ar(v,f,this.isActivatable,this.wrapNavigation());break;case L.Home:k=_r(v,this.isActivatable);break;case L.End:k=wr(v,this.isActivatable);break;default:break}k&&f&&f.item!==k&&(f.item.tabIndex=-1)},this.onDeactivateItems=()=>{let h=this.items;for(let u of h)this.deactivateItem(u)},this.onRequestActivation=h=>{this.onDeactivateItems();let u=h.target;this.activateItem(u),u.focus()},this.onSlotchange=()=>{let h=this.items,u=!1;for(let f of h){if(!f.disabled&&f.tabIndex>-1&&!u){u=!0,f.tabIndex=0;continue}f.tabIndex=-1}if(u)return;let v=Ze(h,this.isActivatable);v&&(v.tabIndex=0)};let{isItem:t,getPossibleItems:r,isRtl:i,deactivateItem:a,activateItem:s,isNavigableKey:n,isActivatable:d,wrapNavigation:p}=e;this.isItem=t,this.getPossibleItems=r,this.isRtl=i,this.deactivateItem=a,this.activateItem=s,this.isNavigableKey=n,this.isActivatable=d,this.wrapNavigation=p??(()=>!0)}get items(){let e=this.getPossibleItems(),t=[];for(let r of e){if(this.isItem(r)){t.push(r);continue}let a=r.item;a&&this.isItem(a)&&t.push(a)}return t}activateNextItem(){let e=this.items,t=me(e,this.isActivatable);return t&&(t.item.tabIndex=-1),Er(e,t,this.isActivatable,this.wrapNavigation())}activatePreviousItem(){let e=this.items,t=me(e,this.isActivatable);return t&&(t.item.tabIndex=-1),Ar(e,t,this.isActivatable,this.wrapNavigation())}get slotItems(){return(this.renderRoot?.querySelector("slot")).assignedElements()}};var U={INDEX:0,ITEM:1,TEXT:2},St=class{constructor(e){this.getProperties=e,this.typeaheadRecords=[],this.typaheadBuffer="",this.cancelTypeaheadTimeout=0,this.isTypingAhead=!1,this.lastActiveRecord=null,this.onKeydown=t=>{this.isTypingAhead?this.typeahead(t):this.beginTypeahead(t)},this.endTypeahead=()=>{this.isTypingAhead=!1,this.typaheadBuffer="",this.typeaheadRecords=[]}}get items(){return this.getProperties().getItems()}get active(){return this.getProperties().active}beginTypeahead(e){this.active&&(e.code==="Space"||e.code==="Enter"||e.code.startsWith("Arrow")||e.code==="Escape"||(this.isTypingAhead=!0,this.typeaheadRecords=this.items.map((t,r)=>[r,t,t.typeaheadText.trim().toLowerCase()]),this.lastActiveRecord=this.typeaheadRecords.find(t=>t[U.ITEM].tabIndex===0)??null,this.lastActiveRecord&&(this.lastActiveRecord[U.ITEM].tabIndex=-1),this.typeahead(e)))}typeahead(e){if(e.defaultPrevented)return;if(clearTimeout(this.cancelTypeaheadTimeout),e.code==="Enter"||e.code.startsWith("Arrow")||e.code==="Escape"){this.endTypeahead(),this.lastActiveRecord&&(this.lastActiveRecord[U.ITEM].tabIndex=-1);return}e.code==="Space"&&e.preventDefault(),this.cancelTypeaheadTimeout=setTimeout(this.endTypeahead,this.getProperties().typeaheadBufferTime),this.typaheadBuffer+=e.key.toLowerCase();let t=this.lastActiveRecord?this.lastActiveRecord[U.INDEX]:-1,r=this.typeaheadRecords.length,i=d=>(d[U.INDEX]+r-t)%r,a=this.typeaheadRecords.filter(d=>!d[U.ITEM].disabled&&d[U.TEXT].startsWith(this.typaheadBuffer)).sort((d,p)=>i(d)-i(p));if(a.length===0){clearTimeout(this.cancelTypeaheadTimeout),this.lastActiveRecord&&(this.lastActiveRecord[U.ITEM].tabIndex=-1),this.endTypeahead();return}let s=this.typaheadBuffer.length===1,n;this.lastActiveRecord===a[0]&&s?n=a[1]??a[0]:n=a[0],this.lastActiveRecord&&(this.lastActiveRecord[U.ITEM].tabIndex=-1),this.lastActiveRecord=n,n[U.ITEM].tabIndex=0,n[U.ITEM].focus()}};var Li={END_START:"end-start",END_END:"end-end",START_START:"start-start",START_END:"start-end"},Cr=class{constructor(e,t){this.host=e,this.getProperties=t,this.surfaceStylesInternal={display:"none"},this.lastValues={isOpen:!1},this.host.addController(this)}get surfaceStyles(){return this.surfaceStylesInternal}async position(){let{surfaceEl:e,anchorEl:t,anchorCorner:r,surfaceCorner:i,positioning:a,xOffset:s,yOffset:n,repositionStrategy:d}=this.getProperties(),p=r.toLowerCase().trim(),h=i.toLowerCase().trim();if(!e||!t)return;let u=window.innerWidth,v=window.innerHeight,f=document.createElement("div");f.style.opacity="0",f.style.position="fixed",f.style.display="block",f.style.inset="0",document.body.appendChild(f);let y=f.getBoundingClientRect();f.remove();let _=window.innerHeight-y.bottom,E=window.innerWidth-y.right;this.surfaceStylesInternal={display:"block",opacity:"0"},this.host.requestUpdate(),await this.host.updateComplete,e.popover&&e.isConnected&&e.showPopover();let k=e.getSurfacePositionClientRect?e.getSurfacePositionClientRect():e.getBoundingClientRect(),g=t.getSurfacePositionClientRect?t.getSurfacePositionClientRect():t.getBoundingClientRect(),[S,$]=h.split("-"),[z,P]=p.split("-"),Z=getComputedStyle(e).direction==="ltr",{blockInset:J,blockOutOfBoundsCorrection:K,surfaceBlockProperty:at}=this.calculateBlock({surfaceRect:k,anchorRect:g,anchorBlock:z,surfaceBlock:S,yOffset:n,positioning:a,windowInnerHeight:v,blockScrollbarHeight:_});if(K){let Bt=S==="start"?"end":"start",Ft=z==="start"?"end":"start",ee=this.calculateBlock({surfaceRect:k,anchorRect:g,anchorBlock:Ft,surfaceBlock:Bt,yOffset:n,positioning:a,windowInnerHeight:v,blockScrollbarHeight:_});K>ee.blockOutOfBoundsCorrection&&(J=ee.blockInset,K=ee.blockOutOfBoundsCorrection,at=ee.surfaceBlockProperty)}let{inlineInset:se,inlineOutOfBoundsCorrection:Ce,surfaceInlineProperty:Ur}=this.calculateInline({surfaceRect:k,anchorRect:g,anchorInline:P,surfaceInline:$,xOffset:s,positioning:a,isLTR:Z,windowInnerWidth:u,inlineScrollbarWidth:E});if(Ce){let Bt=$==="start"?"end":"start",Ft=P==="start"?"end":"start",ee=this.calculateInline({surfaceRect:k,anchorRect:g,anchorInline:Ft,surfaceInline:Bt,xOffset:s,positioning:a,isLTR:Z,windowInnerWidth:u,inlineScrollbarWidth:E});Math.abs(Ce)>Math.abs(ee.inlineOutOfBoundsCorrection)&&(se=ee.inlineInset,Ce=ee.inlineOutOfBoundsCorrection,Ur=ee.surfaceInlineProperty)}d==="move"&&(J=J-K,se=se-Ce),this.surfaceStylesInternal={display:"block",opacity:"1",[at]:`${J}px`,[Ur]:`${se}px`},d==="resize"&&(K&&(this.surfaceStylesInternal.height=`${k.height-K}px`),Ce&&(this.surfaceStylesInternal.width=`${k.width-Ce}px`)),this.host.requestUpdate()}calculateBlock(e){let{surfaceRect:t,anchorRect:r,anchorBlock:i,surfaceBlock:a,yOffset:s,positioning:n,windowInnerHeight:d,blockScrollbarHeight:p}=e,h=n==="fixed"||n==="document"?1:0,u=n==="document"?1:0,v=a==="start"?1:0,f=a==="end"?1:0,_=(i!==a?1:0)*r.height+s,E=v*r.top+f*(d-r.bottom-p),k=v*window.scrollY-f*window.scrollY,g=Math.abs(Math.min(0,d-E-_-t.height));return{blockInset:h*E+u*k+_,blockOutOfBoundsCorrection:g,surfaceBlockProperty:a==="start"?"inset-block-start":"inset-block-end"}}calculateInline(e){let{isLTR:t,surfaceInline:r,anchorInline:i,anchorRect:a,surfaceRect:s,xOffset:n,positioning:d,windowInnerWidth:p,inlineScrollbarWidth:h}=e,u=d==="fixed"||d==="document"?1:0,v=d==="document"?1:0,f=t?1:0,y=t?0:1,_=r==="start"?1:0,E=r==="end"?1:0,g=(i!==r?1:0)*a.width+n,S=_*a.left+E*(p-a.right-h),$=_*(p-a.right-h)+E*a.left,z=f*S+y*$,P=_*window.scrollX-E*window.scrollX,Z=E*window.scrollX-_*window.scrollX,J=f*P+y*Z,K=Math.abs(Math.min(0,p-z-g-s.width)),at=u*z+g+v*J,se=r==="start"?"inset-inline-start":"inset-inline-end";return(d==="document"||d==="fixed")&&(r==="start"&&t||r==="end"&&!t?se="left":se="right"),{inlineInset:at,inlineOutOfBoundsCorrection:K,surfaceInlineProperty:se}}hostUpdate(){this.onUpdate()}hostUpdated(){this.onUpdate()}async onUpdate(){let e=this.getProperties(),t=!1;for(let[s,n]of Object.entries(e))if(t=t||n!==this.lastValues[s],t)break;let r=this.lastValues.isOpen!==e.isOpen,i=!!e.anchorEl,a=!!e.surfaceEl;t&&i&&a&&(this.lastValues.isOpen=e.isOpen,e.isOpen?(this.lastValues=e,await this.position(),e.onOpen()):r&&(await e.beforeClose(),this.close(),e.onClose()))}close(){this.surfaceStylesInternal={display:"none"},this.host.requestUpdate();let e=this.getProperties().surfaceEl;e?.popover&&e?.isConnected&&e.hidePopover()}},$r=200,Pi=new Set([L.ArrowDown,L.ArrowUp,L.Home,L.End]),qo=new Set([L.ArrowLeft,L.ArrowRight,...Pi]);function Vo(o=document){let e=o.activeElement;for(;e&&e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}var Sr=class extends b{static properties={anchor:{type:String},positioning:{type:String},quick:{type:Boolean},hasOverflow:{type:Boolean,attribute:"has-overflow"},open:{type:Boolean,reflect:!0},xOffset:{type:Number},yOffset:{type:Number},typeaheadDelay:{type:Number,attribute:"typeahead-delay"},anchorCorner:{type:String,attribute:"anchor-corner"},menuCorner:{type:String,attribute:"menu-corner"},stayOpenOnOutsideClick:{type:Boolean,attribute:"stay-open-on-outside-click"},stayOpenOnFocusout:{type:Boolean,attribute:"stay-open-on-focusout"},skipRestoreFocus:{type:Boolean,attribute:"skip-restore-focus"},defaultFocus:{type:String,attribute:"default-focus"},noNavigationWrap:{type:Boolean,attribute:"no-navigation-wrap"},variant:{type:String,reflect:!0},vertical:{type:Boolean,reflect:!0},baseline:{type:Boolean,reflect:!0},colorStyle:{type:String,attribute:"color-style",reflect:!0},vibrant:{type:Boolean,reflect:!0}};get openDirection(){return this.menuCorner.split("-")[0]==="start"?"DOWN":"UP"}get anchorElement(){return this.anchor?this.getRootNode().querySelector(`#${this.anchor}`):this.currentAnchorElement}set anchorElement(e){this.currentAnchorElement=e,this.requestUpdate("anchorElement")}get isVertical(){return!this.baseline&&this.variant!=="baseline"}get isBaseline(){return!this.isVertical}get isVibrant(){return this.vibrant||this.colorStyle==="vibrant"}constructor(){super(),this.anchor="",this.positioning="popover",this.quick=!1,this.hasOverflow=!1,this.open=!1,this.xOffset=0,this.yOffset=0,this.typeaheadDelay=$r,this.anchorCorner=Li.END_START,this.menuCorner=Li.START_START,this.stayOpenOnOutsideClick=!1,this.stayOpenOnFocusout=!1,this.skipRestoreFocus=!1,this.defaultFocus=q.FIRST_ITEM,this.noNavigationWrap=!1,this.typeaheadActive=!0,this.isSubmenu=!1,this.pointerPath=[],this.variant="vertical",this.vertical=!1,this.baseline=!1,this.colorStyle="standard",this.vibrant=!1,this.isRepositioning=!1,this.openCloseAnimationSignal=yi(),this.listController=new Ne({isItem:e=>e.hasAttribute("md-menu-item"),getPossibleItems:()=>this.slotItems,isRtl:()=>getComputedStyle(this).direction==="rtl",deactivateItem:e=>{e.selected=!1,e.tabIndex=-1},activateItem:e=>{e.selected=!0,e.tabIndex=0},isNavigableKey:e=>{if(!this.isSubmenu)return qo.has(e);let r=getComputedStyle(this).direction==="rtl"?L.ArrowLeft:L.ArrowRight;return e===r?!0:Pi.has(e)},wrapNavigation:()=>!this.noNavigationWrap}),this.lastFocusedElement=null,this.typeaheadController=new St(()=>({getItems:()=>this.items,typeaheadBufferTime:this.typeaheadDelay,active:this.typeaheadActive})),this.currentAnchorElement=null,this.internals=this.attachInternals(),this.menuPositionController=new Cr(this,()=>({anchorCorner:this.anchorCorner,surfaceCorner:this.menuCorner,surfaceEl:this.surfaceEl,anchorEl:this.anchorElement,positioning:this.positioning==="popover"?"document":this.positioning,isOpen:this.open,xOffset:this.xOffset,yOffset:this.yOffset,onOpen:this.onOpened,beforeClose:this.beforeClose,onClose:this.onClosed,repositionStrategy:this.hasOverflow&&this.positioning!=="popover"?"move":"resize"})),this.onWindowResize=()=>{this.isRepositioning||this.positioning!=="document"&&this.positioning!=="fixed"&&this.positioning!=="popover"||(this.isRepositioning=!0,this.reposition(),this.isRepositioning=!1)},this.handleFocusout=async e=>{let t=this.anchorElement;if(this.stayOpenOnFocusout||!this.open||this.pointerPath.includes(t))return;if(e.relatedTarget){if(Xe(e.relatedTarget,this)||this.pointerPath.length!==0&&Xe(e.relatedTarget,t))return}else if(this.pointerPath.includes(this))return;let r=this.skipRestoreFocus;this.skipRestoreFocus=!0,this.close(),await this.updateComplete,this.skipRestoreFocus=r},this.onOpened=async()=>{this.lastFocusedElement=Vo();let e=this.items,t=me(e);t&&this.defaultFocus!==q.NONE&&(t.item.tabIndex=-1);let r=!this.quick;switch(this.quick?this.dispatchEvent(new Event("opening")):r=!!await this.animateOpen(),this.defaultFocus){case q.FIRST_ITEM:let i=Ze(e);i&&(i.tabIndex=0,i.focus(),await i.updateComplete);break;case q.LAST_ITEM:let a=kr(e);a&&(a.tabIndex=0,a.focus(),await a.updateComplete);break;case q.LIST_ROOT:this.focus();break;default:case q.NONE:break}r||this.dispatchEvent(new Event("opened"))},this.beforeClose=async()=>{this.open=!1,this.skipRestoreFocus||this.lastFocusedElement?.focus?.(),this.quick||await this.animateClose()},this.onClosed=()=>{this.quick&&(this.dispatchEvent(new Event("closing")),this.dispatchEvent(new Event("closed")))},this.onWindowPointerdown=e=>{this.pointerPath=e.composedPath()},this.onDocumentClick=e=>{if(!this.open)return;let t=e.composedPath();!this.stayOpenOnOutsideClick&&!t.includes(this)&&!t.includes(this.anchorElement)&&(this.open=!1)},this.internals.role="menu",this.addEventListener("keydown",this.handleKeydown),this.addEventListener("keydown",this.captureKeydown,{capture:!0}),this.addEventListener("focusout",this.handleFocusout)}get items(){return this.listController.items}willUpdate(e){if(e.has("baseline")&&(this.baseline?(this.variant="baseline",this.vertical=!1):e.get("baseline")===!0&&(this.variant="vertical")),e.has("vertical")&&(this.vertical?(this.variant="vertical",this.baseline=!1):e.get("vertical")===!0&&(this.variant="baseline",this.baseline=!0)),e.has("variant")&&(this.variant==="baseline"?(this.vertical=!1,this.baseline=!0):(this.variant==="vertical"||this.variant==="expressive")&&(this.baseline=!1)),e.has("vibrant")&&(this.vibrant?this.colorStyle="vibrant":e.get("vibrant")===!0&&this.colorStyle==="vibrant"&&(this.colorStyle="standard")),e.has("colorStyle")&&(this.colorStyle==="vibrant"?this.vibrant=!0:e.get("colorStyle")!==void 0&&(this.vibrant=!1)),!!e.has("open")){if(this.open){this.removeAttribute("aria-hidden");return}this.setAttribute("aria-hidden","true")}}update(e){e.has("open")&&(this.open?this.setUpGlobalEventListeners():this.cleanUpGlobalEventListeners()),e.has("positioning")&&this.positioning==="popover"&&!this.showPopover&&(this.positioning="fixed"),super.update(e)}connectedCallback(){super.connectedCallback(),this.open&&this.setUpGlobalEventListeners()}disconnectedCallback(){super.disconnectedCallback(),this.cleanUpGlobalEventListeners()}render(){return this.renderSurface()}renderSurface(){return l`
      <div
        class="menu ${x(this.getSurfaceClasses())}"
        style=${F(this.menuPositionController.surfaceStyles)}
        popover=${this.positioning==="popover"?"manual":c}>
        ${this.renderElevation()}
        <div class="items">
          <div class="item-padding">${this.renderMenuItems()}</div>
        </div>
      </div>
    `}firstUpdated(e){super.firstUpdated?.(e),this.updateItemPositions()}updated(e){super.updated?.(e),(e.has("variant")||e.has("vertical")||e.has("baseline")||e.has("colorStyle")||e.has("vibrant"))&&this.updateItemPositions()}handleSlotChange(e){this.updateItemPositions(),this.listController.onSlotchange(e)}updateItemPositions(){let e=(this.slotItems??[]).filter(r=>r.hasAttribute?.("md-menu-item")||r.tagName?.toLowerCase()==="md-menu-item"||r.tagName?.toLowerCase()==="md-sub-menu");if(!this.isVertical){e.forEach(r=>r.removeAttribute("menu-position"));return}let t=e.length;e.forEach((r,i)=>{t===1?r.setAttribute("menu-position","single"):i===0?r.setAttribute("menu-position","first"):i===t-1?r.setAttribute("menu-position","last"):r.setAttribute("menu-position","middle")})}renderMenuItems(){return l`<slot
      @close-menu=${this.onCloseMenu}
      @deactivate-items=${this.onDeactivateItems}
      @request-activation=${this.onRequestActivation}
      @deactivate-typeahead=${this.handleDeactivateTypeahead}
      @activate-typeahead=${this.handleActivateTypeahead}
      @stay-open-on-focusout=${this.handleStayOpenOnFocusout}
      @close-on-focusout=${this.handleCloseOnFocusout}
      @slotchange=${this.handleSlotChange}></slot>`}renderElevation(){return l`<md-elevation part="elevation"></md-elevation>`}getSurfaceClasses(){return{open:this.open,fixed:this.positioning==="fixed","has-overflow":this.hasOverflow,vertical:this.isVertical,baseline:!this.isVertical,vibrant:this.isVibrant}}captureKeydown(e){e.target===this&&!e.defaultPrevented&&Ct(e.code)&&(e.preventDefault(),this.close()),this.typeaheadController.onKeydown(e)}async animateOpen(){let e=this.surfaceEl,t=this.slotEl;if(!e||!t)return!0;let r=this.openDirection;this.dispatchEvent(new Event("opening")),e.classList.toggle("animating",!0);let i=this.openCloseAnimationSignal.start(),a=e.offsetHeight,s=r==="UP",n=this.items,d=500,p=50,h=250,u=(d-h)/n.length,v=e.animate([{height:"0px"},{height:`${a}px`}],{duration:d,easing:D.EMPHASIZED}),f=t.animate([{transform:s?`translateY(-${a}px)`:""},{transform:""}],{duration:d,easing:D.EMPHASIZED}),y=e.animate([{opacity:0},{opacity:1}],p),_=[];for(let g=0;g<n.length;g++){let S=s?n.length-1-g:g,$=n[S],z=$.animate([{opacity:0},{opacity:1}],{duration:h,delay:u*g});$.classList.toggle("md-menu-hidden",!0),z.addEventListener("finish",()=>{$.classList.toggle("md-menu-hidden",!1)}),_.push([$,z])}let E=g=>{},k=new Promise(g=>{E=g});return i.addEventListener("abort",()=>{v.cancel(),f.cancel(),y.cancel(),_.forEach(([g,S])=>{g.classList.toggle("md-menu-hidden",!1),S.cancel()}),E(!0)}),v.addEventListener("finish",()=>{e.classList.toggle("animating",!1),this.openCloseAnimationSignal.finish(),E(!1)}),await k}animateClose(){let e,t,r=new Promise((P,Z)=>{e=P,t=Z}),i=this.surfaceEl,a=this.slotEl;if(!i||!a)return t(),r;let n=this.openDirection==="UP";this.dispatchEvent(new Event("closing")),i.classList.toggle("animating",!0);let d=this.openCloseAnimationSignal.start(),p=i.offsetHeight,h=this.items,u=150,v=50,f=u-v,y=50,_=50,E=.35,k=(u-_-y)/h.length,g=i.animate([{height:`${p}px`},{height:`${p*E}px`}],{duration:u,easing:D.EMPHASIZED_ACCELERATE}),S=a.animate([{transform:""},{transform:n?`translateY(-${p*(1-E)}px)`:""}],{duration:u,easing:D.EMPHASIZED_ACCELERATE}),$=i.animate([{opacity:1},{opacity:0}],{duration:v,delay:f}),z=[];for(let P=0;P<h.length;P++){let Z=n?P:h.length-1-P,J=h[Z],K=J.animate([{opacity:1},{opacity:0}],{duration:y,delay:_+k*P});K.addEventListener("finish",()=>{J.classList.toggle("md-menu-hidden",!0)}),z.push([J,K])}return d.addEventListener("abort",()=>{g.cancel(),S.cancel(),$.cancel(),z.forEach(([P,Z])=>{Z.cancel(),P.classList.toggle("md-menu-hidden",!1)}),t()}),g.addEventListener("finish",()=>{i.classList.toggle("animating",!1),z.forEach(([P])=>{P.classList.toggle("md-menu-hidden",!1)}),this.openCloseAnimationSignal.finish(),this.dispatchEvent(new Event("closed")),e(!0)}),r}handleKeydown(e){this.pointerPath=[],this.listController.handleKeydown(e)}setUpGlobalEventListeners(){document.addEventListener("click",this.onDocumentClick,{capture:!0}),window.addEventListener("pointerdown",this.onWindowPointerdown),document.addEventListener("resize",this.onWindowResize,{passive:!0}),window.addEventListener("resize",this.onWindowResize,{passive:!0})}cleanUpGlobalEventListeners(){document.removeEventListener("click",this.onDocumentClick,{capture:!0}),window.removeEventListener("pointerdown",this.onWindowPointerdown),document.removeEventListener("resize",this.onWindowResize),window.removeEventListener("resize",this.onWindowResize)}onCloseMenu(){this.close()}onDeactivateItems(e){e.stopPropagation(),this.listController.onDeactivateItems()}onRequestActivation(e){e.stopPropagation(),this.listController.onRequestActivation(e)}handleDeactivateTypeahead(e){e.stopPropagation(),this.typeaheadActive=!1}handleActivateTypeahead(e){e.stopPropagation(),this.typeaheadActive=!0}handleStayOpenOnFocusout(e){e.stopPropagation(),this.stayOpenOnFocusout=!0}handleCloseOnFocusout(e){e.stopPropagation(),this.stayOpenOnFocusout=!1}close(){this.open=!1,this.slotItems.forEach(t=>{t.close?.()})}show(){this.open=!0}activateNextItem(){return this.listController.activateNextItem()??null}activatePreviousItem(){return this.listController.activatePreviousItem()??null}reposition(){this.open&&this.menuPositionController.position()}get slotItems(){return this.renderRoot?.querySelector("slot")?.assignedElements({flatten:!0})??[]}get surfaceEl(){return this.renderRoot.querySelector(".menu")}get slotEl(){return this.renderRoot.querySelector("slot")}static styles=[m`
      :host {
        --md-elevation-level: var(--md-menu-container-elevation, 2);
        --md-elevation-shadow-color: var(--md-menu-container-shadow-color, var(--md-sys-color-shadow, #000));
        --md-menu-container-shape: var(--md-sys-shape-corner-large, 16px);
        --md-menu-container-color: var(--md-sys-color-surface-container-low, #f7f2fa);
        --md-menu-item-one-line-container-height: 48px;
        --md-menu-item-leading-space: 12px;
        --md-menu-item-trailing-space: 12px;
        --md-menu-item-top-space: 8px;
        --md-menu-item-bottom-space: 8px;
        --md-menu-item-between-space: 8px;
        --md-menu-item-icon-size: 20px;
        --md-menu-item-shape: var(--md-sys-shape-corner-extra-small, 4px);
        --md-menu-item-selected-shape: var(--md-sys-shape-corner-medium, 12px);
        min-width: 112px;
        max-width: var(--md-menu-container-max-width, 280px);
        color: unset;
        display: contents;
      }
      md-focus-ring {
        --md-focus-ring-shape: var(--md-menu-container-shape, var(--md-sys-shape-corner-large, 16px));
      }
      .menu {
        border-radius: var(--md-menu-container-shape, var(--md-sys-shape-corner-large, 16px));
        display: none;
        inset: auto;
        border: none;
        padding: 0px;
        overflow: visible;
        background-color: rgba(0, 0, 0, 0);
        color: inherit;
        opacity: 0;
        z-index: 20;
        position: absolute;
        user-select: none;
        max-height: inherit;
        height: inherit;
        min-width: inherit;
        max-width: inherit;
      }
      .menu::backdrop {
        display: none;
      }
      .fixed {
        position: fixed;
      }
      .items {
        display: block;
        list-style-type: none;
        margin: 0;
        outline: none;
        box-sizing: border-box;
        background-color: var(--md-menu-container-color, var(--md-sys-color-surface-container-low, #f7f2fa));
        height: inherit;
        max-height: inherit;
        overflow: auto;
        min-width: inherit;
        max-width: inherit;
        border-radius: inherit;
      }
      .item-padding {
        padding: 8px 6px;
      }
      .has-overflow:not([popover]) .items {
        overflow: visible;
      }
      .has-overflow.animating .items,
      .animating .items {
        overflow: hidden;
      }
      .has-overflow.animating .items {
        pointer-events: none;
      }
      .animating ::slotted(.md-menu-hidden) {
        opacity: 0;
      }
      slot {
        display: block;
        height: inherit;
        max-height: inherit;
      }
      ::slotted(:is(md-divider, [role='separator'])) {
        margin: 6px 12px;
      }

      /* Baseline variant overrides */
      :host([variant='baseline']),
      :host([baseline]) {
        --md-menu-container-shape: var(--md-sys-shape-corner-extra-small, 4px);
        --md-menu-container-color: var(--md-sys-color-surface-container, #f3edf7);
        --md-menu-item-one-line-container-height: 48px;
        --md-menu-item-leading-space: 12px;
        --md-menu-item-trailing-space: 12px;
        --md-menu-item-top-space: 8px;
        --md-menu-item-bottom-space: 8px;
        --md-menu-item-between-space: 8px;
        --md-menu-item-icon-size: 20px;
        --md-menu-item-shape: 0px;
        --md-menu-item-selected-shape: 0px;
      }
      .menu.baseline {
        border-radius: var(--md-menu-container-shape, var(--md-sys-shape-corner-extra-small, 4px));
      }
      .menu.baseline md-focus-ring {
        --md-focus-ring-shape: var(--md-menu-container-shape, var(--md-sys-shape-corner-extra-small, 4px));
      }
      .menu.baseline .items {
        background-color: var(--md-menu-container-color, var(--md-sys-color-surface-container, #f3edf7));
      }
      .menu.baseline .item-padding {
        padding-block: 8px;
        padding-inline: 0px;
      }
      :host([variant='baseline']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])),
      :host([baseline]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])) {
        margin: 0;
        border-radius: 0 !important;
      }
      :host([variant='baseline']) ::slotted([selected]),
      :host([baseline]) ::slotted([selected]) {
        border-radius: 0 !important;
      }
      :host([variant='baseline']) ::slotted(:is(md-divider, [role='separator'])),
      :host([baseline]) ::slotted(:is(md-divider, [role='separator'])) {
        margin: 8px 0;
      }

      /* ===================================================================
       * Material 3 Expressive Vertical Menu Specifications (Default)
       * =================================================================== */
      :host([variant='vertical']),
      :host([variant='expressive']),
      :host([vertical]) {
        --md-menu-container-shape: var(--md-sys-shape-corner-large, 16px);
        --md-menu-container-color: var(--md-sys-color-surface-container-low, #f7f2fa);
        --md-menu-item-one-line-container-height: 48px;
        --md-menu-item-leading-space: 12px;
        --md-menu-item-trailing-space: 12px;
        --md-menu-item-top-space: 8px;
        --md-menu-item-bottom-space: 8px;
        --md-menu-item-between-space: 8px;
        --md-menu-item-icon-size: 20px;
        --md-menu-item-shape: var(--md-sys-shape-corner-extra-small, 4px);
        --md-menu-item-selected-shape: var(--md-sys-shape-corner-medium, 12px);
      }

      .menu.vertical {
        border-radius: var(--md-menu-container-shape, var(--md-sys-shape-corner-large, 16px));
      }
      .menu.vertical md-focus-ring {
        --md-focus-ring-shape: var(--md-menu-container-shape, var(--md-sys-shape-corner-large, 16px));
      }
      .menu.vertical .items {
        background-color: var(--md-menu-container-color, var(--md-sys-color-surface-container-low, #f7f2fa));
      }
      .menu.vertical .item-padding {
        padding: 8px 6px;
      }

      /* Vibrant theme for vertical menus */
      :host([variant='vertical'][color-style='vibrant']),
      :host([variant='vertical'][vibrant]),
      :host([variant='expressive'][color-style='vibrant']),
      :host([variant='expressive'][vibrant]),
      :host([vertical][color-style='vibrant']),
      :host([vertical][vibrant]),
      :host([vibrant]),
      :host([color-style='vibrant']) {
        --md-menu-container-color: var(--md-sys-color-tertiary-container, #ffd8e4);
        --md-menu-item-container-color: transparent;
        --md-menu-item-label-text-color: var(--md-sys-color-on-tertiary-container, #31111d);
        --md-menu-item-leading-icon-color: var(--md-sys-color-on-tertiary-container, #31111d);
        --md-menu-item-trailing-icon-color: var(--md-sys-color-on-tertiary-container, #31111d);
        --md-menu-item-supporting-text-color: var(--md-sys-color-on-tertiary-container, #31111d);
        --md-menu-item-selected-container-color: var(--md-sys-color-tertiary, #7d5260);
        --md-menu-item-selected-label-text-color: var(--md-sys-color-on-tertiary, #ffffff);
        --md-menu-item-selected-icon-color: var(--md-sys-color-on-tertiary, #ffffff);
        --md-ripple-hover-color: var(--md-sys-color-on-tertiary-container, #31111d);
        --md-ripple-pressed-color: var(--md-sys-color-on-tertiary-container, #31111d);
      }

      .menu.vertical.vibrant .items,
      .menu:not(.baseline).vibrant .items {
        background-color: var(--md-menu-container-color, var(--md-sys-color-tertiary-container, #ffd8e4));
      }

      /* Slotted item margins and shape morphing in vertical menus */
      :host(:not([variant='baseline']):not([baseline])) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])) {
        margin: 2px 4px;
        border-radius: var(--md-menu-item-shape, 4px);
        transition:
          border-radius 200ms cubic-bezier(0.2, 0, 0, 1),
          background-color 200ms cubic-bezier(0.2, 0, 0, 1);
      }

      /* First child in vertical menu */
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='first']),
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):first-of-type),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='first']),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):first-of-type),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='first']),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):first-of-type),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='first']),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):first-of-type) {
        border-start-start-radius: var(--md-sys-shape-corner-medium, 12px);
        border-start-end-radius: var(--md-sys-shape-corner-medium, 12px);
        border-end-start-radius: var(--md-sys-shape-corner-extra-small, 4px);
        border-end-end-radius: var(--md-sys-shape-corner-extra-small, 4px);
      }

      /* Last child in vertical menu */
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='last']),
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):last-of-type),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='last']),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):last-of-type),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='last']),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):last-of-type),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='last']),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):last-of-type) {
        border-start-start-radius: var(--md-sys-shape-corner-extra-small, 4px);
        border-start-end-radius: var(--md-sys-shape-corner-extra-small, 4px);
        border-end-start-radius: var(--md-sys-shape-corner-medium, 12px);
        border-end-end-radius: var(--md-sys-shape-corner-medium, 12px);
      }

      /* Single child in vertical menu */
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='single']),
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):only-of-type),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='single']),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):only-of-type),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='single']),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):only-of-type),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item])[menu-position='single']),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):only-of-type) {
        border-radius: var(--md-sys-shape-corner-medium, 12px);
      }

      /* Hover and focus morphing in vertical menu */
      :host(:not([variant='baseline']):not([baseline])) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):hover),
      :host(:not([variant='baseline']):not([baseline]))
        ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):focus-within),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):hover),
      :host([variant='vertical']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):focus-within),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):hover),
      :host([variant='expressive']) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):focus-within),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):hover),
      :host([vertical]) ::slotted(:is(md-menu-item, md-sub-menu, [md-menu-item]):focus-within) {
        border-radius: var(--md-sys-shape-corner-medium, 12px);
      }

      /* Selected state pill in vertical menu */
      :host(:not([variant='baseline']):not([baseline])) ::slotted([selected]),
      :host([variant='vertical']) ::slotted([selected]),
      :host([variant='expressive']) ::slotted([selected]),
      :host([vertical]) ::slotted([selected]) {
        border-radius: var(--md-sys-shape-corner-medium, 12px) !important;
      }

      /* Inset dividers in vertical menu */
      :host(:not([variant='baseline']):not([baseline])) ::slotted(:is(md-divider, [role='separator'])),
      :host([variant='vertical']) ::slotted(:is(md-divider, [role='separator'])),
      :host([variant='expressive']) ::slotted(:is(md-divider, [role='separator'])),
      :host([vertical]) ::slotted(:is(md-divider, [role='separator'])) {
        margin: 6px 12px;
      }

      /* Vertical menu grouping gap support */
      :host(:not([variant='baseline']):not([baseline])) ::slotted([data-gap]),
      :host([variant='vertical']) ::slotted([data-gap]),
      :host([variant='expressive']) ::slotted([data-gap]),
      :host([vertical]) ::slotted([data-gap]) {
        margin-bottom: 8px;
      }

      @media (forced-colors: active) {
        .menu {
          border-style: solid;
          border-color: CanvasText;
          border-width: 1px;
        }
      }
    `]};customElements.define("md-menu",Sr);w();R();ie();var Di=Symbol.for(""),Uo=o=>{if(o?.r===Di)return o?._$litStatic$};var ve=(o,...e)=>({_$litStatic$:e.reduce((t,r,i)=>t+(a=>{if(a._$litStatic$!==void 0)return a._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${a}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+o[i+1],o[0]),r:Di}),Mi=new Map,Tr=o=>(e,...t)=>{let r=t.length,i,a,s=[],n=[],d,p=0,h=!1;for(;p<r;){for(d=e[p];p<r&&(a=t[p],(i=Uo(a))!==void 0);)d+=i+e[++p],h=!0;p!==r&&n.push(a),s.push(d),p++}if(p===r&&s.push(e[r]),h){let u=s.join("$$lit$$");(e=Mi.get(u))===void 0&&(s.raw=s,Mi.set(u,e=s)),t=n}return o(e,...t)},fe=Tr(l),Yn=Tr(si),Gn=Tr(ni);H();we();Y();w();Y();var Be=Symbol("onReportValidity"),$t=Symbol("privateCleanupFormListeners"),Tt=Symbol("privateDoNotReportInvalid"),It=Symbol("privateIsSelfReportingValidity"),zt=Symbol("privateCallOnReportValidity");function Rt(o){var e,t,r;class i extends o{constructor(...s){super(...s),this[e]=new AbortController,this[t]=!1,this[r]=!1,!!1&&this.addEventListener("invalid",n=>{this[Tt]||!n.isTrusted||this.addEventListener("invalid",()=>{this[zt](n)},{once:!0})},{capture:!0})}checkValidity(){this[Tt]=!0;let s=super.checkValidity();return this[Tt]=!1,s}reportValidity(){this[It]=!0;let s=super.reportValidity();return s&&this[zt](null),this[It]=!1,s}[(e=$t,t=Tt,r=It,zt)](s){let n=s?.defaultPrevented;n||(this[Be](s),!(!n&&s?.defaultPrevented))||(this[It]||Ko(this[I].form,this))&&this.focus()}[Be](s){throw new Error("Implement [onReportValidity]")}formAssociatedCallback(s){super.formAssociatedCallback&&super.formAssociatedCallback(s),this[$t].abort(),s&&(this[$t]=new AbortController,Ho(this,s,()=>{this[zt](null)},this[$t].signal))}}return i}function Ho(o,e,t,r){let i=Wo(e),a=!1,s,n=!1;i.addEventListener("before",()=>{n=!0,s=new AbortController,a=!1,o.addEventListener("invalid",()=>{a=!0},{signal:s.signal})},{signal:r}),i.addEventListener("after",()=>{n=!1,s?.abort(),!a&&t()},{signal:r}),e.addEventListener("submit",()=>{n||t()},{signal:r})}var Ir=new WeakMap;function Wo(o){if(!Ir.has(o)){let e=new EventTarget;Ir.set(o,e);for(let t of["reportValidity","requestSubmit"]){let r=o[t];o[t]=function(){e.dispatchEvent(new Event("before"));let i=Reflect.apply(r,this,arguments);return e.dispatchEvent(new Event("after")),i}}}return Ir.get(o)}function Ko(o,e){if(!o)return!0;let t;for(let r of o.elements)if(r.matches(":invalid")){t=r;break}return t===e}w();R();Oe();var zr=class extends b{static properties={color:{type:String},disabled:{type:Boolean,reflect:!0},error:{type:Boolean,reflect:!0},focused:{type:Boolean,reflect:!0},label:{type:String},populated:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0},resizable:{type:Boolean,reflect:!0},supportingText:{type:String,attribute:"supporting-text"},errorText:{type:String,attribute:"error-text"},count:{type:Number},max:{type:Number},hasStart:{type:Boolean,attribute:"has-start",reflect:!0},hasEnd:{type:Boolean,attribute:"has-end",reflect:!0},isAnimating:{type:Boolean},refreshErrorAlert:{type:Boolean},disableTransitions:{type:Boolean}};constructor(){super(...arguments),this.color="outlined",this.disabled=!1,this.error=!1,this.focused=!1,this.label="",this.populated=!1,this.required=!1,this.resizable=!1,this.supportingText="",this.errorText="",this.count=-1,this.max=-1,this.hasStart=!1,this.hasEnd=!1,this.isAnimating=!1,this.refreshErrorAlert=!1,this.disableTransitions=!1}get counterText(){let e=this.count??-1,t=this.max??-1;return e<0||t<=0?"":`${e} / ${t}`}get supportingOrErrorText(){return this.error&&this.errorText?this.errorText:this.supportingText}reannounceError(){this.refreshErrorAlert=!0}update(e){e.has("disabled")&&e.get("disabled")!==void 0&&(this.disableTransitions=!0),this.disabled&&this.focused&&(e.set("focused",!0),this.focused=!1),this.animateLabelIfNeeded({wasFocused:e.get("focused"),wasPopulated:e.get("populated")}),super.update(e)}render(){let e=this.renderLabel(!0),t=this.renderLabel(!1),r=this.color=="outlined"?this.renderOutline(e):l`${this.renderBackground()} ${this.renderIndicator()}`,i={disabled:this.disabled,"disable-transitions":this.disableTransitions,error:this.error&&!this.disabled,focused:this.focused,"with-start":this.hasStart,"with-end":this.hasEnd,populated:this.populated,resizable:this.resizable,required:this.required,"no-label":!this.label};return l`
      <div class="wrapper ${this.color}">
        <div class="field ${x(i)}">
          <div class="container-overflow">
            ${r}
            <div class="container">
              <div class="start">
                <slot name="start"></slot>
              </div>
              <div class="middle">
                <div class="label-wrapper">${t} ${this.color=="outlined"?c:e}</div>
                <div class="content">
                  <slot></slot>
                </div>
              </div>
              <div class="end">
                <slot name="end"></slot>
              </div>
            </div>
          </div>
          ${this.renderSupportingText()}
        </div>
      </div>
    `}renderOutline(e){return l`
      <div class="outline">
        <div class="outline-start"></div>
        <div class="outline-notch">
          <div class="outline-panel-inactive"></div>
          <div class="outline-panel-active"></div>
          <div class="outline-label">${e}</div>
        </div>
        <div class="outline-end"></div>
      </div>
    `}renderBackground(){return l`
      <div class="background"></div>
      <div class="state-layer"></div>
    `}renderIndicator(){return l`<div class="active-indicator"></div>`}updated(e){(e.has("supportingText")||e.has("errorText")||e.has("count")||e.has("max"))&&this.updateSlottedAriaDescribedBy(),this.refreshErrorAlert&&requestAnimationFrame(()=>{this.refreshErrorAlert=!1}),this.disableTransitions&&requestAnimationFrame(()=>{this.disableTransitions=!1})}renderSupportingText(){let{supportingOrErrorText:e,counterText:t}=this;if(!e&&!t)return c;let r=l`<span>${e}</span>`,i=t?l`<span class="counter">${t}</span>`:c,s=this.error&&this.errorText&&!this.refreshErrorAlert?"alert":c;return l`
      <div class="supporting-text" role=${s}>${r}${i}</div>
      <slot name="aria-describedby" @slotchange=${this.updateSlottedAriaDescribedBy}></slot>
    `}updateSlottedAriaDescribedBy(){for(let e of this.slottedAriaDescribedBy)$e(l`${this.supportingOrErrorText} ${this.counterText}`,e),e.setAttribute("hidden","")}renderLabel(e){if(!this.label)return c;let t;e?t=this.focused||this.populated||this.isAnimating:t=!this.focused&&!this.populated&&!this.isAnimating;let r={hidden:!t,floating:e,resting:!e},i=`${this.label}${this.required?"*":""}`;return l` <span class="label ${x(r)}" aria-hidden=${!t}>${i}</span> `}animateLabelIfNeeded({wasFocused:e,wasPopulated:t}){if(!this.label)return;e??(e=this.focused),t??(t=this.populated);let r=e||t,i=this.focused||this.populated;r!==i&&(this.isAnimating=!0,this.labelAnimation?.cancel(),this.labelAnimation=this.floatingLabelEl?.animate(this.getLabelKeyframes(),{duration:150,easing:D.STANDARD}),this.labelAnimation?.addEventListener("finish",()=>{this.isAnimating=!1}))}getLabelKeyframes(){let{floatingLabelEl:e,restingLabelEl:t}=this;if(!e||!t)return[];let{x:r,y:i,height:a}=e.getBoundingClientRect(),{x:s,y:n,height:d}=t.getBoundingClientRect(),p=e.scrollWidth,h=t.scrollWidth,u=h/p,v=s-r,f=n-i+Math.round((d-a*u)/2),y=`translateX(${v}px) translateY(${f}px) scale(${u})`,_="translateX(0) translateY(0) scale(1)",E=t.clientWidth,g=h>E?`${E/u}px`:"";return this.focused||this.populated?[{transform:y,width:g},{transform:_,width:g}]:[{transform:_,width:g},{transform:y,width:g}]}getSurfacePositionClientRect(){return this.containerEl.getBoundingClientRect()}get slottedAriaDescribedBy(){return O(this,{slot:"aria-describedby"})}get floatingLabelEl(){return this.renderRoot?.querySelector(".label.floating")}get restingLabelEl(){return this.renderRoot?.querySelector(".label.resting")}get containerEl(){return this.renderRoot?.querySelector(".container")}static styles=[m`
      .wrapper {
        display: inline-flex;
        resize: both;
        max-width: 100%;
        width: 100%;
      }

      .field {
        display: flex;
        flex: 1;
        flex-direction: column;
        writing-mode: horizontal-tb;
        max-width: 100%;
      }

      .container-overflow {
        border-start-start-radius: var(--_container-shape-start-start);
        border-start-end-radius: var(--_container-shape-start-end);
        border-end-end-radius: var(--_container-shape-end-end);
        border-end-start-radius: var(--_container-shape-end-start);
        display: flex;
        height: 100%;
        position: relative;
      }

      .container {
        align-items: center;
        border-radius: inherit;
        display: flex;
        flex: 1;
        max-height: 100%;
        min-height: 100%;
        min-width: min-content;
        position: relative;
      }

      .field,
      .container-overflow {
        resize: inherit;
      }

      .resizable:not(.disabled) .container {
        resize: inherit;
        overflow: hidden;
      }

      .disabled {
        pointer-events: none;
      }

      @layer styles {
        .start,
        .middle,
        .end {
          display: flex;
          box-sizing: border-box;
          height: 100%;
          position: relative;
        }

        .start {
          color: var(--_leading-content-color);
        }

        .end {
          color: var(--_trailing-content-color);
        }

        .start,
        .end {
          align-items: center;
          justify-content: center;
        }

        .with-start .start,
        .with-end .end {
          min-width: 48px;
        }

        .with-start .start {
          margin-inline-end: 4px;
        }

        .with-end .end {
          margin-inline-start: 4px;
        }

        .middle {
          align-items: stretch;
          align-self: baseline;
          flex: 1;
        }

        .content {
          color: var(--_content-color);
          display: flex;
          flex: 1;
          opacity: 0;
          transition: opacity 83ms cubic-bezier(0.2, 0, 0, 1);
        }

        .no-label .content,
        .focused .content,
        .populated .content {
          opacity: 1;
          transition-delay: 67ms;
        }

        :is(.disabled, .disable-transitions) .content {
          transition: none;
        }

        .content ::slotted(*) {
          all: unset;
          color: currentColor;
          font-family: var(--_content-font);
          font-size: var(--_content-size);
          line-height: var(--_content-line-height);
          font-weight: var(--_content-weight);
          width: 100%;
          overflow-wrap: revert;
          white-space: revert;
        }

        .content ::slotted(:not(textarea)) {
          padding-top: var(--_top-space);
          padding-bottom: var(--_bottom-space);
        }

        .content ::slotted(textarea) {
          margin-top: var(--_top-space);
          margin-bottom: var(--_bottom-space);
        }

        :hover .content {
          color: var(--_hover-content-color);
        }

        :hover .start {
          color: var(--_hover-leading-content-color);
        }

        :hover .end {
          color: var(--_hover-trailing-content-color);
        }

        .focused .content {
          color: var(--_focus-content-color);
        }

        .focused .start {
          color: var(--_focus-leading-content-color);
        }

        .focused .end {
          color: var(--_focus-trailing-content-color);
        }

        .disabled .content {
          color: var(--_disabled-content-color);
        }

        .disabled.no-label .content,
        .disabled.focused .content,
        .disabled.populated .content {
          opacity: var(--_disabled-content-opacity);
        }

        .disabled .start {
          color: var(--_disabled-leading-content-color);
          opacity: var(--_disabled-leading-content-opacity);
        }

        .disabled .end {
          color: var(--_disabled-trailing-content-color);
          opacity: var(--_disabled-trailing-content-opacity);
        }

        .error .content {
          color: var(--_error-content-color);
        }

        .error .start {
          color: var(--_error-leading-content-color);
        }

        .error .end {
          color: var(--_error-trailing-content-color);
        }

        .error:hover .content {
          color: var(--_error-hover-content-color);
        }

        .error:hover .start {
          color: var(--_error-hover-leading-content-color);
        }

        .error:hover .end {
          color: var(--_error-hover-trailing-content-color);
        }

        .error.focused .content {
          color: var(--_error-focus-content-color);
        }

        .error.focused .start {
          color: var(--_error-focus-leading-content-color);
        }

        .error.focused .end {
          color: var(--_error-focus-trailing-content-color);
        }
      }

      @layer hcm {
        @media (forced-colors: active) {
          .disabled :is(.start, .content, .end) {
            color: GrayText;
            opacity: 1;
          }
        }
      }

      @layer styles {
        .label {
          box-sizing: border-box;
          color: var(--_label-text-color);
          overflow: hidden;
          max-width: 100%;
          text-overflow: ellipsis;
          white-space: nowrap;
          z-index: 1;
          font-family: var(--_label-text-font);
          font-size: var(--_label-text-size);
          line-height: var(--_label-text-line-height);
          font-weight: var(--_label-text-weight);
          width: min-content;
        }

        .label-wrapper {
          inset: 0;
          pointer-events: none;
          position: absolute;
        }

        .label.resting {
          position: absolute;
          top: var(--_top-space);
        }

        .label.floating {
          font-size: var(--_label-text-populated-size);
          line-height: var(--_label-text-populated-line-height);
          transform-origin: top left;
        }

        .label.hidden {
          opacity: 0;
        }

        .no-label .label {
          display: none;
        }

        .label-wrapper {
          inset: 0;
          position: absolute;
          text-align: initial;
        }

        :hover .label {
          color: var(--_hover-label-text-color);
        }

        .focused .label {
          color: var(--_focus-label-text-color);
        }

        .disabled .label {
          color: var(--_disabled-label-text-color);
        }

        .disabled .label:not(.hidden) {
          opacity: var(--_disabled-label-text-opacity);
        }

        .error .label {
          color: var(--_error-label-text-color);
        }

        .error:hover .label {
          color: var(--_error-hover-label-text-color);
        }

        .error.focused .label {
          color: var(--_error-focus-label-text-color);
        }
      }

      @layer hcm {
        @media (forced-colors: active) {
          .disabled .label:not(.hidden) {
            color: GrayText;
            opacity: 1;
          }
        }
      }

      @layer styles {
        .supporting-text {
          color: var(--_supporting-text-color);
          display: flex;
          font-family: var(--_supporting-text-font);
          font-size: var(--_supporting-text-size);
          line-height: var(--_supporting-text-line-height);
          font-weight: var(--_supporting-text-weight);
          gap: 16px;
          justify-content: space-between;
          padding-inline-start: var(--_supporting-text-leading-space);
          padding-inline-end: var(--_supporting-text-trailing-space);
          padding-top: var(--_supporting-text-top-space);
        }

        .supporting-text :nth-child(2) {
          flex-shrink: 0;
        }

        :hover .supporting-text {
          color: var(--_hover-supporting-text-color);
        }

        .focus .supporting-text {
          color: var(--_focus-supporting-text-color);
        }

        .disabled .supporting-text {
          color: var(--_disabled-supporting-text-color);
          opacity: var(--_disabled-supporting-text-opacity);
        }

        .error .supporting-text {
          color: var(--_error-supporting-text-color);
        }

        .error:hover .supporting-text {
          color: var(--_error-hover-supporting-text-color);
        }

        .error.focus .supporting-text {
          color: var(--_error-focus-supporting-text-color);
        }
      }

      @layer hcm {
        @media (forced-colors: active) {
          .disabled .supporting-text {
            color: GrayText;
            opacity: 1;
          }
        }
      }
    `,m`
      @layer styles {
        .wrapper.outlined {
          --_bottom-space: var(--md-outlined-field-bottom-space, 16px);
          --_content-color: var(--md-outlined-field-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_content-font: var(
            --md-outlined-field-content-font,
            var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_content-line-height: var(
            --md-outlined-field-content-line-height,
            var(--md-sys-typescale-body-large-line-height, 1.5rem)
          );
          --_content-size: var(--md-outlined-field-content-size, var(--md-sys-typescale-body-large-size, 1rem));
          --_content-weight: var(
            --md-outlined-field-content-weight,
            var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_disabled-content-color: var(
            --md-outlined-field-disabled-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-content-opacity: var(--md-outlined-field-disabled-content-opacity, 0.38);
          --_disabled-label-text-color: var(
            --md-outlined-field-disabled-label-text-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-label-text-opacity: var(--md-outlined-field-disabled-label-text-opacity, 0.38);
          --_disabled-leading-content-color: var(
            --md-outlined-field-disabled-leading-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-leading-content-opacity: var(--md-outlined-field-disabled-leading-content-opacity, 0.38);
          --_disabled-outline-color: var(
            --md-outlined-field-disabled-outline-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-outline-opacity: var(--md-outlined-field-disabled-outline-opacity, 0.12);
          --_disabled-outline-width: var(--md-outlined-field-disabled-outline-width, 1px);
          --_disabled-supporting-text-color: var(
            --md-outlined-field-disabled-supporting-text-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-supporting-text-opacity: var(--md-outlined-field-disabled-supporting-text-opacity, 0.38);
          --_disabled-trailing-content-color: var(
            --md-outlined-field-disabled-trailing-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-trailing-content-opacity: var(--md-outlined-field-disabled-trailing-content-opacity, 0.38);
          --_error-content-color: var(--md-outlined-field-error-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_error-focus-content-color: var(
            --md-outlined-field-error-focus-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_error-focus-label-text-color: var(
            --md-outlined-field-error-focus-label-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-leading-content-color: var(
            --md-outlined-field-error-focus-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-focus-outline-color: var(
            --md-outlined-field-error-focus-outline-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-supporting-text-color: var(
            --md-outlined-field-error-focus-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-trailing-content-color: var(
            --md-outlined-field-error-focus-trailing-content-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-hover-content-color: var(
            --md-outlined-field-error-hover-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_error-hover-label-text-color: var(
            --md-outlined-field-error-hover-label-text-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-hover-leading-content-color: var(
            --md-outlined-field-error-hover-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-hover-outline-color: var(
            --md-outlined-field-error-hover-outline-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-hover-supporting-text-color: var(
            --md-outlined-field-error-hover-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-hover-trailing-content-color: var(
            --md-outlined-field-error-hover-trailing-content-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-label-text-color: var(
            --md-outlined-field-error-label-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-leading-content-color: var(
            --md-outlined-field-error-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-outline-color: var(--md-outlined-field-error-outline-color, var(--md-sys-color-error, #b3261e));
          --_error-supporting-text-color: var(
            --md-outlined-field-error-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-trailing-content-color: var(
            --md-outlined-field-error-trailing-content-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_focus-content-color: var(--md-outlined-field-focus-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_focus-label-text-color: var(
            --md-outlined-field-focus-label-text-color,
            var(--md-sys-color-primary, #6750a4)
          );
          --_focus-leading-content-color: var(
            --md-outlined-field-focus-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_focus-outline-color: var(--md-outlined-field-focus-outline-color, var(--md-sys-color-primary, #6750a4));
          --_focus-outline-width: var(--md-outlined-field-focus-outline-width, 3px);
          --_focus-supporting-text-color: var(
            --md-outlined-field-focus-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_focus-trailing-content-color: var(
            --md-outlined-field-focus-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-content-color: var(--md-outlined-field-hover-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_hover-label-text-color: var(
            --md-outlined-field-hover-label-text-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_hover-leading-content-color: var(
            --md-outlined-field-hover-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-outline-color: var(--md-outlined-field-hover-outline-color, var(--md-sys-color-on-surface, #1d1b20));
          --_hover-outline-width: var(--md-outlined-field-hover-outline-width, 1px);
          --_hover-supporting-text-color: var(
            --md-outlined-field-hover-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-trailing-content-color: var(
            --md-outlined-field-hover-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_label-text-color: var(
            --md-outlined-field-label-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_label-text-font: var(
            --md-outlined-field-label-text-font,
            var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_label-text-line-height: var(
            --md-outlined-field-label-text-line-height,
            var(--md-sys-typescale-body-large-line-height, 1.5rem)
          );
          --_label-text-padding-bottom: var(--md-outlined-field-label-text-padding-bottom, 8px);
          --_label-text-populated-line-height: var(
            --md-outlined-field-label-text-populated-line-height,
            var(--md-sys-typescale-body-small-line-height, 1rem)
          );
          --_label-text-populated-size: var(
            --md-outlined-field-label-text-populated-size,
            var(--md-sys-typescale-body-small-size, 0.75rem)
          );
          --_label-text-size: var(--md-outlined-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));
          --_label-text-weight: var(
            --md-outlined-field-label-text-weight,
            var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_leading-content-color: var(
            --md-outlined-field-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_leading-space: var(--md-outlined-field-leading-space, 16px);
          --_outline-color: var(--md-outlined-field-outline-color, var(--md-sys-color-outline, #79747e));
          --_outline-label-padding: var(--md-outlined-field-outline-label-padding, 4px);
          --_outline-width: var(--md-outlined-field-outline-width, 1px);
          --_supporting-text-color: var(
            --md-outlined-field-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_supporting-text-font: var(
            --md-outlined-field-supporting-text-font,
            var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_supporting-text-leading-space: var(--md-outlined-field-supporting-text-leading-space, 16px);
          --_supporting-text-line-height: var(
            --md-outlined-field-supporting-text-line-height,
            var(--md-sys-typescale-body-small-line-height, 1rem)
          );
          --_supporting-text-size: var(
            --md-outlined-field-supporting-text-size,
            var(--md-sys-typescale-body-small-size, 0.75rem)
          );
          --_supporting-text-top-space: var(--md-outlined-field-supporting-text-top-space, 4px);
          --_supporting-text-trailing-space: var(--md-outlined-field-supporting-text-trailing-space, 16px);
          --_supporting-text-weight: var(
            --md-outlined-field-supporting-text-weight,
            var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_top-space: var(--md-outlined-field-top-space, 16px);
          --_trailing-content-color: var(
            --md-outlined-field-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_trailing-space: var(--md-outlined-field-trailing-space, 16px);
          --_container-shape-start-start: var(
            --md-outlined-field-container-shape-start-start,
            var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
          --_container-shape-start-end: var(
            --md-outlined-field-container-shape-start-end,
            var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
          --_container-shape-end-end: var(
            --md-outlined-field-container-shape-end-end,
            var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
          --_container-shape-end-start: var(
            --md-outlined-field-container-shape-end-start,
            var(--md-outlined-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
        }

        .outlined .outline {
          border-color: var(--_outline-color);
          border-radius: inherit;
          display: flex;
          pointer-events: none;
          height: 100%;
          position: absolute;
          width: 100%;
          z-index: 1;
        }

        .outlined .outline-start::before,
        .outlined .outline-start::after,
        .outlined .outline-panel-inactive::before,
        .outlined .outline-panel-inactive::after,
        .outlined .outline-panel-active::before,
        .outlined .outline-panel-active::after,
        .outlined .outline-end::before,
        .outlined .outline-end::after {
          border: inherit;
          content: '';
          inset: 0;
          position: absolute;
        }

        .outlined .outline-start,
        .outlined .outline-end {
          border: inherit;
          border-radius: inherit;
          box-sizing: border-box;
          position: relative;
        }

        .outlined .outline-start::before,
        .outlined .outline-start::after,
        .outlined .outline-end::before,
        .outlined .outline-end::after {
          border-bottom-style: solid;
          border-top-style: solid;
        }

        .outlined .outline-start::after,
        .outlined .outline-end::after {
          opacity: 0;
          transition: opacity 150ms cubic-bezier(0.2, 0, 0, 1);
        }

        .outlined .focused .outline-start::after,
        .outlined .focused .outline-end::after {
          opacity: 1;
        }

        .outlined .outline-start::before,
        .outlined .outline-start::after {
          border-inline-start-style: solid;
          border-inline-end-style: none;
          border-start-start-radius: inherit;
          border-start-end-radius: 0;
          border-end-start-radius: inherit;
          border-end-end-radius: 0;
          margin-inline-end: var(--_outline-label-padding);
        }

        .outlined .outline-end {
          flex-grow: 1;
          margin-inline-start: calc(-1 * var(--_outline-label-padding));
        }

        .outlined .outline-end::before,
        .outlined .outline-end::after {
          border-inline-start-style: none;
          border-inline-end-style: solid;
          border-start-start-radius: 0;
          border-start-end-radius: inherit;
          border-end-start-radius: 0;
          border-end-end-radius: inherit;
        }

        .outlined .outline-notch {
          align-items: flex-start;
          border: inherit;
          display: flex;
          margin-inline-start: calc(-1 * var(--_outline-label-padding));
          margin-inline-end: var(--_outline-label-padding);
          max-width: calc(100% - var(--_leading-space) - var(--_trailing-space));
          padding: 0 var(--_outline-label-padding);
          position: relative;
        }

        .outlined .no-label .outline-notch {
          display: none;
        }

        .outlined .outline-panel-inactive,
        .outlined .outline-panel-active {
          border: inherit;
          border-bottom-style: solid;
          inset: 0;
          position: absolute;
        }

        .outlined .outline-panel-inactive::before,
        .outlined .outline-panel-inactive::after,
        .outlined .outline-panel-active::before,
        .outlined .outline-panel-active::after {
          border-top-style: solid;
          border-bottom: none;
          bottom: auto;
          transform: scaleX(1);
          transition: transform 150ms cubic-bezier(0.2, 0, 0, 1);
        }

        .outlined .outline-panel-inactive::before,
        .outlined .outline-panel-active::before {
          right: 50%;
          transform-origin: top left;
        }

        .outlined .outline-panel-inactive::after,
        .outlined .outline-panel-active::after {
          left: 50%;
          transform-origin: top right;
        }

        .outlined .populated .outline-panel-inactive::before,
        .outlined .populated .outline-panel-inactive::after,
        .outlined .populated .outline-panel-active::before,
        .outlined .populated .outline-panel-active::after,
        .outlined .focused .outline-panel-inactive::before,
        .outlined .focused .outline-panel-inactive::after,
        .outlined .focused .outline-panel-active::before,
        .outlined .focused .outline-panel-active::after {
          transform: scaleX(0);
        }

        .outlined .outline-panel-active {
          opacity: 0;
          transition: opacity 150ms cubic-bezier(0.2, 0, 0, 1);
        }

        .outlined .focused .outline-panel-active {
          opacity: 1;
        }

        .outlined .outline-label {
          display: flex;
          max-width: 100%;
          transform: translateY(calc(-100% + var(--_label-text-padding-bottom)));
        }

        .outlined .outline-start,
        .outlined .field:not(.with-start) .content ::slotted(*) {
          padding-inline-start: max(
            var(--_leading-space),
            max(var(--_container-shape-start-start), var(--_container-shape-end-start)) + var(--_outline-label-padding)
          );
        }

        .outlined .field:not(.with-start) .label-wrapper {
          margin-inline-start: max(
            var(--_leading-space),
            max(var(--_container-shape-start-start), var(--_container-shape-end-start)) + var(--_outline-label-padding)
          );
        }

        .outlined .field:not(.with-end) .content ::slotted(*) {
          padding-inline-end: max(
            var(--_trailing-space),
            max(var(--_container-shape-start-end), var(--_container-shape-end-end))
          );
        }

        .outlined .field:not(.with-end) .label-wrapper {
          margin-inline-end: max(
            var(--_trailing-space),
            max(var(--_container-shape-start-end), var(--_container-shape-end-end))
          );
        }

        .outlined .outline-start::before,
        .outlined .outline-end::before,
        .outlined .outline-panel-inactive,
        .outlined .outline-panel-inactive::before,
        .outlined .outline-panel-inactive::after {
          border-width: var(--_outline-width);
        }

        :hover .outline {
          border-color: var(--_hover-outline-color);
          color: var(--_hover-outline-color);
        }

        :hover .outline-start::before,
        :hover .outline-end::before,
        :hover .outline-panel-inactive,
        :hover .outline-panel-inactive::before,
        :hover .outline-panel-inactive::after {
          border-width: var(--_hover-outline-width);
        }

        .outlined .focused .outline {
          border-color: var(--_focus-outline-color);
          color: var(--_focus-outline-color);
        }

        .outlined .outline-start::after,
        .outlined .outline-end::after,
        .outlined .outline-panel-active,
        .outlined .outline-panel-active::before,
        .outlined .outline-panel-active::after {
          border-width: var(--_focus-outline-width);
        }

        .outlined .disabled .outline {
          border-color: var(--_disabled-outline-color);
          color: var(--_disabled-outline-color);
        }

        .outlined .disabled .outline-start,
        .outlined .disabled .outline-end,
        .outlined .disabled .outline-panel-inactive {
          opacity: var(--_disabled-outline-opacity);
        }

        .outlined .disabled .outline-start::before,
        .outlined .disabled .outline-end::before,
        .outlined .disabled .outline-panel-inactive,
        .outlined .disabled .outline-panel-inactive::before,
        .outlined .disabled .outline-panel-inactive::after {
          border-width: var(--_disabled-outline-width);
        }

        .outlined .error .outline {
          border-color: var(--_error-outline-color);
          color: var(--_error-outline-color);
        }

        .outlined .error:hover .outline {
          border-color: var(--_error-hover-outline-color);
          color: var(--_error-hover-outline-color);
        }

        .outlined .error.focused .outline {
          border-color: var(--_error-focus-outline-color);
          color: var(--_error-focus-outline-color);
        }

        .outlined .resizable .container {
          bottom: var(--_focus-outline-width);
          inset-inline-end: var(--_focus-outline-width);
          clip-path: inset(var(--_focus-outline-width) 0 0 var(--_focus-outline-width));
        }

        .outlined .resizable .container > * {
          top: var(--_focus-outline-width);
          inset-inline-start: var(--_focus-outline-width);
        }

        .outlined .resizable .container:dir(rtl) {
          clip-path: inset(var(--_focus-outline-width) var(--_focus-outline-width) 0 0);
        }
      }

      @layer hcm {
        @media (forced-colors: active) {
          .outlined .disabled .outline {
            border-color: GrayText;
            color: GrayText;
          }

          .outlined .disabled :is(.outline-start, .outline-end, .outline-panel-inactive) {
            opacity: 1;
          }
        }
      }
    `,m`
      @layer styles {
        .wrapper.filled {
          --_active-indicator-color: var(
            --md-filled-field-active-indicator-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_active-indicator-height: var(--md-filled-field-active-indicator-height, 1px);
          --_bottom-space: var(--md-filled-field-bottom-space, 16px);
          --_container-color: var(
            --md-filled-field-container-color,
            var(--md-sys-color-surface-container-highest, #e6e0e9)
          );
          --_content-color: var(--md-filled-field-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_content-font: var(
            --md-filled-field-content-font,
            var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_content-line-height: var(
            --md-filled-field-content-line-height,
            var(--md-sys-typescale-body-large-line-height, 1.5rem)
          );
          --_content-size: var(--md-filled-field-content-size, var(--md-sys-typescale-body-large-size, 1rem));
          --_content-weight: var(
            --md-filled-field-content-weight,
            var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_disabled-active-indicator-color: var(
            --md-filled-field-disabled-active-indicator-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-active-indicator-height: var(--md-filled-field-disabled-active-indicator-height, 1px);
          --_disabled-active-indicator-opacity: var(--md-filled-field-disabled-active-indicator-opacity, 0.38);
          --_disabled-container-color: var(
            --md-filled-field-disabled-container-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-container-opacity: var(--md-filled-field-disabled-container-opacity, 0.04);
          --_disabled-content-color: var(
            --md-filled-field-disabled-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-content-opacity: var(--md-filled-field-disabled-content-opacity, 0.38);
          --_disabled-label-text-color: var(
            --md-filled-field-disabled-label-text-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-label-text-opacity: var(--md-filled-field-disabled-label-text-opacity, 0.38);
          --_disabled-leading-content-color: var(
            --md-filled-field-disabled-leading-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-leading-content-opacity: var(--md-filled-field-disabled-leading-content-opacity, 0.38);
          --_disabled-supporting-text-color: var(
            --md-filled-field-disabled-supporting-text-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-supporting-text-opacity: var(--md-filled-field-disabled-supporting-text-opacity, 0.38);
          --_disabled-trailing-content-color: var(
            --md-filled-field-disabled-trailing-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_disabled-trailing-content-opacity: var(--md-filled-field-disabled-trailing-content-opacity, 0.38);
          --_error-active-indicator-color: var(
            --md-filled-field-error-active-indicator-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-content-color: var(--md-filled-field-error-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_error-focus-active-indicator-color: var(
            --md-filled-field-error-focus-active-indicator-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-content-color: var(
            --md-filled-field-error-focus-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-focus-label-text-color: var(
            --md-filled-field-error-focus-label-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-leading-content-color: var(
            --md-filled-field-error-focus-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-focus-supporting-text-color: var(
            --md-filled-field-error-focus-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-focus-trailing-content-color: var(
            --md-filled-field-error-focus-trailing-content-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-hover-active-indicator-color: var(
            --md-filled-field-error-hover-active-indicator-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-hover-content-color: var(
            --md-filled-field-error-hover-content-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_error-hover-label-text-color: var(
            --md-filled-field-error-hover-label-text-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-hover-leading-content-color: var(
            --md-filled-field-error-hover-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-hover-state-layer-color: var(
            --md-filled-field-error-hover-state-layer-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_error-hover-state-layer-opacity: var(--md-filled-field-error-hover-state-layer-opacity, 0.08);
          --_error-hover-supporting-text-color: var(
            --md-filled-field-error-hover-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-hover-trailing-content-color: var(
            --md-filled-field-error-hover-trailing-content-color,
            var(--md-sys-color-on-error-container, #410e0b)
          );
          --_error-label-text-color: var(--md-filled-field-error-label-text-color, var(--md-sys-color-error, #b3261e));
          --_error-leading-content-color: var(
            --md-filled-field-error-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_error-supporting-text-color: var(
            --md-filled-field-error-supporting-text-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_error-trailing-content-color: var(
            --md-filled-field-error-trailing-content-color,
            var(--md-sys-color-error, #b3261e)
          );
          --_focus-active-indicator-color: var(
            --md-filled-field-focus-active-indicator-color,
            var(--md-sys-color-primary, #6750a4)
          );
          --_focus-active-indicator-height: var(--md-filled-field-focus-active-indicator-height, 3px);
          --_focus-content-color: var(--md-filled-field-focus-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_focus-label-text-color: var(
            --md-filled-field-focus-label-text-color,
            var(--md-sys-color-primary, #6750a4)
          );
          --_focus-leading-content-color: var(
            --md-filled-field-focus-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_focus-supporting-text-color: var(
            --md-filled-field-focus-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_focus-trailing-content-color: var(
            --md-filled-field-focus-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-active-indicator-color: var(
            --md-filled-field-hover-active-indicator-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_hover-active-indicator-height: var(--md-filled-field-hover-active-indicator-height, 1px);
          --_hover-content-color: var(--md-filled-field-hover-content-color, var(--md-sys-color-on-surface, #1d1b20));
          --_hover-label-text-color: var(
            --md-filled-field-hover-label-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-leading-content-color: var(
            --md-filled-field-hover-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-state-layer-color: var(
            --md-filled-field-hover-state-layer-color,
            var(--md-sys-color-on-surface, #1d1b20)
          );
          --_hover-state-layer-opacity: var(--md-filled-field-hover-state-layer-opacity, 0.08);
          --_hover-supporting-text-color: var(
            --md-filled-field-hover-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_hover-trailing-content-color: var(
            --md-filled-field-hover-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_label-text-color: var(--md-filled-field-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
          --_label-text-font: var(
            --md-filled-field-label-text-font,
            var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_label-text-line-height: var(
            --md-filled-field-label-text-line-height,
            var(--md-sys-typescale-body-large-line-height, 1.5rem)
          );
          --_label-text-populated-line-height: var(
            --md-filled-field-label-text-populated-line-height,
            var(--md-sys-typescale-body-small-line-height, 1rem)
          );
          --_label-text-populated-size: var(
            --md-filled-field-label-text-populated-size,
            var(--md-sys-typescale-body-small-size, 0.75rem)
          );
          --_label-text-size: var(--md-filled-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));
          --_label-text-weight: var(
            --md-filled-field-label-text-weight,
            var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_leading-content-color: var(
            --md-filled-field-leading-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_leading-space: var(--md-filled-field-leading-space, 16px);
          --_supporting-text-color: var(
            --md-filled-field-supporting-text-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_supporting-text-font: var(
            --md-filled-field-supporting-text-font,
            var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
          );
          --_supporting-text-leading-space: var(--md-filled-field-supporting-text-leading-space, 16px);
          --_supporting-text-line-height: var(
            --md-filled-field-supporting-text-line-height,
            var(--md-sys-typescale-body-small-line-height, 1rem)
          );
          --_supporting-text-size: var(
            --md-filled-field-supporting-text-size,
            var(--md-sys-typescale-body-small-size, 0.75rem)
          );
          --_supporting-text-top-space: var(--md-filled-field-supporting-text-top-space, 4px);
          --_supporting-text-trailing-space: var(--md-filled-field-supporting-text-trailing-space, 16px);
          --_supporting-text-weight: var(
            --md-filled-field-supporting-text-weight,
            var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
          );
          --_top-space: var(--md-filled-field-top-space, 16px);
          --_trailing-content-color: var(
            --md-filled-field-trailing-content-color,
            var(--md-sys-color-on-surface-variant, #49454f)
          );
          --_trailing-space: var(--md-filled-field-trailing-space, 16px);
          --_with-label-bottom-space: var(--md-filled-field-with-label-bottom-space, 8px);
          --_with-label-top-space: var(--md-filled-field-with-label-top-space, 8px);
          --_container-shape-start-start: var(
            --md-filled-field-container-shape-start-start,
            var(--md-filled-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
          --_container-shape-start-end: var(
            --md-filled-field-container-shape-start-end,
            var(--md-filled-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
          );
          --_container-shape-end-end: var(
            --md-filled-field-container-shape-end-end,
            var(--md-filled-field-container-shape, var(--md-sys-shape-corner-none, 0px))
          );
          --_container-shape-end-start: var(
            --md-filled-field-container-shape-end-start,
            var(--md-filled-field-container-shape, var(--md-sys-shape-corner-none, 0px))
          );
        }

        .filled .background,
        .filled .state-layer {
          border-radius: inherit;
          inset: 0;
          pointer-events: none;
          position: absolute;
        }

        .filled .background {
          background: var(--_container-color);
        }

        .filled .state-layer {
          visibility: hidden;
        }

        .field:not(.disabled):hover .state-layer {
          visibility: visible;
        }

        .filled .label.floating {
          position: absolute;
          top: var(--_with-label-top-space);
        }

        .filled .field:not(.with-start) .label-wrapper {
          margin-inline-start: var(--_leading-space);
        }

        .filled .field:not(.with-end) .label-wrapper {
          margin-inline-end: var(--_trailing-space);
        }

        .filled .active-indicator {
          inset: auto 0 0 0;
          pointer-events: none;
          position: absolute;
          width: 100%;
          z-index: 1;
        }

        .filled .active-indicator::before,
        .filled .active-indicator::after {
          border-bottom: var(--_active-indicator-height) solid var(--_active-indicator-color);
          inset: auto 0 0 0;
          content: '';
          position: absolute;
          width: 100%;
        }

        .filled .active-indicator::after {
          opacity: 0;
          transition: opacity 150ms cubic-bezier(0.2, 0, 0, 1);
        }

        .filled .focused .active-indicator::after {
          opacity: 1;
        }

        .filled .field:not(.with-start) .content ::slotted(*) {
          padding-inline-start: var(--_leading-space);
        }

        .filled .field:not(.with-end) .content ::slotted(*) {
          padding-inline-end: var(--_trailing-space);
        }

        .filled .field:not(.no-label) .content ::slotted(:not(textarea)) {
          padding-bottom: var(--_with-label-bottom-space);
          padding-top: calc(var(--_with-label-top-space) + var(--_label-text-populated-line-height));
        }

        .filled .field:not(.no-label) .content ::slotted(textarea) {
          margin-bottom: var(--_with-label-bottom-space);
          margin-top: calc(var(--_with-label-top-space) + var(--_label-text-populated-line-height));
        }

        .filled:hover .active-indicator::before {
          border-bottom-color: var(--_hover-active-indicator-color);
          border-bottom-width: var(--_hover-active-indicator-height);
        }

        .filled .active-indicator::after {
          border-bottom-color: var(--_focus-active-indicator-color);
          border-bottom-width: var(--_focus-active-indicator-height);
        }

        :hover .state-layer {
          background: var(--_hover-state-layer-color);
          opacity: var(--_hover-state-layer-opacity);
        }

        .filled .disabled .active-indicator::before {
          border-bottom-color: var(--_disabled-active-indicator-color);
          border-bottom-width: var(--_disabled-active-indicator-height);
          opacity: var(--_disabled-active-indicator-opacity);
        }

        .filled .disabled .background {
          background: var(--_disabled-container-color);
          opacity: var(--_disabled-container-opacity);
        }

        .filled .error .active-indicator::before {
          border-bottom-color: var(--_error-active-indicator-color);
        }

        .filled .error:hover .active-indicator::before {
          border-bottom-color: var(--_error-hover-active-indicator-color);
        }

        .filled .error:hover .state-layer {
          background: var(--_error-hover-state-layer-color);
          opacity: var(--_error-hover-state-layer-opacity);
        }

        .filled .error .active-indicator::after {
          border-bottom-color: var(--_error-focus-active-indicator-color);
        }

        .filled .resizable .container {
          bottom: var(--_focus-active-indicator-height);
          clip-path: inset(var(--_focus-active-indicator-height) 0 0 0);
        }

        .filled .resizable .container > * {
          top: var(--_focus-active-indicator-height);
        }
      }

      @layer hcm {
        @media (forced-colors: active) {
          .filled .disabled .active-indicator::before {
            border-color: GrayText;
            opacity: 1;
          }
        }
      }
    `]};customElements.define("md-field",zr);var Ni,Rr=class extends ue{computeValidity(e){return this.selectControl||(this.selectControl=document.createElement("select")),$e(l`<option value=${e.value}></option>`,this.selectControl),this.selectControl.value=e.value,this.selectControl.required=e.required,{validity:this.selectControl.validity,validationMessage:this.selectControl.validationMessage}}equals(e,t){return e.value===t.value&&e.required===t.required}copy({value:e,required:t}){return{value:e,required:t}}},Ot=Symbol("value"),Yo=Rt(Pe(pe(W(b))));function Go(o){let e=[];for(let t=0;t<o.length;t++){let r=o[t];r.selected&&e.push([r,t])}return e}var Je=class extends Yo{static properties={color:{type:String},quick:{type:Boolean},required:{type:Boolean},errorText:{type:String},label:{type:String},supportingText:{type:String},error:{type:Boolean,reflect:!0},menuPositioning:{type:String,attribute:"menu-positioning"},clampMenuWidth:{type:Boolean,attribute:"clamp-menu-width"},typeaheadDelay:{type:Number,attribute:"typeahead-delay"},hasLeadingIcon:{type:Boolean,attribute:"has-leading-icon"},displayText:{type:String,attribute:"display-text"},menuAlign:{type:String,attribute:"menu-align"},value:{type:String},selectedIndex:{type:Number,attribute:"selected-index"},disabled:{type:Boolean,reflect:!0},isMenuItem:{type:Boolean,attribute:"md-menu-item",reflect:!0},selected:{type:Boolean,reflect:!0},typeaheadText:{type:String,attribute:"typeahead-text"},nativeError:{type:Object},nativeErrorText:{type:String},focused:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0},defaultFocus:{type:Number,attribute:"default-focus"},selectWidth:{type:Number,attribute:"select-width"},lastUserSetValue:{type:String,attribute:"last-user-set-value"},lastUserSetSelectedIndex:{type:Number,attribute:"last-user-set-selected-index"},lastSelectedOption:{type:Object,attribute:"last-selected-option"},lastSelectedOptionRecords:{type:Array,attribute:"last-selected-option-records"}};get value(){return this[Ot]}set value(e){this.lastUserSetValue=e,this.select(e)}get options(){return this.menu?.items??[]}get selectedIndex(){let[e,t]=(this.getSelectedOptions()??[])[0]??[];return t??-1}set selectedIndex(e){this.lastUserSetSelectedIndex=e,this.selectIndex(e)}get selectedOptions(){return(this.getSelectedOptions()??[]).map(([e])=>e)}get hasError(){return this.error||this.nativeError}constructor(){super(),this.color="outlined",this.quick=!1,this.required=!1,this.errorText="",this.label="",this.value="",this.supportingText="",this.error=!1,this.menuPositioning="popover",this.clampMenuWidth=!1,this.typeaheadDelay=$r,this.hasLeadingIcon=!1,this.displayText="",this.menuAlign="start",this[Ni]="",this.lastUserSetValue=null,this.lastUserSetSelectedIndex=null,this.lastSelectedOption=null,this.lastSelectedOptionRecords=[],this.nativeError=!1,this.nativeErrorText="",this.focused=!1,this.open=!1,this.defaultFocus=q.NONE,this.prevOpen=this.open,this.selectWidth=0,!!1&&(this.addEventListener("focus",this.handleFocus.bind(this)),this.addEventListener("blur",this.handleBlur.bind(this)))}select(e){let t=this.options.find(r=>r.value===e);t&&this.selectItem(t)}selectIndex(e){let t=this.options[e];t&&this.selectItem(t)}reset(){for(let e of this.options)e.selected=e.hasAttribute("selected");this.updateValueAndDisplayText(),this.nativeError=!1,this.nativeErrorText=""}[(Ni=Ot,Be)](e){e?.preventDefault();let t=this.getErrorText();this.nativeError=!!e,this.nativeErrorText=this.validationMessage,t===this.getErrorText()&&this.field?.reannounceError()}update(e){if(this.hasUpdated||this.initUserSelection(),this.prevOpen!==this.open&&this.open){let t=this.getBoundingClientRect();this.selectWidth=t.width}this.prevOpen=this.open,super.update(e)}render(){return l`
      <div class="wrapper ${this.color}">
        <span class="select ${x(this.getRenderClasses())}" @focusout=${this.handleFocusout}>
          ${this.renderField()} ${this.renderMenu()}
        </span>
      </div>
    `}async firstUpdated(e){await this.menu?.updateComplete,this.lastSelectedOptionRecords.length||this.initUserSelection(),!this.lastSelectedOptionRecords.length&&!!1&&!this.options.length&&setTimeout(()=>{this.updateValueAndDisplayText()}),super.firstUpdated(e)}getRenderClasses(){return{disabled:this.disabled,error:this.error,open:this.open}}renderField(){return fe`
      <md-field
          aria-haspopup="listbox"
          role="combobox"
          part="field"
          id="field"
          tabindex=${this.disabled?"-1":"0"}
          aria-label=${this.ariaLabel||c}
          aria-describedby="description"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="listbox"
          class="field"
          color=${this.color}
          label=${this.label}
          .focused=${this.focused||this.open}
          .populated=${!!this.displayText}
          .disabled=${this.disabled}
          .required=${this.required}
          .error=${this.hasError}
          ?has-start=${this.hasLeadingIcon}
          has-end
          supporting-text=${this.supportingText}
          error-text=${this.getErrorText()}
          @keydown=${this.handleKeydown}
          @click=${this.handleClick}>
         ${this.renderFieldContent()}
         <div id="description" slot="aria-describedby"></div>
      </md-field>`}renderFieldContent(){return[this.renderLeadingIcon(),this.renderLabel(),this.renderTrailingIcon()]}renderLeadingIcon(){return l`
      <span class="icon leading" slot="start">
        <slot name="leading-icon" @slotchange=${this.handleIconChange}></slot>
      </span>
    `}renderTrailingIcon(){return l`
      <span class="icon trailing" slot="end">
        <slot name="trailing-icon" @slotchange=${this.handleIconChange}>
          <svg height="5" viewBox="7 10 10 5" focusable="false">
            <polygon class="down" stroke="none" fill-rule="evenodd" points="7 10 12 15 17 10"></polygon>
            <polygon class="up" stroke="none" fill-rule="evenodd" points="7 15 12 10 17 15"></polygon>
          </svg>
        </slot>
      </span>
    `}renderLabel(){return l`<div id="label">${this.displayText||l`&nbsp;`}</div>`}renderMenu(){let e=this.label||this.ariaLabel;return l`<div class="menu-wrapper">
      <md-menu
        id="listbox"
        .defaultFocus=${this.defaultFocus}
        role="listbox"
        tabindex="-1"
        aria-label=${e||c}
        stay-open-on-focusout
        part="menu"
        exportparts="focus-ring: menu-focus-ring"
        anchor="field"
        style=${F({"--__menu-min-width":`${this.selectWidth}px`,"--__menu-max-width":this.clampMenuWidth?`${this.selectWidth}px`:void 0})}
        no-navigation-wrap
        .open=${this.open}
        .quick=${this.quick}
        .positioning=${this.menuPositioning}
        .typeaheadDelay=${this.typeaheadDelay}
        .anchorCorner=${this.menuAlign==="start"?"end-start":"end-end"}
        .menuCorner=${this.menuAlign==="start"?"start-start":"start-end"}
        @opening=${this.handleOpening}
        @opened=${this.redispatchEvent}
        @closing=${this.redispatchEvent}
        @closed=${this.handleClosed}
        @close-menu=${this.handleCloseMenu}
        @request-selection=${this.handleRequestSelection}
        @request-deselection=${this.handleRequestDeselection}>
        ${this.renderMenuContent()}
      </md-menu>
    </div>`}renderMenuContent(){return l`<slot></slot>`}handleKeydown(e){if(this.open||this.disabled||!this.menu)return;let t=this.menu.typeaheadController,r=e.code==="Space"||e.code==="ArrowDown"||e.code==="ArrowUp"||e.code==="End"||e.code==="Home"||e.code==="Enter";if(!t.isTypingAhead&&r){switch(e.preventDefault(),this.open=!0,e.code){case"Space":case"ArrowDown":case"Enter":this.defaultFocus=q.NONE;break;case"End":this.defaultFocus=q.LAST_ITEM;break;case"ArrowUp":case"Home":this.defaultFocus=q.FIRST_ITEM;break;default:break}return}if(e.key.length===1){t.onKeydown(e),e.preventDefault();let{lastActiveRecord:a}=t;if(!a)return;this.labelEl?.setAttribute?.("aria-live","polite"),this.selectItem(a[U.ITEM])&&this.dispatchInteractionEvents()}}handleClick(){this.open=!this.open}handleFocus(){this.focused=!0}handleBlur(){this.focused=!1}handleFocusout(e){e.relatedTarget&&Xe(e.relatedTarget,this)||(this.open=!1)}getSelectedOptions(){if(!this.menu)return this.lastSelectedOptionRecords=[],null;let e=this.menu.items;return this.lastSelectedOptionRecords=Go(e),this.lastSelectedOptionRecords}async getUpdateComplete(){return await this.menu?.updateComplete,super.getUpdateComplete()}updateValueAndDisplayText(){let e=this.getSelectedOptions()??[],t=!1;if(e.length){let[r]=e[0];t=this.lastSelectedOption!==r,this.lastSelectedOption=r,this[Ot]=r.value,this.displayText=r.displayText}else t=this.lastSelectedOption!==null,this.lastSelectedOption=null,this[Ot]="",this.displayText="";return t}async handleOpening(e){if(this.labelEl?.removeAttribute?.("aria-live"),this.redispatchEvent(e),this.defaultFocus!==q.NONE)return;let t=this.menu.items,r=me(t)?.item,[i]=this.lastSelectedOptionRecords[0]??[null];r&&r!==i&&(r.tabIndex=-1),i=i??t[0],i&&(i.tabIndex=0,i.focus())}redispatchEvent(e){V(this,e)}handleClosed(e){this.open=!1,this.redispatchEvent(e)}handleCloseMenu(e){let t=e.detail.reason,r=e.detail.itemPath[0];this.open=!1;let i=!1;t.kind==="click-selection"?i=this.selectItem(r):t.kind==="keydown"&&Ri(t.key)?i=this.selectItem(r):(r.tabIndex=-1,r.blur()),i&&this.dispatchInteractionEvents()}selectItem(e){return(this.getSelectedOptions()??[]).forEach(([r])=>{e!==r&&(r.selected=!1)}),e.selected=!0,this.updateValueAndDisplayText()}handleRequestSelection(e){let t=e.target;this.lastSelectedOptionRecords.some(([r])=>r===t)||this.selectItem(t)}handleRequestDeselection(e){let t=e.target;this.lastSelectedOptionRecords.some(([r])=>r===t)&&this.updateValueAndDisplayText()}initUserSelection(){this.lastUserSetValue&&!this.lastSelectedOptionRecords.length?this.select(this.lastUserSetValue):this.lastUserSetSelectedIndex!==null&&!this.lastSelectedOptionRecords.length?this.selectIndex(this.lastUserSetSelectedIndex):this.updateValueAndDisplayText()}handleIconChange(){this.hasLeadingIcon=this.leadingIcons.length>0}dispatchInteractionEvents(){this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))}getErrorText(){return this.error?this.errorText:this.nativeErrorText}[X](){return this.value}formResetCallback(){this.reset()}formStateRestoreCallback(e){this.value=e}click(){this.field?.click()}[ce](){return new Rr(()=>this)}[he](){return this.field}get listItemRoot(){return this.renderRoot?.querySelector(".list-item")}get headlineElements(){return O(this,{slot:"headline"})}get supportingTextElements(){return O(this,{slot:"supporting-text"})}get defaultElements(){return O(this,{flatten:!0})}get field(){return this.renderRoot?.querySelector(".field")}get menu(){return this.renderRoot?.querySelector("md-menu")}get labelEl(){return this.renderRoot?.querySelector("#label")}get leadingIcons(){return O(this,{slot:"leading-icon",flatten:!0})}get trailingIcons(){return O(this,{slot:"trailing-icon",flatten:!0})}static styles=[m`
      .wrapper {
        color: unset;
        min-width: 160px;
        width: 100%;
        display: flex;
      }
      .field {
        cursor: default;
        outline: none;
      }
      .select {
        position: relative;
        flex-direction: column;
      }
      .icon.trailing svg,
      .icon ::slotted(*) {
        fill: currentColor;
      }
      .icon ::slotted(*) {
        width: inherit;
        height: inherit;
        font-size: inherit;
      }
      .icon slot {
        display: flex;
        height: 100%;
        width: 100%;
        align-items: center;
        justify-content: center;
      }
      .icon.trailing :is(.up, .down) {
        opacity: 0;
        transition: opacity 75ms linear 75ms;
      }
      .select:not(.open) .down,
      .select.open .up {
        opacity: 1;
      }
      .field,
      .select,
      md-menu {
        min-width: inherit;
        width: inherit;
        max-width: inherit;
        display: flex;
      }
      md-menu {
        min-width: var(--__menu-min-width);
        max-width: var(--__menu-max-width, inherit);
      }
      .menu-wrapper {
        width: 0px;
        height: 0px;
        max-width: inherit;
      }
      md-menu ::slotted(:not[disabled]) {
        cursor: pointer;
      }
      .field,
      .select {
        width: 100%;
        min-width: 0;
      }
      :host {
        display: inline-flex;
      }
      :host([disabled]) {
        pointer-events: none;
      }
    `,m`
      .wrapper.outlined {
        --_text-field-disabled-input-text-color: var(
          --md-outlined-select-text-field-disabled-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-input-text-opacity: var(
          --md-outlined-select-text-field-disabled-input-text-opacity,
          0.38
        );
        --_text-field-disabled-label-text-color: var(
          --md-outlined-select-text-field-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-label-text-opacity: var(
          --md-outlined-select-text-field-disabled-label-text-opacity,
          0.38
        );
        --_text-field-disabled-leading-icon-color: var(
          --md-outlined-select-text-field-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-leading-icon-opacity: var(
          --md-outlined-select-text-field-disabled-leading-icon-opacity,
          0.38
        );
        --_text-field-disabled-outline-color: var(
          --md-outlined-select-text-field-disabled-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-outline-opacity: var(--md-outlined-select-text-field-disabled-outline-opacity, 0.12);
        --_text-field-disabled-outline-width: var(--md-outlined-select-text-field-disabled-outline-width, 1px);
        --_text-field-disabled-supporting-text-color: var(
          --md-outlined-select-text-field-disabled-supporting-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-supporting-text-opacity: var(
          --md-outlined-select-text-field-disabled-supporting-text-opacity,
          0.38
        );
        --_text-field-disabled-trailing-icon-color: var(
          --md-outlined-select-text-field-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-trailing-icon-opacity: var(
          --md-outlined-select-text-field-disabled-trailing-icon-opacity,
          0.38
        );
        --_text-field-error-focus-input-text-color: var(
          --md-outlined-select-text-field-error-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-focus-label-text-color: var(
          --md-outlined-select-text-field-error-focus-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-leading-icon-color: var(
          --md-outlined-select-text-field-error-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-focus-outline-color: var(
          --md-outlined-select-text-field-error-focus-outline-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-supporting-text-color: var(
          --md-outlined-select-text-field-error-focus-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-trailing-icon-color: var(
          --md-outlined-select-text-field-error-focus-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-hover-input-text-color: var(
          --md-outlined-select-text-field-error-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-hover-label-text-color: var(
          --md-outlined-select-text-field-error-hover-label-text-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-hover-leading-icon-color: var(
          --md-outlined-select-text-field-error-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-hover-outline-color: var(
          --md-outlined-select-text-field-error-hover-outline-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-hover-supporting-text-color: var(
          --md-outlined-select-text-field-error-hover-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-hover-trailing-icon-color: var(
          --md-outlined-select-text-field-error-hover-trailing-icon-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-input-text-color: var(
          --md-outlined-select-text-field-error-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-label-text-color: var(
          --md-outlined-select-text-field-error-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-leading-icon-color: var(
          --md-outlined-select-text-field-error-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-outline-color: var(
          --md-outlined-select-text-field-error-outline-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-supporting-text-color: var(
          --md-outlined-select-text-field-error-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-trailing-icon-color: var(
          --md-outlined-select-text-field-error-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-focus-input-text-color: var(
          --md-outlined-select-text-field-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-focus-label-text-color: var(
          --md-outlined-select-text-field-focus-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-focus-leading-icon-color: var(
          --md-outlined-select-text-field-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-focus-outline-color: var(
          --md-outlined-select-text-field-focus-outline-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-focus-outline-width: var(--md-outlined-select-text-field-focus-outline-width, 3px);
        --_text-field-focus-supporting-text-color: var(
          --md-outlined-select-text-field-focus-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-focus-trailing-icon-color: var(
          --md-outlined-select-text-field-focus-trailing-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-hover-input-text-color: var(
          --md-outlined-select-text-field-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-label-text-color: var(
          --md-outlined-select-text-field-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-leading-icon-color: var(
          --md-outlined-select-text-field-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-hover-outline-color: var(
          --md-outlined-select-text-field-hover-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-outline-width: var(--md-outlined-select-text-field-hover-outline-width, 1px);
        --_text-field-hover-supporting-text-color: var(
          --md-outlined-select-text-field-hover-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-hover-trailing-icon-color: var(
          --md-outlined-select-text-field-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-input-text-color: var(
          --md-outlined-select-text-field-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-input-text-font: var(
          --md-outlined-select-text-field-input-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-input-text-line-height: var(
          --md-outlined-select-text-field-input-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_text-field-input-text-size: var(
          --md-outlined-select-text-field-input-text-size,
          var(--md-sys-typescale-body-large-size, 1rem)
        );
        --_text-field-input-text-weight: var(
          --md-outlined-select-text-field-input-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-label-text-color: var(
          --md-outlined-select-text-field-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-label-text-font: var(
          --md-outlined-select-text-field-label-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-label-text-line-height: var(
          --md-outlined-select-text-field-label-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_text-field-label-text-populated-line-height: var(
          --md-outlined-select-text-field-label-text-populated-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_text-field-label-text-populated-size: var(
          --md-outlined-select-text-field-label-text-populated-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_text-field-label-text-size: var(
          --md-outlined-select-text-field-label-text-size,
          var(--md-sys-typescale-body-large-size, 1rem)
        );
        --_text-field-label-text-weight: var(
          --md-outlined-select-text-field-label-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-leading-icon-color: var(
          --md-outlined-select-text-field-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-leading-icon-size: var(--md-outlined-select-text-field-leading-icon-size, 24px);
        --_text-field-outline-color: var(
          --md-outlined-select-text-field-outline-color,
          var(--md-sys-color-outline, #79747e)
        );
        --_text-field-outline-width: var(--md-outlined-select-text-field-outline-width, 1px);
        --_text-field-supporting-text-color: var(
          --md-outlined-select-text-field-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-supporting-text-font: var(
          --md-outlined-select-text-field-supporting-text-font,
          var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-supporting-text-line-height: var(
          --md-outlined-select-text-field-supporting-text-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_text-field-supporting-text-size: var(
          --md-outlined-select-text-field-supporting-text-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_text-field-supporting-text-weight: var(
          --md-outlined-select-text-field-supporting-text-weight,
          var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-trailing-icon-color: var(
          --md-outlined-select-text-field-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-trailing-icon-size: var(--md-outlined-select-text-field-trailing-icon-size, 24px);
        --_text-field-container-shape-start-start: var(
          --md-outlined-select-text-field-container-shape-start-start,
          var(--md-outlined-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_text-field-container-shape-start-end: var(
          --md-outlined-select-text-field-container-shape-start-end,
          var(--md-outlined-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_text-field-container-shape-end-end: var(
          --md-outlined-select-text-field-container-shape-end-end,
          var(--md-outlined-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_text-field-container-shape-end-start: var(
          --md-outlined-select-text-field-container-shape-end-start,
          var(--md-outlined-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --md-outlined-field-container-shape-end-end: var(--_text-field-container-shape-end-end);
        --md-outlined-field-container-shape-end-start: var(--_text-field-container-shape-end-start);
        --md-outlined-field-container-shape-start-end: var(--_text-field-container-shape-start-end);
        --md-outlined-field-container-shape-start-start: var(--_text-field-container-shape-start-start);
        --md-outlined-field-content-color: var(--_text-field-input-text-color);
        --md-outlined-field-content-font: var(--_text-field-input-text-font);
        --md-outlined-field-content-line-height: var(--_text-field-input-text-line-height);
        --md-outlined-field-content-size: var(--_text-field-input-text-size);
        --md-outlined-field-content-weight: var(--_text-field-input-text-weight);
        --md-outlined-field-disabled-content-color: var(--_text-field-disabled-input-text-color);
        --md-outlined-field-disabled-content-opacity: var(--_text-field-disabled-input-text-opacity);
        --md-outlined-field-disabled-label-text-color: var(--_text-field-disabled-label-text-color);
        --md-outlined-field-disabled-label-text-opacity: var(--_text-field-disabled-label-text-opacity);
        --md-outlined-field-disabled-leading-content-color: var(--_text-field-disabled-leading-icon-color);
        --md-outlined-field-disabled-leading-content-opacity: var(--_text-field-disabled-leading-icon-opacity);
        --md-outlined-field-disabled-outline-color: var(--_text-field-disabled-outline-color);
        --md-outlined-field-disabled-outline-opacity: var(--_text-field-disabled-outline-opacity);
        --md-outlined-field-disabled-outline-width: var(--_text-field-disabled-outline-width);
        --md-outlined-field-disabled-supporting-text-color: var(--_text-field-disabled-supporting-text-color);
        --md-outlined-field-disabled-supporting-text-opacity: var(--_text-field-disabled-supporting-text-opacity);
        --md-outlined-field-disabled-trailing-content-color: var(--_text-field-disabled-trailing-icon-color);
        --md-outlined-field-disabled-trailing-content-opacity: var(--_text-field-disabled-trailing-icon-opacity);
        --md-outlined-field-error-content-color: var(--_text-field-error-input-text-color);
        --md-outlined-field-error-focus-content-color: var(--_text-field-error-focus-input-text-color);
        --md-outlined-field-error-focus-label-text-color: var(--_text-field-error-focus-label-text-color);
        --md-outlined-field-error-focus-leading-content-color: var(--_text-field-error-focus-leading-icon-color);
        --md-outlined-field-error-focus-outline-color: var(--_text-field-error-focus-outline-color);
        --md-outlined-field-error-focus-supporting-text-color: var(--_text-field-error-focus-supporting-text-color);
        --md-outlined-field-error-focus-trailing-content-color: var(--_text-field-error-focus-trailing-icon-color);
        --md-outlined-field-error-hover-content-color: var(--_text-field-error-hover-input-text-color);
        --md-outlined-field-error-hover-label-text-color: var(--_text-field-error-hover-label-text-color);
        --md-outlined-field-error-hover-leading-content-color: var(--_text-field-error-hover-leading-icon-color);
        --md-outlined-field-error-hover-outline-color: var(--_text-field-error-hover-outline-color);
        --md-outlined-field-error-hover-supporting-text-color: var(--_text-field-error-hover-supporting-text-color);
        --md-outlined-field-error-hover-trailing-content-color: var(--_text-field-error-hover-trailing-icon-color);
        --md-outlined-field-error-label-text-color: var(--_text-field-error-label-text-color);
        --md-outlined-field-error-leading-content-color: var(--_text-field-error-leading-icon-color);
        --md-outlined-field-error-outline-color: var(--_text-field-error-outline-color);
        --md-outlined-field-error-supporting-text-color: var(--_text-field-error-supporting-text-color);
        --md-outlined-field-error-trailing-content-color: var(--_text-field-error-trailing-icon-color);
        --md-outlined-field-focus-content-color: var(--_text-field-focus-input-text-color);
        --md-outlined-field-focus-label-text-color: var(--_text-field-focus-label-text-color);
        --md-outlined-field-focus-leading-content-color: var(--_text-field-focus-leading-icon-color);
        --md-outlined-field-focus-outline-color: var(--_text-field-focus-outline-color);
        --md-outlined-field-focus-outline-width: var(--_text-field-focus-outline-width);
        --md-outlined-field-focus-supporting-text-color: var(--_text-field-focus-supporting-text-color);
        --md-outlined-field-focus-trailing-content-color: var(--_text-field-focus-trailing-icon-color);
        --md-outlined-field-hover-content-color: var(--_text-field-hover-input-text-color);
        --md-outlined-field-hover-label-text-color: var(--_text-field-hover-label-text-color);
        --md-outlined-field-hover-leading-content-color: var(--_text-field-hover-leading-icon-color);
        --md-outlined-field-hover-outline-color: var(--_text-field-hover-outline-color);
        --md-outlined-field-hover-outline-width: var(--_text-field-hover-outline-width);
        --md-outlined-field-hover-supporting-text-color: var(--_text-field-hover-supporting-text-color);
        --md-outlined-field-hover-trailing-content-color: var(--_text-field-hover-trailing-icon-color);
        --md-outlined-field-label-text-color: var(--_text-field-label-text-color);
        --md-outlined-field-label-text-font: var(--_text-field-label-text-font);
        --md-outlined-field-label-text-line-height: var(--_text-field-label-text-line-height);
        --md-outlined-field-label-text-populated-line-height: var(--_text-field-label-text-populated-line-height);
        --md-outlined-field-label-text-populated-size: var(--_text-field-label-text-populated-size);
        --md-outlined-field-label-text-size: var(--_text-field-label-text-size);
        --md-outlined-field-label-text-weight: var(--_text-field-label-text-weight);
        --md-outlined-field-leading-content-color: var(--_text-field-leading-icon-color);
        --md-outlined-field-outline-color: var(--_text-field-outline-color);
        --md-outlined-field-outline-width: var(--_text-field-outline-width);
        --md-outlined-field-supporting-text-color: var(--_text-field-supporting-text-color);
        --md-outlined-field-supporting-text-font: var(--_text-field-supporting-text-font);
        --md-outlined-field-supporting-text-line-height: var(--_text-field-supporting-text-line-height);
        --md-outlined-field-supporting-text-size: var(--_text-field-supporting-text-size);
        --md-outlined-field-supporting-text-weight: var(--_text-field-supporting-text-weight);
        --md-outlined-field-trailing-content-color: var(--_text-field-trailing-icon-color);
      }
      [has-start] .icon.leading {
        font-size: var(--_text-field-leading-icon-size);
        height: var(--_text-field-leading-icon-size);
        width: var(--_text-field-leading-icon-size);
      }
      .icon.trailing {
        font-size: var(--_text-field-trailing-icon-size);
        height: var(--_text-field-trailing-icon-size);
        width: var(--_text-field-trailing-icon-size);
      }
    `,m`
      .wrapper.filled {
        --_text-field-active-indicator-color: var(
          --md-filled-select-text-field-active-indicator-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-active-indicator-height: var(--md-filled-select-text-field-active-indicator-height, 1px);
        --_text-field-container-color: var(
          --md-filled-select-text-field-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_text-field-disabled-active-indicator-color: var(
          --md-filled-select-text-field-disabled-active-indicator-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-active-indicator-height: var(
          --md-filled-select-text-field-disabled-active-indicator-height,
          1px
        );
        --_text-field-disabled-active-indicator-opacity: var(
          --md-filled-select-text-field-disabled-active-indicator-opacity,
          0.38
        );
        --_text-field-disabled-container-color: var(
          --md-filled-select-text-field-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-container-opacity: var(--md-filled-select-text-field-disabled-container-opacity, 0.04);
        --_text-field-disabled-input-text-color: var(
          --md-filled-select-text-field-disabled-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-input-text-opacity: var(--md-filled-select-text-field-disabled-input-text-opacity, 0.38);
        --_text-field-disabled-label-text-color: var(
          --md-filled-select-text-field-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-label-text-opacity: var(--md-filled-select-text-field-disabled-label-text-opacity, 0.38);
        --_text-field-disabled-leading-icon-color: var(
          --md-filled-select-text-field-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-leading-icon-opacity: var(
          --md-filled-select-text-field-disabled-leading-icon-opacity,
          0.38
        );
        --_text-field-disabled-supporting-text-color: var(
          --md-filled-select-text-field-disabled-supporting-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-supporting-text-opacity: var(
          --md-filled-select-text-field-disabled-supporting-text-opacity,
          0.38
        );
        --_text-field-disabled-trailing-icon-color: var(
          --md-filled-select-text-field-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-disabled-trailing-icon-opacity: var(
          --md-filled-select-text-field-disabled-trailing-icon-opacity,
          0.38
        );
        --_text-field-error-active-indicator-color: var(
          --md-filled-select-text-field-error-active-indicator-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-active-indicator-color: var(
          --md-filled-select-text-field-error-focus-active-indicator-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-input-text-color: var(
          --md-filled-select-text-field-error-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-focus-label-text-color: var(
          --md-filled-select-text-field-error-focus-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-leading-icon-color: var(
          --md-filled-select-text-field-error-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-focus-supporting-text-color: var(
          --md-filled-select-text-field-error-focus-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-focus-trailing-icon-color: var(
          --md-filled-select-text-field-error-focus-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-hover-active-indicator-color: var(
          --md-filled-select-text-field-error-hover-active-indicator-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-hover-input-text-color: var(
          --md-filled-select-text-field-error-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-hover-label-text-color: var(
          --md-filled-select-text-field-error-hover-label-text-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-hover-leading-icon-color: var(
          --md-filled-select-text-field-error-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-hover-state-layer-color: var(
          --md-filled-select-text-field-error-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-hover-state-layer-opacity: var(
          --md-filled-select-text-field-error-hover-state-layer-opacity,
          0.08
        );
        --_text-field-error-hover-supporting-text-color: var(
          --md-filled-select-text-field-error-hover-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-hover-trailing-icon-color: var(
          --md-filled-select-text-field-error-hover-trailing-icon-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_text-field-error-input-text-color: var(
          --md-filled-select-text-field-error-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-error-label-text-color: var(
          --md-filled-select-text-field-error-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-leading-icon-color: var(
          --md-filled-select-text-field-error-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-error-supporting-text-color: var(
          --md-filled-select-text-field-error-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-error-trailing-icon-color: var(
          --md-filled-select-text-field-error-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_text-field-focus-active-indicator-color: var(
          --md-filled-select-text-field-focus-active-indicator-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-focus-active-indicator-height: var(
          --md-filled-select-text-field-focus-active-indicator-height,
          3px
        );
        --_text-field-focus-input-text-color: var(
          --md-filled-select-text-field-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-focus-label-text-color: var(
          --md-filled-select-text-field-focus-label-text-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-focus-leading-icon-color: var(
          --md-filled-select-text-field-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-focus-supporting-text-color: var(
          --md-filled-select-text-field-focus-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-focus-trailing-icon-color: var(
          --md-filled-select-text-field-focus-trailing-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_text-field-hover-active-indicator-color: var(
          --md-filled-select-text-field-hover-active-indicator-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-active-indicator-height: var(
          --md-filled-select-text-field-hover-active-indicator-height,
          1px
        );
        --_text-field-hover-input-text-color: var(
          --md-filled-select-text-field-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-label-text-color: var(
          --md-filled-select-text-field-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-leading-icon-color: var(
          --md-filled-select-text-field-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-hover-state-layer-color: var(
          --md-filled-select-text-field-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-hover-state-layer-opacity: var(--md-filled-select-text-field-hover-state-layer-opacity, 0.08);
        --_text-field-hover-supporting-text-color: var(
          --md-filled-select-text-field-hover-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-hover-trailing-icon-color: var(
          --md-filled-select-text-field-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-input-text-color: var(
          --md-filled-select-text-field-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_text-field-input-text-font: var(
          --md-filled-select-text-field-input-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-input-text-line-height: var(
          --md-filled-select-text-field-input-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_text-field-input-text-size: var(
          --md-filled-select-text-field-input-text-size,
          var(--md-sys-typescale-body-large-size, 1rem)
        );
        --_text-field-input-text-weight: var(
          --md-filled-select-text-field-input-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-label-text-color: var(
          --md-filled-select-text-field-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-label-text-font: var(
          --md-filled-select-text-field-label-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-label-text-line-height: var(
          --md-filled-select-text-field-label-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_text-field-label-text-populated-line-height: var(
          --md-filled-select-text-field-label-text-populated-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_text-field-label-text-populated-size: var(
          --md-filled-select-text-field-label-text-populated-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_text-field-label-text-size: var(
          --md-filled-select-text-field-label-text-size,
          var(--md-sys-typescale-body-large-size, 1rem)
        );
        --_text-field-label-text-weight: var(
          --md-filled-select-text-field-label-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-leading-icon-color: var(
          --md-filled-select-text-field-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-leading-icon-size: var(--md-filled-select-text-field-leading-icon-size, 24px);
        --_text-field-supporting-text-color: var(
          --md-filled-select-text-field-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-supporting-text-font: var(
          --md-filled-select-text-field-supporting-text-font,
          var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_text-field-supporting-text-line-height: var(
          --md-filled-select-text-field-supporting-text-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_text-field-supporting-text-size: var(
          --md-filled-select-text-field-supporting-text-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_text-field-supporting-text-weight: var(
          --md-filled-select-text-field-supporting-text-weight,
          var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_text-field-trailing-icon-color: var(
          --md-filled-select-text-field-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_text-field-trailing-icon-size: var(--md-filled-select-text-field-trailing-icon-size, 24px);
        --_text-field-container-shape-start-start: var(
          --md-filled-select-text-field-container-shape-start-start,
          var(--md-filled-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_text-field-container-shape-start-end: var(
          --md-filled-select-text-field-container-shape-start-end,
          var(--md-filled-select-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_text-field-container-shape-end-end: var(
          --md-filled-select-text-field-container-shape-end-end,
          var(--md-filled-select-text-field-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_text-field-container-shape-end-start: var(
          --md-filled-select-text-field-container-shape-end-start,
          var(--md-filled-select-text-field-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --md-filled-field-active-indicator-color: var(--_text-field-active-indicator-color);
        --md-filled-field-active-indicator-height: var(--_text-field-active-indicator-height);
        --md-filled-field-container-color: var(--_text-field-container-color);
        --md-filled-field-container-shape-end-end: var(--_text-field-container-shape-end-end);
        --md-filled-field-container-shape-end-start: var(--_text-field-container-shape-end-start);
        --md-filled-field-container-shape-start-end: var(--_text-field-container-shape-start-end);
        --md-filled-field-container-shape-start-start: var(--_text-field-container-shape-start-start);
        --md-filled-field-content-color: var(--_text-field-input-text-color);
        --md-filled-field-content-font: var(--_text-field-input-text-font);
        --md-filled-field-content-line-height: var(--_text-field-input-text-line-height);
        --md-filled-field-content-size: var(--_text-field-input-text-size);
        --md-filled-field-content-weight: var(--_text-field-input-text-weight);
        --md-filled-field-disabled-active-indicator-color: var(--_text-field-disabled-active-indicator-color);
        --md-filled-field-disabled-active-indicator-height: var(--_text-field-disabled-active-indicator-height);
        --md-filled-field-disabled-active-indicator-opacity: var(--_text-field-disabled-active-indicator-opacity);
        --md-filled-field-disabled-container-color: var(--_text-field-disabled-container-color);
        --md-filled-field-disabled-container-opacity: var(--_text-field-disabled-container-opacity);
        --md-filled-field-disabled-content-color: var(--_text-field-disabled-input-text-color);
        --md-filled-field-disabled-content-opacity: var(--_text-field-disabled-input-text-opacity);
        --md-filled-field-disabled-label-text-color: var(--_text-field-disabled-label-text-color);
        --md-filled-field-disabled-label-text-opacity: var(--_text-field-disabled-label-text-opacity);
        --md-filled-field-disabled-leading-content-color: var(--_text-field-disabled-leading-icon-color);
        --md-filled-field-disabled-leading-content-opacity: var(--_text-field-disabled-leading-icon-opacity);
        --md-filled-field-disabled-supporting-text-color: var(--_text-field-disabled-supporting-text-color);
        --md-filled-field-disabled-supporting-text-opacity: var(--_text-field-disabled-supporting-text-opacity);
        --md-filled-field-disabled-trailing-content-color: var(--_text-field-disabled-trailing-icon-color);
        --md-filled-field-disabled-trailing-content-opacity: var(--_text-field-disabled-trailing-icon-opacity);
        --md-filled-field-error-active-indicator-color: var(--_text-field-error-active-indicator-color);
        --md-filled-field-error-content-color: var(--_text-field-error-input-text-color);
        --md-filled-field-error-focus-active-indicator-color: var(--_text-field-error-focus-active-indicator-color);
        --md-filled-field-error-focus-content-color: var(--_text-field-error-focus-input-text-color);
        --md-filled-field-error-focus-label-text-color: var(--_text-field-error-focus-label-text-color);
        --md-filled-field-error-focus-leading-content-color: var(--_text-field-error-focus-leading-icon-color);
        --md-filled-field-error-focus-supporting-text-color: var(--_text-field-error-focus-supporting-text-color);
        --md-filled-field-error-focus-trailing-content-color: var(--_text-field-error-focus-trailing-icon-color);
        --md-filled-field-error-hover-active-indicator-color: var(--_text-field-error-hover-active-indicator-color);
        --md-filled-field-error-hover-content-color: var(--_text-field-error-hover-input-text-color);
        --md-filled-field-error-hover-label-text-color: var(--_text-field-error-hover-label-text-color);
        --md-filled-field-error-hover-leading-content-color: var(--_text-field-error-hover-leading-icon-color);
        --md-filled-field-error-hover-state-layer-color: var(--_text-field-error-hover-state-layer-color);
        --md-filled-field-error-hover-state-layer-opacity: var(--_text-field-error-hover-state-layer-opacity);
        --md-filled-field-error-hover-supporting-text-color: var(--_text-field-error-hover-supporting-text-color);
        --md-filled-field-error-hover-trailing-content-color: var(--_text-field-error-hover-trailing-icon-color);
        --md-filled-field-error-label-text-color: var(--_text-field-error-label-text-color);
        --md-filled-field-error-leading-content-color: var(--_text-field-error-leading-icon-color);
        --md-filled-field-error-supporting-text-color: var(--_text-field-error-supporting-text-color);
        --md-filled-field-error-trailing-content-color: var(--_text-field-error-trailing-icon-color);
        --md-filled-field-focus-active-indicator-color: var(--_text-field-focus-active-indicator-color);
        --md-filled-field-focus-active-indicator-height: var(--_text-field-focus-active-indicator-height);
        --md-filled-field-focus-content-color: var(--_text-field-focus-input-text-color);
        --md-filled-field-focus-label-text-color: var(--_text-field-focus-label-text-color);
        --md-filled-field-focus-leading-content-color: var(--_text-field-focus-leading-icon-color);
        --md-filled-field-focus-supporting-text-color: var(--_text-field-focus-supporting-text-color);
        --md-filled-field-focus-trailing-content-color: var(--_text-field-focus-trailing-icon-color);
        --md-filled-field-hover-active-indicator-color: var(--_text-field-hover-active-indicator-color);
        --md-filled-field-hover-active-indicator-height: var(--_text-field-hover-active-indicator-height);
        --md-filled-field-hover-content-color: var(--_text-field-hover-input-text-color);
        --md-filled-field-hover-label-text-color: var(--_text-field-hover-label-text-color);
        --md-filled-field-hover-leading-content-color: var(--_text-field-hover-leading-icon-color);
        --md-filled-field-hover-state-layer-color: var(--_text-field-hover-state-layer-color);
        --md-filled-field-hover-state-layer-opacity: var(--_text-field-hover-state-layer-opacity);
        --md-filled-field-hover-supporting-text-color: var(--_text-field-hover-supporting-text-color);
        --md-filled-field-hover-trailing-content-color: var(--_text-field-hover-trailing-icon-color);
        --md-filled-field-label-text-color: var(--_text-field-label-text-color);
        --md-filled-field-label-text-font: var(--_text-field-label-text-font);
        --md-filled-field-label-text-line-height: var(--_text-field-label-text-line-height);
        --md-filled-field-label-text-populated-line-height: var(--_text-field-label-text-populated-line-height);
        --md-filled-field-label-text-populated-size: var(--_text-field-label-text-populated-size);
        --md-filled-field-label-text-size: var(--_text-field-label-text-size);
        --md-filled-field-label-text-weight: var(--_text-field-label-text-weight);
        --md-filled-field-leading-content-color: var(--_text-field-leading-icon-color);
        --md-filled-field-supporting-text-color: var(--_text-field-supporting-text-color);
        --md-filled-field-supporting-text-font: var(--_text-field-supporting-text-font);
        --md-filled-field-supporting-text-line-height: var(--_text-field-supporting-text-line-height);
        --md-filled-field-supporting-text-size: var(--_text-field-supporting-text-size);
        --md-filled-field-supporting-text-weight: var(--_text-field-supporting-text-weight);
        --md-filled-field-trailing-content-color: var(--_text-field-trailing-icon-color);
      }
      [has-start] .icon.leading {
        font-size: var(--_text-field-leading-icon-size);
        height: var(--_text-field-leading-icon-size);
        width: var(--_text-field-leading-icon-size);
      }
      .icon.trailing {
        font-size: var(--_text-field-trailing-icon-size);
        height: var(--_text-field-trailing-icon-size);
        width: var(--_text-field-trailing-icon-size);
      }
    `]};T(Je);Je.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};customElements.define("md-select",Je);G();w();var Or=class extends b{static properties={multiline:{type:Boolean,reflect:!0}};constructor(){super(...arguments),this.multiline=!1}render(){return l`
      <slot name="container"></slot>
      <slot class="non-text" name="start"></slot>
      <div class="text">
        <slot name="overline" @slotchange=${this.handleTextSlotChange}></slot>
        <slot class="default-slot" @slotchange=${this.handleTextSlotChange}></slot>
        <slot name="headline" @slotchange=${this.handleTextSlotChange}></slot>
        <slot name="supporting-text" @slotchange=${this.handleTextSlotChange}></slot>
      </div>
      <slot class="non-text" name="trailing-supporting-text"></slot>
      <slot class="non-text" name="end"></slot>
    `}handleTextSlotChange(){let e=!1,t=0;for(let r of this.textSlots)if(jo(r)&&(t+=1),t>1){e=!0;break}this.multiline=e}get textSlots(){return this.renderRoot.querySelectorAll(".text slot")}static styles=[m`
      :host {
        color: var(--md-sys-color-on-surface, #1d1b20);
        font-family: var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto));
        font-size: var(--md-sys-typescale-body-large-size, 1rem);
        font-weight: var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400));
        line-height: var(--md-sys-typescale-body-large-line-height, 1.5rem);
        align-items: center;
        box-sizing: border-box;
        display: flex;
        gap: 16px;
        min-height: 56px;
        overflow: hidden;
        padding: 12px 16px;
        position: relative;
        text-overflow: ellipsis;
      }
      :host([multiline]) {
        min-height: 72px;
      }
      [name='overline'] {
        color: var(--md-sys-color-on-surface-variant, #49454f);
        font-family: var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto));
        font-size: var(--md-sys-typescale-label-small-size, 0.6875rem);
        font-weight: var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500));
        line-height: var(--md-sys-typescale-label-small-line-height, 1rem);
      }
      [name='supporting-text'] {
        color: var(--md-sys-color-on-surface-variant, #49454f);
        font-family: var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto));
        font-size: var(--md-sys-typescale-body-medium-size, 0.875rem);
        font-weight: var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400));
        line-height: var(--md-sys-typescale-body-medium-line-height, 1.25rem);
      }
      [name='trailing-supporting-text'] {
        color: var(--md-sys-color-on-surface-variant, #49454f);
        font-family: var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto));
        font-size: var(--md-sys-typescale-label-small-size, 0.6875rem);
        font-weight: var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500));
        line-height: var(--md-sys-typescale-label-small-line-height, 1rem);
      }
      [name='container']::slotted(*) {
        inset: 0;
        position: absolute;
      }
      .default-slot {
        display: inline;
      }
      .default-slot,
      .text ::slotted(*) {
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .text {
        display: flex;
        flex: 1;
        flex-direction: column;
        overflow: hidden;
      }
    `]};function jo(o){for(let e of o.assignedNodes({flatten:!0})){let t=e.nodeType===Node.ELEMENT_NODE,r=e.nodeType===Node.TEXT_NODE&&e.textContent?.match(/\S/);if(t||r)return!0}return!1}customElements.define("md-item",Or);Q();w();R();var Ee=class{constructor(e,t){this.host=e,this.internalTypeaheadText=null,this.onClick=()=>{this.host.keepOpen||this.host.dispatchEvent(yr(this.host,{kind:xr.CLICK_SELECTION}))},this.onKeydown=r=>{if(this.host.href&&r.code==="Enter"){let a=this.getInteractiveElement();a instanceof HTMLAnchorElement&&a.click()}if(r.defaultPrevented)return;let i=r.code;this.host.keepOpen&&i!=="Escape"||Ct(i)&&(r.preventDefault(),this.host.dispatchEvent(yr(this.host,{kind:xr.KEYDOWN,key:i})))},this.getHeadlineElements=t.getHeadlineElements,this.getSupportingTextElements=t.getSupportingTextElements,this.getDefaultElements=t.getDefaultElements,this.getInteractiveElement=t.getInteractiveElement,this.host.addController(this)}get typeaheadText(){if(this.internalTypeaheadText!==null)return this.internalTypeaheadText;let e=this.getHeadlineElements(),t=[];return e.forEach(r=>{r.textContent&&r.textContent.trim()&&t.push(r.textContent.trim())}),t.length===0&&this.getDefaultElements().forEach(r=>{r.textContent&&r.textContent.trim()&&t.push(r.textContent.trim())}),t.length===0&&this.getSupportingTextElements().forEach(r=>{r.textContent&&r.textContent.trim()&&t.push(r.textContent.trim())}),t.join(" ")}get tagName(){switch(this.host.type){case"link":return"a";case"button":return"button";default:case"menuitem":case"option":return"li"}}get role(){return this.host.type==="option"?"option":"menuitem"}hostConnected(){this.host.toggleAttribute("md-menu-item",!0)}hostUpdate(){this.host.href&&(this.host.type="link")}setTypeaheadText(e){this.internalTypeaheadText=e}};var Lr=m`
  :host {
    display: flex;
    text-wrap: nowrap;
    --_shape-start-start: var(--md-menu-item-shape, 0px);
    --_shape-start-end: var(--md-menu-item-shape, 0px);
    --_shape-end-start: var(--md-menu-item-shape, 0px);
    --_shape-end-end: var(--md-menu-item-shape, 0px);
    --_shape-duration: 200ms;
    --md-ripple-hover-color: var(--md-menu-item-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));
    --md-ripple-hover-opacity: var(--md-menu-item-hover-state-layer-opacity, 0.08);
    --md-ripple-pressed-color: var(--md-menu-item-pressed-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));
    --md-ripple-pressed-opacity: var(--md-menu-item-pressed-state-layer-opacity, 0.12);
  }
  @media (prefers-reduced-motion: reduce) {
    :host {
      --_shape-duration: 0s;
    }
  }
  :host,
  .list-item,
  md-ripple,
  md-item {
    border-start-start-radius: var(--_shape-start-start);
    border-start-end-radius: var(--_shape-start-end);
    border-end-start-radius: var(--_shape-end-start);
    border-end-end-radius: var(--_shape-end-end);
    transition:
      background-color 200ms cubic-bezier(0.2, 0, 0, 1),
      border-radius var(--_shape-duration) cubic-bezier(0.2, 0, 0, 1),
      border-start-start-radius var(--_shape-duration) cubic-bezier(0.2, 0, 0, 1),
      border-start-end-radius var(--_shape-duration) cubic-bezier(0.2, 0, 0, 1),
      border-end-start-radius var(--_shape-duration) cubic-bezier(0.2, 0, 0, 1),
      border-end-end-radius var(--_shape-duration) cubic-bezier(0.2, 0, 0, 1);
  }
  :host([hidden]) {
    display: none;
  }
  :host([selected]),
  :host(:not([menu-position])) .list-item.selected {
    --_shape-start-start: var(--md-menu-item-selected-shape, var(--md-menu-item-shape, 0px));
    --_shape-start-end: var(--md-menu-item-selected-shape, var(--md-menu-item-shape, 0px));
    --_shape-end-start: var(--md-menu-item-selected-shape, var(--md-menu-item-shape, 0px));
    --_shape-end-end: var(--md-menu-item-selected-shape, var(--md-menu-item-shape, 0px));
  }
  :host([menu-position]) {
    margin: 2px 4px;
    --_shape-start-start: var(--md-menu-item-shape, var(--md-sys-shape-corner-extra-small, 4px));
    --_shape-start-end: var(--md-menu-item-shape, var(--md-sys-shape-corner-extra-small, 4px));
    --_shape-end-start: var(--md-menu-item-shape, var(--md-sys-shape-corner-extra-small, 4px));
    --_shape-end-end: var(--md-menu-item-shape, var(--md-sys-shape-corner-extra-small, 4px));
  }
  :host([menu-position='first']) {
    --_shape-start-start: var(--md-sys-shape-corner-medium, 12px);
    --_shape-start-end: var(--md-sys-shape-corner-medium, 12px);
    --_shape-end-start: var(--md-sys-shape-corner-extra-small, 4px);
    --_shape-end-end: var(--md-sys-shape-corner-extra-small, 4px);
  }
  :host([menu-position='last']) {
    --_shape-start-start: var(--md-sys-shape-corner-extra-small, 4px);
    --_shape-start-end: var(--md-sys-shape-corner-extra-small, 4px);
    --_shape-end-start: var(--md-sys-shape-corner-medium, 12px);
    --_shape-end-end: var(--md-sys-shape-corner-medium, 12px);
  }
  :host([menu-position='single']),
  :host([menu-position]:hover),
  :host([menu-position]:focus-within) {
    --_shape-start-start: var(--md-sys-shape-corner-medium, 12px);
    --_shape-start-end: var(--md-sys-shape-corner-medium, 12px);
    --_shape-end-start: var(--md-sys-shape-corner-medium, 12px);
    --_shape-end-end: var(--md-sys-shape-corner-medium, 12px);
  }
  :host([menu-position][selected]),
  :host([menu-position]) .list-item.selected {
    --_shape-start-start: var(--md-menu-item-selected-shape, var(--md-sys-shape-corner-medium, 12px));
    --_shape-start-end: var(--md-menu-item-selected-shape, var(--md-sys-shape-corner-medium, 12px));
    --_shape-end-start: var(--md-menu-item-selected-shape, var(--md-sys-shape-corner-medium, 12px));
    --_shape-end-end: var(--md-menu-item-selected-shape, var(--md-sys-shape-corner-medium, 12px));
  }
  :host([disabled]) {
    opacity: var(--md-menu-item-disabled-opacity, 0.38);
    pointer-events: none;
  }
  md-focus-ring {
    z-index: 1;
    --md-focus-ring-shape-start-start: var(--_shape-start-start);
    --md-focus-ring-shape-start-end: var(--_shape-start-end);
    --md-focus-ring-shape-end-start: var(--_shape-end-start);
    --md-focus-ring-shape-end-end: var(--_shape-end-end);
  }
  a,
  button,
  li {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    text-align: unset;
    text-decoration: none;
  }
  .list-item {
    display: flex;
    flex: 1;
    max-width: inherit;
    min-width: inherit;
    outline: none;
    -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
    background-color: var(--md-menu-item-container-color, transparent);
  }
  .list-item:not(.disabled) {
    cursor: pointer;
  }
  [slot='container'] {
    pointer-events: none;
  }
  md-item {
    flex: 1;
    color: var(--md-menu-item-label-text-color, var(--md-sys-color-on-surface, #1d1b20));
    font-family: var(
      --md-menu-item-label-text-font,
      var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
    );
    font-size: var(--md-menu-item-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
    line-height: var(--md-menu-item-label-text-line-height, var(--md-sys-typescale-label-large-line-height, 1.25rem));
    font-weight: var(
      --md-menu-item-label-text-weight,
      var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
    );
    letter-spacing: var(--md-menu-item-label-text-tracking, var(--md-sys-typescale-label-large-tracking, 0.1px));
    min-height: var(--md-menu-item-one-line-container-height, 48px);
    gap: var(--md-menu-item-between-space, 8px);
    padding-top: var(--md-menu-item-top-space, 8px);
    padding-bottom: var(--md-menu-item-bottom-space, 8px);
    padding-inline-start: var(--md-menu-item-leading-space, 12px);
    padding-inline-end: var(--md-menu-item-trailing-space, 12px);
  }
  md-item[multiline] {
    min-height: var(--md-menu-item-two-line-container-height, 64px);
  }
  [slot='supporting-text'] {
    color: var(--md-menu-item-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));
    font-family: var(
      --md-menu-item-supporting-text-font,
      var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
    );
    font-size: var(--md-menu-item-supporting-text-size, var(--md-sys-typescale-body-small-size, 0.75rem));
    line-height: var(--md-menu-item-supporting-text-line-height, var(--md-sys-typescale-body-small-line-height, 1rem));
    font-weight: var(
      --md-menu-item-supporting-text-weight,
      var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
    );
    letter-spacing: var(--md-menu-item-supporting-text-tracking, var(--md-sys-typescale-body-small-tracking, 0.4px));
  }
  [slot='trailing-supporting-text'] {
    color: var(--md-menu-item-trailing-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));
    font-family: var(
      --md-menu-item-trailing-supporting-text-font,
      var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto))
    );
    font-size: var(--md-menu-item-trailing-supporting-text-size, var(--md-sys-typescale-label-small-size, 0.6875rem));
    line-height: var(
      --md-menu-item-trailing-supporting-text-line-height,
      var(--md-sys-typescale-label-small-line-height, 1rem)
    );
    font-weight: var(
      --md-menu-item-trailing-supporting-text-weight,
      var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500))
    );
  }
  :is([slot='start'], [slot='end'])::slotted(*) {
    fill: currentColor;
    font-size: var(--md-menu-item-icon-size, 20px);
    width: var(--md-menu-item-icon-size, 20px);
    height: var(--md-menu-item-icon-size, 20px);
    max-width: var(--md-menu-item-icon-size, 20px);
    max-height: var(--md-menu-item-icon-size, 20px);
    box-sizing: border-box;
    object-fit: contain;
    flex-shrink: 0;
  }
  :is([slot='start'], [slot='end'])::slotted(img) {
    border-radius: inherit;
    object-fit: cover;
  }
  :is([slot='start'], [slot='end'])::slotted(md-icon) {
    --md-icon-size: var(--md-menu-item-icon-size, 20px);
    font-size: var(--md-menu-item-icon-size, 20px);
  }
  [slot='start'] {
    color: var(--md-menu-item-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  [slot='end'] {
    color: var(--md-menu-item-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .list-item.selected {
    background-color: var(--md-menu-item-selected-container-color, var(--md-sys-color-secondary-container, #e8def8));
  }
  .selected:not(.disabled) ::slotted(*) {
    color: var(--md-menu-item-selected-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b));
  }
  .selected:not(.disabled) [slot='start'],
  .selected:not(.disabled) [slot='end'] {
    color: var(
      --md-menu-item-selected-icon-color,
      var(--md-menu-item-selected-label-text-color, var(--md-sys-color-on-secondary-container, #1d192b))
    );
  }
  @media (forced-colors: active) {
    :host([disabled]),
    :host([disabled]) slot {
      color: GrayText;
      opacity: 1;
    }
    .list-item {
      position: relative;
    }
    .list-item.selected::before {
      content: '';
      position: absolute;
      inset: 0;
      box-sizing: border-box;
      border-radius: inherit;
      pointer-events: none;
      border: 3px double CanvasText;
    }
  }
`,Lt=class extends b{static properties={disabled:{type:Boolean,reflect:!0},type:{type:String},href:{type:String},target:{type:String},keepOpen:{type:Boolean,attribute:"keep-open"},selected:{type:Boolean,reflect:!0},menuItemController:{type:Ee},typeaheadText:{type:String,attribute:"typeahead-text"}};constructor(){super(),this.disabled=!1,this.type="menuitem",this.href="",this.target="",this.keepOpen=!1,this.selected=!1,this.menuItemController=new Ee(this,{getHeadlineElements:()=>this.headlineElements,getSupportingTextElements:()=>this.supportingTextElements,getDefaultElements:()=>this.defaultElements,getInteractiveElement:()=>this.listItemRoot})}get typeaheadText(){return this.menuItemController.typeaheadText}set typeaheadText(e){this.menuItemController.setTypeaheadText(e)}get listItemRoot(){return this.renderRoot.querySelector(".list-item")}get headlineElements(){return O(this,{slot:"headline"})}get supportingTextElements(){return O(this,{slot:"supporting-text"})}get defaultElements(){return Me(this,{slot:""})}render(){return this.renderListItem(l`
      <md-item>
        <div slot="container">${this.renderRipple()} ${this.renderFocusRing()}</div>
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `)}renderListItem(e){let t=this.type==="link",r;switch(this.menuItemController.tagName){case"a":r=ve`a`;break;case"button":r=ve`button`;break;default:case"li":r=ve`li`;break}let i=t&&this.target?this.target:c;return fe`
      <${r}
        id="item"
        tabindex=${this.disabled&&!t?-1:0}
        role=${this.menuItemController.role}
        aria-label=${this.ariaLabel||c}
        aria-selected=${this.ariaSelected||c}
        aria-checked=${this.ariaChecked||c}
        aria-expanded=${this.ariaExpanded||c}
        aria-haspopup=${this.ariaHasPopup||c}
        class="list-item ${x(this.getRenderClasses())}"
        href=${this.href||c}
        target=${i}
        @click=${this.menuItemController.onClick}
        @keydown=${this.menuItemController.onKeydown}
      >${e}</${r}>
    `}renderRipple(){return l` <md-ripple part="ripple" for="item" ?disabled=${this.disabled}></md-ripple>`}renderFocusRing(){return l` <md-focus-ring part="focus-ring" for="item" inward></md-focus-ring>`}getRenderClasses(){return{disabled:this.disabled,selected:this.selected}}renderBody(){return l`
      <slot></slot>
      <slot name="overline" slot="overline"></slot>
      <slot name="headline" slot="headline"></slot>
      <slot name="supporting-text" slot="supporting-text"></slot>
      <slot name="trailing-supporting-text" slot="trailing-supporting-text"></slot>
    `}focus(){this.listItemRoot?.focus()}static styles=[Lr]};Lt.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};customElements.define("md-menu-item",Lt);G();Q();w();R();H();var Qe=class extends b{static properties={disabled:{type:Boolean,reflect:!0},isMenuItem:{type:Boolean,attribute:"md-menu-item",reflect:!0},selected:{type:Boolean},value:{type:String},typeaheadText:{attribute:"typeahead-text"},displayText:{attribute:"display-text"}};constructor(){super(...arguments),this.disabled=!1,this.isMenuItem=!0,this.selected=!1,this.value="",this.type="option",this.selectOptionController=new Pr(this,{getHeadlineElements:()=>this.headlineElements,getSupportingTextElements:()=>this.supportingTextElements,getDefaultElements:()=>this.defaultElements,getInteractiveElement:()=>this.listItemRoot})}get typeaheadText(){return this.selectOptionController.typeaheadText}set typeaheadText(e){this.selectOptionController.setTypeaheadText(e)}get displayText(){return this.selectOptionController.displayText}set displayText(e){this.selectOptionController.setDisplayText(e)}render(){return this.renderListItem(l`
      <md-item>
        <div slot="container">${this.renderRipple()} ${this.renderFocusRing()}</div>
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `)}renderListItem(e){return l`
      <li
        id="item"
        tabindex=${this.disabled?-1:0}
        role=${this.selectOptionController.role}
        aria-label=${this.ariaLabel||c}
        aria-selected=${this.ariaSelected||c}
        aria-checked=${this.ariaChecked||c}
        aria-expanded=${this.ariaExpanded||c}
        aria-haspopup=${this.ariaHasPopup||c}
        class="list-item ${x(this.getRenderClasses())}"
        @click=${this.selectOptionController.onClick}
        @keydown=${this.selectOptionController.onKeydown}>
        ${e}
      </li>
    `}renderRipple(){return l` <md-ripple part="ripple" for="item" ?disabled=${this.disabled}></md-ripple>`}renderFocusRing(){return l` <md-focus-ring part="focus-ring" for="item" inward></md-focus-ring>`}getRenderClasses(){return{disabled:this.disabled,selected:this.selected}}renderBody(){return l`
      <slot></slot>
      <slot name="overline" slot="overline"></slot>
      <slot name="headline" slot="headline"></slot>
      <slot name="supporting-text" slot="supporting-text"></slot>
      <slot name="trailing-supporting-text" slot="trailing-supporting-text"></slot>
    `}focus(){this.listItemRoot?.focus()}get listItemRoot(){return this.renderRoot.querySelector(".list-item")}get headlineElements(){return O(this,{slot:"headline"})}get supportingTextElements(){return O(this,{slot:"supporting-text"})}get defaultElements(){return Me(this,{slot:""})}static styles=[Lr]};T(Qe);Qe.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};function Xo(){return new Event("request-selection",{bubbles:!0,composed:!0})}function Zo(){return new Event("request-deselection",{bubbles:!0,composed:!0})}var Pr=class{get role(){return this.menuItemController.role}get typeaheadText(){return this.menuItemController.typeaheadText}setTypeaheadText(e){this.menuItemController.setTypeaheadText(e)}get displayText(){return this.internalDisplayText!==null?this.internalDisplayText:this.menuItemController.typeaheadText}setDisplayText(e){this.internalDisplayText=e}constructor(e,t){this.host=e,this.internalDisplayText=null,this.lastSelected=this.host.selected,this.firstUpdate=!0,this.onClick=()=>{this.menuItemController.onClick()},this.onKeydown=r=>{this.menuItemController.onKeydown(r)},this.menuItemController=new Ee(e,t),e.addController(this)}hostUpdate(){this.lastSelected!==this.host.selected&&(this.host.ariaSelected=this.host.selected?"true":"false")}hostUpdated(){this.lastSelected!==this.host.selected&&!this.firstUpdate&&(this.host.selected?this.host.dispatchEvent(Xo()):this.host.dispatchEvent(Zo())),this.lastSelected=this.host.selected,this.firstUpdate=!1}};customElements.define("md-select-option",Qe);w();var Jo=new Set(Object.values(L)),Mr=class extends b{get items(){return this.listController.items}constructor(){super(),this.listController=new Ne({isItem:e=>e.hasAttribute("md-list-item"),getPossibleItems:()=>this.slotItems,isRtl:()=>getComputedStyle(this).direction==="rtl",deactivateItem:e=>{e.tabIndex=-1},activateItem:e=>{e.tabIndex=0},isNavigableKey:e=>Jo.has(e),isActivatable:e=>!e.disabled&&e.type!=="text"}),this.internals=this.attachInternals(),this.internals.role="list",this.addEventListener("keydown",this.listController.handleKeydown)}render(){return l`
      <slot
        @deactivate-items=${this.listController.onDeactivateItems}
        @request-activation=${this.listController.onRequestActivation}
        @slotchange=${this.listController.onSlotchange}>
      </slot>
    `}activateNextItem(){return this.listController.activateNextItem()}activatePreviousItem(){return this.listController.activatePreviousItem()}get slotItems(){return this.renderRoot.querySelector("slot").assignedElements({flatten:!0})}static styles=[m`
      :host {
        background: var(--md-list-container-color, var(--md-sys-color-surface, #fef7ff));
        color: unset;
        display: flex;
        flex-direction: column;
        outline: none;
        padding: 8px 0;
        position: relative;
      }
    `]};customElements.define("md-list",Mr);G();Q();w();R();H();var et=class extends b{static properties={disabled:{type:Boolean,reflect:!0},type:{type:String},isListItem:{type:Boolean,attribute:"md-list-item",reflect:!0},href:{type:String},target:{type:String}};constructor(){super(...arguments),this.disabled=!1,this.type="text",this.isListItem=!0,this.href="",this.target=""}get isDisabled(){return this.disabled&&this.type!=="link"}willUpdate(e){this.href&&(this.type="link"),super.willUpdate(e)}render(){return this.renderListItem(l`
      <md-item>
        <div slot="container">${this.renderRipple()} ${this.renderFocusRing()}</div>
        <slot name="start" slot="start"></slot>
        <slot name="end" slot="end"></slot>
        ${this.renderBody()}
      </md-item>
    `)}renderListItem(e){let t=this.type==="link",r;switch(this.type){case"link":r=ve`a`;break;case"button":r=ve`button`;break;default:case"text":r=ve`li`;break}let i=this.type!=="text",a=t&&this.target?this.target:c;return fe`
      <${r}
        id="item"
        tabindex="${this.isDisabled||!i?-1:0}"
        ?disabled=${this.isDisabled}
        role="listitem"
        aria-selected=${this.ariaSelected||c}
        aria-checked=${this.ariaChecked||c}
        aria-expanded=${this.ariaExpanded||c}
        aria-haspopup=${this.ariaHasPopup||c}
        class="list-item ${x(this.getRenderClasses())}"
        href=${this.href||c}
        target=${a}
        @focus=${this.onFocus}
      >${e}</${r}>
    `}renderRipple(){return this.type==="text"?c:l` <md-ripple part="ripple" for="item" ?disabled=${this.isDisabled}></md-ripple>`}renderFocusRing(){return this.type==="text"?c:l` <md-focus-ring
      @visibility-changed=${this.onFocusRingVisibilityChanged}
      part="focus-ring"
      for="item"
      inward></md-focus-ring>`}onFocusRingVisibilityChanged(e){}getRenderClasses(){return{disabled:this.isDisabled}}renderBody(){return l`
      <slot></slot>
      <slot name="overline" slot="overline"></slot>
      <slot name="headline" slot="headline"></slot>
      <slot name="supporting-text" slot="supporting-text"></slot>
      <slot name="trailing-supporting-text" slot="trailing-supporting-text"></slot>
    `}onFocus(){this.tabIndex===-1&&this.dispatchEvent(Oi())}focus(){this.listItemRoot?.focus()}get listItemRoot(){return this.renderRoot.querySelector(".list-item")}static styles=[m`
      :host {
        display: flex;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        --md-ripple-hover-color: var(--md-list-item-hover-state-layer-color, var(--md-sys-color-on-surface, #1d1b20));
        --md-ripple-hover-opacity: var(--md-list-item-hover-state-layer-opacity, 0.08);
        --md-ripple-pressed-color: var(
          --md-list-item-pressed-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --md-ripple-pressed-opacity: var(--md-list-item-pressed-state-layer-opacity, 0.12);
      }
      :host([hidden]) {
        display: none;
      }
      :host(:is([type='button']:not([disabled]), [type='link'])) {
        cursor: pointer;
      }
      md-focus-ring {
        z-index: 1;
        --md-focus-ring-shape: 8px;
      }
      a,
      button,
      li {
        background: none;
        border: none;
        cursor: inherit;
        padding: 0;
        margin: 0;
        text-align: unset;
        text-decoration: none;
      }
      .list-item {
        border-radius: inherit;
        display: flex;
        flex: 1;
        max-width: inherit;
        min-width: inherit;
        outline: none;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        width: 100%;
      }
      .list-item.interactive {
        cursor: pointer;
      }
      .list-item.disabled {
        opacity: var(--md-list-item-disabled-opacity, 0.3);
        pointer-events: none;
      }
      [slot='container'] {
        pointer-events: none;
      }
      md-ripple {
        border-radius: inherit;
      }
      md-item {
        border-radius: inherit;
        flex: 1;
        height: 100%;
        color: var(--md-list-item-label-text-color, var(--md-sys-color-on-surface, #1d1b20));
        font-family: var(
          --md-list-item-label-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        font-size: var(--md-list-item-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));
        line-height: var(--md-list-item-label-text-line-height, var(--md-sys-typescale-body-large-line-height, 1.5rem));
        font-weight: var(
          --md-list-item-label-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        min-height: var(--md-list-item-one-line-container-height, 56px);
        padding-top: var(--md-list-item-top-space, 12px);
        padding-bottom: var(--md-list-item-bottom-space, 12px);
        padding-inline-start: var(--md-list-item-leading-space, 16px);
        padding-inline-end: var(--md-list-item-trailing-space, 16px);
      }
      md-item[multiline] {
        min-height: var(--md-list-item-two-line-container-height, 72px);
      }
      [slot='supporting-text'] {
        color: var(--md-list-item-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        font-family: var(
          --md-list-item-supporting-text-font,
          var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto))
        );
        font-size: var(--md-list-item-supporting-text-size, var(--md-sys-typescale-body-medium-size, 0.875rem));
        line-height: var(
          --md-list-item-supporting-text-line-height,
          var(--md-sys-typescale-body-medium-line-height, 1.25rem)
        );
        font-weight: var(
          --md-list-item-supporting-text-weight,
          var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400))
        );
      }
      [slot='trailing-supporting-text'] {
        color: var(--md-list-item-trailing-supporting-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        font-family: var(
          --md-list-item-trailing-supporting-text-font,
          var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        font-size: var(
          --md-list-item-trailing-supporting-text-size,
          var(--md-sys-typescale-label-small-size, 0.6875rem)
        );
        line-height: var(
          --md-list-item-trailing-supporting-text-line-height,
          var(--md-sys-typescale-label-small-line-height, 1rem)
        );
        font-weight: var(
          --md-list-item-trailing-supporting-text-weight,
          var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500))
        );
      }
      :is([slot='start'], [slot='end'])::slotted(*) {
        fill: currentColor;
      }
      [slot='start'] {
        color: var(--md-list-item-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      }
      [slot='end'] {
        color: var(--md-list-item-trailing-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
      }
      ::slotted(div) {
        display: flex;
        align-items: center;
      }
      @media (forced-colors: active) {
        .disabled slot {
          color: GrayText;
        }
        .list-item.disabled {
          color: GrayText;
          opacity: 1;
        }
      }
    `]};T(et);et.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};customElements.define("md-list-item",et);tt();kt();G();Q();w();R();H();we();var rt=class extends b{static properties={disabled:{type:Boolean,reflect:!0},alwaysFocusable:{type:Boolean,attribute:"always-focusable"},label:{type:String},hasIcon:{type:Boolean,reflect:!0},type:{type:String},elevated:{type:Boolean},href:{type:String},target:{type:String},removable:{type:Boolean,reflect:!0},selected:{type:Boolean,reflect:!0},hasSelectedIcon:{type:Boolean,reflect:!0,attribute:"has-selected-icon"},value:{type:String},avatar:{type:Boolean},removeOnly:{type:Boolean,attribute:"remove-only"}};constructor(){super(...arguments),this.disabled=!1,this.alwaysFocusable=!1,this.label="",this.hasIcon=!1,this.type="assist",this.elevated=!1,this.href="",this.target="",this.removable=!1,this.selected=!1,this.hasSelectedIcon=!1,this.value="",this.avatar=!1,this.removeOnly=!1,this.handleTrailingActionFocus=this.handleTrailingActionFocus.bind(this),this.addEventListener("keydown",this.handleKeyDown.bind(this))}connectedCallback(){super.connectedCallback(),this.type=="input"&&(this.removable=!0)}render(){return l`
      <div class="container ${x(this.getContainerClasses())}">${this.renderContainerContent()}</div>
    `}updated(e){e.has("disabled")&&e.get("disabled")!==void 0&&this.dispatchEvent(new Event("update-focus",{bubbles:!0}))}getContainerClasses(){let e={disabled:this.disabled,"has-icon":this.hasIcon,avatar:this.avatar};return this.type=="assist"||this.type=="suggestion"?e={...this.getContainerClassesAssist(),...e}:this.type=="filter"?e={...this.getContainerClassesFilter(),...e}:this.type=="input"&&(e={...this.getContainerClassesInput(),...e}),e}renderPrimaryContent(){return l`
      <span class="leading icon" aria-hidden="true"> ${this.renderLeadingIcon()} </span>
      <span class="label">${this.label}</span>
      <span class="touch"></span>
    `}handleIconChange(e){let t=e.target;this.hasIcon=t.assignedElements({flatten:!0}).length>0}get rippleDisabled(){return!this.href&&this.disabled}getContainerClassesAssist(){return{disabled:!this.href&&this.disabled,elevated:this.elevated,link:!!this.href}}renderOutline(){return this.elevated?l`<md-elevation part="elevation"></md-elevation>`:l`<span class="outline"></span>`}getContainerClassesFilter(){return{elevated:this.elevated,selected:this.selected,"has-trailing":this.removable,"has-icon":this.hasIcon||this.selected}}renderLeadingIcon(){return this.selected?l`
      <slot name="selected-icon">
        <svg class="checkmark" viewBox="0 0 18 18" aria-hidden="true">
          <path
            d="M6.75012 12.1274L3.62262 8.99988L2.55762 10.0574L6.75012 14.2499L15.7501 5.24988L14.6926 4.19238L6.75012 12.1274Z" />
        </svg>
      </slot>
    `:l`<slot name="icon" @slotchange=${this.handleIconChange}></slot>`}renderTrailingAction(e){return this.removable?Qo({focusListener:e,ariaLabel:this.ariaLabelRemove,disabled:this.disabled,tabbable:this.removeOnly}):c}handleClick(e){if(this.disabled||this.type!="filter")return;let t=this.selected;if(this.selected=!this.selected,!V(this,e)){this.selected=t;return}}get ariaLabelRemove(){if(this.hasAttribute(Pt))return this.getAttribute(Pt);let{ariaLabel:e}=this;return`Remove ${e||this.label}`}set ariaLabelRemove(e){let t=this.ariaLabelRemove;e!==t&&(e===null?this.removeAttribute(Pt):this.setAttribute(Pt,e),this.requestUpdate())}focus(e){if(this.disabled&&!this.alwaysFocusable)return;if((this.alwaysFocusable||!this.disabled)&&e?.trailing&&this.trailingAction){this.trailingAction.focus(e);return}super.focus(e)}renderContainerContent(){let e=l`
      ${this.renderOutline()}
      <md-focus-ring part="focus-ring" for=${this.primaryId}></md-focus-ring>
      <md-ripple for=${this.primaryId} ?disabled=${this.rippleDisabled}></md-ripple>
      ${this.renderPrimaryAction(this.renderPrimaryContent())}
    `;return l` ${e} ${this.renderTrailingAction(this.handleTrailingActionFocus)} `}handleKeyDown(e){let t=e.key==="ArrowLeft",r=e.key==="ArrowRight";if(!t&&!r||!this.primaryAction||!this.trailingAction)return;let a=getComputedStyle(this).direction==="rtl"?t:r,s=this.primaryAction?.matches(":focus-within"),n=this.trailingAction?.matches(":focus-within");if(a&&n||!a&&s)return;e.preventDefault(),e.stopPropagation(),(a?this.trailingAction:this.primaryAction).focus()}handleTrailingActionFocus(){let{primaryAction:e,trailingAction:t}=this;!e||!t||(e.tabIndex=-1,t.addEventListener("focusout",()=>{e.tabIndex=0},{once:!0}))}get primaryId(){return this.href?"link":this.removeOnly?"":"button"}get primaryAction(){return this.removeOnly?null:this.renderRoot.querySelector(".primary.action")}getContainerClassesInput(){return{disabled:!this.href&&this.disabled,link:!!this.href,selected:this.selected,"has-trailing":!0}}renderPrimaryAction(e){let{ariaLabel:t}=this;return this.href?l`
        <a
          class="primary action"
          id="link"
          aria-label=${t||c}
          href=${this.href}
          target=${this.target||c}
          >${e}</a
        >
      `:this.removeOnly?l` <span class="primary action" aria-label=${t||c}> ${e} </span> `:l`
      <button
        class="primary action"
        id="button"
        aria-label=${t||c}
        aria-pressed=${this.selected}
        ?disabled=${this.disabled&&!this.alwaysFocusable}
        type="button"
        @click=${this.handleClick}>
        ${e}
      </button>
    `}static styles=[m`
      :host {
        border-start-start-radius: var(--_container-shape-start-start);
        border-start-end-radius: var(--_container-shape-start-end);
        border-end-start-radius: var(--_container-shape-end-start);
        border-end-end-radius: var(--_container-shape-end-end);
        display: inline-flex;
        height: var(--_container-height);
        cursor: pointer;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
        --md-ripple-hover-color: var(--_hover-state-layer-color);
        --md-ripple-hover-opacity: var(--_hover-state-layer-opacity);
        --md-ripple-pressed-color: var(--_pressed-state-layer-color);
        --md-ripple-pressed-opacity: var(--_pressed-state-layer-opacity);
        --_avatar-shape: var(--md-input-chip-avatar-shape, var(--md-sys-shape-corner-full, 9999px));
        --_avatar-size: var(--md-input-chip-avatar-size, 24px);
        --_disabled-avatar-opacity: var(--md-input-chip-disabled-avatar-opacity, 0.38);
      }
      :host([avatar]) {
        --_container-shape-start-start: var(
          --md-input-chip-container-shape-start-start,
          var(--md-input-chip-container-shape, calc(var(--_container-height) / 2))
        );
        --_container-shape-start-end: var(
          --md-input-chip-container-shape-start-end,
          var(--md-input-chip-container-shape, calc(var(--_container-height) / 2))
        );
        --_container-shape-end-end: var(
          --md-input-chip-container-shape-end-end,
          var(--md-input-chip-container-shape, calc(var(--_container-height) / 2))
        );
        --_container-shape-end-start: var(
          --md-input-chip-container-shape-end-start,
          var(--md-input-chip-container-shape, calc(var(--_container-height) / 2))
        );
      }
      .avatar .primary.action {
        padding-inline-start: 4px;
      }
      .avatar .leading.icon ::slotted(:first-child) {
        border-radius: var(--_avatar-shape);
        height: var(--_avatar-size);
        width: var(--_avatar-size);
      }
      .disabled.avatar .leading.icon {
        opacity: var(--_disabled-avatar-opacity);
      }
      @media (forced-colors: active) {
        .link .outline {
          border-color: ActiveText;
        }
        .disabled.avatar .leading.icon {
          opacity: 1;
        }
      }
      :host([disabled]) {
        pointer-events: none;
      }
      :host([touch-target='wrapper']) {
        margin: max(0px, (48px - var(--_container-height))/2) 0;
      }
      md-focus-ring {
        --md-focus-ring-shape-start-start: var(--_container-shape-start-start);
        --md-focus-ring-shape-start-end: var(--_container-shape-start-end);
        --md-focus-ring-shape-end-end: var(--_container-shape-end-end);
        --md-focus-ring-shape-end-start: var(--_container-shape-end-start);
      }
      .container {
        border-radius: inherit;
        box-sizing: border-box;
        display: flex;
        height: 100%;
        position: relative;
        width: 100%;
      }
      .container::before {
        border-radius: inherit;
        content: '';
        inset: 0;
        pointer-events: none;
        position: absolute;
      }
      .container:not(.selected):not(.elevated):not(.disabled)::before {
        background: var(--_container-color, none);
      }
      .container.disabled:not(.selected):not(.elevated)::before {
        background: var(--_disabled-container-color, none);
        opacity: var(--_disabled-container-opacity, 1);
      }
      .container:not(.disabled) {
        cursor: pointer;
      }
      .container.disabled {
        pointer-events: none;
      }
      .cell {
        display: flex;
      }
      .action {
        align-items: baseline;
        appearance: none;
        background: none;
        border: none;
        border-radius: inherit;
        display: flex;
        outline: none;
        padding: 0;
        position: relative;
        text-decoration: none;
      }
      .primary.action {
        padding-inline-start: var(--_leading-space);
        padding-inline-end: var(--_trailing-space);
      }
      .has-icon .primary.action {
        padding-inline-start: var(--_with-leading-icon-leading-space);
      }
      .touch {
        height: 48px;
        inset: 50% 0 0;
        position: absolute;
        transform: translateY(-50%);
        width: 100%;
      }
      .wrapper([touch-target='none']) .touch {
        display: none;
      }
      .outline {
        border: var(--_outline-width) solid var(--_outline-color);
        border-radius: inherit;
        inset: 0;
        pointer-events: none;
        position: absolute;
      }
      :where(:focus) .outline {
        border-color: var(--_focus-outline-color);
      }
      :where(.disabled) .outline {
        border-color: var(--_disabled-outline-color);
        opacity: var(--_disabled-outline-opacity);
      }
      md-ripple {
        border-radius: inherit;
      }
      .label,
      .icon,
      .touch {
        z-index: 1;
      }
      .label {
        align-items: center;
        color: var(--_label-text-color);
        display: flex;
        font-family: var(--_label-text-font);
        font-size: var(--_label-text-size);
        line-height: var(--_label-text-line-height);
        font-weight: var(--_label-text-weight);
        height: 100%;
        text-overflow: ellipsis;
        user-select: none;
        white-space: nowrap;
      }
      :where(:hover) .label {
        color: var(--_hover-label-text-color);
      }
      :where(:focus) .label {
        color: var(--_focus-label-text-color);
      }
      :where(:active) .label {
        color: var(--_pressed-label-text-color);
      }
      :where(.disabled) .label {
        color: var(--_disabled-label-text-color);
        opacity: var(--_disabled-label-text-opacity);
      }
      .icon {
        align-self: center;
        display: flex;
        fill: currentColor;
        position: relative;
      }
      .icon ::slotted(:first-child) {
        font-size: var(--_icon-size);
        height: var(--_icon-size);
        width: var(--_icon-size);
      }
      .leading.icon {
        color: var(--_leading-icon-color);
      }
      .leading.icon ::slotted(*),
      .leading.icon svg {
        margin-inline-end: var(--_icon-label-space);
      }
      :where(:hover) .leading.icon {
        color: var(--_hover-leading-icon-color);
      }
      :where(:focus) .leading.icon {
        color: var(--_focus-leading-icon-color);
      }
      :where(:active) .leading.icon {
        color: var(--_pressed-leading-icon-color);
      }
      :where(.disabled) .leading.icon {
        color: var(--_disabled-leading-icon-color);
        opacity: var(--_disabled-leading-icon-opacity);
      }
      @media (forced-colors: active) {
        :where(.disabled) :is(.label, .outline, .leading.icon) {
          color: GrayText;
          opacity: 1;
        }
      }
      a,
      button {
        text-transform: inherit;
      }
      a,
      button:not(:disabled) {
        cursor: inherit;
      }
    `,m`
      .elevated {
        --md-elevation-level: var(--_elevated-container-elevation);
        --md-elevation-shadow-color: var(--_elevated-container-shadow-color);
      }
      .elevated::before {
        background: var(--_elevated-container-color);
      }
      .elevated:hover {
        --md-elevation-level: var(--_elevated-hover-container-elevation);
      }
      .elevated:focus-within {
        --md-elevation-level: var(--_elevated-focus-container-elevation);
      }
      .elevated:active {
        --md-elevation-level: var(--_elevated-pressed-container-elevation);
      }
      .elevated.disabled {
        --md-elevation-level: var(--_elevated-disabled-container-elevation);
      }
      .elevated.disabled::before {
        background: var(--_elevated-disabled-container-color);
        opacity: var(--_elevated-disabled-container-opacity);
      }
      @media (forced-colors: active) {
        .elevated md-elevation {
          border: 1px solid CanvasText;
        }
        .elevated.disabled md-elevation {
          border-color: GrayText;
        }
      }
    `,m`
      :host([type='assist']) {
        --_container-color: var(--md-assist-chip-container-color, var(--md-chip-container-color, none));
        --_disabled-container-color: var(
          --md-assist-chip-disabled-container-color,
          var(--md-chip-disabled-container-color, none)
        );
        --_disabled-container-opacity: var(
          --md-assist-chip-disabled-container-opacity,
          var(--md-chip-disabled-container-opacity, 1)
        );
        --_container-height: var(--md-assist-chip-container-height, 32px);
        --_disabled-label-text-color: var(
          --md-assist-chip-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-assist-chip-disabled-label-text-opacity, 0.38);
        --_elevated-container-color: var(
          --md-assist-chip-elevated-container-color,
          var(--md-sys-color-surface-container-low, #f7f2fa)
        );
        --_elevated-container-elevation: var(--md-assist-chip-elevated-container-elevation, 1);
        --_elevated-container-shadow-color: var(
          --md-assist-chip-elevated-container-shadow-color,
          var(--md-sys-color-shadow, #000)
        );
        --_elevated-disabled-container-color: var(
          --md-assist-chip-elevated-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_elevated-disabled-container-elevation: var(--md-assist-chip-elevated-disabled-container-elevation, 0);
        --_elevated-disabled-container-opacity: var(--md-assist-chip-elevated-disabled-container-opacity, 0.12);
        --_elevated-focus-container-elevation: var(--md-assist-chip-elevated-focus-container-elevation, 1);
        --_elevated-hover-container-elevation: var(--md-assist-chip-elevated-hover-container-elevation, 2);
        --_elevated-pressed-container-elevation: var(--md-assist-chip-elevated-pressed-container-elevation, 1);
        --_focus-label-text-color: var(
          --md-assist-chip-focus-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-label-text-color: var(
          --md-assist-chip-hover-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-color: var(
          --md-assist-chip-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-opacity: var(--md-assist-chip-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-assist-chip-label-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_label-text-font: var(
          --md-assist-chip-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-assist-chip-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-assist-chip-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
        --_label-text-weight: var(
          --md-assist-chip-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-label-text-color: var(
          --md-assist-chip-pressed-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_pressed-state-layer-color: var(
          --md-assist-chip-pressed-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_pressed-state-layer-opacity: var(--md-assist-chip-pressed-state-layer-opacity, 0.12);
        --_disabled-outline-color: var(
          --md-assist-chip-disabled-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-outline-opacity: var(--md-assist-chip-disabled-outline-opacity, 0.12);
        --_focus-outline-color: var(--md-assist-chip-focus-outline-color, var(--md-sys-color-on-surface, #1d1b20));
        --_outline-color: var(--md-assist-chip-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-assist-chip-outline-width, 1px);
        --_disabled-leading-icon-color: var(
          --md-assist-chip-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-assist-chip-disabled-leading-icon-opacity, 0.38);
        --_focus-leading-icon-color: var(
          --md-assist-chip-focus-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-leading-icon-color: var(
          --md-assist-chip-hover-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_leading-icon-color: var(--md-assist-chip-leading-icon-color, var(--md-sys-color-primary, #6750a4));
        --_icon-size: var(--md-assist-chip-icon-size, 18px);
        --_pressed-leading-icon-color: var(
          --md-assist-chip-pressed-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_container-shape-start-start: var(
          --md-assist-chip-container-shape-start-start,
          var(--md-assist-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-start-end: var(
          --md-assist-chip-container-shape-start-end,
          var(--md-assist-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-end: var(
          --md-assist-chip-container-shape-end-end,
          var(--md-assist-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-start: var(
          --md-assist-chip-container-shape-end-start,
          var(--md-assist-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_leading-space: var(--md-assist-chip-leading-space, 16px);
        --_trailing-space: var(--md-assist-chip-trailing-space, 16px);
        --_icon-label-space: var(--md-assist-chip-icon-label-space, 8px);
        --_with-leading-icon-leading-space: var(--md-assist-chip-with-leading-icon-leading-space, 8px);
      }
      @media (forced-colors: active) {
        .link .outline {
          border-color: ActiveText;
        }
      }
    `,m`
      :host([type='suggestion']) {
        --_container-color: var(--md-suggestion-chip-container-color, var(--md-chip-container-color, none));
        --_disabled-container-color: var(
          --md-suggestion-chip-disabled-container-color,
          var(--md-chip-disabled-container-color, none)
        );
        --_disabled-container-opacity: var(
          --md-suggestion-chip-disabled-container-opacity,
          var(--md-chip-disabled-container-opacity, 1)
        );
        --_container-height: var(--md-suggestion-chip-container-height, 32px);
        --_disabled-label-text-color: var(
          --md-suggestion-chip-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-suggestion-chip-disabled-label-text-opacity, 0.38);
        --_elevated-container-color: var(
          --md-suggestion-chip-elevated-container-color,
          var(--md-sys-color-surface-container-low, #f7f2fa)
        );
        --_elevated-container-elevation: var(--md-suggestion-chip-elevated-container-elevation, 1);
        --_elevated-container-shadow-color: var(
          --md-suggestion-chip-elevated-container-shadow-color,
          var(--md-sys-color-shadow, #000)
        );
        --_elevated-disabled-container-color: var(
          --md-suggestion-chip-elevated-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_elevated-disabled-container-elevation: var(--md-suggestion-chip-elevated-disabled-container-elevation, 0);
        --_elevated-disabled-container-opacity: var(--md-suggestion-chip-elevated-disabled-container-opacity, 0.12);
        --_elevated-focus-container-elevation: var(--md-suggestion-chip-elevated-focus-container-elevation, 1);
        --_elevated-hover-container-elevation: var(--md-suggestion-chip-elevated-hover-container-elevation, 2);
        --_elevated-pressed-container-elevation: var(--md-suggestion-chip-elevated-pressed-container-elevation, 1);
        --_focus-label-text-color: var(
          --md-suggestion-chip-focus-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-label-text-color: var(
          --md-suggestion-chip-hover-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-color: var(
          --md-suggestion-chip-hover-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-opacity: var(--md-suggestion-chip-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(
          --md-suggestion-chip-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_label-text-font: var(
          --md-suggestion-chip-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-suggestion-chip-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(
          --md-suggestion-chip-label-text-size,
          var(--md-sys-typescale-label-large-size, 0.875rem)
        );
        --_label-text-weight: var(
          --md-suggestion-chip-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_pressed-label-text-color: var(
          --md-suggestion-chip-pressed-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-color: var(
          --md-suggestion-chip-pressed-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-opacity: var(--md-suggestion-chip-pressed-state-layer-opacity, 0.12);
        --_disabled-outline-color: var(
          --md-suggestion-chip-disabled-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-outline-opacity: var(--md-suggestion-chip-disabled-outline-opacity, 0.12);
        --_focus-outline-color: var(
          --md-suggestion-chip-focus-outline-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_outline-color: var(--md-suggestion-chip-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-suggestion-chip-outline-width, 1px);
        --_disabled-leading-icon-color: var(
          --md-suggestion-chip-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-suggestion-chip-disabled-leading-icon-opacity, 0.38);
        --_focus-leading-icon-color: var(
          --md-suggestion-chip-focus-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-leading-icon-color: var(
          --md-suggestion-chip-hover-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_leading-icon-color: var(--md-suggestion-chip-leading-icon-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-leading-icon-color: var(
          --md-suggestion-chip-pressed-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_icon-size: var(--md-suggestion-chip-icon-size, 18px);
        --_container-shape-start-start: var(
          --md-suggestion-chip-container-shape-start-start,
          var(--md-suggestion-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-start-end: var(
          --md-suggestion-chip-container-shape-start-end,
          var(--md-suggestion-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-end: var(
          --md-suggestion-chip-container-shape-end-end,
          var(--md-suggestion-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-start: var(
          --md-suggestion-chip-container-shape-end-start,
          var(--md-suggestion-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_leading-space: var(--md-suggestion-chip-leading-space, 16px);
        --_trailing-space: var(--md-suggestion-chip-trailing-space, 16px);
        --_icon-label-space: var(--md-suggestion-chip-icon-label-space, 8px);
        --_with-leading-icon-leading-space: var(--md-suggestion-chip-with-leading-icon-leading-space, 8px);
      }
      @media (forced-colors: active) {
        .link .outline {
          border-color: ActiveText;
        }
      }
    `,m`
      :host([type='filter']) {
        --_container-color: var(--md-filter-chip-container-color, var(--md-chip-container-color, none));
        --_disabled-container-color: var(
          --md-filter-chip-disabled-container-color,
          var(--md-chip-disabled-container-color, none)
        );
        --_disabled-container-opacity: var(
          --md-filter-chip-disabled-container-opacity,
          var(--md-chip-disabled-container-opacity, 1)
        );
        --_container-height: var(--md-filter-chip-container-height, 32px);
        --_disabled-label-text-color: var(
          --md-filter-chip-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-filter-chip-disabled-label-text-opacity, 0.38);
        --_elevated-container-elevation: var(--md-filter-chip-elevated-container-elevation, 1);
        --_elevated-container-shadow-color: var(
          --md-filter-chip-elevated-container-shadow-color,
          var(--md-sys-color-shadow, #000)
        );
        --_elevated-disabled-container-color: var(
          --md-filter-chip-elevated-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_elevated-disabled-container-elevation: var(--md-filter-chip-elevated-disabled-container-elevation, 0);
        --_elevated-disabled-container-opacity: var(--md-filter-chip-elevated-disabled-container-opacity, 0.12);
        --_elevated-focus-container-elevation: var(--md-filter-chip-elevated-focus-container-elevation, 1);
        --_elevated-hover-container-elevation: var(--md-filter-chip-elevated-hover-container-elevation, 2);
        --_elevated-pressed-container-elevation: var(--md-filter-chip-elevated-pressed-container-elevation, 1);
        --_elevated-selected-container-color: var(
          --md-filter-chip-elevated-selected-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_label-text-font: var(
          --md-filter-chip-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-filter-chip-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-filter-chip-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
        --_label-text-weight: var(
          --md-filter-chip-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_selected-focus-label-text-color: var(
          --md-filter-chip-selected-focus-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-label-text-color: var(
          --md-filter-chip-selected-hover-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-state-layer-color: var(
          --md-filter-chip-selected-hover-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-state-layer-opacity: var(--md-filter-chip-selected-hover-state-layer-opacity, 0.08);
        --_selected-label-text-color: var(
          --md-filter-chip-selected-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-label-text-color: var(
          --md-filter-chip-selected-pressed-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-state-layer-color: var(
          --md-filter-chip-selected-pressed-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_selected-pressed-state-layer-opacity: var(--md-filter-chip-selected-pressed-state-layer-opacity, 0.12);
        --_elevated-container-color: var(
          --md-filter-chip-elevated-container-color,
          var(--md-sys-color-surface-container-low, #f7f2fa)
        );
        --_disabled-outline-color: var(
          --md-filter-chip-disabled-outline-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-outline-opacity: var(--md-filter-chip-disabled-outline-opacity, 0.12);
        --_disabled-selected-container-color: var(
          --md-filter-chip-disabled-selected-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-selected-container-opacity: var(--md-filter-chip-disabled-selected-container-opacity, 0.12);
        --_focus-outline-color: var(
          --md-filter-chip-focus-outline-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_outline-color: var(--md-filter-chip-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-filter-chip-outline-width, 1px);
        --_selected-container-color: var(
          --md-filter-chip-selected-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_selected-outline-width: var(--md-filter-chip-selected-outline-width, 0px);
        --_focus-label-text-color: var(
          --md-filter-chip-focus-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-label-text-color: var(
          --md-filter-chip-hover-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-color: var(
          --md-filter-chip-hover-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-opacity: var(--md-filter-chip-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-filter-chip-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_pressed-label-text-color: var(
          --md-filter-chip-pressed-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-color: var(
          --md-filter-chip-pressed-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_pressed-state-layer-opacity: var(--md-filter-chip-pressed-state-layer-opacity, 0.12);
        --_icon-size: var(--md-filter-chip-icon-size, 18px);
        --_disabled-leading-icon-color: var(
          --md-filter-chip-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-filter-chip-disabled-leading-icon-opacity, 0.38);
        --_selected-focus-leading-icon-color: var(
          --md-filter-chip-selected-focus-leading-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-leading-icon-color: var(
          --md-filter-chip-selected-hover-leading-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-leading-icon-color: var(
          --md-filter-chip-selected-leading-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-leading-icon-color: var(
          --md-filter-chip-selected-pressed-leading-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_focus-leading-icon-color: var(
          --md-filter-chip-focus-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-leading-icon-color: var(
          --md-filter-chip-hover-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_leading-icon-color: var(--md-filter-chip-leading-icon-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-leading-icon-color: var(
          --md-filter-chip-pressed-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_disabled-trailing-icon-color: var(
          --md-filter-chip-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-trailing-icon-opacity: var(--md-filter-chip-disabled-trailing-icon-opacity, 0.38);
        --_selected-focus-trailing-icon-color: var(
          --md-filter-chip-selected-focus-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-trailing-icon-color: var(
          --md-filter-chip-selected-hover-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-trailing-icon-color: var(
          --md-filter-chip-selected-pressed-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-trailing-icon-color: var(
          --md-filter-chip-selected-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_focus-trailing-icon-color: var(
          --md-filter-chip-focus-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-trailing-icon-color: var(
          --md-filter-chip-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-trailing-icon-color: var(
          --md-filter-chip-pressed-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_trailing-icon-color: var(
          --md-filter-chip-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_container-shape-start-start: var(
          --md-filter-chip-container-shape-start-start,
          var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-start-end: var(
          --md-filter-chip-container-shape-start-end,
          var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-end: var(
          --md-filter-chip-container-shape-end-end,
          var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-start: var(
          --md-filter-chip-container-shape-end-start,
          var(--md-filter-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_leading-space: var(--md-filter-chip-leading-space, 16px);
        --_trailing-space: var(--md-filter-chip-trailing-space, 16px);
        --_icon-label-space: var(--md-filter-chip-icon-label-space, 8px);
        --_with-leading-icon-leading-space: var(--md-filter-chip-with-leading-icon-leading-space, 8px);
        --_with-trailing-icon-trailing-space: var(--md-filter-chip-with-trailing-icon-trailing-space, 8px);
      }
      .selected.elevated::before {
        background: var(--_elevated-selected-container-color);
      }
      .checkmark {
        height: var(--_icon-size);
        width: var(--_icon-size);
      }
      .disabled .checkmark {
        opacity: var(--_disabled-leading-icon-opacity);
      }
      @media (forced-colors: active) {
        .disabled .checkmark {
          opacity: 1;
        }
      }
    `,m`
      .trailing.action {
        align-items: center;
        justify-content: center;
        padding-inline-start: var(--_icon-label-space);
        padding-inline-end: var(--_with-trailing-icon-trailing-space);
      }
      .trailing.action :is(md-ripple, md-focus-ring) {
        border-radius: 50%;
        height: calc(1.3333333333 * var(--_icon-size));
        width: calc(1.3333333333 * var(--_icon-size));
      }
      .trailing.action md-focus-ring {
        inset: unset;
      }
      .has-trailing .primary.action {
        padding-inline-end: 0;
      }
      .trailing.icon {
        color: var(--_trailing-icon-color);
        height: var(--_icon-size);
        width: var(--_icon-size);
      }
      :where(:hover) .trailing.icon {
        color: var(--_hover-trailing-icon-color);
      }
      :where(:focus) .trailing.icon {
        color: var(--_focus-trailing-icon-color);
      }
      :where(:active) .trailing.icon {
        color: var(--_pressed-trailing-icon-color);
      }
      :where(.disabled) .trailing.icon {
        color: var(--_disabled-trailing-icon-color);
        opacity: var(--_disabled-trailing-icon-opacity);
      }
      :where(.selected) .trailing.icon {
        color: var(--_selected-trailing-icon-color);
      }
      :where(.selected:hover) .trailing.icon {
        color: var(--_selected-hover-trailing-icon-color);
      }
      :where(.selected:focus) .trailing.icon {
        color: var(--_selected-focus-trailing-icon-color);
      }
      :where(.selected:active) .trailing.icon {
        color: var(--_selected-pressed-trailing-icon-color);
      }
      @media (forced-colors: active) {
        .trailing.icon {
          color: ButtonText;
        }
        :where(.disabled) .trailing.icon {
          color: GrayText;
          opacity: 1;
        }
      }
    `,m`
      .selected {
        --md-ripple-hover-color: var(--_selected-hover-state-layer-color);
        --md-ripple-hover-opacity: var(--_selected-hover-state-layer-opacity);
        --md-ripple-pressed-color: var(--_selected-pressed-state-layer-color);
        --md-ripple-pressed-opacity: var(--_selected-pressed-state-layer-opacity);
      }
      :where(.selected)::before {
        background: var(--_selected-container-color);
      }
      :where(.selected) .outline {
        border-width: var(--_selected-outline-width);
      }
      :where(.selected.disabled)::before {
        background: var(--_disabled-selected-container-color);
        opacity: var(--_disabled-selected-container-opacity);
      }
      :where(.selected) .label {
        color: var(--_selected-label-text-color);
      }
      :where(.selected:hover) .label {
        color: var(--_selected-hover-label-text-color);
      }
      :where(.selected:focus) .label {
        color: var(--_selected-focus-label-text-color);
      }
      :where(.selected:active) .label {
        color: var(--_selected-pressed-label-text-color);
      }
      :where(.selected) .leading.icon {
        color: var(--_selected-leading-icon-color);
      }
      :where(.selected:hover) .leading.icon {
        color: var(--_selected-hover-leading-icon-color);
      }
      :where(.selected:focus) .leading.icon {
        color: var(--_selected-focus-leading-icon-color);
      }
      :where(.selected:active) .leading.icon {
        color: var(--_selected-pressed-leading-icon-color);
      }
      @media (forced-colors: active) {
        :where(.selected:not(.elevated))::before {
          border: 1px solid CanvasText;
        }
        :where(.selected) .outline {
          border-width: 1px;
        }
      }
    `,m`
      :host([type='input']) {
        --_container-color: var(--md-input-chip-container-color, var(--md-chip-container-color, none));
        --_disabled-container-color: var(
          --md-input-chip-disabled-container-color,
          var(--md-chip-disabled-container-color, none)
        );
        --_disabled-container-opacity: var(
          --md-input-chip-disabled-container-opacity,
          var(--md-chip-disabled-container-opacity, 1)
        );
        --_container-height: var(--md-input-chip-container-height, 32px);
        --_disabled-label-text-color: var(
          --md-input-chip-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-input-chip-disabled-label-text-opacity, 0.38);
        --_disabled-selected-container-color: var(
          --md-input-chip-disabled-selected-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-selected-container-opacity: var(--md-input-chip-disabled-selected-container-opacity, 0.12);
        --_label-text-font: var(
          --md-input-chip-label-text-font,
          var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-input-chip-label-text-line-height,
          var(--md-sys-typescale-label-large-line-height, 1.25rem)
        );
        --_label-text-size: var(--md-input-chip-label-text-size, var(--md-sys-typescale-label-large-size, 0.875rem));
        --_label-text-weight: var(
          --md-input-chip-label-text-weight,
          var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500))
        );
        --_selected-container-color: var(
          --md-input-chip-selected-container-color,
          var(--md-sys-color-secondary-container, #e8def8)
        );
        --_selected-focus-label-text-color: var(
          --md-input-chip-selected-focus-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-label-text-color: var(
          --md-input-chip-selected-hover-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-state-layer-color: var(
          --md-input-chip-selected-hover-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-state-layer-opacity: var(--md-input-chip-selected-hover-state-layer-opacity, 0.08);
        --_selected-label-text-color: var(
          --md-input-chip-selected-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-outline-width: var(--md-input-chip-selected-outline-width, 0px);
        --_selected-pressed-label-text-color: var(
          --md-input-chip-selected-pressed-label-text-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-state-layer-color: var(
          --md-input-chip-selected-pressed-state-layer-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-state-layer-opacity: var(--md-input-chip-selected-pressed-state-layer-opacity, 0.12);
        --_disabled-outline-color: var(--md-input-chip-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-outline-opacity: var(--md-input-chip-disabled-outline-opacity, 0.12);
        --_focus-label-text-color: var(
          --md-input-chip-focus-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_focus-outline-color: var(
          --md-input-chip-focus-outline-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-label-text-color: var(
          --md-input-chip-hover-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-color: var(
          --md-input-chip-hover-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-opacity: var(--md-input-chip-hover-state-layer-opacity, 0.08);
        --_label-text-color: var(--md-input-chip-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_outline-color: var(--md-input-chip-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-input-chip-outline-width, 1px);
        --_pressed-label-text-color: var(
          --md-input-chip-pressed-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-color: var(
          --md-input-chip-pressed-state-layer-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-state-layer-opacity: var(--md-input-chip-pressed-state-layer-opacity, 0.12);

        --_disabled-leading-icon-color: var(
          --md-input-chip-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-input-chip-disabled-leading-icon-opacity, 0.38);
        --_icon-size: var(--md-input-chip-icon-size, 18px);
        --_selected-focus-leading-icon-color: var(
          --md-input-chip-selected-focus-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_selected-hover-leading-icon-color: var(
          --md-input-chip-selected-hover-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_selected-leading-icon-color: var(
          --md-input-chip-selected-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_selected-pressed-leading-icon-color: var(
          --md-input-chip-selected-pressed-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_focus-leading-icon-color: var(
          --md-input-chip-focus-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_hover-leading-icon-color: var(
          --md-input-chip-hover-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_leading-icon-color: var(--md-input-chip-leading-icon-color, var(--md-sys-color-primary, #6750a4));
        --_pressed-leading-icon-color: var(
          --md-input-chip-pressed-leading-icon-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_disabled-trailing-icon-color: var(
          --md-input-chip-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-trailing-icon-opacity: var(--md-input-chip-disabled-trailing-icon-opacity, 0.38);
        --_selected-focus-trailing-icon-color: var(
          --md-input-chip-selected-focus-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-hover-trailing-icon-color: var(
          --md-input-chip-selected-hover-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-pressed-trailing-icon-color: var(
          --md-input-chip-selected-pressed-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_selected-trailing-icon-color: var(
          --md-input-chip-selected-trailing-icon-color,
          var(--md-sys-color-on-secondary-container, #1d192b)
        );
        --_focus-trailing-icon-color: var(
          --md-input-chip-focus-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-trailing-icon-color: var(
          --md-input-chip-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_pressed-trailing-icon-color: var(
          --md-input-chip-pressed-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_trailing-icon-color: var(
          --md-input-chip-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_container-shape-start-start: var(
          --md-input-chip-container-shape-start-start,
          var(--md-input-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-start-end: var(
          --md-input-chip-container-shape-start-end,
          var(--md-input-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-end: var(
          --md-input-chip-container-shape-end-end,
          var(--md-input-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_container-shape-end-start: var(
          --md-input-chip-container-shape-end-start,
          var(--md-input-chip-container-shape, var(--md-sys-shape-corner-small, 8px))
        );
        --_leading-space: var(--md-input-chip-leading-space, 16px);
        --_trailing-space: var(--md-input-chip-trailing-space, 16px);
        --_icon-label-space: var(--md-input-chip-icon-label-space, 8px);
        --_with-leading-icon-leading-space: var(--md-input-chip-with-leading-icon-leading-space, 8px);
        --_with-trailing-icon-trailing-space: var(--md-input-chip-with-trailing-icon-trailing-space, 8px);
      }
    `]};T(rt);rt.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};var Pt="aria-label-remove";function Qo({ariaLabel:o,disabled:e,focusListener:t,tabbable:r=!1}){return l`
    <button
      class="trailing action"
      aria-label=${o}
      tabindex=${r?c:-1}
      @click=${ea}
      @focus=${t}>
      <md-focus-ring part="trailing-focus-ring"></md-focus-ring>
      <md-ripple ?disabled=${e}></md-ripple>
      <span class="trailing icon" aria-hidden="true">
        <slot name="remove-trailing-icon">
          <svg viewBox="0 96 960 960">
            <path
              d="m249 849-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z" />
          </svg>
        </slot>
      </span>
      <span class="touch"></span>
    </button>
  `}function ea(o){this.disabled||(o.stopPropagation(),!this.dispatchEvent(new Event("remove",{cancelable:!0})))||this.remove()}customElements.define("md-chip",rt);w();tt();R();ie();gt();ie();var{I:fd}=ci;var Bi=o=>o.strings===void 0;var ta={},Fi=(o,e=ta)=>o._$AH=e;var Nr=Re(class extends le{constructor(o){if(super(o),o.type!==j.PROPERTY&&o.type!==j.ATTRIBUTE&&o.type!==j.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Bi(o))throw Error("`live` bindings can only contain a single expression")}render(o){return o}update(o,[e]){if(e===M||e===c)return e;let t=o.element,r=o.name;if(o.type===j.PROPERTY){if(e===t[r])return M}else if(o.type===j.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(r))return M}else if(o.type===j.ATTRIBUTE&&t.getAttribute(r)===e+"")return M;return Fi(o),e}});H();we();Y();var qr=class extends ue{computeValidity({state:e,renderedControl:t}){let r=t;it(e)&&!r?(r=this.inputControl||document.createElement("input"),this.inputControl=r):r||(r=this.textAreaControl||document.createElement("textarea"),this.textAreaControl=r);let i=it(e)?r:null;if(i&&(i.type=e.type),r.value!==e.value&&(r.value=e.value),r.required=e.required,i){let a=e;a.pattern?i.pattern=a.pattern:i.removeAttribute("pattern"),a.min?i.min=a.min:i.removeAttribute("min"),a.max?i.max=a.max:i.removeAttribute("max"),a.step?i.step=a.step:i.removeAttribute("step")}return(e.minLength??-1)>-1?r.setAttribute("minlength",String(e.minLength)):r.removeAttribute("minlength"),(e.maxLength??-1)>-1?r.setAttribute("maxlength",String(e.maxLength)):r.removeAttribute("maxlength"),{validity:r.validity,validationMessage:r.validationMessage}}equals({state:e},{state:t}){let r=e.type===t.type&&e.value===t.value&&e.required===t.required&&e.minLength===t.minLength&&e.maxLength===t.maxLength;return!it(e)||!it(t)?r:r&&e.pattern===t.pattern&&e.min===t.min&&e.max===t.max&&e.step===t.step}copy({state:e}){return{state:it(e)?this.copyInput(e):this.copyTextArea(e),renderedControl:null}}copyInput(e){let{type:t,pattern:r,min:i,max:a,step:s}=e;return{...this.copySharedState(e),type:t,pattern:r,min:i,max:a,step:s}}copyTextArea(e){return{...this.copySharedState(e),type:e.type}}copySharedState({value:e,required:t,minLength:r,maxLength:i}){return{value:e,required:t,minLength:r,maxLength:i}}};function it(o){return o.type!=="textarea"}var Nt=null;function Ki(){return Nt||(Nt=Promise.all([Promise.resolve().then(()=>(Ke(),ki)),Promise.resolve().then(()=>(Wi(),Hi))]).catch(o=>{throw Nt=null,o})),Nt}var oa=Rt(Pe(pe(W(b)))),ot=class extends oa{static properties={error:{type:Boolean,reflect:!0},errorText:{type:String,attribute:"error-text"},label:{type:String},required:{type:Boolean},value:{type:String},prefixText:{type:String,attribute:"prefix-text"},suffixText:{type:String,attribute:"suffix-text"},hasLeadingIcon:{type:Boolean,attribute:"has-leading-icon"},hasTrailingIcon:{type:Boolean,attribute:"has-trailing-icon"},supportingText:{type:String,attribute:"supporting-text"},textDirection:{type:String,attribute:"text-direction"},rows:{type:Number},cols:{type:Number},inputMode:{type:String},max:{type:String},maxLength:{type:Number},min:{type:String},minLength:{type:Number},noSpinner:{type:Boolean,attribute:"no-spinner"},pattern:{type:String},placeholder:{type:String,reflect:!0},readOnly:{type:Boolean,reflect:!0},multiple:{type:Boolean,reflect:!0},step:{type:String},type:{type:String,reflect:!0},autocomplete:{type:String,reflect:!0},focused:{type:Boolean,reflect:!0},nativeError:{type:Boolean,attribute:"native-error"},nativeErrorText:{type:String,attribute:"native-error-text"},dirty:{type:Boolean},color:{type:String,reflect:!0}};constructor(){super(...arguments),this.error=!1,this.errorText="",this.label="",this.required=!1,this.value="",this.prefixText="",this.suffixText="",this.hasLeadingIcon=!1,this.hasTrailingIcon=!1,this.supportingText="",this.textDirection="",this.rows=2,this.cols=20,this.inputMode="",this.max="",this.maxLength=-1,this.min="",this.minLength=-1,this.noSpinner=!1,this.pattern="",this.placeholder="",this.readOnly=!1,this.multiple=!1,this.step="",this.type="text",this.autocomplete="",this.dirty=!1,this.focused=!1,this.nativeError=!1,this.nativeErrorText="",this.color="outlined"}get selectionDirection(){return this.getInputOrTextarea().selectionDirection}set selectionDirection(e){this.getInputOrTextarea().selectionDirection=e}get selectionEnd(){return this.getInputOrTextarea().selectionEnd}set selectionEnd(e){this.getInputOrTextarea().selectionEnd=e}get selectionStart(){return this.getInputOrTextarea().selectionStart}set selectionStart(e){this.getInputOrTextarea().selectionStart=e}get valueAsNumber(){let e=this.getInput();return e?e.valueAsNumber:NaN}set valueAsNumber(e){let t=this.getInput();t&&(t.valueAsNumber=e,this.value=t.value)}get valueAsDate(){let e=this.getInput();return e?e.valueAsDate:null}set valueAsDate(e){let t=this.getInput();t&&(t.valueAsDate=e,this.value=t.value)}get hasError(){return this.error||this.nativeError}select(){this.getInputOrTextarea().select()}setRangeText(...e){this.getInputOrTextarea().setRangeText(...e),this.value=this.getInputOrTextarea().value}setSelectionRange(e,t,r){this.getInputOrTextarea().setSelectionRange(e,t,r)}stepDown(e){let t=this.getInput();t&&(t.stepDown(e),this.value=t.value)}stepUp(e){let t=this.getInput();t&&(t.stepUp(e),this.value=t.value)}showPicker(){let e=this.getInput();e&&(typeof e.showPicker=="function"?e.showPicker():e.click())}reset(){this.dirty=!1,this.value=this.getAttribute("value")??(this.type==="color"?"#000000":""),this.nativeError=!1,this.nativeErrorText=""}connectedCallback(){super.connectedCallback(),this.hasAttribute("color")||this.setAttribute("color",this.color||"outlined"),this.type==="color"&&!this.value&&(this.value=this.getAttribute("value")||"#000000")}attributeChangedCallback(e,t,r){e==="value"&&this.dirty||super.attributeChangedCallback(e,t,r)}render(){return l`${this.renderField()} ${this.renderDialog()}`}updated(e){let t=this.getInputOrTextarea()?.value;t!==void 0&&this.value!==t&&(this.value=t),e.has("type")&&((this.type==="date"||this.type==="datetime-local"||this.type==="time")&&Ki().catch(()=>{}),this.handleIconChange())}handleClick(e){if(!(this.disabled||this.readOnly)&&this.type==="color"){let t=this.getInput();if(!t)return;if(e.target!==t&&!e.target.closest?.('md-icon-button, button, a, [slot="leading-icon"], [slot="trailing-icon"]'))try{this.showPicker()}catch{}}}renderField(){let e=this.hasTrailingIcon||this.hasError;return fe`<md-field
      color=${this.color}
      class="field"
      @click=${this.handleClick}
      count=${this.value.length}
      ?disabled=${this.disabled}
      ?error=${this.hasError}
      error-text=${this.getErrorText()}
      ?focused=${this.focused}
      ?has-end=${e}
      ?has-start=${this.hasLeadingIcon}
      label=${this.label}
      max=${this.maxLength}
      ?populated=${!!this.value||this.type==="color"}
      ?required=${this.required}
      ?resizable=${this.type==="textarea"}
      supporting-text=${this.supportingText}
    >
      ${this.renderLeadingIcon()}
      ${this.renderInputOrTextarea()}
      ${this.renderTrailingIcon()}
      <div id="description" slot="aria-describedby"></div>
    </md-field>`}renderLeadingIcon(){return l`
      <span class="icon leading" slot="start">
        <slot name="leading-icon" @slotchange=${this.handleIconChange}></slot>
      </span>
    `}renderTrailingIcon(){return l`
      <span class="icon trailing" slot="end">
        <slot name="trailing-icon" @slotchange=${this.handleIconChange}> ${this.renderDefaultIcon()} </slot>
      </span>
    `}renderDefaultIcon(){return this.type==="date"?this.renderDefaultDateIcon():this.type==="datetime-local"?this.renderDefaultDateTimeIcon():this.type==="time"?this.renderDefaultTimeIcon():this.hasError?this.renderErrorIcon():c}renderErrorIcon(){return l`<slot name="error-icon"><md-icon class="error-icon" aria-hidden="true">error</md-icon></slot>`}renderDefaultDateIcon(){return l`<md-icon-button type="button" @click=${this.handleDatePickerRequest}
      ><md-icon>calendar_today</md-icon></md-icon-button
    >`}renderDefaultDateTimeIcon(){return l`<md-icon-button type="button" @click=${this.handleDateTimePickerRequest}
      ><md-icon>calendar_today</md-icon></md-icon-button
    >`}renderDefaultTimeIcon(){return l`<md-icon-button type="button" @click=${this.handleTimePickerRequest}
      ><md-icon>schedule</md-icon></md-icon-button
    >`}renderDialog(){return this.type==="date"||this.type==="datetime-local"||this.type==="time"?l`
        <md-datetime-picker-dialog
          id="datetime-picker-dialog"
          .type=${this.type}
          .min=${this.min}
          .max=${this.max}
          .value=${this.value}
          @confirm=${this.handlePickerConfirm}></md-datetime-picker-dialog>
      `:c}handleDatePickerRequest(e){this.openPickerDialog()}handleDateTimePickerRequest(e){this.openPickerDialog()}handleTimePickerRequest(e){this.openPickerDialog()}handlePickerConfirm(e){this.value=e.target.value,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))}async openPickerDialog(){try{await Ki()}catch{return}if(!this.isConnected)return;let e=this.renderRoot.getElementById("datetime-picker-dialog");e&&(e.value=this.value,e.show())}renderInputOrTextarea(){let e={direction:this.textDirection},t=this.ariaLabel||this.label||c,r=this.autocomplete,i=(this.maxLength??-1)>-1,a=(this.minLength??-1)>-1;if(this.type==="textarea")return l`
        <textarea
          class="input"
          style=${F(e)}
          aria-describedby="description"
          aria-invalid=${this.hasError}
          aria-label=${t}
          ?disabled=${this.disabled}
          maxlength=${i?this.maxLength:c}
          minlength=${a?this.minLength:c}
          placeholder=${this.placeholder||c}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          rows=${this.rows}
          cols=${this.cols}
          .value=${Nr(this.value)}
          @change=${this.redispatchEvent}
          @focus=${this.handleFocusChange}
          @blur=${this.handleFocusChange}
          @input=${this.handleInput}
          @select=${this.redispatchEvent}
          autocomplete=${r||c}></textarea>
      `;let s=this.renderPrefix(),n=this.renderSuffix(),d=this.inputMode;return l`
      <div class="input-wrapper">
        ${s}
        <input
          class="input"
          style=${F(e)}
          aria-describedby="description"
          aria-invalid=${this.hasError}
          aria-label=${t}
          ?disabled=${this.disabled}
          inputmode=${d||c}
          max=${this.max||c}
          maxlength=${i?this.maxLength:c}
          min=${this.min||c}
          minlength=${a?this.minLength:c}
          pattern=${this.pattern||c}
          placeholder=${this.placeholder||c}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          ?multiple=${this.multiple}
          step=${this.step||c}
          type=${this.type}
          .value=${Nr(this.value)}
          @change=${this.redispatchEvent}
          @focus=${this.handleFocusChange}
          @blur=${this.handleFocusChange}
          @input=${this.handleInput}
          @select=${this.redispatchEvent}
          autocomplete=${r||c} />
        ${n}
      </div>
    `}renderPrefix(){return this.renderAffix(this.prefixText,!1)}renderSuffix(){return this.renderAffix(this.suffixText,!0)}renderAffix(e,t){return e?l`<span class="${x({suffix:t,prefix:!t})}">${e}</span>`:c}getErrorText(){return this.error?this.errorText:this.nativeErrorText}handleFocusChange(){this.focused=this.inputOrTextarea?.matches(":focus")??!1}handleInput(e){this.dirty=!0,this.value=e.target.value}redispatchEvent(e){V(this,e)}getInputOrTextarea(){return this.inputOrTextarea||(this.connectedCallback(),this.scheduleUpdate()),this.isUpdatePending&&this.scheduleUpdate(),this.inputOrTextarea}getInput(){return this.type==="textarea"?null:this.getInputOrTextarea()}handleIconChange(){this.hasLeadingIcon=this.leadingIcons.length>0,this.hasTrailingIcon=this.trailingIcons.length>0||this.type==="date"||this.type==="datetime-local"||this.type==="time"}[X](){return this.value||(this.type==="color"?"#000000":"")}formResetCallback(){this.reset()}formStateRestoreCallback(e){this.value=e}focus(){this.getInputOrTextarea().focus()}[ce](){return new qr(()=>({state:this,renderedControl:this.inputOrTextarea}))}[he](){return this.inputOrTextarea}[Be](e){e?.preventDefault();let t=this.getErrorText();this.nativeError=!!e,this.nativeErrorText=this.validationMessage,t===this.getErrorText()&&this.field?.reannounceError()}get inputOrTextarea(){return this.renderRoot?.querySelector(".input")}get field(){return this.renderRoot?.querySelector(".field")}get leadingIcons(){let e=this.renderRoot?.querySelector("slot[name='leading-icon']");return e?e.assignedElements():[]}get trailingIcons(){let e=this.renderRoot?.querySelector("slot[name='trailing-icon']");return e?e.assignedElements():[]}static styles=[m`
      :host {
        display: inline-flex;
        outline: none;
        resize: both;
        text-align: start;
        -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
      }

      .field {
        width: 100%;
      }

      .field {
        cursor: text;
      }

      :host([disabled]) .field {
        cursor: default;
      }

      :host([type='textarea']) .field {
        resize: inherit;
      }

      :host([type='color']:not([disabled]):not([readonly])) .field {
        cursor: pointer;
      }

      :host([type='color'][disabled]) .field,
      :host([type='color'][readonly]) .field {
        cursor: default;
      }

      .icon {
        color: currentColor;
        display: flex;
        align-items: center;
        justify-content: center;
        fill: currentColor;
      }

      .icon slot {
        display: flex;
        height: 100%;
        width: 100%;
        align-items: center;
        justify-content: center;
      }

      .icon md-icon-button,
      .icon ::slotted(md-icon-button) {
        flex-shrink: 0;
      }

      .icon md-icon,
      .icon ::slotted(*) {
        display: flex;
      }

      [has-start] .icon.leading,
      [hasstart] .icon.leading,
      :host([has-leading-icon]) .icon.leading {
        font-size: var(--_leading-icon-size);
        height: var(--_leading-icon-size);
        width: var(--_leading-icon-size);
      }

      [has-end] .icon.trailing,
      [hasend] .icon.trailing,
      :host([has-trailing-icon]) .icon.trailing {
        font-size: var(--_trailing-icon-size);
        height: var(--_trailing-icon-size);
        width: var(--_trailing-icon-size);
      }

      .error-icon {
        pointer-events: none;
      }

      .input-wrapper {
        display: flex;
      }

      .input-wrapper > * {
        all: inherit;
        padding: 0;
      }

      .input {
        caret-color: var(--_caret-color);
        overflow-x: hidden;
        text-align: inherit;
      }

      .input::placeholder {
        color: currentColor;
        opacity: 1;
      }

      .input::-webkit-calendar-picker-indicator {
        display: none;
      }

      .input::-webkit-search-decoration,
      .input::-webkit-search-cancel-button {
        display: none;
      }

      @media (forced-colors: active) {
        .input {
          background: none;
        }
      }

      :host([no-spinner]) .input::-webkit-inner-spin-button,
      :host([no-spinner]) .input::-webkit-outer-spin-button {
        display: none;
      }

      :host([no-spinner]) .input[type='number'] {
        -moz-appearance: textfield;
      }

      .input[type='color'] {
        appearance: auto;
        -webkit-appearance: auto;
        box-sizing: border-box;
        cursor: pointer;
        height: 28px;
        min-height: 28px;
        width: 100%;
        border: none;
        outline: none;
        background: none;
        padding: 0;
        margin: 0;
        vertical-align: middle;
      }

      .input[type='color']::-webkit-color-swatch-wrapper {
        padding: 0;
      }

      .input[type='color']::-webkit-color-swatch {
        border: 1px solid var(--_outline-color, var(--md-sys-color-outline-variant, rgba(120, 120, 120, 0.35)));
        border-radius: var(--md-sys-shape-corner-extra-small, 4px);
        box-sizing: border-box;
      }

      .input[type='color']::-moz-color-swatch {
        border: 1px solid var(--_outline-color, var(--md-sys-color-outline-variant, rgba(120, 120, 120, 0.35)));
        border-radius: var(--md-sys-shape-corner-extra-small, 4px);
        box-sizing: border-box;
      }

      .input[type='color']::-moz-focus-inner {
        border: 0;
        padding: 0;
      }

      :host([disabled]) .input[type='color'],
      :host([readonly]) .input[type='color'] {
        cursor: default;
        pointer-events: none;
      }

      :host([disabled]) .input[type='color'] {
        opacity: var(--_disabled-input-text-opacity, 0.38);
      }

      :focus-within .input {
        caret-color: var(--_focus-caret-color);
      }

      :host([error]:not([disabled])):focus-within .input,
      :host([native-error]:not([disabled])):focus-within .input {
        caret-color: var(--_error-focus-caret-color);
      }

      :host(:not([disabled])) .prefix {
        color: var(--_input-text-prefix-color);
      }

      :host(:not([disabled])) .suffix {
        color: var(--_input-text-suffix-color);
      }

      :host(:not([disabled])) .input::placeholder {
        color: var(--_input-text-placeholder-color);
      }

      .prefix,
      .suffix {
        text-wrap: nowrap;
        width: min-content;
      }

      .prefix {
        padding-inline-end: var(--_input-text-prefix-trailing-space);
      }

      .suffix {
        padding-inline-start: var(--_input-text-suffix-leading-space);
      }
    `,m`
      :host([color='outlined']),
      :host(:not([color='filled'])) {
        --_caret-color: var(--md-text-field-caret-color, var(--md-sys-color-primary, #6750a4));
        --_disabled-input-text-color: var(
          --md-text-field-disabled-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-input-text-opacity: var(--md-text-field-disabled-input-text-opacity, 0.38);
        --_disabled-label-text-color: var(
          --md-text-field-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-text-field-disabled-label-text-opacity, 0.38);
        --_disabled-leading-icon-color: var(
          --md-text-field-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-text-field-disabled-leading-icon-opacity, 0.38);
        --_disabled-outline-color: var(--md-text-field-disabled-outline-color, var(--md-sys-color-on-surface, #1d1b20));
        --_disabled-outline-opacity: var(--md-text-field-disabled-outline-opacity, 0.12);
        --_disabled-outline-width: var(--md-text-field-disabled-outline-width, 1px);
        --_disabled-supporting-text-color: var(
          --md-text-field-disabled-supporting-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-supporting-text-opacity: var(--md-text-field-disabled-supporting-text-opacity, 0.38);
        --_disabled-trailing-icon-color: var(
          --md-text-field-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-trailing-icon-opacity: var(--md-text-field-disabled-trailing-icon-opacity, 0.38);
        --_error-focus-caret-color: var(--md-text-field-error-focus-caret-color, var(--md-sys-color-error, #b3261e));
        --_error-focus-input-text-color: var(
          --md-text-field-error-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_error-focus-label-text-color: var(
          --md-text-field-error-focus-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-leading-icon-color: var(
          --md-text-field-error-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-focus-outline-color: var(
          --md-text-field-error-focus-outline-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-supporting-text-color: var(
          --md-text-field-error-focus-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-trailing-icon-color: var(
          --md-text-field-error-focus-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-hover-input-text-color: var(
          --md-text-field-error-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_error-hover-label-text-color: var(
          --md-text-field-error-hover-label-text-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-hover-leading-icon-color: var(
          --md-text-field-error-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-hover-outline-color: var(
          --md-text-field-error-hover-outline-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-hover-supporting-text-color: var(
          --md-text-field-error-hover-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-hover-trailing-icon-color: var(
          --md-text-field-error-hover-trailing-icon-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-input-text-color: var(--md-text-field-error-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_error-label-text-color: var(--md-text-field-error-label-text-color, var(--md-sys-color-error, #b3261e));
        --_error-leading-icon-color: var(
          --md-text-field-error-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-outline-color: var(--md-text-field-error-outline-color, var(--md-sys-color-error, #b3261e));
        --_error-supporting-text-color: var(
          --md-text-field-error-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-trailing-icon-color: var(
          --md-text-field-error-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_focus-input-text-color: var(--md-text-field-focus-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_focus-label-text-color: var(--md-text-field-focus-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_focus-leading-icon-color: var(
          --md-text-field-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_focus-outline-color: var(--md-text-field-focus-outline-color, var(--md-sys-color-primary, #6750a4));
        --_focus-outline-width: var(--md-text-field-focus-outline-width, 3px);
        --_focus-supporting-text-color: var(
          --md-text-field-focus-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_focus-trailing-icon-color: var(
          --md-text-field-focus-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-input-text-color: var(--md-text-field-hover-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-label-text-color: var(--md-text-field-hover-label-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-leading-icon-color: var(
          --md-text-field-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-outline-color: var(--md-text-field-hover-outline-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-outline-width: var(--md-text-field-hover-outline-width, 1px);
        --_hover-supporting-text-color: var(
          --md-text-field-hover-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-trailing-icon-color: var(
          --md-text-field-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-color: var(--md-text-field-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_input-text-font: var(
          --md-text-field-input-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_input-text-line-height: var(
          --md-text-field-input-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_input-text-placeholder-color: var(
          --md-text-field-input-text-placeholder-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-prefix-color: var(
          --md-text-field-input-text-prefix-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-size: var(--md-text-field-input-text-size, var(--md-sys-typescale-body-large-size, 1rem));
        --_input-text-suffix-color: var(
          --md-text-field-input-text-suffix-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-weight: var(
          --md-text-field-input-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_label-text-color: var(--md-text-field-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_label-text-font: var(
          --md-text-field-label-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-text-field-label-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_label-text-populated-line-height: var(
          --md-text-field-label-text-populated-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_label-text-populated-size: var(
          --md-text-field-label-text-populated-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_label-text-size: var(--md-text-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));
        --_label-text-weight: var(
          --md-text-field-label-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_leading-icon-color: var(--md-text-field-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_leading-icon-size: var(--md-text-field-leading-icon-size, 24px);
        --_outline-color: var(--md-text-field-outline-color, var(--md-sys-color-outline, #79747e));
        --_outline-width: var(--md-text-field-outline-width, 1px);
        --_supporting-text-color: var(
          --md-text-field-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_supporting-text-font: var(
          --md-text-field-supporting-text-font,
          var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_supporting-text-line-height: var(
          --md-text-field-supporting-text-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_supporting-text-size: var(
          --md-text-field-supporting-text-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_supporting-text-weight: var(
          --md-text-field-supporting-text-weight,
          var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_trailing-icon-color: var(
          --md-text-field-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_trailing-icon-size: var(--md-text-field-trailing-icon-size, 24px);
        --_container-shape-start-start: var(
          --md-text-field-container-shape-start-start,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_container-shape-start-end: var(
          --md-text-field-container-shape-start-end,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_container-shape-end-end: var(
          --md-text-field-container-shape-end-end,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_container-shape-end-start: var(
          --md-text-field-container-shape-end-start,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_leading-space: var(--md-text-field-leading-space, 16px);
        --_trailing-space: var(--md-text-field-trailing-space, 16px);
        --_top-space: var(--md-text-field-top-space, 16px);
        --_bottom-space: var(--md-text-field-bottom-space, 16px);
        --_input-text-prefix-trailing-space: var(--md-text-field-input-text-prefix-trailing-space, 2px);
        --_input-text-suffix-leading-space: var(--md-text-field-input-text-suffix-leading-space, 2px);
        --_focus-caret-color: var(--md-text-field-focus-caret-color, var(--md-sys-color-primary, #6750a4));
        --md-outlined-field-bottom-space: var(--_bottom-space);
        --md-outlined-field-container-shape-end-end: var(--_container-shape-end-end);
        --md-outlined-field-container-shape-end-start: var(--_container-shape-end-start);
        --md-outlined-field-container-shape-start-end: var(--_container-shape-start-end);
        --md-outlined-field-container-shape-start-start: var(--_container-shape-start-start);
        --md-outlined-field-content-color: var(--_input-text-color);
        --md-outlined-field-content-font: var(--_input-text-font);
        --md-outlined-field-content-line-height: var(--_input-text-line-height);
        --md-outlined-field-content-size: var(--_input-text-size);
        --md-outlined-field-content-weight: var(--_input-text-weight);
        --md-outlined-field-disabled-content-color: var(--_disabled-input-text-color);
        --md-outlined-field-disabled-content-opacity: var(--_disabled-input-text-opacity);
        --md-outlined-field-disabled-label-text-color: var(--_disabled-label-text-color);
        --md-outlined-field-disabled-label-text-opacity: var(--_disabled-label-text-opacity);
        --md-outlined-field-disabled-leading-content-color: var(--_disabled-leading-icon-color);
        --md-outlined-field-disabled-leading-content-opacity: var(--_disabled-leading-icon-opacity);
        --md-outlined-field-disabled-outline-color: var(--_disabled-outline-color);
        --md-outlined-field-disabled-outline-opacity: var(--_disabled-outline-opacity);
        --md-outlined-field-disabled-outline-width: var(--_disabled-outline-width);
        --md-outlined-field-disabled-supporting-text-color: var(--_disabled-supporting-text-color);
        --md-outlined-field-disabled-supporting-text-opacity: var(--_disabled-supporting-text-opacity);
        --md-outlined-field-disabled-trailing-content-color: var(--_disabled-trailing-icon-color);
        --md-outlined-field-disabled-trailing-content-opacity: var(--_disabled-trailing-icon-opacity);
        --md-outlined-field-error-content-color: var(--_error-input-text-color);
        --md-outlined-field-error-focus-content-color: var(--_error-focus-input-text-color);
        --md-outlined-field-error-focus-label-text-color: var(--_error-focus-label-text-color);
        --md-outlined-field-error-focus-leading-content-color: var(--_error-focus-leading-icon-color);
        --md-outlined-field-error-focus-outline-color: var(--_error-focus-outline-color);
        --md-outlined-field-error-focus-supporting-text-color: var(--_error-focus-supporting-text-color);
        --md-outlined-field-error-focus-trailing-content-color: var(--_error-focus-trailing-icon-color);
        --md-outlined-field-error-hover-content-color: var(--_error-hover-input-text-color);
        --md-outlined-field-error-hover-label-text-color: var(--_error-hover-label-text-color);
        --md-outlined-field-error-hover-leading-content-color: var(--_error-hover-leading-icon-color);
        --md-outlined-field-error-hover-outline-color: var(--_error-hover-outline-color);
        --md-outlined-field-error-hover-supporting-text-color: var(--_error-hover-supporting-text-color);
        --md-outlined-field-error-hover-trailing-content-color: var(--_error-hover-trailing-icon-color);
        --md-outlined-field-error-label-text-color: var(--_error-label-text-color);
        --md-outlined-field-error-leading-content-color: var(--_error-leading-icon-color);
        --md-outlined-field-error-outline-color: var(--_error-outline-color);
        --md-outlined-field-error-supporting-text-color: var(--_error-supporting-text-color);
        --md-outlined-field-error-trailing-content-color: var(--_error-trailing-icon-color);
        --md-outlined-field-focus-content-color: var(--_focus-input-text-color);
        --md-outlined-field-focus-label-text-color: var(--_focus-label-text-color);
        --md-outlined-field-focus-leading-content-color: var(--_focus-leading-icon-color);
        --md-outlined-field-focus-outline-color: var(--_focus-outline-color);
        --md-outlined-field-focus-outline-width: var(--_focus-outline-width);
        --md-outlined-field-focus-supporting-text-color: var(--_focus-supporting-text-color);
        --md-outlined-field-focus-trailing-content-color: var(--_focus-trailing-icon-color);
        --md-outlined-field-hover-content-color: var(--_hover-input-text-color);
        --md-outlined-field-hover-label-text-color: var(--_hover-label-text-color);
        --md-outlined-field-hover-leading-content-color: var(--_hover-leading-icon-color);
        --md-outlined-field-hover-outline-color: var(--_hover-outline-color);
        --md-outlined-field-hover-outline-width: var(--_hover-outline-width);
        --md-outlined-field-hover-supporting-text-color: var(--_hover-supporting-text-color);
        --md-outlined-field-hover-trailing-content-color: var(--_hover-trailing-icon-color);
        --md-outlined-field-label-text-color: var(--_label-text-color);
        --md-outlined-field-label-text-font: var(--_label-text-font);
        --md-outlined-field-label-text-line-height: var(--_label-text-line-height);
        --md-outlined-field-label-text-populated-line-height: var(--_label-text-populated-line-height);
        --md-outlined-field-label-text-populated-size: var(--_label-text-populated-size);
        --md-outlined-field-label-text-size: var(--_label-text-size);
        --md-outlined-field-label-text-weight: var(--_label-text-weight);
        --md-outlined-field-leading-content-color: var(--_leading-icon-color);
        --md-outlined-field-leading-space: var(--_leading-space);
        --md-outlined-field-outline-color: var(--_outline-color);
        --md-outlined-field-outline-width: var(--_outline-width);
        --md-outlined-field-supporting-text-color: var(--_supporting-text-color);
        --md-outlined-field-supporting-text-font: var(--_supporting-text-font);
        --md-outlined-field-supporting-text-line-height: var(--_supporting-text-line-height);
        --md-outlined-field-supporting-text-size: var(--_supporting-text-size);
        --md-outlined-field-supporting-text-weight: var(--_supporting-text-weight);
        --md-outlined-field-top-space: var(--_top-space);
        --md-outlined-field-trailing-content-color: var(--_trailing-icon-color);
        --md-outlined-field-trailing-space: var(--_trailing-space);
      }
    `,m`
      :host([color='filled']) {
        --_active-indicator-color: var(
          --md-text-field-active-indicator-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_active-indicator-height: var(--md-text-field-active-indicator-height, 1px);
        --_caret-color: var(--md-text-field-caret-color, var(--md-sys-color-primary, #6750a4));
        --_container-color: var(
          --md-text-field-container-color,
          var(--md-sys-color-surface-container-highest, #e6e0e9)
        );
        --_disabled-active-indicator-color: var(
          --md-text-field-disabled-active-indicator-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-active-indicator-height: var(--md-text-field-disabled-active-indicator-height, 1px);
        --_disabled-active-indicator-opacity: var(--md-text-field-disabled-active-indicator-opacity, 0.38);
        --_disabled-container-color: var(
          --md-text-field-disabled-container-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-container-opacity: var(--md-text-field-disabled-container-opacity, 0.04);
        --_disabled-input-text-color: var(
          --md-text-field-disabled-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-input-text-opacity: var(--md-text-field-disabled-input-text-opacity, 0.38);
        --_disabled-label-text-color: var(
          --md-text-field-disabled-label-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-label-text-opacity: var(--md-text-field-disabled-label-text-opacity, 0.38);
        --_disabled-leading-icon-color: var(
          --md-text-field-disabled-leading-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-leading-icon-opacity: var(--md-text-field-disabled-leading-icon-opacity, 0.38);
        --_disabled-supporting-text-color: var(
          --md-text-field-disabled-supporting-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-supporting-text-opacity: var(--md-text-field-disabled-supporting-text-opacity, 0.38);
        --_disabled-trailing-icon-color: var(
          --md-text-field-disabled-trailing-icon-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_disabled-trailing-icon-opacity: var(--md-text-field-disabled-trailing-icon-opacity, 0.38);
        --_error-active-indicator-color: var(
          --md-text-field-error-active-indicator-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-active-indicator-color: var(
          --md-text-field-error-focus-active-indicator-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-caret-color: var(--md-text-field-error-focus-caret-color, var(--md-sys-color-error, #b3261e));
        --_error-focus-input-text-color: var(
          --md-text-field-error-focus-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_error-focus-label-text-color: var(
          --md-text-field-error-focus-label-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-leading-icon-color: var(
          --md-text-field-error-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-focus-supporting-text-color: var(
          --md-text-field-error-focus-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-focus-trailing-icon-color: var(
          --md-text-field-error-focus-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-hover-active-indicator-color: var(
          --md-text-field-error-hover-active-indicator-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-hover-input-text-color: var(
          --md-text-field-error-hover-input-text-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_error-hover-label-text-color: var(
          --md-text-field-error-hover-label-text-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-hover-leading-icon-color: var(
          --md-text-field-error-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-hover-state-layer-color: var(
          --md-text-field-error-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_error-hover-state-layer-opacity: var(--md-text-field-error-hover-state-layer-opacity, 0.08);
        --_error-hover-supporting-text-color: var(
          --md-text-field-error-hover-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-hover-trailing-icon-color: var(
          --md-text-field-error-hover-trailing-icon-color,
          var(--md-sys-color-on-error-container, #410e0b)
        );
        --_error-input-text-color: var(--md-text-field-error-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_error-label-text-color: var(--md-text-field-error-label-text-color, var(--md-sys-color-error, #b3261e));
        --_error-leading-icon-color: var(
          --md-text-field-error-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_error-supporting-text-color: var(
          --md-text-field-error-supporting-text-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_error-trailing-icon-color: var(
          --md-text-field-error-trailing-icon-color,
          var(--md-sys-color-error, #b3261e)
        );
        --_focus-active-indicator-color: var(
          --md-text-field-focus-active-indicator-color,
          var(--md-sys-color-primary, #6750a4)
        );
        --_focus-active-indicator-height: var(--md-text-field-focus-active-indicator-height, 3px);
        --_focus-input-text-color: var(--md-text-field-focus-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_focus-label-text-color: var(--md-text-field-focus-label-text-color, var(--md-sys-color-primary, #6750a4));
        --_focus-leading-icon-color: var(
          --md-text-field-focus-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_focus-supporting-text-color: var(
          --md-text-field-focus-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_focus-trailing-icon-color: var(
          --md-text-field-focus-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-active-indicator-color: var(
          --md-text-field-hover-active-indicator-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-active-indicator-height: var(--md-text-field-hover-active-indicator-height, 1px);
        --_hover-input-text-color: var(--md-text-field-hover-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_hover-label-text-color: var(
          --md-text-field-hover-label-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-leading-icon-color: var(
          --md-text-field-hover-leading-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-state-layer-color: var(
          --md-text-field-hover-state-layer-color,
          var(--md-sys-color-on-surface, #1d1b20)
        );
        --_hover-state-layer-opacity: var(--md-text-field-hover-state-layer-opacity, 0.08);
        --_hover-supporting-text-color: var(
          --md-text-field-hover-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_hover-trailing-icon-color: var(
          --md-text-field-hover-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-color: var(--md-text-field-input-text-color, var(--md-sys-color-on-surface, #1d1b20));
        --_input-text-font: var(
          --md-text-field-input-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_input-text-line-height: var(
          --md-text-field-input-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_input-text-placeholder-color: var(
          --md-text-field-input-text-placeholder-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-prefix-color: var(
          --md-text-field-input-text-prefix-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-size: var(--md-text-field-input-text-size, var(--md-sys-typescale-body-large-size, 1rem));
        --_input-text-suffix-color: var(
          --md-text-field-input-text-suffix-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_input-text-weight: var(
          --md-text-field-input-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_label-text-color: var(--md-text-field-label-text-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_label-text-font: var(
          --md-text-field-label-text-font,
          var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_label-text-line-height: var(
          --md-text-field-label-text-line-height,
          var(--md-sys-typescale-body-large-line-height, 1.5rem)
        );
        --_label-text-populated-line-height: var(
          --md-text-field-label-text-populated-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_label-text-populated-size: var(
          --md-text-field-label-text-populated-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_label-text-size: var(--md-text-field-label-text-size, var(--md-sys-typescale-body-large-size, 1rem));
        --_label-text-weight: var(
          --md-text-field-label-text-weight,
          var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_leading-icon-color: var(--md-text-field-leading-icon-color, var(--md-sys-color-on-surface-variant, #49454f));
        --_leading-icon-size: var(--md-text-field-leading-icon-size, 24px);
        --_supporting-text-color: var(
          --md-text-field-supporting-text-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_supporting-text-font: var(
          --md-text-field-supporting-text-font,
          var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))
        );
        --_supporting-text-line-height: var(
          --md-text-field-supporting-text-line-height,
          var(--md-sys-typescale-body-small-line-height, 1rem)
        );
        --_supporting-text-size: var(
          --md-text-field-supporting-text-size,
          var(--md-sys-typescale-body-small-size, 0.75rem)
        );
        --_supporting-text-weight: var(
          --md-text-field-supporting-text-weight,
          var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400))
        );
        --_trailing-icon-color: var(
          --md-text-field-trailing-icon-color,
          var(--md-sys-color-on-surface-variant, #49454f)
        );
        --_trailing-icon-size: var(--md-text-field-trailing-icon-size, 24px);
        --_container-shape-start-start: var(
          --md-text-field-container-shape-start-start,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_container-shape-start-end: var(
          --md-text-field-container-shape-start-end,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
        );
        --_container-shape-end-end: var(
          --md-text-field-container-shape-end-end,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_container-shape-end-start: var(
          --md-text-field-container-shape-end-start,
          var(--md-text-field-container-shape, var(--md-sys-shape-corner-none, 0px))
        );
        --_leading-space: var(--md-text-field-leading-space, 16px);
        --_trailing-space: var(--md-text-field-trailing-space, 16px);
        --_top-space: var(--md-text-field-top-space, 16px);
        --_bottom-space: var(--md-text-field-bottom-space, 16px);
        --_input-text-prefix-trailing-space: var(--md-text-field-input-text-prefix-trailing-space, 2px);
        --_input-text-suffix-leading-space: var(--md-text-field-input-text-suffix-leading-space, 2px);
        --_with-label-top-space: var(--md-text-field-with-label-top-space, 8px);
        --_with-label-bottom-space: var(--md-text-field-with-label-bottom-space, 8px);
        --_focus-caret-color: var(--md-text-field-focus-caret-color, var(--md-sys-color-primary, #6750a4));
        --md-filled-field-active-indicator-color: var(--_active-indicator-color);
        --md-filled-field-active-indicator-height: var(--_active-indicator-height);
        --md-filled-field-bottom-space: var(--_bottom-space);
        --md-filled-field-container-color: var(--_container-color);
        --md-filled-field-container-shape-end-end: var(--_container-shape-end-end);
        --md-filled-field-container-shape-end-start: var(--_container-shape-end-start);
        --md-filled-field-container-shape-start-end: var(--_container-shape-start-end);
        --md-filled-field-container-shape-start-start: var(--_container-shape-start-start);
        --md-filled-field-content-color: var(--_input-text-color);
        --md-filled-field-content-font: var(--_input-text-font);
        --md-filled-field-content-line-height: var(--_input-text-line-height);
        --md-filled-field-content-size: var(--_input-text-size);
        --md-filled-field-content-weight: var(--_input-text-weight);
        --md-filled-field-disabled-active-indicator-color: var(--_disabled-active-indicator-color);
        --md-filled-field-disabled-active-indicator-height: var(--_disabled-active-indicator-height);
        --md-filled-field-disabled-active-indicator-opacity: var(--_disabled-active-indicator-opacity);
        --md-filled-field-disabled-container-color: var(--_disabled-container-color);
        --md-filled-field-disabled-container-opacity: var(--_disabled-container-opacity);
        --md-filled-field-disabled-content-color: var(--_disabled-input-text-color);
        --md-filled-field-disabled-content-opacity: var(--_disabled-input-text-opacity);
        --md-filled-field-disabled-label-text-color: var(--_disabled-label-text-color);
        --md-filled-field-disabled-label-text-opacity: var(--_disabled-label-text-opacity);
        --md-filled-field-disabled-leading-content-color: var(--_disabled-leading-icon-color);
        --md-filled-field-disabled-leading-content-opacity: var(--_disabled-leading-icon-opacity);
        --md-filled-field-disabled-supporting-text-color: var(--_disabled-supporting-text-color);
        --md-filled-field-disabled-supporting-text-opacity: var(--_disabled-supporting-text-opacity);
        --md-filled-field-disabled-trailing-content-color: var(--_disabled-trailing-icon-color);
        --md-filled-field-disabled-trailing-content-opacity: var(--_disabled-trailing-icon-opacity);
        --md-filled-field-error-active-indicator-color: var(--_error-active-indicator-color);
        --md-filled-field-error-content-color: var(--_error-input-text-color);
        --md-filled-field-error-focus-active-indicator-color: var(--_error-focus-active-indicator-color);
        --md-filled-field-error-focus-content-color: var(--_error-focus-input-text-color);
        --md-filled-field-error-focus-label-text-color: var(--_error-focus-label-text-color);
        --md-filled-field-error-focus-leading-content-color: var(--_error-focus-leading-icon-color);
        --md-filled-field-error-focus-supporting-text-color: var(--_error-focus-supporting-text-color);
        --md-filled-field-error-focus-trailing-content-color: var(--_error-focus-trailing-icon-color);
        --md-filled-field-error-hover-active-indicator-color: var(--_error-hover-active-indicator-color);
        --md-filled-field-error-hover-content-color: var(--_error-hover-input-text-color);
        --md-filled-field-error-hover-label-text-color: var(--_error-hover-label-text-color);
        --md-filled-field-error-hover-leading-content-color: var(--_error-hover-leading-icon-color);
        --md-filled-field-error-hover-state-layer-color: var(--_error-hover-state-layer-color);
        --md-filled-field-error-hover-state-layer-opacity: var(--_error-hover-state-layer-opacity);
        --md-filled-field-error-hover-supporting-text-color: var(--_error-hover-supporting-text-color);
        --md-filled-field-error-hover-trailing-content-color: var(--_error-hover-trailing-icon-color);
        --md-filled-field-error-label-text-color: var(--_error-label-text-color);
        --md-filled-field-error-leading-content-color: var(--_error-leading-icon-color);
        --md-filled-field-error-supporting-text-color: var(--_error-supporting-text-color);
        --md-filled-field-error-trailing-content-color: var(--_error-trailing-icon-color);
        --md-filled-field-focus-active-indicator-color: var(--_focus-active-indicator-color);
        --md-filled-field-focus-active-indicator-height: var(--_focus-active-indicator-height);
        --md-filled-field-focus-content-color: var(--_focus-input-text-color);
        --md-filled-field-focus-label-text-color: var(--_focus-label-text-color);
        --md-filled-field-focus-leading-content-color: var(--_focus-leading-icon-color);
        --md-filled-field-focus-supporting-text-color: var(--_focus-supporting-text-color);
        --md-filled-field-focus-trailing-content-color: var(--_focus-trailing-icon-color);
        --md-filled-field-hover-active-indicator-color: var(--_hover-active-indicator-color);
        --md-filled-field-hover-active-indicator-height: var(--_hover-active-indicator-height);
        --md-filled-field-hover-content-color: var(--_hover-input-text-color);
        --md-filled-field-hover-label-text-color: var(--_hover-label-text-color);
        --md-filled-field-hover-leading-content-color: var(--_hover-leading-icon-color);
        --md-filled-field-hover-state-layer-color: var(--_hover-state-layer-color);
        --md-filled-field-hover-state-layer-opacity: var(--_hover-state-layer-opacity);
        --md-filled-field-hover-supporting-text-color: var(--_hover-supporting-text-color);
        --md-filled-field-hover-trailing-content-color: var(--_hover-trailing-icon-color);
        --md-filled-field-label-text-color: var(--_label-text-color);
        --md-filled-field-label-text-font: var(--_label-text-font);
        --md-filled-field-label-text-line-height: var(--_label-text-line-height);
        --md-filled-field-label-text-populated-line-height: var(--_label-text-populated-line-height);
        --md-filled-field-label-text-populated-size: var(--_label-text-populated-size);
        --md-filled-field-label-text-size: var(--_label-text-size);
        --md-filled-field-label-text-weight: var(--_label-text-weight);
        --md-filled-field-leading-content-color: var(--_leading-icon-color);
        --md-filled-field-leading-space: var(--_leading-space);
        --md-filled-field-supporting-text-color: var(--_supporting-text-color);
        --md-filled-field-supporting-text-font: var(--_supporting-text-font);
        --md-filled-field-supporting-text-line-height: var(--_supporting-text-line-height);
        --md-filled-field-supporting-text-size: var(--_supporting-text-size);
        --md-filled-field-supporting-text-weight: var(--_supporting-text-weight);
        --md-filled-field-top-space: var(--_top-space);
        --md-filled-field-trailing-content-color: var(--_trailing-icon-color);
        --md-filled-field-trailing-space: var(--_trailing-space);
        --md-filled-field-with-label-bottom-space: var(--_with-label-bottom-space);
        --md-filled-field-with-label-top-space: var(--_with-label-top-space);
      }
    `]};T(ot);ot.shadowRootOptions={...b.shadowRootOptions,delegatesFocus:!0};customElements.define("md-text-field",ot);w();ne();yt();Ke();tt();var Ae=null;function Yi(o,{duration:e,action:t=null,showCloseIcon:r=!1,stacked:i=!1}={}){Ae&&Ae.isConnected&&Ae.showing&&Ae.close();let a=document.createElement("md-snackbar");if(a.message=o,i&&(a.stacked=!0),e!==void 0?a.duration=e:t||r?a.duration=0:a.duration=5e3,t){let s=document.createElement("md-button");s.color="text",s.slot="action",s.classList.add("inverse"),s.textContent=t.label,s.addEventListener("click",n=>{t.onClick&&t.onClick(n),a.close()}),t.href&&(s.href=t.href),a.appendChild(s)}if(r){a.showCloseIcon=!0;let s=document.createElement("md-icon-button");s.slot="icon",s.setAttribute("aria-label","Dismiss");let n=document.createElement("md-icon");n.textContent="close",s.appendChild(n),s.addEventListener("click",()=>{a.close()}),a.appendChild(s)}return a.addEventListener("closed",()=>{Ae===a&&(Ae=null),a.remove()},{once:!0}),Ae=a,document.body.appendChild(a),a.show(),a}var Vr=class extends b{static styles=m`
    :host {
      display: contents;
    }

    #snackbar {
      position: fixed;
      left: 50%;
      bottom: var(--md-snackbar-bottom, 24px);
      transform: translateX(-50%) translateY(20px);
      opacity: 0;
      visibility: hidden;
      min-width: var(--md-snackbar-min-width, var(--md-comp-snackbar-min-width, 288px));
      max-width: var(--md-snackbar-max-width, var(--md-comp-snackbar-max-width, min(568px, calc(100vw - 32px))));
      min-height: var(--md-comp-snackbar-with-single-line-container-height, 48px);
      box-sizing: border-box;
      background-color: var(
        --md-snackbar-container-color,
        var(--md-comp-snackbar-container-color, var(--md-sys-color-inverse-surface, #313033))
      );
      color: var(
        --md-snackbar-supporting-text-color,
        var(--md-comp-snackbar-supporting-text-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      border-radius: var(
        --md-snackbar-container-shape,
        var(--md-comp-snackbar-container-shape, var(--md-sys-shape-corner-extra-small, 4px))
      );
      z-index: 1000;
      transition:
        transform 150ms cubic-bezier(0.05, 0.7, 0.1, 1),
        opacity 150ms cubic-bezier(0.05, 0.7, 0.1, 1),
        visibility 150ms;
      pointer-events: none;
    }

    #snackbar.open {
      opacity: 1;
      visibility: visible;
      transform: translateX(-50%) translateY(0);
      pointer-events: auto;
    }

    #snackbar.closing {
      opacity: 0;
      visibility: hidden;
      transform: translateX(-50%) translateY(20px);
      transition:
        transform 100ms cubic-bezier(0.3, 0, 0.8, 0.15),
        opacity 100ms cubic-bezier(0.3, 0, 0.8, 0.15),
        visibility 100ms;
      pointer-events: none;
    }

    md-elevation {
      --md-elevation-level: var(
        --md-snackbar-container-elevation,
        var(--md-comp-snackbar-container-elevation, var(--md-sys-elevation-level3, 3))
      );
      --md-elevation-shadow-color: var(
        --md-snackbar-container-shadow-color,
        var(--md-comp-snackbar-container-shadow-color, var(--md-sys-color-shadow, #000))
      );
    }

    .inner {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 48px;
      padding-top: 4px;
      padding-bottom: 4px;
      padding-left: 16px;
      padding-right: 8px;
      box-sizing: border-box;
    }

    #snackbar.has-icon .inner {
      padding-right: 12px;
    }

    #snackbar.stacked .inner {
      flex-direction: column;
      align-items: stretch;
      padding-top: 14px;
      padding-bottom: 12px;
      gap: 8px;
    }

    #snackbar.stacked .right {
      align-self: flex-end;
    }

    .message {
      flex: 1 1 auto;
      text-align: start;
      word-break: break-word;
      padding-top: 10px;
      padding-bottom: 10px;
      font: var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400))
        var(--md-sys-typescale-body-medium-size, 0.875rem) / var(--md-sys-typescale-body-medium-line-height, 1.25rem)
        var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto, sans-serif));
      letter-spacing: var(--md-sys-typescale-body-medium-tracking, 0.015625rem);
      color: inherit;
    }

    .right {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    ::slotted([slot='action']) {
      --md-button-label-text-color: var(
        --md-snackbar-action-label-text-color,
        var(--md-comp-snackbar-action-label-text-color, var(--md-sys-color-inverse-primary, #d0bcff))
      );
      --md-sys-color-primary: var(
        --md-snackbar-action-label-text-color,
        var(--md-comp-snackbar-action-label-text-color, var(--md-sys-color-inverse-primary, #d0bcff))
      );
      --md-ripple-hover-color: var(
        --md-snackbar-action-label-text-color,
        var(--md-comp-snackbar-action-label-text-color, var(--md-sys-color-inverse-primary, #d0bcff))
      );
      --md-ripple-pressed-color: var(
        --md-snackbar-action-label-text-color,
        var(--md-comp-snackbar-action-label-text-color, var(--md-sys-color-inverse-primary, #d0bcff))
      );
    }

    ::slotted([slot='icon']) {
      --md-icon-button-icon-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-hover-icon-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-focus-icon-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-pressed-icon-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-hover-state-layer-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-focus-state-layer-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-pressed-state-layer-color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
      --md-icon-button-icon-size: var(--md-comp-snackbar-icon-size, 24px);
      color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
    }

    ::slotted(md-icon[slot='icon']) {
      cursor: pointer;
      font-size: 24px;
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(
        --md-snackbar-icon-color,
        var(--md-comp-snackbar-icon-color, var(--md-sys-color-inverse-on-surface, #f4eff4))
      );
    }
  `;static properties={message:{type:String},action:{type:Object},showCloseIcon:{type:Boolean,attribute:"show-close-icon"},stacked:{type:Boolean,reflect:!0},duration:{type:Number},open:{type:Boolean,reflect:!0}};constructor(){super(),this.message="",this.action=null,this.showCloseIcon=!1,this.stacked=!1,this.duration=5e3,this._open=!1,this._closing=!1,this._dismissTimerId=null,this._openedTimerId=null,this._closedTimerId=null}get open(){return this._open}set open(e){let t=!!e;t!==this._open&&(t?this.show():this.close())}get showing(){return this._open||this._closing}set showing(e){e?this.show():this.close()}get hasAction(){return!!(this.action||this.querySelector('[slot="action"]'))}get hasCloseIcon(){return!!(this.showCloseIcon||this.querySelector('[slot="icon"]'))}connectedCallback(){super.connectedCallback(),(this._open||this.hasAttribute("open"))&&this.show()}disconnectedCallback(){super.disconnectedCallback(),this.clearTimers()}clearTimers(){this._dismissTimerId&&(clearTimeout(this._dismissTimerId),this._dismissTimerId=null),this._openedTimerId&&(clearTimeout(this._openedTimerId),this._openedTimerId=null),this._closedTimerId&&(clearTimeout(this._closedTimerId),this._closedTimerId=null)}render(){let e=this.stacked,t=this.hasCloseIcon,i=[this._open?"open":this._closing?"closing":"",e?"stacked":"",t?"has-icon":""].filter(Boolean).join(" ");return l`
      <div id="snackbar" class="${i}" role="status" aria-live="polite" aria-atomic="true">
        <md-elevation></md-elevation>
        <div class="inner">
          <div class="message">${this.message?this.message:l`<slot></slot>`}</div>
          <div class="right">
            <slot name="action"></slot>
            <slot name="icon"></slot>
          </div>
        </div>
      </div>
    `}async show(){if(this._open&&!this._closing)return;this.clearTimers(),this._closing=!1,this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.hasUpdated||(this.requestUpdate(),await this.updateComplete,this.renderRoot?.getElementById("snackbar")?.getBoundingClientRect()),this._open=!0,this.hasAttribute("open")||this.setAttribute("open",""),this.requestUpdate(),!(this.hasAction||this.hasCloseIcon)&&this.duration>0&&Number.isFinite(this.duration)&&(this._dismissTimerId=setTimeout(()=>{this.close()},this.duration)),this._openedTimerId=setTimeout(()=>{this.dispatchEvent(new CustomEvent("opened",{bubbles:!0,composed:!0}))},150)}close(){this._open&&(this.clearTimers(),this._open=!1,this._closing=!0,this.removeAttribute("open"),this.requestUpdate(),this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this._closedTimerId=setTimeout(()=>{this._closing=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent("closed",{bubbles:!0,composed:!0}))},100))}};customElements.define("md-snackbar",Vr);window.snack=Yi;
