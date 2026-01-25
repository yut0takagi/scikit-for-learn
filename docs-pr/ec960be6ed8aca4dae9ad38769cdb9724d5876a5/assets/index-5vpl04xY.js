import{r as y,a as Lr,R as cn,L as Yt,b as oe,u as Or,c as ts,d as Rr,e as xe,f as Mr,B as Pr}from"./react-B4PDttMj.js";import{c as ns}from"./recharts-D07wNi-o.js";import{H as ss}from"./hljs-Dd1Z6mHb.js";import{k as Br}from"./katex-p018AHG0.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var rs={exports:{}},Nt={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dr=y,Fr=Symbol.for("react.element"),Vr=Symbol.for("react.fragment"),Kr=Object.prototype.hasOwnProperty,qr=Dr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Xr={key:!0,ref:!0,__self:!0,__source:!0};function is(n,e,t){var s,r={},i=null,o=null;t!==void 0&&(i=""+t),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(s in e)Kr.call(e,s)&&!Xr.hasOwnProperty(s)&&(r[s]=e[s]);if(n&&n.defaultProps)for(s in e=n.defaultProps,e)r[s]===void 0&&(r[s]=e[s]);return{$$typeof:Fr,type:n,key:i,ref:o,props:r,_owner:qr.current}}Nt.Fragment=Vr;Nt.jsx=is;Nt.jsxs=is;rs.exports=Nt;var c=rs.exports,Jt={},In=Lr;Jt.createRoot=In.createRoot,Jt.hydrateRoot=In.hydrateRoot;/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zr=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ur=n=>n.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,s)=>s?s.toUpperCase():t.toLowerCase()),Tn=n=>{const e=Ur(n);return e.charAt(0).toUpperCase()+e.slice(1)},os=(...n)=>n.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Gr={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wr=y.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:r="",children:i,iconNode:o,...a},l)=>y.createElement("svg",{ref:l,...Gr,width:e,height:e,stroke:n,strokeWidth:s?Number(t)*24/Number(e):t,className:os("lucide",r),...a},[...o.map(([d,f])=>y.createElement(d,f)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=(n,e)=>{const t=y.forwardRef(({className:s,...r},i)=>y.createElement(Wr,{ref:i,iconNode:e,className:os(`lucide-${zr(Tn(n))}`,`lucide-${n}`,s),...r}));return t.displayName=Tn(n),t};/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hr=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Yr=P("arrow-left",Hr);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jr=[["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]],as=P("book",Jr);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qr=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]],Zr=P("brain",Qr);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ei=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],ti=P("chart-column",ei);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ni=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ln=P("check",ni);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const si=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ri=P("chevron-right",si);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ii=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],oi=P("circle-alert",ii);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ai=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],On=P("circle-check-big",ai);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const li=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],ci=P("clock",li);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const di=[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]],ui=P("code",di);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fi=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Rn=P("copy",fi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pi=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],hi=P("github",pi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mi=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Mn=P("lightbulb",mi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gi=[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]],yi=P("mail",gi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bi=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],wi=P("menu",bi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xi=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],_i=P("search",xi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vi=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ni=P("settings",vi);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ki=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Si=P("sparkles",ki);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ji=[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]],$i=P("trending-up",ji);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ai=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],Ci=P("twitter",Ai);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ei=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ii=P("x",Ei);function Pn(n,e){if(typeof n=="function")return n(e);n!=null&&(n.current=e)}function kt(...n){return e=>{let t=!1;const s=n.map(r=>{const i=Pn(r,e);return!t&&typeof i=="function"&&(t=!0),i});if(t)return()=>{for(let r=0;r<s.length;r++){const i=s[r];typeof i=="function"?i():Pn(n[r],null)}}}}function gt(...n){return y.useCallback(kt(...n),n)}var Ti=Symbol.for("react.lazy"),yt=cn[" use ".trim().toString()];function Li(n){return typeof n=="object"&&n!==null&&"then"in n}function ls(n){return n!=null&&typeof n=="object"&&"$$typeof"in n&&n.$$typeof===Ti&&"_payload"in n&&Li(n._payload)}function cs(n){const e=Oi(n),t=y.forwardRef((s,r)=>{let{children:i,...o}=s;ls(i)&&typeof yt=="function"&&(i=yt(i._payload));const a=y.Children.toArray(i),l=a.find(Mi);if(l){const d=l.props.children,f=a.map(u=>u===l?y.Children.count(d)>1?y.Children.only(null):y.isValidElement(d)?d.props.children:null:u);return c.jsx(e,{...o,ref:r,children:y.isValidElement(d)?y.cloneElement(d,void 0,f):null})}return c.jsx(e,{...o,ref:r,children:i})});return t.displayName=`${n}.Slot`,t}var ds=cs("Slot");function Oi(n){const e=y.forwardRef((t,s)=>{let{children:r,...i}=t;if(ls(r)&&typeof yt=="function"&&(r=yt(r._payload)),y.isValidElement(r)){const o=Bi(r),a=Pi(i,r.props);return r.type!==y.Fragment&&(a.ref=s?kt(s,o):o),y.cloneElement(r,a)}return y.Children.count(r)>1?y.Children.only(null):null});return e.displayName=`${n}.SlotClone`,e}var Ri=Symbol("radix.slottable");function Mi(n){return y.isValidElement(n)&&typeof n.type=="function"&&"__radixId"in n.type&&n.type.__radixId===Ri}function Pi(n,e){const t={...e};for(const s in e){const r=n[s],i=e[s];/^on[A-Z]/.test(s)?r&&i?t[s]=(...a)=>{const l=i(...a);return r(...a),l}:r&&(t[s]=r):s==="style"?t[s]={...r,...i}:s==="className"&&(t[s]=[r,i].filter(Boolean).join(" "))}return{...n,...t}}function Bi(n){var s,r;let e=(s=Object.getOwnPropertyDescriptor(n.props,"ref"))==null?void 0:s.get,t=e&&"isReactWarning"in e&&e.isReactWarning;return t?n.ref:(e=(r=Object.getOwnPropertyDescriptor(n,"ref"))==null?void 0:r.get,t=e&&"isReactWarning"in e&&e.isReactWarning,t?n.props.ref:n.props.ref||n.ref)}const Bn=n=>typeof n=="boolean"?`${n}`:n===0?"0":n,Dn=ns,us=(n,e)=>t=>{var s;if((e==null?void 0:e.variants)==null)return Dn(n,t==null?void 0:t.class,t==null?void 0:t.className);const{variants:r,defaultVariants:i}=e,o=Object.keys(r).map(d=>{const f=t==null?void 0:t[d],u=i==null?void 0:i[d];if(f===null)return null;const p=Bn(f)||Bn(u);return r[d][p]}),a=t&&Object.entries(t).reduce((d,f)=>{let[u,p]=f;return p===void 0||(d[u]=p),d},{}),l=e==null||(s=e.compoundVariants)===null||s===void 0?void 0:s.reduce((d,f)=>{let{class:u,className:p,...m}=f;return Object.entries(m).every(w=>{let[h,g]=w;return Array.isArray(g)?g.includes({...i,...a}[h]):{...i,...a}[h]===g})?[...d,u,p]:d},[]);return Dn(n,o,l,t==null?void 0:t.class,t==null?void 0:t.className)},dn="-",Di=n=>{const e=Vi(n),{conflictingClassGroups:t,conflictingClassGroupModifiers:s}=n;return{getClassGroupId:o=>{const a=o.split(dn);return a[0]===""&&a.length!==1&&a.shift(),fs(a,e)||Fi(o)},getConflictingClassGroupIds:(o,a)=>{const l=t[o]||[];return a&&s[o]?[...l,...s[o]]:l}}},fs=(n,e)=>{var o;if(n.length===0)return e.classGroupId;const t=n[0],s=e.nextPart.get(t),r=s?fs(n.slice(1),s):void 0;if(r)return r;if(e.validators.length===0)return;const i=n.join(dn);return(o=e.validators.find(({validator:a})=>a(i)))==null?void 0:o.classGroupId},Fn=/^\[(.+)\]$/,Fi=n=>{if(Fn.test(n)){const e=Fn.exec(n)[1],t=e==null?void 0:e.substring(0,e.indexOf(":"));if(t)return"arbitrary.."+t}},Vi=n=>{const{theme:e,prefix:t}=n,s={nextPart:new Map,validators:[]};return qi(Object.entries(n.classGroups),t).forEach(([i,o])=>{Qt(o,s,i,e)}),s},Qt=(n,e,t,s)=>{n.forEach(r=>{if(typeof r=="string"){const i=r===""?e:Vn(e,r);i.classGroupId=t;return}if(typeof r=="function"){if(Ki(r)){Qt(r(s),e,t,s);return}e.validators.push({validator:r,classGroupId:t});return}Object.entries(r).forEach(([i,o])=>{Qt(o,Vn(e,i),t,s)})})},Vn=(n,e)=>{let t=n;return e.split(dn).forEach(s=>{t.nextPart.has(s)||t.nextPart.set(s,{nextPart:new Map,validators:[]}),t=t.nextPart.get(s)}),t},Ki=n=>n.isThemeGetter,qi=(n,e)=>e?n.map(([t,s])=>{const r=s.map(i=>typeof i=="string"?e+i:typeof i=="object"?Object.fromEntries(Object.entries(i).map(([o,a])=>[e+o,a])):i);return[t,r]}):n,Xi=n=>{if(n<1)return{get:()=>{},set:()=>{}};let e=0,t=new Map,s=new Map;const r=(i,o)=>{t.set(i,o),e++,e>n&&(e=0,s=t,t=new Map)};return{get(i){let o=t.get(i);if(o!==void 0)return o;if((o=s.get(i))!==void 0)return r(i,o),o},set(i,o){t.has(i)?t.set(i,o):r(i,o)}}},ps="!",zi=n=>{const{separator:e,experimentalParseClassName:t}=n,s=e.length===1,r=e[0],i=e.length,o=a=>{const l=[];let d=0,f=0,u;for(let g=0;g<a.length;g++){let b=a[g];if(d===0){if(b===r&&(s||a.slice(g,g+i)===e)){l.push(a.slice(f,g)),f=g+i;continue}if(b==="/"){u=g;continue}}b==="["?d++:b==="]"&&d--}const p=l.length===0?a:a.substring(f),m=p.startsWith(ps),w=m?p.substring(1):p,h=u&&u>f?u-f:void 0;return{modifiers:l,hasImportantModifier:m,baseClassName:w,maybePostfixModifierPosition:h}};return t?a=>t({className:a,parseClassName:o}):o},Ui=n=>{if(n.length<=1)return n;const e=[];let t=[];return n.forEach(s=>{s[0]==="["?(e.push(...t.sort(),s),t=[]):t.push(s)}),e.push(...t.sort()),e},Gi=n=>({cache:Xi(n.cacheSize),parseClassName:zi(n),...Di(n)}),Wi=/\s+/,Hi=(n,e)=>{const{parseClassName:t,getClassGroupId:s,getConflictingClassGroupIds:r}=e,i=[],o=n.trim().split(Wi);let a="";for(let l=o.length-1;l>=0;l-=1){const d=o[l],{modifiers:f,hasImportantModifier:u,baseClassName:p,maybePostfixModifierPosition:m}=t(d);let w=!!m,h=s(w?p.substring(0,m):p);if(!h){if(!w){a=d+(a.length>0?" "+a:a);continue}if(h=s(p),!h){a=d+(a.length>0?" "+a:a);continue}w=!1}const g=Ui(f).join(":"),b=u?g+ps:g,x=b+h;if(i.includes(x))continue;i.push(x);const v=r(h,w);for(let _=0;_<v.length;++_){const k=v[_];i.push(b+k)}a=d+(a.length>0?" "+a:a)}return a};function Yi(){let n=0,e,t,s="";for(;n<arguments.length;)(e=arguments[n++])&&(t=hs(e))&&(s&&(s+=" "),s+=t);return s}const hs=n=>{if(typeof n=="string")return n;let e,t="";for(let s=0;s<n.length;s++)n[s]&&(e=hs(n[s]))&&(t&&(t+=" "),t+=e);return t};function Ji(n,...e){let t,s,r,i=o;function o(l){const d=e.reduce((f,u)=>u(f),n());return t=Gi(d),s=t.cache.get,r=t.cache.set,i=a,a(l)}function a(l){const d=s(l);if(d)return d;const f=Hi(l,t);return r(l,f),f}return function(){return i(Yi.apply(null,arguments))}}const T=n=>{const e=t=>t[n]||[];return e.isThemeGetter=!0,e},ms=/^\[(?:([a-z-]+):)?(.+)\]$/i,Qi=/^\d+\/\d+$/,Zi=new Set(["px","full","screen"]),eo=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,to=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,no=/^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,so=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,ro=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Z=n=>Ce(n)||Zi.has(n)||Qi.test(n),re=n=>Oe(n,"length",po),Ce=n=>!!n&&!Number.isNaN(Number(n)),Vt=n=>Oe(n,"number",Ce),qe=n=>!!n&&Number.isInteger(Number(n)),io=n=>n.endsWith("%")&&Ce(n.slice(0,-1)),A=n=>ms.test(n),ie=n=>eo.test(n),oo=new Set(["length","size","percentage"]),ao=n=>Oe(n,oo,gs),lo=n=>Oe(n,"position",gs),co=new Set(["image","url"]),uo=n=>Oe(n,co,mo),fo=n=>Oe(n,"",ho),Xe=()=>!0,Oe=(n,e,t)=>{const s=ms.exec(n);return s?s[1]?typeof e=="string"?s[1]===e:e.has(s[1]):t(s[2]):!1},po=n=>to.test(n)&&!no.test(n),gs=()=>!1,ho=n=>so.test(n),mo=n=>ro.test(n),go=()=>{const n=T("colors"),e=T("spacing"),t=T("blur"),s=T("brightness"),r=T("borderColor"),i=T("borderRadius"),o=T("borderSpacing"),a=T("borderWidth"),l=T("contrast"),d=T("grayscale"),f=T("hueRotate"),u=T("invert"),p=T("gap"),m=T("gradientColorStops"),w=T("gradientColorStopPositions"),h=T("inset"),g=T("margin"),b=T("opacity"),x=T("padding"),v=T("saturate"),_=T("scale"),k=T("sepia"),j=T("skew"),S=T("space"),N=T("translate"),E=()=>["auto","contain","none"],L=()=>["auto","hidden","clip","visible","scroll"],B=()=>["auto",A,e],C=()=>[A,e],D=()=>["",Z,re],se=()=>["auto",Ce,A],nt=()=>["bottom","center","left","left-bottom","left-top","right","right-bottom","right-top","top"],z=()=>["solid","dashed","dotted","double","none"],Cn=()=>["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"],Ft=()=>["start","end","center","between","around","evenly","stretch"],Ke=()=>["","0",A],En=()=>["auto","avoid","all","avoid-page","page","left","right","column"],Q=()=>[Ce,A];return{cacheSize:500,separator:":",theme:{colors:[Xe],spacing:[Z,re],blur:["none","",ie,A],brightness:Q(),borderColor:[n],borderRadius:["none","","full",ie,A],borderSpacing:C(),borderWidth:D(),contrast:Q(),grayscale:Ke(),hueRotate:Q(),invert:Ke(),gap:C(),gradientColorStops:[n],gradientColorStopPositions:[io,re],inset:B(),margin:B(),opacity:Q(),padding:C(),saturate:Q(),scale:Q(),sepia:Ke(),skew:Q(),space:C(),translate:C()},classGroups:{aspect:[{aspect:["auto","square","video",A]}],container:["container"],columns:[{columns:[ie]}],"break-after":[{"break-after":En()}],"break-before":[{"break-before":En()}],"break-inside":[{"break-inside":["auto","avoid","avoid-page","avoid-column"]}],"box-decoration":[{"box-decoration":["slice","clone"]}],box:[{box:["border","content"]}],display:["block","inline-block","inline","flex","inline-flex","table","inline-table","table-caption","table-cell","table-column","table-column-group","table-footer-group","table-header-group","table-row-group","table-row","flow-root","grid","inline-grid","contents","list-item","hidden"],float:[{float:["right","left","none","start","end"]}],clear:[{clear:["left","right","both","none","start","end"]}],isolation:["isolate","isolation-auto"],"object-fit":[{object:["contain","cover","fill","none","scale-down"]}],"object-position":[{object:[...nt(),A]}],overflow:[{overflow:L()}],"overflow-x":[{"overflow-x":L()}],"overflow-y":[{"overflow-y":L()}],overscroll:[{overscroll:E()}],"overscroll-x":[{"overscroll-x":E()}],"overscroll-y":[{"overscroll-y":E()}],position:["static","fixed","absolute","relative","sticky"],inset:[{inset:[h]}],"inset-x":[{"inset-x":[h]}],"inset-y":[{"inset-y":[h]}],start:[{start:[h]}],end:[{end:[h]}],top:[{top:[h]}],right:[{right:[h]}],bottom:[{bottom:[h]}],left:[{left:[h]}],visibility:["visible","invisible","collapse"],z:[{z:["auto",qe,A]}],basis:[{basis:B()}],"flex-direction":[{flex:["row","row-reverse","col","col-reverse"]}],"flex-wrap":[{flex:["wrap","wrap-reverse","nowrap"]}],flex:[{flex:["1","auto","initial","none",A]}],grow:[{grow:Ke()}],shrink:[{shrink:Ke()}],order:[{order:["first","last","none",qe,A]}],"grid-cols":[{"grid-cols":[Xe]}],"col-start-end":[{col:["auto",{span:["full",qe,A]},A]}],"col-start":[{"col-start":se()}],"col-end":[{"col-end":se()}],"grid-rows":[{"grid-rows":[Xe]}],"row-start-end":[{row:["auto",{span:[qe,A]},A]}],"row-start":[{"row-start":se()}],"row-end":[{"row-end":se()}],"grid-flow":[{"grid-flow":["row","col","dense","row-dense","col-dense"]}],"auto-cols":[{"auto-cols":["auto","min","max","fr",A]}],"auto-rows":[{"auto-rows":["auto","min","max","fr",A]}],gap:[{gap:[p]}],"gap-x":[{"gap-x":[p]}],"gap-y":[{"gap-y":[p]}],"justify-content":[{justify:["normal",...Ft()]}],"justify-items":[{"justify-items":["start","end","center","stretch"]}],"justify-self":[{"justify-self":["auto","start","end","center","stretch"]}],"align-content":[{content:["normal",...Ft(),"baseline"]}],"align-items":[{items:["start","end","center","baseline","stretch"]}],"align-self":[{self:["auto","start","end","center","stretch","baseline"]}],"place-content":[{"place-content":[...Ft(),"baseline"]}],"place-items":[{"place-items":["start","end","center","baseline","stretch"]}],"place-self":[{"place-self":["auto","start","end","center","stretch"]}],p:[{p:[x]}],px:[{px:[x]}],py:[{py:[x]}],ps:[{ps:[x]}],pe:[{pe:[x]}],pt:[{pt:[x]}],pr:[{pr:[x]}],pb:[{pb:[x]}],pl:[{pl:[x]}],m:[{m:[g]}],mx:[{mx:[g]}],my:[{my:[g]}],ms:[{ms:[g]}],me:[{me:[g]}],mt:[{mt:[g]}],mr:[{mr:[g]}],mb:[{mb:[g]}],ml:[{ml:[g]}],"space-x":[{"space-x":[S]}],"space-x-reverse":["space-x-reverse"],"space-y":[{"space-y":[S]}],"space-y-reverse":["space-y-reverse"],w:[{w:["auto","min","max","fit","svw","lvw","dvw",A,e]}],"min-w":[{"min-w":[A,e,"min","max","fit"]}],"max-w":[{"max-w":[A,e,"none","full","min","max","fit","prose",{screen:[ie]},ie]}],h:[{h:[A,e,"auto","min","max","fit","svh","lvh","dvh"]}],"min-h":[{"min-h":[A,e,"min","max","fit","svh","lvh","dvh"]}],"max-h":[{"max-h":[A,e,"min","max","fit","svh","lvh","dvh"]}],size:[{size:[A,e,"auto","min","max","fit"]}],"font-size":[{text:["base",ie,re]}],"font-smoothing":["antialiased","subpixel-antialiased"],"font-style":["italic","not-italic"],"font-weight":[{font:["thin","extralight","light","normal","medium","semibold","bold","extrabold","black",Vt]}],"font-family":[{font:[Xe]}],"fvn-normal":["normal-nums"],"fvn-ordinal":["ordinal"],"fvn-slashed-zero":["slashed-zero"],"fvn-figure":["lining-nums","oldstyle-nums"],"fvn-spacing":["proportional-nums","tabular-nums"],"fvn-fraction":["diagonal-fractions","stacked-fractions"],tracking:[{tracking:["tighter","tight","normal","wide","wider","widest",A]}],"line-clamp":[{"line-clamp":["none",Ce,Vt]}],leading:[{leading:["none","tight","snug","normal","relaxed","loose",Z,A]}],"list-image":[{"list-image":["none",A]}],"list-style-type":[{list:["none","disc","decimal",A]}],"list-style-position":[{list:["inside","outside"]}],"placeholder-color":[{placeholder:[n]}],"placeholder-opacity":[{"placeholder-opacity":[b]}],"text-alignment":[{text:["left","center","right","justify","start","end"]}],"text-color":[{text:[n]}],"text-opacity":[{"text-opacity":[b]}],"text-decoration":["underline","overline","line-through","no-underline"],"text-decoration-style":[{decoration:[...z(),"wavy"]}],"text-decoration-thickness":[{decoration:["auto","from-font",Z,re]}],"underline-offset":[{"underline-offset":["auto",Z,A]}],"text-decoration-color":[{decoration:[n]}],"text-transform":["uppercase","lowercase","capitalize","normal-case"],"text-overflow":["truncate","text-ellipsis","text-clip"],"text-wrap":[{text:["wrap","nowrap","balance","pretty"]}],indent:[{indent:C()}],"vertical-align":[{align:["baseline","top","middle","bottom","text-top","text-bottom","sub","super",A]}],whitespace:[{whitespace:["normal","nowrap","pre","pre-line","pre-wrap","break-spaces"]}],break:[{break:["normal","words","all","keep"]}],hyphens:[{hyphens:["none","manual","auto"]}],content:[{content:["none",A]}],"bg-attachment":[{bg:["fixed","local","scroll"]}],"bg-clip":[{"bg-clip":["border","padding","content","text"]}],"bg-opacity":[{"bg-opacity":[b]}],"bg-origin":[{"bg-origin":["border","padding","content"]}],"bg-position":[{bg:[...nt(),lo]}],"bg-repeat":[{bg:["no-repeat",{repeat:["","x","y","round","space"]}]}],"bg-size":[{bg:["auto","cover","contain",ao]}],"bg-image":[{bg:["none",{"gradient-to":["t","tr","r","br","b","bl","l","tl"]},uo]}],"bg-color":[{bg:[n]}],"gradient-from-pos":[{from:[w]}],"gradient-via-pos":[{via:[w]}],"gradient-to-pos":[{to:[w]}],"gradient-from":[{from:[m]}],"gradient-via":[{via:[m]}],"gradient-to":[{to:[m]}],rounded:[{rounded:[i]}],"rounded-s":[{"rounded-s":[i]}],"rounded-e":[{"rounded-e":[i]}],"rounded-t":[{"rounded-t":[i]}],"rounded-r":[{"rounded-r":[i]}],"rounded-b":[{"rounded-b":[i]}],"rounded-l":[{"rounded-l":[i]}],"rounded-ss":[{"rounded-ss":[i]}],"rounded-se":[{"rounded-se":[i]}],"rounded-ee":[{"rounded-ee":[i]}],"rounded-es":[{"rounded-es":[i]}],"rounded-tl":[{"rounded-tl":[i]}],"rounded-tr":[{"rounded-tr":[i]}],"rounded-br":[{"rounded-br":[i]}],"rounded-bl":[{"rounded-bl":[i]}],"border-w":[{border:[a]}],"border-w-x":[{"border-x":[a]}],"border-w-y":[{"border-y":[a]}],"border-w-s":[{"border-s":[a]}],"border-w-e":[{"border-e":[a]}],"border-w-t":[{"border-t":[a]}],"border-w-r":[{"border-r":[a]}],"border-w-b":[{"border-b":[a]}],"border-w-l":[{"border-l":[a]}],"border-opacity":[{"border-opacity":[b]}],"border-style":[{border:[...z(),"hidden"]}],"divide-x":[{"divide-x":[a]}],"divide-x-reverse":["divide-x-reverse"],"divide-y":[{"divide-y":[a]}],"divide-y-reverse":["divide-y-reverse"],"divide-opacity":[{"divide-opacity":[b]}],"divide-style":[{divide:z()}],"border-color":[{border:[r]}],"border-color-x":[{"border-x":[r]}],"border-color-y":[{"border-y":[r]}],"border-color-s":[{"border-s":[r]}],"border-color-e":[{"border-e":[r]}],"border-color-t":[{"border-t":[r]}],"border-color-r":[{"border-r":[r]}],"border-color-b":[{"border-b":[r]}],"border-color-l":[{"border-l":[r]}],"divide-color":[{divide:[r]}],"outline-style":[{outline:["",...z()]}],"outline-offset":[{"outline-offset":[Z,A]}],"outline-w":[{outline:[Z,re]}],"outline-color":[{outline:[n]}],"ring-w":[{ring:D()}],"ring-w-inset":["ring-inset"],"ring-color":[{ring:[n]}],"ring-opacity":[{"ring-opacity":[b]}],"ring-offset-w":[{"ring-offset":[Z,re]}],"ring-offset-color":[{"ring-offset":[n]}],shadow:[{shadow:["","inner","none",ie,fo]}],"shadow-color":[{shadow:[Xe]}],opacity:[{opacity:[b]}],"mix-blend":[{"mix-blend":[...Cn(),"plus-lighter","plus-darker"]}],"bg-blend":[{"bg-blend":Cn()}],filter:[{filter:["","none"]}],blur:[{blur:[t]}],brightness:[{brightness:[s]}],contrast:[{contrast:[l]}],"drop-shadow":[{"drop-shadow":["","none",ie,A]}],grayscale:[{grayscale:[d]}],"hue-rotate":[{"hue-rotate":[f]}],invert:[{invert:[u]}],saturate:[{saturate:[v]}],sepia:[{sepia:[k]}],"backdrop-filter":[{"backdrop-filter":["","none"]}],"backdrop-blur":[{"backdrop-blur":[t]}],"backdrop-brightness":[{"backdrop-brightness":[s]}],"backdrop-contrast":[{"backdrop-contrast":[l]}],"backdrop-grayscale":[{"backdrop-grayscale":[d]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[f]}],"backdrop-invert":[{"backdrop-invert":[u]}],"backdrop-opacity":[{"backdrop-opacity":[b]}],"backdrop-saturate":[{"backdrop-saturate":[v]}],"backdrop-sepia":[{"backdrop-sepia":[k]}],"border-collapse":[{border:["collapse","separate"]}],"border-spacing":[{"border-spacing":[o]}],"border-spacing-x":[{"border-spacing-x":[o]}],"border-spacing-y":[{"border-spacing-y":[o]}],"table-layout":[{table:["auto","fixed"]}],caption:[{caption:["top","bottom"]}],transition:[{transition:["none","all","","colors","opacity","shadow","transform",A]}],duration:[{duration:Q()}],ease:[{ease:["linear","in","out","in-out",A]}],delay:[{delay:Q()}],animate:[{animate:["none","spin","ping","pulse","bounce",A]}],transform:[{transform:["","gpu","none"]}],scale:[{scale:[_]}],"scale-x":[{"scale-x":[_]}],"scale-y":[{"scale-y":[_]}],rotate:[{rotate:[qe,A]}],"translate-x":[{"translate-x":[N]}],"translate-y":[{"translate-y":[N]}],"skew-x":[{"skew-x":[j]}],"skew-y":[{"skew-y":[j]}],"transform-origin":[{origin:["center","top","top-right","right","bottom-right","bottom","bottom-left","left","top-left",A]}],accent:[{accent:["auto",n]}],appearance:[{appearance:["none","auto"]}],cursor:[{cursor:["auto","default","pointer","wait","text","move","help","not-allowed","none","context-menu","progress","cell","crosshair","vertical-text","alias","copy","no-drop","grab","grabbing","all-scroll","col-resize","row-resize","n-resize","e-resize","s-resize","w-resize","ne-resize","nw-resize","se-resize","sw-resize","ew-resize","ns-resize","nesw-resize","nwse-resize","zoom-in","zoom-out",A]}],"caret-color":[{caret:[n]}],"pointer-events":[{"pointer-events":["none","auto"]}],resize:[{resize:["none","y","x",""]}],"scroll-behavior":[{scroll:["auto","smooth"]}],"scroll-m":[{"scroll-m":C()}],"scroll-mx":[{"scroll-mx":C()}],"scroll-my":[{"scroll-my":C()}],"scroll-ms":[{"scroll-ms":C()}],"scroll-me":[{"scroll-me":C()}],"scroll-mt":[{"scroll-mt":C()}],"scroll-mr":[{"scroll-mr":C()}],"scroll-mb":[{"scroll-mb":C()}],"scroll-ml":[{"scroll-ml":C()}],"scroll-p":[{"scroll-p":C()}],"scroll-px":[{"scroll-px":C()}],"scroll-py":[{"scroll-py":C()}],"scroll-ps":[{"scroll-ps":C()}],"scroll-pe":[{"scroll-pe":C()}],"scroll-pt":[{"scroll-pt":C()}],"scroll-pr":[{"scroll-pr":C()}],"scroll-pb":[{"scroll-pb":C()}],"scroll-pl":[{"scroll-pl":C()}],"snap-align":[{snap:["start","end","center","align-none"]}],"snap-stop":[{snap:["normal","always"]}],"snap-type":[{snap:["none","x","y","both"]}],"snap-strictness":[{snap:["mandatory","proximity"]}],touch:[{touch:["auto","none","manipulation"]}],"touch-x":[{"touch-pan":["x","left","right"]}],"touch-y":[{"touch-pan":["y","up","down"]}],"touch-pz":["touch-pinch-zoom"],select:[{select:["none","text","all","auto"]}],"will-change":[{"will-change":["auto","scroll","contents","transform",A]}],fill:[{fill:[n,"none"]}],"stroke-w":[{stroke:[Z,re,Vt]}],stroke:[{stroke:[n,"none"]}],sr:["sr-only","not-sr-only"],"forced-color-adjust":[{"forced-color-adjust":["auto","none"]}]},conflictingClassGroups:{overflow:["overflow-x","overflow-y"],overscroll:["overscroll-x","overscroll-y"],inset:["inset-x","inset-y","start","end","top","right","bottom","left"],"inset-x":["right","left"],"inset-y":["top","bottom"],flex:["basis","grow","shrink"],gap:["gap-x","gap-y"],p:["px","py","ps","pe","pt","pr","pb","pl"],px:["pr","pl"],py:["pt","pb"],m:["mx","my","ms","me","mt","mr","mb","ml"],mx:["mr","ml"],my:["mt","mb"],size:["w","h"],"font-size":["leading"],"fvn-normal":["fvn-ordinal","fvn-slashed-zero","fvn-figure","fvn-spacing","fvn-fraction"],"fvn-ordinal":["fvn-normal"],"fvn-slashed-zero":["fvn-normal"],"fvn-figure":["fvn-normal"],"fvn-spacing":["fvn-normal"],"fvn-fraction":["fvn-normal"],"line-clamp":["display","overflow"],rounded:["rounded-s","rounded-e","rounded-t","rounded-r","rounded-b","rounded-l","rounded-ss","rounded-se","rounded-ee","rounded-es","rounded-tl","rounded-tr","rounded-br","rounded-bl"],"rounded-s":["rounded-ss","rounded-es"],"rounded-e":["rounded-se","rounded-ee"],"rounded-t":["rounded-tl","rounded-tr"],"rounded-r":["rounded-tr","rounded-br"],"rounded-b":["rounded-br","rounded-bl"],"rounded-l":["rounded-tl","rounded-bl"],"border-spacing":["border-spacing-x","border-spacing-y"],"border-w":["border-w-s","border-w-e","border-w-t","border-w-r","border-w-b","border-w-l"],"border-w-x":["border-w-r","border-w-l"],"border-w-y":["border-w-t","border-w-b"],"border-color":["border-color-s","border-color-e","border-color-t","border-color-r","border-color-b","border-color-l"],"border-color-x":["border-color-r","border-color-l"],"border-color-y":["border-color-t","border-color-b"],"scroll-m":["scroll-mx","scroll-my","scroll-ms","scroll-me","scroll-mt","scroll-mr","scroll-mb","scroll-ml"],"scroll-mx":["scroll-mr","scroll-ml"],"scroll-my":["scroll-mt","scroll-mb"],"scroll-p":["scroll-px","scroll-py","scroll-ps","scroll-pe","scroll-pt","scroll-pr","scroll-pb","scroll-pl"],"scroll-px":["scroll-pr","scroll-pl"],"scroll-py":["scroll-pt","scroll-pb"],touch:["touch-x","touch-y","touch-pz"],"touch-x":["touch"],"touch-y":["touch"],"touch-pz":["touch"]},conflictingClassGroupModifiers:{"font-size":["leading"]}}},yo=Ji(go);function K(...n){return yo(ns(n))}const bo=us("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",{variants:{variant:{default:"bg-primary text-primary-foreground hover:bg-primary/90",destructive:"bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",outline:"border bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",secondary:"bg-secondary text-secondary-foreground hover:bg-secondary/80",ghost:"hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",link:"text-primary underline-offset-4 hover:underline"},size:{default:"h-9 px-4 py-2 has-[>svg]:px-3",sm:"h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",lg:"h-10 rounded-md px-6 has-[>svg]:px-4",icon:"size-9 rounded-md"}},defaultVariants:{variant:"default",size:"default"}});function ge({className:n,variant:e,size:t,asChild:s=!1,...r}){const i=s?ds:"button";return c.jsx(i,{"data-slot":"button",className:K(bo({variant:e,size:t,className:n})),...r})}function wo({onBackToGrid:n}){const[e,t]=y.useState(!1),s=[{name:"手法ガイド",href:"#algorithms"}],r=o=>o.startsWith("#"),i="/scikit-for-learn/docs-pr/ec960be6ed8aca4dae9ad38769cdb9724d5876a5/";return c.jsx("header",{className:"sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200",children:c.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:[c.jsxs("div",{className:"flex justify-between items-center py-4",children:[c.jsxs("div",{className:"flex items-center gap-4",children:[n&&c.jsxs(ge,{variant:"ghost",size:"sm",onClick:n,className:"flex items-center gap-2",children:[c.jsx(Yr,{className:"w-4 h-4"}),c.jsx("span",{className:"hidden sm:inline",children:"一覧に戻る"})]}),c.jsx("a",{href:i,children:c.jsxs("div",{className:"flex items-center gap-2",children:[c.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center",children:c.jsx(as,{className:"w-6 h-6 text-white"})}),c.jsxs("div",{children:[c.jsx("h1",{className:"font-bold text-xl text-slate-900",children:"scikit-for-learn"}),c.jsx("p",{className:"text-xs text-slate-500",children:"scikit-learnをLearnする。"})]})]})})]}),c.jsxs("nav",{className:"hidden md:flex items-center gap-8",children:[!n&&s.map(o=>r(o.href)?c.jsx("a",{href:`${i}${o.href}`,className:"text-slate-600 hover:text-slate-900 transition-colors",children:o.name},o.name):c.jsx(Yt,{to:o.href,className:"text-slate-600 hover:text-slate-900 transition-colors",children:o.name},o.name)),c.jsx(ge,{asChild:!0,className:"bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700",children:c.jsx("a",{href:"https://github.com/yut0takagi/scikit-for-learn",target:"_blank",rel:"noopener noreferrer",children:"GitHub"})})]}),c.jsx("button",{className:"md:hidden p-2",onClick:()=>t(!e),children:e?c.jsx(Ii,{className:"w-6 h-6 text-slate-900"}):c.jsx(wi,{className:"w-6 h-6 text-slate-900"})})]}),e&&c.jsx("div",{className:"md:hidden py-4 border-t border-slate-200",children:c.jsxs("nav",{className:"flex flex-col gap-4",children:[!n&&s.map(o=>r(o.href)?c.jsx("a",{href:`${i}${o.href}`,className:"text-slate-600 hover:text-slate-900 transition-colors px-2 py-1",onClick:()=>t(!1),children:o.name},o.name):c.jsx(Yt,{to:o.href,className:"text-slate-600 hover:text-slate-900 transition-colors px-2 py-1",onClick:()=>t(!1),children:o.name},o.name)),c.jsx(ge,{asChild:!0,className:"bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 w-full",children:c.jsx("a",{href:"https://github.com/yut0takagi/scikit-for-learn",target:"_blank",rel:"noopener noreferrer",children:"GitHub"})})]})})]})})}const xo="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";function un(n){const[e,t]=y.useState(!1),s=()=>{t(!0)},{src:r,alt:i,style:o,className:a,...l}=n;return e?c.jsx("div",{className:`inline-block bg-gray-100 text-center align-middle ${a??""}`,style:o,children:c.jsx("div",{className:"flex items-center justify-center w-full h-full",children:c.jsx("img",{src:xo,alt:"Error loading image",...l,"data-original-url":r})})}):c.jsx("img",{src:r,alt:i,className:a,style:o,...l,onError:s})}function _o(){return c.jsx("section",{id:"home",className:"relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden",children:c.jsx("div",{className:"max-w-7xl mx-auto",children:c.jsxs("div",{className:"grid md:grid-cols-2 gap-12 items-center",children:[c.jsxs("div",{className:"space-y-6",children:[c.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full",children:[c.jsx(Si,{className:"w-4 h-4 text-blue-600"}),c.jsx("span",{className:"text-sm text-blue-700",children:"scikit-learn"})]}),c.jsxs("h1",{className:"text-5xl md:text-6xl font-bold text-slate-900 leading-tight",children:["scikit-learn で",c.jsx("br",{}),c.jsxs("span",{className:"bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",children:[" ","機械学習"," "]}),"を始めよう"]}),c.jsxs("p",{className:"text-xl text-slate-600",children:["シンプルで効率的なデータマイニングとデータ解析のツール。",c.jsx("br",{}),"誰でもアクセス可能で、様々な状況で再利用可能。"]}),c.jsxs("div",{className:"flex flex-col sm:flex-row gap-4",children:[c.jsxs(ge,{size:"lg",className:"bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8",children:["使い方を学ぶ",c.jsx(ri,{className:"w-5 h-5 ml-2"})]}),c.jsx(ge,{size:"lg",variant:"outline",className:"text-lg px-8",asChild:!0,children:c.jsx("a",{href:"https://github.com/yut0takagi/scikit-for-learn",target:"_blank",rel:"noopener noreferrer",children:"GitHub で見る"})})]}),c.jsx("div",{className:"gap-8 pt-8 border-t border-slate-200"})]}),c.jsxs("div",{className:"relative",children:[c.jsx("div",{className:"absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-3xl blur-3xl"}),c.jsx(un,{src:"https://images.unsplash.com/photo-1529078155058-5d716f45d604?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBkYXRhfGVufDF8fHx8MTc2OTMxNTYwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",alt:"機械学習データの可視化",className:"relative rounded-3xl shadow-2xl w-full h-auto"})]})]})})})}function ae({className:n,...e}){return c.jsx("div",{"data-slot":"card",className:K("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border",n),...e})}function Ne({className:n,...e}){return c.jsx("div",{"data-slot":"card-header",className:K("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",n),...e})}function ke({className:n,...e}){return c.jsx("h4",{"data-slot":"card-title",className:K("leading-none",n),...e})}function Zt({className:n,...e}){return c.jsx("p",{"data-slot":"card-description",className:K("text-muted-foreground",n),...e})}function le({className:n,...e}){return c.jsx("div",{"data-slot":"card-content",className:K("px-6 [&:last-child]:pb-6",n),...e})}const vo=us("inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",secondary:"border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",destructive:"border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",outline:"text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"}},defaultVariants:{variant:"default"}});function Ge({className:n,variant:e,asChild:t=!1,...s}){const r=t?ds:"span";return c.jsx(r,{"data-slot":"badge",className:K(vo({variant:e}),n),...s})}function te(n,e,{checkForDefaultPrevented:t=!0}={}){return function(r){if(n==null||n(r),t===!1||!r.defaultPrevented)return e==null?void 0:e(r)}}function fn(n,e=[]){let t=[];function s(i,o){const a=y.createContext(o),l=t.length;t=[...t,o];const d=u=>{var b;const{scope:p,children:m,...w}=u,h=((b=p==null?void 0:p[n])==null?void 0:b[l])||a,g=y.useMemo(()=>w,Object.values(w));return c.jsx(h.Provider,{value:g,children:m})};d.displayName=i+"Provider";function f(u,p){var h;const m=((h=p==null?void 0:p[n])==null?void 0:h[l])||a,w=y.useContext(m);if(w)return w;if(o!==void 0)return o;throw new Error(`\`${u}\` must be used within \`${i}\``)}return[d,f]}const r=()=>{const i=t.map(o=>y.createContext(o));return function(a){const l=(a==null?void 0:a[n])||i;return y.useMemo(()=>({[`__scope${n}`]:{...a,[n]:l}}),[a,l])}};return r.scopeName=n,[s,No(r,...e)]}function No(...n){const e=n[0];if(n.length===1)return e;const t=()=>{const s=n.map(r=>({useScope:r(),scopeName:r.scopeName}));return function(i){const o=s.reduce((a,{useScope:l,scopeName:d})=>{const u=l(i)[`__scope${d}`];return{...a,...u}},{});return y.useMemo(()=>({[`__scope${e.scopeName}`]:o}),[o])}};return t.scopeName=e.scopeName,t}function Kn(n){const e=ko(n),t=y.forwardRef((s,r)=>{const{children:i,...o}=s,a=y.Children.toArray(i),l=a.find(jo);if(l){const d=l.props.children,f=a.map(u=>u===l?y.Children.count(d)>1?y.Children.only(null):y.isValidElement(d)?d.props.children:null:u);return c.jsx(e,{...o,ref:r,children:y.isValidElement(d)?y.cloneElement(d,void 0,f):null})}return c.jsx(e,{...o,ref:r,children:i})});return t.displayName=`${n}.Slot`,t}function ko(n){const e=y.forwardRef((t,s)=>{const{children:r,...i}=t;if(y.isValidElement(r)){const o=Ao(r),a=$o(i,r.props);return r.type!==y.Fragment&&(a.ref=s?kt(s,o):o),y.cloneElement(r,a)}return y.Children.count(r)>1?y.Children.only(null):null});return e.displayName=`${n}.SlotClone`,e}var So=Symbol("radix.slottable");function jo(n){return y.isValidElement(n)&&typeof n.type=="function"&&"__radixId"in n.type&&n.type.__radixId===So}function $o(n,e){const t={...e};for(const s in e){const r=n[s],i=e[s];/^on[A-Z]/.test(s)?r&&i?t[s]=(...a)=>{const l=i(...a);return r(...a),l}:r&&(t[s]=r):s==="style"?t[s]={...r,...i}:s==="className"&&(t[s]=[r,i].filter(Boolean).join(" "))}return{...n,...t}}function Ao(n){var s,r;let e=(s=Object.getOwnPropertyDescriptor(n.props,"ref"))==null?void 0:s.get,t=e&&"isReactWarning"in e&&e.isReactWarning;return t?n.ref:(e=(r=Object.getOwnPropertyDescriptor(n,"ref"))==null?void 0:r.get,t=e&&"isReactWarning"in e&&e.isReactWarning,t?n.props.ref:n.props.ref||n.ref)}function Co(n){const e=n+"CollectionProvider",[t,s]=fn(e),[r,i]=t(e,{collectionRef:{current:null},itemMap:new Map}),o=h=>{const{scope:g,children:b}=h,x=oe.useRef(null),v=oe.useRef(new Map).current;return c.jsx(r,{scope:g,itemMap:v,collectionRef:x,children:b})};o.displayName=e;const a=n+"CollectionSlot",l=Kn(a),d=oe.forwardRef((h,g)=>{const{scope:b,children:x}=h,v=i(a,b),_=gt(g,v.collectionRef);return c.jsx(l,{ref:_,children:x})});d.displayName=a;const f=n+"CollectionItemSlot",u="data-radix-collection-item",p=Kn(f),m=oe.forwardRef((h,g)=>{const{scope:b,children:x,...v}=h,_=oe.useRef(null),k=gt(g,_),j=i(f,b);return oe.useEffect(()=>(j.itemMap.set(_,{ref:_,...v}),()=>void j.itemMap.delete(_))),c.jsx(p,{[u]:"",ref:k,children:x})});m.displayName=f;function w(h){const g=i(n+"CollectionConsumer",h);return oe.useCallback(()=>{const x=g.collectionRef.current;if(!x)return[];const v=Array.from(x.querySelectorAll(`[${u}]`));return Array.from(g.itemMap.values()).sort((j,S)=>v.indexOf(j.ref.current)-v.indexOf(S.ref.current))},[g.collectionRef,g.itemMap])}return[{Provider:o,Slot:d,ItemSlot:m},w,s]}var bt=globalThis!=null&&globalThis.document?y.useLayoutEffect:()=>{},Eo=cn[" useId ".trim().toString()]||(()=>{}),Io=0;function ys(n){const[e,t]=y.useState(Eo());return bt(()=>{t(s=>s??String(Io++))},[n]),n||(e?`radix-${e}`:"")}function To(n){const e=Lo(n),t=y.forwardRef((s,r)=>{const{children:i,...o}=s,a=y.Children.toArray(i),l=a.find(Ro);if(l){const d=l.props.children,f=a.map(u=>u===l?y.Children.count(d)>1?y.Children.only(null):y.isValidElement(d)?d.props.children:null:u);return c.jsx(e,{...o,ref:r,children:y.isValidElement(d)?y.cloneElement(d,void 0,f):null})}return c.jsx(e,{...o,ref:r,children:i})});return t.displayName=`${n}.Slot`,t}function Lo(n){const e=y.forwardRef((t,s)=>{const{children:r,...i}=t;if(y.isValidElement(r)){const o=Po(r),a=Mo(i,r.props);return r.type!==y.Fragment&&(a.ref=s?kt(s,o):o),y.cloneElement(r,a)}return y.Children.count(r)>1?y.Children.only(null):null});return e.displayName=`${n}.SlotClone`,e}var Oo=Symbol("radix.slottable");function Ro(n){return y.isValidElement(n)&&typeof n.type=="function"&&"__radixId"in n.type&&n.type.__radixId===Oo}function Mo(n,e){const t={...e};for(const s in e){const r=n[s],i=e[s];/^on[A-Z]/.test(s)?r&&i?t[s]=(...a)=>{const l=i(...a);return r(...a),l}:r&&(t[s]=r):s==="style"?t[s]={...r,...i}:s==="className"&&(t[s]=[r,i].filter(Boolean).join(" "))}return{...n,...t}}function Po(n){var s,r;let e=(s=Object.getOwnPropertyDescriptor(n.props,"ref"))==null?void 0:s.get,t=e&&"isReactWarning"in e&&e.isReactWarning;return t?n.ref:(e=(r=Object.getOwnPropertyDescriptor(n,"ref"))==null?void 0:r.get,t=e&&"isReactWarning"in e&&e.isReactWarning,t?n.props.ref:n.props.ref||n.ref)}var Bo=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],Re=Bo.reduce((n,e)=>{const t=To(`Primitive.${e}`),s=y.forwardRef((r,i)=>{const{asChild:o,...a}=r,l=o?t:e;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),c.jsx(l,{...a,ref:i})});return s.displayName=`Primitive.${e}`,{...n,[e]:s}},{});function Do(n){const e=y.useRef(n);return y.useEffect(()=>{e.current=n}),y.useMemo(()=>(...t)=>{var s;return(s=e.current)==null?void 0:s.call(e,...t)},[])}var Fo=cn[" useInsertionEffect ".trim().toString()]||bt;function bs({prop:n,defaultProp:e,onChange:t=()=>{},caller:s}){const[r,i,o]=Vo({defaultProp:e,onChange:t}),a=n!==void 0,l=a?n:r;{const f=y.useRef(n!==void 0);y.useEffect(()=>{const u=f.current;u!==a&&console.warn(`${s} is changing from ${u?"controlled":"uncontrolled"} to ${a?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),f.current=a},[a,s])}const d=y.useCallback(f=>{var u;if(a){const p=Ko(f)?f(n):f;p!==n&&((u=o.current)==null||u.call(o,p))}else i(f)},[a,n,i,o]);return[l,d]}function Vo({defaultProp:n,onChange:e}){const[t,s]=y.useState(n),r=y.useRef(t),i=y.useRef(e);return Fo(()=>{i.current=e},[e]),y.useEffect(()=>{var o;r.current!==t&&((o=i.current)==null||o.call(i,t),r.current=t)},[t,r]),[t,s,i]}function Ko(n){return typeof n=="function"}var qo=y.createContext(void 0);function ws(n){const e=y.useContext(qo);return n||e||"ltr"}var Kt="rovingFocusGroup.onEntryFocus",Xo={bubbles:!1,cancelable:!0},Qe="RovingFocusGroup",[en,xs,zo]=Co(Qe),[Uo,_s]=fn(Qe,[zo]),[Go,Wo]=Uo(Qe),vs=y.forwardRef((n,e)=>c.jsx(en.Provider,{scope:n.__scopeRovingFocusGroup,children:c.jsx(en.Slot,{scope:n.__scopeRovingFocusGroup,children:c.jsx(Ho,{...n,ref:e})})}));vs.displayName=Qe;var Ho=y.forwardRef((n,e)=>{const{__scopeRovingFocusGroup:t,orientation:s,loop:r=!1,dir:i,currentTabStopId:o,defaultCurrentTabStopId:a,onCurrentTabStopIdChange:l,onEntryFocus:d,preventScrollOnEntryFocus:f=!1,...u}=n,p=y.useRef(null),m=gt(e,p),w=ws(i),[h,g]=bs({prop:o,defaultProp:a??null,onChange:l,caller:Qe}),[b,x]=y.useState(!1),v=Do(d),_=xs(t),k=y.useRef(!1),[j,S]=y.useState(0);return y.useEffect(()=>{const N=p.current;if(N)return N.addEventListener(Kt,v),()=>N.removeEventListener(Kt,v)},[v]),c.jsx(Go,{scope:t,orientation:s,dir:w,loop:r,currentTabStopId:h,onItemFocus:y.useCallback(N=>g(N),[g]),onItemShiftTab:y.useCallback(()=>x(!0),[]),onFocusableItemAdd:y.useCallback(()=>S(N=>N+1),[]),onFocusableItemRemove:y.useCallback(()=>S(N=>N-1),[]),children:c.jsx(Re.div,{tabIndex:b||j===0?-1:0,"data-orientation":s,...u,ref:m,style:{outline:"none",...n.style},onMouseDown:te(n.onMouseDown,()=>{k.current=!0}),onFocus:te(n.onFocus,N=>{const E=!k.current;if(N.target===N.currentTarget&&E&&!b){const L=new CustomEvent(Kt,Xo);if(N.currentTarget.dispatchEvent(L),!L.defaultPrevented){const B=_().filter(z=>z.focusable),C=B.find(z=>z.active),D=B.find(z=>z.id===h),nt=[C,D,...B].filter(Boolean).map(z=>z.ref.current);Ss(nt,f)}}k.current=!1}),onBlur:te(n.onBlur,()=>x(!1))})})}),Ns="RovingFocusGroupItem",ks=y.forwardRef((n,e)=>{const{__scopeRovingFocusGroup:t,focusable:s=!0,active:r=!1,tabStopId:i,children:o,...a}=n,l=ys(),d=i||l,f=Wo(Ns,t),u=f.currentTabStopId===d,p=xs(t),{onFocusableItemAdd:m,onFocusableItemRemove:w,currentTabStopId:h}=f;return y.useEffect(()=>{if(s)return m(),()=>w()},[s,m,w]),c.jsx(en.ItemSlot,{scope:t,id:d,focusable:s,active:r,children:c.jsx(Re.span,{tabIndex:u?0:-1,"data-orientation":f.orientation,...a,ref:e,onMouseDown:te(n.onMouseDown,g=>{s?f.onItemFocus(d):g.preventDefault()}),onFocus:te(n.onFocus,()=>f.onItemFocus(d)),onKeyDown:te(n.onKeyDown,g=>{if(g.key==="Tab"&&g.shiftKey){f.onItemShiftTab();return}if(g.target!==g.currentTarget)return;const b=Qo(g,f.orientation,f.dir);if(b!==void 0){if(g.metaKey||g.ctrlKey||g.altKey||g.shiftKey)return;g.preventDefault();let v=p().filter(_=>_.focusable).map(_=>_.ref.current);if(b==="last")v.reverse();else if(b==="prev"||b==="next"){b==="prev"&&v.reverse();const _=v.indexOf(g.currentTarget);v=f.loop?Zo(v,_+1):v.slice(_+1)}setTimeout(()=>Ss(v))}}),children:typeof o=="function"?o({isCurrentTabStop:u,hasTabStop:h!=null}):o})})});ks.displayName=Ns;var Yo={ArrowLeft:"prev",ArrowUp:"prev",ArrowRight:"next",ArrowDown:"next",PageUp:"first",Home:"first",PageDown:"last",End:"last"};function Jo(n,e){return e!=="rtl"?n:n==="ArrowLeft"?"ArrowRight":n==="ArrowRight"?"ArrowLeft":n}function Qo(n,e,t){const s=Jo(n.key,t);if(!(e==="vertical"&&["ArrowLeft","ArrowRight"].includes(s))&&!(e==="horizontal"&&["ArrowUp","ArrowDown"].includes(s)))return Yo[s]}function Ss(n,e=!1){const t=document.activeElement;for(const s of n)if(s===t||(s.focus({preventScroll:e}),document.activeElement!==t))return}function Zo(n,e){return n.map((t,s)=>n[(e+s)%n.length])}var ea=vs,ta=ks;function na(n,e){return y.useReducer((t,s)=>e[t][s]??t,n)}var js=n=>{const{present:e,children:t}=n,s=sa(e),r=typeof t=="function"?t({present:s.isPresent}):y.Children.only(t),i=gt(s.ref,ra(r));return typeof t=="function"||s.isPresent?y.cloneElement(r,{ref:i}):null};js.displayName="Presence";function sa(n){const[e,t]=y.useState(),s=y.useRef(null),r=y.useRef(n),i=y.useRef("none"),o=n?"mounted":"unmounted",[a,l]=na(o,{mounted:{UNMOUNT:"unmounted",ANIMATION_OUT:"unmountSuspended"},unmountSuspended:{MOUNT:"mounted",ANIMATION_END:"unmounted"},unmounted:{MOUNT:"mounted"}});return y.useEffect(()=>{const d=st(s.current);i.current=a==="mounted"?d:"none"},[a]),bt(()=>{const d=s.current,f=r.current;if(f!==n){const p=i.current,m=st(d);n?l("MOUNT"):m==="none"||(d==null?void 0:d.display)==="none"?l("UNMOUNT"):l(f&&p!==m?"ANIMATION_OUT":"UNMOUNT"),r.current=n}},[n,l]),bt(()=>{if(e){let d;const f=e.ownerDocument.defaultView??window,u=m=>{const h=st(s.current).includes(CSS.escape(m.animationName));if(m.target===e&&h&&(l("ANIMATION_END"),!r.current)){const g=e.style.animationFillMode;e.style.animationFillMode="forwards",d=f.setTimeout(()=>{e.style.animationFillMode==="forwards"&&(e.style.animationFillMode=g)})}},p=m=>{m.target===e&&(i.current=st(s.current))};return e.addEventListener("animationstart",p),e.addEventListener("animationcancel",u),e.addEventListener("animationend",u),()=>{f.clearTimeout(d),e.removeEventListener("animationstart",p),e.removeEventListener("animationcancel",u),e.removeEventListener("animationend",u)}}else l("ANIMATION_END")},[e,l]),{isPresent:["mounted","unmountSuspended"].includes(a),ref:y.useCallback(d=>{s.current=d?getComputedStyle(d):null,t(d)},[])}}function st(n){return(n==null?void 0:n.animationName)||"none"}function ra(n){var s,r;let e=(s=Object.getOwnPropertyDescriptor(n.props,"ref"))==null?void 0:s.get,t=e&&"isReactWarning"in e&&e.isReactWarning;return t?n.ref:(e=(r=Object.getOwnPropertyDescriptor(n,"ref"))==null?void 0:r.get,t=e&&"isReactWarning"in e&&e.isReactWarning,t?n.props.ref:n.props.ref||n.ref)}var St="Tabs",[ia]=fn(St,[_s]),$s=_s(),[oa,pn]=ia(St),As=y.forwardRef((n,e)=>{const{__scopeTabs:t,value:s,onValueChange:r,defaultValue:i,orientation:o="horizontal",dir:a,activationMode:l="automatic",...d}=n,f=ws(a),[u,p]=bs({prop:s,onChange:r,defaultProp:i??"",caller:St});return c.jsx(oa,{scope:t,baseId:ys(),value:u,onValueChange:p,orientation:o,dir:f,activationMode:l,children:c.jsx(Re.div,{dir:f,"data-orientation":o,...d,ref:e})})});As.displayName=St;var Cs="TabsList",Es=y.forwardRef((n,e)=>{const{__scopeTabs:t,loop:s=!0,...r}=n,i=pn(Cs,t),o=$s(t);return c.jsx(ea,{asChild:!0,...o,orientation:i.orientation,dir:i.dir,loop:s,children:c.jsx(Re.div,{role:"tablist","aria-orientation":i.orientation,...r,ref:e})})});Es.displayName=Cs;var Is="TabsTrigger",Ts=y.forwardRef((n,e)=>{const{__scopeTabs:t,value:s,disabled:r=!1,...i}=n,o=pn(Is,t),a=$s(t),l=Os(o.baseId,s),d=Rs(o.baseId,s),f=s===o.value;return c.jsx(ta,{asChild:!0,...a,focusable:!r,active:f,children:c.jsx(Re.button,{type:"button",role:"tab","aria-selected":f,"aria-controls":d,"data-state":f?"active":"inactive","data-disabled":r?"":void 0,disabled:r,id:l,...i,ref:e,onMouseDown:te(n.onMouseDown,u=>{!r&&u.button===0&&u.ctrlKey===!1?o.onValueChange(s):u.preventDefault()}),onKeyDown:te(n.onKeyDown,u=>{[" ","Enter"].includes(u.key)&&o.onValueChange(s)}),onFocus:te(n.onFocus,()=>{const u=o.activationMode!=="manual";!f&&!r&&u&&o.onValueChange(s)})})})});Ts.displayName=Is;var Ls="TabsContent",aa=y.forwardRef((n,e)=>{const{__scopeTabs:t,value:s,forceMount:r,children:i,...o}=n,a=pn(Ls,t),l=Os(a.baseId,s),d=Rs(a.baseId,s),f=s===a.value,u=y.useRef(f);return y.useEffect(()=>{const p=requestAnimationFrame(()=>u.current=!1);return()=>cancelAnimationFrame(p)},[]),c.jsx(js,{present:r||f,children:({present:p})=>c.jsx(Re.div,{"data-state":f?"active":"inactive","data-orientation":a.orientation,role:"tabpanel","aria-labelledby":l,hidden:!p,id:d,tabIndex:0,...o,ref:e,style:{...n.style,animationDuration:u.current?"0s":void 0},children:p&&i})})});aa.displayName=Ls;function Os(n,e){return`${n}-trigger-${e}`}function Rs(n,e){return`${n}-content-${e}`}var la=As,ca=Es,da=Ts;function ua({className:n,...e}){return c.jsx(la,{"data-slot":"tabs",className:K("flex flex-col gap-2",n),...e})}function fa({className:n,...e}){return c.jsx(ca,{"data-slot":"tabs-list",className:K("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex",n),...e})}function rt({className:n,...e}){return c.jsx(da,{"data-slot":"tabs-trigger",className:K("data-[state=active]:bg-card dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",n),...e})}const pa=`---
id: bayesian-regression
title: ベイズ回帰
category: regression
description: 事前分布に基づく確率的回帰。予測の不確実性も扱える。
image: https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 10分
relatedArticles:
  - ridge-regression
  - generalized-linear-models
---

ベイズ回帰は係数に事前分布を置き、データから事後分布を推定します。予測区間や不確実性推定が可能です。

\`\`\`theory
ガウスノイズの線形モデル
$$
y\\mid X,w,\\alpha \\sim \\mathcal{N}(Xw,\\,\\alpha^{-1}I),\\qquad w\\sim\\mathcal{N}(0,\\,\\lambda^{-1}I)
$$
の下で、事後分布は閉形式
$$
S_N=(\\lambda I+\\alpha X^{\\top}X)^{-1},\\qquad m_N=\\alpha S_N X^{\\top} y,\\qquad w\\mid\\mathcal{D}\\sim\\mathcal{N}(m_N,\\,S_N).
$$
新点 $x_*$ の予測は
$$
y_*\\mid x_*,\\mathcal{D}\\sim \\mathcal{N}\\big(x_*^{\\top} m_N,\\; \\alpha^{-1} + x_*^{\\top} S_N x_*\\big)
$$
で、平均と分散が得られます。ハイパラ $\\alpha,\\lambda$ は周辺尤度の最大化（エビデンス近似）やガンマ事前を用いた Empirical Bayes で推定します。ARD では各重みに別の精度 $\\lambda_j$ を持たせ、スパース化を促します。
\`\`\`

\`\`\`when
- 予測の不確実性を扱いたい
- 事前知見をモデルに反映したい
\`\`\`

\`\`\`advantages
- 予測分布を得られる
\`\`\`

\`\`\`disadvantages
- ハイパラや事前の選択に感度
\`\`\`

\`\`\`params
- name: alpha_1
  description: 係数のガンマ事前の形状パラメータ
  default: '1e-6'
- name: alpha_2
  description: 係数のガンマ事前の尺度パラメータ
  default: '1e-6'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import BayesianRidge
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = BayesianRidge().fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="予測不確実性の推定" description="予測区間の活用">
import numpy as np
from sklearn.linear_model import BayesianRidge

model = BayesianRidge().fit(X_tr, y_tr)
y_mean, y_std = model.predict(X_te, return_std=True)
print(np.mean(y_std))
\`\`\`

\`\`\`tips
- 標準化と特徴選択で安定化
\`\`\`
`,ha=`---
id: elastic-net
title: Elastic-Net
category: regression
description: L1 と L2 を組み合わせ、スパース性と安定性を両立。
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - linear-regression
  - lasso
  - ridge-regression
---

Elastic-Net は L1 と L2 を併用し、相関のある特徴により安定な選択を促しつつスパース性も確保します。

\`\`\`theory
Elastic-Net の目的関数は
$$
\\min_{\\beta}\\; \\frac{1}{2n}\\lVert y - X\\beta\\rVert_2^2 + \\lambda\\big( (1-\\alpha)\\lVert\\beta\\rVert_1 + \\tfrac{\\alpha}{2}\\lVert\\beta\\rVert_2^2 \\big),\\quad \\alpha\\in[0,1].
$$
座標降下の更新は Ridge 項により分母が膨らみ、
$$
z_j = \\frac{1}{n}x_j^{\\top} r_{-j},\\qquad
\\beta_j \\leftarrow \\frac{\\mathcal{S}(z_j,\\lambda(1-\\alpha))}{\\tfrac{1}{n}\\lVert x_j\\rVert_2^2 + \\lambda\\alpha}.
$$
また EN は拡張データ $\\tilde X = \\begin{bmatrix}X\\\\ \\sqrt{n\\lambda\\alpha}\\,I\\end{bmatrix},\\ \\tilde y=\\begin{bmatrix}y\\\\ 0\\end{bmatrix}$ を用いた Lasso とみなせるため、相関特徴の「グルーピング効果」を示しやすくなります。
\`\`\`

\`\`\`when
- 相関が強い特徴が多い
- Lasso より安定な選択が欲しい
\`\`\`

\`\`\`advantages
- スパース性と安定性のバランス
\`\`\`

\`\`\`disadvantages
- ハイパラが増える（alpha, l1_ratio）
\`\`\`

\`\`\`params
- name: alpha
  description: 全体の正則化強度
  default: '1.0'
- name: l1_ratio
  description: L1 の比率（0=Ridge, 1=Lasso）
  default: '0.5'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import ElasticNet
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=400, n_features=80, noise=15.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = ElasticNet(alpha=0.5, l1_ratio=0.7)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="相関特徴へのロバスト化" description="相関の強い説明変数での汎化性能向上">
from sklearn.linear_model import ElasticNet
model = ElasticNet(alpha=0.3, l1_ratio=0.5).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
\`\`\`

\`\`\`tips
- alpha と l1_ratio をグリッド探索
\`\`\`
`,ma=`---
id: generalized-linear-models
title: 一般化線形モデル（GLM）
category: regression
description: 応答分布とリンク関数を指定する回帰。Poisson/Tweedie など。
image: https://images.unsplash.com/photo-1547394765-185e1e68f34e
difficulty: 中級
readTime: 12分
relatedArticles:
  - logistic-regression
  - ridge-regression
---

GLM はガウス以外の分布（ポアソン、ガンマ、Tweedie など）を仮定し、適切なリンク関数で回帰を行います。

\`\`\`theory
指数型分布族
$$
p(y\\mid\\theta,\\phi)=\\exp\\left\\{\\frac{y\\theta-b(\\theta)}{a(\\phi)} + c(y,\\phi)\\right\\}
$$
で $\\mu=\\mathbb{E}[Y]=b'(\\theta)$。GLM はリンク $g(\\mu)=\\eta=X\\beta$ を仮定します。最尤は反復再重み付け最小二乗（IRLS）で解き、更新は
$$
\\beta^{(t+1)} = (X^{\\top} W X)^{-1} X^{\\top} W z,
$$
$$
W = \\operatorname{diag}\\Big( \\frac{(\\partial\\mu/\\partial\\eta)^2}{\\operatorname{Var}(Y)} \\Big),\\qquad
z = \\eta + (y-\\mu)\\,\\frac{\\partial\\eta}{\\partial\\mu}.
$$
ポアソン回帰では $\\operatorname{Var}(Y)=\\mu,\\ g(\\mu)=\\log\\mu$、ロジスティック回帰ではベルヌーイ分布とロジットリンクになります。モデル比較には逸脱度（deviance）
$$
D=2\\sum_i\\big(\\ell(y_i;y_i) - \\ell(y_i;\\hat\\mu_i)\\big)
$$
を用います。
\`\`\`

\`\`\`when
- カウントデータ（Poisson）や正の連続値（Gamma）
- ゼロ膨張や歪度の大きな応答
\`\`\`

\`\`\`advantages
- 分布に応じたロスで適合
\`\`\`

\`\`\`disadvantages
- 分布・リンクの選択が重要
\`\`\`

\`\`\`params
- name: power
  description: Tweedie のパワー（1=Poisson, 2=Gamma など）
  default: '1.5'
- name: alpha
  description: 正則化強度（TweedieRegressor）
  default: '0.0'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import PoissonRegressor
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression
import numpy as np

# ダミーデータ（正の値へシフト）
X, y = make_regression(n_samples=400, n_features=10, noise=10.0, random_state=0)
y = np.abs(y) + 1.0
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = PoissonRegressor(alpha=0.0, max_iter=1000)
model.fit(X_tr, y_tr)
print(model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="カウントデータの回帰" description="イベント回数などの予測">
from sklearn.linear_model import PoissonRegressor
model = PoissonRegressor(max_iter=2000).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
\`\`\`

\`\`\`tips
- 応答のスケールやゼロの扱いに注意
\`\`\`
`,ga=`---
id: lars-lasso
title: LARS Lasso
category: regression
description: LARS アルゴリズムで Lasso 解を効率に近似。
image: https://images.unsplash.com/photo-1547082299-de196ea013d6
difficulty: 上級
readTime: 10分
relatedArticles:
  - least-angle-regression
  - lasso
---

LARS Lasso は LARS を用いて Lasso の経路を効率的に辿ります。大規模・高次元で有効です。

\`\`\`theory
LARS を基盤に、係数が 0 になる交点で変数をドロップすることで Lasso の KKT を満たす経路を辿ります。Lasso の目的
$$
\\min_{\\beta}\\; \\tfrac{1}{2n}\\lVert y-X\\beta\\rVert_2^2 + \\lambda\\lVert\\beta\\rVert_1
$$
に対し、正則化経路 $\\beta(\\lambda)$ は折れ線で、折点は活性集合の変化点に一致します。LARS-Lasso はこれを解析的ステップで追跡し、全経路を $\\mathcal{O}(p^2\\min\\{n,p\\})$ 程度で計算します。
\`\`\`

\`\`\`when
- 高次元・大規模データ
\`\`\`

\`\`\`advantages
- Lasso 解の効率的近似
\`\`\`

\`\`\`disadvantages
- 実務では他の正則化法が安定な場合も
\`\`\`

\`\`\`params
- name: alpha
  description: 正則化強度
  default: '1.0'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import LassoLars
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=300, n_features=200, n_informative=10, noise=10.0, random_state=0)
model = LassoLars(alpha=0.1).fit(X, y)
print(model.score(X, y))
\`\`\`

\`\`\`practical-example title="高次元の効率学習" description="Lasso を高速に">
from sklearn.linear_model import LassoLars
model = LassoLars(alpha=0.05).fit(X, y)
print(model.coef_[:5])
\`\`\`

\`\`\`tips
- スケーリングしてから学習
\`\`\`
`,ya=`---
id: lasso
title: Lasso（L1 正則化）
category: regression
description: L1 正則化によりスパースな解を得て特徴量選択を同時に行う。
image: https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - linear-regression
  - ridge-regression
  - elastic-net
---

Lasso は L1 正則化で不要な係数を 0 にし、モデルの解釈性を高めます。高次元・スパースな問題で有効です。

\`\`\`theory
Lasso は二乗誤差に L1 罰則を加えた凸最適化です。
$$
\\min_{\\beta}\\; \\frac{1}{2n}\\,\\lVert y - X\\beta\\rVert_2^2 + \\lambda\\,\\lVert\\beta\\rVert_1
$$
KKT（最適性）条件は
$$
\\frac{1}{n}X^{\\top}(y - X\\hat\\beta) \\in \\lambda\\,\\partial\\lVert\\hat\\beta\\rVert_1,
\\qquad
\\partial\\lVert\\beta\\rVert_1 = \\{ s\\in\\mathbb{R}^p: s_j = \\operatorname{sign}(\\beta_j)\\ (\\beta_j\\neq0),\\; s_j\\in[-1,1]\\ (\\beta_j=0)\\}.
$$

座標降下（1変数ずつ最適化）では、残差 $r_{-j}=y-\\sum_{k\\neq j}x_k\\beta_k$ を用いて
$$
z_j = \\frac{1}{n}x_j^{\\top} r_{-j},\\qquad
\\beta_j \\leftarrow \\frac{\\mathcal{S}(z_j,\\lambda)}{\\frac{1}{n}\\lVert x_j\\rVert_2^2},
\\quad
\\mathcal{S}(z,\\lambda)=\\operatorname{sign}(z)\\,\\max(|z|-\\lambda,\\,0)
$$
というソフトしきい値（soft-thresholding）更新になります。

ベイズ的には、$\\beta_j\\overset{\\text{i.i.d.}}\\sim\\operatorname{Laplace}(0,\\,b)$ の事前分布を置いた MAP 推定に対応し、$\\lambda\\propto 1/b$ と解釈できます。
\`\`\`

\`\`\`when
- 特徴量選択を同時に行いたい
- 高次元・スパースな特徴
\`\`\`

\`\`\`advantages
- 係数が 0 になり、解釈性が高い
\`\`\`

\`\`\`disadvantages
- 相関の強い特徴ではどれか一部だけ選ばれやすい
\`\`\`

\`\`\`params
- name: alpha
  description: 正則化強度（大きいほど係数がより 0 に）
  default: '1.0'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import Lasso
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=500, n_features=100, n_informative=10, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = Lasso(alpha=0.1)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="スパース回帰" description="重要特徴量の抽出と予測">
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Lasso

pipe = make_pipeline(StandardScaler(), Lasso(alpha=0.1))
pipe.fit(X_tr, y_tr)
print(pipe.score(X_te, y_te))
\`\`\`

\`\`\`tips
- スケーリング後に alpha を探索
\`\`\`
`,ba=`---
id: least-angle-regression
title: Least Angle Regression (LAR)
category: regression
description: 特徴を段階的に追加する軽量な回帰。Lasso との関連も深い。
image: https://images.unsplash.com/photo-1499540633125-484965b60031?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 10分
relatedArticles:
  - lars-lasso
  - lasso
---

LAR は特徴量を段階的に追加し、Lasso と近い経路をたどるアルゴリズムです。高次元で計算効率に優れます。

\`\`\`theory
LAR は以下を繰り返す逐次法です：
1) 残差 $r=y-X\\beta$ と最も相関が大きい特徴 $j^*=\\operatorname{argmax}_j |x_j^{\\top} r|$ を選択し、活性集合 $A$ に追加。
2) $A$ の列空間で等角方向 $u_A = X_A w$ に沿って $\\beta_A$ を連続的に増加。ここで
$$
w = \\frac{(X_A^{\\top}X_A)^{-1} \\mathbf{1}}{\\sqrt{\\mathbf{1}^{\\top} (X_A^{\\top}X_A)^{-1} \\mathbf{1}}},\\qquad u_A = X_A w,
$$
は $X_A$ の各列と等しい角度をなす方向（equiangular）です。
3) 新たな特徴の相関が現在の相関に追いつく、または（Lasso 版では）ある係数が 0 に戻るまでステップし、イベントが起きたら $A$ を更新。

LARS-Lasso は上記に「係数が 0 を横切ったら変数を集合から除外」の規則を加え、Lasso の正則化経路（$\\lambda$に対する解の折れ線軌道）を効率に辿ります。
\`\`\`

\`\`\`when
- 高次元・スパースで段階的選択を見たい
\`\`\`

\`\`\`advantages
- 計算効率が高い
\`\`\`

\`\`\`disadvantages
- 実運用では Elastic-Net 等がより堅牢なことも
\`\`\`

\`\`\`params
- name: n_nonzero_coefs
  description: 係数が 0 でない数の上限
  default: '500'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import Lars
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=200, n_features=100, n_informative=10, noise=10.0, random_state=0)
model = Lars(n_nonzero_coefs=10).fit(X, y)
print(model.coef_[:5])
\`\`\`

\`\`\`practical-example title="段階的特徴選択" description="解釈を重視した特徴選択">
from sklearn.linear_model import Lars
model = Lars(n_nonzero_coefs=15).fit(X, y)
important = (model.coef_ != 0).nonzero()[0]
print('selected:', len(important))
\`\`\`

\`\`\`tips
- スケーリングと正規化で安定性を向上
\`\`\`
`,wa=`---
id: linear-regression
title: 線形回帰 (Ordinary Least Squares)
category: regression
description: データの線形な関係をモデル化。残差平方和を最小化する最も基本的な回帰アルゴリズム。
image: https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&w=2356&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D
difficulty: 初級
readTime: 5分
relatedArticles:
  - ridge-regression
  - lasso
  - elastic-net
---

線形回帰（普通最小二乗法: OLS）は、説明変数と目的変数の間に線形な関係を仮定し、誤差の二乗和を最小にするようにパラメータを推定します。

\`\`\`theory
線形回帰モデルは以下のように表されます。
$$
\\hat{y}(w, x) = w_0 + w_1 x_1 + \\dots + w_p x_p
$$
scikit-learn の  LinearRegression  は、以下の残差平方和（RSS）を最小化する係数 $w = (w_1, \\dots, w_p)$ を適合させます。
$$
\\min_{w} \\lVert Xw - y \\rVert_2^2
$$

この手法は解が解析的に求まり、以下の正規方程式によって得られます。
$$
\\hat{w} = (X^\\top X)^{-1} X^\\top y
$$
ただし、特徴量間に強い相関（多重共線性）がある場合、$X^\\top X$ が特異行列に近くなり、解が不安定になる可能性があります。
\`\`\`

\`\`\`when
- 特徴量とターゲットに直線的な関係が期待できるとき
- モデルの解釈性を最優先したいとき（係数の意味が明確）
- ベースラインとしてのシンプルなモデルが必要なとき
\`\`\`

\`\`\`advantages
- 計算負荷が非常に低く、高速
- ハイパーパラメータの調整がほぼ不要
- 係数の値から各特徴量の影響度を直接解釈できる
\`\`\`

\`\`\`disadvantages
- 外れ値の影響を強く受けやすい
- 特徴量間の相関（多重共線性）に弱い
- 非線形な関係を捉えるには特徴量エンジニアリング（多項式特徴量など）が必要
\`\`\`

\`\`\`params
- name: fit_intercept
  description: 切片（$w_0$）を計算するかどうか。
  default: 'true'
- name: copy_X
  description: True の場合、X は上書きされずにコピーされる。
  default: 'true'
- name: n_jobs
  description: 計算に使用する CPU コア数。-1 で全コア使用。
  default: 'None'
- name: positive
  description: True に設定すると、係数がすべて正になるように強制する。
  default: 'false'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import LinearRegression
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

# データの生成
X, y = make_regression(n_samples=100, n_features=1, noise=10, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# モデルの学習
model = LinearRegression()
model.fit(X_train, y_train)

# 予測と評価
score = model.score(X_test, y_test)
print(f"R^2 Score: {score:.4f}")
print(f"Coefficients: {model.coef_}")
print(f"Intercept: {model.intercept_}")
\`\`\`

\`\`\`practical-example title="多項式回帰への拡張" description="線形モデルを用いて非線形な関係を捉える方法">
from sklearn.preprocessing import PolynomialFeatures
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import LinearRegression

# 2次の多項式特徴量を追加して線形回帰を適用
model = make_pipeline(PolynomialFeatures(degree=2), LinearRegression())
model.fit(X_train, y_train)

print(f"Polynomial R^2 Score: {model.score(X_test, y_test):.4f}")
\`\`\`

\`\`\`tips
- 多重共線性がある場合は、Ridge 回帰などの正則化手法を検討してください。
- 事前にデータの散布図を確認し、線形性の仮定が妥当かチェックしましょう。
- 標準化（StandardScaler）は OLS 自体の精度には影響しませんが、係数の比較を容易にするために推奨されます。
\`\`\`

`,xa=`---
id: logistic-regression
title: ロジスティック回帰
category: classification
description: 二値分類の基本となるアルゴリズム。シンプルで解釈しやすい。
image: https://images.unsplash.com/photo-1666537072157-440346cea066?auto=format&fit=crop&w=1080&q=80
difficulty: 初級
readTime: 10分
relatedArticles:
  - linear-regression
  - svm
  - random-forest
---

データが概ね線形分離でき、確率的なスコアが欲しいときに有効です。モデル係数の解釈もしやすく、ベースラインとしても優秀です。

\`\`\`theory
ロジスティック回帰はベルヌーイ分布を仮定した一般化線形モデル (GLM) で、リンク関数にロジットを用います。

二値ラベル $y\\in\\{0,1\\}$、特徴量ベクトル $x\\in\\mathbb{R}^p$ に対し、
$$
P(y=1\\mid x)=\\sigma(\\eta),\\quad \\eta = x^\\top\\beta + \\beta_0,\\quad \\sigma(t)=\\frac{1}{1+e^{-t}}
$$

対数尤度は $N$ サンプルで
$$
\\ell(\\beta,\\beta_0)=\\sum_{i=1}^N \\Big\\{ y_i\\log\\sigma(\\eta_i) + (1-y_i)\\log(1-\\sigma(\\eta_i)) \\Big\\}
$$
であり、負の対数尤度（ロジスティック損失）を最小化します。
$$
\\mathcal{L}(\\beta,\\beta_0) = -\\ell(\\beta,\\beta_0) = \\sum_{i=1}^N \\log\\big(1+e^{-y_i( x_i^\\top\\beta + \\beta_0)}\\big)
$$

正則化（例えば L2）を加えると、
$$
\\min_{\\beta,\\beta_0} \\; \\mathcal{L}(\\beta,\\beta_0) + \\frac{\\lambda}{2}\\,\\lVert\\beta\\rVert_2^2.
$$
これは $\\beta\\sim\\mathcal{N}(0,\\,\\tfrac{1}{\\lambda}I)$ のガウス事前を置いた MAP 推定に対応します（ベイズ的解釈）。

最尤推定は凸最適化であり、勾配とヘッセ行列は
$$
\\nabla\\mathcal{L}=X^\\top(\\hat p - y),\\qquad H=X^\\top W X\\quad (W=\\mathrm{diag}(\\hat p_i(1-\\hat p_i)))
$$
で与えられ、ニュートン法や LBFGS, SAG/SAGA などで解きます。
\`\`\`

\`\`\`when
- 二値分類問題（スパム判定、離反予測など）
- 確率出力が必要な場合
- モデルの解釈性が重要な場合
\`\`\`

\`\`\`advantages
- シンプルで高速
- 係数から特徴量の重要度を解釈できる
- 正則化が容易（L1/L2）
\`\`\`

\`\`\`disadvantages
- 非線形な境界は苦手
- 外れ値の影響を受けやすい
\`\`\`

\`\`\`params
- name: penalty
  description: 正則化の種類。'l1' | 'l2' | 'elasticnet' | 'none'
  default: 'l2'
- name: C
  description: 正則化の強さの逆数。小さいほど強い
  default: '1.0'
- name: max_iter
  description: 反復の最大回数
  default: '100'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

iris = load_iris()
X = iris.data[iris.target != 2]
y = iris.target[iris.target != 2]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

model = LogisticRegression(random_state=42)
model.fit(X_train, y_train)
print('acc:', accuracy_score(y_test, model.predict(X_test)))
\`\`\`

\`\`\`practical-example title="顧客離反予測システム" description="銀行の顧客が解約するかを予測します。"
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

df = pd.DataFrame({
  'age': [25,45,35,50,23,40,55,30],
  'balance': [5e4,1.2e5,8e4,1.5e5,3e4,1e5,2e5,6e4],
  'tenure': [2,10,5,15,1,8,20,3],
  'products': [1,3,2,4,1,2,3,1],
  'churn': [1,0,0,0,1,0,0,1]
})
X = df.drop('churn', axis=1)
y = df['churn']
scaler = StandardScaler()
X_train, X_test, y_train, y_test = train_test_split(scaler.fit_transform(X), y, test_size=0.25, random_state=42)
model = LogisticRegression().fit(X_train, y_train)
print('score:', model.score(X_test, y_test))
\`\`\`

\`\`\`tips
- 特徴量のスケール差が大きい場合は標準化
- 不均衡データでは class_weight='balanced' を検討
\`\`\`
`,_a=`---
id: multi-task-elastic-net
title: マルチタスク Elastic-Net
category: regression
description: 複数ターゲットを同時に学習し、共通特徴を安定選択。
image: https://images.unsplash.com/photo-1472289065668-ce650ac443d2?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 9分
relatedArticles:
  - multi-task-lasso
  - elastic-net
---

L1 と L2 の併用で、タスク横断のスパース性と安定性を両立します。

\`\`\`theory
マルチタスク Elastic-Net は
$$
\\min_{B}\\; \\frac{1}{2n}\\lVert Y - X B\\rVert_F^2 + \\lambda\\Big( (1-\\alpha)\\sum_{j=1}^p \\lVert B_{j\\,\\bullet}\\rVert_2 + \\tfrac{\\alpha}{2}\\lVert B\\rVert_F^2 \\Big).
$$
$\\ell_{2,1}$ による共同スパース性に加え、Frobenius ノルムで安定化します。ブロック座標降下の更新は
$$
z_j = \\tfrac{1}{n}X_j^{\\top}R,\\qquad
B_{j\\,\\bullet} \\leftarrow \\frac{\\Big(1 - \\tfrac{\\lambda(1-\\alpha)}{\\lVert z_j\\rVert_2}\\Big)_+}{\\tfrac{1}{n}\\lVert X_j\\rVert_2^2 + \\lambda\\alpha}\\; z_j.
$$
\`\`\`

\`\`\`when
- マルチ出力で相関がある
- スパースかつ安定な選択
\`\`\`

\`\`\`advantages
- タスク間で共有される重要特徴を安定に抽出
\`\`\`

\`\`\`disadvantages
- ハイパラが増える
\`\`\`

\`\`\`params
- name: alpha
  description: 正則化強度
  default: '1.0'
- name: l1_ratio
  description: L1 比率
  default: '0.5'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import MultiTaskElasticNet
from sklearn.datasets import make_regression
from sklearn.model_selection import train_test_split

X, y = make_regression(n_samples=400, n_features=40, n_targets=2, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = MultiTaskElasticNet(alpha=0.5, l1_ratio=0.5)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="共通特徴の抽出" description="マルチ指標の同時予測">
from sklearn.linear_model import MultiTaskElasticNet
model = MultiTaskElasticNet(alpha=0.2, l1_ratio=0.7).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
\`\`\`

\`\`\`tips
- 標準化してからチューニング
\`\`\`
`,va=`---
id: multi-task-lasso
title: マルチタスク Lasso
category: regression
description: 複数ターゲットを同時に学習し、共通のスパース構造を促進。
image: https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1080&q=80
difficulty: 中級
readTime: 8分
relatedArticles:
  - lasso
  - multi-task-elastic-net
---

複数の出力変数を同時に回帰し、タスク間で共有される有用特徴を選択します。

\`\`\`theory
入力 $X\\in\\mathbb{R}^{n\\times p}$、出力 $Y\\in\\mathbb{R}^{n\\times K}$、係数行列 $B\\in\\mathbb{R}^{p\\times K}$ とすると、マルチタスク Lasso は
$$
\\min_{B}\\; \\frac{1}{2n}\\lVert Y - X B\\rVert_F^2 + \\lambda\\sum_{j=1}^p \\lVert B_{j\\,\\bullet}\\rVert_2
$$
であり、行（特徴）ごとの $\\ell_{2,1}$ ノルムにより「行方向の共同スパース性」を促します。

ブロック座標降下の更新は、$z_j = \\tfrac{1}{n}X_j^{\\top}R\\in\\mathbb{R}^{1\\times K}$ に対し、
$$
B_{j\\,\\bullet} \\leftarrow \\begin{cases}
\\displaystyle \\Big(1 - \\frac{\\lambda}{\\lVert z_j\\rVert_2}\\Big)_+ \\frac{z_j}{\\tfrac{1}{n}\\lVert X_j\\rVert_2^2}, & z_j\\neq 0,\\\\[8pt]
0, & z_j=0.
\\end{cases}
$$
これはベクトル版のソフトしきい値（group soft-thresholding）です。
\`\`\`

\`\`\`when
- 複数ターゲットが相関
- 共有される特徴を抽出したい
\`\`\`

\`\`\`advantages
- タスク横断の特徴選択
\`\`\`

\`\`\`disadvantages
- 単一タスクよりハイパラ調整が難しい
\`\`\`

\`\`\`params
- name: alpha
  description: 正則化強度
  default: '1.0'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import MultiTaskLasso
from sklearn.model_selection import train_test_split
from sklearn.datasets import make_regression
import numpy as np

X, y = make_regression(n_samples=500, n_features=50, n_targets=2, noise=10.0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = MultiTaskLasso(alpha=0.1)
model.fit(X_tr, y_tr)
print('R^2 (target 0):', model.score(X_te, y_te[:,0]))
\`\`\`

\`\`\`practical-example title="マルチ出力の同時予測" description="関連する2つの数値を同時予測">
from sklearn.linear_model import MultiTaskLasso
model = MultiTaskLasso(alpha=0.1).fit(X_tr, y_tr)
print(model.score(X_te, y_te))
\`\`\`

\`\`\`tips
- 特徴量の標準化は必須
\`\`\`
`,Na=`---
id: orthogonal-matching-pursuit
title: Orthogonal Matching Pursuit (OMP)
category: regression
description: 貪欲法でスパース解を求める回帰。高速に重要特徴を選択。
image: https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1080&q=80
difficulty: 上級
readTime: 8分
relatedArticles:
  - lasso
  - least-angle-regression
---

OMP は貪欲に特徴を追加し、選択済み特徴に直交化して係数を推定します。高速かつ解釈しやすいスパース回帰です。

\`\`\`theory
初期化 $r^{(0)}=y,\\ S^{(0)}=\\emptyset$。反復 $t=0,1,\\dots$ で
$$
j^* = \\operatorname{argmax}_{j\\notin S^{(t)}}\\; |x_j^{\\top} r^{(t)}|,\\qquad S^{(t+1)}=S^{(t)}\\cup\\{j^*\\}
$$
係数は部分最小二乗
$$
\\beta_{S^{(t+1)}} = \\operatorname*{argmin}_{\\gamma}\\; \\lVert y - X_{S^{(t+1)}}\\gamma\\rVert_2^2 = (X_{S}^{\\top}X_{S})^{-1}X_{S}^{\\top}y
$$
で更新し、残差 $r^{(t+1)}=y-X\\beta$。所定の非ゼロ数や残差しきい値で停止します。$\\ell_0$ 制約付き最小二乗の貪欲近似であり、相互干渉の少ない（低コヒーレンス）設計行列で良い復元特性が知られています。
\`\`\`

\`\`\`when
- スパース解が欲しい
- 高速な前進選択が必要
\`\`\`

\`\`\`advantages
- 計算効率が高い
- 解釈しやすい
\`\`\`

\`\`\`disadvantages
- 貪欲法ゆえに最適とは限らない
\`\`\`

\`\`\`params
- name: n_nonzero_coefs
  description: 非ゼロ係数の上限
  default: 'None'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import OrthogonalMatchingPursuit
from sklearn.datasets import make_regression

X, y = make_regression(n_samples=200, n_features=100, n_informative=10, noise=10.0, random_state=0)
model = OrthogonalMatchingPursuit(n_nonzero_coefs=10).fit(X, y)
print((model.coef_ != 0).sum())
\`\`\`

\`\`\`practical-example title="重要特徴選択" description="OMPで情報のある特徴を抽出">
from sklearn.linear_model import OrthogonalMatchingPursuit
model = OrthogonalMatchingPursuit(n_nonzero_coefs=12).fit(X, y)
print('selected:', (model.coef_ != 0).sum())
\`\`\`

\`\`\`tips
- スケーリングを行い、ノイズを抑える
\`\`\`
`,ka=`---
id: ridge-regression
title: Ridge 回帰と分類
category: regression
description: L2 正則化で過学習を抑制。回帰は Ridge、分類は RidgeClassifier。
image: https://images.unsplash.com/photo-1517148815978-75f6acaaf32c?auto=format&fit=crop&w=1080&q=80
difficulty: 初級
readTime: 8分
relatedArticles:
  - linear-regression
  - lasso
  - elastic-net
  - logistic-regression
---

Ridge は L2 正則化により係数を縮小し、過学習を抑えつつ安定した予測を実現します。多重共線性に強く、ベースラインとして有用です。

\`\`\`theory
Ridge 回帰は二乗誤差に L2 正則化を加えた目的を最小化します。
$$
\\min_{\\beta}\\; \\frac{1}{2}\\lVert y - X\\beta\\rVert_2^2 + \\frac{\\lambda}{2}\\lVert\\beta\\rVert_2^2
$$
閉形式解は
$$
\\hat\\beta = (X^\\top X + \\lambda I)^{-1}X^\\top y.
$$
これは $\\beta\\sim\\mathcal{N}(0,\\,\\tfrac{1}{\\lambda}I)$ を事前とするベイズ線形回帰の MAP 解でもあります。

バイアス–バリアンスの観点では、$\\lambda$ を増やすと分散が減り、バイアスが増加します。多重共線性（$X^\\top X$ の条件数が大きい）に対して安定化効果があります。
\`\`\`

\`\`\`when
- 特徴量が多く相関が強い
- 過学習を抑えたい
- 係数の大きさを抑制したい
\`\`\`

\`\`\`advantages
- 計算が高速で安定
- 多重共線性に強い
- ハイパラが少なく扱いやすい
\`\`\`

\`\`\`disadvantages
- 重要特徴量の厳密なスパース化はできない（0になりにくい）
\`\`\`

\`\`\`params
- name: alpha
  description: 正則化強度（大きいほど係数を強く縮小）
  default: '1.0'
- name: fit_intercept
  description: 切片を推定するか
  default: 'true'
\`\`\`

\`\`\`code-example
from sklearn.linear_model import Ridge, RidgeClassifier
from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split

X, y = load_diabetes(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, random_state=0)

model = Ridge(alpha=1.0)
model.fit(X_tr, y_tr)
print('R^2:', model.score(X_te, y_te))
\`\`\`

\`\`\`practical-example title="数値予測の安定化" description="多重共線性がある回帰データでの安定な予測">
from sklearn.linear_model import Ridge
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

pipe = make_pipeline(StandardScaler(), Ridge(alpha=1.0))
pipe.fit(X_tr, y_tr)
print(pipe.score(X_te, y_te))
\`\`\`

\`\`\`tips
- 特徴量のスケールは標準化で整える
- alpha は対数スケールで探索
\`\`\`
`,hn=Symbol.for("yaml.alias"),tn=Symbol.for("yaml.document"),de=Symbol.for("yaml.map"),Ms=Symbol.for("yaml.pair"),J=Symbol.for("yaml.scalar"),Me=Symbol.for("yaml.seq"),G=Symbol.for("yaml.node.type"),fe=n=>!!n&&typeof n=="object"&&n[G]===hn,be=n=>!!n&&typeof n=="object"&&n[G]===tn,Pe=n=>!!n&&typeof n=="object"&&n[G]===de,O=n=>!!n&&typeof n=="object"&&n[G]===Ms,I=n=>!!n&&typeof n=="object"&&n[G]===J,Be=n=>!!n&&typeof n=="object"&&n[G]===Me;function R(n){if(n&&typeof n=="object")switch(n[G]){case de:case Me:return!0}return!1}function M(n){if(n&&typeof n=="object")switch(n[G]){case hn:case de:case J:case Me:return!0}return!1}const Ps=n=>(I(n)||R(n))&&!!n.anchor,q=Symbol("break visit"),Bs=Symbol("skip children"),Y=Symbol("remove node");function we(n,e){const t=Ds(e);be(n)?Se(null,n.contents,t,Object.freeze([n]))===Y&&(n.contents=null):Se(null,n,t,Object.freeze([]))}we.BREAK=q;we.SKIP=Bs;we.REMOVE=Y;function Se(n,e,t,s){const r=Fs(n,e,t,s);if(M(r)||O(r))return Vs(n,s,r),Se(n,r,t,s);if(typeof r!="symbol"){if(R(e)){s=Object.freeze(s.concat(e));for(let i=0;i<e.items.length;++i){const o=Se(i,e.items[i],t,s);if(typeof o=="number")i=o-1;else{if(o===q)return q;o===Y&&(e.items.splice(i,1),i-=1)}}}else if(O(e)){s=Object.freeze(s.concat(e));const i=Se("key",e.key,t,s);if(i===q)return q;i===Y&&(e.key=null);const o=Se("value",e.value,t,s);if(o===q)return q;o===Y&&(e.value=null)}}return r}async function jt(n,e){const t=Ds(e);be(n)?await je(null,n.contents,t,Object.freeze([n]))===Y&&(n.contents=null):await je(null,n,t,Object.freeze([]))}jt.BREAK=q;jt.SKIP=Bs;jt.REMOVE=Y;async function je(n,e,t,s){const r=await Fs(n,e,t,s);if(M(r)||O(r))return Vs(n,s,r),je(n,r,t,s);if(typeof r!="symbol"){if(R(e)){s=Object.freeze(s.concat(e));for(let i=0;i<e.items.length;++i){const o=await je(i,e.items[i],t,s);if(typeof o=="number")i=o-1;else{if(o===q)return q;o===Y&&(e.items.splice(i,1),i-=1)}}}else if(O(e)){s=Object.freeze(s.concat(e));const i=await je("key",e.key,t,s);if(i===q)return q;i===Y&&(e.key=null);const o=await je("value",e.value,t,s);if(o===q)return q;o===Y&&(e.value=null)}}return r}function Ds(n){return typeof n=="object"&&(n.Collection||n.Node||n.Value)?Object.assign({Alias:n.Node,Map:n.Node,Scalar:n.Node,Seq:n.Node},n.Value&&{Map:n.Value,Scalar:n.Value,Seq:n.Value},n.Collection&&{Map:n.Collection,Seq:n.Collection},n):n}function Fs(n,e,t,s){var r,i,o,a,l;if(typeof t=="function")return t(n,e,s);if(Pe(e))return(r=t.Map)==null?void 0:r.call(t,n,e,s);if(Be(e))return(i=t.Seq)==null?void 0:i.call(t,n,e,s);if(O(e))return(o=t.Pair)==null?void 0:o.call(t,n,e,s);if(I(e))return(a=t.Scalar)==null?void 0:a.call(t,n,e,s);if(fe(e))return(l=t.Alias)==null?void 0:l.call(t,n,e,s)}function Vs(n,e,t){const s=e[e.length-1];if(R(s))s.items[n]=t;else if(O(s))n==="key"?s.key=t:s.value=t;else if(be(s))s.contents=t;else{const r=fe(s)?"alias":"scalar";throw new Error(`Cannot replace node with ${r} parent`)}}const Sa={"!":"%21",",":"%2C","[":"%5B","]":"%5D","{":"%7B","}":"%7D"},ja=n=>n.replace(/[!,[\]{}]/g,e=>Sa[e]);class V{constructor(e,t){this.docStart=null,this.docEnd=!1,this.yaml=Object.assign({},V.defaultYaml,e),this.tags=Object.assign({},V.defaultTags,t)}clone(){const e=new V(this.yaml,this.tags);return e.docStart=this.docStart,e}atDocument(){const e=new V(this.yaml,this.tags);switch(this.yaml.version){case"1.1":this.atNextDocument=!0;break;case"1.2":this.atNextDocument=!1,this.yaml={explicit:V.defaultYaml.explicit,version:"1.2"},this.tags=Object.assign({},V.defaultTags);break}return e}add(e,t){this.atNextDocument&&(this.yaml={explicit:V.defaultYaml.explicit,version:"1.1"},this.tags=Object.assign({},V.defaultTags),this.atNextDocument=!1);const s=e.trim().split(/[ \t]+/),r=s.shift();switch(r){case"%TAG":{if(s.length!==2&&(t(0,"%TAG directive should contain exactly two parts"),s.length<2))return!1;const[i,o]=s;return this.tags[i]=o,!0}case"%YAML":{if(this.yaml.explicit=!0,s.length!==1)return t(0,"%YAML directive should contain exactly one part"),!1;const[i]=s;if(i==="1.1"||i==="1.2")return this.yaml.version=i,!0;{const o=/^\d+\.\d+$/.test(i);return t(6,`Unsupported YAML version ${i}`,o),!1}}default:return t(0,`Unknown directive ${r}`,!0),!1}}tagName(e,t){if(e==="!")return"!";if(e[0]!=="!")return t(`Not a valid tag: ${e}`),null;if(e[1]==="<"){const o=e.slice(2,-1);return o==="!"||o==="!!"?(t(`Verbatim tags aren't resolved, so ${e} is invalid.`),null):(e[e.length-1]!==">"&&t("Verbatim tags must end with a >"),o)}const[,s,r]=e.match(/^(.*!)([^!]*)$/s);r||t(`The ${e} tag has no suffix`);const i=this.tags[s];if(i)try{return i+decodeURIComponent(r)}catch(o){return t(String(o)),null}return s==="!"?e:(t(`Could not resolve tag: ${e}`),null)}tagString(e){for(const[t,s]of Object.entries(this.tags))if(e.startsWith(s))return t+ja(e.substring(s.length));return e[0]==="!"?e:`!<${e}>`}toString(e){const t=this.yaml.explicit?[`%YAML ${this.yaml.version||"1.2"}`]:[],s=Object.entries(this.tags);let r;if(e&&s.length>0&&M(e.contents)){const i={};we(e.contents,(o,a)=>{M(a)&&a.tag&&(i[a.tag]=!0)}),r=Object.keys(i)}else r=[];for(const[i,o]of s)i==="!!"&&o==="tag:yaml.org,2002:"||(!e||r.some(a=>a.startsWith(o)))&&t.push(`%TAG ${i} ${o}`);return t.join(`
`)}}V.defaultYaml={explicit:!1,version:"1.2"};V.defaultTags={"!!":"tag:yaml.org,2002:"};function Ks(n){if(/[\x00-\x19\s,[\]{}]/.test(n)){const t=`Anchor must not contain whitespace or control characters: ${JSON.stringify(n)}`;throw new Error(t)}return!0}function qs(n){const e=new Set;return we(n,{Value(t,s){s.anchor&&e.add(s.anchor)}}),e}function Xs(n,e){for(let t=1;;++t){const s=`${n}${t}`;if(!e.has(s))return s}}function $a(n,e){const t=[],s=new Map;let r=null;return{onAnchor:i=>{t.push(i),r??(r=qs(n));const o=Xs(e,r);return r.add(o),o},setAnchors:()=>{for(const i of t){const o=s.get(i);if(typeof o=="object"&&o.anchor&&(I(o.node)||R(o.node)))o.node.anchor=o.anchor;else{const a=new Error("Failed to resolve repeated object (this should not happen)");throw a.source=i,a}}},sourceObjects:s}}function $e(n,e,t,s){if(s&&typeof s=="object")if(Array.isArray(s))for(let r=0,i=s.length;r<i;++r){const o=s[r],a=$e(n,s,String(r),o);a===void 0?delete s[r]:a!==o&&(s[r]=a)}else if(s instanceof Map)for(const r of Array.from(s.keys())){const i=s.get(r),o=$e(n,s,r,i);o===void 0?s.delete(r):o!==i&&s.set(r,o)}else if(s instanceof Set)for(const r of Array.from(s)){const i=$e(n,s,r,r);i===void 0?s.delete(r):i!==r&&(s.delete(r),s.add(i))}else for(const[r,i]of Object.entries(s)){const o=$e(n,s,r,i);o===void 0?delete s[r]:o!==i&&(s[r]=o)}return n.call(e,t,s)}function U(n,e,t){if(Array.isArray(n))return n.map((s,r)=>U(s,String(r),t));if(n&&typeof n.toJSON=="function"){if(!t||!Ps(n))return n.toJSON(e,t);const s={aliasCount:0,count:1,res:void 0};t.anchors.set(n,s),t.onCreate=i=>{s.res=i,delete t.onCreate};const r=n.toJSON(e,t);return t.onCreate&&t.onCreate(r),r}return typeof n=="bigint"&&!(t!=null&&t.keep)?Number(n):n}class mn{constructor(e){Object.defineProperty(this,G,{value:e})}clone(){const e=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return this.range&&(e.range=this.range.slice()),e}toJS(e,{mapAsMap:t,maxAliasCount:s,onAnchor:r,reviver:i}={}){if(!be(e))throw new TypeError("A document argument is required");const o={anchors:new Map,doc:e,keep:!0,mapAsMap:t===!0,mapKeyWarned:!1,maxAliasCount:typeof s=="number"?s:100},a=U(this,"",o);if(typeof r=="function")for(const{count:l,res:d}of o.anchors.values())r(d,l);return typeof i=="function"?$e(i,{"":a},"",a):a}}class $t extends mn{constructor(e){super(hn),this.source=e,Object.defineProperty(this,"tag",{set(){throw new Error("Alias nodes cannot have tags")}})}resolve(e,t){let s;t!=null&&t.aliasResolveCache?s=t.aliasResolveCache:(s=[],we(e,{Node:(i,o)=>{(fe(o)||Ps(o))&&s.push(o)}}),t&&(t.aliasResolveCache=s));let r;for(const i of s){if(i===this)break;i.anchor===this.source&&(r=i)}return r}toJSON(e,t){if(!t)return{source:this.source};const{anchors:s,doc:r,maxAliasCount:i}=t,o=this.resolve(r,t);if(!o){const l=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new ReferenceError(l)}let a=s.get(o);if(a||(U(o,null,t),a=s.get(o)),(a==null?void 0:a.res)===void 0){const l="This should not happen: Alias anchor was not resolved?";throw new ReferenceError(l)}if(i>=0&&(a.count+=1,a.aliasCount===0&&(a.aliasCount=ft(r,o,s)),a.count*a.aliasCount>i)){const l="Excessive alias count indicates a resource exhaustion attack";throw new ReferenceError(l)}return a.res}toString(e,t,s){const r=`*${this.source}`;if(e){if(Ks(this.source),e.options.verifyAliasOrder&&!e.anchors.has(this.source)){const i=`Unresolved alias (the anchor must be set before the alias): ${this.source}`;throw new Error(i)}if(e.implicitKey)return`${r} `}return r}}function ft(n,e,t){if(fe(e)){const s=e.resolve(n),r=t&&s&&t.get(s);return r?r.count*r.aliasCount:0}else if(R(e)){let s=0;for(const r of e.items){const i=ft(n,r,t);i>s&&(s=i)}return s}else if(O(e)){const s=ft(n,e.key,t),r=ft(n,e.value,t);return Math.max(s,r)}return 1}const zs=n=>!n||typeof n!="function"&&typeof n!="object";class $ extends mn{constructor(e){super(J),this.value=e}toJSON(e,t){return t!=null&&t.keep?this.value:U(this.value,e,t)}toString(){return String(this.value)}}$.BLOCK_FOLDED="BLOCK_FOLDED";$.BLOCK_LITERAL="BLOCK_LITERAL";$.PLAIN="PLAIN";$.QUOTE_DOUBLE="QUOTE_DOUBLE";$.QUOTE_SINGLE="QUOTE_SINGLE";const Aa="tag:yaml.org,2002:";function Ca(n,e,t){if(e){const s=t.filter(i=>i.tag===e),r=s.find(i=>!i.format)??s[0];if(!r)throw new Error(`Tag ${e} not found`);return r}return t.find(s=>{var r;return((r=s.identify)==null?void 0:r.call(s,n))&&!s.format})}function He(n,e,t){var u,p,m;if(be(n)&&(n=n.contents),M(n))return n;if(O(n)){const w=(p=(u=t.schema[de]).createNode)==null?void 0:p.call(u,t.schema,null,t);return w.items.push(n),w}(n instanceof String||n instanceof Number||n instanceof Boolean||typeof BigInt<"u"&&n instanceof BigInt)&&(n=n.valueOf());const{aliasDuplicateObjects:s,onAnchor:r,onTagObj:i,schema:o,sourceObjects:a}=t;let l;if(s&&n&&typeof n=="object"){if(l=a.get(n),l)return l.anchor??(l.anchor=r(n)),new $t(l.anchor);l={anchor:null,node:null},a.set(n,l)}e!=null&&e.startsWith("!!")&&(e=Aa+e.slice(2));let d=Ca(n,e,o.tags);if(!d){if(n&&typeof n.toJSON=="function"&&(n=n.toJSON()),!n||typeof n!="object"){const w=new $(n);return l&&(l.node=w),w}d=n instanceof Map?o[de]:Symbol.iterator in Object(n)?o[Me]:o[de]}i&&(i(d),delete t.onTagObj);const f=d!=null&&d.createNode?d.createNode(t.schema,n,t):typeof((m=d==null?void 0:d.nodeClass)==null?void 0:m.from)=="function"?d.nodeClass.from(t.schema,n,t):new $(n);return e?f.tag=e:d.default||(f.tag=d.tag),l&&(l.node=f),f}function wt(n,e,t){let s=t;for(let r=e.length-1;r>=0;--r){const i=e[r];if(typeof i=="number"&&Number.isInteger(i)&&i>=0){const o=[];o[i]=s,s=o}else s=new Map([[i,s]])}return He(s,void 0,{aliasDuplicateObjects:!1,keepUndefined:!1,onAnchor:()=>{throw new Error("This should not happen, please report a bug.")},schema:n,sourceObjects:new Map})}const Ue=n=>n==null||typeof n=="object"&&!!n[Symbol.iterator]().next().done;class Us extends mn{constructor(e,t){super(e),Object.defineProperty(this,"schema",{value:t,configurable:!0,enumerable:!1,writable:!0})}clone(e){const t=Object.create(Object.getPrototypeOf(this),Object.getOwnPropertyDescriptors(this));return e&&(t.schema=e),t.items=t.items.map(s=>M(s)||O(s)?s.clone(e):s),this.range&&(t.range=this.range.slice()),t}addIn(e,t){if(Ue(e))this.add(t);else{const[s,...r]=e,i=this.get(s,!0);if(R(i))i.addIn(r,t);else if(i===void 0&&this.schema)this.set(s,wt(this.schema,r,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${r}`)}}deleteIn(e){const[t,...s]=e;if(s.length===0)return this.delete(t);const r=this.get(t,!0);if(R(r))return r.deleteIn(s);throw new Error(`Expected YAML collection at ${t}. Remaining path: ${s}`)}getIn(e,t){const[s,...r]=e,i=this.get(s,!0);return r.length===0?!t&&I(i)?i.value:i:R(i)?i.getIn(r,t):void 0}hasAllNullValues(e){return this.items.every(t=>{if(!O(t))return!1;const s=t.value;return s==null||e&&I(s)&&s.value==null&&!s.commentBefore&&!s.comment&&!s.tag})}hasIn(e){const[t,...s]=e;if(s.length===0)return this.has(t);const r=this.get(t,!0);return R(r)?r.hasIn(s):!1}setIn(e,t){const[s,...r]=e;if(r.length===0)this.set(s,t);else{const i=this.get(s,!0);if(R(i))i.setIn(r,t);else if(i===void 0&&this.schema)this.set(s,wt(this.schema,r,t));else throw new Error(`Expected YAML collection at ${s}. Remaining path: ${r}`)}}}const Ea=n=>n.replace(/^(?!$)(?: $)?/gm,"#");function ee(n,e){return/^\n+$/.test(n)?n.substring(1):e?n.replace(/^(?! *$)/gm,e):n}const pe=(n,e,t)=>n.endsWith(`
`)?ee(t,e):t.includes(`
`)?`
`+ee(t,e):(n.endsWith(" ")?"":" ")+t,Gs="flow",nn="block",pt="quoted";function At(n,e,t="flow",{indentAtStart:s,lineWidth:r=80,minContentWidth:i=20,onFold:o,onOverflow:a}={}){if(!r||r<0)return n;r<i&&(i=0);const l=Math.max(1+i,1+r-e.length);if(n.length<=l)return n;const d=[],f={};let u=r-e.length;typeof s=="number"&&(s>r-Math.max(2,i)?d.push(0):u=r-s);let p,m,w=!1,h=-1,g=-1,b=-1;t===nn&&(h=qn(n,h,e.length),h!==-1&&(u=h+l));for(let v;v=n[h+=1];){if(t===pt&&v==="\\"){switch(g=h,n[h+1]){case"x":h+=3;break;case"u":h+=5;break;case"U":h+=9;break;default:h+=1}b=h}if(v===`
`)t===nn&&(h=qn(n,h,e.length)),u=h+e.length+l,p=void 0;else{if(v===" "&&m&&m!==" "&&m!==`
`&&m!=="	"){const _=n[h+1];_&&_!==" "&&_!==`
`&&_!=="	"&&(p=h)}if(h>=u)if(p)d.push(p),u=p+l,p=void 0;else if(t===pt){for(;m===" "||m==="	";)m=v,v=n[h+=1],w=!0;const _=h>b+1?h-2:g-1;if(f[_])return n;d.push(_),f[_]=!0,u=_+l,p=void 0}else w=!0}m=v}if(w&&a&&a(),d.length===0)return n;o&&o();let x=n.slice(0,d[0]);for(let v=0;v<d.length;++v){const _=d[v],k=d[v+1]||n.length;_===0?x=`
${e}${n.slice(0,k)}`:(t===pt&&f[_]&&(x+=`${n[_]}\\`),x+=`
${e}${n.slice(_+1,k)}`)}return x}function qn(n,e,t){let s=e,r=e+1,i=n[r];for(;i===" "||i==="	";)if(e<r+t)i=n[++e];else{do i=n[++e];while(i&&i!==`
`);s=e,r=e+1,i=n[r]}return s}const Ct=(n,e)=>({indentAtStart:e?n.indent.length:n.indentAtStart,lineWidth:n.options.lineWidth,minContentWidth:n.options.minContentWidth}),Et=n=>/^(%|---|\.\.\.)/m.test(n);function Ia(n,e,t){if(!e||e<0)return!1;const s=e-t,r=n.length;if(r<=s)return!1;for(let i=0,o=0;i<r;++i)if(n[i]===`
`){if(i-o>s)return!0;if(o=i+1,r-o<=s)return!1}return!0}function We(n,e){const t=JSON.stringify(n);if(e.options.doubleQuotedAsJSON)return t;const{implicitKey:s}=e,r=e.options.doubleQuotedMinMultiLineLength,i=e.indent||(Et(n)?"  ":"");let o="",a=0;for(let l=0,d=t[l];d;d=t[++l])if(d===" "&&t[l+1]==="\\"&&t[l+2]==="n"&&(o+=t.slice(a,l)+"\\ ",l+=1,a=l,d="\\"),d==="\\")switch(t[l+1]){case"u":{o+=t.slice(a,l);const f=t.substr(l+2,4);switch(f){case"0000":o+="\\0";break;case"0007":o+="\\a";break;case"000b":o+="\\v";break;case"001b":o+="\\e";break;case"0085":o+="\\N";break;case"00a0":o+="\\_";break;case"2028":o+="\\L";break;case"2029":o+="\\P";break;default:f.substr(0,2)==="00"?o+="\\x"+f.substr(2):o+=t.substr(l,6)}l+=5,a=l+1}break;case"n":if(s||t[l+2]==='"'||t.length<r)l+=1;else{for(o+=t.slice(a,l)+`

`;t[l+2]==="\\"&&t[l+3]==="n"&&t[l+4]!=='"';)o+=`
`,l+=2;o+=i,t[l+2]===" "&&(o+="\\"),l+=1,a=l+1}break;default:l+=1}return o=a?o+t.slice(a):t,s?o:At(o,i,pt,Ct(e,!1))}function sn(n,e){if(e.options.singleQuote===!1||e.implicitKey&&n.includes(`
`)||/[ \t]\n|\n[ \t]/.test(n))return We(n,e);const t=e.indent||(Et(n)?"  ":""),s="'"+n.replace(/'/g,"''").replace(/\n+/g,`$&
${t}`)+"'";return e.implicitKey?s:At(s,t,Gs,Ct(e,!1))}function Ae(n,e){const{singleQuote:t}=e.options;let s;if(t===!1)s=We;else{const r=n.includes('"'),i=n.includes("'");r&&!i?s=sn:i&&!r?s=We:s=t?sn:We}return s(n,e)}let rn;try{rn=new RegExp(`(^|(?<!
))
+(?!
|$)`,"g")}catch{rn=/\n+(?!\n|$)/g}function ht({comment:n,type:e,value:t},s,r,i){const{blockQuote:o,commentString:a,lineWidth:l}=s.options;if(!o||/\n[\t ]+$/.test(t))return Ae(t,s);const d=s.indent||(s.forceBlockIndent||Et(t)?"  ":""),f=o==="literal"?!0:o==="folded"||e===$.BLOCK_FOLDED?!1:e===$.BLOCK_LITERAL?!0:!Ia(t,l,d.length);if(!t)return f?`|
`:`>
`;let u,p;for(p=t.length;p>0;--p){const k=t[p-1];if(k!==`
`&&k!=="	"&&k!==" ")break}let m=t.substring(p);const w=m.indexOf(`
`);w===-1?u="-":t===m||w!==m.length-1?(u="+",i&&i()):u="",m&&(t=t.slice(0,-m.length),m[m.length-1]===`
`&&(m=m.slice(0,-1)),m=m.replace(rn,`$&${d}`));let h=!1,g,b=-1;for(g=0;g<t.length;++g){const k=t[g];if(k===" ")h=!0;else if(k===`
`)b=g;else break}let x=t.substring(0,b<g?b+1:g);x&&(t=t.substring(x.length),x=x.replace(/\n+/g,`$&${d}`));let _=(h?d?"2":"1":"")+u;if(n&&(_+=" "+a(n.replace(/ ?[\r\n]+/g," ")),r&&r()),!f){const k=t.replace(/\n+/g,`
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g,"$1$2").replace(/\n+/g,`$&${d}`);let j=!1;const S=Ct(s,!0);o!=="folded"&&e!==$.BLOCK_FOLDED&&(S.onOverflow=()=>{j=!0});const N=At(`${x}${k}${m}`,d,nn,S);if(!j)return`>${_}
${d}${N}`}return t=t.replace(/\n+/g,`$&${d}`),`|${_}
${d}${x}${t}${m}`}function Ta(n,e,t,s){const{type:r,value:i}=n,{actualString:o,implicitKey:a,indent:l,indentStep:d,inFlow:f}=e;if(a&&i.includes(`
`)||f&&/[[\]{},]/.test(i))return Ae(i,e);if(/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(i))return a||f||!i.includes(`
`)?Ae(i,e):ht(n,e,t,s);if(!a&&!f&&r!==$.PLAIN&&i.includes(`
`))return ht(n,e,t,s);if(Et(i)){if(l==="")return e.forceBlockIndent=!0,ht(n,e,t,s);if(a&&l===d)return Ae(i,e)}const u=i.replace(/\n+/g,`$&
${l}`);if(o){const p=h=>{var g;return h.default&&h.tag!=="tag:yaml.org,2002:str"&&((g=h.test)==null?void 0:g.test(u))},{compat:m,tags:w}=e.doc.schema;if(w.some(p)||m!=null&&m.some(p))return Ae(i,e)}return a?u:At(u,l,Gs,Ct(e,!1))}function Ze(n,e,t,s){const{implicitKey:r,inFlow:i}=e,o=typeof n.value=="string"?n:Object.assign({},n,{value:String(n.value)});let{type:a}=n;a!==$.QUOTE_DOUBLE&&/[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value)&&(a=$.QUOTE_DOUBLE);const l=f=>{switch(f){case $.BLOCK_FOLDED:case $.BLOCK_LITERAL:return r||i?Ae(o.value,e):ht(o,e,t,s);case $.QUOTE_DOUBLE:return We(o.value,e);case $.QUOTE_SINGLE:return sn(o.value,e);case $.PLAIN:return Ta(o,e,t,s);default:return null}};let d=l(a);if(d===null){const{defaultKeyType:f,defaultStringType:u}=e.options,p=r&&f||u;if(d=l(p),d===null)throw new Error(`Unsupported default string type ${p}`)}return d}function Ws(n,e){const t=Object.assign({blockQuote:!0,commentString:Ea,defaultKeyType:null,defaultStringType:"PLAIN",directives:null,doubleQuotedAsJSON:!1,doubleQuotedMinMultiLineLength:40,falseStr:"false",flowCollectionPadding:!0,indentSeq:!0,lineWidth:80,minContentWidth:20,nullStr:"null",simpleKeys:!1,singleQuote:null,trueStr:"true",verifyAliasOrder:!0},n.schema.toStringOptions,e);let s;switch(t.collectionStyle){case"block":s=!1;break;case"flow":s=!0;break;default:s=null}return{anchors:new Set,doc:n,flowCollectionPadding:t.flowCollectionPadding?" ":"",indent:"",indentStep:typeof t.indent=="number"?" ".repeat(t.indent):"  ",inFlow:s,options:t}}function La(n,e){var r;if(e.tag){const i=n.filter(o=>o.tag===e.tag);if(i.length>0)return i.find(o=>o.format===e.format)??i[0]}let t,s;if(I(e)){s=e.value;let i=n.filter(o=>{var a;return(a=o.identify)==null?void 0:a.call(o,s)});if(i.length>1){const o=i.filter(a=>a.test);o.length>0&&(i=o)}t=i.find(o=>o.format===e.format)??i.find(o=>!o.format)}else s=e,t=n.find(i=>i.nodeClass&&s instanceof i.nodeClass);if(!t){const i=((r=s==null?void 0:s.constructor)==null?void 0:r.name)??(s===null?"null":typeof s);throw new Error(`Tag not resolved for ${i} value`)}return t}function Oa(n,e,{anchors:t,doc:s}){if(!s.directives)return"";const r=[],i=(I(n)||R(n))&&n.anchor;i&&Ks(i)&&(t.add(i),r.push(`&${i}`));const o=n.tag??(e.default?null:e.tag);return o&&r.push(s.directives.tagString(o)),r.join(" ")}function Te(n,e,t,s){var l;if(O(n))return n.toString(e,t,s);if(fe(n)){if(e.doc.directives)return n.toString(e);if((l=e.resolvedAliases)!=null&&l.has(n))throw new TypeError("Cannot stringify circular structure without alias nodes");e.resolvedAliases?e.resolvedAliases.add(n):e.resolvedAliases=new Set([n]),n=n.resolve(e.doc)}let r;const i=M(n)?n:e.doc.createNode(n,{onTagObj:d=>r=d});r??(r=La(e.doc.schema.tags,i));const o=Oa(i,r,e);o.length>0&&(e.indentAtStart=(e.indentAtStart??0)+o.length+1);const a=typeof r.stringify=="function"?r.stringify(i,e,t,s):I(i)?Ze(i,e,t,s):i.toString(e,t,s);return o?I(i)||a[0]==="{"||a[0]==="["?`${o} ${a}`:`${o}
${e.indent}${a}`:a}function Ra({key:n,value:e},t,s,r){const{allNullValues:i,doc:o,indent:a,indentStep:l,options:{commentString:d,indentSeq:f,simpleKeys:u}}=t;let p=M(n)&&n.comment||null;if(u){if(p)throw new Error("With simple keys, key nodes cannot have comments");if(R(n)||!M(n)&&typeof n=="object"){const S="With simple keys, collection cannot be used as a key value";throw new Error(S)}}let m=!u&&(!n||p&&e==null&&!t.inFlow||R(n)||(I(n)?n.type===$.BLOCK_FOLDED||n.type===$.BLOCK_LITERAL:typeof n=="object"));t=Object.assign({},t,{allNullValues:!1,implicitKey:!m&&(u||!i),indent:a+l});let w=!1,h=!1,g=Te(n,t,()=>w=!0,()=>h=!0);if(!m&&!t.inFlow&&g.length>1024){if(u)throw new Error("With simple keys, single line scalar must not span more than 1024 characters");m=!0}if(t.inFlow){if(i||e==null)return w&&s&&s(),g===""?"?":m?`? ${g}`:g}else if(i&&!u||e==null&&m)return g=`? ${g}`,p&&!w?g+=pe(g,t.indent,d(p)):h&&r&&r(),g;w&&(p=null),m?(p&&(g+=pe(g,t.indent,d(p))),g=`? ${g}
${a}:`):(g=`${g}:`,p&&(g+=pe(g,t.indent,d(p))));let b,x,v;M(e)?(b=!!e.spaceBefore,x=e.commentBefore,v=e.comment):(b=!1,x=null,v=null,e&&typeof e=="object"&&(e=o.createNode(e))),t.implicitKey=!1,!m&&!p&&I(e)&&(t.indentAtStart=g.length+1),h=!1,!f&&l.length>=2&&!t.inFlow&&!m&&Be(e)&&!e.flow&&!e.tag&&!e.anchor&&(t.indent=t.indent.substring(2));let _=!1;const k=Te(e,t,()=>_=!0,()=>h=!0);let j=" ";if(p||b||x){if(j=b?`
`:"",x){const S=d(x);j+=`
${ee(S,t.indent)}`}k===""&&!t.inFlow?j===`
`&&v&&(j=`

`):j+=`
${t.indent}`}else if(!m&&R(e)){const S=k[0],N=k.indexOf(`
`),E=N!==-1,L=t.inFlow??e.flow??e.items.length===0;if(E||!L){let B=!1;if(E&&(S==="&"||S==="!")){let C=k.indexOf(" ");S==="&"&&C!==-1&&C<N&&k[C+1]==="!"&&(C=k.indexOf(" ",C+1)),(C===-1||N<C)&&(B=!0)}B||(j=`
${t.indent}`)}}else(k===""||k[0]===`
`)&&(j="");return g+=j+k,t.inFlow?_&&s&&s():v&&!_?g+=pe(g,t.indent,d(v)):h&&r&&r(),g}function Hs(n,e){(n==="debug"||n==="warn")&&console.warn(e)}const it="<<",ne={identify:n=>n===it||typeof n=="symbol"&&n.description===it,default:"key",tag:"tag:yaml.org,2002:merge",test:/^<<$/,resolve:()=>Object.assign(new $(Symbol(it)),{addToJSMap:Ys}),stringify:()=>it},Ma=(n,e)=>(ne.identify(e)||I(e)&&(!e.type||e.type===$.PLAIN)&&ne.identify(e.value))&&(n==null?void 0:n.doc.schema.tags.some(t=>t.tag===ne.tag&&t.default));function Ys(n,e,t){if(t=n&&fe(t)?t.resolve(n.doc):t,Be(t))for(const s of t.items)qt(n,e,s);else if(Array.isArray(t))for(const s of t)qt(n,e,s);else qt(n,e,t)}function qt(n,e,t){const s=n&&fe(t)?t.resolve(n.doc):t;if(!Pe(s))throw new Error("Merge sources must be maps or map aliases");const r=s.toJSON(null,n,Map);for(const[i,o]of r)e instanceof Map?e.has(i)||e.set(i,o):e instanceof Set?e.add(i):Object.prototype.hasOwnProperty.call(e,i)||Object.defineProperty(e,i,{value:o,writable:!0,enumerable:!0,configurable:!0});return e}function Js(n,e,{key:t,value:s}){if(M(t)&&t.addToJSMap)t.addToJSMap(n,e,s);else if(Ma(n,t))Ys(n,e,s);else{const r=U(t,"",n);if(e instanceof Map)e.set(r,U(s,r,n));else if(e instanceof Set)e.add(r);else{const i=Pa(t,r,n),o=U(s,i,n);i in e?Object.defineProperty(e,i,{value:o,writable:!0,enumerable:!0,configurable:!0}):e[i]=o}}return e}function Pa(n,e,t){if(e===null)return"";if(typeof e!="object")return String(e);if(M(n)&&(t!=null&&t.doc)){const s=Ws(t.doc,{});s.anchors=new Set;for(const i of t.anchors.keys())s.anchors.add(i.anchor);s.inFlow=!0,s.inStringifyKey=!0;const r=n.toString(s);if(!t.mapKeyWarned){let i=JSON.stringify(r);i.length>40&&(i=i.substring(0,36)+'..."'),Hs(t.doc.options.logLevel,`Keys with collection values will be stringified due to JS Object restrictions: ${i}. Set mapAsMap: true to use object keys.`),t.mapKeyWarned=!0}return r}return JSON.stringify(e)}function gn(n,e,t){const s=He(n,void 0,t),r=He(e,void 0,t);return new F(s,r)}class F{constructor(e,t=null){Object.defineProperty(this,G,{value:Ms}),this.key=e,this.value=t}clone(e){let{key:t,value:s}=this;return M(t)&&(t=t.clone(e)),M(s)&&(s=s.clone(e)),new F(t,s)}toJSON(e,t){const s=t!=null&&t.mapAsMap?new Map:{};return Js(t,s,this)}toString(e,t,s){return e!=null&&e.doc?Ra(this,e,t,s):JSON.stringify(this)}}function Qs(n,e,t){return(e.inFlow??n.flow?Da:Ba)(n,e,t)}function Ba({comment:n,items:e},t,{blockItemPrefix:s,flowChars:r,itemIndent:i,onChompKeep:o,onComment:a}){const{indent:l,options:{commentString:d}}=t,f=Object.assign({},t,{indent:i,type:null});let u=!1;const p=[];for(let w=0;w<e.length;++w){const h=e[w];let g=null;if(M(h))!u&&h.spaceBefore&&p.push(""),xt(t,p,h.commentBefore,u),h.comment&&(g=h.comment);else if(O(h)){const x=M(h.key)?h.key:null;x&&(!u&&x.spaceBefore&&p.push(""),xt(t,p,x.commentBefore,u))}u=!1;let b=Te(h,f,()=>g=null,()=>u=!0);g&&(b+=pe(b,i,d(g))),u&&g&&(u=!1),p.push(s+b)}let m;if(p.length===0)m=r.start+r.end;else{m=p[0];for(let w=1;w<p.length;++w){const h=p[w];m+=h?`
${l}${h}`:`
`}}return n?(m+=`
`+ee(d(n),l),a&&a()):u&&o&&o(),m}function Da({items:n},e,{flowChars:t,itemIndent:s}){const{indent:r,indentStep:i,flowCollectionPadding:o,options:{commentString:a}}=e;s+=i;const l=Object.assign({},e,{indent:s,inFlow:!0,type:null});let d=!1,f=0;const u=[];for(let w=0;w<n.length;++w){const h=n[w];let g=null;if(M(h))h.spaceBefore&&u.push(""),xt(e,u,h.commentBefore,!1),h.comment&&(g=h.comment);else if(O(h)){const x=M(h.key)?h.key:null;x&&(x.spaceBefore&&u.push(""),xt(e,u,x.commentBefore,!1),x.comment&&(d=!0));const v=M(h.value)?h.value:null;v?(v.comment&&(g=v.comment),v.commentBefore&&(d=!0)):h.value==null&&(x!=null&&x.comment)&&(g=x.comment)}g&&(d=!0);let b=Te(h,l,()=>g=null);w<n.length-1&&(b+=","),g&&(b+=pe(b,s,a(g))),!d&&(u.length>f||b.includes(`
`))&&(d=!0),u.push(b),f=u.length}const{start:p,end:m}=t;if(u.length===0)return p+m;if(!d){const w=u.reduce((h,g)=>h+g.length+2,2);d=e.options.lineWidth>0&&w>e.options.lineWidth}if(d){let w=p;for(const h of u)w+=h?`
${i}${r}${h}`:`
`;return`${w}
${r}${m}`}else return`${p}${o}${u.join(" ")}${o}${m}`}function xt({indent:n,options:{commentString:e}},t,s,r){if(s&&r&&(s=s.replace(/^\n+/,"")),s){const i=ee(e(s),n);t.push(i.trimStart())}}function he(n,e){const t=I(e)?e.value:e;for(const s of n)if(O(s)&&(s.key===e||s.key===t||I(s.key)&&s.key.value===t))return s}class X extends Us{static get tagName(){return"tag:yaml.org,2002:map"}constructor(e){super(de,e),this.items=[]}static from(e,t,s){const{keepUndefined:r,replacer:i}=s,o=new this(e),a=(l,d)=>{if(typeof i=="function")d=i.call(t,l,d);else if(Array.isArray(i)&&!i.includes(l))return;(d!==void 0||r)&&o.items.push(gn(l,d,s))};if(t instanceof Map)for(const[l,d]of t)a(l,d);else if(t&&typeof t=="object")for(const l of Object.keys(t))a(l,t[l]);return typeof e.sortMapEntries=="function"&&o.items.sort(e.sortMapEntries),o}add(e,t){var o;let s;O(e)?s=e:!e||typeof e!="object"||!("key"in e)?s=new F(e,e==null?void 0:e.value):s=new F(e.key,e.value);const r=he(this.items,s.key),i=(o=this.schema)==null?void 0:o.sortMapEntries;if(r){if(!t)throw new Error(`Key ${s.key} already set`);I(r.value)&&zs(s.value)?r.value.value=s.value:r.value=s.value}else if(i){const a=this.items.findIndex(l=>i(s,l)<0);a===-1?this.items.push(s):this.items.splice(a,0,s)}else this.items.push(s)}delete(e){const t=he(this.items,e);return t?this.items.splice(this.items.indexOf(t),1).length>0:!1}get(e,t){const s=he(this.items,e),r=s==null?void 0:s.value;return(!t&&I(r)?r.value:r)??void 0}has(e){return!!he(this.items,e)}set(e,t){this.add(new F(e,t),!0)}toJSON(e,t,s){const r=s?new s:t!=null&&t.mapAsMap?new Map:{};t!=null&&t.onCreate&&t.onCreate(r);for(const i of this.items)Js(t,r,i);return r}toString(e,t,s){if(!e)return JSON.stringify(this);for(const r of this.items)if(!O(r))throw new Error(`Map items must all be pairs; found ${JSON.stringify(r)} instead`);return!e.allNullValues&&this.hasAllNullValues(!1)&&(e=Object.assign({},e,{allNullValues:!0})),Qs(this,e,{blockItemPrefix:"",flowChars:{start:"{",end:"}"},itemIndent:e.indent||"",onChompKeep:s,onComment:t})}}const De={collection:"map",default:!0,nodeClass:X,tag:"tag:yaml.org,2002:map",resolve(n,e){return Pe(n)||e("Expected a mapping for this tag"),n},createNode:(n,e,t)=>X.from(n,e,t)};class ue extends Us{static get tagName(){return"tag:yaml.org,2002:seq"}constructor(e){super(Me,e),this.items=[]}add(e){this.items.push(e)}delete(e){const t=ot(e);return typeof t!="number"?!1:this.items.splice(t,1).length>0}get(e,t){const s=ot(e);if(typeof s!="number")return;const r=this.items[s];return!t&&I(r)?r.value:r}has(e){const t=ot(e);return typeof t=="number"&&t<this.items.length}set(e,t){const s=ot(e);if(typeof s!="number")throw new Error(`Expected a valid index, not ${e}.`);const r=this.items[s];I(r)&&zs(t)?r.value=t:this.items[s]=t}toJSON(e,t){const s=[];t!=null&&t.onCreate&&t.onCreate(s);let r=0;for(const i of this.items)s.push(U(i,String(r++),t));return s}toString(e,t,s){return e?Qs(this,e,{blockItemPrefix:"- ",flowChars:{start:"[",end:"]"},itemIndent:(e.indent||"")+"  ",onChompKeep:s,onComment:t}):JSON.stringify(this)}static from(e,t,s){const{replacer:r}=s,i=new this(e);if(t&&Symbol.iterator in Object(t)){let o=0;for(let a of t){if(typeof r=="function"){const l=t instanceof Set?a:String(o++);a=r.call(t,l,a)}i.items.push(He(a,void 0,s))}}return i}}function ot(n){let e=I(n)?n.value:n;return e&&typeof e=="string"&&(e=Number(e)),typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}const Fe={collection:"seq",default:!0,nodeClass:ue,tag:"tag:yaml.org,2002:seq",resolve(n,e){return Be(n)||e("Expected a sequence for this tag"),n},createNode:(n,e,t)=>ue.from(n,e,t)},It={identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify(n,e,t,s){return e=Object.assign({actualString:!0},e),Ze(n,e,t,s)}},Tt={identify:n=>n==null,createNode:()=>new $(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^(?:~|[Nn]ull|NULL)?$/,resolve:()=>new $(null),stringify:({source:n},e)=>typeof n=="string"&&Tt.test.test(n)?n:e.options.nullStr},yn={identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,resolve:n=>new $(n[0]==="t"||n[0]==="T"),stringify({source:n,value:e},t){if(n&&yn.test.test(n)){const s=n[0]==="t"||n[0]==="T";if(e===s)return n}return e?t.options.trueStr:t.options.falseStr}};function H({format:n,minFractionDigits:e,tag:t,value:s}){if(typeof s=="bigint")return String(s);const r=typeof s=="number"?s:Number(s);if(!isFinite(r))return isNaN(r)?".nan":r<0?"-.inf":".inf";let i=Object.is(s,-0)?"-0":JSON.stringify(s);if(!n&&e&&(!t||t==="tag:yaml.org,2002:float")&&/^\d/.test(i)){let o=i.indexOf(".");o<0&&(o=i.length,i+=".");let a=e-(i.length-o-1);for(;a-- >0;)i+="0"}return i}const Zs={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:H},er={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():H(n)}},tr={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,resolve(n){const e=new $(parseFloat(n)),t=n.indexOf(".");return t!==-1&&n[n.length-1]==="0"&&(e.minFractionDigits=n.length-t-1),e},stringify:H},Lt=n=>typeof n=="bigint"||Number.isInteger(n),bn=(n,e,t,{intAsBigInt:s})=>s?BigInt(n):parseInt(n.substring(e),t);function nr(n,e,t){const{value:s}=n;return Lt(s)&&s>=0?t+s.toString(e):H(n)}const sr={identify:n=>Lt(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^0o[0-7]+$/,resolve:(n,e,t)=>bn(n,2,8,t),stringify:n=>nr(n,8,"0o")},rr={identify:Lt,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9]+$/,resolve:(n,e,t)=>bn(n,0,10,t),stringify:H},ir={identify:n=>Lt(n)&&n>=0,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^0x[0-9a-fA-F]+$/,resolve:(n,e,t)=>bn(n,2,16,t),stringify:n=>nr(n,16,"0x")},Fa=[De,Fe,It,Tt,yn,sr,rr,ir,Zs,er,tr];function Xn(n){return typeof n=="bigint"||Number.isInteger(n)}const at=({value:n})=>JSON.stringify(n),Va=[{identify:n=>typeof n=="string",default:!0,tag:"tag:yaml.org,2002:str",resolve:n=>n,stringify:at},{identify:n=>n==null,createNode:()=>new $(null),default:!0,tag:"tag:yaml.org,2002:null",test:/^null$/,resolve:()=>null,stringify:at},{identify:n=>typeof n=="boolean",default:!0,tag:"tag:yaml.org,2002:bool",test:/^true$|^false$/,resolve:n=>n==="true",stringify:at},{identify:Xn,default:!0,tag:"tag:yaml.org,2002:int",test:/^-?(?:0|[1-9][0-9]*)$/,resolve:(n,e,{intAsBigInt:t})=>t?BigInt(n):parseInt(n,10),stringify:({value:n})=>Xn(n)?n.toString():JSON.stringify(n)},{identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,resolve:n=>parseFloat(n),stringify:at}],Ka={default:!0,tag:"",test:/^/,resolve(n,e){return e(`Unresolved plain scalar ${JSON.stringify(n)}`),n}},qa=[De,Fe].concat(Va,Ka),wn={identify:n=>n instanceof Uint8Array,default:!1,tag:"tag:yaml.org,2002:binary",resolve(n,e){if(typeof atob=="function"){const t=atob(n.replace(/[\n\r]/g,"")),s=new Uint8Array(t.length);for(let r=0;r<t.length;++r)s[r]=t.charCodeAt(r);return s}else return e("This environment does not support reading binary tags; either Buffer or atob is required"),n},stringify({comment:n,type:e,value:t},s,r,i){if(!t)return"";const o=t;let a;if(typeof btoa=="function"){let l="";for(let d=0;d<o.length;++d)l+=String.fromCharCode(o[d]);a=btoa(l)}else throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");if(e??(e=$.BLOCK_LITERAL),e!==$.QUOTE_DOUBLE){const l=Math.max(s.options.lineWidth-s.indent.length,s.options.minContentWidth),d=Math.ceil(a.length/l),f=new Array(d);for(let u=0,p=0;u<d;++u,p+=l)f[u]=a.substr(p,l);a=f.join(e===$.BLOCK_LITERAL?`
`:" ")}return Ze({comment:n,type:e,value:a},s,r,i)}};function or(n,e){if(Be(n))for(let t=0;t<n.items.length;++t){let s=n.items[t];if(!O(s)){if(Pe(s)){s.items.length>1&&e("Each pair must have its own sequence indicator");const r=s.items[0]||new F(new $(null));if(s.commentBefore&&(r.key.commentBefore=r.key.commentBefore?`${s.commentBefore}
${r.key.commentBefore}`:s.commentBefore),s.comment){const i=r.value??r.key;i.comment=i.comment?`${s.comment}
${i.comment}`:s.comment}s=r}n.items[t]=O(s)?s:new F(s)}}else e("Expected a sequence for this tag");return n}function ar(n,e,t){const{replacer:s}=t,r=new ue(n);r.tag="tag:yaml.org,2002:pairs";let i=0;if(e&&Symbol.iterator in Object(e))for(let o of e){typeof s=="function"&&(o=s.call(e,String(i++),o));let a,l;if(Array.isArray(o))if(o.length===2)a=o[0],l=o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);else if(o&&o instanceof Object){const d=Object.keys(o);if(d.length===1)a=d[0],l=o[a];else throw new TypeError(`Expected tuple with one key, not ${d.length} keys`)}else a=o;r.items.push(gn(a,l,t))}return r}const xn={collection:"seq",default:!1,tag:"tag:yaml.org,2002:pairs",resolve:or,createNode:ar};class Ee extends ue{constructor(){super(),this.add=X.prototype.add.bind(this),this.delete=X.prototype.delete.bind(this),this.get=X.prototype.get.bind(this),this.has=X.prototype.has.bind(this),this.set=X.prototype.set.bind(this),this.tag=Ee.tag}toJSON(e,t){if(!t)return super.toJSON(e);const s=new Map;t!=null&&t.onCreate&&t.onCreate(s);for(const r of this.items){let i,o;if(O(r)?(i=U(r.key,"",t),o=U(r.value,i,t)):i=U(r,"",t),s.has(i))throw new Error("Ordered maps must not include duplicate keys");s.set(i,o)}return s}static from(e,t,s){const r=ar(e,t,s),i=new this;return i.items=r.items,i}}Ee.tag="tag:yaml.org,2002:omap";const _n={collection:"seq",identify:n=>n instanceof Map,nodeClass:Ee,default:!1,tag:"tag:yaml.org,2002:omap",resolve(n,e){const t=or(n,e),s=[];for(const{key:r}of t.items)I(r)&&(s.includes(r.value)?e(`Ordered maps must not include duplicate keys: ${r.value}`):s.push(r.value));return Object.assign(new Ee,t)},createNode:(n,e,t)=>Ee.from(n,e,t)};function lr({value:n,source:e},t){return e&&(n?cr:dr).test.test(e)?e:n?t.options.trueStr:t.options.falseStr}const cr={identify:n=>n===!0,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,resolve:()=>new $(!0),stringify:lr},dr={identify:n=>n===!1,default:!0,tag:"tag:yaml.org,2002:bool",test:/^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,resolve:()=>new $(!1),stringify:lr},Xa={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,resolve:n=>n.slice(-3).toLowerCase()==="nan"?NaN:n[0]==="-"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,stringify:H},za={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"EXP",test:/^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,resolve:n=>parseFloat(n.replace(/_/g,"")),stringify(n){const e=Number(n.value);return isFinite(e)?e.toExponential():H(n)}},Ua={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",test:/^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,resolve(n){const e=new $(parseFloat(n.replace(/_/g,""))),t=n.indexOf(".");if(t!==-1){const s=n.substring(t+1).replace(/_/g,"");s[s.length-1]==="0"&&(e.minFractionDigits=s.length)}return e},stringify:H},et=n=>typeof n=="bigint"||Number.isInteger(n);function Ot(n,e,t,{intAsBigInt:s}){const r=n[0];if((r==="-"||r==="+")&&(e+=1),n=n.substring(e).replace(/_/g,""),s){switch(t){case 2:n=`0b${n}`;break;case 8:n=`0o${n}`;break;case 16:n=`0x${n}`;break}const o=BigInt(n);return r==="-"?BigInt(-1)*o:o}const i=parseInt(n,t);return r==="-"?-1*i:i}function vn(n,e,t){const{value:s}=n;if(et(s)){const r=s.toString(e);return s<0?"-"+t+r.substr(1):t+r}return H(n)}const Ga={identify:et,default:!0,tag:"tag:yaml.org,2002:int",format:"BIN",test:/^[-+]?0b[0-1_]+$/,resolve:(n,e,t)=>Ot(n,2,2,t),stringify:n=>vn(n,2,"0b")},Wa={identify:et,default:!0,tag:"tag:yaml.org,2002:int",format:"OCT",test:/^[-+]?0[0-7_]+$/,resolve:(n,e,t)=>Ot(n,1,8,t),stringify:n=>vn(n,8,"0")},Ha={identify:et,default:!0,tag:"tag:yaml.org,2002:int",test:/^[-+]?[0-9][0-9_]*$/,resolve:(n,e,t)=>Ot(n,0,10,t),stringify:H},Ya={identify:et,default:!0,tag:"tag:yaml.org,2002:int",format:"HEX",test:/^[-+]?0x[0-9a-fA-F_]+$/,resolve:(n,e,t)=>Ot(n,2,16,t),stringify:n=>vn(n,16,"0x")};class Ie extends X{constructor(e){super(e),this.tag=Ie.tag}add(e){let t;O(e)?t=e:e&&typeof e=="object"&&"key"in e&&"value"in e&&e.value===null?t=new F(e.key,null):t=new F(e,null),he(this.items,t.key)||this.items.push(t)}get(e,t){const s=he(this.items,e);return!t&&O(s)?I(s.key)?s.key.value:s.key:s}set(e,t){if(typeof t!="boolean")throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);const s=he(this.items,e);s&&!t?this.items.splice(this.items.indexOf(s),1):!s&&t&&this.items.push(new F(e))}toJSON(e,t){return super.toJSON(e,t,Set)}toString(e,t,s){if(!e)return JSON.stringify(this);if(this.hasAllNullValues(!0))return super.toString(Object.assign({},e,{allNullValues:!0}),t,s);throw new Error("Set items must all have null values")}static from(e,t,s){const{replacer:r}=s,i=new this(e);if(t&&Symbol.iterator in Object(t))for(let o of t)typeof r=="function"&&(o=r.call(t,o,o)),i.items.push(gn(o,null,s));return i}}Ie.tag="tag:yaml.org,2002:set";const Nn={collection:"map",identify:n=>n instanceof Set,nodeClass:Ie,default:!1,tag:"tag:yaml.org,2002:set",createNode:(n,e,t)=>Ie.from(n,e,t),resolve(n,e){if(Pe(n)){if(n.hasAllNullValues(!0))return Object.assign(new Ie,n);e("Set items must all have null values")}else e("Expected a mapping for this tag");return n}};function kn(n,e){const t=n[0],s=t==="-"||t==="+"?n.substring(1):n,r=o=>e?BigInt(o):Number(o),i=s.replace(/_/g,"").split(":").reduce((o,a)=>o*r(60)+r(a),r(0));return t==="-"?r(-1)*i:i}function ur(n){let{value:e}=n,t=o=>o;if(typeof e=="bigint")t=o=>BigInt(o);else if(isNaN(e)||!isFinite(e))return H(n);let s="";e<0&&(s="-",e*=t(-1));const r=t(60),i=[e%r];return e<60?i.unshift(0):(e=(e-i[0])/r,i.unshift(e%r),e>=60&&(e=(e-i[0])/r,i.unshift(e))),s+i.map(o=>String(o).padStart(2,"0")).join(":").replace(/000000\d*$/,"")}const fr={identify:n=>typeof n=="bigint"||Number.isInteger(n),default:!0,tag:"tag:yaml.org,2002:int",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,resolve:(n,e,{intAsBigInt:t})=>kn(n,t),stringify:ur},pr={identify:n=>typeof n=="number",default:!0,tag:"tag:yaml.org,2002:float",format:"TIME",test:/^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,resolve:n=>kn(n,!1),stringify:ur},Rt={identify:n=>n instanceof Date,default:!0,tag:"tag:yaml.org,2002:timestamp",test:RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),resolve(n){const e=n.match(Rt.test);if(!e)throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");const[,t,s,r,i,o,a]=e.map(Number),l=e[7]?Number((e[7]+"00").substr(1,3)):0;let d=Date.UTC(t,s-1,r,i||0,o||0,a||0,l);const f=e[8];if(f&&f!=="Z"){let u=kn(f,!1);Math.abs(u)<30&&(u*=60),d-=6e4*u}return new Date(d)},stringify:({value:n})=>(n==null?void 0:n.toISOString().replace(/(T00:00:00)?\.000Z$/,""))??""},zn=[De,Fe,It,Tt,cr,dr,Ga,Wa,Ha,Ya,Xa,za,Ua,wn,ne,_n,xn,Nn,fr,pr,Rt],Un=new Map([["core",Fa],["failsafe",[De,Fe,It]],["json",qa],["yaml11",zn],["yaml-1.1",zn]]),Gn={binary:wn,bool:yn,float:tr,floatExp:er,floatNaN:Zs,floatTime:pr,int:rr,intHex:ir,intOct:sr,intTime:fr,map:De,merge:ne,null:Tt,omap:_n,pairs:xn,seq:Fe,set:Nn,timestamp:Rt},Ja={"tag:yaml.org,2002:binary":wn,"tag:yaml.org,2002:merge":ne,"tag:yaml.org,2002:omap":_n,"tag:yaml.org,2002:pairs":xn,"tag:yaml.org,2002:set":Nn,"tag:yaml.org,2002:timestamp":Rt};function Xt(n,e,t){const s=Un.get(e);if(s&&!n)return t&&!s.includes(ne)?s.concat(ne):s.slice();let r=s;if(!r)if(Array.isArray(n))r=[];else{const i=Array.from(Un.keys()).filter(o=>o!=="yaml11").map(o=>JSON.stringify(o)).join(", ");throw new Error(`Unknown schema "${e}"; use one of ${i} or define customTags array`)}if(Array.isArray(n))for(const i of n)r=r.concat(i);else typeof n=="function"&&(r=n(r.slice()));return t&&(r=r.concat(ne)),r.reduce((i,o)=>{const a=typeof o=="string"?Gn[o]:o;if(!a){const l=JSON.stringify(o),d=Object.keys(Gn).map(f=>JSON.stringify(f)).join(", ");throw new Error(`Unknown custom tag ${l}; use one of ${d}`)}return i.includes(a)||i.push(a),i},[])}const Qa=(n,e)=>n.key<e.key?-1:n.key>e.key?1:0;class Mt{constructor({compat:e,customTags:t,merge:s,resolveKnownTags:r,schema:i,sortMapEntries:o,toStringDefaults:a}){this.compat=Array.isArray(e)?Xt(e,"compat"):e?Xt(null,e):null,this.name=typeof i=="string"&&i||"core",this.knownTags=r?Ja:{},this.tags=Xt(t,this.name,s),this.toStringOptions=a??null,Object.defineProperty(this,de,{value:De}),Object.defineProperty(this,J,{value:It}),Object.defineProperty(this,Me,{value:Fe}),this.sortMapEntries=typeof o=="function"?o:o===!0?Qa:null}clone(){const e=Object.create(Mt.prototype,Object.getOwnPropertyDescriptors(this));return e.tags=this.tags.slice(),e}}function Za(n,e){var l;const t=[];let s=e.directives===!0;if(e.directives!==!1&&n.directives){const d=n.directives.toString(n);d?(t.push(d),s=!0):n.directives.docStart&&(s=!0)}s&&t.push("---");const r=Ws(n,e),{commentString:i}=r.options;if(n.commentBefore){t.length!==1&&t.unshift("");const d=i(n.commentBefore);t.unshift(ee(d,""))}let o=!1,a=null;if(n.contents){if(M(n.contents)){if(n.contents.spaceBefore&&s&&t.push(""),n.contents.commentBefore){const u=i(n.contents.commentBefore);t.push(ee(u,""))}r.forceBlockIndent=!!n.comment,a=n.contents.comment}const d=a?void 0:()=>o=!0;let f=Te(n.contents,r,()=>a=null,d);a&&(f+=pe(f,"",i(a))),(f[0]==="|"||f[0]===">")&&t[t.length-1]==="---"?t[t.length-1]=`--- ${f}`:t.push(f)}else t.push(Te(n.contents,r));if((l=n.directives)!=null&&l.docEnd)if(n.comment){const d=i(n.comment);d.includes(`
`)?(t.push("..."),t.push(ee(d,""))):t.push(`... ${d}`)}else t.push("...");else{let d=n.comment;d&&o&&(d=d.replace(/^\n+/,"")),d&&((!o||a)&&t[t.length-1]!==""&&t.push(""),t.push(ee(i(d),"")))}return t.join(`
`)+`
`}class Ve{constructor(e,t,s){this.commentBefore=null,this.comment=null,this.errors=[],this.warnings=[],Object.defineProperty(this,G,{value:tn});let r=null;typeof t=="function"||Array.isArray(t)?r=t:s===void 0&&t&&(s=t,t=void 0);const i=Object.assign({intAsBigInt:!1,keepSourceTokens:!1,logLevel:"warn",prettyErrors:!0,strict:!0,stringKeys:!1,uniqueKeys:!0,version:"1.2"},s);this.options=i;let{version:o}=i;s!=null&&s._directives?(this.directives=s._directives.atDocument(),this.directives.yaml.explicit&&(o=this.directives.yaml.version)):this.directives=new V({version:o}),this.setSchema(o,s),this.contents=e===void 0?null:this.createNode(e,r,s)}clone(){const e=Object.create(Ve.prototype,{[G]:{value:tn}});return e.commentBefore=this.commentBefore,e.comment=this.comment,e.errors=this.errors.slice(),e.warnings=this.warnings.slice(),e.options=Object.assign({},this.options),this.directives&&(e.directives=this.directives.clone()),e.schema=this.schema.clone(),e.contents=M(this.contents)?this.contents.clone(e.schema):this.contents,this.range&&(e.range=this.range.slice()),e}add(e){_e(this.contents)&&this.contents.add(e)}addIn(e,t){_e(this.contents)&&this.contents.addIn(e,t)}createAlias(e,t){if(!e.anchor){const s=qs(this);e.anchor=!t||s.has(t)?Xs(t||"a",s):t}return new $t(e.anchor)}createNode(e,t,s){let r;if(typeof t=="function")e=t.call({"":e},"",e),r=t;else if(Array.isArray(t)){const g=x=>typeof x=="number"||x instanceof String||x instanceof Number,b=t.filter(g).map(String);b.length>0&&(t=t.concat(b)),r=t}else s===void 0&&t&&(s=t,t=void 0);const{aliasDuplicateObjects:i,anchorPrefix:o,flow:a,keepUndefined:l,onTagObj:d,tag:f}=s??{},{onAnchor:u,setAnchors:p,sourceObjects:m}=$a(this,o||"a"),w={aliasDuplicateObjects:i??!0,keepUndefined:l??!1,onAnchor:u,onTagObj:d,replacer:r,schema:this.schema,sourceObjects:m},h=He(e,f,w);return a&&R(h)&&(h.flow=!0),p(),h}createPair(e,t,s={}){const r=this.createNode(e,null,s),i=this.createNode(t,null,s);return new F(r,i)}delete(e){return _e(this.contents)?this.contents.delete(e):!1}deleteIn(e){return Ue(e)?this.contents==null?!1:(this.contents=null,!0):_e(this.contents)?this.contents.deleteIn(e):!1}get(e,t){return R(this.contents)?this.contents.get(e,t):void 0}getIn(e,t){return Ue(e)?!t&&I(this.contents)?this.contents.value:this.contents:R(this.contents)?this.contents.getIn(e,t):void 0}has(e){return R(this.contents)?this.contents.has(e):!1}hasIn(e){return Ue(e)?this.contents!==void 0:R(this.contents)?this.contents.hasIn(e):!1}set(e,t){this.contents==null?this.contents=wt(this.schema,[e],t):_e(this.contents)&&this.contents.set(e,t)}setIn(e,t){Ue(e)?this.contents=t:this.contents==null?this.contents=wt(this.schema,Array.from(e),t):_e(this.contents)&&this.contents.setIn(e,t)}setSchema(e,t={}){typeof e=="number"&&(e=String(e));let s;switch(e){case"1.1":this.directives?this.directives.yaml.version="1.1":this.directives=new V({version:"1.1"}),s={resolveKnownTags:!1,schema:"yaml-1.1"};break;case"1.2":case"next":this.directives?this.directives.yaml.version=e:this.directives=new V({version:e}),s={resolveKnownTags:!0,schema:"core"};break;case null:this.directives&&delete this.directives,s=null;break;default:{const r=JSON.stringify(e);throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`)}}if(t.schema instanceof Object)this.schema=t.schema;else if(s)this.schema=new Mt(Object.assign(s,t));else throw new Error("With a null YAML version, the { schema: Schema } option is required")}toJS({json:e,jsonArg:t,mapAsMap:s,maxAliasCount:r,onAnchor:i,reviver:o}={}){const a={anchors:new Map,doc:this,keep:!e,mapAsMap:s===!0,mapKeyWarned:!1,maxAliasCount:typeof r=="number"?r:100},l=U(this.contents,t??"",a);if(typeof i=="function")for(const{count:d,res:f}of a.anchors.values())i(f,d);return typeof o=="function"?$e(o,{"":l},"",l):l}toJSON(e,t){return this.toJS({json:!0,jsonArg:e,mapAsMap:!1,onAnchor:t})}toString(e={}){if(this.errors.length>0)throw new Error("Document with errors cannot be stringified");if("indent"in e&&(!Number.isInteger(e.indent)||Number(e.indent)<=0)){const t=JSON.stringify(e.indent);throw new Error(`"indent" option must be a positive integer, not ${t}`)}return Za(this,e)}}function _e(n){if(R(n))return!0;throw new Error("Expected a YAML collection as document contents")}class Sn extends Error{constructor(e,t,s,r){super(),this.name=e,this.code=s,this.message=r,this.pos=t}}class me extends Sn{constructor(e,t,s){super("YAMLParseError",e,t,s)}}class hr extends Sn{constructor(e,t,s){super("YAMLWarning",e,t,s)}}const _t=(n,e)=>t=>{if(t.pos[0]===-1)return;t.linePos=t.pos.map(a=>e.linePos(a));const{line:s,col:r}=t.linePos[0];t.message+=` at line ${s}, column ${r}`;let i=r-1,o=n.substring(e.lineStarts[s-1],e.lineStarts[s]).replace(/[\n\r]+$/,"");if(i>=60&&o.length>80){const a=Math.min(i-39,o.length-79);o="…"+o.substring(a),i-=a-1}if(o.length>80&&(o=o.substring(0,79)+"…"),s>1&&/^ *$/.test(o.substring(0,i))){let a=n.substring(e.lineStarts[s-2],e.lineStarts[s-1]);a.length>80&&(a=a.substring(0,79)+`…
`),o=a+o}if(/[^ ]/.test(o)){let a=1;const l=t.linePos[1];(l==null?void 0:l.line)===s&&l.col>r&&(a=Math.max(1,Math.min(l.col-r,80-i)));const d=" ".repeat(i)+"^".repeat(a);t.message+=`:

${o}
${d}
`}};function Le(n,{flow:e,indicator:t,next:s,offset:r,onError:i,parentIndent:o,startOnNewline:a}){let l=!1,d=a,f=a,u="",p="",m=!1,w=!1,h=null,g=null,b=null,x=null,v=null,_=null,k=null;for(const N of n)switch(w&&(N.type!=="space"&&N.type!=="newline"&&N.type!=="comma"&&i(N.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),w=!1),h&&(d&&N.type!=="comment"&&N.type!=="newline"&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),h=null),N.type){case"space":!e&&(t!=="doc-start"||(s==null?void 0:s.type)!=="flow-collection")&&N.source.includes("	")&&(h=N),f=!0;break;case"comment":{f||i(N,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const E=N.source.substring(1)||" ";u?u+=p+E:u=E,p="",d=!1;break}case"newline":d?u?u+=N.source:(!_||t!=="seq-item-ind")&&(l=!0):p+=N.source,d=!0,m=!0,(g||b)&&(x=N),f=!0;break;case"anchor":g&&i(N,"MULTIPLE_ANCHORS","A node can have at most one anchor"),N.source.endsWith(":")&&i(N.offset+N.source.length-1,"BAD_ALIAS","Anchor ending in : is ambiguous",!0),g=N,k??(k=N.offset),d=!1,f=!1,w=!0;break;case"tag":{b&&i(N,"MULTIPLE_TAGS","A node can have at most one tag"),b=N,k??(k=N.offset),d=!1,f=!1,w=!0;break}case t:(g||b)&&i(N,"BAD_PROP_ORDER",`Anchors and tags must be after the ${N.source} indicator`),_&&i(N,"UNEXPECTED_TOKEN",`Unexpected ${N.source} in ${e??"collection"}`),_=N,d=t==="seq-item-ind"||t==="explicit-key-ind",f=!1;break;case"comma":if(e){v&&i(N,"UNEXPECTED_TOKEN",`Unexpected , in ${e}`),v=N,d=!1,f=!1;break}default:i(N,"UNEXPECTED_TOKEN",`Unexpected ${N.type} token`),d=!1,f=!1}const j=n[n.length-1],S=j?j.offset+j.source.length:r;return w&&s&&s.type!=="space"&&s.type!=="newline"&&s.type!=="comma"&&(s.type!=="scalar"||s.source!=="")&&i(s.offset,"MISSING_CHAR","Tags and anchors must be separated from the next token by white space"),h&&(d&&h.indent<=o||(s==null?void 0:s.type)==="block-map"||(s==null?void 0:s.type)==="block-seq")&&i(h,"TAB_AS_INDENT","Tabs are not allowed as indentation"),{comma:v,found:_,spaceBefore:l,comment:u,hasNewline:m,anchor:g,tag:b,newlineAfterProp:x,end:S,start:k??S}}function Ye(n){if(!n)return null;switch(n.type){case"alias":case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":if(n.source.includes(`
`))return!0;if(n.end){for(const e of n.end)if(e.type==="newline")return!0}return!1;case"flow-collection":for(const e of n.items){for(const t of e.start)if(t.type==="newline")return!0;if(e.sep){for(const t of e.sep)if(t.type==="newline")return!0}if(Ye(e.key)||Ye(e.value))return!0}return!1;default:return!0}}function on(n,e,t){if((e==null?void 0:e.type)==="flow-collection"){const s=e.end[0];s.indent===n&&(s.source==="]"||s.source==="}")&&Ye(e)&&t(s,"BAD_INDENT","Flow end indicator should be more indented than parent",!0)}}function mr(n,e,t){const{uniqueKeys:s}=n.options;if(s===!1)return!1;const r=typeof s=="function"?s:(i,o)=>i===o||I(i)&&I(o)&&i.value===o.value;return e.some(i=>r(i.key,t))}const Wn="All mapping items must start at the same column";function el({composeNode:n,composeEmptyNode:e},t,s,r,i){var f;const o=(i==null?void 0:i.nodeClass)??X,a=new o(t.schema);t.atRoot&&(t.atRoot=!1);let l=s.offset,d=null;for(const u of s.items){const{start:p,key:m,sep:w,value:h}=u,g=Le(p,{indicator:"explicit-key-ind",next:m??(w==null?void 0:w[0]),offset:l,onError:r,parentIndent:s.indent,startOnNewline:!0}),b=!g.found;if(b){if(m&&(m.type==="block-seq"?r(l,"BLOCK_AS_IMPLICIT_KEY","A block sequence may not be used as an implicit map key"):"indent"in m&&m.indent!==s.indent&&r(l,"BAD_INDENT",Wn)),!g.anchor&&!g.tag&&!w){d=g.end,g.comment&&(a.comment?a.comment+=`
`+g.comment:a.comment=g.comment);continue}(g.newlineAfterProp||Ye(m))&&r(m??p[p.length-1],"MULTILINE_IMPLICIT_KEY","Implicit keys need to be on a single line")}else((f=g.found)==null?void 0:f.indent)!==s.indent&&r(l,"BAD_INDENT",Wn);t.atKey=!0;const x=g.end,v=m?n(t,m,g,r):e(t,x,p,null,g,r);t.schema.compat&&on(s.indent,m,r),t.atKey=!1,mr(t,a.items,v)&&r(x,"DUPLICATE_KEY","Map keys must be unique");const _=Le(w??[],{indicator:"map-value-ind",next:h,offset:v.range[2],onError:r,parentIndent:s.indent,startOnNewline:!m||m.type==="block-scalar"});if(l=_.end,_.found){b&&((h==null?void 0:h.type)==="block-map"&&!_.hasNewline&&r(l,"BLOCK_AS_IMPLICIT_KEY","Nested mappings are not allowed in compact mappings"),t.options.strict&&g.start<_.found.offset-1024&&r(v.range,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));const k=h?n(t,h,_,r):e(t,l,w,null,_,r);t.schema.compat&&on(s.indent,h,r),l=k.range[2];const j=new F(v,k);t.options.keepSourceTokens&&(j.srcToken=u),a.items.push(j)}else{b&&r(v.range,"MISSING_CHAR","Implicit map keys need to be followed by map values"),_.comment&&(v.comment?v.comment+=`
`+_.comment:v.comment=_.comment);const k=new F(v);t.options.keepSourceTokens&&(k.srcToken=u),a.items.push(k)}}return d&&d<l&&r(d,"IMPOSSIBLE","Map comment with trailing content"),a.range=[s.offset,l,d??l],a}function tl({composeNode:n,composeEmptyNode:e},t,s,r,i){const o=(i==null?void 0:i.nodeClass)??ue,a=new o(t.schema);t.atRoot&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let l=s.offset,d=null;for(const{start:f,value:u}of s.items){const p=Le(f,{indicator:"seq-item-ind",next:u,offset:l,onError:r,parentIndent:s.indent,startOnNewline:!0});if(!p.found)if(p.anchor||p.tag||u)(u==null?void 0:u.type)==="block-seq"?r(p.end,"BAD_INDENT","All sequence items must start at the same column"):r(l,"MISSING_CHAR","Sequence item without - indicator");else{d=p.end,p.comment&&(a.comment=p.comment);continue}const m=u?n(t,u,p,r):e(t,p.end,f,null,p,r);t.schema.compat&&on(s.indent,u,r),l=m.range[2],a.items.push(m)}return a.range=[s.offset,l,d??l],a}function tt(n,e,t,s){let r="";if(n){let i=!1,o="";for(const a of n){const{source:l,type:d}=a;switch(d){case"space":i=!0;break;case"comment":{t&&!i&&s(a,"MISSING_CHAR","Comments must be separated from other tokens by white space characters");const f=l.substring(1)||" ";r?r+=o+f:r=f,o="";break}case"newline":r&&(o+=l),i=!0;break;default:s(a,"UNEXPECTED_TOKEN",`Unexpected ${d} at node end`)}e+=l.length}}return{comment:r,offset:e}}const zt="Block collections are not allowed within flow collections",Ut=n=>n&&(n.type==="block-map"||n.type==="block-seq");function nl({composeNode:n,composeEmptyNode:e},t,s,r,i){var g;const o=s.start.source==="{",a=o?"flow map":"flow sequence",l=(i==null?void 0:i.nodeClass)??(o?X:ue),d=new l(t.schema);d.flow=!0;const f=t.atRoot;f&&(t.atRoot=!1),t.atKey&&(t.atKey=!1);let u=s.offset+s.start.source.length;for(let b=0;b<s.items.length;++b){const x=s.items[b],{start:v,key:_,sep:k,value:j}=x,S=Le(v,{flow:a,indicator:"explicit-key-ind",next:_??(k==null?void 0:k[0]),offset:u,onError:r,parentIndent:s.indent,startOnNewline:!1});if(!S.found){if(!S.anchor&&!S.tag&&!k&&!j){b===0&&S.comma?r(S.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`):b<s.items.length-1&&r(S.start,"UNEXPECTED_TOKEN",`Unexpected empty item in ${a}`),S.comment&&(d.comment?d.comment+=`
`+S.comment:d.comment=S.comment),u=S.end;continue}!o&&t.options.strict&&Ye(_)&&r(_,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line")}if(b===0)S.comma&&r(S.comma,"UNEXPECTED_TOKEN",`Unexpected , in ${a}`);else if(S.comma||r(S.start,"MISSING_CHAR",`Missing , between ${a} items`),S.comment){let N="";e:for(const E of v)switch(E.type){case"comma":case"space":break;case"comment":N=E.source.substring(1);break e;default:break e}if(N){let E=d.items[d.items.length-1];O(E)&&(E=E.value??E.key),E.comment?E.comment+=`
`+N:E.comment=N,S.comment=S.comment.substring(N.length+1)}}if(!o&&!k&&!S.found){const N=j?n(t,j,S,r):e(t,S.end,k,null,S,r);d.items.push(N),u=N.range[2],Ut(j)&&r(N.range,"BLOCK_IN_FLOW",zt)}else{t.atKey=!0;const N=S.end,E=_?n(t,_,S,r):e(t,N,v,null,S,r);Ut(_)&&r(E.range,"BLOCK_IN_FLOW",zt),t.atKey=!1;const L=Le(k??[],{flow:a,indicator:"map-value-ind",next:j,offset:E.range[2],onError:r,parentIndent:s.indent,startOnNewline:!1});if(L.found){if(!o&&!S.found&&t.options.strict){if(k)for(const D of k){if(D===L.found)break;if(D.type==="newline"){r(D,"MULTILINE_IMPLICIT_KEY","Implicit keys of flow sequence pairs need to be on a single line");break}}S.start<L.found.offset-1024&&r(L.found,"KEY_OVER_1024_CHARS","The : indicator must be at most 1024 chars after the start of an implicit flow sequence key")}}else j&&("source"in j&&((g=j.source)==null?void 0:g[0])===":"?r(j,"MISSING_CHAR",`Missing space after : in ${a}`):r(L.start,"MISSING_CHAR",`Missing , or : between ${a} items`));const B=j?n(t,j,L,r):L.found?e(t,L.end,k,null,L,r):null;B?Ut(j)&&r(B.range,"BLOCK_IN_FLOW",zt):L.comment&&(E.comment?E.comment+=`
`+L.comment:E.comment=L.comment);const C=new F(E,B);if(t.options.keepSourceTokens&&(C.srcToken=x),o){const D=d;mr(t,D.items,E)&&r(N,"DUPLICATE_KEY","Map keys must be unique"),D.items.push(C)}else{const D=new X(t.schema);D.flow=!0,D.items.push(C);const se=(B??E).range;D.range=[E.range[0],se[1],se[2]],d.items.push(D)}u=B?B.range[2]:L.end}}const p=o?"}":"]",[m,...w]=s.end;let h=u;if((m==null?void 0:m.source)===p)h=m.offset+m.source.length;else{const b=a[0].toUpperCase()+a.substring(1),x=f?`${b} must end with a ${p}`:`${b} in block collection must be sufficiently indented and end with a ${p}`;r(u,f?"MISSING_CHAR":"BAD_INDENT",x),m&&m.source.length!==1&&w.unshift(m)}if(w.length>0){const b=tt(w,h,t.options.strict,r);b.comment&&(d.comment?d.comment+=`
`+b.comment:d.comment=b.comment),d.range=[s.offset,h,b.offset]}else d.range=[s.offset,h,h];return d}function Gt(n,e,t,s,r,i){const o=t.type==="block-map"?el(n,e,t,s,i):t.type==="block-seq"?tl(n,e,t,s,i):nl(n,e,t,s,i),a=o.constructor;return r==="!"||r===a.tagName?(o.tag=a.tagName,o):(r&&(o.tag=r),o)}function sl(n,e,t,s,r){var p;const i=s.tag,o=i?e.directives.tagName(i.source,m=>r(i,"TAG_RESOLVE_FAILED",m)):null;if(t.type==="block-seq"){const{anchor:m,newlineAfterProp:w}=s,h=m&&i?m.offset>i.offset?m:i:m??i;h&&(!w||w.offset<h.offset)&&r(h,"MISSING_CHAR","Missing newline after block sequence props")}const a=t.type==="block-map"?"map":t.type==="block-seq"?"seq":t.start.source==="{"?"map":"seq";if(!i||!o||o==="!"||o===X.tagName&&a==="map"||o===ue.tagName&&a==="seq")return Gt(n,e,t,r,o);let l=e.schema.tags.find(m=>m.tag===o&&m.collection===a);if(!l){const m=e.schema.knownTags[o];if((m==null?void 0:m.collection)===a)e.schema.tags.push(Object.assign({},m,{default:!1})),l=m;else return m?r(i,"BAD_COLLECTION_TYPE",`${m.tag} used for ${a} collection, but expects ${m.collection??"scalar"}`,!0):r(i,"TAG_RESOLVE_FAILED",`Unresolved tag: ${o}`,!0),Gt(n,e,t,r,o)}const d=Gt(n,e,t,r,o,l),f=((p=l.resolve)==null?void 0:p.call(l,d,m=>r(i,"TAG_RESOLVE_FAILED",m),e.options))??d,u=M(f)?f:new $(f);return u.range=d.range,u.tag=o,l!=null&&l.format&&(u.format=l.format),u}function gr(n,e,t){const s=e.offset,r=rl(e,n.options.strict,t);if(!r)return{value:"",type:null,comment:"",range:[s,s,s]};const i=r.mode===">"?$.BLOCK_FOLDED:$.BLOCK_LITERAL,o=e.source?il(e.source):[];let a=o.length;for(let h=o.length-1;h>=0;--h){const g=o[h][1];if(g===""||g==="\r")a=h;else break}if(a===0){const h=r.chomp==="+"&&o.length>0?`
`.repeat(Math.max(1,o.length-1)):"";let g=s+r.length;return e.source&&(g+=e.source.length),{value:h,type:i,comment:r.comment,range:[s,g,g]}}let l=e.indent+r.indent,d=e.offset+r.length,f=0;for(let h=0;h<a;++h){const[g,b]=o[h];if(b===""||b==="\r")r.indent===0&&g.length>l&&(l=g.length);else{g.length<l&&t(d+g.length,"MISSING_CHAR","Block scalars with more-indented leading empty lines must use an explicit indentation indicator"),r.indent===0&&(l=g.length),f=h,l===0&&!n.atRoot&&t(d,"BAD_INDENT","Block scalar values in collections must be indented");break}d+=g.length+b.length+1}for(let h=o.length-1;h>=a;--h)o[h][0].length>l&&(a=h+1);let u="",p="",m=!1;for(let h=0;h<f;++h)u+=o[h][0].slice(l)+`
`;for(let h=f;h<a;++h){let[g,b]=o[h];d+=g.length+b.length+1;const x=b[b.length-1]==="\r";if(x&&(b=b.slice(0,-1)),b&&g.length<l){const _=`Block scalar lines must not be less indented than their ${r.indent?"explicit indentation indicator":"first line"}`;t(d-b.length-(x?2:1),"BAD_INDENT",_),g=""}i===$.BLOCK_LITERAL?(u+=p+g.slice(l)+b,p=`
`):g.length>l||b[0]==="	"?(p===" "?p=`
`:!m&&p===`
`&&(p=`

`),u+=p+g.slice(l)+b,p=`
`,m=!0):b===""?p===`
`?u+=`
`:p=`
`:(u+=p+b,p=" ",m=!1)}switch(r.chomp){case"-":break;case"+":for(let h=a;h<o.length;++h)u+=`
`+o[h][0].slice(l);u[u.length-1]!==`
`&&(u+=`
`);break;default:u+=`
`}const w=s+r.length+e.source.length;return{value:u,type:i,comment:r.comment,range:[s,w,w]}}function rl({offset:n,props:e},t,s){if(e[0].type!=="block-scalar-header")return s(e[0],"IMPOSSIBLE","Block scalar header not found"),null;const{source:r}=e[0],i=r[0];let o=0,a="",l=-1;for(let p=1;p<r.length;++p){const m=r[p];if(!a&&(m==="-"||m==="+"))a=m;else{const w=Number(m);!o&&w?o=w:l===-1&&(l=n+p)}}l!==-1&&s(l,"UNEXPECTED_TOKEN",`Block scalar header includes extra characters: ${r}`);let d=!1,f="",u=r.length;for(let p=1;p<e.length;++p){const m=e[p];switch(m.type){case"space":d=!0;case"newline":u+=m.source.length;break;case"comment":t&&!d&&s(m,"MISSING_CHAR","Comments must be separated from other tokens by white space characters"),u+=m.source.length,f=m.source.substring(1);break;case"error":s(m,"UNEXPECTED_TOKEN",m.message),u+=m.source.length;break;default:{const w=`Unexpected token in block scalar header: ${m.type}`;s(m,"UNEXPECTED_TOKEN",w);const h=m.source;h&&typeof h=="string"&&(u+=h.length)}}}return{mode:i,indent:o,chomp:a,comment:f,length:u}}function il(n){const e=n.split(/\n( *)/),t=e[0],s=t.match(/^( *)/),i=[s!=null&&s[1]?[s[1],t.slice(s[1].length)]:["",t]];for(let o=1;o<e.length;o+=2)i.push([e[o],e[o+1]]);return i}function yr(n,e,t){const{offset:s,type:r,source:i,end:o}=n;let a,l;const d=(p,m,w)=>t(s+p,m,w);switch(r){case"scalar":a=$.PLAIN,l=ol(i,d);break;case"single-quoted-scalar":a=$.QUOTE_SINGLE,l=al(i,d);break;case"double-quoted-scalar":a=$.QUOTE_DOUBLE,l=ll(i,d);break;default:return t(n,"UNEXPECTED_TOKEN",`Expected a flow scalar value, but found: ${r}`),{value:"",type:null,comment:"",range:[s,s+i.length,s+i.length]}}const f=s+i.length,u=tt(o,f,e,t);return{value:l,type:a,comment:u.comment,range:[s,f,u.offset]}}function ol(n,e){let t="";switch(n[0]){case"	":t="a tab character";break;case",":t="flow indicator character ,";break;case"%":t="directive indicator character %";break;case"|":case">":{t=`block scalar indicator ${n[0]}`;break}case"@":case"`":{t=`reserved character ${n[0]}`;break}}return t&&e(0,"BAD_SCALAR_START",`Plain value cannot start with ${t}`),br(n)}function al(n,e){return(n[n.length-1]!=="'"||n.length===1)&&e(n.length,"MISSING_CHAR","Missing closing 'quote"),br(n.slice(1,-1)).replace(/''/g,"'")}function br(n){let e,t;try{e=new RegExp(`(.*?)(?<![ 	])[ 	]*\r?
`,"sy"),t=new RegExp(`[ 	]*(.*?)(?:(?<![ 	])[ 	]*)?\r?
`,"sy")}catch{e=/(.*?)[ \t]*\r?\n/sy,t=/[ \t]*(.*?)[ \t]*\r?\n/sy}let s=e.exec(n);if(!s)return n;let r=s[1],i=" ",o=e.lastIndex;for(t.lastIndex=o;s=t.exec(n);)s[1]===""?i===`
`?r+=i:i=`
`:(r+=i+s[1],i=" "),o=t.lastIndex;const a=/[ \t]*(.*)/sy;return a.lastIndex=o,s=a.exec(n),r+i+((s==null?void 0:s[1])??"")}function ll(n,e){let t="";for(let s=1;s<n.length-1;++s){const r=n[s];if(!(r==="\r"&&n[s+1]===`
`))if(r===`
`){const{fold:i,offset:o}=cl(n,s);t+=i,s=o}else if(r==="\\"){let i=n[++s];const o=dl[i];if(o)t+=o;else if(i===`
`)for(i=n[s+1];i===" "||i==="	";)i=n[++s+1];else if(i==="\r"&&n[s+1]===`
`)for(i=n[++s+1];i===" "||i==="	";)i=n[++s+1];else if(i==="x"||i==="u"||i==="U"){const a={x:2,u:4,U:8}[i];t+=ul(n,s+1,a,e),s+=a}else{const a=n.substr(s-1,2);e(s-1,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),t+=a}}else if(r===" "||r==="	"){const i=s;let o=n[s+1];for(;o===" "||o==="	";)o=n[++s+1];o!==`
`&&!(o==="\r"&&n[s+2]===`
`)&&(t+=s>i?n.slice(i,s+1):r)}else t+=r}return(n[n.length-1]!=='"'||n.length===1)&&e(n.length,"MISSING_CHAR",'Missing closing "quote'),t}function cl(n,e){let t="",s=n[e+1];for(;(s===" "||s==="	"||s===`
`||s==="\r")&&!(s==="\r"&&n[e+2]!==`
`);)s===`
`&&(t+=`
`),e+=1,s=n[e+1];return t||(t=" "),{fold:t,offset:e}}const dl={0:"\0",a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"	",v:"\v",N:"",_:" ",L:"\u2028",P:"\u2029"," ":" ",'"':'"',"/":"/","\\":"\\","	":"	"};function ul(n,e,t,s){const r=n.substr(e,t),o=r.length===t&&/^[0-9a-fA-F]+$/.test(r)?parseInt(r,16):NaN;if(isNaN(o)){const a=n.substr(e-2,t+2);return s(e-2,"BAD_DQ_ESCAPE",`Invalid escape sequence ${a}`),a}return String.fromCodePoint(o)}function wr(n,e,t,s){const{value:r,type:i,comment:o,range:a}=e.type==="block-scalar"?gr(n,e,s):yr(e,n.options.strict,s),l=t?n.directives.tagName(t.source,u=>s(t,"TAG_RESOLVE_FAILED",u)):null;let d;n.options.stringKeys&&n.atKey?d=n.schema[J]:l?d=fl(n.schema,r,l,t,s):e.type==="scalar"?d=pl(n,r,e,s):d=n.schema[J];let f;try{const u=d.resolve(r,p=>s(t??e,"TAG_RESOLVE_FAILED",p),n.options);f=I(u)?u:new $(u)}catch(u){const p=u instanceof Error?u.message:String(u);s(t??e,"TAG_RESOLVE_FAILED",p),f=new $(r)}return f.range=a,f.source=r,i&&(f.type=i),l&&(f.tag=l),d.format&&(f.format=d.format),o&&(f.comment=o),f}function fl(n,e,t,s,r){var a;if(t==="!")return n[J];const i=[];for(const l of n.tags)if(!l.collection&&l.tag===t)if(l.default&&l.test)i.push(l);else return l;for(const l of i)if((a=l.test)!=null&&a.test(e))return l;const o=n.knownTags[t];return o&&!o.collection?(n.tags.push(Object.assign({},o,{default:!1,test:void 0})),o):(r(s,"TAG_RESOLVE_FAILED",`Unresolved tag: ${t}`,t!=="tag:yaml.org,2002:str"),n[J])}function pl({atKey:n,directives:e,schema:t},s,r,i){const o=t.tags.find(a=>{var l;return(a.default===!0||n&&a.default==="key")&&((l=a.test)==null?void 0:l.test(s))})||t[J];if(t.compat){const a=t.compat.find(l=>{var d;return l.default&&((d=l.test)==null?void 0:d.test(s))})??t[J];if(o.tag!==a.tag){const l=e.tagString(o.tag),d=e.tagString(a.tag),f=`Value may be parsed as either ${l} or ${d}`;i(r,"TAG_RESOLVE_FAILED",f,!0)}}return o}function hl(n,e,t){if(e){t??(t=e.length);for(let s=t-1;s>=0;--s){let r=e[s];switch(r.type){case"space":case"comment":case"newline":n-=r.source.length;continue}for(r=e[++s];(r==null?void 0:r.type)==="space";)n+=r.source.length,r=e[++s];break}}return n}const ml={composeNode:xr,composeEmptyNode:jn};function xr(n,e,t,s){const r=n.atKey,{spaceBefore:i,comment:o,anchor:a,tag:l}=t;let d,f=!0;switch(e.type){case"alias":d=gl(n,e,s),(a||l)&&s(e,"ALIAS_PROPS","An alias node must not specify any properties");break;case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"block-scalar":d=wr(n,e,l,s),a&&(d.anchor=a.source.substring(1));break;case"block-map":case"block-seq":case"flow-collection":d=sl(ml,n,e,t,s),a&&(d.anchor=a.source.substring(1));break;default:{const u=e.type==="error"?e.message:`Unsupported token (type: ${e.type})`;s(e,"UNEXPECTED_TOKEN",u),d=jn(n,e.offset,void 0,null,t,s),f=!1}}return a&&d.anchor===""&&s(a,"BAD_ALIAS","Anchor cannot be an empty string"),r&&n.options.stringKeys&&(!I(d)||typeof d.value!="string"||d.tag&&d.tag!=="tag:yaml.org,2002:str")&&s(l??e,"NON_STRING_KEY","With stringKeys, all keys must be strings"),i&&(d.spaceBefore=!0),o&&(e.type==="scalar"&&e.source===""?d.comment=o:d.commentBefore=o),n.options.keepSourceTokens&&f&&(d.srcToken=e),d}function jn(n,e,t,s,{spaceBefore:r,comment:i,anchor:o,tag:a,end:l},d){const f={type:"scalar",offset:hl(e,t,s),indent:-1,source:""},u=wr(n,f,a,d);return o&&(u.anchor=o.source.substring(1),u.anchor===""&&d(o,"BAD_ALIAS","Anchor cannot be an empty string")),r&&(u.spaceBefore=!0),i&&(u.comment=i,u.range[2]=l),u}function gl({options:n},{offset:e,source:t,end:s},r){const i=new $t(t.substring(1));i.source===""&&r(e,"BAD_ALIAS","Alias cannot be an empty string"),i.source.endsWith(":")&&r(e+t.length-1,"BAD_ALIAS","Alias ending in : is ambiguous",!0);const o=e+t.length,a=tt(s,o,n.strict,r);return i.range=[e,o,a.offset],a.comment&&(i.comment=a.comment),i}function yl(n,e,{offset:t,start:s,value:r,end:i},o){const a=Object.assign({_directives:e},n),l=new Ve(void 0,a),d={atKey:!1,atRoot:!0,directives:l.directives,options:l.options,schema:l.schema},f=Le(s,{indicator:"doc-start",next:r??(i==null?void 0:i[0]),offset:t,onError:o,parentIndent:0,startOnNewline:!0});f.found&&(l.directives.docStart=!0,r&&(r.type==="block-map"||r.type==="block-seq")&&!f.hasNewline&&o(f.end,"MISSING_CHAR","Block collection cannot start on same line with directives-end marker")),l.contents=r?xr(d,r,f,o):jn(d,f.end,s,null,f,o);const u=l.contents.range[2],p=tt(i,u,!1,o);return p.comment&&(l.comment=p.comment),l.range=[t,u,p.offset],l}function ze(n){if(typeof n=="number")return[n,n+1];if(Array.isArray(n))return n.length===2?n:[n[0],n[1]];const{offset:e,source:t}=n;return[e,e+(typeof t=="string"?t.length:1)]}function Hn(n){var r;let e="",t=!1,s=!1;for(let i=0;i<n.length;++i){const o=n[i];switch(o[0]){case"#":e+=(e===""?"":s?`

`:`
`)+(o.substring(1)||" "),t=!0,s=!1;break;case"%":((r=n[i+1])==null?void 0:r[0])!=="#"&&(i+=1),t=!1;break;default:t||(s=!0),t=!1}}return{comment:e,afterEmptyLine:s}}class $n{constructor(e={}){this.doc=null,this.atDirectives=!1,this.prelude=[],this.errors=[],this.warnings=[],this.onError=(t,s,r,i)=>{const o=ze(t);i?this.warnings.push(new hr(o,s,r)):this.errors.push(new me(o,s,r))},this.directives=new V({version:e.version||"1.2"}),this.options=e}decorate(e,t){const{comment:s,afterEmptyLine:r}=Hn(this.prelude);if(s){const i=e.contents;if(t)e.comment=e.comment?`${e.comment}
${s}`:s;else if(r||e.directives.docStart||!i)e.commentBefore=s;else if(R(i)&&!i.flow&&i.items.length>0){let o=i.items[0];O(o)&&(o=o.key);const a=o.commentBefore;o.commentBefore=a?`${s}
${a}`:s}else{const o=i.commentBefore;i.commentBefore=o?`${s}
${o}`:s}}t?(Array.prototype.push.apply(e.errors,this.errors),Array.prototype.push.apply(e.warnings,this.warnings)):(e.errors=this.errors,e.warnings=this.warnings),this.prelude=[],this.errors=[],this.warnings=[]}streamInfo(){return{comment:Hn(this.prelude).comment,directives:this.directives,errors:this.errors,warnings:this.warnings}}*compose(e,t=!1,s=-1){for(const r of e)yield*this.next(r);yield*this.end(t,s)}*next(e){switch(e.type){case"directive":this.directives.add(e.source,(t,s,r)=>{const i=ze(e);i[0]+=t,this.onError(i,"BAD_DIRECTIVE",s,r)}),this.prelude.push(e.source),this.atDirectives=!0;break;case"document":{const t=yl(this.options,this.directives,e,this.onError);this.atDirectives&&!t.directives.docStart&&this.onError(e,"MISSING_CHAR","Missing directives-end/doc-start indicator line"),this.decorate(t,!1),this.doc&&(yield this.doc),this.doc=t,this.atDirectives=!1;break}case"byte-order-mark":case"space":break;case"comment":case"newline":this.prelude.push(e.source);break;case"error":{const t=e.source?`${e.message}: ${JSON.stringify(e.source)}`:e.message,s=new me(ze(e),"UNEXPECTED_TOKEN",t);this.atDirectives||!this.doc?this.errors.push(s):this.doc.errors.push(s);break}case"doc-end":{if(!this.doc){const s="Unexpected doc-end without preceding document";this.errors.push(new me(ze(e),"UNEXPECTED_TOKEN",s));break}this.doc.directives.docEnd=!0;const t=tt(e.end,e.offset+e.source.length,this.doc.options.strict,this.onError);if(this.decorate(this.doc,!0),t.comment){const s=this.doc.comment;this.doc.comment=s?`${s}
${t.comment}`:t.comment}this.doc.range[2]=t.offset;break}default:this.errors.push(new me(ze(e),"UNEXPECTED_TOKEN",`Unsupported token ${e.type}`))}}*end(e=!1,t=-1){if(this.doc)this.decorate(this.doc,!0),yield this.doc,this.doc=null;else if(e){const s=Object.assign({_directives:this.directives},this.options),r=new Ve(void 0,s);this.atDirectives&&this.onError(t,"MISSING_CHAR","Missing directives-end indicator line"),r.range=[0,t,t],this.decorate(r,!1),yield r}}}function bl(n,e=!0,t){if(n){const s=(r,i,o)=>{const a=typeof r=="number"?r:Array.isArray(r)?r[0]:r.offset;if(t)t(a,i,o);else throw new me([a,a+1],i,o)};switch(n.type){case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yr(n,e,s);case"block-scalar":return gr({options:{strict:e}},n,s)}}return null}function wl(n,e){const{implicitKey:t=!1,indent:s,inFlow:r=!1,offset:i=-1,type:o="PLAIN"}=e,a=Ze({type:o,value:n},{implicitKey:t,indent:s>0?" ".repeat(s):"",inFlow:r,options:{blockQuote:!0,lineWidth:-1}}),l=e.end??[{type:"newline",offset:-1,indent:s,source:`
`}];switch(a[0]){case"|":case">":{const d=a.indexOf(`
`),f=a.substring(0,d),u=a.substring(d+1)+`
`,p=[{type:"block-scalar-header",offset:i,indent:s,source:f}];return _r(p,l)||p.push({type:"newline",offset:-1,indent:s,source:`
`}),{type:"block-scalar",offset:i,indent:s,props:p,source:u}}case'"':return{type:"double-quoted-scalar",offset:i,indent:s,source:a,end:l};case"'":return{type:"single-quoted-scalar",offset:i,indent:s,source:a,end:l};default:return{type:"scalar",offset:i,indent:s,source:a,end:l}}}function xl(n,e,t={}){let{afterKey:s=!1,implicitKey:r=!1,inFlow:i=!1,type:o}=t,a="indent"in n?n.indent:null;if(s&&typeof a=="number"&&(a+=2),!o)switch(n.type){case"single-quoted-scalar":o="QUOTE_SINGLE";break;case"double-quoted-scalar":o="QUOTE_DOUBLE";break;case"block-scalar":{const d=n.props[0];if(d.type!=="block-scalar-header")throw new Error("Invalid block scalar header");o=d.source[0]===">"?"BLOCK_FOLDED":"BLOCK_LITERAL";break}default:o="PLAIN"}const l=Ze({type:o,value:e},{implicitKey:r||a===null,indent:a!==null&&a>0?" ".repeat(a):"",inFlow:i,options:{blockQuote:!0,lineWidth:-1}});switch(l[0]){case"|":case">":_l(n,l);break;case'"':Wt(n,l,"double-quoted-scalar");break;case"'":Wt(n,l,"single-quoted-scalar");break;default:Wt(n,l,"scalar")}}function _l(n,e){const t=e.indexOf(`
`),s=e.substring(0,t),r=e.substring(t+1)+`
`;if(n.type==="block-scalar"){const i=n.props[0];if(i.type!=="block-scalar-header")throw new Error("Invalid block scalar header");i.source=s,n.source=r}else{const{offset:i}=n,o="indent"in n?n.indent:-1,a=[{type:"block-scalar-header",offset:i,indent:o,source:s}];_r(a,"end"in n?n.end:void 0)||a.push({type:"newline",offset:-1,indent:o,source:`
`});for(const l of Object.keys(n))l!=="type"&&l!=="offset"&&delete n[l];Object.assign(n,{type:"block-scalar",indent:o,props:a,source:r})}}function _r(n,e){if(e)for(const t of e)switch(t.type){case"space":case"comment":n.push(t);break;case"newline":return n.push(t),!0}return!1}function Wt(n,e,t){switch(n.type){case"scalar":case"double-quoted-scalar":case"single-quoted-scalar":n.type=t,n.source=e;break;case"block-scalar":{const s=n.props.slice(1);let r=e.length;n.props[0].type==="block-scalar-header"&&(r-=n.props[0].source.length);for(const i of s)i.offset+=r;delete n.props,Object.assign(n,{type:t,source:e,end:s});break}case"block-map":case"block-seq":{const r={type:"newline",offset:n.offset+e.length,indent:n.indent,source:`
`};delete n.items,Object.assign(n,{type:t,source:e,end:[r]});break}default:{const s="indent"in n?n.indent:-1,r="end"in n&&Array.isArray(n.end)?n.end.filter(i=>i.type==="space"||i.type==="comment"||i.type==="newline"):[];for(const i of Object.keys(n))i!=="type"&&i!=="offset"&&delete n[i];Object.assign(n,{type:t,indent:s,source:e,end:r})}}}const vl=n=>"type"in n?vt(n):mt(n);function vt(n){switch(n.type){case"block-scalar":{let e="";for(const t of n.props)e+=vt(t);return e+n.source}case"block-map":case"block-seq":{let e="";for(const t of n.items)e+=mt(t);return e}case"flow-collection":{let e=n.start.source;for(const t of n.items)e+=mt(t);for(const t of n.end)e+=t.source;return e}case"document":{let e=mt(n);if(n.end)for(const t of n.end)e+=t.source;return e}default:{let e=n.source;if("end"in n&&n.end)for(const t of n.end)e+=t.source;return e}}}function mt({start:n,key:e,sep:t,value:s}){let r="";for(const i of n)r+=i.source;if(e&&(r+=vt(e)),t)for(const i of t)r+=i.source;return s&&(r+=vt(s)),r}const an=Symbol("break visit"),Nl=Symbol("skip children"),vr=Symbol("remove item");function ye(n,e){"type"in n&&n.type==="document"&&(n={start:n.start,value:n.value}),Nr(Object.freeze([]),n,e)}ye.BREAK=an;ye.SKIP=Nl;ye.REMOVE=vr;ye.itemAtPath=(n,e)=>{let t=n;for(const[s,r]of e){const i=t==null?void 0:t[s];if(i&&"items"in i)t=i.items[r];else return}return t};ye.parentCollection=(n,e)=>{const t=ye.itemAtPath(n,e.slice(0,-1)),s=e[e.length-1][0],r=t==null?void 0:t[s];if(r&&"items"in r)return r;throw new Error("Parent collection not found")};function Nr(n,e,t){let s=t(e,n);if(typeof s=="symbol")return s;for(const r of["key","value"]){const i=e[r];if(i&&"items"in i){for(let o=0;o<i.items.length;++o){const a=Nr(Object.freeze(n.concat([[r,o]])),i.items[o],t);if(typeof a=="number")o=a-1;else{if(a===an)return an;a===vr&&(i.items.splice(o,1),o-=1)}}typeof s=="function"&&r==="key"&&(s=s(e,n))}}return typeof s=="function"?s(e,n):s}const Pt="\uFEFF",Bt="",Dt="",Je="",kl=n=>!!n&&"items"in n,Sl=n=>!!n&&(n.type==="scalar"||n.type==="single-quoted-scalar"||n.type==="double-quoted-scalar"||n.type==="block-scalar");function jl(n){switch(n){case Pt:return"<BOM>";case Bt:return"<DOC>";case Dt:return"<FLOW_END>";case Je:return"<SCALAR>";default:return JSON.stringify(n)}}function kr(n){switch(n){case Pt:return"byte-order-mark";case Bt:return"doc-mode";case Dt:return"flow-error-end";case Je:return"scalar";case"---":return"doc-start";case"...":return"doc-end";case"":case`
`:case`\r
`:return"newline";case"-":return"seq-item-ind";case"?":return"explicit-key-ind";case":":return"map-value-ind";case"{":return"flow-map-start";case"}":return"flow-map-end";case"[":return"flow-seq-start";case"]":return"flow-seq-end";case",":return"comma"}switch(n[0]){case" ":case"	":return"space";case"#":return"comment";case"%":return"directive-line";case"*":return"alias";case"&":return"anchor";case"!":return"tag";case"'":return"single-quoted-scalar";case'"':return"double-quoted-scalar";case"|":case">":return"block-scalar-header"}return null}const $l=Object.freeze(Object.defineProperty({__proto__:null,BOM:Pt,DOCUMENT:Bt,FLOW_END:Dt,SCALAR:Je,createScalarToken:wl,isCollection:kl,isScalar:Sl,prettyToken:jl,resolveAsScalar:bl,setScalarValue:xl,stringify:vl,tokenType:kr,visit:ye},Symbol.toStringTag,{value:"Module"}));function W(n){switch(n){case void 0:case" ":case`
`:case"\r":case"	":return!0;default:return!1}}const Yn=new Set("0123456789ABCDEFabcdef"),Al=new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"),lt=new Set(",[]{}"),Cl=new Set(` ,[]{}
\r	`),Ht=n=>!n||Cl.has(n);class Sr{constructor(){this.atEnd=!1,this.blockScalarIndent=-1,this.blockScalarKeep=!1,this.buffer="",this.flowKey=!1,this.flowLevel=0,this.indentNext=0,this.indentValue=0,this.lineEndPos=null,this.next=null,this.pos=0}*lex(e,t=!1){if(e){if(typeof e!="string")throw TypeError("source is not a string");this.buffer=this.buffer?this.buffer+e:e,this.lineEndPos=null}this.atEnd=!t;let s=this.next??"stream";for(;s&&(t||this.hasChars(1));)s=yield*this.parseNext(s)}atLineEnd(){let e=this.pos,t=this.buffer[e];for(;t===" "||t==="	";)t=this.buffer[++e];return!t||t==="#"||t===`
`?!0:t==="\r"?this.buffer[e+1]===`
`:!1}charAt(e){return this.buffer[this.pos+e]}continueScalar(e){let t=this.buffer[e];if(this.indentNext>0){let s=0;for(;t===" ";)t=this.buffer[++s+e];if(t==="\r"){const r=this.buffer[s+e+1];if(r===`
`||!r&&!this.atEnd)return e+s+1}return t===`
`||s>=this.indentNext||!t&&!this.atEnd?e+s:-1}if(t==="-"||t==="."){const s=this.buffer.substr(e,3);if((s==="---"||s==="...")&&W(this.buffer[e+3]))return-1}return e}getLine(){let e=this.lineEndPos;return(typeof e!="number"||e!==-1&&e<this.pos)&&(e=this.buffer.indexOf(`
`,this.pos),this.lineEndPos=e),e===-1?this.atEnd?this.buffer.substring(this.pos):null:(this.buffer[e-1]==="\r"&&(e-=1),this.buffer.substring(this.pos,e))}hasChars(e){return this.pos+e<=this.buffer.length}setNext(e){return this.buffer=this.buffer.substring(this.pos),this.pos=0,this.lineEndPos=null,this.next=e,null}peek(e){return this.buffer.substr(this.pos,e)}*parseNext(e){switch(e){case"stream":return yield*this.parseStream();case"line-start":return yield*this.parseLineStart();case"block-start":return yield*this.parseBlockStart();case"doc":return yield*this.parseDocument();case"flow":return yield*this.parseFlowCollection();case"quoted-scalar":return yield*this.parseQuotedScalar();case"block-scalar":return yield*this.parseBlockScalar();case"plain-scalar":return yield*this.parsePlainScalar()}}*parseStream(){let e=this.getLine();if(e===null)return this.setNext("stream");if(e[0]===Pt&&(yield*this.pushCount(1),e=e.substring(1)),e[0]==="%"){let t=e.length,s=e.indexOf("#");for(;s!==-1;){const i=e[s-1];if(i===" "||i==="	"){t=s-1;break}else s=e.indexOf("#",s+1)}for(;;){const i=e[t-1];if(i===" "||i==="	")t-=1;else break}const r=(yield*this.pushCount(t))+(yield*this.pushSpaces(!0));return yield*this.pushCount(e.length-r),this.pushNewline(),"stream"}if(this.atLineEnd()){const t=yield*this.pushSpaces(!0);return yield*this.pushCount(e.length-t),yield*this.pushNewline(),"stream"}return yield Bt,yield*this.parseLineStart()}*parseLineStart(){const e=this.charAt(0);if(!e&&!this.atEnd)return this.setNext("line-start");if(e==="-"||e==="."){if(!this.atEnd&&!this.hasChars(4))return this.setNext("line-start");const t=this.peek(3);if((t==="---"||t==="...")&&W(this.charAt(3)))return yield*this.pushCount(3),this.indentValue=0,this.indentNext=0,t==="---"?"doc":"stream"}return this.indentValue=yield*this.pushSpaces(!1),this.indentNext>this.indentValue&&!W(this.charAt(1))&&(this.indentNext=this.indentValue),yield*this.parseBlockStart()}*parseBlockStart(){const[e,t]=this.peek(2);if(!t&&!this.atEnd)return this.setNext("block-start");if((e==="-"||e==="?"||e===":")&&W(t)){const s=(yield*this.pushCount(1))+(yield*this.pushSpaces(!0));return this.indentNext=this.indentValue+1,this.indentValue+=s,yield*this.parseBlockStart()}return"doc"}*parseDocument(){yield*this.pushSpaces(!0);const e=this.getLine();if(e===null)return this.setNext("doc");let t=yield*this.pushIndicators();switch(e[t]){case"#":yield*this.pushCount(e.length-t);case void 0:return yield*this.pushNewline(),yield*this.parseLineStart();case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel=1,"flow";case"}":case"]":return yield*this.pushCount(1),"doc";case"*":return yield*this.pushUntil(Ht),"doc";case'"':case"'":return yield*this.parseQuotedScalar();case"|":case">":return t+=yield*this.parseBlockScalarHeader(),t+=yield*this.pushSpaces(!0),yield*this.pushCount(e.length-t),yield*this.pushNewline(),yield*this.parseBlockScalar();default:return yield*this.parsePlainScalar()}}*parseFlowCollection(){let e,t,s=-1;do e=yield*this.pushNewline(),e>0?(t=yield*this.pushSpaces(!1),this.indentValue=s=t):t=0,t+=yield*this.pushSpaces(!0);while(e+t>0);const r=this.getLine();if(r===null)return this.setNext("flow");if((s!==-1&&s<this.indentNext&&r[0]!=="#"||s===0&&(r.startsWith("---")||r.startsWith("..."))&&W(r[3]))&&!(s===this.indentNext-1&&this.flowLevel===1&&(r[0]==="]"||r[0]==="}")))return this.flowLevel=0,yield Dt,yield*this.parseLineStart();let i=0;for(;r[i]===",";)i+=yield*this.pushCount(1),i+=yield*this.pushSpaces(!0),this.flowKey=!1;switch(i+=yield*this.pushIndicators(),r[i]){case void 0:return"flow";case"#":return yield*this.pushCount(r.length-i),"flow";case"{":case"[":return yield*this.pushCount(1),this.flowKey=!1,this.flowLevel+=1,"flow";case"}":case"]":return yield*this.pushCount(1),this.flowKey=!0,this.flowLevel-=1,this.flowLevel?"flow":"doc";case"*":return yield*this.pushUntil(Ht),"flow";case'"':case"'":return this.flowKey=!0,yield*this.parseQuotedScalar();case":":{const o=this.charAt(1);if(this.flowKey||W(o)||o===",")return this.flowKey=!1,yield*this.pushCount(1),yield*this.pushSpaces(!0),"flow"}default:return this.flowKey=!1,yield*this.parsePlainScalar()}}*parseQuotedScalar(){const e=this.charAt(0);let t=this.buffer.indexOf(e,this.pos+1);if(e==="'")for(;t!==-1&&this.buffer[t+1]==="'";)t=this.buffer.indexOf("'",t+2);else for(;t!==-1;){let i=0;for(;this.buffer[t-1-i]==="\\";)i+=1;if(i%2===0)break;t=this.buffer.indexOf('"',t+1)}const s=this.buffer.substring(0,t);let r=s.indexOf(`
`,this.pos);if(r!==-1){for(;r!==-1;){const i=this.continueScalar(r+1);if(i===-1)break;r=s.indexOf(`
`,i)}r!==-1&&(t=r-(s[r-1]==="\r"?2:1))}if(t===-1){if(!this.atEnd)return this.setNext("quoted-scalar");t=this.buffer.length}return yield*this.pushToIndex(t+1,!1),this.flowLevel?"flow":"doc"}*parseBlockScalarHeader(){this.blockScalarIndent=-1,this.blockScalarKeep=!1;let e=this.pos;for(;;){const t=this.buffer[++e];if(t==="+")this.blockScalarKeep=!0;else if(t>"0"&&t<="9")this.blockScalarIndent=Number(t)-1;else if(t!=="-")break}return yield*this.pushUntil(t=>W(t)||t==="#")}*parseBlockScalar(){let e=this.pos-1,t=0,s;e:for(let i=this.pos;s=this.buffer[i];++i)switch(s){case" ":t+=1;break;case`
`:e=i,t=0;break;case"\r":{const o=this.buffer[i+1];if(!o&&!this.atEnd)return this.setNext("block-scalar");if(o===`
`)break}default:break e}if(!s&&!this.atEnd)return this.setNext("block-scalar");if(t>=this.indentNext){this.blockScalarIndent===-1?this.indentNext=t:this.indentNext=this.blockScalarIndent+(this.indentNext===0?1:this.indentNext);do{const i=this.continueScalar(e+1);if(i===-1)break;e=this.buffer.indexOf(`
`,i)}while(e!==-1);if(e===-1){if(!this.atEnd)return this.setNext("block-scalar");e=this.buffer.length}}let r=e+1;for(s=this.buffer[r];s===" ";)s=this.buffer[++r];if(s==="	"){for(;s==="	"||s===" "||s==="\r"||s===`
`;)s=this.buffer[++r];e=r-1}else if(!this.blockScalarKeep)do{let i=e-1,o=this.buffer[i];o==="\r"&&(o=this.buffer[--i]);const a=i;for(;o===" ";)o=this.buffer[--i];if(o===`
`&&i>=this.pos&&i+1+t>a)e=i;else break}while(!0);return yield Je,yield*this.pushToIndex(e+1,!0),yield*this.parseLineStart()}*parsePlainScalar(){const e=this.flowLevel>0;let t=this.pos-1,s=this.pos-1,r;for(;r=this.buffer[++s];)if(r===":"){const i=this.buffer[s+1];if(W(i)||e&&lt.has(i))break;t=s}else if(W(r)){let i=this.buffer[s+1];if(r==="\r"&&(i===`
`?(s+=1,r=`
`,i=this.buffer[s+1]):t=s),i==="#"||e&&lt.has(i))break;if(r===`
`){const o=this.continueScalar(s+1);if(o===-1)break;s=Math.max(s,o-2)}}else{if(e&&lt.has(r))break;t=s}return!r&&!this.atEnd?this.setNext("plain-scalar"):(yield Je,yield*this.pushToIndex(t+1,!0),e?"flow":"doc")}*pushCount(e){return e>0?(yield this.buffer.substr(this.pos,e),this.pos+=e,e):0}*pushToIndex(e,t){const s=this.buffer.slice(this.pos,e);return s?(yield s,this.pos+=s.length,s.length):(t&&(yield""),0)}*pushIndicators(){switch(this.charAt(0)){case"!":return(yield*this.pushTag())+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"&":return(yield*this.pushUntil(Ht))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators());case"-":case"?":case":":{const e=this.flowLevel>0,t=this.charAt(1);if(W(t)||e&&lt.has(t))return e?this.flowKey&&(this.flowKey=!1):this.indentNext=this.indentValue+1,(yield*this.pushCount(1))+(yield*this.pushSpaces(!0))+(yield*this.pushIndicators())}}return 0}*pushTag(){if(this.charAt(1)==="<"){let e=this.pos+2,t=this.buffer[e];for(;!W(t)&&t!==">";)t=this.buffer[++e];return yield*this.pushToIndex(t===">"?e+1:e,!1)}else{let e=this.pos+1,t=this.buffer[e];for(;t;)if(Al.has(t))t=this.buffer[++e];else if(t==="%"&&Yn.has(this.buffer[e+1])&&Yn.has(this.buffer[e+2]))t=this.buffer[e+=3];else break;return yield*this.pushToIndex(e,!1)}}*pushNewline(){const e=this.buffer[this.pos];return e===`
`?yield*this.pushCount(1):e==="\r"&&this.charAt(1)===`
`?yield*this.pushCount(2):0}*pushSpaces(e){let t=this.pos-1,s;do s=this.buffer[++t];while(s===" "||e&&s==="	");const r=t-this.pos;return r>0&&(yield this.buffer.substr(this.pos,r),this.pos=t),r}*pushUntil(e){let t=this.pos,s=this.buffer[t];for(;!e(s);)s=this.buffer[++t];return yield*this.pushToIndex(t,!1)}}class jr{constructor(){this.lineStarts=[],this.addNewLine=e=>this.lineStarts.push(e),this.linePos=e=>{let t=0,s=this.lineStarts.length;for(;t<s;){const i=t+s>>1;this.lineStarts[i]<e?t=i+1:s=i}if(this.lineStarts[t]===e)return{line:t+1,col:1};if(t===0)return{line:0,col:e};const r=this.lineStarts[t-1];return{line:t,col:e-r+1}}}}function ce(n,e){for(let t=0;t<n.length;++t)if(n[t].type===e)return!0;return!1}function Jn(n){for(let e=0;e<n.length;++e)switch(n[e].type){case"space":case"comment":case"newline":break;default:return e}return-1}function $r(n){switch(n==null?void 0:n.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":case"flow-collection":return!0;default:return!1}}function ct(n){switch(n.type){case"document":return n.start;case"block-map":{const e=n.items[n.items.length-1];return e.sep??e.start}case"block-seq":return n.items[n.items.length-1].start;default:return[]}}function ve(n){var t;if(n.length===0)return[];let e=n.length;e:for(;--e>=0;)switch(n[e].type){case"doc-start":case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":case"newline":break e}for(;((t=n[++e])==null?void 0:t.type)==="space";);return n.splice(e,n.length)}function Qn(n){if(n.start.type==="flow-seq-start")for(const e of n.items)e.sep&&!e.value&&!ce(e.start,"explicit-key-ind")&&!ce(e.sep,"map-value-ind")&&(e.key&&(e.value=e.key),delete e.key,$r(e.value)?e.value.end?Array.prototype.push.apply(e.value.end,e.sep):e.value.end=e.sep:Array.prototype.push.apply(e.start,e.sep),delete e.sep)}class An{constructor(e){this.atNewLine=!0,this.atScalar=!1,this.indent=0,this.offset=0,this.onKeyLine=!1,this.stack=[],this.source="",this.type="",this.lexer=new Sr,this.onNewLine=e}*parse(e,t=!1){this.onNewLine&&this.offset===0&&this.onNewLine(0);for(const s of this.lexer.lex(e,t))yield*this.next(s);t||(yield*this.end())}*next(e){if(this.source=e,this.atScalar){this.atScalar=!1,yield*this.step(),this.offset+=e.length;return}const t=kr(e);if(t)if(t==="scalar")this.atNewLine=!1,this.atScalar=!0,this.type="scalar";else{switch(this.type=t,yield*this.step(),t){case"newline":this.atNewLine=!0,this.indent=0,this.onNewLine&&this.onNewLine(this.offset+e.length);break;case"space":this.atNewLine&&e[0]===" "&&(this.indent+=e.length);break;case"explicit-key-ind":case"map-value-ind":case"seq-item-ind":this.atNewLine&&(this.indent+=e.length);break;case"doc-mode":case"flow-error-end":return;default:this.atNewLine=!1}this.offset+=e.length}else{const s=`Not a YAML token: ${e}`;yield*this.pop({type:"error",offset:this.offset,message:s,source:e}),this.offset+=e.length}}*end(){for(;this.stack.length>0;)yield*this.pop()}get sourceToken(){return{type:this.type,offset:this.offset,indent:this.indent,source:this.source}}*step(){const e=this.peek(1);if(this.type==="doc-end"&&(e==null?void 0:e.type)!=="doc-end"){for(;this.stack.length>0;)yield*this.pop();this.stack.push({type:"doc-end",offset:this.offset,source:this.source});return}if(!e)return yield*this.stream();switch(e.type){case"document":return yield*this.document(e);case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return yield*this.scalar(e);case"block-scalar":return yield*this.blockScalar(e);case"block-map":return yield*this.blockMap(e);case"block-seq":return yield*this.blockSequence(e);case"flow-collection":return yield*this.flowCollection(e);case"doc-end":return yield*this.documentEnd(e)}yield*this.pop()}peek(e){return this.stack[this.stack.length-e]}*pop(e){const t=e??this.stack.pop();if(!t)yield{type:"error",offset:this.offset,source:"",message:"Tried to pop an empty stack"};else if(this.stack.length===0)yield t;else{const s=this.peek(1);switch(t.type==="block-scalar"?t.indent="indent"in s?s.indent:0:t.type==="flow-collection"&&s.type==="document"&&(t.indent=0),t.type==="flow-collection"&&Qn(t),s.type){case"document":s.value=t;break;case"block-scalar":s.props.push(t);break;case"block-map":{const r=s.items[s.items.length-1];if(r.value){s.items.push({start:[],key:t,sep:[]}),this.onKeyLine=!0;return}else if(r.sep)r.value=t;else{Object.assign(r,{key:t,sep:[]}),this.onKeyLine=!r.explicitKey;return}break}case"block-seq":{const r=s.items[s.items.length-1];r.value?s.items.push({start:[],value:t}):r.value=t;break}case"flow-collection":{const r=s.items[s.items.length-1];!r||r.value?s.items.push({start:[],key:t,sep:[]}):r.sep?r.value=t:Object.assign(r,{key:t,sep:[]});return}default:yield*this.pop(),yield*this.pop(t)}if((s.type==="document"||s.type==="block-map"||s.type==="block-seq")&&(t.type==="block-map"||t.type==="block-seq")){const r=t.items[t.items.length-1];r&&!r.sep&&!r.value&&r.start.length>0&&Jn(r.start)===-1&&(t.indent===0||r.start.every(i=>i.type!=="comment"||i.indent<t.indent))&&(s.type==="document"?s.end=r.start:s.items.push({start:r.start}),t.items.splice(-1,1))}}}*stream(){switch(this.type){case"directive-line":yield{type:"directive",offset:this.offset,source:this.source};return;case"byte-order-mark":case"space":case"comment":case"newline":yield this.sourceToken;return;case"doc-mode":case"doc-start":{const e={type:"document",offset:this.offset,start:[]};this.type==="doc-start"&&e.start.push(this.sourceToken),this.stack.push(e);return}}yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML stream`,source:this.source}}*document(e){if(e.value)return yield*this.lineEnd(e);switch(this.type){case"doc-start":{Jn(e.start)!==-1?(yield*this.pop(),yield*this.step()):e.start.push(this.sourceToken);return}case"anchor":case"tag":case"space":case"comment":case"newline":e.start.push(this.sourceToken);return}const t=this.startBlockValue(e);t?this.stack.push(t):yield{type:"error",offset:this.offset,message:`Unexpected ${this.type} token in YAML document`,source:this.source}}*scalar(e){if(this.type==="map-value-ind"){const t=ct(this.peek(2)),s=ve(t);let r;e.end?(r=e.end,r.push(this.sourceToken),delete e.end):r=[this.sourceToken];const i={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:s,key:e,sep:r}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=i}else yield*this.lineEnd(e)}*blockScalar(e){switch(this.type){case"space":case"comment":case"newline":e.props.push(this.sourceToken);return;case"scalar":if(e.source=this.source,this.atNewLine=!0,this.indent=0,this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}yield*this.pop();break;default:yield*this.pop(),yield*this.step()}}*blockMap(e){var s;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(this.onKeyLine=!1,t.value){const r="end"in t.value?t.value.end:void 0,i=Array.isArray(r)?r[r.length-1]:void 0;(i==null?void 0:i.type)==="comment"?r==null||r.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else if(t.sep)t.sep.push(this.sourceToken);else{if(this.atIndentedComment(t.start,e.indent)){const r=e.items[e.items.length-2],i=(s=r==null?void 0:r.value)==null?void 0:s.end;if(Array.isArray(i)){Array.prototype.push.apply(i,t.start),i.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return}if(this.indent>=e.indent){const r=!this.onKeyLine&&this.indent===e.indent,i=r&&(t.sep||t.explicitKey)&&this.type!=="seq-item-ind";let o=[];if(i&&t.sep&&!t.value){const a=[];for(let l=0;l<t.sep.length;++l){const d=t.sep[l];switch(d.type){case"newline":a.push(l);break;case"space":break;case"comment":d.indent>e.indent&&(a.length=0);break;default:a.length=0}}a.length>=2&&(o=t.sep.splice(a[1]))}switch(this.type){case"anchor":case"tag":i||t.value?(o.push(this.sourceToken),e.items.push({start:o}),this.onKeyLine=!0):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"explicit-key-ind":!t.sep&&!t.explicitKey?(t.start.push(this.sourceToken),t.explicitKey=!0):i||t.value?(o.push(this.sourceToken),e.items.push({start:o,explicitKey:!0})):this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken],explicitKey:!0}]}),this.onKeyLine=!0;return;case"map-value-ind":if(t.explicitKey)if(t.sep)if(t.value)e.items.push({start:[],key:null,sep:[this.sourceToken]});else if(ce(t.sep,"map-value-ind"))this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:o,key:null,sep:[this.sourceToken]}]});else if($r(t.key)&&!ce(t.sep,"newline")){const a=ve(t.start),l=t.key,d=t.sep;d.push(this.sourceToken),delete t.key,delete t.sep,this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:l,sep:d}]})}else o.length>0?t.sep=t.sep.concat(o,this.sourceToken):t.sep.push(this.sourceToken);else if(ce(t.start,"newline"))Object.assign(t,{key:null,sep:[this.sourceToken]});else{const a=ve(t.start);this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:a,key:null,sep:[this.sourceToken]}]})}else t.sep?t.value||i?e.items.push({start:o,key:null,sep:[this.sourceToken]}):ce(t.sep,"map-value-ind")?this.stack.push({type:"block-map",offset:this.offset,indent:this.indent,items:[{start:[],key:null,sep:[this.sourceToken]}]}):t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});this.onKeyLine=!0;return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const a=this.flowScalar(this.type);i||t.value?(e.items.push({start:o,key:a,sep:[]}),this.onKeyLine=!0):t.sep?this.stack.push(a):(Object.assign(t,{key:a,sep:[]}),this.onKeyLine=!0);return}default:{const a=this.startBlockValue(e);if(a){if(a.type==="block-seq"){if(!t.explicitKey&&t.sep&&!ce(t.sep,"newline")){yield*this.pop({type:"error",offset:this.offset,message:"Unexpected block-seq-ind on same line with key",source:this.source});return}}else r&&e.items.push({start:o});this.stack.push(a);return}}}}yield*this.pop(),yield*this.step()}*blockSequence(e){var s;const t=e.items[e.items.length-1];switch(this.type){case"newline":if(t.value){const r="end"in t.value?t.value.end:void 0,i=Array.isArray(r)?r[r.length-1]:void 0;(i==null?void 0:i.type)==="comment"?r==null||r.push(this.sourceToken):e.items.push({start:[this.sourceToken]})}else t.start.push(this.sourceToken);return;case"space":case"comment":if(t.value)e.items.push({start:[this.sourceToken]});else{if(this.atIndentedComment(t.start,e.indent)){const r=e.items[e.items.length-2],i=(s=r==null?void 0:r.value)==null?void 0:s.end;if(Array.isArray(i)){Array.prototype.push.apply(i,t.start),i.push(this.sourceToken),e.items.pop();return}}t.start.push(this.sourceToken)}return;case"anchor":case"tag":if(t.value||this.indent<=e.indent)break;t.start.push(this.sourceToken);return;case"seq-item-ind":if(this.indent!==e.indent)break;t.value||ce(t.start,"seq-item-ind")?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return}if(this.indent>e.indent){const r=this.startBlockValue(e);if(r){this.stack.push(r);return}}yield*this.pop(),yield*this.step()}*flowCollection(e){const t=e.items[e.items.length-1];if(this.type==="flow-error-end"){let s;do yield*this.pop(),s=this.peek(1);while((s==null?void 0:s.type)==="flow-collection")}else if(e.end.length===0){switch(this.type){case"comma":case"explicit-key-ind":!t||t.sep?e.items.push({start:[this.sourceToken]}):t.start.push(this.sourceToken);return;case"map-value-ind":!t||t.value?e.items.push({start:[],key:null,sep:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):Object.assign(t,{key:null,sep:[this.sourceToken]});return;case"space":case"comment":case"newline":case"anchor":case"tag":!t||t.value?e.items.push({start:[this.sourceToken]}):t.sep?t.sep.push(this.sourceToken):t.start.push(this.sourceToken);return;case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":{const r=this.flowScalar(this.type);!t||t.value?e.items.push({start:[],key:r,sep:[]}):t.sep?this.stack.push(r):Object.assign(t,{key:r,sep:[]});return}case"flow-map-end":case"flow-seq-end":e.end.push(this.sourceToken);return}const s=this.startBlockValue(e);s?this.stack.push(s):(yield*this.pop(),yield*this.step())}else{const s=this.peek(2);if(s.type==="block-map"&&(this.type==="map-value-ind"&&s.indent===e.indent||this.type==="newline"&&!s.items[s.items.length-1].sep))yield*this.pop(),yield*this.step();else if(this.type==="map-value-ind"&&s.type!=="flow-collection"){const r=ct(s),i=ve(r);Qn(e);const o=e.end.splice(1,e.end.length);o.push(this.sourceToken);const a={type:"block-map",offset:e.offset,indent:e.indent,items:[{start:i,key:e,sep:o}]};this.onKeyLine=!0,this.stack[this.stack.length-1]=a}else yield*this.lineEnd(e)}}flowScalar(e){if(this.onNewLine){let t=this.source.indexOf(`
`)+1;for(;t!==0;)this.onNewLine(this.offset+t),t=this.source.indexOf(`
`,t)+1}return{type:e,offset:this.offset,indent:this.indent,source:this.source}}startBlockValue(e){switch(this.type){case"alias":case"scalar":case"single-quoted-scalar":case"double-quoted-scalar":return this.flowScalar(this.type);case"block-scalar-header":return{type:"block-scalar",offset:this.offset,indent:this.indent,props:[this.sourceToken],source:""};case"flow-map-start":case"flow-seq-start":return{type:"flow-collection",offset:this.offset,indent:this.indent,start:this.sourceToken,items:[],end:[]};case"seq-item-ind":return{type:"block-seq",offset:this.offset,indent:this.indent,items:[{start:[this.sourceToken]}]};case"explicit-key-ind":{this.onKeyLine=!0;const t=ct(e),s=ve(t);return s.push(this.sourceToken),{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,explicitKey:!0}]}}case"map-value-ind":{this.onKeyLine=!0;const t=ct(e),s=ve(t);return{type:"block-map",offset:this.offset,indent:this.indent,items:[{start:s,key:null,sep:[this.sourceToken]}]}}}return null}atIndentedComment(e,t){return this.type!=="comment"||this.indent<=t?!1:e.every(s=>s.type==="newline"||s.type==="space")}*documentEnd(e){this.type!=="doc-mode"&&(e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop()))}*lineEnd(e){switch(this.type){case"comma":case"doc-start":case"doc-end":case"flow-seq-end":case"flow-map-end":case"map-value-ind":yield*this.pop(),yield*this.step();break;case"newline":this.onKeyLine=!1;case"space":case"comment":default:e.end?e.end.push(this.sourceToken):e.end=[this.sourceToken],this.type==="newline"&&(yield*this.pop())}}}function Ar(n){const e=n.prettyErrors!==!1;return{lineCounter:n.lineCounter||e&&new jr||null,prettyErrors:e}}function El(n,e={}){const{lineCounter:t,prettyErrors:s}=Ar(e),r=new An(t==null?void 0:t.addNewLine),i=new $n(e),o=Array.from(i.compose(r.parse(n)));if(s&&t)for(const a of o)a.errors.forEach(_t(n,t)),a.warnings.forEach(_t(n,t));return o.length>0?o:Object.assign([],{empty:!0},i.streamInfo())}function Cr(n,e={}){const{lineCounter:t,prettyErrors:s}=Ar(e),r=new An(t==null?void 0:t.addNewLine),i=new $n(e);let o=null;for(const a of i.compose(r.parse(n),!0,n.length))if(!o)o=a;else if(o.options.logLevel!=="silent"){o.errors.push(new me(a.range.slice(0,2),"MULTIPLE_DOCS","Source contains multiple documents; please use YAML.parseAllDocuments()"));break}return s&&t&&(o.errors.forEach(_t(n,t)),o.warnings.forEach(_t(n,t))),o}function Il(n,e,t){let s;typeof e=="function"?s=e:t===void 0&&e&&typeof e=="object"&&(t=e);const r=Cr(n,t);if(!r)return null;if(r.warnings.forEach(i=>Hs(r.options.logLevel,i)),r.errors.length>0){if(r.options.logLevel!=="silent")throw r.errors[0];r.errors=[]}return r.toJS(Object.assign({reviver:s},t))}function Tl(n,e,t){let s=null;if(typeof e=="function"||Array.isArray(e)?s=e:t===void 0&&e&&(t=e),typeof t=="string"&&(t=t.length),typeof t=="number"){const r=Math.round(t);t=r<1?void 0:r>8?{indent:8}:{indent:r}}if(n===void 0){const{keepUndefined:r}=t??e??{};if(!r)return}return be(n)&&!s?n.toString(t):new Ve(n,s,t).toString(t)}const Er=Object.freeze(Object.defineProperty({__proto__:null,Alias:$t,CST:$l,Composer:$n,Document:Ve,Lexer:Sr,LineCounter:jr,Pair:F,Parser:An,Scalar:$,Schema:Mt,YAMLError:Sn,YAMLMap:X,YAMLParseError:me,YAMLSeq:ue,YAMLWarning:hr,isAlias:fe,isCollection:R,isDocument:be,isMap:Pe,isNode:M,isPair:O,isScalar:I,isSeq:Be,parse:Il,parseAllDocuments:El,parseDocument:Cr,stringify:Tl,visit:we,visitAsync:jt},Symbol.toStringTag,{value:"Module"}));function Ll(n){const e=[],t=/```([A-Za-z0-9_-]+)([^\n]*)\n([\s\S]*?)```/g;let s;for(;(s=t.exec(n))!==null;){const[,r,i,o]=s;e.push({lang:r,attrs:Ol(i),body:o.trim()})}return e}function Ol(n){const e={},t=/(\w+)=("([^"]*)"|'([^']*)')/g;let s;for(;(s=t.exec(n))!==null;){const r=s[1],i=s[3]??s[4]??"";e[r]=i}return e}function dt(n){return n.split(/\r?\n/).map(e=>e.trim()).filter(e=>e.startsWith("- ")).map(e=>e.replace(/^-[\s]*/,""))}function Rl(n){try{const e=Er.parse(n);if(Array.isArray(e))return e.map(t=>({name:String(t.name??""),description:String(t.description??""),default:t.default!=null?String(t.default):void 0}))}catch{}return[]}function Ml(n){return n.replace(/```[\s\S]*?```/g,"").trim()}function Pl(n){const t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(n);if(t){const s=Er.parse(t[1]||"")??{},r=t[2]||"";return{data:s,content:r}}return{data:{},content:n}}function Bl(n,e){var g,b,x,v,_,k,j,S,N;const{data:t,content:s}=Pl(e),r=Ll(s),i=E=>r.find(L=>L.lang===E),o=Ml(s),a=((g=i("when"))==null?void 0:g.body)??"",l=((b=i("advantages"))==null?void 0:b.body)??"",d=((x=i("disadvantages"))==null?void 0:x.body)??"",f=((v=i("theory"))==null?void 0:v.body)??"",u=((_=i("params"))==null?void 0:_.body)??"",p=((k=i("code-example"))==null?void 0:k.body)??"",m=i("practical-example"),w=((j=i("tips"))==null?void 0:j.body)??"";return{id:String(t.id??n),title:String(t.title??""),category:t.category??"classification",description:String(t.description??""),icon:String(t.icon??""),image:String(t.image??""),difficulty:t.difficulty??"初級",readTime:String(t.readTime??""),overview:o,theory:f||void 0,whenToUse:dt(a),advantages:dt(l),disadvantages:dt(d),parameters:Rl(u),codeExample:p,practicalExample:{title:((S=m==null?void 0:m.attrs)==null?void 0:S.title)??"実践例",description:((N=m==null?void 0:m.attrs)==null?void 0:N.description)??"",code:(m==null?void 0:m.body)??""},tips:dt(w),relatedArticles:Array.isArray(t.relatedArticles)?t.relatedArticles.map(E=>String(E)):[]}}const Dl=Object.assign({"../content/articles/bayesian-regression.md":pa,"../content/articles/elastic-net.md":ha,"../content/articles/generalized-linear-models.md":ma,"../content/articles/lars-lasso.md":ga,"../content/articles/lasso.md":ya,"../content/articles/least-angle-regression.md":ba,"../content/articles/linear-regression.md":wa,"../content/articles/logistic-regression.md":xa,"../content/articles/multi-task-elastic-net.md":_a,"../content/articles/multi-task-lasso.md":va,"../content/articles/orthogonal-matching-pursuit.md":Na,"../content/articles/ridge-regression.md":ka}),Fl=Object.entries(Dl).map(([n,e])=>{const t=n.split("/").pop().replace(/\.md$/,"");return Bl(t,e)}),ln=Fl;function Vl({className:n,type:e,...t}){return c.jsx("input",{type:e,"data-slot":"input",className:K("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base bg-input-background transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm","focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]","aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",n),...t})}const Kl={classification:"分類",regression:"回帰",clustering:"クラスタリング",preprocessing:"前処理",ensemble:"アンサンブル"},ql={初級:"bg-green-100 text-green-700 border-green-200",中級:"bg-yellow-100 text-yellow-700 border-yellow-200",上級:"bg-red-100 text-red-700 border-red-200"};function Xl({onArticleSelect:n}){const[e,t]=y.useState("all"),[s,r]=y.useState(""),i=y.useMemo(()=>{const a=e==="all"?ln:ln.filter(d=>d.category===e),l=s.trim().toLowerCase();return l?a.filter(d=>d.title.toLowerCase().includes(l)||d.description.toLowerCase().includes(l)||(d.overview??"").toLowerCase().includes(l)):a},[e,s]),o=y.useMemo(()=>{const a={初級:0,中級:1,上級:2};return[...i].sort((l,d)=>{const f=a[l.difficulty]??99,u=a[d.difficulty]??99;return f!==u?f-u:l.title.localeCompare(d.title,"ja")})},[i]);return c.jsx("section",{id:"algorithms",className:"py-20 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-7xl mx-auto",children:[c.jsxs("div",{className:"text-center mb-8",children:[c.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full mb-4",children:[c.jsx(Zr,{className:"w-4 h-4 text-purple-600"}),c.jsx("span",{className:"text-sm text-purple-700",children:"学習ライブラリ"})]}),c.jsx("h2",{className:"text-4xl font-bold text-slate-900 mb-4",children:"手法別ガイド"}),c.jsx("p",{className:"text-xl text-slate-600 max-w-2xl mx-auto",children:"各機械学習手法の詳しい解説、使い方、実践例を確認できます"})]}),c.jsx("div",{className:"max-w-3xl mx-auto mb-10",children:c.jsxs("div",{className:"relative",children:[c.jsx(_i,{className:"absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"}),c.jsx(Vl,{value:s,onChange:a=>r(a.target.value),placeholder:"アルゴリズムを検索（タイトル・説明）","aria-label":"アルゴリズムを検索",className:"pl-11 h-12 text-base"})]})}),c.jsxs(ua,{defaultValue:"all",className:"w-full",onValueChange:t,children:[c.jsxs(fa,{className:"grid w-full max-w-3xl mx-auto grid-cols-4 mb-12",children:[c.jsx(rt,{value:"all",children:"すべて"}),c.jsx(rt,{value:"classification",children:"分類"}),c.jsx(rt,{value:"regression",children:"回帰"}),c.jsx(rt,{value:"clustering",children:"クラスタリング"})]}),c.jsx("div",{className:"grid md:grid-cols-2 lg:grid-cols-3 gap-6",children:o.map(a=>c.jsxs(ae,{className:"cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden group",onClick:()=>n(a.id),children:[c.jsxs("div",{className:"relative h-48 overflow-hidden bg-slate-100",children:[c.jsx(un,{src:a.image,alt:a.title,className:"w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"}),c.jsx("div",{className:"absolute top-3 right-3",children:c.jsx(Ge,{className:ql[a.difficulty],children:a.difficulty})})]}),c.jsxs(Ne,{children:[c.jsxs("div",{className:"flex items-start justify-between gap-2 mb-2",children:[c.jsx(ke,{className:"text-xl",children:a.title}),c.jsx(Ge,{variant:"outline",className:"text-xs",children:Kl[a.category]})]}),c.jsx(Zt,{className:"line-clamp-2",children:a.description})]}),c.jsx(le,{children:c.jsxs("div",{className:"flex items-center justify-between text-sm text-slate-500",children:[c.jsxs("span",{children:["📖 ",a.readTime]}),c.jsx("span",{className:"text-blue-600 group-hover:text-blue-700 font-medium",children:"詳しく見る →"})]})})]},a.id))})]}),i.length===0&&c.jsx("div",{className:"text-center py-12",children:c.jsx("p",{className:"text-slate-500",children:"該当する記事がありません"})})]})})}var zl=["a","button","div","form","h2","h3","img","input","label","li","nav","ol","p","select","span","svg","ul"],Ul=zl.reduce((n,e)=>{const t=cs(`Primitive.${e}`),s=y.forwardRef((r,i)=>{const{asChild:o,...a}=r,l=o?t:e;return typeof window<"u"&&(window[Symbol.for("radix-ui")]=!0),c.jsx(l,{...a,ref:i})});return s.displayName=`Primitive.${e}`,{...n,[e]:s}},{}),Gl="Separator",Zn="horizontal",Wl=["horizontal","vertical"],Ir=y.forwardRef((n,e)=>{const{decorative:t,orientation:s=Zn,...r}=n,i=Hl(s)?s:Zn,a=t?{role:"none"}:{"aria-orientation":i==="vertical"?i:void 0,role:"separator"};return c.jsx(Ul.div,{"data-orientation":i,...a,...r,ref:e})});Ir.displayName=Gl;function Hl(n){return Wl.includes(n)}var Yl=Ir;function ut({className:n,orientation:e="horizontal",decorative:t=!0,...s}){return c.jsx(Yl,{"data-slot":"separator-root",decorative:t,orientation:e,className:K("bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",n),...s})}function Jl(n){const e=n.regex,t=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","u"),s=["and","as","assert","async","await","break","case","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","match","nonlocal|10","not","or","pass","raise","return","try","while","with","yield"],a={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:s,built_in:["__import__","abs","all","any","ascii","bin","bool","breakpoint","bytearray","bytes","callable","chr","classmethod","compile","complex","delattr","dict","dir","divmod","enumerate","eval","exec","filter","float","format","frozenset","getattr","globals","hasattr","hash","help","hex","id","input","int","isinstance","issubclass","iter","len","list","locals","map","max","memoryview","min","next","object","oct","open","ord","pow","print","property","range","repr","reversed","round","set","setattr","slice","sorted","staticmethod","str","sum","super","tuple","type","vars","zip"],literal:["__debug__","Ellipsis","False","None","NotImplemented","True"],type:["Any","Callable","Coroutine","Dict","List","Literal","Generic","Optional","Sequence","Set","Tuple","Type","Union"]},l={className:"meta",begin:/^(>>>|\.\.\.) /},d={className:"subst",begin:/\{/,end:/\}/,keywords:a,illegal:/#/},f={begin:/\{\{/,relevance:0},u={className:"string",contains:[n.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[n.BACKSLASH_ESCAPE,l],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[n.BACKSLASH_ESCAPE,l],relevance:10},{begin:/([fF][rR]|[rR][fF]|[fF])'''/,end:/'''/,contains:[n.BACKSLASH_ESCAPE,l,f,d]},{begin:/([fF][rR]|[rR][fF]|[fF])"""/,end:/"""/,contains:[n.BACKSLASH_ESCAPE,l,f,d]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fF][rR]|[rR][fF]|[fF])'/,end:/'/,contains:[n.BACKSLASH_ESCAPE,f,d]},{begin:/([fF][rR]|[rR][fF]|[fF])"/,end:/"/,contains:[n.BACKSLASH_ESCAPE,f,d]},n.APOS_STRING_MODE,n.QUOTE_STRING_MODE]},p="[0-9](_?[0-9])*",m=`(\\b(${p}))?\\.(${p})|\\b(${p})\\.`,w=`\\b|${s.join("|")}`,h={className:"number",relevance:0,variants:[{begin:`(\\b(${p})|(${m}))[eE][+-]?(${p})[jJ]?(?=${w})`},{begin:`(${m})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${w})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${w})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${w})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${w})`},{begin:`\\b(${p})[jJ](?=${w})`}]},g={className:"comment",begin:e.lookahead(/# type:/),end:/$/,keywords:a,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},b={className:"params",variants:[{className:"",begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:a,contains:["self",l,h,u,n.HASH_COMMENT_MODE]}]};return d.contains=[u,h,l],{name:"Python",aliases:["py","gyp","ipython"],unicodeRegex:!0,keywords:a,illegal:/(<\/|\?)|=>/,contains:[l,h,{scope:"variable.language",match:/\bself\b/},{beginKeywords:"if",relevance:0},{match:/\bor\b/,scope:"keyword"},u,g,n.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,t],scope:{1:"keyword",3:"title.function"},contains:[b]},{variants:[{match:[/\bclass/,/\s+/,t,/\s*/,/\(\s*/,t,/\s*\)/]},{match:[/\bclass/,/\s+/,t]}],scope:{1:"keyword",3:"title.class",6:"title.class.inherited"}},{className:"meta",begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[h,b,u]}]}}ss.registerLanguage("python",Jl);function es({code:n,language:e="python",className:t}){const s=y.useMemo(()=>{try{return ss.highlight(n,{language:e}).value}catch{return n.replace(/&/g,"&amp;").replace(/</g,"&lt;")}},[n,e]);return c.jsx("pre",{className:K("rounded-lg overflow-x-auto bg-[#0b1020] p-6",t),children:c.jsx("code",{className:K("hljs language-"+e),dangerouslySetInnerHTML:{__html:s}})})}function Tr({expression:n,inline:e,className:t,options:s,onError:r}){const i=y.useMemo(()=>{try{return Br.renderToString(n,{throwOnError:!1,displayMode:!e,output:"htmlAndMathml",strict:"warn",...s??{}})}catch(o){return r==null||r(o),`<code>${Ql(n)}</code>`}},[n,e,s,r]);return c.jsx("span",{className:K(!e&&"block my-3 overflow-x-auto",t),dangerouslySetInnerHTML:{__html:i}})}function Ql(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}const Zl={classification:"分類",regression:"回帰",clustering:"クラスタリング",preprocessing:"前処理",ensemble:"アンサンブル"},ec={初級:"bg-green-100 text-green-700 border-green-200",中級:"bg-yellow-100 text-yellow-700 border-yellow-200",上級:"bg-red-100 text-red-700 border-red-200"};function tc({article:n}){const[e,t]=y.useState(null),s=(r,i)=>{navigator.clipboard.writeText(r),t(i),setTimeout(()=>t(null),2e3)};return c.jsx("div",{className:"py-12 px-4 sm:px-6 lg:px-8",children:c.jsxs("article",{className:"max-w-4xl mx-auto",children:[c.jsxs("div",{className:"relative h-96 rounded-2xl overflow-hidden mb-8 shadow-xl",children:[c.jsx(un,{src:n.image,alt:n.title,className:"w-full h-full object-cover"}),c.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"}),c.jsxs("div",{className:"absolute bottom-0 left-0 right-0 p-8 text-white",children:[c.jsxs("div",{className:"flex items-center gap-3 mb-4",children:[c.jsx(Ge,{className:ec[n.difficulty],children:n.difficulty}),c.jsx(Ge,{variant:"secondary",children:Zl[n.category]}),c.jsxs("span",{className:"flex items-center gap-1 text-sm",children:[c.jsx(ci,{className:"w-4 h-4"}),n.readTime]})]}),c.jsx("h1",{className:"text-4xl md:text-5xl font-bold mb-3",children:n.title}),c.jsx("p",{className:"text-xl text-slate-200",children:n.description})]})]}),c.jsxs("section",{className:"mb-12",children:[c.jsx("h2",{className:"text-3xl font-bold text-slate-900 mb-4",children:"概要"}),c.jsx("div",{className:"prose prose-slate max-w-none",children:c.jsx("p",{className:"text-lg text-slate-700 leading-relaxed whitespace-pre-line",children:n.overview})})]}),n.theory&&c.jsxs("section",{className:"mb-12",children:[c.jsx("h2",{className:"text-3xl font-bold text-slate-900 mb-6",children:"理論（数式）"}),c.jsx("div",{className:"space-y-4",children:nc(n.theory)})]}),c.jsx(ut,{className:"my-12"}),c.jsxs("section",{className:"mb-12",children:[c.jsxs("h2",{className:"text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3",children:[c.jsx($i,{className:"w-8 h-8 text-blue-600"}),"いつ使うか"]}),c.jsx(ae,{className:"border-2 border-blue-100 bg-blue-50/50",children:c.jsx(le,{className:"pt-6",children:c.jsx("ul",{className:"space-y-3",children:n.whenToUse.map((r,i)=>c.jsxs("li",{className:"flex items-start gap-3",children:[c.jsx(On,{className:"w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"}),c.jsx("span",{className:"text-slate-700",children:r})]},i))})})})]}),c.jsxs("section",{className:"mb-12",children:[c.jsxs("h2",{className:"text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3",children:[c.jsx(ti,{className:"w-8 h-8 text-purple-600"}),"長所と短所"]}),c.jsxs("div",{className:"grid md:grid-cols-2 gap-6",children:[c.jsxs(ae,{className:"border-2 border-green-100 bg-green-50/50",children:[c.jsx(Ne,{children:c.jsxs(ke,{className:"flex items-center gap-2 text-green-700",children:[c.jsx(On,{className:"w-5 h-5"}),"長所"]})}),c.jsx(le,{children:c.jsx("ul",{className:"space-y-2",children:n.advantages.map((r,i)=>c.jsxs("li",{className:"flex items-start gap-2",children:[c.jsx("span",{className:"text-green-600 mt-1",children:"✓"}),c.jsx("span",{className:"text-slate-700 text-sm",children:r})]},i))})})]}),c.jsxs(ae,{className:"border-2 border-amber-100 bg-amber-50/50",children:[c.jsx(Ne,{children:c.jsxs(ke,{className:"flex items-center gap-2 text-amber-700",children:[c.jsx(oi,{className:"w-5 h-5"}),"短所"]})}),c.jsx(le,{children:c.jsx("ul",{className:"space-y-2",children:n.disadvantages.map((r,i)=>c.jsxs("li",{className:"flex items-start gap-2",children:[c.jsx("span",{className:"text-amber-600 mt-1",children:"⚠"}),c.jsx("span",{className:"text-slate-700 text-sm",children:r})]},i))})})]})]})]}),c.jsx(ut,{className:"my-12"}),c.jsxs("section",{className:"mb-12",children:[c.jsxs("h2",{className:"text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3",children:[c.jsx(Ni,{className:"w-8 h-8 text-slate-600"}),"主要なパラメータ"]}),c.jsx("div",{className:"space-y-4",children:n.parameters.map((r,i)=>c.jsxs(ae,{className:"hover:shadow-md transition-shadow",children:[c.jsxs(Ne,{className:"pb-3",children:[c.jsx(ke,{className:"text-lg",children:c.jsx("code",{className:"text-blue-600 bg-blue-50 px-2 py-1 rounded",children:r.name})}),r.default&&c.jsxs(Zt,{children:["デフォルト値: ",c.jsx("code",{className:"text-slate-600",children:r.default})]})]}),c.jsx(le,{children:c.jsx("p",{className:"text-slate-700",children:r.description})})]},i))})]}),c.jsx(ut,{className:"my-12"}),c.jsxs("section",{className:"mb-12",children:[c.jsxs("h2",{className:"text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3",children:[c.jsx(ui,{className:"w-8 h-8 text-green-600"}),"基本的な使い方"]}),c.jsxs(ae,{children:[c.jsx(Ne,{children:c.jsxs("div",{className:"flex items-start justify-between",children:[c.jsx(ke,{children:"コード例"}),c.jsx(ge,{variant:"outline",size:"sm",onClick:()=>s(n.codeExample,"basic"),children:e==="basic"?c.jsxs(c.Fragment,{children:[c.jsx(Ln,{className:"w-4 h-4 mr-2"}),"コピー済み"]}):c.jsxs(c.Fragment,{children:[c.jsx(Rn,{className:"w-4 h-4 mr-2"}),"コピー"]})})]})}),c.jsx(le,{children:c.jsx(es,{code:n.codeExample,language:"python"})})]})]}),c.jsxs("section",{className:"mb-12",children:[c.jsx("h2",{className:"text-3xl font-bold text-slate-900 mb-6",children:"実践的な例"}),c.jsxs(ae,{className:"border-2 border-purple-100 bg-gradient-to-br from-purple-50/50 to-blue-50/50",children:[c.jsxs(Ne,{children:[c.jsx(ke,{className:"text-2xl",children:n.practicalExample.title}),c.jsx(Zt,{className:"text-base",children:n.practicalExample.description})]}),c.jsx(le,{children:c.jsxs("div",{className:"relative",children:[c.jsx(ge,{variant:"outline",size:"sm",onClick:()=>s(n.practicalExample.code,"practical"),className:"absolute top-4 right-4 z-10",children:e==="practical"?c.jsxs(c.Fragment,{children:[c.jsx(Ln,{className:"w-4 h-4 mr-2"}),"コピー済み"]}):c.jsxs(c.Fragment,{children:[c.jsx(Rn,{className:"w-4 h-4 mr-2"}),"コピー"]})}),c.jsx(es,{code:n.practicalExample.code,language:"python"})]})})]})]}),c.jsx(ut,{className:"my-12"}),c.jsxs("section",{className:"mb-12",children:[c.jsxs("h2",{className:"text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3",children:[c.jsx(Mn,{className:"w-8 h-8 text-yellow-500"}),"実装のヒント"]}),c.jsx(ae,{className:"border-2 border-yellow-100 bg-yellow-50/50",children:c.jsx(le,{className:"pt-6",children:c.jsx("ul",{className:"space-y-3",children:n.tips.map((r,i)=>c.jsxs("li",{className:"flex items-start gap-3",children:[c.jsx(Mn,{className:"w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5"}),c.jsx("span",{className:"text-slate-700",children:r})]},i))})})})]}),n.relatedArticles.length>0&&c.jsxs("section",{className:"mb-12",children:[c.jsx("h2",{className:"text-3xl font-bold text-slate-900 mb-6",children:"関連する手法"}),c.jsx("div",{className:"flex flex-wrap gap-3",children:n.relatedArticles.map(r=>c.jsx(Ge,{variant:"outline",className:"px-4 py-2 cursor-pointer hover:bg-slate-100",children:r},r))})]})]})})}function nc(n){const e=[],t=/\$\$([\s\S]*?)\$\$/g;let s=0,r;for(;(r=t.exec(n))!==null;){const o=n.slice(s,r.index);o.trim()&&e.push({type:"text",content:o.trim()}),e.push({type:"math",content:r[1].trim()}),s=t.lastIndex}const i=n.slice(s);return i.trim()&&e.push({type:"text",content:i.trim()}),e.map((o,a)=>{if(o.type==="math")return c.jsx("div",{className:"overflow-x-auto",children:c.jsx(Tr,{expression:o.content})},`m-${a}`);const l=o.content.split(/\n\s*\n/).map(d=>d.trim()).filter(Boolean);return c.jsx("div",{className:"prose prose-slate max-w-none",children:l.map((d,f)=>c.jsx("p",{className:"text-slate-700 leading-relaxed",children:sc(d)},f))},`t-${a}`)})}function sc(n){const e=[];let t=0;const s=n.length;function r(i){for(let o=i;o<s;o++)if(n[o]==="$"&&(o===0||n[o-1]!=="\\"))return o;return-1}for(;t<s;){const i=r(t);if(i===-1){const d=n.slice(t).replace(/\\\$/g,"$");d&&e.push(d);break}if(n[i+1]==="$"){const d=n.slice(t,i+1).replace(/\\\$/g,"$");d&&e.push(d),t=i+1;continue}const o=r(i+1);if(o===-1){const d=n.slice(t).replace(/\\\$/g,"$");d&&e.push(d);break}const a=n.slice(t,i).replace(/\\\$/g,"$");a&&e.push(a);const l=n.slice(i+1,o).trim();e.push(c.jsx(Tr,{expression:l,inline:!0},`mi-${t}`)),t=o+1}return e}function rc(){const n=t=>t.startsWith("http"),e={resources:[{name:"公式ドキュメント",href:"https://scikit-learn.org/stable/"},{name:"チュートリアル",href:"#tutorial"},{name:"よくある質問",href:"#faq"}],community:[{name:"GitHub",href:"https://github.com/scikit-learn/scikit-learn"},{name:"ディスカッション",href:"https://github.com/scikit-learn/scikit-learn/discussions"},{name:"貢献する",href:"https://scikit-learn.org/stable/developers/contributing.html"}],about:[{name:"このサイトについて",href:"/about"},{name:"ライセンス",href:"/license"},{name:"プライバシー",href:"/privacy"},{name:"お問い合わせ",href:"/contact"}]};return c.jsx("footer",{className:"bg-slate-900 text-slate-300 py-16 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-7xl mx-auto",children:[c.jsxs("div",{className:"grid md:grid-cols-4 gap-12 mb-12",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"flex items-center gap-2 mb-4",children:[c.jsx("div",{className:"w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center",children:c.jsx(as,{className:"w-6 h-6 text-white"})}),c.jsxs("div",{children:[c.jsx("h3",{className:"font-bold text-white",children:"scikit-learn ガイド"}),c.jsx("p",{className:"text-xs text-slate-400",children:"機械学習を始めよう"})]})]}),c.jsx("p",{className:"text-sm text-slate-400 mb-4",children:"Python機械学習ライブラリscikit-learnの使い方を日本語で分かりやすく解説します。"}),c.jsxs("div",{className:"flex gap-3",children:[c.jsx("a",{href:"https://github.com/yut0takagi/scikit-for-learn",target:"_blank",rel:"noopener noreferrer",className:"w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors",children:c.jsx(hi,{className:"w-4 h-4"})}),c.jsx("a",{href:"#",className:"w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors",children:c.jsx(Ci,{className:"w-4 h-4"})}),c.jsx("a",{href:"#",className:"w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-slate-700 transition-colors",children:c.jsx(yi,{className:"w-4 h-4"})})]})]}),c.jsxs("div",{children:[c.jsx("h4",{className:"font-bold text-white mb-4",children:"リソース"}),c.jsx("ul",{className:"space-y-2",children:e.resources.map(t=>c.jsx("li",{children:c.jsx("a",{href:t.href,target:n(t.href)?"_blank":void 0,rel:n(t.href)?"noopener noreferrer":void 0,className:"text-sm hover:text-white transition-colors",children:t.name})},t.name))})]}),c.jsxs("div",{children:[c.jsx("h4",{className:"font-bold text-white mb-4",children:"コミュニティ"}),c.jsx("ul",{className:"space-y-2",children:e.community.map(t=>c.jsx("li",{children:c.jsx("a",{href:t.href,target:n(t.href)?"_blank":void 0,rel:n(t.href)?"noopener noreferrer":void 0,className:"text-sm hover:text-white transition-colors",children:t.name})},t.name))})]}),c.jsxs("div",{children:[c.jsx("h4",{className:"font-bold text-white mb-4",children:"About"}),c.jsx("ul",{className:"space-y-2",children:e.about.map(t=>c.jsx("li",{children:n(t.href)?c.jsx("a",{href:t.href,target:"_blank",rel:"noopener noreferrer",className:"text-sm hover:text-white transition-colors",children:t.name}):c.jsx(Yt,{to:t.href,className:"text-sm hover:text-white transition-colors",children:t.name})},t.name))})]})]}),c.jsx("div",{className:"pt-8 border-t border-slate-800",children:c.jsxs("div",{className:"flex flex-col sm:flex-row justify-between items-center gap-4",children:[c.jsx("p",{className:"text-sm text-slate-400",children:"© 2026 scikit-learn ガイド. All rights reserved."}),c.jsx("p",{className:"text-sm text-slate-400",children:"scikit-learnは BSD ライセンスの下で公開されています"})]})})]})})}function ic(){return c.jsx("section",{className:"py-16 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-3xl mx-auto space-y-6",children:[c.jsx("h1",{className:"text-4xl font-bold text-slate-900",children:"このサイトについて"}),c.jsx("p",{className:"text-slate-700 leading-relaxed",children:"このサイトは、scikit-learn をこれから学ぶ人・使いこなしたい人向けに、 基礎から実践まで日本語でわかりやすくまとめたガイドです。手法の解説、 使い方、実践例、ヒントを一貫したデザインで提供します。"}),c.jsx("p",{className:"text-slate-700 leading-relaxed",children:"記事は Markdown で管理され、サイト内のデザインコンポーネントに 自動で整形・反映されます。"})]})})}function oc(){return c.jsx("section",{className:"py-16 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-3xl mx-auto space-y-6",children:[c.jsx("h1",{className:"text-4xl font-bold text-slate-900",children:"ライセンス"}),c.jsx("p",{className:"text-slate-700 leading-relaxed",children:"本サイトのコンテンツは、特に断りがない限り、オープンな利用を意図して公開されています。 scikit-learn 自体は BSD ライセンスで配布されています。"}),c.jsx("div",{className:"bg-slate-50 border rounded-lg p-4",children:c.jsx("p",{className:"text-sm text-slate-600",children:"注意: 本サイトに含まれる外部の引用・画像・コードは、それぞれのライセンスに従います。"})})]})})}function ac(){return c.jsx("section",{className:"py-16 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-3xl mx-auto space-y-6",children:[c.jsx("h1",{className:"text-4xl font-bold text-slate-900",children:"プライバシー"}),c.jsx("p",{className:"text-slate-700 leading-relaxed",children:"本サイトは学習コンテンツの提供を目的としており、個人を特定する情報の収集を最小限にしています。 アクセス解析やお問い合わせなどで取得される情報は、サイト改善のみに利用します。"})]})})}function lc(){return c.jsx("section",{className:"py-16 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-3xl mx-auto space-y-6",children:[c.jsx("h1",{className:"text-4xl font-bold text-slate-900",children:"お問い合わせ"}),c.jsx("p",{className:"text-slate-700 leading-relaxed",children:"ご意見・ご要望・不具合報告は GitHub Issues またはメールでお寄せください。"}),c.jsxs("ul",{className:"list-disc pl-6 space-y-2 text-slate-700",children:[c.jsxs("li",{children:["GitHub: ",c.jsx("a",{className:"text-blue-600 underline",href:"https://github.com/yut0takagi/scikit-for-learn/issues",target:"_blank",rel:"noopener noreferrer",children:"Issues"})]}),c.jsxs("li",{children:["メール: ",c.jsx("a",{className:"text-blue-600 underline",href:"mailto:yutotakagi.for.business@gmail.com",children:"yutotakagi.for.business@gmail.com"})]})]})]})})}function cc(){const n=ts();return c.jsxs(c.Fragment,{children:[c.jsx(_o,{}),c.jsx(Xl,{onArticleSelect:e=>{n(`/algorithms/${e}`),window.scrollTo({top:0,behavior:"smooth"})}})]})}function dc(){const{id:n}=Mr(),e=ln.find(t=>t.id===n);return e?c.jsx(tc,{article:e}):c.jsx("div",{className:"py-20 px-4 sm:px-6 lg:px-8",children:c.jsxs("div",{className:"max-w-3xl mx-auto text-center",children:[c.jsx("h2",{className:"text-3xl font-bold text-slate-900 mb-2",children:"記事が見つかりません"}),c.jsx("p",{className:"text-slate-600",children:"URL が正しいかご確認ください。"})]})})}function uc(){const n=Or(),e=ts(),t=n.pathname.startsWith("/algorithms/");return c.jsxs("div",{className:"min-h-screen bg-gradient-to-b from-slate-50 to-white",children:[c.jsx(wo,{onBackToGrid:t?()=>e("/"):void 0}),c.jsxs(Rr,{children:[c.jsx(xe,{path:"/",element:c.jsx(cc,{})}),c.jsx(xe,{path:"/algorithms/:id",element:c.jsx(dc,{})}),c.jsx(xe,{path:"/about",element:c.jsx(ic,{})}),c.jsx(xe,{path:"/license",element:c.jsx(oc,{})}),c.jsx(xe,{path:"/privacy",element:c.jsx(ac,{})}),c.jsx(xe,{path:"/contact",element:c.jsx(lc,{})})]}),c.jsx(rc,{})]})}Jt.createRoot(document.getElementById("root")).render(c.jsx(oe.StrictMode,{children:c.jsx(Pr,{basename:"/scikit-for-learn/docs-pr/ec960be6ed8aca4dae9ad38769cdb9724d5876a5/",future:{v7_startTransition:!0,v7_relativeSplatPath:!0},children:c.jsx(uc,{})})}));
