var Xv=Object.defineProperty;var Yv=(s,e,t)=>e in s?Xv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Lm=(s,e,t)=>Yv(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function ug(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var cd={exports:{}},na={},ud={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function $v(){if(Dm)return St;Dm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.iterator;function y(F){return F===null||typeof F!="object"?null:(F=v&&F[v]||F["@@iterator"],typeof F=="function"?F:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,b={};function S(F,oe,Ne){this.props=F,this.context=oe,this.refs=b,this.updater=Ne||M}S.prototype.isReactComponent={},S.prototype.setState=function(F,oe){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,oe,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function m(){}m.prototype=S.prototype;function A(F,oe,Ne){this.props=F,this.context=oe,this.refs=b,this.updater=Ne||M}var N=A.prototype=new m;N.constructor=A,E(N,S.prototype),N.isPureReactComponent=!0;var w=Array.isArray,D=Object.prototype.hasOwnProperty,U={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function z(F,oe,Ne){var J,de={},ge=null,fe=null;if(oe!=null)for(J in oe.ref!==void 0&&(fe=oe.ref),oe.key!==void 0&&(ge=""+oe.key),oe)D.call(oe,J)&&!I.hasOwnProperty(J)&&(de[J]=oe[J]);var Ae=arguments.length-2;if(Ae===1)de.children=Ne;else if(1<Ae){for(var be=Array(Ae),We=0;We<Ae;We++)be[We]=arguments[We+2];de.children=be}if(F&&F.defaultProps)for(J in Ae=F.defaultProps,Ae)de[J]===void 0&&(de[J]=Ae[J]);return{$$typeof:s,type:F,key:ge,ref:fe,props:de,_owner:U.current}}function C(F,oe){return{$$typeof:s,type:F.type,key:oe,ref:F.ref,props:F.props,_owner:F._owner}}function R(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function B(F){var oe={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ne){return oe[Ne]})}var Q=/\/+/g;function K(F,oe){return typeof F=="object"&&F!==null&&F.key!=null?B(""+F.key):oe.toString(36)}function ae(F,oe,Ne,J,de){var ge=typeof F;(ge==="undefined"||ge==="boolean")&&(F=null);var fe=!1;if(F===null)fe=!0;else switch(ge){case"string":case"number":fe=!0;break;case"object":switch(F.$$typeof){case s:case e:fe=!0}}if(fe)return fe=F,de=de(fe),F=J===""?"."+K(fe,0):J,w(de)?(Ne="",F!=null&&(Ne=F.replace(Q,"$&/")+"/"),ae(de,oe,Ne,"",function(We){return We})):de!=null&&(R(de)&&(de=C(de,Ne+(!de.key||fe&&fe.key===de.key?"":(""+de.key).replace(Q,"$&/")+"/")+F)),oe.push(de)),1;if(fe=0,J=J===""?".":J+":",w(F))for(var Ae=0;Ae<F.length;Ae++){ge=F[Ae];var be=J+K(ge,Ae);fe+=ae(ge,oe,Ne,be,de)}else if(be=y(F),typeof be=="function")for(F=be.call(F),Ae=0;!(ge=F.next()).done;)ge=ge.value,be=J+K(ge,Ae++),fe+=ae(ge,oe,Ne,be,de);else if(ge==="object")throw oe=String(F),Error("Objects are not valid as a React child (found: "+(oe==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":oe)+"). If you meant to render a collection of children, use an array instead.");return fe}function j(F,oe,Ne){if(F==null)return F;var J=[],de=0;return ae(F,J,"","",function(ge){return oe.call(Ne,ge,de++)}),J}function ne(F){if(F._status===-1){var oe=F._result;oe=oe(),oe.then(function(Ne){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ne)},function(Ne){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ne)}),F._status===-1&&(F._status=0,F._result=oe)}if(F._status===1)return F._result.default;throw F._result}var ue={current:null},V={transition:null},he={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:V,ReactCurrentOwner:U};function le(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:j,forEach:function(F,oe,Ne){j(F,function(){oe.apply(this,arguments)},Ne)},count:function(F){var oe=0;return j(F,function(){oe++}),oe},toArray:function(F){return j(F,function(oe){return oe})||[]},only:function(F){if(!R(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},St.Component=S,St.Fragment=t,St.Profiler=o,St.PureComponent=A,St.StrictMode=r,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,St.act=le,St.cloneElement=function(F,oe,Ne){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var J=E({},F.props),de=F.key,ge=F.ref,fe=F._owner;if(oe!=null){if(oe.ref!==void 0&&(ge=oe.ref,fe=U.current),oe.key!==void 0&&(de=""+oe.key),F.type&&F.type.defaultProps)var Ae=F.type.defaultProps;for(be in oe)D.call(oe,be)&&!I.hasOwnProperty(be)&&(J[be]=oe[be]===void 0&&Ae!==void 0?Ae[be]:oe[be])}var be=arguments.length-2;if(be===1)J.children=Ne;else if(1<be){Ae=Array(be);for(var We=0;We<be;We++)Ae[We]=arguments[We+2];J.children=Ae}return{$$typeof:s,type:F.type,key:de,ref:ge,props:J,_owner:fe}},St.createContext=function(F){return F={$$typeof:d,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},St.createElement=z,St.createFactory=function(F){var oe=z.bind(null,F);return oe.type=F,oe},St.createRef=function(){return{current:null}},St.forwardRef=function(F){return{$$typeof:u,render:F}},St.isValidElement=R,St.lazy=function(F){return{$$typeof:x,_payload:{_status:-1,_result:F},_init:ne}},St.memo=function(F,oe){return{$$typeof:g,type:F,compare:oe===void 0?null:oe}},St.startTransition=function(F){var oe=V.transition;V.transition={};try{F()}finally{V.transition=oe}},St.unstable_act=le,St.useCallback=function(F,oe){return ue.current.useCallback(F,oe)},St.useContext=function(F){return ue.current.useContext(F)},St.useDebugValue=function(){},St.useDeferredValue=function(F){return ue.current.useDeferredValue(F)},St.useEffect=function(F,oe){return ue.current.useEffect(F,oe)},St.useId=function(){return ue.current.useId()},St.useImperativeHandle=function(F,oe,Ne){return ue.current.useImperativeHandle(F,oe,Ne)},St.useInsertionEffect=function(F,oe){return ue.current.useInsertionEffect(F,oe)},St.useLayoutEffect=function(F,oe){return ue.current.useLayoutEffect(F,oe)},St.useMemo=function(F,oe){return ue.current.useMemo(F,oe)},St.useReducer=function(F,oe,Ne){return ue.current.useReducer(F,oe,Ne)},St.useRef=function(F){return ue.current.useRef(F)},St.useState=function(F){return ue.current.useState(F)},St.useSyncExternalStore=function(F,oe,Ne){return ue.current.useSyncExternalStore(F,oe,Ne)},St.useTransition=function(){return ue.current.useTransition()},St.version="18.3.1",St}var Im;function Hh(){return Im||(Im=1,ud.exports=$v()),ud.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function qv(){if(Um)return na;Um=1;var s=Hh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(u,h,g){var x,v={},y=null,M=null;g!==void 0&&(y=""+g),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(M=h.ref);for(x in h)r.call(h,x)&&!l.hasOwnProperty(x)&&(v[x]=h[x]);if(u&&u.defaultProps)for(x in h=u.defaultProps,h)v[x]===void 0&&(v[x]=h[x]);return{$$typeof:e,type:u,key:y,ref:M,props:v,_owner:o.current}}return na.Fragment=t,na.jsx=d,na.jsxs=d,na}var km;function Kv(){return km||(km=1,cd.exports=qv()),cd.exports}var f=Kv(),De=Hh();const ma=ug(De);var Pl={},dd={exports:{}},Hn={},hd={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Om;function Zv(){return Om||(Om=1,(function(s){function e(V,he){var le=V.length;V.push(he);e:for(;0<le;){var F=le-1>>>1,oe=V[F];if(0<o(oe,he))V[F]=he,V[le]=oe,le=F;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var he=V[0],le=V.pop();if(le!==he){V[0]=le;e:for(var F=0,oe=V.length,Ne=oe>>>1;F<Ne;){var J=2*(F+1)-1,de=V[J],ge=J+1,fe=V[ge];if(0>o(de,le))ge<oe&&0>o(fe,de)?(V[F]=fe,V[ge]=le,F=ge):(V[F]=de,V[J]=le,F=J);else if(ge<oe&&0>o(fe,le))V[F]=fe,V[ge]=le,F=ge;else break e}}return he}function o(V,he){var le=V.sortIndex-he.sortIndex;return le!==0?le:V.id-he.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var d=Date,u=d.now();s.unstable_now=function(){return d.now()-u}}var h=[],g=[],x=1,v=null,y=3,M=!1,E=!1,b=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(V){for(var he=t(g);he!==null;){if(he.callback===null)r(g);else if(he.startTime<=V)r(g),he.sortIndex=he.expirationTime,e(h,he);else break;he=t(g)}}function w(V){if(b=!1,N(V),!E)if(t(h)!==null)E=!0,ne(D);else{var he=t(g);he!==null&&ue(w,he.startTime-V)}}function D(V,he){E=!1,b&&(b=!1,m(z),z=-1),M=!0;var le=y;try{for(N(he),v=t(h);v!==null&&(!(v.expirationTime>he)||V&&!B());){var F=v.callback;if(typeof F=="function"){v.callback=null,y=v.priorityLevel;var oe=F(v.expirationTime<=he);he=s.unstable_now(),typeof oe=="function"?v.callback=oe:v===t(h)&&r(h),N(he)}else r(h);v=t(h)}if(v!==null)var Ne=!0;else{var J=t(g);J!==null&&ue(w,J.startTime-he),Ne=!1}return Ne}finally{v=null,y=le,M=!1}}var U=!1,I=null,z=-1,C=5,R=-1;function B(){return!(s.unstable_now()-R<C)}function Q(){if(I!==null){var V=s.unstable_now();R=V;var he=!0;try{he=I(!0,V)}finally{he?K():(U=!1,I=null)}}else U=!1}var K;if(typeof A=="function")K=function(){A(Q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,j=ae.port2;ae.port1.onmessage=Q,K=function(){j.postMessage(null)}}else K=function(){S(Q,0)};function ne(V){I=V,U||(U=!0,K())}function ue(V,he){z=S(function(){V(s.unstable_now())},he)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,ne(D))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(V){switch(y){case 1:case 2:case 3:var he=3;break;default:he=y}var le=y;y=he;try{return V()}finally{y=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,he){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var le=y;y=V;try{return he()}finally{y=le}},s.unstable_scheduleCallback=function(V,he,le){var F=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?F+le:F):le=F,V){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=le+oe,V={id:x++,callback:he,priorityLevel:V,startTime:le,expirationTime:oe,sortIndex:-1},le>F?(V.sortIndex=le,e(g,V),t(h)===null&&V===t(g)&&(b?(m(z),z=-1):b=!0,ue(w,le-F))):(V.sortIndex=oe,e(h,V),E||M||(E=!0,ne(D))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var he=y;return function(){var le=y;y=he;try{return V.apply(this,arguments)}finally{y=le}}}})(fd)),fd}var Fm;function Jv(){return Fm||(Fm=1,hd.exports=Zv()),hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function Qv(){if(zm)return Hn;zm=1;var s=Hh(),e=Jv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){d(n,i),d(n+"Capture",i)}function d(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},v={};function y(n){return h.call(v,n)?!0:h.call(x,n)?!1:g.test(n)?v[n]=!0:(x[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,c,p,_,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function A(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,A);S[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,A);S[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,A);S[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,a,c){var p=S.hasOwnProperty(i)?S[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,p,c)&&(a=null),c||p===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var w=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),U=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),z=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),B=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),j=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),V=Symbol.iterator;function he(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,F;function oe(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ne=!1;function J(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var c=ie}Reflect.construct(n,[],i)}else{try{i.call()}catch(ie){c=ie}n.call(i.prototype)}else{try{throw Error()}catch(ie){c=ie}n()}}catch(ie){if(ie&&c&&typeof ie.stack=="string"){for(var p=ie.stack.split(`
`),_=c.stack.split(`
`),T=p.length-1,O=_.length-1;1<=T&&0<=O&&p[T]!==_[O];)O--;for(;1<=T&&0<=O;T--,O--)if(p[T]!==_[O]){if(T!==1||O!==1)do if(T--,O--,0>O||p[T]!==_[O]){var H=`
`+p[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=O);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?oe(n):""}function de(n){switch(n.tag){case 5:return oe(n.type);case 16:return oe("Lazy");case 13:return oe("Suspense");case 19:return oe("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case U:return"Portal";case C:return"Profiler";case z:return"StrictMode";case K:return"Suspense";case ae:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case Q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case j:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case ne:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===z?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ae(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function We(n){var i=be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(T){c=""+T,_.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function wt(n){n._valueTracker||(n._valueTracker=We(n))}function xt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Kt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ae(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function ht(n,i){mt(n,i);var a=Ae(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Dt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Dt(n,i.type,Ae(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Je(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Dt(n,i,a){(i!=="number"||Lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ze=Array.isArray;function k(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ae(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function P(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ze(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ae(a)}}function xe(n,i){var a=Ae(i.value),c=Ae(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function vt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function it(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function rt(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=it(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var je=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(je[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ct(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,ce=null,me=null;function ke(n){if(n=jo(n)){if(typeof Le!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Xa(i),Le(n.stateNode,n.type,i))}}function Ue(n){ce?me?me.push(n):me=[n]:ce=n}function ut(){if(ce){var n=ce,i=me;if(me=ce=null,ke(n),i)for(n=0;n<i.length;n++)ke(i[n])}}function jt(n,i){return n(i)}function rn(){}var bt=!1;function Un(n,i,a){if(bt)return n(i,a);bt=!0;try{return jt(n,i,a)}finally{bt=!1,(ce!==null||me!==null)&&(rn(),ut())}}function Cn(n,i){var a=n.stateNode;if(a===null)return null;var c=Xa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var vs=!1;if(u)try{var ar={};Object.defineProperty(ar,"passive",{get:function(){vs=!0}}),window.addEventListener("test",ar,ar),window.removeEventListener("test",ar,ar)}catch{vs=!1}function Oi(n,i,a,c,p,_,T,O,H){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(a,ie)}catch(ye){this.onError(ye)}}var Fi=!1,Br=null,jr=!1,lr=null,Ta={onError:function(n){Fi=!0,Br=n}};function _s(n,i,a,c,p,_,T,O,H){Fi=!1,Br=null,Oi.apply(Ta,arguments)}function Aa(n,i,a,c,p,_,T,O,H){if(_s.apply(this,arguments),Fi){if(Fi){var ie=Br;Fi=!1,Br=null}else throw Error(t(198));jr||(jr=!0,lr=ie)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ca(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ra(n){if(bi(n)!==n)throw Error(t(188))}function Pc(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Ra(p),n;if(_===c)return Ra(p),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=_;else{for(var T=!1,O=p.child;O;){if(O===a){T=!0,a=p,c=_;break}if(O===c){T=!0,c=p,a=_;break}O=O.sibling}if(!T){for(O=_.child;O;){if(O===a){T=!0,a=_,c=p;break}if(O===c){T=!0,c=_,a=p;break}O=O.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function L(n){return n=Pc(n),n!==null?$(n):null}function $(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=$(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,q=e.unstable_shouldYield,Te=e.unstable_requestPaint,Ee=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,st=e.unstable_UserBlockingPriority,lt=e.unstable_NormalPriority,$e=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Nt=null,Mt=null;function _n(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Ct,Ke=Math.log,di=Math.LN2;function Ct(n){return n>>>=0,n===0?32:31-(Ke(n)/di|0)|0}var yn=64,hi=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,_=n.pingedLanes,T=a&268435455;if(T!==0){var O=T&~p;O!==0?c=sn(O):(_&=T,_!==0&&(c=sn(_)))}else T=a&~p,T!==0?c=sn(T):_!==0&&(c=sn(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,_=i&-i,p>=_||p===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-dt(i),p=1<<a,c|=n[a],i&=~p;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,_=n.pendingLanes;0<_;){var T=31-dt(_),O=1<<T,H=p[T];H===-1?((O&a)===0||(O&c)!==0)&&(p[T]=Ft(O,i)):H<=i&&(n.expiredLanes|=O),_&=~O}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=yn;return yn<<=1,(yn&4194240)===0&&(yn=64),n}function Qn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function kn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=a}function Na(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-dt(a),_=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~_}}function Lc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-dt(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var It=0;function uf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var df,Dc,hf,ff,pf,Ic=!1,Pa=[],cr=null,ur=null,dr=null,bo=new Map,To=new Map,hr=[],px="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mf(n,i){switch(n){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":bo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":To.delete(i.pointerId)}}function Ao(n,i,a,c,p,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[p]},i!==null&&(i=jo(i),i!==null&&Dc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function mx(n,i,a,c,p){switch(i){case"focusin":return cr=Ao(cr,n,i,a,c,p),!0;case"dragenter":return ur=Ao(ur,n,i,a,c,p),!0;case"mouseover":return dr=Ao(dr,n,i,a,c,p),!0;case"pointerover":var _=p.pointerId;return bo.set(_,Ao(bo.get(_)||null,n,i,a,c,p)),!0;case"gotpointercapture":return _=p.pointerId,To.set(_,Ao(To.get(_)||null,n,i,a,c,p)),!0}return!1}function gf(n){var i=Hr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ca(a),i!==null){n.blockedOn=i,pf(n.priority,function(){hf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function La(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=kc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pt=c,a.target.dispatchEvent(c),Pt=null}else return i=jo(a),i!==null&&Dc(i),n.blockedOn=a,!1;i.shift()}return!0}function xf(n,i,a){La(n)&&a.delete(i)}function gx(){Ic=!1,cr!==null&&La(cr)&&(cr=null),ur!==null&&La(ur)&&(ur=null),dr!==null&&La(dr)&&(dr=null),bo.forEach(xf),To.forEach(xf)}function Co(n,i){n.blockedOn===i&&(n.blockedOn=null,Ic||(Ic=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,gx)))}function Ro(n){function i(p){return Co(p,n)}if(0<Pa.length){Co(Pa[0],n);for(var a=1;a<Pa.length;a++){var c=Pa[a];c.blockedOn===n&&(c.blockedOn=null)}}for(cr!==null&&Co(cr,n),ur!==null&&Co(ur,n),dr!==null&&Co(dr,n),bo.forEach(i),To.forEach(i),a=0;a<hr.length;a++)c=hr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)gf(a),a.blockedOn===null&&hr.shift()}var ys=w.ReactCurrentBatchConfig,Da=!0;function xx(n,i,a,c){var p=It,_=ys.transition;ys.transition=null;try{It=1,Uc(n,i,a,c)}finally{It=p,ys.transition=_}}function vx(n,i,a,c){var p=It,_=ys.transition;ys.transition=null;try{It=4,Uc(n,i,a,c)}finally{It=p,ys.transition=_}}function Uc(n,i,a,c){if(Da){var p=kc(n,i,a,c);if(p===null)Qc(n,i,c,Ia,a),mf(n,c);else if(mx(p,n,i,a,c))c.stopPropagation();else if(mf(n,c),i&4&&-1<px.indexOf(n)){for(;p!==null;){var _=jo(p);if(_!==null&&df(_),_=kc(n,i,a,c),_===null&&Qc(n,i,c,Ia,a),_===p)break;p=_}p!==null&&c.stopPropagation()}else Qc(n,i,c,null,a)}}var Ia=null;function kc(n,i,a,c){if(Ia=null,n=X(c),n=Hr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ca(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ia=n,null}function vf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Ve:return 1;case st:return 4;case lt:case $e:return 16;case Et:return 536870912;default:return 16}default:return 16}}var fr=null,Oc=null,Ua=null;function _f(){if(Ua)return Ua;var n,i=Oc,a=i.length,c,p="value"in fr?fr.value:fr.textContent,_=p.length;for(n=0;n<a&&i[n]===p[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===p[_-c];c++);return Ua=p.slice(n,1<c?1-c:void 0)}function ka(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Oa(){return!0}function yf(){return!1}function Xn(n){function i(a,c,p,_,T){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=_,this.target=T,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(_):_[O]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Oa:yf,this.isPropagationStopped=yf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Oa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Oa)},persist:function(){},isPersistent:Oa}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fc=Xn(Ss),No=le({},Ss,{view:0,detail:0}),_x=Xn(No),zc,Bc,Po,Fa=le({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Po&&(Po&&n.type==="mousemove"?(zc=n.screenX-Po.screenX,Bc=n.screenY-Po.screenY):Bc=zc=0,Po=n),zc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),Sf=Xn(Fa),yx=le({},Fa,{dataTransfer:0}),Sx=Xn(yx),Mx=le({},No,{relatedTarget:0}),jc=Xn(Mx),Ex=le({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),wx=Xn(Ex),bx=le({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Tx=Xn(bx),Ax=le({},Ss,{data:0}),Mf=Xn(Ax),Cx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Px(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Nx[n])?!!i[n]:!1}function Hc(){return Px}var Lx=le({},No,{key:function(n){if(n.key){var i=Cx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ka(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hc,charCode:function(n){return n.type==="keypress"?ka(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ka(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Dx=Xn(Lx),Ix=le({},Fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ef=Xn(Ix),Ux=le({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hc}),kx=Xn(Ux),Ox=le({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fx=Xn(Ox),zx=le({},Fa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Bx=Xn(zx),jx=[9,13,27,32],Vc=u&&"CompositionEvent"in window,Lo=null;u&&"documentMode"in document&&(Lo=document.documentMode);var Hx=u&&"TextEvent"in window&&!Lo,wf=u&&(!Vc||Lo&&8<Lo&&11>=Lo),bf=" ",Tf=!1;function Af(n,i){switch(n){case"keyup":return jx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function Vx(n,i){switch(n){case"compositionend":return Cf(i);case"keypress":return i.which!==32?null:(Tf=!0,bf);case"textInput":return n=i.data,n===bf&&Tf?null:n;default:return null}}function Gx(n,i){if(Ms)return n==="compositionend"||!Vc&&Af(n,i)?(n=_f(),Ua=Oc=fr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return wf&&i.locale!=="ko"?null:i.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Wx[n.type]:i==="textarea"}function Nf(n,i,a,c){Ue(c),i=Va(i,"onChange"),0<i.length&&(a=new Fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Do=null,Io=null;function Xx(n){$f(n,0)}function za(n){var i=As(n);if(xt(i))return n}function Yx(n,i){if(n==="change")return i}var Pf=!1;if(u){var Gc;if(u){var Wc="oninput"in document;if(!Wc){var Lf=document.createElement("div");Lf.setAttribute("oninput","return;"),Wc=typeof Lf.oninput=="function"}Gc=Wc}else Gc=!1;Pf=Gc&&(!document.documentMode||9<document.documentMode)}function Df(){Do&&(Do.detachEvent("onpropertychange",If),Io=Do=null)}function If(n){if(n.propertyName==="value"&&za(Io)){var i=[];Nf(i,Io,n,X(n)),Un(Xx,i)}}function $x(n,i,a){n==="focusin"?(Df(),Do=i,Io=a,Do.attachEvent("onpropertychange",If)):n==="focusout"&&Df()}function qx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return za(Io)}function Kx(n,i){if(n==="click")return za(i)}function Zx(n,i){if(n==="input"||n==="change")return za(i)}function Jx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Jx;function Uo(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(i,p)||!fi(n[p],i[p]))return!1}return!0}function Uf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function kf(n,i){var a=Uf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Uf(a)}}function Of(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Of(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Ff(){for(var n=window,i=Lt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Lt(n.document)}return i}function Xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Qx(n){var i=Ff(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Of(a.ownerDocument.documentElement,a)){if(c!==null&&Xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,_=Math.min(c.start,p);c=c.end===void 0?_:Math.min(c.end,p),!n.extend&&_>c&&(p=c,c=_,_=p),p=kf(a,_);var T=kf(a,c);p&&T&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ev=u&&"documentMode"in document&&11>=document.documentMode,Es=null,Yc=null,ko=null,$c=!1;function zf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||Es==null||Es!==Lt(c)||(c=Es,"selectionStart"in c&&Xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ko&&Uo(ko,c)||(ko=c,c=Va(Yc,"onSelect"),0<c.length&&(i=new Fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Es)))}function Ba(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ws={animationend:Ba("Animation","AnimationEnd"),animationiteration:Ba("Animation","AnimationIteration"),animationstart:Ba("Animation","AnimationStart"),transitionend:Ba("Transition","TransitionEnd")},qc={},Bf={};u&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function ja(n){if(qc[n])return qc[n];if(!ws[n])return n;var i=ws[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bf)return qc[n]=i[a];return n}var jf=ja("animationend"),Hf=ja("animationiteration"),Vf=ja("animationstart"),Gf=ja("transitionend"),Wf=new Map,Xf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(n,i){Wf.set(n,i),l(i,[n])}for(var Kc=0;Kc<Xf.length;Kc++){var Zc=Xf[Kc],tv=Zc.toLowerCase(),nv=Zc[0].toUpperCase()+Zc.slice(1);pr(tv,"on"+nv)}pr(jf,"onAnimationEnd"),pr(Hf,"onAnimationIteration"),pr(Vf,"onAnimationStart"),pr("dblclick","onDoubleClick"),pr("focusin","onFocus"),pr("focusout","onBlur"),pr(Gf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oo));function Yf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Aa(c,i,void 0,n),n.currentTarget=null}function $f(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var T=c.length-1;0<=T;T--){var O=c[T],H=O.instance,ie=O.currentTarget;if(O=O.listener,H!==_&&p.isPropagationStopped())break e;Yf(p,O,ie),_=H}else for(T=0;T<c.length;T++){if(O=c[T],H=O.instance,ie=O.currentTarget,O=O.listener,H!==_&&p.isPropagationStopped())break e;Yf(p,O,ie),_=H}}}if(jr)throw n=lr,jr=!1,lr=null,n}function Ht(n,i){var a=i[su];a===void 0&&(a=i[su]=new Set);var c=n+"__bubble";a.has(c)||(qf(i,n,2,!1),a.add(c))}function Jc(n,i,a){var c=0;i&&(c|=4),qf(a,n,c,i)}var Ha="_reactListening"+Math.random().toString(36).slice(2);function Fo(n){if(!n[Ha]){n[Ha]=!0,r.forEach(function(a){a!=="selectionchange"&&(iv.has(a)||Jc(a,!1,n),Jc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ha]||(i[Ha]=!0,Jc("selectionchange",!1,i))}}function qf(n,i,a,c){switch(vf(i)){case 1:var p=xx;break;case 4:p=vx;break;default:p=Uc}a=p.bind(null,i,a,n),p=void 0,!vs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Qc(n,i,a,c,p){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var O=c.stateNode.containerInfo;if(O===p||O.nodeType===8&&O.parentNode===p)break;if(T===4)for(T=c.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===p||H.nodeType===8&&H.parentNode===p))return;T=T.return}for(;O!==null;){if(T=Hr(O),T===null)return;if(H=T.tag,H===5||H===6){c=_=T;continue e}O=O.parentNode}}c=c.return}Un(function(){var ie=_,ye=X(a),Se=[];e:{var ve=Wf.get(n);if(ve!==void 0){var Oe=Fc,He=n;switch(n){case"keypress":if(ka(a)===0)break e;case"keydown":case"keyup":Oe=Dx;break;case"focusin":He="focus",Oe=jc;break;case"focusout":He="blur",Oe=jc;break;case"beforeblur":case"afterblur":Oe=jc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=Sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=Sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=kx;break;case jf:case Hf:case Vf:Oe=wx;break;case Gf:Oe=Fx;break;case"scroll":Oe=_x;break;case"wheel":Oe=Bx;break;case"copy":case"cut":case"paste":Oe=Tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=Ef}var Ge=(i&4)!==0,Qt=!Ge&&n==="scroll",Z=Ge?ve!==null?ve+"Capture":null:ve;Ge=[];for(var W=ie,ee;W!==null;){ee=W;var we=ee.stateNode;if(ee.tag===5&&we!==null&&(ee=we,Z!==null&&(we=Cn(W,Z),we!=null&&Ge.push(zo(W,we,ee)))),Qt)break;W=W.return}0<Ge.length&&(ve=new Oe(ve,He,null,a,ye),Se.push({event:ve,listeners:Ge}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",ve&&a!==Pt&&(He=a.relatedTarget||a.fromElement)&&(Hr(He)||He[Bi]))break e;if((Oe||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,Oe?(He=a.relatedTarget||a.toElement,Oe=ie,He=He?Hr(He):null,He!==null&&(Qt=bi(He),He!==Qt||He.tag!==5&&He.tag!==6)&&(He=null)):(Oe=null,He=ie),Oe!==He)){if(Ge=Sf,we="onMouseLeave",Z="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=Ef,we="onPointerLeave",Z="onPointerEnter",W="pointer"),Qt=Oe==null?ve:As(Oe),ee=He==null?ve:As(He),ve=new Ge(we,W+"leave",Oe,a,ye),ve.target=Qt,ve.relatedTarget=ee,we=null,Hr(ye)===ie&&(Ge=new Ge(Z,W+"enter",He,a,ye),Ge.target=ee,Ge.relatedTarget=Qt,we=Ge),Qt=we,Oe&&He)t:{for(Ge=Oe,Z=He,W=0,ee=Ge;ee;ee=bs(ee))W++;for(ee=0,we=Z;we;we=bs(we))ee++;for(;0<W-ee;)Ge=bs(Ge),W--;for(;0<ee-W;)Z=bs(Z),ee--;for(;W--;){if(Ge===Z||Z!==null&&Ge===Z.alternate)break t;Ge=bs(Ge),Z=bs(Z)}Ge=null}else Ge=null;Oe!==null&&Kf(Se,ve,Oe,Ge,!1),He!==null&&Qt!==null&&Kf(Se,Qt,He,Ge,!0)}}e:{if(ve=ie?As(ie):window,Oe=ve.nodeName&&ve.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&ve.type==="file")var qe=Yx;else if(Rf(ve))if(Pf)qe=Zx;else{qe=qx;var Qe=$x}else(Oe=ve.nodeName)&&Oe.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(qe=Kx);if(qe&&(qe=qe(n,ie))){Nf(Se,qe,a,ye);break e}Qe&&Qe(n,ve,ie),n==="focusout"&&(Qe=ve._wrapperState)&&Qe.controlled&&ve.type==="number"&&Dt(ve,"number",ve.value)}switch(Qe=ie?As(ie):window,n){case"focusin":(Rf(Qe)||Qe.contentEditable==="true")&&(Es=Qe,Yc=ie,ko=null);break;case"focusout":ko=Yc=Es=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,zf(Se,a,ye);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":zf(Se,a,ye)}var et;if(Vc)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else Ms?Af(n,a)&&(ot="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(wf&&a.locale!=="ko"&&(Ms||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&Ms&&(et=_f()):(fr=ye,Oc="value"in fr?fr.value:fr.textContent,Ms=!0)),Qe=Va(ie,ot),0<Qe.length&&(ot=new Mf(ot,n,null,a,ye),Se.push({event:ot,listeners:Qe}),et?ot.data=et:(et=Cf(a),et!==null&&(ot.data=et)))),(et=Hx?Vx(n,a):Gx(n,a))&&(ie=Va(ie,"onBeforeInput"),0<ie.length&&(ye=new Mf("onBeforeInput","beforeinput",null,a,ye),Se.push({event:ye,listeners:ie}),ye.data=et))}$f(Se,i)})}function zo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Va(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Cn(n,a),_!=null&&c.unshift(zo(n,_,p)),_=Cn(n,i),_!=null&&c.push(zo(n,_,p))),n=n.return}return c}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Kf(n,i,a,c,p){for(var _=i._reactName,T=[];a!==null&&a!==c;){var O=a,H=O.alternate,ie=O.stateNode;if(H!==null&&H===c)break;O.tag===5&&ie!==null&&(O=ie,p?(H=Cn(a,_),H!=null&&T.unshift(zo(a,H,O))):p||(H=Cn(a,_),H!=null&&T.push(zo(a,H,O)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var rv=/\r\n?/g,sv=/\u0000|\uFFFD/g;function Zf(n){return(typeof n=="string"?n:""+n).replace(rv,`
`).replace(sv,"")}function Ga(n,i,a){if(i=Zf(i),Zf(n)!==i&&a)throw Error(t(425))}function Wa(){}var eu=null,tu=null;function nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,ov=typeof clearTimeout=="function"?clearTimeout:void 0,Jf=typeof Promise=="function"?Promise:void 0,av=typeof queueMicrotask=="function"?queueMicrotask:typeof Jf<"u"?function(n){return Jf.resolve(null).then(n).catch(lv)}:iu;function lv(n){setTimeout(function(){throw n})}function ru(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Ro(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Ro(i)}function mr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Qf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Ts,Bo="__reactProps$"+Ts,Bi="__reactContainer$"+Ts,su="__reactEvents$"+Ts,cv="__reactListeners$"+Ts,uv="__reactHandles$"+Ts;function Hr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Qf(n);n!==null;){if(a=n[Ai])return a;n=Qf(n)}return i}n=a,a=n.parentNode}return null}function jo(n){return n=n[Ai]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function As(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Xa(n){return n[Bo]||null}var ou=[],Cs=-1;function gr(n){return{current:n}}function Vt(n){0>Cs||(n.current=ou[Cs],ou[Cs]=null,Cs--)}function zt(n,i){Cs++,ou[Cs]=n.current,n.current=i}var xr={},Sn=gr(xr),On=gr(!1),Vr=xr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return xr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Fn(n){return n=n.childContextTypes,n!=null}function Ya(){Vt(On),Vt(Sn)}function ep(n,i,a){if(Sn.current!==xr)throw Error(t(168));zt(Sn,i),zt(On,a)}function tp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,fe(n)||"Unknown",p));return le({},a,c)}function $a(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||xr,Vr=Sn.current,zt(Sn,n),zt(On,On.current),!0}function np(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=tp(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,Vt(On),Vt(Sn),zt(Sn,n)):Vt(On),zt(On,a)}var ji=null,qa=!1,au=!1;function ip(n){ji===null?ji=[n]:ji.push(n)}function dv(n){qa=!0,ip(n)}function vr(){if(!au&&ji!==null){au=!0;var n=0,i=It;try{var a=ji;for(It=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}ji=null,qa=!1}catch(p){throw ji!==null&&(ji=ji.slice(n+1)),re(Ve,vr),p}finally{It=i,au=!1}}return null}var Ns=[],Ps=0,Ka=null,Za=0,ei=[],ti=0,Gr=null,Hi=1,Vi="";function Wr(n,i){Ns[Ps++]=Za,Ns[Ps++]=Ka,Ka=n,Za=i}function rp(n,i,a){ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Gr,Gr=n;var c=Hi;n=Vi;var p=32-dt(c)-1;c&=~(1<<p),a+=1;var _=32-dt(i)+p;if(30<_){var T=p-p%5;_=(c&(1<<T)-1).toString(32),c>>=T,p-=T,Hi=1<<32-dt(i)+p|a<<p|c,Vi=_+n}else Hi=1<<_|a<<p|c,Vi=n}function lu(n){n.return!==null&&(Wr(n,1),rp(n,1,0))}function cu(n){for(;n===Ka;)Ka=Ns[--Ps],Ns[Ps]=null,Za=Ns[--Ps],Ns[Ps]=null;for(;n===Gr;)Gr=ei[--ti],ei[ti]=null,Vi=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var Yn=null,$n=null,Wt=!1,pi=null;function sp(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function op(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Yn=n,$n=mr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Yn=n,$n=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Hi,overflow:Vi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Yn=n,$n=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function du(n){if(Wt){var i=$n;if(i){var a=i;if(!op(n,i)){if(uu(n))throw Error(t(418));i=mr(a.nextSibling);var c=Yn;i&&op(n,i)?sp(c,a):(n.flags=n.flags&-4097|2,Wt=!1,Yn=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,Yn=n}}}function ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Yn=n}function Ja(n){if(n!==Yn)return!1;if(!Wt)return ap(n),Wt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!nu(n.type,n.memoizedProps)),i&&(i=$n)){if(uu(n))throw lp(),Error(t(418));for(;i;)sp(n,i),i=mr(i.nextSibling)}if(ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){$n=mr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}$n=null}}else $n=Yn?mr(n.stateNode.nextSibling):null;return!0}function lp(){for(var n=$n;n;)n=mr(n.nextSibling)}function Ls(){$n=Yn=null,Wt=!1}function hu(n){pi===null?pi=[n]:pi.push(n)}var hv=w.ReactCurrentBatchConfig;function Ho(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(T){var O=p.refs;T===null?delete O[_]:O[_]=T},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Qa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function cp(n){var i=n._init;return i(n._payload)}function up(n){function i(Z,W){if(n){var ee=Z.deletions;ee===null?(Z.deletions=[W],Z.flags|=16):ee.push(W)}}function a(Z,W){if(!n)return null;for(;W!==null;)i(Z,W),W=W.sibling;return null}function c(Z,W){for(Z=new Map;W!==null;)W.key!==null?Z.set(W.key,W):Z.set(W.index,W),W=W.sibling;return Z}function p(Z,W){return Z=Tr(Z,W),Z.index=0,Z.sibling=null,Z}function _(Z,W,ee){return Z.index=ee,n?(ee=Z.alternate,ee!==null?(ee=ee.index,ee<W?(Z.flags|=2,W):ee):(Z.flags|=2,W)):(Z.flags|=1048576,W)}function T(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function O(Z,W,ee,we){return W===null||W.tag!==6?(W=id(ee,Z.mode,we),W.return=Z,W):(W=p(W,ee),W.return=Z,W)}function H(Z,W,ee,we){var qe=ee.type;return qe===I?ye(Z,W,ee.props.children,we,ee.key):W!==null&&(W.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ne&&cp(qe)===W.type)?(we=p(W,ee.props),we.ref=Ho(Z,W,ee),we.return=Z,we):(we=El(ee.type,ee.key,ee.props,null,Z.mode,we),we.ref=Ho(Z,W,ee),we.return=Z,we)}function ie(Z,W,ee,we){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=rd(ee,Z.mode,we),W.return=Z,W):(W=p(W,ee.children||[]),W.return=Z,W)}function ye(Z,W,ee,we,qe){return W===null||W.tag!==7?(W=Qr(ee,Z.mode,we,qe),W.return=Z,W):(W=p(W,ee),W.return=Z,W)}function Se(Z,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=id(""+W,Z.mode,ee),W.return=Z,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case D:return ee=El(W.type,W.key,W.props,null,Z.mode,ee),ee.ref=Ho(Z,null,W),ee.return=Z,ee;case U:return W=rd(W,Z.mode,ee),W.return=Z,W;case ne:var we=W._init;return Se(Z,we(W._payload),ee)}if(Ze(W)||he(W))return W=Qr(W,Z.mode,ee,null),W.return=Z,W;Qa(Z,W)}return null}function ve(Z,W,ee,we){var qe=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return qe!==null?null:O(Z,W,""+ee,we);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case D:return ee.key===qe?H(Z,W,ee,we):null;case U:return ee.key===qe?ie(Z,W,ee,we):null;case ne:return qe=ee._init,ve(Z,W,qe(ee._payload),we)}if(Ze(ee)||he(ee))return qe!==null?null:ye(Z,W,ee,we,null);Qa(Z,ee)}return null}function Oe(Z,W,ee,we,qe){if(typeof we=="string"&&we!==""||typeof we=="number")return Z=Z.get(ee)||null,O(W,Z,""+we,qe);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case D:return Z=Z.get(we.key===null?ee:we.key)||null,H(W,Z,we,qe);case U:return Z=Z.get(we.key===null?ee:we.key)||null,ie(W,Z,we,qe);case ne:var Qe=we._init;return Oe(Z,W,ee,Qe(we._payload),qe)}if(Ze(we)||he(we))return Z=Z.get(ee)||null,ye(W,Z,we,qe,null);Qa(W,we)}return null}function He(Z,W,ee,we){for(var qe=null,Qe=null,et=W,ot=W=0,pn=null;et!==null&&ot<ee.length;ot++){et.index>ot?(pn=et,et=null):pn=et.sibling;var Rt=ve(Z,et,ee[ot],we);if(Rt===null){et===null&&(et=pn);break}n&&et&&Rt.alternate===null&&i(Z,et),W=_(Rt,W,ot),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt,et=pn}if(ot===ee.length)return a(Z,et),Wt&&Wr(Z,ot),qe;if(et===null){for(;ot<ee.length;ot++)et=Se(Z,ee[ot],we),et!==null&&(W=_(et,W,ot),Qe===null?qe=et:Qe.sibling=et,Qe=et);return Wt&&Wr(Z,ot),qe}for(et=c(Z,et);ot<ee.length;ot++)pn=Oe(et,Z,ot,ee[ot],we),pn!==null&&(n&&pn.alternate!==null&&et.delete(pn.key===null?ot:pn.key),W=_(pn,W,ot),Qe===null?qe=pn:Qe.sibling=pn,Qe=pn);return n&&et.forEach(function(Ar){return i(Z,Ar)}),Wt&&Wr(Z,ot),qe}function Ge(Z,W,ee,we){var qe=he(ee);if(typeof qe!="function")throw Error(t(150));if(ee=qe.call(ee),ee==null)throw Error(t(151));for(var Qe=qe=null,et=W,ot=W=0,pn=null,Rt=ee.next();et!==null&&!Rt.done;ot++,Rt=ee.next()){et.index>ot?(pn=et,et=null):pn=et.sibling;var Ar=ve(Z,et,Rt.value,we);if(Ar===null){et===null&&(et=pn);break}n&&et&&Ar.alternate===null&&i(Z,et),W=_(Ar,W,ot),Qe===null?qe=Ar:Qe.sibling=Ar,Qe=Ar,et=pn}if(Rt.done)return a(Z,et),Wt&&Wr(Z,ot),qe;if(et===null){for(;!Rt.done;ot++,Rt=ee.next())Rt=Se(Z,Rt.value,we),Rt!==null&&(W=_(Rt,W,ot),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt);return Wt&&Wr(Z,ot),qe}for(et=c(Z,et);!Rt.done;ot++,Rt=ee.next())Rt=Oe(et,Z,ot,Rt.value,we),Rt!==null&&(n&&Rt.alternate!==null&&et.delete(Rt.key===null?ot:Rt.key),W=_(Rt,W,ot),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt);return n&&et.forEach(function(Wv){return i(Z,Wv)}),Wt&&Wr(Z,ot),qe}function Qt(Z,W,ee,we){if(typeof ee=="object"&&ee!==null&&ee.type===I&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case D:e:{for(var qe=ee.key,Qe=W;Qe!==null;){if(Qe.key===qe){if(qe=ee.type,qe===I){if(Qe.tag===7){a(Z,Qe.sibling),W=p(Qe,ee.props.children),W.return=Z,Z=W;break e}}else if(Qe.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ne&&cp(qe)===Qe.type){a(Z,Qe.sibling),W=p(Qe,ee.props),W.ref=Ho(Z,Qe,ee),W.return=Z,Z=W;break e}a(Z,Qe);break}else i(Z,Qe);Qe=Qe.sibling}ee.type===I?(W=Qr(ee.props.children,Z.mode,we,ee.key),W.return=Z,Z=W):(we=El(ee.type,ee.key,ee.props,null,Z.mode,we),we.ref=Ho(Z,W,ee),we.return=Z,Z=we)}return T(Z);case U:e:{for(Qe=ee.key;W!==null;){if(W.key===Qe)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){a(Z,W.sibling),W=p(W,ee.children||[]),W.return=Z,Z=W;break e}else{a(Z,W);break}else i(Z,W);W=W.sibling}W=rd(ee,Z.mode,we),W.return=Z,Z=W}return T(Z);case ne:return Qe=ee._init,Qt(Z,W,Qe(ee._payload),we)}if(Ze(ee))return He(Z,W,ee,we);if(he(ee))return Ge(Z,W,ee,we);Qa(Z,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(a(Z,W.sibling),W=p(W,ee),W.return=Z,Z=W):(a(Z,W),W=id(ee,Z.mode,we),W.return=Z,Z=W),T(Z)):a(Z,W)}return Qt}var Ds=up(!0),dp=up(!1),el=gr(null),tl=null,Is=null,fu=null;function pu(){fu=Is=tl=null}function mu(n){var i=el.current;Vt(el),n._currentValue=i}function gu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Us(n,i){tl=n,fu=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(tl===null)throw Error(t(308));Is=n,tl.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var Xr=null;function xu(n){Xr===null?Xr=[n]:Xr.push(n)}function hp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,xu(i)):(a.next=p.next,p.next=a),i.interleaved=a,Gi(n,c)}function Gi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var _r=!1;function vu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function yr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Gi(n,a)}return p=c.interleaved,p===null?(i.next=i,xu(c)):(i.next=p.next,p.next=i),c.interleaved=i,Gi(n,a)}function nl(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}function pp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=T:_=_.next=T,a=a.next}while(a!==null);_===null?p=_=i:_=_.next=i}else p=_=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function il(n,i,a,c){var p=n.updateQueue;_r=!1;var _=p.firstBaseUpdate,T=p.lastBaseUpdate,O=p.shared.pending;if(O!==null){p.shared.pending=null;var H=O,ie=H.next;H.next=null,T===null?_=ie:T.next=ie,T=H;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,O=ye.lastBaseUpdate,O!==T&&(O===null?ye.firstBaseUpdate=ie:O.next=ie,ye.lastBaseUpdate=H))}if(_!==null){var Se=p.baseState;T=0,ye=ie=H=null,O=_;do{var ve=O.lane,Oe=O.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:Oe,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var He=n,Ge=O;switch(ve=i,Oe=a,Ge.tag){case 1:if(He=Ge.payload,typeof He=="function"){Se=He.call(Oe,Se,ve);break e}Se=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ge.payload,ve=typeof He=="function"?He.call(Oe,Se,ve):He,ve==null)break e;Se=le({},Se,ve);break e;case 2:_r=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ve=p.effects,ve===null?p.effects=[O]:ve.push(O))}else Oe={eventTime:Oe,lane:ve,tag:O.tag,payload:O.payload,callback:O.callback,next:null},ye===null?(ie=ye=Oe,H=Se):ye=ye.next=Oe,T|=ve;if(O=O.next,O===null){if(O=p.shared.pending,O===null)break;ve=O,O=ve.next,ve.next=null,p.lastBaseUpdate=ve,p.shared.pending=null}}while(!0);if(ye===null&&(H=Se),p.baseState=H,p.firstBaseUpdate=ie,p.lastBaseUpdate=ye,i=p.shared.interleaved,i!==null){p=i;do T|=p.lane,p=p.next;while(p!==i)}else _===null&&(p.shared.lanes=0);qr|=T,n.lanes=T,n.memoizedState=Se}}function mp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var Vo={},Ci=gr(Vo),Go=gr(Vo),Wo=gr(Vo);function Yr(n){if(n===Vo)throw Error(t(174));return n}function _u(n,i){switch(zt(Wo,i),zt(Go,n),zt(Ci,Vo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Xe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Xe(i,n)}Vt(Ci),zt(Ci,i)}function ks(){Vt(Ci),Vt(Go),Vt(Wo)}function gp(n){Yr(Wo.current);var i=Yr(Ci.current),a=Xe(i,n.type);i!==a&&(zt(Go,n),zt(Ci,a))}function yu(n){Go.current===n&&(Vt(Ci),Vt(Go))}var Xt=gr(0);function rl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var sl=w.ReactCurrentDispatcher,Eu=w.ReactCurrentBatchConfig,$r=0,Yt=null,on=null,hn=null,ol=!1,Xo=!1,Yo=0,fv=0;function Mn(){throw Error(t(321))}function wu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function bu(n,i,a,c,p,_){if($r=_,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,sl.current=n===null||n.memoizedState===null?xv:vv,n=a(c,p),Xo){_=0;do{if(Xo=!1,Yo=0,25<=_)throw Error(t(301));_+=1,hn=on=null,i.updateQueue=null,sl.current=_v,n=a(c,p)}while(Xo)}if(sl.current=cl,i=on!==null&&on.next!==null,$r=0,hn=on=Yt=null,ol=!1,i)throw Error(t(300));return n}function Tu(){var n=Yo!==0;return Yo=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Yt.memoizedState=hn=n:hn=hn.next=n,hn}function ii(){if(on===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var i=hn===null?Yt.memoizedState:hn.next;if(i!==null)hn=i,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?Yt.memoizedState=hn=n:hn=hn.next=n}return hn}function $o(n,i){return typeof i=="function"?i(n):i}function Au(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=on,p=c.baseQueue,_=a.pending;if(_!==null){if(p!==null){var T=p.next;p.next=_.next,_.next=T}c.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,c=c.baseState;var O=T=null,H=null,ie=_;do{var ye=ie.lane;if(($r&ye)===ye)H!==null&&(H=H.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),c=ie.hasEagerState?ie.eagerState:n(c,ie.action);else{var Se={lane:ye,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};H===null?(O=H=Se,T=c):H=H.next=Se,Yt.lanes|=ye,qr|=ye}ie=ie.next}while(ie!==null&&ie!==_);H===null?T=c:H.next=O,fi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=H,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do _=p.lane,Yt.lanes|=_,qr|=_,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Cu(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,_=i.memoizedState;if(p!==null){a.pending=null;var T=p=p.next;do _=n(_,T.action),T=T.next;while(T!==p);fi(_,i.memoizedState)||(zn=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function xp(){}function vp(n,i){var a=Yt,c=ii(),p=i(),_=!fi(c.memoizedState,p);if(_&&(c.memoizedState=p,zn=!0),c=c.queue,Ru(Sp.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,qo(9,yp.bind(null,a,c,p,i),void 0,null),fn===null)throw Error(t(349));($r&30)!==0||_p(a,i,p)}return p}function _p(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function yp(n,i,a,c){i.value=a,i.getSnapshot=c,Mp(i)&&Ep(n)}function Sp(n,i,a){return a(function(){Mp(i)&&Ep(n)})}function Mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function Ep(n){var i=Gi(n,1);i!==null&&vi(i,n,1,-1)}function wp(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:n},i.queue=n,n=n.dispatch=gv.bind(null,Yt,n),[i.memoizedState,n]}function qo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function bp(){return ii().memoizedState}function al(n,i,a,c){var p=Ri();Yt.flags|=n,p.memoizedState=qo(1|i,a,void 0,c===void 0?null:c)}function ll(n,i,a,c){var p=ii();c=c===void 0?null:c;var _=void 0;if(on!==null){var T=on.memoizedState;if(_=T.destroy,c!==null&&wu(c,T.deps)){p.memoizedState=qo(i,a,_,c);return}}Yt.flags|=n,p.memoizedState=qo(1|i,a,_,c)}function Tp(n,i){return al(8390656,8,n,i)}function Ru(n,i){return ll(2048,8,n,i)}function Ap(n,i){return ll(4,2,n,i)}function Cp(n,i){return ll(4,4,n,i)}function Rp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Np(n,i,a){return a=a!=null?a.concat([n]):null,ll(4,4,Rp.bind(null,i,n),a)}function Nu(){}function Pp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Lp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Dp(n,i,a){return($r&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(fi(a,i)||(a=Rn(),Yt.lanes|=a,qr|=a,n.baseState=!0),i)}function pv(n,i){var a=It;It=a!==0&&4>a?a:4,n(!0);var c=Eu.transition;Eu.transition={};try{n(!1),i()}finally{It=a,Eu.transition=c}}function Ip(){return ii().memoizedState}function mv(n,i,a){var c=wr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Up(n))kp(i,a);else if(a=hp(n,i,a,c),a!==null){var p=Pn();vi(a,n,c,p),Op(a,i,c)}}function gv(n,i,a){var c=wr(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Up(n))kp(i,p);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var T=i.lastRenderedState,O=_(T,a);if(p.hasEagerState=!0,p.eagerState=O,fi(O,T)){var H=i.interleaved;H===null?(p.next=p,xu(i)):(p.next=H.next,H.next=p),i.interleaved=p;return}}catch{}finally{}a=hp(n,i,p,c),a!==null&&(p=Pn(),vi(a,n,c,p),Op(a,i,c))}}function Up(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function kp(n,i){Xo=ol=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Op(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}var cl={readContext:ni,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},xv={readContext:ni,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:Tp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,al(4194308,4,Rp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return al(4194308,4,n,i)},useInsertionEffect:function(n,i){return al(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=mv.bind(null,Yt,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:wp,useDebugValue:Nu,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=wp(!1),i=n[0];return n=pv.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Yt,p=Ri();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),fn===null)throw Error(t(349));($r&30)!==0||_p(c,i,a)}p.memoizedState=a;var _={value:a,getSnapshot:i};return p.queue=_,Tp(Sp.bind(null,c,_,n),[n]),c.flags|=2048,qo(9,yp.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Ri(),i=fn.identifierPrefix;if(Wt){var a=Vi,c=Hi;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Yo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=fv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},vv={readContext:ni,useCallback:Pp,useContext:ni,useEffect:Ru,useImperativeHandle:Np,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Lp,useReducer:Au,useRef:bp,useState:function(){return Au($o)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return Dp(i,on.memoizedState,n)},useTransition:function(){var n=Au($o)[0],i=ii().memoizedState;return[n,i]},useMutableSource:xp,useSyncExternalStore:vp,useId:Ip,unstable_isNewReconciler:!1},_v={readContext:ni,useCallback:Pp,useContext:ni,useEffect:Ru,useImperativeHandle:Np,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Lp,useReducer:Cu,useRef:bp,useState:function(){return Cu($o)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return on===null?i.memoizedState=n:Dp(i,on.memoizedState,n)},useTransition:function(){var n=Cu($o)[0],i=ii().memoizedState;return[n,i]},useMutableSource:xp,useSyncExternalStore:vp,useId:Ip,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Pu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ul={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=wr(n),_=Wi(c,p);_.payload=i,a!=null&&(_.callback=a),i=yr(n,_,p),i!==null&&(vi(i,n,p,c),nl(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=wr(n),_=Wi(c,p);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=yr(n,_,p),i!==null&&(vi(i,n,p,c),nl(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=wr(n),p=Wi(a,c);p.tag=2,i!=null&&(p.callback=i),i=yr(n,p,c),i!==null&&(vi(i,n,c,a),nl(i,n,c))}};function Fp(n,i,a,c,p,_,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,T):i.prototype&&i.prototype.isPureReactComponent?!Uo(a,c)||!Uo(p,_):!0}function zp(n,i,a){var c=!1,p=xr,_=i.contextType;return typeof _=="object"&&_!==null?_=ni(_):(p=Fn(i)?Vr:Sn.current,c=i.contextTypes,_=(c=c!=null)?Rs(n,p):xr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ul,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=_),i}function Bp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&ul.enqueueReplaceState(i,i.state,null)}function Lu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},vu(n);var _=i.contextType;typeof _=="object"&&_!==null?p.context=ni(_):(_=Fn(i)?Vr:Sn.current,p.context=Rs(n,_)),p.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Pu(n,i,_,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&ul.enqueueReplaceState(p,p.state,null),il(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Os(n,i){try{var a="",c=i;do a+=de(c),c=c.return;while(c);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:p,digest:null}}function Du(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Iu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var yv=typeof WeakMap=="function"?WeakMap:Map;function jp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){xl||(xl=!0,qu=c),Iu(n,i)},a}function Hp(n,i,a){a=Wi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){Iu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Iu(n,i),typeof c!="function"&&(Mr===null?Mr=new Set([this]):Mr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Vp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new yv;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=Iv.bind(null,n,i,a),i.then(n,n))}function Gp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Wp(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,yr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Sv=w.ReactCurrentOwner,zn=!1;function Nn(n,i,a,c){i.child=n===null?dp(i,null,a,c):Ds(i,n.child,a,c)}function Xp(n,i,a,c,p){a=a.render;var _=i.ref;return Us(i,p),c=bu(n,i,a,c,_,p),a=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&a&&lu(i),i.flags|=1,Nn(n,i,c,p),i.child)}function Yp(n,i,a,c,p){if(n===null){var _=a.type;return typeof _=="function"&&!nd(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,$p(n,i,_,c,p)):(n=El(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&p)===0){var T=_.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(T,c)&&n.ref===i.ref)return Xi(n,i,p)}return i.flags|=1,n=Tr(_,c),n.ref=i.ref,n.return=i,i.child=n}function $p(n,i,a,c,p){if(n!==null){var _=n.memoizedProps;if(Uo(_,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=_,(n.lanes&p)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Xi(n,i,p)}return Uu(n,i,a,c,p)}function qp(n,i,a){var c=i.pendingProps,p=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(zs,qn),qn|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(zs,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,zt(zs,qn),qn|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,zt(zs,qn),qn|=c;return Nn(n,i,p,a),i.child}function Kp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Uu(n,i,a,c,p){var _=Fn(a)?Vr:Sn.current;return _=Rs(i,_),Us(i,p),a=bu(n,i,a,c,_,p),c=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&c&&lu(i),i.flags|=1,Nn(n,i,a,p),i.child)}function Zp(n,i,a,c,p){if(Fn(a)){var _=!0;$a(i)}else _=!1;if(Us(i,p),i.stateNode===null)hl(n,i),zp(i,a,c),Lu(i,a,c,p),c=!0;else if(n===null){var T=i.stateNode,O=i.memoizedProps;T.props=O;var H=T.context,ie=a.contextType;typeof ie=="object"&&ie!==null?ie=ni(ie):(ie=Fn(a)?Vr:Sn.current,ie=Rs(i,ie));var ye=a.getDerivedStateFromProps,Se=typeof ye=="function"||typeof T.getSnapshotBeforeUpdate=="function";Se||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==c||H!==ie)&&Bp(i,T,c,ie),_r=!1;var ve=i.memoizedState;T.state=ve,il(i,c,T,p),H=i.memoizedState,O!==c||ve!==H||On.current||_r?(typeof ye=="function"&&(Pu(i,a,ye,c),H=i.memoizedState),(O=_r||Fp(i,a,O,c,ve,H,ie))?(Se||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),T.props=c,T.state=H,T.context=ie,c=O):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,fp(n,i),O=i.memoizedProps,ie=i.type===i.elementType?O:mi(i.type,O),T.props=ie,Se=i.pendingProps,ve=T.context,H=a.contextType,typeof H=="object"&&H!==null?H=ni(H):(H=Fn(a)?Vr:Sn.current,H=Rs(i,H));var Oe=a.getDerivedStateFromProps;(ye=typeof Oe=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(O!==Se||ve!==H)&&Bp(i,T,c,H),_r=!1,ve=i.memoizedState,T.state=ve,il(i,c,T,p);var He=i.memoizedState;O!==Se||ve!==He||On.current||_r?(typeof Oe=="function"&&(Pu(i,a,Oe,c),He=i.memoizedState),(ie=_r||Fp(i,a,ie,c,ve,He,H)||!1)?(ye||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,He,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,He,H)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=He),T.props=c,T.state=He,T.context=H,c=ie):(typeof T.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return ku(n,i,a,c,_,p)}function ku(n,i,a,c,p,_){Kp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return p&&np(i,a,!1),Xi(n,i,_);c=i.stateNode,Sv.current=i;var O=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ds(i,n.child,null,_),i.child=Ds(i,null,O,_)):Nn(n,i,O,_),i.memoizedState=c.state,p&&np(i,a,!0),i.child}function Jp(n){var i=n.stateNode;i.pendingContext?ep(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ep(n,i.context,!1),_u(n,i.containerInfo)}function Qp(n,i,a,c,p){return Ls(),hu(p),i.flags|=256,Nn(n,i,a,c),i.child}var Ou={dehydrated:null,treeContext:null,retryLane:0};function Fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function em(n,i,a){var c=i.pendingProps,p=Xt.current,_=!1,T=(i.flags&128)!==0,O;if((O=T)||(O=n!==null&&n.memoizedState===null?!1:(p&2)!==0),O?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),zt(Xt,p&1),n===null)return du(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,_?(c=i.mode,_=i.child,T={mode:"hidden",children:T},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=T):_=wl(T,c,0,null),n=Qr(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Fu(a),i.memoizedState=Ou,n):zu(i,T));if(p=n.memoizedState,p!==null&&(O=p.dehydrated,O!==null))return Mv(n,i,T,c,O,p,a);if(_){_=c.fallback,T=i.mode,p=n.child,O=p.sibling;var H={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=Tr(p,H),c.subtreeFlags=p.subtreeFlags&14680064),O!==null?_=Tr(O,_):(_=Qr(_,T,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,T=n.child.memoizedState,T=T===null?Fu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},_.memoizedState=T,_.childLanes=n.childLanes&~a,i.memoizedState=Ou,c}return _=n.child,n=_.sibling,c=Tr(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function zu(n,i){return i=wl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function dl(n,i,a,c){return c!==null&&hu(c),Ds(i,n.child,null,a),n=zu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Mv(n,i,a,c,p,_,T){if(a)return i.flags&256?(i.flags&=-257,c=Du(Error(t(422))),dl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,p=i.mode,c=wl({mode:"visible",children:c.children},p,0,null),_=Qr(_,p,T,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,T),i.child.memoizedState=Fu(T),i.memoizedState=Ou,_);if((i.mode&1)===0)return dl(n,i,T,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var O=c.dgst;return c=O,_=Error(t(419)),c=Du(_,c,void 0),dl(n,i,T,c)}if(O=(T&n.childLanes)!==0,zn||O){if(c=fn,c!==null){switch(T&-T){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|T))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,Gi(n,p),vi(c,n,p,-1))}return td(),c=Du(Error(t(421))),dl(n,i,T,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Uv.bind(null,n),p._reactRetry=i,null):(n=_.treeContext,$n=mr(p.nextSibling),Yn=i,Wt=!0,pi=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Gr,Hi=n.id,Vi=n.overflow,Gr=i),i=zu(i,c.children),i.flags|=4096,i)}function tm(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),gu(n.return,i,a)}function Bu(n,i,a,c,p){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=p)}function nm(n,i,a){var c=i.pendingProps,p=c.revealOrder,_=c.tail;if(Nn(n,i,c.children,a),c=Xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tm(n,a,i);else if(n.tag===19)tm(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Xt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&rl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Bu(i,!1,p,a,_);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&rl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Bu(i,!0,a,null,_);break;case"together":Bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function hl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Tr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Tr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ev(n,i,a){switch(i.tag){case 3:Jp(i),Ls();break;case 5:gp(i);break;case 1:Fn(i.type)&&$a(i);break;case 4:_u(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;zt(el,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Xt,Xt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?em(n,i,a):(zt(Xt,Xt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);zt(Xt,Xt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return nm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),zt(Xt,Xt.current),c)break;return null;case 22:case 23:return i.lanes=0,qp(n,i,a)}return Xi(n,i,a)}var im,ju,rm,sm;im=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ju=function(){},rm=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Yr(Ci.current);var _=null;switch(a){case"input":p=Y(n,p),c=Y(n,c),_=[];break;case"select":p=le({},p,{value:void 0}),c=le({},c,{value:void 0}),_=[];break;case"textarea":p=P(n,p),c=P(n,c),_=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Wa)}yt(a,c);var T;a=null;for(ie in p)if(!c.hasOwnProperty(ie)&&p.hasOwnProperty(ie)&&p[ie]!=null)if(ie==="style"){var O=p[ie];for(T in O)O.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(o.hasOwnProperty(ie)?_||(_=[]):(_=_||[]).push(ie,null));for(ie in c){var H=c[ie];if(O=p!=null?p[ie]:void 0,c.hasOwnProperty(ie)&&H!==O&&(H!=null||O!=null))if(ie==="style")if(O){for(T in O)!O.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in H)H.hasOwnProperty(T)&&O[T]!==H[T]&&(a||(a={}),a[T]=H[T])}else a||(_||(_=[]),_.push(ie,a)),a=H;else ie==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,O=O?O.__html:void 0,H!=null&&O!==H&&(_=_||[]).push(ie,H)):ie==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(ie,""+H):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(o.hasOwnProperty(ie)?(H!=null&&ie==="onScroll"&&Ht("scroll",n),_||O===H||(_=[])):(_=_||[]).push(ie,H))}a&&(_=_||[]).push("style",a);var ie=_;(i.updateQueue=ie)&&(i.flags|=4)}},sm=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ko(n,i){if(!Wt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function wv(n,i,a){var c=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&Ya(),En(i),null;case 3:return c=i.stateNode,ks(),Vt(On),Vt(Sn),Mu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ja(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ju(pi),pi=null))),ju(n,i),En(i),null;case 5:yu(i);var p=Yr(Wo.current);if(a=i.type,n!==null&&i.stateNode!=null)rm(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Yr(Ci.current),Ja(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[Ai]=i,c[Bo]=_,n=(i.mode&1)!==0,a){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(p=0;p<Oo.length;p++)Ht(Oo[p],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":Kt(c,_),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Ht("invalid",c);break;case"textarea":te(c,_),Ht("invalid",c)}yt(a,_),p=null;for(var T in _)if(_.hasOwnProperty(T)){var O=_[T];T==="children"?typeof O=="string"?c.textContent!==O&&(_.suppressHydrationWarning!==!0&&Ga(c.textContent,O,n),p=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(_.suppressHydrationWarning!==!0&&Ga(c.textContent,O,n),p=["children",""+O]):o.hasOwnProperty(T)&&O!=null&&T==="onScroll"&&Ht("scroll",c)}switch(a){case"input":wt(c),Je(c,_,!0);break;case"textarea":wt(c),_e(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Wa)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Ai]=i,n[Bo]=c,im(n,i,!1,!1),i.stateNode=n;e:{switch(T=ct(a,c),a){case"dialog":Ht("cancel",n),Ht("close",n),p=c;break;case"iframe":case"object":case"embed":Ht("load",n),p=c;break;case"video":case"audio":for(p=0;p<Oo.length;p++)Ht(Oo[p],n);p=c;break;case"source":Ht("error",n),p=c;break;case"img":case"image":case"link":Ht("error",n),Ht("load",n),p=c;break;case"details":Ht("toggle",n),p=c;break;case"input":Kt(n,c),p=Y(n,c),Ht("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=le({},c,{value:void 0}),Ht("invalid",n);break;case"textarea":te(n,c),p=P(n,c),Ht("invalid",n);break;default:p=c}yt(a,p),O=p;for(_ in O)if(O.hasOwnProperty(_)){var H=O[_];_==="style"?rt(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Fe(n,H)):_==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&vt(n,H):typeof H=="number"&&vt(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&Ht("scroll",n):H!=null&&N(n,_,H,T))}switch(a){case"input":wt(n),Je(n,c,!1);break;case"textarea":wt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ae(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?k(n,!!c.multiple,_,!1):c.defaultValue!=null&&k(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Wa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)sm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Yr(Wo.current),Yr(Ci.current),Ja(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(_=c.nodeValue!==a)&&(n=Yn,n!==null))switch(n.tag){case 3:Ga(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ga(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return En(i),null;case 13:if(Vt(Xt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&$n!==null&&(i.mode&1)!==0&&(i.flags&128)===0)lp(),Ls(),i.flags|=98560,_=!1;else if(_=Ja(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ai]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),_=!1}else pi!==null&&(Ju(pi),pi=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Xt.current&1)!==0?an===0&&(an=3):td())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return ks(),ju(n,i),n===null&&Fo(i.stateNode.containerInfo),En(i),null;case 10:return mu(i.type._context),En(i),null;case 17:return Fn(i.type)&&Ya(),En(i),null;case 19:if(Vt(Xt),_=i.memoizedState,_===null)return En(i),null;if(c=(i.flags&128)!==0,T=_.rendering,T===null)if(c)Ko(_,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=rl(n),T!==null){for(i.flags|=128,Ko(_,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,T=_.alternate,T===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=T.childLanes,_.lanes=T.lanes,_.child=T.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=T.memoizedProps,_.memoizedState=T.memoizedState,_.updateQueue=T.updateQueue,_.type=T.type,n=T.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Xt,Xt.current&1|2),i.child}n=n.sibling}_.tail!==null&&Ee()>Bs&&(i.flags|=128,c=!0,Ko(_,!1),i.lanes=4194304)}else{if(!c)if(n=rl(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ko(_,!0),_.tail===null&&_.tailMode==="hidden"&&!T.alternate&&!Wt)return En(i),null}else 2*Ee()-_.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,Ko(_,!1),i.lanes=4194304);_.isBackwards?(T.sibling=i.child,i.child=T):(a=_.last,a!==null?a.sibling=T:i.child=T,_.last=T)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=Ee(),i.sibling=null,a=Xt.current,zt(Xt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return ed(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bv(n,i){switch(cu(i),i.tag){case 1:return Fn(i.type)&&Ya(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ks(),Vt(On),Vt(Sn),Mu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Vt(Xt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Xt),null;case 4:return ks(),null;case 10:return mu(i.type._context),null;case 22:case 23:return ed(),null;case 24:return null;default:return null}}var fl=!1,wn=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Zt(n,i,c)}else a.current=null}function Hu(n,i,a){try{a()}catch(c){Zt(n,i,c)}}var om=!1;function Av(n,i){if(eu=Da,n=Ff(),Xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var T=0,O=-1,H=-1,ie=0,ye=0,Se=n,ve=null;t:for(;;){for(var Oe;Se!==a||p!==0&&Se.nodeType!==3||(O=T+p),Se!==_||c!==0&&Se.nodeType!==3||(H=T+c),Se.nodeType===3&&(T+=Se.nodeValue.length),(Oe=Se.firstChild)!==null;)ve=Se,Se=Oe;for(;;){if(Se===n)break t;if(ve===a&&++ie===p&&(O=T),ve===_&&++ye===c&&(H=T),(Oe=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=Oe}a=O===-1||H===-1?null:{start:O,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(tu={focusedElem:n,selectionRange:a},Da=!1,ze=i;ze!==null;)if(i=ze,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ze=n;else for(;ze!==null;){i=ze;try{var He=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var Ge=He.memoizedProps,Qt=He.memoizedState,Z=i.stateNode,W=Z.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:mi(i.type,Ge),Qt);Z.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Zt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,ze=n;break}ze=i.return}return He=om,om=!1,He}function Zo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var _=p.destroy;p.destroy=void 0,_!==void 0&&Hu(i,a,_)}p=p.next}while(p!==c)}}function pl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function am(n){var i=n.alternate;i!==null&&(n.alternate=null,am(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[Bo],delete i[su],delete i[cv],delete i[uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function lm(n){return n.tag===5||n.tag===3||n.tag===4}function cm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||lm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Wa));else if(c!==4&&(n=n.child,n!==null))for(Gu(n,i,a),n=n.sibling;n!==null;)Gu(n,i,a),n=n.sibling}function Wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Wu(n,i,a),n=n.sibling;n!==null;)Wu(n,i,a),n=n.sibling}var gn=null,gi=!1;function Sr(n,i,a){for(a=a.child;a!==null;)um(n,i,a),a=a.sibling}function um(n,i,a){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:wn||Fs(a,i);case 6:var c=gn,p=gi;gn=null,Sr(n,i,a),gn=c,gi=p,gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?ru(n.parentNode,a):n.nodeType===1&&ru(n,a),Ro(n)):ru(gn,a.stateNode));break;case 4:c=gn,p=gi,gn=a.stateNode.containerInfo,gi=!0,Sr(n,i,a),gn=c,gi=p;break;case 0:case 11:case 14:case 15:if(!wn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var _=p,T=_.destroy;_=_.tag,T!==void 0&&((_&2)!==0||(_&4)!==0)&&Hu(a,i,T),p=p.next}while(p!==c)}Sr(n,i,a);break;case 1:if(!wn&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){Zt(a,i,O)}Sr(n,i,a);break;case 21:Sr(n,i,a);break;case 22:a.mode&1?(wn=(c=wn)||a.memoizedState!==null,Sr(n,i,a),wn=c):Sr(n,i,a);break;default:Sr(n,i,a)}}function dm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Tv),i.forEach(function(c){var p=kv.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function xi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var _=n,T=i,O=T;e:for(;O!==null;){switch(O.tag){case 5:gn=O.stateNode,gi=!1;break e;case 3:gn=O.stateNode.containerInfo,gi=!0;break e;case 4:gn=O.stateNode.containerInfo,gi=!0;break e}O=O.return}if(gn===null)throw Error(t(160));um(_,T,p),gn=null,gi=!1;var H=p.alternate;H!==null&&(H.return=null),p.return=null}catch(ie){Zt(p,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)hm(i,n),i=i.sibling}function hm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(i,n),Ni(n),c&4){try{Zo(3,n,n.return),pl(3,n)}catch(Ge){Zt(n,n.return,Ge)}try{Zo(5,n,n.return)}catch(Ge){Zt(n,n.return,Ge)}}break;case 1:xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var p=n.stateNode;try{vt(p,"")}catch(Ge){Zt(n,n.return,Ge)}}if(c&4&&(p=n.stateNode,p!=null)){var _=n.memoizedProps,T=a!==null?a.memoizedProps:_,O=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{O==="input"&&_.type==="radio"&&_.name!=null&&mt(p,_),ct(O,T);var ie=ct(O,_);for(T=0;T<H.length;T+=2){var ye=H[T],Se=H[T+1];ye==="style"?rt(p,Se):ye==="dangerouslySetInnerHTML"?Fe(p,Se):ye==="children"?vt(p,Se):N(p,ye,Se,ie)}switch(O){case"input":ht(p,_);break;case"textarea":xe(p,_);break;case"select":var ve=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Oe=_.value;Oe!=null?k(p,!!_.multiple,Oe,!1):ve!==!!_.multiple&&(_.defaultValue!=null?k(p,!!_.multiple,_.defaultValue,!0):k(p,!!_.multiple,_.multiple?[]:"",!1))}p[Bo]=_}catch(Ge){Zt(n,n.return,Ge)}}break;case 6:if(xi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,_=n.memoizedProps;try{p.nodeValue=_}catch(Ge){Zt(n,n.return,Ge)}}break;case 3:if(xi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ro(i.containerInfo)}catch(Ge){Zt(n,n.return,Ge)}break;case 4:xi(i,n),Ni(n);break;case 13:xi(i,n),Ni(n),p=n.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||($u=Ee())),c&4&&dm(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(wn=(ie=wn)||ye,xi(i,n),wn=ie):xi(i,n),Ni(n),c&8192){if(ie=n.memoizedState!==null,(n.stateNode.isHidden=ie)&&!ye&&(n.mode&1)!==0)for(ze=n,ye=n.child;ye!==null;){for(Se=ze=ye;ze!==null;){switch(ve=ze,Oe=ve.child,ve.tag){case 0:case 11:case 14:case 15:Zo(4,ve,ve.return);break;case 1:Fs(ve,ve.return);var He=ve.stateNode;if(typeof He.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,He.props=i.memoizedProps,He.state=i.memoizedState,He.componentWillUnmount()}catch(Ge){Zt(c,a,Ge)}}break;case 5:Fs(ve,ve.return);break;case 22:if(ve.memoizedState!==null){mm(Se);continue}}Oe!==null?(Oe.return=ve,ze=Oe):mm(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{p=Se.stateNode,ie?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(O=Se.stateNode,H=Se.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,O.style.display=it("display",T))}catch(Ge){Zt(n,n.return,Ge)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=ie?"":Se.memoizedProps}catch(Ge){Zt(n,n.return,Ge)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:xi(i,n),Ni(n),c&4&&dm(n);break;case 21:break;default:xi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(lm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(vt(p,""),c.flags&=-33);var _=cm(n);Wu(n,_,p);break;case 3:case 4:var T=c.stateNode.containerInfo,O=cm(n);Gu(n,O,T);break;default:throw Error(t(161))}}catch(H){Zt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Cv(n,i,a){ze=n,fm(n)}function fm(n,i,a){for(var c=(n.mode&1)!==0;ze!==null;){var p=ze,_=p.child;if(p.tag===22&&c){var T=p.memoizedState!==null||fl;if(!T){var O=p.alternate,H=O!==null&&O.memoizedState!==null||wn;O=fl;var ie=wn;if(fl=T,(wn=H)&&!ie)for(ze=p;ze!==null;)T=ze,H=T.child,T.tag===22&&T.memoizedState!==null?gm(p):H!==null?(H.return=T,ze=H):gm(p);for(;_!==null;)ze=_,fm(_),_=_.sibling;ze=p,fl=O,wn=ie}pm(n)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,ze=_):pm(n)}}function pm(n){for(;ze!==null;){var i=ze;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||pl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!wn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&mp(i,_,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}mp(i,T,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var ye=ie.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&Ro(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||i.flags&512&&Vu(i)}catch(ve){Zt(i,i.return,ve)}}if(i===n){ze=null;break}if(a=i.sibling,a!==null){a.return=i.return,ze=a;break}ze=i.return}}function mm(n){for(;ze!==null;){var i=ze;if(i===n){ze=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ze=a;break}ze=i.return}}function gm(n){for(;ze!==null;){var i=ze;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{pl(4,i)}catch(H){Zt(i,a,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(H){Zt(i,p,H)}}var _=i.return;try{Vu(i)}catch(H){Zt(i,_,H)}break;case 5:var T=i.return;try{Vu(i)}catch(H){Zt(i,T,H)}}}catch(H){Zt(i,i.return,H)}if(i===n){ze=null;break}var O=i.sibling;if(O!==null){O.return=i.return,ze=O;break}ze=i.return}}var Rv=Math.ceil,ml=w.ReactCurrentDispatcher,Xu=w.ReactCurrentOwner,ri=w.ReactCurrentBatchConfig,Tt=0,fn=null,en=null,xn=0,qn=0,zs=gr(0),an=0,Jo=null,qr=0,gl=0,Yu=0,Qo=null,Bn=null,$u=0,Bs=1/0,Yi=null,xl=!1,qu=null,Mr=null,vl=!1,Er=null,_l=0,ea=0,Ku=null,yl=-1,Sl=0;function Pn(){return(Tt&6)!==0?Ee():yl!==-1?yl:yl=Ee()}function wr(n){return(n.mode&1)===0?1:(Tt&2)!==0&&xn!==0?xn&-xn:hv.transition!==null?(Sl===0&&(Sl=Rn()),Sl):(n=It,n!==0||(n=window.event,n=n===void 0?16:vf(n.type)),n)}function vi(n,i,a,c){if(50<ea)throw ea=0,Ku=null,Error(t(185));kn(n,a,c),((Tt&2)===0||n!==fn)&&(n===fn&&((Tt&2)===0&&(gl|=a),an===4&&br(n,xn)),jn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Bs=Ee()+500,qa&&vr()))}function jn(n,i){var a=n.callbackNode;Jn(n,i);var c=Ti(n,n===fn?xn:0);if(c===0)a!==null&&se(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&se(a),i===1)n.tag===0?dv(vm.bind(null,n)):ip(vm.bind(null,n)),av(function(){(Tt&6)===0&&vr()}),a=null;else{switch(uf(c)){case 1:a=Ve;break;case 4:a=st;break;case 16:a=lt;break;case 536870912:a=Et;break;default:a=lt}a=Tm(a,xm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function xm(n,i){if(yl=-1,Sl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Ti(n,n===fn?xn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Ml(n,c);else{i=c;var p=Tt;Tt|=2;var _=ym();(fn!==n||xn!==i)&&(Yi=null,Bs=Ee()+500,Zr(n,i));do try{Lv();break}catch(O){_m(n,O)}while(!0);pu(),ml.current=_,Tt=p,en!==null?i=0:(fn=null,xn=0,i=an)}if(i!==0){if(i===2&&(p=zi(n),p!==0&&(c=p,i=Zu(n,p))),i===1)throw a=Jo,Zr(n,0),br(n,c),jn(n,Ee()),a;if(i===6)br(n,c);else{if(p=n.current.alternate,(c&30)===0&&!Nv(p)&&(i=Ml(n,c),i===2&&(_=zi(n),_!==0&&(c=_,i=Zu(n,_))),i===1))throw a=Jo,Zr(n,0),br(n,c),jn(n,Ee()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Jr(n,Bn,Yi);break;case 3:if(br(n,c),(c&130023424)===c&&(i=$u+500-Ee(),10<i)){if(Ti(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=iu(Jr.bind(null,n,Bn,Yi),i);break}Jr(n,Bn,Yi);break;case 4:if(br(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var T=31-dt(c);_=1<<T,T=i[T],T>p&&(p=T),c&=~_}if(c=p,c=Ee()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Rv(c/1960))-c,10<c){n.timeoutHandle=iu(Jr.bind(null,n,Bn,Yi),c);break}Jr(n,Bn,Yi);break;case 5:Jr(n,Bn,Yi);break;default:throw Error(t(329))}}}return jn(n,Ee()),n.callbackNode===a?xm.bind(null,n):null}function Zu(n,i){var a=Qo;return n.current.memoizedState.isDehydrated&&(Zr(n,i).flags|=256),n=Ml(n,i),n!==2&&(i=Bn,Bn=a,i!==null&&Ju(i)),n}function Ju(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],_=p.getSnapshot;p=p.value;try{if(!fi(_(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function br(n,i){for(i&=~Yu,i&=~gl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;n[a]=-1,i&=~c}}function vm(n){if((Tt&6)!==0)throw Error(t(327));js();var i=Ti(n,0);if((i&1)===0)return jn(n,Ee()),null;var a=Ml(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Zu(n,c))}if(a===1)throw a=Jo,Zr(n,0),br(n,i),jn(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Jr(n,Bn,Yi),jn(n,Ee()),null}function Qu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Bs=Ee()+500,qa&&vr())}}function Kr(n){Er!==null&&Er.tag===0&&(Tt&6)===0&&js();var i=Tt;Tt|=1;var a=ri.transition,c=It;try{if(ri.transition=null,It=1,n)return n()}finally{It=c,ri.transition=a,Tt=i,(Tt&6)===0&&vr()}}function ed(){qn=zs.current,Vt(zs)}function Zr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ov(a)),en!==null)for(a=en.return;a!==null;){var c=a;switch(cu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ya();break;case 3:ks(),Vt(On),Vt(Sn),Mu();break;case 5:yu(c);break;case 4:ks();break;case 13:Vt(Xt);break;case 19:Vt(Xt);break;case 10:mu(c.type._context);break;case 22:case 23:ed()}a=a.return}if(fn=n,en=n=Tr(n.current,null),xn=qn=i,an=0,Jo=null,Yu=gl=qr=0,Bn=Qo=null,Xr!==null){for(i=0;i<Xr.length;i++)if(a=Xr[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,_=a.pending;if(_!==null){var T=_.next;_.next=p,c.next=T}a.pending=c}Xr=null}return n}function _m(n,i){do{var a=en;try{if(pu(),sl.current=cl,ol){for(var c=Yt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}ol=!1}if($r=0,hn=on=Yt=null,Xo=!1,Yo=0,Xu.current=null,a===null||a.return===null){an=1,Jo=i,en=null;break}e:{var _=n,T=a.return,O=a,H=i;if(i=xn,O.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ie=H,ye=O,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Oe=Gp(T);if(Oe!==null){Oe.flags&=-257,Wp(Oe,T,O,_,i),Oe.mode&1&&Vp(_,ie,i),i=Oe,H=ie;var He=i.updateQueue;if(He===null){var Ge=new Set;Ge.add(H),i.updateQueue=Ge}else He.add(H);break e}else{if((i&1)===0){Vp(_,ie,i),td();break e}H=Error(t(426))}}else if(Wt&&O.mode&1){var Qt=Gp(T);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),Wp(Qt,T,O,_,i),hu(Os(H,O));break e}}_=H=Os(H,O),an!==4&&(an=2),Qo===null?Qo=[_]:Qo.push(_),_=T;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var Z=jp(_,H,i);pp(_,Z);break e;case 1:O=H;var W=_.type,ee=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Mr===null||!Mr.has(ee)))){_.flags|=65536,i&=-i,_.lanes|=i;var we=Hp(_,O,i);pp(_,we);break e}}_=_.return}while(_!==null)}Mm(a)}catch(qe){i=qe,en===a&&a!==null&&(en=a=a.return);continue}break}while(!0)}function ym(){var n=ml.current;return ml.current=cl,n===null?cl:n}function td(){(an===0||an===3||an===2)&&(an=4),fn===null||(qr&268435455)===0&&(gl&268435455)===0||br(fn,xn)}function Ml(n,i){var a=Tt;Tt|=2;var c=ym();(fn!==n||xn!==i)&&(Yi=null,Zr(n,i));do try{Pv();break}catch(p){_m(n,p)}while(!0);if(pu(),Tt=a,ml.current=c,en!==null)throw Error(t(261));return fn=null,xn=0,an}function Pv(){for(;en!==null;)Sm(en)}function Lv(){for(;en!==null&&!q();)Sm(en)}function Sm(n){var i=bm(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?Mm(n):en=i,Xu.current=null}function Mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=wv(a,i,qn),a!==null){en=a;return}}else{if(a=bv(a,i),a!==null){a.flags&=32767,en=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Jr(n,i,a){var c=It,p=ri.transition;try{ri.transition=null,It=1,Dv(n,i,a,c)}finally{ri.transition=p,It=c}return null}function Dv(n,i,a,c){do js();while(Er!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Na(n,_),n===fn&&(en=fn=null,xn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||vl||(vl=!0,Tm(lt,function(){return js(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ri.transition,ri.transition=null;var T=It;It=1;var O=Tt;Tt|=4,Xu.current=null,Av(n,a),hm(a,n),Qx(tu),Da=!!eu,tu=eu=null,n.current=a,Cv(a),Te(),Tt=O,It=T,ri.transition=_}else n.current=a;if(vl&&(vl=!1,Er=n,_l=p),_=n.pendingLanes,_===0&&(Mr=null),_n(a.stateNode),jn(n,Ee()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(xl)throw xl=!1,n=qu,qu=null,n;return(_l&1)!==0&&n.tag!==0&&js(),_=n.pendingLanes,(_&1)!==0?n===Ku?ea++:(ea=0,Ku=n):ea=0,vr(),null}function js(){if(Er!==null){var n=uf(_l),i=ri.transition,a=It;try{if(ri.transition=null,It=16>n?16:n,Er===null)var c=!1;else{if(n=Er,Er=null,_l=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,ze=n.current;ze!==null;){var _=ze,T=_.child;if((ze.flags&16)!==0){var O=_.deletions;if(O!==null){for(var H=0;H<O.length;H++){var ie=O[H];for(ze=ie;ze!==null;){var ye=ze;switch(ye.tag){case 0:case 11:case 15:Zo(8,ye,_)}var Se=ye.child;if(Se!==null)Se.return=ye,ze=Se;else for(;ze!==null;){ye=ze;var ve=ye.sibling,Oe=ye.return;if(am(ye),ye===ie){ze=null;break}if(ve!==null){ve.return=Oe,ze=ve;break}ze=Oe}}}var He=_.alternate;if(He!==null){var Ge=He.child;if(Ge!==null){He.child=null;do{var Qt=Ge.sibling;Ge.sibling=null,Ge=Qt}while(Ge!==null)}}ze=_}}if((_.subtreeFlags&2064)!==0&&T!==null)T.return=_,ze=T;else e:for(;ze!==null;){if(_=ze,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Zo(9,_,_.return)}var Z=_.sibling;if(Z!==null){Z.return=_.return,ze=Z;break e}ze=_.return}}var W=n.current;for(ze=W;ze!==null;){T=ze;var ee=T.child;if((T.subtreeFlags&2064)!==0&&ee!==null)ee.return=T,ze=ee;else e:for(T=W;ze!==null;){if(O=ze,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:pl(9,O)}}catch(qe){Zt(O,O.return,qe)}if(O===T){ze=null;break e}var we=O.sibling;if(we!==null){we.return=O.return,ze=we;break e}ze=O.return}}if(Tt=p,vr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{It=a,ri.transition=i}}return!1}function Em(n,i,a){i=Os(a,i),i=jp(n,i,1),n=yr(n,i,1),i=Pn(),n!==null&&(kn(n,1,i),jn(n,i))}function Zt(n,i,a){if(n.tag===3)Em(n,n,a);else for(;i!==null;){if(i.tag===3){Em(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Mr===null||!Mr.has(c))){n=Os(a,n),n=Hp(i,n,1),i=yr(i,n,1),n=Pn(),i!==null&&(kn(i,1,n),jn(i,n));break}}i=i.return}}function Iv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,fn===n&&(xn&a)===a&&(an===4||an===3&&(xn&130023424)===xn&&500>Ee()-$u?Zr(n,0):Yu|=a),jn(n,i)}function wm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=Pn();n=Gi(n,i),n!==null&&(kn(n,i,a),jn(n,a))}function Uv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),wm(n,a)}function kv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),wm(n,a)}var bm;bm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,Ev(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Wt&&(i.flags&1048576)!==0&&rp(i,Za,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;hl(n,i),n=i.pendingProps;var p=Rs(i,Sn.current);Us(i,a),p=bu(null,i,c,n,p,a);var _=Tu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(_=!0,$a(i)):_=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,vu(i),p.updater=ul,i.stateNode=p,p._reactInternals=i,Lu(i,c,n,a),i=ku(null,i,c,!0,_,a)):(i.tag=0,Wt&&_&&lu(i),Nn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(hl(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=Fv(c),n=mi(c,n),p){case 0:i=Uu(null,i,c,n,a);break e;case 1:i=Zp(null,i,c,n,a);break e;case 11:i=Xp(null,i,c,n,a);break e;case 14:i=Yp(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Uu(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Zp(n,i,c,p,a);case 3:e:{if(Jp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,p=_.element,fp(n,i),il(i,c,null,a);var T=i.memoizedState;if(c=T.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){p=Os(Error(t(423)),i),i=Qp(n,i,c,a,p);break e}else if(c!==p){p=Os(Error(t(424)),i),i=Qp(n,i,c,a,p);break e}else for($n=mr(i.stateNode.containerInfo.firstChild),Yn=i,Wt=!0,pi=null,a=dp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),c===p){i=Xi(n,i,a);break e}Nn(n,i,c,a)}i=i.child}return i;case 5:return gp(i),n===null&&du(i),c=i.type,p=i.pendingProps,_=n!==null?n.memoizedProps:null,T=p.children,nu(c,p)?T=null:_!==null&&nu(c,_)&&(i.flags|=32),Kp(n,i),Nn(n,i,T,a),i.child;case 6:return n===null&&du(i),null;case 13:return em(n,i,a);case 4:return _u(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):Nn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Xp(n,i,c,p,a);case 7:return Nn(n,i,i.pendingProps,a),i.child;case 8:return Nn(n,i,i.pendingProps.children,a),i.child;case 12:return Nn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,_=i.memoizedProps,T=p.value,zt(el,c._currentValue),c._currentValue=T,_!==null)if(fi(_.value,T)){if(_.children===p.children&&!On.current){i=Xi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var O=_.dependencies;if(O!==null){T=_.child;for(var H=O.firstContext;H!==null;){if(H.context===c){if(_.tag===1){H=Wi(-1,a&-a),H.tag=2;var ie=_.updateQueue;if(ie!==null){ie=ie.shared;var ye=ie.pending;ye===null?H.next=H:(H.next=ye.next,ye.next=H),ie.pending=H}}_.lanes|=a,H=_.alternate,H!==null&&(H.lanes|=a),gu(_.return,a,i),O.lanes|=a;break}H=H.next}}else if(_.tag===10)T=_.type===i.type?null:_.child;else if(_.tag===18){if(T=_.return,T===null)throw Error(t(341));T.lanes|=a,O=T.alternate,O!==null&&(O.lanes|=a),gu(T,a,i),T=_.sibling}else T=_.child;if(T!==null)T.return=_;else for(T=_;T!==null;){if(T===i){T=null;break}if(_=T.sibling,_!==null){_.return=T.return,T=_;break}T=T.return}_=T}Nn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Us(i,a),p=ni(p),c=c(p),i.flags|=1,Nn(n,i,c,a),i.child;case 14:return c=i.type,p=mi(c,i.pendingProps),p=mi(c.type,p),Yp(n,i,c,p,a);case 15:return $p(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),hl(n,i),i.tag=1,Fn(c)?(n=!0,$a(i)):n=!1,Us(i,a),zp(i,c,p),Lu(i,c,p,a),ku(null,i,c,!0,n,a);case 19:return nm(n,i,a);case 22:return qp(n,i,a)}throw Error(t(156,i.tag))};function Tm(n,i){return re(n,i)}function Ov(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new Ov(n,i,a,c)}function nd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Fv(n){if(typeof n=="function")return nd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Q)return 11;if(n===j)return 14}return 2}function Tr(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function El(n,i,a,c,p,_){var T=2;if(c=n,typeof n=="function")nd(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case I:return Qr(a.children,p,_,i);case z:T=8,p|=8;break;case C:return n=si(12,a,i,p|2),n.elementType=C,n.lanes=_,n;case K:return n=si(13,a,i,p),n.elementType=K,n.lanes=_,n;case ae:return n=si(19,a,i,p),n.elementType=ae,n.lanes=_,n;case ue:return wl(a,p,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:T=10;break e;case B:T=9;break e;case Q:T=11;break e;case j:T=14;break e;case ne:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(T,a,i,p),i.elementType=n,i.type=c,i.lanes=_,i}function Qr(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function wl(n,i,a,c){return n=si(22,n,c,i),n.elementType=ue,n.lanes=a,n.stateNode={isHidden:!1},n}function id(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function rd(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function zv(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qn(0),this.expirationTimes=Qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function sd(n,i,a,c,p,_,T,O,H){return n=new zv(n,i,a,O,H),i===1?(i=1,_===!0&&(i|=8)):i=0,_=si(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},vu(_),n}function Bv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Am(n){if(!n)return xr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return tp(n,a,i)}return i}function Cm(n,i,a,c,p,_,T,O,H){return n=sd(a,c,!0,n,p,_,T,O,H),n.context=Am(null),a=n.current,c=Pn(),p=wr(a),_=Wi(c,p),_.callback=i??null,yr(a,_,p),n.current.lanes=p,kn(n,p,c),jn(n,c),n}function bl(n,i,a,c){var p=i.current,_=Pn(),T=wr(p);return a=Am(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(_,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=yr(p,i,T),n!==null&&(vi(n,p,T,_),nl(n,p,T)),T}function Tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Rm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function od(n,i){Rm(n,i),(n=n.alternate)&&Rm(n,i)}function jv(){return null}var Nm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ad(n){this._internalRoot=n}Al.prototype.render=ad.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));bl(n,i,null,null)},Al.prototype.unmount=ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Kr(function(){bl(null,n,null,null)}),i[Bi]=null}};function Al(n){this._internalRoot=n}Al.prototype.unstable_scheduleHydration=function(n){if(n){var i=ff();n={blockedOn:null,target:n,priority:i};for(var a=0;a<hr.length&&i!==0&&i<hr[a].priority;a++);hr.splice(a,0,n),a===0&&gf(n)}};function ld(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Pm(){}function Hv(n,i,a,c,p){if(p){if(typeof c=="function"){var _=c;c=function(){var ie=Tl(T);_.call(ie)}}var T=Cm(i,c,n,0,null,!1,!1,"",Pm);return n._reactRootContainer=T,n[Bi]=T.current,Fo(n.nodeType===8?n.parentNode:n),Kr(),T}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var O=c;c=function(){var ie=Tl(H);O.call(ie)}}var H=sd(n,0,!1,null,null,!1,!1,"",Pm);return n._reactRootContainer=H,n[Bi]=H.current,Fo(n.nodeType===8?n.parentNode:n),Kr(function(){bl(i,H,a,c)}),H}function Rl(n,i,a,c,p){var _=a._reactRootContainer;if(_){var T=_;if(typeof p=="function"){var O=p;p=function(){var H=Tl(T);O.call(H)}}bl(i,T,n,p)}else T=Hv(a,i,n,p,c);return Tl(T)}df=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=sn(i.pendingLanes);a!==0&&(Lc(i,a|1),jn(i,Ee()),(Tt&6)===0&&(Bs=Ee()+500,vr()))}break;case 13:Kr(function(){var c=Gi(n,1);if(c!==null){var p=Pn();vi(c,n,1,p)}}),od(n,1)}},Dc=function(n){if(n.tag===13){var i=Gi(n,134217728);if(i!==null){var a=Pn();vi(i,n,134217728,a)}od(n,134217728)}},hf=function(n){if(n.tag===13){var i=wr(n),a=Gi(n,i);if(a!==null){var c=Pn();vi(a,n,i,c)}od(n,i)}},ff=function(){return It},pf=function(n,i){var a=It;try{return It=n,i()}finally{It=a}},Le=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=Xa(c);if(!p)throw Error(t(90));xt(c),ht(c,p)}}}break;case"textarea":xe(n,a);break;case"select":i=a.value,i!=null&&k(n,!!a.multiple,i,!1)}},jt=Qu,rn=Kr;var Vv={usingClientEntryPoint:!1,Events:[jo,As,Xa,Ue,ut,Qu]},ta={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gv={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=L(n),n===null?null:n.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||jv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nl.isDisabled&&Nl.supportsFiber)try{Nt=Nl.inject(Gv),Mt=Nl}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vv,Hn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ld(i))throw Error(t(200));return Bv(n,i,null,a)},Hn.createRoot=function(n,i){if(!ld(n))throw Error(t(299));var a=!1,c="",p=Nm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=sd(n,1,!1,null,null,a,!1,c,p),n[Bi]=i.current,Fo(n.nodeType===8?n.parentNode:n),new ad(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=L(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return Kr(n)},Hn.hydrate=function(n,i,a){if(!Cl(i))throw Error(t(200));return Rl(null,n,i,!0,a)},Hn.hydrateRoot=function(n,i,a){if(!ld(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,_="",T=Nm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Cm(i,null,n,1,a??null,p,!1,_,T),n[Bi]=i.current,Fo(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Al(i)},Hn.render=function(n,i,a){if(!Cl(i))throw Error(t(200));return Rl(null,n,i,!1,a)},Hn.unmountComponentAtNode=function(n){if(!Cl(n))throw Error(t(40));return n._reactRootContainer?(Kr(function(){Rl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Hn.unstable_batchedUpdates=Qu,Hn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Cl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Rl(n,i,a,!1,c)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var Bm;function e_(){if(Bm)return dd.exports;Bm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),dd.exports=Qv(),dd.exports}var jm;function t_(){if(jm)return Pl;jm=1;var s=e_();return Pl.createRoot=s.createRoot,Pl.hydrateRoot=s.hydrateRoot,Pl}var n_=t_();const i_=ug(n_);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),dg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=De.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:d,...u},h)=>De.createElement("svg",{ref:h,...s_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:dg("lucide",o),...u},[...d.map(([g,x])=>De.createElement(g,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=(s,e)=>{const t=De.forwardRef(({className:r,...o},l)=>De.createElement(o_,{ref:l,iconNode:e,className:dg(`lucide-${r_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=at("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=at("BatteryCharging",[["path",{d:"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2",key:"1sdynx"}],["path",{d:"M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1",key:"1gkd3k"}],["path",{d:"m11 7-3 5h4l-3 5",key:"b4a64w"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=at("Battery",[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=at("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=at("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=at("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=at("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=at("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=at("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=at("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=at("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=at("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=at("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=at("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=at("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=at("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=at("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=at("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=at("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=at("GitMerge",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9",key:"7kw0sc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=at("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=at("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=at("MessageSquareCode",[["path",{d:"M10 7.5 8 10l2 2.5",key:"xb17xw"}],["path",{d:"m14 7.5 2 2.5-2 2.5",key:"5rap1v"}],["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=at("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=at("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=at("PackagePlus",[["path",{d:"M16 16h6",key:"100bgy"}],["path",{d:"M19 13v6",key:"85cyf1"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=at("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=at("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ec=at("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=at("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=at("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=at("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=at("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=at("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=at("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=at("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=at("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=at("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=at("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=at("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=at("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=at("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mo=at("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=at("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=at("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=at("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=at("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Mg="/api/v1";async function tt(s,e){var r;const t=await fetch(`${Mg}${s}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)??{}},...e});if(!t.ok){let o=`HTTP ${t.status}`;try{const l=await t.json();o=((r=l==null?void 0:l.error)==null?void 0:r.detail)??o}catch{}throw new Error(o)}return t.json()}const nt={getState:()=>tt("/v2/state"),simControl:s=>tt("/sim/control",{method:"POST",body:JSON.stringify(s)}),resetSim:s=>tt("/v2/sim/reset",{method:"POST",body:JSON.stringify({robot_count:s})}),setAutoAssign:s=>tt("/v2/auto-assign",{method:"POST",body:JSON.stringify({enabled:s})}),addRobot:s=>tt("/v2/robots/add",{method:"POST",body:JSON.stringify(s??{})}),removeRobot:s=>tt("/v2/robots/remove",{method:"POST",body:JSON.stringify({robot_id:s})}),setRobotEstop:(s,e)=>tt(`/v2/robots/${encodeURIComponent(s)}/estop`,{method:"POST",body:JSON.stringify({active:e})}),triggerEstop:s=>tt("/v2/estop",{method:"POST",body:JSON.stringify({reason:s})}),releaseEstop:()=>tt("/v2/estop/release",{method:"POST",body:JSON.stringify({})}),createTask:s=>tt("/v2/tasks",{method:"POST",body:JSON.stringify(s)}),generateTasks:(s=6)=>tt("/v2/tasks/generate",{method:"POST",body:JSON.stringify({count:s})}),clearTasks:()=>tt("/v2/tasks/clear",{method:"POST",body:JSON.stringify({})}),setAlgorithm:s=>tt("/v2/routing/algorithm",{method:"POST",body:JSON.stringify({algorithm:s})}),compareRoutes:(s,e)=>tt("/v2/routing/compare",{method:"POST",body:JSON.stringify({start:s,goal:e})}),addObstacle:s=>tt("/v2/obstacles",{method:"POST",body:JSON.stringify(s)}),deleteObstacle:s=>tt(`/v2/obstacles/${encodeURIComponent(s)}`,{method:"DELETE"}),getInventory:s=>{const e=new URLSearchParams;s!=null&&s.search&&e.set("search",s.search),s!=null&&s.low_stock&&e.set("low_stock","true");const t=e.toString();return tt(`/v2/inventory${t?`?${t}`:""}`)},addInventoryItem:s=>tt("/v2/inventory/items",{method:"POST",body:JSON.stringify(s)}),replenishItem:(s,e=20)=>tt("/v2/inventory/replenish",{method:"POST",body:JSON.stringify({sku:s,quantity:e})}),sendAssistant:s=>tt("/v2/assistant",{method:"POST",body:JSON.stringify({prompt:s})}),runScenario:s=>tt("/v2/scenarios/run",{method:"POST",body:JSON.stringify({scenario_id:s})}),getReplayFrames:(s=180)=>tt(`/v2/replay/frames?limit=${s}`),getSnapshots:()=>tt("/v2/snapshots"),saveSnapshot:s=>tt("/v2/snapshots",{method:"POST",body:JSON.stringify({name:s})}),restoreSnapshot:s=>tt(`/v2/snapshots/${encodeURIComponent(s)}/restore`,{method:"POST",body:JSON.stringify({})}),deleteSnapshot:s=>tt(`/v2/snapshots/${encodeURIComponent(s)}`,{method:"DELETE"}),getCoordination:()=>tt("/v2/coordination"),reassignStalled:()=>tt("/v2/coordination/reassign",{method:"POST",body:JSON.stringify({})}),getMaintenance:()=>tt("/v2/maintenance"),simulateFault:(s,e)=>tt("/v2/maintenance/fault",{method:"POST",body:JSON.stringify({robot_id:s,fault_kind:e})}),scheduleMaintenance:(s,e,t)=>tt("/v2/maintenance/schedule",{method:"POST",body:JSON.stringify({robot_id:s,task_type:e,note:t})}),startMaintenance:s=>tt(`/v2/maintenance/${encodeURIComponent(s)}/start`,{method:"POST",body:JSON.stringify({})}),completeMaintenance:s=>tt(`/v2/maintenance/${encodeURIComponent(s)}/complete`,{method:"POST",body:JSON.stringify({})}),getOptimization:()=>tt("/v2/optimization"),applyPriorityOpt:()=>tt("/v2/optimization/apply-priority",{method:"POST",body:JSON.stringify({})}),getOmsOrders:()=>tt("/v2/oms/orders"),createOmsOrder:s=>tt("/v2/oms/orders",{method:"POST",body:JSON.stringify(s)}),cancelOmsOrder:s=>tt(`/v2/oms/orders/${encodeURIComponent(s)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryOmsOrder:s=>tt(`/v2/oms/orders/${encodeURIComponent(s)}/retry`,{method:"POST",body:JSON.stringify({})}),getCustomScenarios:()=>tt("/v2/builder/scenarios"),saveCustomScenario:s=>tt("/v2/builder/scenarios",{method:"POST",body:JSON.stringify(s)}),runCustomScenario:s=>tt("/v2/builder/run",{method:"POST",body:JSON.stringify(s)}),deleteCustomScenario:s=>tt(`/v2/builder/scenarios/${encodeURIComponent(s)}`,{method:"DELETE"}),analyticsCsvUrl:`${Mg}/v2/analytics/export`,getFulfillmentMetrics:()=>tt("/v2/fulfillment/metrics"),getFulfillmentOrders:s=>{const e=new URLSearchParams;s!=null&&s.status&&e.set("status",s.status),s!=null&&s.priority&&e.set("priority",s.priority),s!=null&&s.sku&&e.set("sku",s.sku),s!=null&&s.zone&&e.set("zone",s.zone);const t=e.toString();return tt(`/v2/fulfillment/orders${t?`?${t}`:""}`)},createFulfillmentOrder:s=>tt("/v2/fulfillment/orders",{method:"POST",body:JSON.stringify(s)}),cancelFulfillmentOrder:s=>tt(`/v2/fulfillment/orders/${encodeURIComponent(s)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryFulfillmentOrder:s=>tt(`/v2/fulfillment/orders/${encodeURIComponent(s)}/retry`,{method:"POST",body:JSON.stringify({})}),getFulfillmentReservations:(s="ACTIVE")=>tt(`/v2/fulfillment/reservations${s?`?status=${encodeURIComponent(s)}`:""}`),getInventoryConsistency:()=>tt("/v2/fulfillment/consistency"),getFulfillmentPacking:()=>tt("/v2/fulfillment/packing"),setPackingStationAvailability:(s,e)=>tt(`/v2/fulfillment/packing/${encodeURIComponent(s)}/availability`,{method:"POST",body:JSON.stringify({available:e})})},Vm=s=>{let e;const t=new Set,r=(g,x)=>{const v=typeof g=="function"?g(e):g;if(!Object.is(v,e)){const y=e;e=x??(typeof v!="object"||v===null)?v:Object.assign({},e,v),t.forEach(M=>M(e,y))}},o=()=>e,u={setState:r,getState:o,getInitialState:()=>h,subscribe:g=>(t.add(g),()=>t.delete(g))},h=e=s(r,o,u);return u},D_=(s=>s?Vm(s):Vm),I_=s=>s;function U_(s,e=I_){const t=ma.useSyncExternalStore(s.subscribe,ma.useCallback(()=>e(s.getState()),[s,e]),()=>e(s.getInitialState()));return ma.useDebugValue(t),t}const Gm=s=>{const e=D_(s),t=r=>U_(e,r);return Object.assign(t,e),t},k_=(s=>s?Gm(s):Gm),Ce=k_(s=>({state:null,connected:!1,error:null,activeTab:"overview",drawerOpen:!0,selectedRobotId:null,cameraMode:"perspective",showRoutes:!0,showLabels:!0,showCollisions:!0,showHeatmap:!0,resetCameraSignal:0,compareResult:null,inventoryItems:[],inventoryAlerts:[],inventoryMovements:[],replayMode:!1,replayFrame:null,assistantMessages:[{id:"welcome",role:"assistant",mode:"local_rule_parser",intent:"ready",text:"Warehouse assistant ready (local rule-based command parser; no language model). Try asking: 'Which robot is currently idle?', 'Show all robots with low battery', 'Create a delivery task for Package 102', or 'Optimize the warehouse routes'.",ts:Date.now()}],toast:null,setState:e=>s({state:e,connected:!0,error:null}),setConnected:(e,t=null)=>s({connected:e,error:t}),setActiveTab:e=>s({activeTab:e,drawerOpen:!0}),setDrawerOpen:e=>s({drawerOpen:e}),selectRobot:(e,t=!1)=>s(r=>({selectedRobotId:e,cameraMode:t&&e?"follow":r.cameraMode})),setCameraMode:e=>s({cameraMode:e}),toggleRoutes:()=>s(e=>({showRoutes:!e.showRoutes})),toggleLabels:()=>s(e=>({showLabels:!e.showLabels})),toggleCollisions:()=>s(e=>({showCollisions:!e.showCollisions})),toggleHeatmap:()=>s(e=>({showHeatmap:!e.showHeatmap})),triggerResetCamera:()=>s(e=>({resetCameraSignal:e.resetCameraSignal+1,cameraMode:"perspective"})),setCompareResult:e=>s({compareResult:e}),setInventory:(e,t,r)=>s({inventoryItems:e,inventoryAlerts:t,inventoryMovements:r}),pushAssistantMessage:e=>s(t=>({assistantMessages:[...t.assistantMessages.slice(-40),e]})),setReplay:(e,t)=>s({replayMode:e,replayFrame:t}),showToast:e=>{s({toast:e}),window.setTimeout(()=>{s(t=>t.toast===e?{toast:null}:t)},3200)}})),Li=s=>s==null?"—":`${s}%`,Wm=s=>s?"SIMULATION":"LIVE";function O_(){const s=Ce(u=>u.state),[e,t]=De.useState("all");if(!s)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading analytics…"});const r=s.analytics,o=Math.max(10,...r.congestion_by_aisle.map(u=>u.score)),l=Math.max(1,...r.throughput_timeline.map(u=>u.completed)),d=(r.historical_trends??[]).filter(u=>e==="60s"?u.sim_time>=r.sim_time-60:e==="300s"?u.sim_time>=r.sim_time-300:!0);return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsx("div",{className:"flex gap-1",children:["all","60s","300s"].map(u=>f.jsx("button",{type:"button",onClick:()=>t(u),className:`rounded px-2 py-0.5 font-mono text-[10px] ${e===u?"bg-cyan-500/25 text-cyan-200":"bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:u==="all"?"All":u},u))}),f.jsxs("a",{href:nt.analyticsCsvUrl,download:"warehouse_analytics.csv",className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx(fg,{className:"h-3 w-3"})," Export CSV"]})]}),f.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{k:"Throughput / hr",v:`${r.throughput_per_hour}`,c:"text-cyan-300"},{k:"Avg Delivery",v:`${r.avg_delivery_time_s}s`,c:"text-emerald-300"},{k:"Utilization",v:`${r.fleet_utilization_pct}%`,c:"text-blue-300"},{k:"Robot Uptime",v:Li(r.avg_uptime_pct),c:"text-emerald-300"},{k:"Delivery Success",v:Li(r.delivery_success_rate_pct),c:"text-cyan-200"},{k:"Fulfillment Eff.",v:Li(r.order_fulfillment_efficiency_pct),c:"text-purple-300"},{k:"Traction Energy",v:`${r.traction_energy_wh} Wh`,c:"text-amber-300"},{k:"Standby Energy",v:`${r.idle_energy_wh} Wh`,c:"text-amber-200"},{k:"Route Efficiency",v:Li(r.route_efficiency_pct),c:"text-emerald-300"}].map(u=>f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] uppercase tracking-wider text-slate-400",children:u.k}),f.jsx("div",{className:`mt-0.5 font-mono text-sm font-bold ${u.c}`,children:u.v})]},u.k))}),s.fulfillment_metrics&&f.jsxs("div",{className:"rounded-lg border border-cyan-500/25 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300",children:"Order Fulfillment KPIs"}),f.jsxs("div",{className:"grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[f.jsxs("span",{children:["Total Orders: ",s.fulfillment_metrics.total_orders]}),f.jsxs("span",{children:["Pending: ",s.fulfillment_metrics.pending_orders]}),f.jsxs("span",{children:["Active: ",s.fulfillment_metrics.orders_in_fulfillment]}),f.jsxs("span",{children:["Completed: ",s.fulfillment_metrics.completed_orders]}),f.jsxs("span",{children:["Failed: ",s.fulfillment_metrics.failed_orders]}),f.jsxs("span",{children:["Orders/hr: ",s.fulfillment_metrics.orders_per_hour]}),f.jsxs("span",{children:["Avg Fulfill: ",s.fulfillment_metrics.avg_fulfillment_time_s,"s"]}),f.jsxs("span",{children:["Inv. Util: ",s.fulfillment_metrics.inventory_utilization_pct,"%"]}),f.jsxs("span",{children:["Pack Util: ",s.fulfillment_metrics.packing_station_utilization_pct,"%"]}),f.jsxs("span",{children:["Reassigns: ",s.fulfillment_metrics.task_reassignment_count]})]})]}),s.packing_stations&&s.packing_stations.stations.length>0&&f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-emerald-300",children:[f.jsxs("span",{children:["Packing Stations (",s.packing_stations.online_count,"/",s.packing_stations.station_count,")"]}),f.jsxs("span",{className:"font-mono text-slate-400",children:["q=",s.packing_stations.total_queue_depth]})]}),f.jsx("div",{className:"space-y-1",children:s.packing_stations.stations.map(u=>f.jsxs("div",{className:"flex items-center justify-between rounded border border-slate-800 px-2 py-1 font-mono text-[9px]",children:[f.jsxs("span",{className:u.available?"text-emerald-300":"text-rose-400",children:[u.node_id," · ",u.available?"ON":"OFF"," · a=",u.active_count,"/",u.capacity," q=",u.queue_depth," (",u.utilization_pct,"%)"]}),f.jsx("button",{type:"button",onClick:()=>nt.setPackingStationAvailability(u.station_id,!u.available),className:"rounded border border-slate-700 px-1.5 py-0.5 text-[9px] text-slate-300 hover:border-cyan-400",children:u.available?"Offline":"Online"})]},u.station_id))})]}),d.length>=2&&f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:["Historical Efficiency Trend (",d.length," samples)"]}),f.jsx("div",{className:"flex h-16 items-end gap-0.5",children:d.map((u,h)=>f.jsx("div",{className:"flex-1 rounded-t bg-cyan-400/70",style:{height:`${u.efficiency_pct==null?4:Math.max(4,u.efficiency_pct/100*56)}px`},title:`t=${u.sim_time}s · eff=${Li(u.efficiency_pct)} · util=${u.utilization_pct}%`},h))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Completions per Sim Minute"}),f.jsx("div",{className:"flex h-20 items-end gap-1",children:r.throughput_timeline.map(u=>f.jsxs("div",{className:"flex flex-1 flex-col items-center gap-0.5",children:[f.jsx("div",{className:"w-full rounded-t bg-gradient-to-t from-blue-600 to-cyan-400",style:{height:`${Math.max(3,u.completed/l*60)}px`}}),f.jsx("span",{className:"font-mono text-[8px] text-slate-500",children:u.label})]},u.label))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Aisle Congestion Analysis"}),f.jsx("div",{className:"space-y-1",children:r.congestion_by_aisle.slice(0,5).map(u=>f.jsxs("div",{children:[f.jsxs("div",{className:"flex justify-between text-[10px]",children:[f.jsx("span",{className:"text-slate-300",children:u.aisle}),f.jsx("span",{className:"font-mono text-slate-400",children:u.score.toFixed(1)})]}),f.jsx("div",{className:"mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:u.score>65?"h-full bg-rose-500":u.score>35?"h-full bg-amber-400":"h-full bg-cyan-400",style:{width:`${u.score/o*100}%`}})})]},u.aisle))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Robot Performance Comparison"}),f.jsx("div",{className:"scrollbar-thin max-h-44 overflow-auto",children:f.jsxs("table",{className:"w-full text-left font-mono text-[9px]",children:[f.jsx("thead",{className:"text-slate-500",children:f.jsxs("tr",{children:[f.jsx("th",{className:"py-1",children:"AMR"}),f.jsx("th",{children:"Done"}),f.jsx("th",{children:"Dist"}),f.jsx("th",{children:"Wh"}),f.jsx("th",{children:"Hlth"}),f.jsx("th",{children:"Up%"})]})}),f.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:(r.robot_comparison??[]).map(u=>f.jsxs("tr",{children:[f.jsx("td",{className:"py-1 font-semibold text-cyan-300",children:u.robot_id}),f.jsx("td",{children:u.completed_tasks}),f.jsxs("td",{children:[u.distance_m,"m"]}),f.jsx("td",{children:u.energy_wh}),f.jsx("td",{children:u.health_score}),f.jsxs("td",{className:"text-emerald-300",children:[u.uptime_pct,"%"]})]},u.robot_id))})]})})]})]})}const F_=["Which robot is currently idle?","Show all robots with low battery","Assign the nearest robot to Shelf A","Create a delivery task for Package 102","Optimize the warehouse routes","Which aisle has the highest congestion?","Show completed tasks","Show low stock alerts"];function z_(){const s=Ce(u=>u.assistantMessages),e=Ce(u=>u.pushAssistantMessage),[t,r]=De.useState(""),[o,l]=De.useState(!1),d=async u=>{const h=u.trim();if(!(!h||o)){e({id:`u-${Date.now()}`,role:"user",text:h,ts:Date.now()}),r(""),l(!0);try{const g=await nt.sendAssistant(h);e({id:`a-${Date.now()}`,role:"assistant",text:g.message,intent:g.intent,mode:g.mode,actions:g.actions,ts:Date.now()})}catch(g){e({id:`e-${Date.now()}`,role:"assistant",text:`Command error: ${g instanceof Error?g.message:String(g)}`,intent:"error",ts:Date.now()})}finally{l(!1)}}};return f.jsxs("div",{className:"flex h-[540px] flex-col gap-2 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between rounded border border-cyan-500/25 bg-cyan-950/20 px-2.5 py-1.5 text-[10px]",children:[f.jsxs("span",{className:"flex items-center gap-1.5 font-semibold text-cyan-300",children:[f.jsx(Yh,{className:"h-3 w-3"})," Local Rule-Based Command Parser"]}),f.jsx("span",{className:"font-mono text-slate-400",children:"real actions"})]}),f.jsx("div",{className:"flex flex-wrap gap-1",children:F_.map(u=>f.jsx("button",{type:"button",onClick:()=>d(u),className:"rounded border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200",children:u},u))}),f.jsx("div",{className:"scrollbar-thin flex-1 space-y-2 overflow-y-auto rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:s.map(u=>{var h;return f.jsxs("div",{className:`rounded-lg p-2 text-[11px] leading-relaxed ${u.role==="user"?"ml-6 border border-blue-500/35 bg-blue-500/15 text-blue-100":"mr-4 border border-slate-700/80 bg-slate-900/80 text-slate-200"}`,children:[f.jsx("div",{children:u.text}),u.role==="assistant"&&u.intent&&f.jsxs("div",{className:"mt-1 flex flex-wrap gap-1 font-mono text-[9px] text-slate-500",children:[f.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 text-cyan-400",children:["intent:",u.intent]}),(h=u.actions)==null?void 0:h.map(g=>f.jsx("span",{className:"rounded bg-emerald-500/15 px-1 py-0.5 text-emerald-300",children:g},g))]})]},u.id)})}),f.jsxs("form",{onSubmit:u=>{u.preventDefault(),d(t)},className:"flex gap-1.5",children:[f.jsx("input",{value:t,onChange:u=>r(u.target.value),placeholder:"Ask or command the warehouse…",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"}),f.jsx("button",{type:"submit",disabled:o,className:"flex items-center gap-1 rounded bg-cyan-500/25 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35 disabled:opacity-50",children:f.jsx(C_,{className:"h-3.5 w-3.5"})})]})]})}function B_(){const s=Ce(C=>C.showToast),e=Ce(C=>{var R;return(R=C.state)==null?void 0:R.facility}),[t,r]=De.useState([]),[o,l]=De.useState("Custom Peak Ops"),[d,u]=De.useState(8),[h,g]=De.useState(85),[x,v]=De.useState("congestion_astar"),[y,M]=De.useState(32),[E,b]=De.useState(22),[S,m]=De.useState(!0),[A,N]=De.useState(!1),[w,D]=De.useState(6),U=De.useCallback(async()=>{try{const C=await nt.getCustomScenarios();r(C.scenarios)}catch{}},[]);De.useEffect(()=>{U()},[U]);const I=()=>{const C=(e==null?void 0:e.nodes.map(j=>j.id))??[],R=(e==null?void 0:e.edges.map(j=>j.id))??[],B=C.filter(j=>j.startsWith("pick_")),Q=C.filter(j=>j.startsWith("drop_")),K=B.length>0?B:C,ae=R.includes("e_bmid_bme")?"e_bmid_bme":R[0];return{name:o.trim()||"Custom Scenario",width_m:y,depth_m:E,algorithm:x,sim_speed:2,robots:Array.from({length:d},(j,ne)=>({robot_id:`amr_${String(ne+1).padStart(2,"0")}`,at_node:"",battery:Math.max(.1,Math.min(1,h/100))})),shelves:S?[{label:"Custom Rack X",x:-10.5,y:0}]:[],obstacles:A&&(ae||!e)?[{label:"Builder Hazard",edge_ids:[ae??"e_bmid_bme"],node_ids:[]}]:[],tasks:Array.from({length:w},(j,ne)=>{const ue=K.length>0?K[ne%K.length]:`pick_${ne%4+1}`,V=Q.length>0?Q[(ne+1)%Q.length]:K.length>0?K[(ne+1)%K.length]:`drop_${(ne+1)%4+1}`;return{pickup_node:ue,dropoff_node:V,priority:ne%3,sku:`SKU-10${ne%8+1}`}})}},z=C=>{const R=new Blob([JSON.stringify(C,null,2)],{type:"application/json"}),B=URL.createObjectURL(R),Q=document.createElement("a");Q.href=B,Q.download=`${C.name.toLowerCase().replace(/\s+/g,"_")}.json`,Q.click(),URL.revokeObjectURL(B)};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Custom Scenario Builder"}),f.jsx("input",{value:o,onChange:C=>l(C.target.value),placeholder:"Scenario name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[f.jsxs("label",{children:[f.jsxs("span",{className:"text-slate-400",children:["Robots (",d,")"]}),f.jsx("input",{type:"range",min:1,max:24,value:d,onChange:C=>u(Number(C.target.value)),className:"w-full accent-cyan-400"})]}),f.jsxs("label",{children:[f.jsxs("span",{className:"text-slate-400",children:["Battery (",h,"%)"]}),f.jsx("input",{type:"range",min:15,max:100,value:h,onChange:C=>g(Number(C.target.value)),className:"w-full accent-emerald-400"})]}),f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Width (m)"}),f.jsx("input",{type:"number",min:16,max:80,value:y,onChange:C=>M(Number(C.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Depth (m)"}),f.jsx("input",{type:"number",min:12,max:60,value:E,onChange:C=>b(Number(C.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("select",{value:x,onChange:C=>v(C.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"astar",children:"astar"}),f.jsx("option",{value:"dijkstra",children:"dijkstra"}),f.jsx("option",{value:"congestion_astar",children:"congestion_astar"})]}),f.jsx("input",{type:"number",min:0,max:25,value:w,onChange:C=>D(Number(C.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",placeholder:"Tasks"})]}),f.jsxs("div",{className:"flex gap-3 text-[10px] text-slate-300",children:[f.jsxs("label",{className:"flex items-center gap-1",children:[f.jsx("input",{type:"checkbox",checked:S,onChange:C=>m(C.target.checked),className:"accent-cyan-400"})," Custom Shelf"]}),f.jsxs("label",{className:"flex items-center gap-1",children:[f.jsx("input",{type:"checkbox",checked:A,onChange:C=>N(C.target.checked),className:"accent-orange-400"})," Dynamic Obstacle"]})]}),f.jsxs("div",{className:"flex gap-1.5 pt-1",children:[f.jsxs("button",{type:"button",onClick:()=>nt.runCustomScenario(I()).then(()=>s(`Running '${o}'`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100",children:[f.jsx(Ec,{className:"h-3.5 w-3.5"})," Run"]}),f.jsxs("button",{type:"button",onClick:()=>nt.saveCustomScenario(I()).then(()=>{s("Scenario saved"),U()}),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-emerald-200",children:[f.jsx(T_,{className:"h-3.5 w-3.5"})," Save"]}),f.jsx("button",{type:"button",onClick:()=>z(I()),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-300 hover:border-cyan-400",title:"Export JSON",children:f.jsx(fg,{className:"h-3.5 w-3.5"})})]})]}),f.jsx("div",{className:"space-y-1.5",children:t.map(C=>f.jsxs("div",{className:"flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d16] p-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:C.name}),f.jsxs("div",{className:"font-mono text-[9px] text-slate-400",children:[C.robots.length," AMRs · ",C.tasks.length," tasks · ",C.width_m,"×",C.depth_m,"m"]})]}),f.jsxs("div",{className:"flex gap-1",children:[f.jsx("button",{type:"button",onClick:()=>nt.runCustomScenario(C).then(()=>s(`Loaded '${C.name}'`)),className:"rounded bg-cyan-500/20 px-2 py-1 text-[10px] text-cyan-200",children:"Load"}),f.jsx("button",{type:"button",onClick:()=>C.id&&nt.deleteCustomScenario(C.id).then(U),className:"p-1 text-slate-500 hover:text-rose-400",children:f.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]},C.id))})]})}function j_(){const s=Ce(o=>o.state),e=Ce(o=>o.showToast),t=s==null?void 0:s.coordination;if(!t)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading coordination telemetry…"});const r=async()=>{const o=await nt.reassignStalled();e(`Reassigned ${o.count} stalled task(s)`)};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Shared Map"}),f.jsxs("div",{className:"mt-0.5 font-mono text-base font-bold text-cyan-300",children:["v",t.shared_map_version]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Intersections"}),f.jsx("div",{className:"mt-0.5 font-mono text-base font-bold text-blue-300",children:t.intersection_count})]})]}),f.jsxs("button",{type:"button",onClick:r,className:"flex w-full items-center justify-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/15 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/25",children:[f.jsx(Wh,{className:"h-3.5 w-3.5"})," Dynamic Task Reassignment"]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:[f.jsx(_g,{className:"h-3.5 w-3.5"})," Predicted Conflicts (3-Step Horizon)"]}),f.jsxs("div",{className:"space-y-1.5",children:[t.predicted_conflicts.slice(0,6).map(o=>f.jsxs("div",{className:"rounded border border-amber-500/30 bg-amber-950/15 px-2 py-1.5 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"font-semibold text-amber-200",children:o.node_id}),f.jsx("span",{className:o.risk==="high"?"text-rose-400":"text-amber-300",children:o.risk.toUpperCase()})]}),f.jsxs("div",{className:"text-slate-400",children:["Winner: ",f.jsx("span",{className:"text-emerald-300",children:o.winner})," · ",o.contenders.map(l=>`${l.robot_id}(P${l.priority})`).join(", ")]})]},o.node_id)),t.predicted_conflicts.length===0&&f.jsx("div",{className:"text-[11px] text-emerald-400/80",children:"No near-horizon path conflicts predicted."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(pg,{className:"h-3.5 w-3.5 text-cyan-400"})," Active Intersection Priority Tokens"]}),f.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[t.active_intersection_tokens.map(o=>f.jsxs("span",{className:"rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300",children:[o.node_id,": ",f.jsx("strong",{className:"text-cyan-300",children:o.holder})]},o.node_id)),t.active_intersection_tokens.length===0&&f.jsx("span",{className:"text-[11px] text-slate-500",children:"All intersections clear."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(b_,{className:"h-3.5 w-3.5 text-emerald-400"})," Robot-to-robot message log (simulated)"]}),f.jsxs("div",{className:"scrollbar-thin max-h-48 space-y-1 overflow-y-auto pr-1 font-mono text-[10px]",children:[t.comms_log.map((o,l)=>f.jsxs("div",{className:"rounded border border-slate-800/80 bg-slate-900/50 px-2 py-1",children:[f.jsxs("div",{className:"flex justify-between text-[9px]",children:[f.jsx("span",{className:"text-cyan-400",children:o.type}),f.jsxs("span",{className:"text-slate-500",children:["t=",o.t,"s"]})]}),f.jsxs("div",{className:"text-slate-300",children:[o.from," → ",o.to,": ",o.summary]})]},l)),t.comms_log.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"No coordination messages yet."})]})]})]})}const er={IDLE:"#64748b",ASSIGNED:"#38bdf8",NAVIGATING:"#00d8ff",PICKING:"#a855f7",TRANSPORTING:"#3b82f6",DELIVERING:"#10b981",COMPLETED:"#22c55e",CHARGING:"#f59e0b",WAITING:"#eab308",EMERGENCY_STOP:"#ef4444",OBSTACLE_AVOIDANCE:"#f97316",ERROR:"#dc2626"};function H_(){const s=Ce(l=>l.state),e=Ce(l=>l.selectedRobotId),t=Ce(l=>l.selectRobot),r=Ce(l=>l.showToast);if(!s)return null;const o=s.robots.find(l=>l.robot_id===e)??null;return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"text-xs text-slate-400",children:["Fleet Size: ",f.jsx("strong",{className:"font-mono text-cyan-300",children:s.robots.length})," / 30"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>nt.addRobot().then(l=>r(`Added ${l.robot_id}`)),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx(wc,{className:"h-3 w-3"})," Add AMR"]}),f.jsxs("button",{type:"button",onClick:()=>nt.removeRobot().then(()=>r("Removed AMR")).catch(l=>r(l.message)),className:"flex items-center gap-1 rounded border border-slate-700 bg-slate-800/60 px-2 py-1 text-[11px] text-slate-300 hover:border-rose-500/40 hover:text-rose-300",children:[f.jsx(Mo,{className:"h-3 w-3"})," Remove"]})]})]}),o&&f.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("div",{className:"font-mono text-sm font-bold text-cyan-200",children:o.robot_id}),f.jsx("span",{className:"rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",style:{backgroundColor:`${er[o.status]}22`,color:er[o.status],border:`1px solid ${er[o.status]}66`},children:o.status})]}),f.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[f.jsxs("span",{className:"text-slate-400",children:["Node: ",f.jsx("span",{className:"text-slate-100",children:o.at_node})]}),f.jsxs("span",{className:"text-slate-400",children:["Dest: ",f.jsx("span",{className:"text-slate-100",children:o.destination||"—"})]}),f.jsxs("span",{className:"text-slate-400",children:["Speed: ",f.jsxs("span",{className:"text-cyan-300",children:[o.speed_mps," m/s"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Load: ",f.jsxs("span",{className:"text-slate-100",children:[o.load_kg,"/",o.load_capacity_kg," kg"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Dist: ",f.jsxs("span",{className:"text-slate-100",children:[o.distance_traveled_m," m"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Energy: ",f.jsxs("span",{className:"text-amber-300",children:[o.energy_consumed_wh," Wh"]})]}),f.jsxs("span",{className:"text-slate-400",children:["SKU: ",f.jsx("span",{className:"text-slate-100",children:o.carried_sku||"—"})]}),f.jsxs("span",{className:"text-slate-400",children:["ETA: ",f.jsx("span",{className:"text-emerald-300",children:o.eta_seconds!==null?`${o.eta_seconds}s`:"—"})]})]}),f.jsxs("div",{className:"mt-2.5 flex gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>t(o.robot_id,!0),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/20 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/30",children:[f.jsx(g_,{className:"h-3 w-3"})," Follow Cam"]}),f.jsxs("button",{type:"button",onClick:()=>nt.setRobotEstop(o.robot_id,!o.estop).then(()=>r(`${o.robot_id} ${o.estop?"resumed":"e-stopped"}`)),className:`flex flex-1 items-center justify-center gap-1 rounded py-1 text-[11px] ${o.estop?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:[f.jsx(Gh,{className:"h-3 w-3"})," ",o.estop?"Clear E-Stop":"E-Stop"]})]}),o.task_history.length>0&&f.jsxs("div",{className:"mt-2.5 border-t border-slate-800 pt-2",children:[f.jsx("div",{className:"mb-1 text-[10px] uppercase tracking-wider text-slate-400",children:"Task History"}),f.jsx("div",{className:"space-y-1",children:o.task_history.slice(0,4).map(l=>f.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-300",children:[f.jsxs("span",{children:[l.order_id," (",l.pickup_node,"→",l.dropoff_node,")"]}),f.jsxs("span",{className:"text-emerald-400",children:[l.duration_s,"s"]})]},l.order_id))})]})]}),f.jsx("div",{className:"scrollbar-thin max-h-[420px] space-y-1.5 overflow-y-auto pr-1",children:s.robots.map(l=>{const d=e===l.robot_id,u=er[l.status]??"#64748b",h=l.battery_pct<25?"bg-rose-500":l.battery_pct<45?"bg-amber-400":"bg-emerald-400";return f.jsxs("div",{onClick:()=>t(l.robot_id),className:`cursor-pointer rounded-lg border p-2 transition ${d?"border-cyan-400/70 bg-cyan-500/10":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:u,boxShadow:`0 0 6px ${u}`}}),f.jsx("span",{className:"font-mono text-xs font-semibold text-slate-100",children:l.robot_id}),f.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["@",l.at_node]})]}),f.jsx("span",{className:"font-mono text-[9px] uppercase tracking-wider",style:{color:u},children:l.status.replace("_"," ")})]}),f.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[f.jsx(c_,{className:"h-3 w-3 text-slate-500"}),f.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:`h-full transition-all ${h}`,style:{width:`${l.battery_pct}%`}})}),f.jsxs("span",{className:"w-10 text-right font-mono text-[10px] text-slate-300",children:[l.battery_pct,"%"]})]}),l.current_order_id&&f.jsxs("div",{className:"mt-1 flex justify-between font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:[l.current_order_id," ",l.carried_sku?`· ${l.carried_sku}`:""]}),f.jsxs("span",{className:"text-cyan-300",children:["→ ",l.destination]})]})]},l.robot_id)})})]})}function V_(){const s=Ce(j=>j.state),e=Ce(j=>j.inventoryItems),t=Ce(j=>j.inventoryAlerts),r=Ce(j=>j.inventoryMovements),o=Ce(j=>j.setInventory),l=Ce(j=>j.showToast),[d,u]=De.useState(""),[h,g]=De.useState(!1),[x,v]=De.useState("catalog"),[y,M]=De.useState(!1),[E,b]=De.useState(""),[S,m]=De.useState(""),[A,N]=De.useState("pick_1"),[w,D]=De.useState(25),[U,I]=De.useState({}),[z,C]=De.useState(""),R=De.useCallback(async()=>{try{const[j,ne]=await Promise.all([nt.getInventory({search:d,low_stock:h}),nt.getFulfillmentReservations("ACTIVE")]);o(j.items,j.alerts,j.movements);const ue={};for(const V of ne.reservations)ue[V.sku]=(ue[V.sku]??0)+Math.max(0,V.quantity-V.committed_qty);I(ue)}catch{}},[d,h,o]),B=async()=>{try{const j=await nt.getInventoryConsistency();C(j.ok?`OK (${j.accuracy_pct}% · ${j.total_reserved} rsv)`:`${j.issues.length} issue(s)`),l(j.ok?"Inventory consistency check passed":`Found ${j.issues.length} consistency issue(s)`)}catch(j){l(`Error: ${j instanceof Error?j.message:String(j)}`)}};De.useEffect(()=>{R();const j=window.setInterval(R,3e3);return()=>window.clearInterval(j)},[R]);const Q=async j=>{await nt.replenishItem(j,20),l(`Replenished ${j} (+20 units)`),R()},K=async j=>{if(j.preventDefault(),!(!E.trim()||!S.trim()))try{await nt.addInventoryItem({sku:E.trim(),name:S.trim(),category:"General",location_node:A,shelf_code:`Rack ${A.toUpperCase()}`,quantity:w,min_threshold:8,max_capacity:100,unit_weight_kg:3}),l(`Registered ${E.trim().toUpperCase()}`),b(""),m(""),M(!1),R()}catch(ne){l(`Error: ${ne instanceof Error?ne.message:String(ne)}`)}},ae=(s==null?void 0:s.facility.nodes.map(j=>j.id))??["pick_1"];return f.jsxs("div",{className:"space-y-3",children:[t.length>0&&f.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-200",children:[f.jsx(yg,{className:"h-4 w-4 shrink-0 text-rose-400"}),f.jsxs("span",{children:[f.jsx("strong",{children:t.length})," low-stock alert(s): ",t.map(j=>j.sku).slice(0,4).join(", ")]})]}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsxs("div",{className:"relative flex-1",children:[f.jsx(A_,{className:"absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),f.jsx("input",{value:d,onChange:j=>u(j.target.value),placeholder:"Search SKU, name, barcode, shelf…",className:"w-full rounded border border-slate-700 bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-100 placeholder:text-slate-500"})]}),f.jsx("button",{type:"button",onClick:()=>M(j=>!j),className:"rounded border border-cyan-500/40 bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25",title:"Register new SKU",children:f.jsx(wc,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:R,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-500/40",title:"Refresh inventory",children:f.jsx(Wh,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:B,className:"rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/20",title:"Run inventory consistency check",children:"Check"})]}),z&&f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] px-2 py-1 font-mono text-[10px] text-emerald-300",children:["Consistency: ",z]}),y&&f.jsxs("form",{onSubmit:K,className:"space-y-1.5 rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-2.5 text-[11px]",children:[f.jsx("div",{className:"font-semibold text-cyan-200",children:"Register New SKU"}),f.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[f.jsx("input",{value:E,onChange:j=>b(j.target.value),placeholder:"SKU-113",required:!0,className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"}),f.jsx("input",{value:w,type:"number",min:1,max:100,onChange:j=>D(Number(j.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"})]}),f.jsx("input",{value:S,onChange:j=>m(j.target.value),placeholder:"Item description",required:!0,className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px]"}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsx("select",{value:A,onChange:j=>N(j.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:ae.map(j=>f.jsx("option",{value:j,children:j},j))}),f.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Save"})]})]}),f.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[f.jsxs("div",{className:"flex gap-1",children:[f.jsxs("button",{type:"button",onClick:()=>v("catalog"),className:`rounded px-2 py-1 ${x==="catalog"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Catalog (",e.length,")"]}),f.jsxs("button",{type:"button",onClick:()=>v("ledger"),className:`rounded px-2 py-1 ${x==="ledger"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Movements (",r.length,")"]})]}),x==="catalog"&&f.jsxs("label",{className:"flex cursor-pointer items-center gap-1.5 text-[10px] text-slate-400",children:[f.jsx("input",{type:"checkbox",checked:h,onChange:j=>g(j.target.checked),className:"accent-rose-500"}),"Low stock only"]})]}),x==="catalog"?f.jsx("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:e.map(j=>f.jsxs("div",{className:`rounded-lg border p-2 text-xs ${j.low_stock?"border-rose-500/45 bg-rose-950/15":"border-slate-800/90 bg-[#080d16]"}`,children:[f.jsxs("div",{className:"flex items-start justify-between gap-2",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"font-mono font-semibold text-cyan-300",children:j.sku}),f.jsx("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-slate-400",children:j.shelf_code}),j.low_stock&&f.jsx("span",{className:"rounded bg-rose-500/25 px-1 py-0.5 text-[9px] font-semibold text-rose-300",children:"LOW"})]}),f.jsx("div",{className:"mt-0.5 text-[11px] text-slate-200",children:j.name}),f.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[j.barcode," · ",j.location_node," · ",j.unit_weight_kg,"kg"]})]}),f.jsxs("button",{type:"button",onClick:()=>Q(j.sku),className:"flex shrink-0 items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/15 px-1.5 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",title:"Replenish +20 units",children:[f.jsx(E_,{className:"h-3 w-3"})," +20"]})]}),f.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[f.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:`h-full ${j.low_stock?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${j.utilization_pct}%`}})}),f.jsxs("span",{className:"font-mono text-[10px] text-slate-300",children:[j.quantity,"/",j.max_capacity,(U[j.sku]??0)>0&&f.jsxs("span",{className:"ml-1 text-amber-300",children:["(",U[j.sku]," rsv)"]})]})]})]},j.sku))}):f.jsxs("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:[r.map(j=>f.jsxs("div",{className:"rounded border border-slate-800/80 bg-[#080d16] px-2.5 py-1.5 text-[10px]",children:[f.jsxs("div",{className:"flex items-center justify-between font-mono",children:[f.jsxs("span",{className:"font-semibold text-cyan-300",children:[j.movement_type," · ",j.sku]}),f.jsxs("span",{className:j.delta<0?"text-rose-400":j.delta>0?"text-emerald-400":"text-slate-400",children:[j.delta>0?`+${j.delta}`:j.delta," (bal ",j.quantity_after,")"]})]}),f.jsx("div",{className:"mt-0.5 text-slate-400",children:j.note}),f.jsxs("div",{className:"mt-0.5 flex justify-between font-mono text-[9px] text-slate-500",children:[f.jsxs("span",{children:[j.robot_id||"operator"," · ",j.barcode_scanned]}),f.jsxs("span",{children:["t=",j.timestamp.toFixed(1),"s"]})]})]},j.movement_id)),r.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No stock movements recorded yet. Dispatch tasks to trigger barcode pick/delivery verification."})]})]})}function G_(){const s=Ce(x=>x.showToast),[e,t]=De.useState(null),[r,o]=De.useState("motor_overtemp"),l=De.useCallback(async()=>{try{t(await nt.getMaintenance())}catch{}},[]);De.useEffect(()=>{l();const x=window.setInterval(l,2500);return()=>window.clearInterval(x)},[l]);const d=async x=>{try{await nt.simulateFault(x,r),s(`Injected ${r} on ${x}`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},u=async x=>{try{await nt.startMaintenance(x),s(`${x} in maintenance`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},h=async x=>{try{await nt.completeMaintenance(x),s(`${x} restored`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}};if(!e)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading health telemetry…"});const g=x=>x==="HEALTHY"?"bg-emerald-500/20 text-emerald-300":x==="MONITOR"?"bg-amber-500/20 text-amber-300":x==="IN_MAINTENANCE"?"bg-blue-500/20 text-blue-300":"bg-rose-500/20 text-rose-300";return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsx("div",{className:"rounded border border-amber-500/30 bg-amber-500/5 px-2.5 py-1.5 text-[10px] text-amber-200/90",children:e.disclaimer}),f.jsxs("div",{className:"grid grid-cols-3 gap-1.5 font-mono text-center",children:[f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"AVG HEALTH"}),f.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[e.summary.avg_health_score,"%"]})]}),f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"SERVICE DUE"}),f.jsx("div",{className:"text-sm font-bold text-rose-300",children:e.summary.service_due_count})]}),f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"DOWNTIME"}),f.jsxs("div",{className:"text-sm font-bold text-amber-300",children:[e.summary.total_downtime_s,"s"]})]})]}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Simulate Fault:"}),f.jsxs("select",{value:r,onChange:x=>o(x.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"motor_overtemp",children:"motor_overtemp"}),f.jsx("option",{value:"battery_cell_drift",children:"battery_cell_drift"}),f.jsx("option",{value:"lidar_degradation",children:"lidar_degradation"}),f.jsx("option",{value:"wheel_slip",children:"wheel_slip"})]})]}),f.jsx("div",{className:"scrollbar-thin max-h-[300px] space-y-1.5 overflow-y-auto pr-1",children:e.profiles.map(x=>f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"font-mono font-bold text-slate-100",children:x.robot_id}),f.jsx("span",{className:`rounded px-1.5 py-0.5 font-mono text-[9px] ${g(x.maintenance_status)}`,children:x.maintenance_status})]}),f.jsxs("div",{className:"mt-1.5 grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:["Health: ",f.jsxs("strong",{className:"text-cyan-300",children:[x.health_score,"%"]})]}),f.jsxs("span",{children:["SoH: ",f.jsxs("strong",{className:"text-emerald-300",children:[x.battery_soh.toFixed(1),"%"]})]}),f.jsxs("span",{children:["Motor: ",f.jsxs("strong",{className:"text-slate-200",children:[x.motor_health.toFixed(1),"%"]})]}),f.jsxs("span",{children:["Temp: ",f.jsxs("strong",{className:x.motor_temp_c>55?"text-rose-400":"text-amber-300",children:[x.motor_temp_c.toFixed(1),"°C"]})]}),f.jsxs("span",{children:["Wear: ",f.jsxs("strong",{className:"text-slate-200",children:[x.wheel_wear_pct.toFixed(1),"%"]})]}),f.jsxs("span",{children:["RUL (est): ",f.jsxs("strong",{className:"text-blue-300",children:[x.predicted_rul_hours,"h"]})]})]}),x.active_faults.length>0&&f.jsxs("div",{className:"mt-1 flex items-center gap-1 text-[10px] text-rose-300",children:[f.jsx(yg,{className:"h-3 w-3"})," ",x.active_faults.join(", ")]}),f.jsxs("div",{className:"mt-2 flex gap-1.5",children:[f.jsx("button",{type:"button",onClick:()=>d(x.robot_id),className:"flex-1 rounded border border-rose-500/35 bg-rose-500/15 py-1 text-[10px] text-rose-200 hover:bg-rose-500/25",children:"Fault"}),x.in_maintenance?f.jsxs("button",{type:"button",onClick:()=>h(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-emerald-500/25 py-1 text-[10px] text-emerald-200",children:[f.jsx(xc,{className:"h-3 w-3"})," Complete"]}):f.jsxs("button",{type:"button",onClick:()=>u(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-blue-500/20 py-1 text-[10px] text-blue-200",children:[f.jsx(Sg,{className:"h-3 w-3"})," Service"]})]})]},x.robot_id))}),e.history.length>0&&f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Maintenance History"}),f.jsx("div",{className:"scrollbar-thin max-h-28 space-y-1 overflow-y-auto text-[10px]",children:e.history.slice(0,8).map(x=>f.jsxs("div",{className:"font-mono text-slate-300",children:[f.jsx("span",{className:"text-cyan-400",children:x.robot_id})," · ",x.detail]},x.event_id))})]})]})}function W_(){const s=Ce(l=>l.showToast),[e,t]=De.useState(null),r=De.useCallback(async()=>{try{t(await nt.getOptimization())}catch{}},[]);if(De.useEffect(()=>{r()},[r]),!e)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Calculating warehouse optimization…"});const o=async()=>{const l=await nt.applyPriorityOpt();s(`Optimized ${l.optimized_pending} pending task(s) with ${l.algorithm}`),r()};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsx("div",{className:"text-[10px] uppercase tracking-wider text-cyan-300",children:"Warehouse Efficiency Score"}),f.jsx("div",{className:"font-mono text-2xl font-bold text-cyan-100",children:Li(e.efficiency_score)})]}),f.jsx("button",{type:"button",onClick:r,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400",title:"Recalculate",children:f.jsx(Wh,{className:"h-3.5 w-3.5"})})]}),f.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[f.jsxs("span",{children:["Route Eff: ",Li(e.breakdown.route_efficiency_pct)]}),f.jsxs("span",{children:["Traffic Flow: ",e.breakdown.traffic_flow_score,"%"]}),f.jsxs("span",{children:["Fleet Health: ",e.breakdown.fleet_health_score,"%"]}),f.jsxs("span",{children:["Fulfillment: ",Li(e.breakdown.fulfillment_rate_pct)]})]})]}),f.jsxs("button",{type:"button",onClick:o,className:"flex w-full items-center justify-center gap-1.5 rounded bg-cyan-500/25 py-2 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:[f.jsx(Yh,{className:"h-3.5 w-3.5"})," Apply Priority & Congestion Optimization"]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300",children:[f.jsx(L_,{className:"h-3.5 w-3.5"})," Optimal Shelf Placement"]}),f.jsxs("div",{className:"space-y-1.5",children:[e.shelf_placement_recommendations.map(l=>f.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/50 p-2 text-[10px]",children:[f.jsxs("div",{className:"flex justify-between font-mono font-semibold text-cyan-300",children:[f.jsx("span",{children:l.sku}),f.jsxs("span",{className:"text-emerald-300",children:["Save ",l.distance_saving_per_trip_m,"m/trip"]})]}),f.jsxs("div",{className:"mt-0.5 text-slate-300",children:["Move ",f.jsx("strong",{children:l.current_node})," → ",f.jsx("strong",{children:l.recommended_node})," (",l.demand_score," picks)"]})]},l.sku)),e.shelf_placement_recommendations.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"Current SKU placement is already near-optimal for observed demand."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-300",children:[f.jsx("span",{children:"Order Batching Candidates"}),f.jsxs("span",{className:"font-mono text-[10px] text-emerald-300",children:["~",e.estimated_batch_distance_saving_m,"m saved"]})]}),f.jsxs("div",{className:"space-y-1.5",children:[e.order_batches.map(l=>f.jsxs("div",{className:"rounded border border-blue-500/30 bg-blue-950/15 p-2 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between text-blue-200",children:[f.jsxs("span",{children:[l.batch_id," (",l.size," orders)"]}),f.jsxs("span",{children:["-",l.estimated_saving_m,"m"]})]}),f.jsx("div",{className:"text-slate-400",children:l.order_ids.join(", ")})]},l.batch_id)),e.order_batches.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"No pending orders share pickup nodes right now."})]})]}),f.jsx("div",{className:"text-[9px] text-slate-500",children:e.data_source})]})}function X_(){const s=Ce(D=>D.state),e=Ce(D=>D.showToast),[t,r]=De.useState([]),[o,l]=De.useState("Acme Robotics"),[d,u]=De.useState("HIGH"),[h,g]=De.useState("drop_1"),[x,v]=De.useState(""),[y,M]=De.useState(""),[E,b]=De.useState(""),[S,m]=De.useState([{sku:"SKU-102",quantity:2},{sku:"SKU-104",quantity:1}]),A=De.useCallback(async()=>{try{const D=await nt.getFulfillmentOrders({status:x||void 0,priority:y||void 0,sku:E.trim()||void 0});r(D.orders)}catch{}},[x,y,E]);De.useEffect(()=>{A();const D=window.setInterval(A,2e3);return()=>window.clearInterval(D)},[A]);const N=async D=>{D.preventDefault();try{await nt.createFulfillmentOrder({customer_name:o,priority:d,dropoff_node:h,items:S.filter(U=>U.sku.trim()),use_optimizer:!0}),e(`Created & reserved order for ${o}`),A()}catch(U){e(`Error: ${U instanceof Error?U.message:String(U)}`)}},w=(s==null?void 0:s.facility.nodes.map(D=>D.id).filter(D=>D.startsWith("drop")))??["drop_1","drop_2"];return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("form",{onSubmit:N,className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"New Customer Order (Multi-Item)"}),f.jsx("input",{value:o,onChange:D=>l(D.target.value),placeholder:"Customer name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[f.jsxs("select",{value:d,onChange:D=>u(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"LOW",children:"LOW"}),f.jsx("option",{value:"NORMAL",children:"NORMAL"}),f.jsx("option",{value:"HIGH",children:"HIGH"}),f.jsx("option",{value:"URGENT",children:"URGENT"})]}),f.jsx("select",{value:h,onChange:D=>g(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:w.map(D=>f.jsx("option",{value:D,children:D},D))})]}),f.jsxs("div",{className:"space-y-1",children:[S.map((D,U)=>f.jsxs("div",{className:"flex gap-1",children:[f.jsx("input",{value:D.sku,onChange:I=>m(z=>z.map((C,R)=>R===U?{...C,sku:I.target.value}:C)),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]"}),f.jsx("input",{type:"number",min:1,max:20,value:D.quantity,onChange:I=>m(z=>z.map((C,R)=>R===U?{...C,quantity:Number(I.target.value)}:C)),className:"w-14 rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]},U)),f.jsxs("button",{type:"button",onClick:()=>m(D=>[...D,{sku:"SKU-101",quantity:1}]),className:"flex items-center gap-1 text-[10px] text-cyan-300 hover:underline",children:[f.jsx(wc,{className:"h-3 w-3"})," Add line item"]})]}),f.jsx("button",{type:"submit",className:"w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Create & Dispatch Order"})]}),f.jsxs("div",{className:"grid grid-cols-3 gap-1",children:[f.jsxs("select",{value:x,onChange:D=>v(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"",children:"All Status"}),f.jsx("option",{value:"QUEUED",children:"QUEUED"}),f.jsx("option",{value:"PICKING",children:"PICKING"}),f.jsx("option",{value:"PACKING",children:"PACKING"}),f.jsx("option",{value:"FULFILLED",children:"FULFILLED"}),f.jsx("option",{value:"FAILED",children:"FAILED"}),f.jsx("option",{value:"CANCELLED",children:"CANCELLED"})]}),f.jsxs("select",{value:y,onChange:D=>M(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"",children:"All Prio"}),f.jsx("option",{value:"LOW",children:"LOW"}),f.jsx("option",{value:"NORMAL",children:"NORMAL"}),f.jsx("option",{value:"HIGH",children:"HIGH"}),f.jsx("option",{value:"URGENT",children:"URGENT"})]}),f.jsx("input",{value:E,onChange:D=>b(D.target.value),placeholder:"SKU filter",className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[310px] space-y-2 overflow-y-auto pr-1",children:[t.map(D=>f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsx("span",{className:"font-mono font-bold text-cyan-200",children:D.customer_order_id}),f.jsx("span",{className:"ml-1.5 text-slate-300",children:D.customer_name})]}),f.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300",children:D.status})]}),(D.packing_station||D.zone)&&f.jsxs("div",{className:"mt-1 font-mono text-[9px] text-slate-500",children:[D.zone?`${D.zone}`:"",D.packing_station?` · pack: ${D.packing_station}`:"",D.fulfillment_time_s!=null?` · ${D.fulfillment_time_s}s`:""]}),D.failure_reason&&f.jsx("div",{className:"mt-1 rounded bg-rose-950/40 px-1.5 py-0.5 text-[9px] text-rose-300",children:D.failure_reason}),f.jsx("div",{className:"mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:"h-full bg-cyan-400 transition-all",style:{width:`${D.progress_pct}%`}})}),f.jsx("div",{className:"mt-1.5 space-y-0.5 font-mono text-[10px] text-slate-400",children:D.items.map((U,I)=>f.jsxs("div",{className:"flex justify-between",children:[f.jsxs("span",{children:[U.quantity,"× ",U.sku," (",U.pickup_node,"→",U.dropoff_node,")"]}),f.jsx("span",{className:U.status==="COMPLETED"?"text-emerald-400":"text-amber-300",children:U.status})]},I))}),f.jsxs("div",{className:"mt-2 flex gap-1.5",children:[D.status!=="FULFILLED"&&D.status!=="CANCELLED"&&f.jsxs("button",{type:"button",onClick:()=>nt.cancelFulfillmentOrder(D.customer_order_id).then(A),className:"flex flex-1 items-center justify-center gap-1 rounded bg-rose-500/15 py-1 text-[10px] text-rose-300",children:[f.jsx(p_,{className:"h-3 w-3"})," Cancel"]}),(D.status==="FAILED"||D.status==="PARTIAL"||D.status==="CANCELLED")&&f.jsxs("button",{type:"button",onClick:()=>nt.retryFulfillmentOrder(D.customer_order_id).then(()=>{e(`Retried ${D.customer_order_id}`),A()}).catch(U=>e(`Error: ${U instanceof Error?U.message:String(U)}`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-amber-500/20 py-1 text-[10px] text-amber-200",children:[f.jsx(Xh,{className:"h-3 w-3"})," Recover"]}),D.status==="FULFILLED"&&f.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-emerald-300",children:[f.jsx(gg,{className:"h-3 w-3"})," Fulfilled (",D.completed_items,"/",D.item_count,")"]})]})]},D.customer_order_id)),t.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No customer orders yet. Create a multi-item order above."})]})]})}function Y_(){const s=Ce(l=>l.state),e=Ce(l=>l.showToast);if(!s)return f.jsx("div",{className:"p-4 text-xs text-slate-400",children:"Loading simulation telemetry…"});const t=s.overview,r=s.analytics,o=[{label:"Total Robots",value:t.total_robots,icon:Vh,color:"text-cyan-300"},{label:"Active",value:t.active_robots,icon:Kd,color:"text-blue-300"},{label:"Idle",value:t.idle_robots,icon:Hm,color:"text-slate-300"},{label:"Charging",value:t.charging_robots,icon:l_,color:"text-amber-300"},{label:"Pending Tasks",value:t.pending_tasks,icon:Hm,color:"text-yellow-300"},{label:"Completed",value:t.completed_tasks,icon:xc,color:"text-emerald-300"},{label:"Packages Moved",value:t.total_packages_transported,icon:gg,color:"text-cyan-200"},{label:"Efficiency",value:Li(t.warehouse_efficiency_pct),icon:Kd,color:"text-emerald-300"}];return f.jsxs("div",{className:"space-y-4",children:[f.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(l=>{const d=l.icon;return f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400",children:[f.jsx("span",{children:l.label}),f.jsx(d,{className:`h-3.5 w-3.5 ${l.color}`})]}),f.jsx("div",{className:`mt-1 font-mono text-lg font-bold ${l.color}`,children:l.value})]},l.label)})}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[f.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Auto-Dispatch & Planner"}),f.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300",children:s.algorithm})]}),f.jsxs("div",{className:"flex items-center justify-between gap-2 text-xs",children:[f.jsxs("label",{className:"flex cursor-pointer items-center gap-2 text-slate-300",children:[f.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:l=>{nt.setAutoAssign(l.target.checked).then(()=>e(`Auto-assign ${l.target.checked?"enabled":"disabled"}`))},className:"accent-cyan-400"}),f.jsx("span",{children:"Automatic task assignment"})]}),f.jsx("button",{type:"button",onClick:()=>nt.generateTasks(6).then(()=>e("Generated 6 SKU delivery tasks")),className:"rounded border border-cyan-500/35 bg-cyan-500/15 px-2 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-500/25",children:"+ Generate Tasks"})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Energy & Safety Snapshot"}),f.jsxs("div",{className:"space-y-1.5 font-mono text-[11px]",children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Traction Energy"}),f.jsxs("span",{className:"text-amber-300",children:[r.traction_energy_wh.toFixed(1)," Wh"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Standby Energy"}),f.jsxs("span",{className:"text-amber-200",children:[r.idle_energy_wh.toFixed(1)," Wh"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Total Distance"}),f.jsxs("span",{className:"text-cyan-300",children:[r.total_distance_m.toFixed(1)," m"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Near-Miss / Collision Alerts"}),f.jsx("span",{className:r.collision_events_count>0?"text-rose-400":"text-emerald-400",children:r.collision_events_count})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Deadlocks Detected"}),f.jsx("span",{className:r.deadlock_events_count>0?"text-amber-300":"text-emerald-400",children:r.deadlock_events_count})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Charging Queue"}),f.jsx("span",{className:"text-slate-200",children:r.charging_queue_size})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Low-Stock SKUs"}),f.jsx("span",{className:s.inventory_summary.low_stock_count>0?"text-rose-400":"text-emerald-400",children:s.inventory_summary.low_stock_count})]})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Event Log"}),f.jsx("div",{className:"scrollbar-thin max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px]",children:s.events.activity.map((l,d)=>f.jsxs("div",{className:"rounded border border-slate-800/70 bg-slate-900/50 px-2 py-1",children:[f.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px] text-slate-500",children:[f.jsx("span",{className:"uppercase text-cyan-400/90",children:l.kind}),f.jsxs("span",{children:["t=",l.t.toFixed(1),"s"]})]}),f.jsx("div",{className:"mt-0.5 text-slate-300",children:l.message})]},d))})]}),f.jsx("div",{className:"rounded border border-amber-500/25 bg-amber-500/5 px-2.5 py-2 text-[10px] leading-relaxed text-amber-200/80",children:s.disclaimer})]})}const $_=[{id:"astar",label:"A* Search",desc:"Euclidean/max-speed heuristic shortest-time route."},{id:"dijkstra",label:"Dijkstra",desc:"Exhaustive minimum-time baseline graph search."},{id:"congestion_astar",label:"Congestion-Aware A*",desc:"Penalizes busy lanes, reservations & bottlenecks."}];function q_(){const s=Ce(E=>E.state),e=Ce(E=>E.compareResult),t=Ce(E=>E.setCompareResult),r=Ce(E=>E.showToast),o=(s==null?void 0:s.facility.nodes.map(E=>E.id))??[],l=(s==null?void 0:s.facility.edges.map(E=>E.id))??[],[d,u]=De.useState(o.includes("pick_1")?"pick_1":o[0]??"pick_1"),[h,g]=De.useState(o.includes("drop_4")?"drop_4":o[o.length-1]??"drop_1"),[x,v]=De.useState("");if(!s)return null;const y=async()=>{try{const E=await nt.compareRoutes(d,h);t(E),r("Algorithm comparison completed")}catch(E){r(`Error: ${E instanceof Error?E.message:String(E)}`)}},M=async()=>{try{await nt.addObstacle({label:x?`Blocked Lane ${x}`:"Dynamic Pallet Spill",edge_ids:x?[x]:void 0}),r("Dynamic obstacle injected")}catch(E){r(`Error: ${E instanceof Error?E.message:String(E)}`)}};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Active Planner"}),f.jsx("div",{className:"space-y-1.5",children:$_.map(E=>f.jsxs("button",{type:"button",onClick:()=>nt.setAlgorithm(E.id).then(()=>r(`Planner set to ${E.label}`)),className:`w-full rounded-md border p-2 text-left transition ${s.algorithm===E.id?"border-cyan-400/70 bg-cyan-500/15 text-cyan-100":"border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"}`,children:[f.jsx("div",{className:"font-semibold",children:E.label}),f.jsx("div",{className:"text-[10px] text-slate-400",children:E.desc})]},E.id))}),f.jsx("div",{className:"mt-2 text-[9px] text-amber-300/80",children:"Deterministic graph-search algorithms — not ML/AI-trained models."})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(y_,{className:"h-3.5 w-3.5 text-cyan-400"})," Compare Algorithms"]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("select",{value:d,onChange:E=>u(E.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(E=>f.jsx("option",{value:E,children:E},E))}),f.jsx("select",{value:h,onChange:E=>g(E.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(E=>f.jsx("option",{value:E,children:E},E))})]}),f.jsx("button",{type:"button",onClick:y,className:"mt-2 w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Run Benchmark"}),e&&f.jsxs("div",{className:"mt-2.5 space-y-1.5",children:[["dijkstra","astar","congestion_astar"].map(E=>{const b=e.results[E];return f.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/60 p-2 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between font-semibold text-cyan-200",children:[f.jsx("span",{children:E}),f.jsx("span",{children:b.found?`${b.distance_m}m · ${b.estimated_time_s}s`:"BLOCKED"})]}),f.jsxs("div",{className:"mt-0.5 flex justify-between text-slate-400",children:[f.jsxs("span",{children:["Expanded: ",b.nodes_expanded]}),f.jsxs("span",{children:["Eff: ",b.efficiency_pct,"%"]}),f.jsxs("span",{children:[b.compute_time_ms,"ms"]})]})]},E)}),f.jsxs("div",{className:"text-[10px] text-emerald-300",children:["A* node reduction: ",e.summary.astar_node_reduction_pct,"% · Rerouted:"," ",e.summary.congestion_rerouted?"Yes":"No"]})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300",children:[f.jsx(Gh,{className:"h-3.5 w-3.5"})," Dynamic Obstacles"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsxs("select",{value:x,onChange:E=>v(E.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"",children:"Default central lane"}),l.map(E=>f.jsx("option",{value:E,children:E},E))]}),f.jsx("button",{type:"button",onClick:M,className:"rounded border border-orange-500/40 bg-orange-500/20 px-2.5 py-1 font-semibold text-orange-200 hover:bg-orange-500/30",children:"Inject"})]}),f.jsxs("div",{className:"mt-2 space-y-1",children:[s.obstacles.map(E=>f.jsxs("div",{className:"flex items-center justify-between rounded border border-orange-500/30 bg-orange-950/20 px-2 py-1 text-[10px]",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-orange-200",children:E.label}),f.jsx("div",{className:"font-mono text-[9px] text-slate-400",children:E.edge_ids.join(", ")})]}),f.jsx("button",{type:"button",onClick:()=>nt.deleteObstacle(E.obstacle_id).then(()=>r("Obstacle removed")),className:"text-slate-400 hover:text-rose-400",children:f.jsx(Mo,{className:"h-3.5 w-3.5"})})]},E.obstacle_id)),s.obstacles.length===0&&f.jsx("div",{className:"text-[10px] text-slate-500",children:"No active runtime obstacles."})]})]}),s.events.deadlocks.length>0&&f.jsxs("div",{className:"rounded-lg border border-amber-500/30 bg-amber-950/15 p-2.5 text-[10px]",children:[f.jsx("div",{className:"mb-1 font-semibold uppercase tracking-wider text-amber-300",children:"Recent Deadlock Recoveries"}),s.events.deadlocks.slice(0,4).map((E,b)=>f.jsxs("div",{className:"font-mono text-slate-300",children:["t=",E.t,"s · ",E.cycle.join(" → ")," (",E.action,")"]},b))]})]})}function K_(){const s=Ce(r=>r.state),e=Ce(r=>r.showToast);if(!s)return null;const t=async(r,o)=>{try{await nt.runScenario(r),e(`Scenario launched: ${o}`)}catch(l){e(`Error: ${l instanceof Error?l.message:String(l)}`)}};return f.jsxs("div",{className:"space-y-2.5 text-xs",children:[f.jsx("p",{className:"text-[11px] text-slate-400",children:"Select a predefined scenario to reconfigure the fleet, tasks, routing algorithm, battery levels, and obstacles."}),f.jsx("div",{className:"scrollbar-thin max-h-[500px] space-y-2 overflow-y-auto pr-1",children:s.scenarios.map(r=>{const o=s.active_scenario===r.id;return f.jsxs("div",{className:`rounded-lg border p-3 transition ${o?"border-cyan-400/70 bg-cyan-950/25":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[f.jsxs("div",{className:"flex items-start justify-between gap-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:r.name}),f.jsx("div",{className:"mt-0.5 text-[10px] leading-relaxed text-slate-400",children:r.description})]}),f.jsxs("button",{type:"button",onClick:()=>t(r.id,r.name),className:"flex shrink-0 items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30",children:[f.jsx(f_,{className:"h-3.5 w-3.5"})," Run"]})]}),f.jsxs("div",{className:"mt-2 flex flex-wrap gap-1.5 font-mono text-[9px]",children:[f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300",children:[r.robot_count," AMRs"]}),f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-blue-300",children:[r.task_count," tasks"]}),f.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300",children:r.algorithm}),f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-amber-300",children:[r.sim_speed,"x"]})]})]},r.id)})})]})}function Z_(){const s=Ce(A=>A.replayMode),e=Ce(A=>{var N,w;return(w=(N=A.state)==null?void 0:N.sim)==null?void 0:w.enabled}),t=Ce(A=>A.setReplay),r=Ce(A=>A.showToast),[o,l]=De.useState(""),[d,u]=De.useState([]),[h,g]=De.useState([]),[x,v]=De.useState(0),[y,M]=De.useState(!1),E=De.useCallback(async()=>{try{const[A,N]=await Promise.all([nt.getSnapshots(),nt.getReplayFrames(180)]);u(A.snapshots),g(N.frames),!s&&N.frames.length>0&&v(N.frames.length-1)}catch{}},[s]);De.useEffect(()=>{E();const A=window.setInterval(E,2500);return()=>window.clearInterval(A)},[E]),De.useEffect(()=>{if(!y||!s||h.length===0)return;const A=window.setInterval(()=>{v(N=>{const w=N+1;return w>=h.length?(M(!1),h.length-1):(t(!0,h[w]),w)})},300);return()=>window.clearInterval(A)},[y,s,h,t]);const b=async A=>{A.preventDefault();const N=await nt.saveSnapshot(o);l(""),r(`Saved snapshot '${N.snapshot.name}'`),E()},S=async A=>{M(!1),t(!1,null),await nt.restoreSnapshot(A),r("Restored warehouse snapshot"),E()},m=A=>{v(A),h[A]&&t(!0,h[A])};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[f.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[f.jsx(mg,{className:"h-3.5 w-3.5"})," Historical Replay"]}),f.jsx("button",{type:"button",onClick:()=>{M(!1),t(!1,null)},className:`rounded px-2 py-0.5 font-mono text-[10px] ${s?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:s?`REPLAY → ${Wm(e)}`:Wm(e)})]}),h.length>0?f.jsxs(f.Fragment,{children:[f.jsx("input",{type:"range",min:0,max:Math.max(0,h.length-1),value:Math.min(x,Math.max(0,h.length-1)),onChange:A=>m(Number(A.target.value)),className:"w-full accent-cyan-400"}),f.jsxs("div",{className:"mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[f.jsx("span",{children:h[x]?`t=${h[x].sim_time}s`:"—"}),f.jsx("div",{className:"flex gap-1.5",children:f.jsxs("button",{type:"button",onClick:()=>{!s&&h.length>0&&t(!0,h[0]),s||v(0),M(A=>!A)},className:"flex items-center gap-1 rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-200",children:[y?f.jsx(xg,{className:"h-3 w-3"}):f.jsx(Ec,{className:"h-3 w-3"}),y?"Pause":"Play"]})}),f.jsxs("span",{children:[h.length," frames"]})]})]}):f.jsx("div",{className:"text-[11px] text-slate-500",children:"Recording frames as simulation runs…"})]}),f.jsxs("form",{onSubmit:b,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(hg,{className:"h-3.5 w-3.5 text-cyan-400"})," Save Simulation Snapshot"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsx("input",{value:o,onChange:A=>l(A.target.value),placeholder:"Peak Shift Checkpoint",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Save"})]})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-1.5 overflow-y-auto pr-1",children:[d.map(A=>f.jsx("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:A.name}),f.jsxs("div",{className:"font-mono text-[10px] text-slate-400",children:["t=",A.sim_time,"s · ",A.robot_count," AMRs · ",A.order_count," orders · ",A.algorithm]})]}),f.jsxs("div",{className:"flex gap-1",children:[f.jsxs("button",{type:"button",onClick:()=>S(A.snapshot_id),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx(Xh,{className:"h-3 w-3"})," Restore"]}),f.jsx("button",{type:"button",onClick:()=>nt.deleteSnapshot(A.snapshot_id).then(E),className:"rounded p-1 text-slate-500 hover:text-rose-400",children:f.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]})},A.snapshot_id)),d.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No snapshots saved yet. Capture a checkpoint to test restoration."})]})]})}function J_(){const s=Ce(m=>m.state),e=Ce(m=>m.showToast),t=(s==null?void 0:s.facility.nodes.map(m=>m.id))??[],r=t.includes("pick_1")?"pick_1":t[0]??"",o=t.includes("drop_1")?"drop_1":t[t.length-1]??"",[l,d]=De.useState(r),[u,h]=De.useState(o),[g,x]=De.useState(1),[v,y]=De.useState(""),[M,E]=De.useState("");if(!s)return null;const b=async m=>{m.preventDefault();try{await nt.createTask({pickup_node:l||r,dropoff_node:u||o,priority:g,robot_id:v||void 0,sku:M||void 0}),e("Task created and queued"),E("")}catch(A){e(`Error: ${A instanceof Error?A.message:String(A)}`)}},S=m=>m==="COMPLETED"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":m==="IN_PROGRESS"?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":m==="PENDING"?"bg-amber-500/20 text-amber-300 border-amber-500/40":"bg-slate-700/40 text-slate-300 border-slate-600/40";return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("form",{onSubmit:b,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Create Task"}),f.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-400",children:[f.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:m=>nt.setAutoAssign(m.target.checked),className:"accent-cyan-400"}),"Auto-assign"]})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Pickup"}),f.jsx("select",{value:l||r,onChange:m=>d(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>f.jsx("option",{value:m,children:m},m))})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Delivery"}),f.jsx("select",{value:u||o,onChange:m=>h(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>f.jsx("option",{value:m,children:m},m))})]})]}),f.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Priority"}),f.jsxs("select",{value:g,onChange:m=>x(Number(m.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:0,children:"P0 Low"}),f.jsx("option",{value:1,children:"P1 Normal"}),f.jsx("option",{value:2,children:"P2 High"}),f.jsx("option",{value:3,children:"P3 Urgent"})]})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Assign Robot"}),f.jsxs("select",{value:v,onChange:m=>y(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"",children:"Auto"}),s.robots.map(m=>f.jsx("option",{value:m.robot_id,children:m.robot_id},m.robot_id))]})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"SKU (opt)"}),f.jsx("input",{value:M,onChange:m=>E(m.target.value),placeholder:"SKU-102",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100 placeholder:text-slate-600"})]})]}),f.jsxs("div",{className:"flex gap-1.5 pt-1",children:[f.jsxs("button",{type:"submit",className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/35",children:[f.jsx(Ec,{className:"h-3 w-3"})," Dispatch Task"]}),f.jsxs("button",{type:"button",onClick:()=>nt.generateTasks(6).then(()=>e("Generated 6 tasks")),className:"flex items-center gap-1 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1.5 text-[11px] text-blue-300 hover:bg-blue-500/25",children:[f.jsx(Kd,{className:"h-3 w-3"})," +6"]}),f.jsx("button",{type:"button",onClick:()=>nt.clearTasks().then(()=>e("Cleared pending tasks")),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300",title:"Clear pending",children:f.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[380px] space-y-1.5 overflow-y-auto pr-1",children:[s.orders.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No tasks yet — create one or click +6 to generate workload."}),s.orders.map(m=>{var A,N;return f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2 text-[11px]",children:[f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"font-mono font-semibold text-slate-100",children:m.order_id}),f.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-amber-300",children:["P",m.priority]}),m.sku&&f.jsx("span",{className:"font-mono text-[9px] text-cyan-400",children:m.sku})]}),f.jsx("span",{className:`rounded border px-1.5 py-0.5 font-mono text-[9px] ${S(m.state)}`,children:m.state})]}),f.jsxs("div",{className:"mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:[m.pickup_node," → ",m.dropoff_node]}),f.jsx("span",{className:"text-slate-200",children:m.robot_id??"unassigned"})]}),f.jsxs("div",{className:"mt-1 flex items-center justify-between text-[9px] text-slate-500",children:[f.jsxs("div",{className:"flex gap-2",children:[((A=m.verification)==null?void 0:A.pickup_verified)&&f.jsxs("span",{className:"flex items-center gap-0.5 text-purple-300",children:[f.jsx(xc,{className:"h-2.5 w-2.5"})," Pick Verified"]}),((N=m.verification)==null?void 0:N.delivery_verified)&&f.jsxs("span",{className:"flex items-center gap-0.5 text-emerald-300",children:[f.jsx(xc,{className:"h-2.5 w-2.5"})," Delivery Verified"]})]}),m.duration!==null&&f.jsxs("span",{className:"font-mono text-emerald-400",children:[m.duration.toFixed(1),"s"]})]})]},m.order_id)})]})]})}const Q_=[1,2,5,10];function ey(){const s=Ce(A=>A.state),e=Ce(A=>A.connected),t=Ce(A=>A.cameraMode),r=Ce(A=>A.showRoutes),o=Ce(A=>A.showLabels),l=Ce(A=>A.showCollisions),d=Ce(A=>A.showHeatmap),u=Ce(A=>A.setCameraMode),h=Ce(A=>A.toggleRoutes),g=Ce(A=>A.toggleLabels),x=Ce(A=>A.toggleCollisions),v=Ce(A=>A.toggleHeatmap),y=Ce(A=>A.triggerResetCamera),M=Ce(A=>A.showToast),E=(s==null?void 0:s.sim.running)??!1,b=(s==null?void 0:s.sim.speed)??1,S=(s==null?void 0:s.global_estop)??!1,m=async(A,N)=>{try{await A(),M(N)}catch(w){M(`Error: ${w instanceof Error?w.message:String(w)}`)}};return f.jsxs("header",{className:"glass-panel z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-cyan-500/20 px-3",children:[f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 font-mono text-sm font-bold text-cyan-300 shadow-[0_0_16px_rgba(0,216,255,0.2)]",children:"WR"}),f.jsxs("div",{className:"leading-tight",children:[f.jsxs("div",{className:"flex items-center gap-1.5 text-sm font-bold tracking-wide text-slate-100",children:["FLEET ",f.jsx("span",{className:"text-cyan-400",children:"3D VIEW"})]}),f.jsxs("div",{className:"flex items-center gap-1.5 font-mono text-[10px] text-slate-400",children:[f.jsx("span",{className:`inline-block h-1.5 w-1.5 rounded-full ${e?"bg-emerald-400 shadow-[0_0_6px_#34d399]":"bg-rose-500"}`}),f.jsx("span",{children:s?`${s.facility.name} · t=${s.sim.sim_time.toFixed(1)}s`:"CONNECTING…"})]})]})]}),f.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#070b12]/80 px-2 py-1",children:[f.jsxs("button",{type:"button",onClick:()=>m(()=>nt.simControl({action:E?"pause":"resume"}),E?"Simulation paused":"Simulation resumed"),className:`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${E?"bg-amber-500/15 text-amber-300 hover:bg-amber-500/25":"bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30"}`,title:E?"Pause simulation":"Start / Resume simulation",children:[E?f.jsx(xg,{className:"h-3.5 w-3.5"}):f.jsx(Ec,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"hidden xl:inline",children:E?"Pause":"Start"})]}),f.jsx("button",{type:"button",onClick:()=>m(()=>nt.resetSim((s==null?void 0:s.overview.total_robots)??6),"Simulation reset"),className:"rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-cyan-300",title:"Reset simulation",children:f.jsx(Xh,{className:"h-3.5 w-3.5"})}),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),Q_.map(A=>f.jsxs("button",{type:"button",onClick:()=>m(()=>nt.simControl({action:"set_speed",speed:A}),`Speed set to ${A}x`),className:`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${Math.abs(b-A)<.1?"bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`,children:[A,"x"]},A)),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),f.jsxs("button",{type:"button",onClick:()=>m(()=>nt.addRobot(),"Added new AMR"),className:"flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/15",title:"Add robot to fleet",children:[f.jsx(wc,{className:"h-3.5 w-3.5"}),f.jsx(Vh,{className:"h-3.5 w-3.5"})]}),f.jsxs("button",{type:"button",onClick:()=>m(()=>nt.generateTasks(5),"Generated 5 tasks"),className:"hidden items-center gap-1 rounded px-1.5 py-1 text-[11px] text-blue-300 hover:bg-blue-500/15 lg:flex",title:"Generate 5 random SKU delivery tasks",children:[f.jsx(a_,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"+5 Tasks"})]}),f.jsx("button",{type:"button",onClick:()=>m(()=>nt.clearTasks(),"Cleared pending tasks"),className:"hidden rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-300 xl:block",title:"Clear pending tasks",children:f.jsx(Mo,{className:"h-3.5 w-3.5"})})]}),f.jsxs("div",{className:"hidden items-center gap-1 md:flex",children:[f.jsx("button",{type:"button",onClick:h,title:"Toggle planned routes",className:`rounded p-1.5 text-xs ${r?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(vg,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:g,title:"Toggle robot labels",className:`rounded p-1.5 text-xs ${o?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(P_,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:x,title:"Toggle collision markers",className:`rounded p-1.5 text-xs ${l?"bg-amber-500/20 text-amber-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(_g,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:v,title:"Toggle congestion heatmap",className:`rounded p-1.5 text-xs ${d?"bg-rose-500/20 text-rose-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(v_,{className:"h-3.5 w-3.5"})}),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),["perspective","top","follow"].map(A=>f.jsxs("button",{type:"button",onClick:()=>A==="perspective"?y():u(A),className:`flex items-center gap-1 rounded px-2 py-1 text-[11px] capitalize ${t===A?"bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/40":"text-slate-400 hover:bg-slate-800"}`,children:[A==="perspective"?f.jsx(hg,{className:"h-3 w-3"}):f.jsx(x_,{className:"h-3 w-3"}),f.jsx("span",{className:"hidden lg:inline",children:A})]},A))]}),f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsxs("button",{type:"button",onClick:()=>m(()=>S?nt.releaseEstop():nt.triggerEstop("Operator Header E-Stop"),S?"Emergency stop released":"EMERGENCY STOP ENGAGED"),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${S?"animate-pulse border-rose-400 bg-rose-600 text-white shadow-[0_0_16px_rgba(244,63,94,0.6)]":"border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"}`,children:[f.jsx(Gh,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:S?"RELEASE":"E-STOP"})]}),f.jsx("a",{href:"/",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"2D Graph"}),f.jsx("a",{href:"/wms",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"WMS"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $h="170",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ty=0,Xm=1,ny=2,Eg=1,wg=2,Qi=3,Fr=0,Wn=1,Gn=2,kr=0,uo=1,Ym=2,$m=3,qm=4,iy=5,as=100,ry=101,sy=102,oy=103,ay=104,ly=200,cy=201,uy=202,dy=203,Zd=204,Jd=205,hy=206,fy=207,py=208,my=209,gy=210,xy=211,vy=212,_y=213,yy=214,Qd=0,eh=1,th=2,mo=3,nh=4,ih=5,rh=6,sh=7,bg=0,Sy=1,My=2,Or=0,Ey=1,wy=2,by=3,Tg=4,Ty=5,Ay=6,Cy=7,Ag=300,go=301,xo=302,oh=303,ah=304,bc=306,lh=1e3,cs=1001,ch=1002,Ei=1003,Ry=1004,Ll=1005,Ii=1006,pd=1007,us=1008,or=1009,Cg=1010,Rg=1011,ya=1012,qh=1013,ds=1014,tr=1015,wa=1016,Kh=1017,Zh=1018,vo=1020,Ng=35902,Pg=1021,Lg=1022,Mi=1023,Dg=1024,Ig=1025,ho=1026,_o=1027,Ug=1028,Jh=1029,kg=1030,Qh=1031,ef=1033,lc=33776,cc=33777,uc=33778,dc=33779,uh=35840,dh=35841,hh=35842,fh=35843,ph=36196,mh=37492,gh=37496,xh=37808,vh=37809,_h=37810,yh=37811,Sh=37812,Mh=37813,Eh=37814,wh=37815,bh=37816,Th=37817,Ah=37818,Ch=37819,Rh=37820,Nh=37821,hc=36492,Ph=36494,Lh=36495,Og=36283,Dh=36284,Ih=36285,Uh=36286,Ny=3200,Py=3201,Fg=0,Ly=1,Ur="",ai="srgb",Eo="srgb-linear",Tc="linear",Ut="srgb",Hs=7680,Km=519,Dy=512,Iy=513,Uy=514,zg=515,ky=516,Oy=517,Fy=518,zy=519,kh=35044,Zm="300 es",nr=2e3,vc=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,d=o.length;l<d;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=Math.PI/180,Oh=180/Math.PI;function rr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function vn(s,e,t){return Math.max(e,Math.min(t,s))}function By(s,e){return(s%e+e)%e}function md(s,e,t){return(1-t)*s+t*e}function Di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const jy={DEG2RAD:fc};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,d=this.y-e.y;return this.x=l*r-d*o+e.x,this.y=l*o+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,r,o,l,d,u,h,g){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,d,u,h,g)}set(e,t,r,o,l,d,u,h,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=u,x[3]=t,x[4]=l,x[5]=h,x[6]=r,x[7]=d,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,d=r[0],u=r[3],h=r[6],g=r[1],x=r[4],v=r[7],y=r[2],M=r[5],E=r[8],b=o[0],S=o[3],m=o[6],A=o[1],N=o[4],w=o[7],D=o[2],U=o[5],I=o[8];return l[0]=d*b+u*A+h*D,l[3]=d*S+u*N+h*U,l[6]=d*m+u*w+h*I,l[1]=g*b+x*A+v*D,l[4]=g*S+x*N+v*U,l[7]=g*m+x*w+v*I,l[2]=y*b+M*A+E*D,l[5]=y*S+M*N+E*U,l[8]=y*m+M*w+E*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8];return t*d*x-t*u*g-r*l*x+r*u*h+o*l*g-o*d*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8],v=x*d-u*g,y=u*h-x*l,M=g*l-d*h,E=t*v+r*y+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=v*b,e[1]=(o*g-x*r)*b,e[2]=(u*r-o*d)*b,e[3]=y*b,e[4]=(x*t-o*h)*b,e[5]=(o*l-u*t)*b,e[6]=M*b,e[7]=(r*h-g*t)*b,e[8]=(d*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,d,u){const h=Math.cos(l),g=Math.sin(l);return this.set(r*h,r*g,-r*(h*d+g*u)+d+e,-o*g,o*h,-o*(-g*d+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gd.makeScale(e,t)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new ft;function Bg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _c(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hy(){const s=_c("canvas");return s.style.display="block",s}const Jm={};function da(s){s in Jm||(Jm[s]=!0,console.warn(s))}function Vy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Gy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ur?Tc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qm=[.64,.33,.3,.6,.15,.06],e0=[.2126,.7152,.0722],t0=[.3127,.329],n0=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[Eo]:{primaries:Qm,whitePoint:t0,transfer:Tc,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:Qm,whitePoint:t0,transfer:Ut,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}});let Vs;class Xy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=_c("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let d=0;d<l.length;d++)l[d]=sr(l[d]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yy=0;class jg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let d=0,u=o.length;d<u;d++)o[d].isDataTexture?l.push(xd(o[d].image)):l.push(xd(o[d]))}else l=xd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function xd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $y=0;class In extends gs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=cs,o=cs,l=Ii,d=us,u=Mi,h=or,g=In.DEFAULT_ANISOTROPY,x=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=rr(),this.name="",this.source=new jg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=d,this.anisotropy=g,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ag;In.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,r=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,d=e.elements;return this.x=d[0]*t+d[4]*r+d[8]*o+d[12]*l,this.y=d[1]*t+d[5]*r+d[9]*o+d[13]*l,this.z=d[2]*t+d[6]*r+d[10]*o+d[14]*l,this.w=d[3]*t+d[7]*r+d[11]*o+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,g=h[0],x=h[4],v=h[8],y=h[1],M=h[5],E=h[9],b=h[2],S=h[6],m=h[10];if(Math.abs(x-y)<.01&&Math.abs(v-b)<.01&&Math.abs(E-S)<.01){if(Math.abs(x+y)<.1&&Math.abs(v+b)<.1&&Math.abs(E+S)<.1&&Math.abs(g+M+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(g+1)/2,w=(M+1)/2,D=(m+1)/2,U=(x+y)/4,I=(v+b)/4,z=(E+S)/4;return N>w&&N>D?N<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(N),o=U/r,l=I/r):w>D?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=U/o,l=z/o):D<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),r=I/l,o=z/l),this.set(r,o,l,t),this}let A=Math.sqrt((S-E)*(S-E)+(v-b)*(v-b)+(y-x)*(y-x));return Math.abs(A)<.001&&(A=1),this.x=(S-E)/A,this.y=(v-b)/A,this.z=(y-x)/A,this.w=Math.acos((g+M+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qy extends gs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new In(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends qy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Hg extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ky extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,d,u){let h=r[o+0],g=r[o+1],x=r[o+2],v=r[o+3];const y=l[d+0],M=l[d+1],E=l[d+2],b=l[d+3];if(u===0){e[t+0]=h,e[t+1]=g,e[t+2]=x,e[t+3]=v;return}if(u===1){e[t+0]=y,e[t+1]=M,e[t+2]=E,e[t+3]=b;return}if(v!==b||h!==y||g!==M||x!==E){let S=1-u;const m=h*y+g*M+x*E+v*b,A=m>=0?1:-1,N=1-m*m;if(N>Number.EPSILON){const D=Math.sqrt(N),U=Math.atan2(D,m*A);S=Math.sin(S*U)/D,u=Math.sin(u*U)/D}const w=u*A;if(h=h*S+y*w,g=g*S+M*w,x=x*S+E*w,v=v*S+b*w,S===1-u){const D=1/Math.sqrt(h*h+g*g+x*x+v*v);h*=D,g*=D,x*=D,v*=D}}e[t]=h,e[t+1]=g,e[t+2]=x,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,d){const u=r[o],h=r[o+1],g=r[o+2],x=r[o+3],v=l[d],y=l[d+1],M=l[d+2],E=l[d+3];return e[t]=u*E+x*v+h*M-g*y,e[t+1]=h*E+x*y+g*v-u*M,e[t+2]=g*E+x*M+u*y-h*v,e[t+3]=x*E-u*v-h*y-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,d=e._order,u=Math.cos,h=Math.sin,g=u(r/2),x=u(o/2),v=u(l/2),y=h(r/2),M=h(o/2),E=h(l/2);switch(d){case"XYZ":this._x=y*x*v+g*M*E,this._y=g*M*v-y*x*E,this._z=g*x*E+y*M*v,this._w=g*x*v-y*M*E;break;case"YXZ":this._x=y*x*v+g*M*E,this._y=g*M*v-y*x*E,this._z=g*x*E-y*M*v,this._w=g*x*v+y*M*E;break;case"ZXY":this._x=y*x*v-g*M*E,this._y=g*M*v+y*x*E,this._z=g*x*E+y*M*v,this._w=g*x*v-y*M*E;break;case"ZYX":this._x=y*x*v-g*M*E,this._y=g*M*v+y*x*E,this._z=g*x*E-y*M*v,this._w=g*x*v+y*M*E;break;case"YZX":this._x=y*x*v+g*M*E,this._y=g*M*v+y*x*E,this._z=g*x*E-y*M*v,this._w=g*x*v-y*M*E;break;case"XZY":this._x=y*x*v-g*M*E,this._y=g*M*v-y*x*E,this._z=g*x*E+y*M*v,this._w=g*x*v+y*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],d=t[1],u=t[5],h=t[9],g=t[2],x=t[6],v=t[10],y=r+u+v;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(x-h)*M,this._y=(l-g)*M,this._z=(d-o)*M}else if(r>u&&r>v){const M=2*Math.sqrt(1+r-u-v);this._w=(x-h)/M,this._x=.25*M,this._y=(o+d)/M,this._z=(l+g)/M}else if(u>v){const M=2*Math.sqrt(1+u-r-v);this._w=(l-g)/M,this._x=(o+d)/M,this._y=.25*M,this._z=(h+x)/M}else{const M=2*Math.sqrt(1+v-r-u);this._w=(d-o)/M,this._x=(l+g)/M,this._y=(h+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,d=e._w,u=t._x,h=t._y,g=t._z,x=t._w;return this._x=r*x+d*u+o*g-l*h,this._y=o*x+d*h+l*u-r*g,this._z=l*x+d*g+r*h-o*u,this._w=d*x-r*u-o*h-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,d=this._w;let u=d*e._w+r*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=r,this._y=o,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const M=1-t;return this._w=M*d+t*this._w,this._x=M*r+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const g=Math.sqrt(h),x=Math.atan2(g,u),v=Math.sin((1-t)*x)/g,y=Math.sin(t*x)/g;return this._w=d*v+this._w*y,this._x=r*v+this._x*y,this._y=o*v+this._y*y,this._z=l*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,r=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,d=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*d,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*d,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*d,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,d=e.y,u=e.z,h=e.w,g=2*(d*o-u*r),x=2*(u*t-l*o),v=2*(l*r-d*t);return this.x=t+h*g+d*v-u*x,this.y=r+h*x+u*g-l*v,this.z=o+h*v+l*x-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,d=t.x,u=t.y,h=t.z;return this.x=o*h-l*u,this.y=l*d-r*h,this.z=r*u-o*d,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new G,r0=new fs;class ba{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,_i):_i.fromBufferAttribute(l,d),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Dl.copy(r.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const o=e.children;for(let l=0,d=o.length;l<d;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Il.subVectors(this.max,ia),Gs.subVectors(e.a,ia),Ws.subVectors(e.b,ia),Xs.subVectors(e.c,ia),Cr.subVectors(Ws,Gs),Rr.subVectors(Xs,Ws),es.subVectors(Gs,Xs);let t=[0,-Cr.z,Cr.y,0,-Rr.z,Rr.y,0,-es.z,es.y,Cr.z,0,-Cr.x,Rr.z,0,-Rr.x,es.z,0,-es.x,-Cr.y,Cr.x,0,-Rr.y,Rr.x,0,-es.y,es.x,0];return!_d(t,Gs,Ws,Xs,Il)||(t=[1,0,0,0,1,0,0,0,1],!_d(t,Gs,Ws,Xs,Il))?!1:(Ul.crossVectors(Cr,Rr),t=[Ul.x,Ul.y,Ul.z],_d(t,Gs,Ws,Xs,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new G,new G,new G,new G,new G,new G,new G,new G],_i=new G,Dl=new ba,Gs=new G,Ws=new G,Xs=new G,Cr=new G,Rr=new G,es=new G,ia=new G,Il=new G,Ul=new G,ts=new G;function _d(s,e,t,r,o){for(let l=0,d=s.length-3;l<=d;l+=3){ts.fromArray(s,l);const u=o.x*Math.abs(ts.x)+o.y*Math.abs(ts.y)+o.z*Math.abs(ts.z),h=e.dot(ts),g=t.dot(ts),x=r.dot(ts);if(Math.max(-Math.max(h,g,x),Math.min(h,g,x))>u)return!1}return!0}const Zy=new ba,ra=new G,yd=new G;class Ac{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Zy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,d=e.length;l<d;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(ra,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(yd)),this.expandByPoint(ra.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new G,Sd=new G,kl=new G,Nr=new G,Md=new G,Ol=new G,Ed=new G;class Cc{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Sd.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,d=-this.direction.dot(kl),u=Nr.dot(this.direction),h=-Nr.dot(kl),g=Nr.lengthSq(),x=Math.abs(1-d*d);let v,y,M,E;if(x>0)if(v=d*h-u,y=d*u-h,E=l*x,v>=0)if(y>=-E)if(y<=E){const b=1/x;v*=b,y*=b,M=v*(v+d*y+2*u)+y*(d*v+y+2*h)+g}else y=l,v=Math.max(0,-(d*y+u)),M=-v*v+y*(y+2*h)+g;else y=-l,v=Math.max(0,-(d*y+u)),M=-v*v+y*(y+2*h)+g;else y<=-E?(v=Math.max(0,-(-d*l+u)),y=v>0?-l:Math.min(Math.max(-l,-h),l),M=-v*v+y*(y+2*h)+g):y<=E?(v=0,y=Math.min(Math.max(-l,-h),l),M=y*(y+2*h)+g):(v=Math.max(0,-(d*l+u)),y=v>0?l:Math.min(Math.max(-l,-h),l),M=-v*v+y*(y+2*h)+g);else y=d>0?-l:l,v=Math.max(0,-(d*y+u)),M=-v*v+y*(y+2*h)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Sd).addScaledVector(kl,y),M}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const r=qi.dot(this.direction),o=qi.dot(qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const d=Math.sqrt(l-o),u=r-d,h=r+d;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,d,u,h;const g=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,o=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,o=(e.min.x-y.x)*g),x>=0?(l=(e.min.y-y.y)*x,d=(e.max.y-y.y)*x):(l=(e.max.y-y.y)*x,d=(e.min.y-y.y)*x),r>d||l>o||((l>r||isNaN(r))&&(r=l),(d<o||isNaN(o))&&(o=d),v>=0?(u=(e.min.z-y.z)*v,h=(e.max.z-y.z)*v):(u=(e.max.z-y.z)*v,h=(e.min.z-y.z)*v),r>h||u>o)||((u>r||r!==r)&&(r=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,r,o,l){Md.subVectors(t,e),Ol.subVectors(r,e),Ed.crossVectors(Md,Ol);let d=this.direction.dot(Ed),u;if(d>0){if(o)return null;u=1}else if(d<0)u=-1,d=-d;else return null;Nr.subVectors(this.origin,e);const h=u*this.direction.dot(Ol.crossVectors(Nr,Ol));if(h<0)return null;const g=u*this.direction.dot(Md.cross(Nr));if(g<0||h+g>d)return null;const x=-u*Nr.dot(Ed);return x<0?null:this.at(x/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,r,o,l,d,u,h,g,x,v,y,M,E,b,S){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,d,u,h,g,x,v,y,M,E,b,S)}set(e,t,r,o,l,d,u,h,g,x,v,y,M,E,b,S){const m=this.elements;return m[0]=e,m[4]=t,m[8]=r,m[12]=o,m[1]=l,m[5]=d,m[9]=u,m[13]=h,m[2]=g,m[6]=x,m[10]=v,m[14]=y,m[3]=M,m[7]=E,m[11]=b,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),l=1/Ys.setFromMatrixColumn(e,1).length(),d=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*d,t[9]=r[9]*d,t[10]=r[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,d=Math.cos(r),u=Math.sin(r),h=Math.cos(o),g=Math.sin(o),x=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const y=d*x,M=d*v,E=u*x,b=u*v;t[0]=h*x,t[4]=-h*v,t[8]=g,t[1]=M+E*g,t[5]=y-b*g,t[9]=-u*h,t[2]=b-y*g,t[6]=E+M*g,t[10]=d*h}else if(e.order==="YXZ"){const y=h*x,M=h*v,E=g*x,b=g*v;t[0]=y+b*u,t[4]=E*u-M,t[8]=d*g,t[1]=d*v,t[5]=d*x,t[9]=-u,t[2]=M*u-E,t[6]=b+y*u,t[10]=d*h}else if(e.order==="ZXY"){const y=h*x,M=h*v,E=g*x,b=g*v;t[0]=y-b*u,t[4]=-d*v,t[8]=E+M*u,t[1]=M+E*u,t[5]=d*x,t[9]=b-y*u,t[2]=-d*g,t[6]=u,t[10]=d*h}else if(e.order==="ZYX"){const y=d*x,M=d*v,E=u*x,b=u*v;t[0]=h*x,t[4]=E*g-M,t[8]=y*g+b,t[1]=h*v,t[5]=b*g+y,t[9]=M*g-E,t[2]=-g,t[6]=u*h,t[10]=d*h}else if(e.order==="YZX"){const y=d*h,M=d*g,E=u*h,b=u*g;t[0]=h*x,t[4]=b-y*v,t[8]=E*v+M,t[1]=v,t[5]=d*x,t[9]=-u*x,t[2]=-g*x,t[6]=M*v+E,t[10]=y-b*v}else if(e.order==="XZY"){const y=d*h,M=d*g,E=u*h,b=u*g;t[0]=h*x,t[4]=-v,t[8]=g*x,t[1]=y*v+b,t[5]=d*x,t[9]=M*v-E,t[2]=E*v-M,t[6]=u*x,t[10]=b*v+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,Qy)}lookAt(e,t,r){const o=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Pr.crossVectors(r,Kn),Pr.lengthSq()===0&&(Math.abs(r.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Pr.crossVectors(r,Kn)),Pr.normalize(),Fl.crossVectors(Kn,Pr),o[0]=Pr.x,o[4]=Fl.x,o[8]=Kn.x,o[1]=Pr.y,o[5]=Fl.y,o[9]=Kn.y,o[2]=Pr.z,o[6]=Fl.z,o[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,d=r[0],u=r[4],h=r[8],g=r[12],x=r[1],v=r[5],y=r[9],M=r[13],E=r[2],b=r[6],S=r[10],m=r[14],A=r[3],N=r[7],w=r[11],D=r[15],U=o[0],I=o[4],z=o[8],C=o[12],R=o[1],B=o[5],Q=o[9],K=o[13],ae=o[2],j=o[6],ne=o[10],ue=o[14],V=o[3],he=o[7],le=o[11],F=o[15];return l[0]=d*U+u*R+h*ae+g*V,l[4]=d*I+u*B+h*j+g*he,l[8]=d*z+u*Q+h*ne+g*le,l[12]=d*C+u*K+h*ue+g*F,l[1]=x*U+v*R+y*ae+M*V,l[5]=x*I+v*B+y*j+M*he,l[9]=x*z+v*Q+y*ne+M*le,l[13]=x*C+v*K+y*ue+M*F,l[2]=E*U+b*R+S*ae+m*V,l[6]=E*I+b*B+S*j+m*he,l[10]=E*z+b*Q+S*ne+m*le,l[14]=E*C+b*K+S*ue+m*F,l[3]=A*U+N*R+w*ae+D*V,l[7]=A*I+N*B+w*j+D*he,l[11]=A*z+N*Q+w*ne+D*le,l[15]=A*C+N*K+w*ue+D*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],d=e[1],u=e[5],h=e[9],g=e[13],x=e[2],v=e[6],y=e[10],M=e[14],E=e[3],b=e[7],S=e[11],m=e[15];return E*(+l*h*v-o*g*v-l*u*y+r*g*y+o*u*M-r*h*M)+b*(+t*h*M-t*g*y+l*d*y-o*d*M+o*g*x-l*h*x)+S*(+t*g*v-t*u*M-l*d*v+r*d*M+l*u*x-r*g*x)+m*(-o*u*x-t*h*v+t*u*y+o*d*v-r*d*y+r*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8],v=e[9],y=e[10],M=e[11],E=e[12],b=e[13],S=e[14],m=e[15],A=v*S*g-b*y*g+b*h*M-u*S*M-v*h*m+u*y*m,N=E*y*g-x*S*g-E*h*M+d*S*M+x*h*m-d*y*m,w=x*b*g-E*v*g+E*u*M-d*b*M-x*u*m+d*v*m,D=E*v*h-x*b*h-E*u*y+d*b*y+x*u*S-d*v*S,U=t*A+r*N+o*w+l*D;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/U;return e[0]=A*I,e[1]=(b*y*l-v*S*l-b*o*M+r*S*M+v*o*m-r*y*m)*I,e[2]=(u*S*l-b*h*l+b*o*g-r*S*g-u*o*m+r*h*m)*I,e[3]=(v*h*l-u*y*l-v*o*g+r*y*g+u*o*M-r*h*M)*I,e[4]=N*I,e[5]=(x*S*l-E*y*l+E*o*M-t*S*M-x*o*m+t*y*m)*I,e[6]=(E*h*l-d*S*l-E*o*g+t*S*g+d*o*m-t*h*m)*I,e[7]=(d*y*l-x*h*l+x*o*g-t*y*g-d*o*M+t*h*M)*I,e[8]=w*I,e[9]=(E*v*l-x*b*l-E*r*M+t*b*M+x*r*m-t*v*m)*I,e[10]=(d*b*l-E*u*l+E*r*g-t*b*g-d*r*m+t*u*m)*I,e[11]=(x*u*l-d*v*l-x*r*g+t*v*g+d*r*M-t*u*M)*I,e[12]=D*I,e[13]=(x*b*o-E*v*o+E*r*y-t*b*y-x*r*S+t*v*S)*I,e[14]=(E*u*o-d*b*o-E*r*h+t*b*h+d*r*S-t*u*S)*I,e[15]=(d*v*o-x*u*o+x*r*h-t*v*h-d*r*y+t*u*y)*I,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,d=e.x,u=e.y,h=e.z,g=l*d,x=l*u;return this.set(g*d+r,g*u-o*h,g*h+o*u,0,g*u+o*h,x*u+r,x*h-o*d,0,g*h-o*u,x*h+o*d,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,d){return this.set(1,r,l,0,e,1,d,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,d=t._y,u=t._z,h=t._w,g=l+l,x=d+d,v=u+u,y=l*g,M=l*x,E=l*v,b=d*x,S=d*v,m=u*v,A=h*g,N=h*x,w=h*v,D=r.x,U=r.y,I=r.z;return o[0]=(1-(b+m))*D,o[1]=(M+w)*D,o[2]=(E-N)*D,o[3]=0,o[4]=(M-w)*U,o[5]=(1-(y+m))*U,o[6]=(S+A)*U,o[7]=0,o[8]=(E+N)*I,o[9]=(S-A)*I,o[10]=(1-(y+b))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ys.set(o[0],o[1],o[2]).length();const d=Ys.set(o[4],o[5],o[6]).length(),u=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],yi.copy(this);const g=1/l,x=1/d,v=1/u;return yi.elements[0]*=g,yi.elements[1]*=g,yi.elements[2]*=g,yi.elements[4]*=x,yi.elements[5]*=x,yi.elements[6]*=x,yi.elements[8]*=v,yi.elements[9]*=v,yi.elements[10]*=v,t.setFromRotationMatrix(yi),r.x=l,r.y=d,r.z=u,this}makePerspective(e,t,r,o,l,d,u=nr){const h=this.elements,g=2*l/(t-e),x=2*l/(r-o),v=(t+e)/(t-e),y=(r+o)/(r-o);let M,E;if(u===nr)M=-(d+l)/(d-l),E=-2*d*l/(d-l);else if(u===vc)M=-d/(d-l),E=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=g,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=x,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,d,u=nr){const h=this.elements,g=1/(t-e),x=1/(r-o),v=1/(d-l),y=(t+e)*g,M=(r+o)*x;let E,b;if(u===nr)E=(d+l)*v,b=-2*v;else if(u===vc)E=l*v,b=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*g,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=b,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ys=new G,yi=new Bt,Jy=new G(0,0,0),Qy=new G(1,1,1),Pr=new G,Fl=new G,Kn=new G,s0=new Bt,o0=new fs;class Ui{constructor(e=0,t=0,r=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],d=o[4],u=o[8],h=o[1],g=o[5],x=o[9],v=o[2],y=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(u,M),this._z=Math.atan2(h,g)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(vn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(u,M));break;case"XZY":this._z=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return s0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e1=0;const a0=new G,$s=new fs,Ki=new Bt,zl=new G,sa=new G,t1=new G,n1=new fs,l0=new G(1,0,0),c0=new G(0,1,0),u0=new G(0,0,1),d0={type:"added"},i1={type:"removed"},qs={type:"childadded",child:null},wd={type:"childremoved",child:null};class cn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new G,t=new Ui,r=new fs,o=new G(1,1,1);function l(){r.setFromEuler(t,!1)}function d(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,t){return a0.copy(e).applyQuaternion(this.quaternion),this.position.add(a0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?zl.copy(e):zl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(sa,zl,this.up):Ki.lookAt(zl,sa,this.up),this.quaternion.setFromRotationMatrix(Ki),o&&(Ki.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(Ki),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i1),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const d=this.children[r].getObjectByProperty(e,t);if(d!==void 0)return d}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,t1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,n1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let g=0,x=h.length;g<x;g++){const v=h[g];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,g=this.material.length;h<g;h++)u.push(l(e.materials,this.material[h]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(l(e.animations,h))}}if(t){const u=d(e.geometries),h=d(e.materials),g=d(e.textures),x=d(e.images),v=d(e.shapes),y=d(e.skeletons),M=d(e.animations),E=d(e.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function d(u){const h=[];for(const g in u){const x=u[g];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}cn.DEFAULT_UP=new G(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new G,Zi=new G,bd=new G,Ji=new G,Ks=new G,Zs=new G,h0=new G,Td=new G,Ad=new G,Cd=new G,Rd=new Jt,Nd=new Jt,Pd=new Jt;class ci{constructor(e=new G,t=new G,r=new G){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),Zi.subVectors(r,t),bd.subVectors(e,t);const d=Si.dot(Si),u=Si.dot(Zi),h=Si.dot(bd),g=Zi.dot(Zi),x=Zi.dot(bd),v=d*g-u*u;if(v===0)return l.set(0,0,0),null;const y=1/v,M=(g*h-u*x)*y,E=(d*x-u*h)*y;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,r,o,l,d,u,h){return this.getBarycoord(e,t,r,o,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Ji.x),h.addScaledVector(d,Ji.y),h.addScaledVector(u,Ji.z),h)}static getInterpolatedAttribute(e,t,r,o,l,d){return Rd.setScalar(0),Nd.setScalar(0),Pd.setScalar(0),Rd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,r),Pd.fromBufferAttribute(e,o),d.setScalar(0),d.addScaledVector(Rd,l.x),d.addScaledVector(Nd,l.y),d.addScaledVector(Pd,l.z),d}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),Zi.subVectors(e,t),Si.cross(Zi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Si.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let d,u;Ks.subVectors(o,r),Zs.subVectors(l,r),Td.subVectors(e,r);const h=Ks.dot(Td),g=Zs.dot(Td);if(h<=0&&g<=0)return t.copy(r);Ad.subVectors(e,o);const x=Ks.dot(Ad),v=Zs.dot(Ad);if(x>=0&&v<=x)return t.copy(o);const y=h*v-x*g;if(y<=0&&h>=0&&x<=0)return d=h/(h-x),t.copy(r).addScaledVector(Ks,d);Cd.subVectors(e,l);const M=Ks.dot(Cd),E=Zs.dot(Cd);if(E>=0&&M<=E)return t.copy(l);const b=M*g-h*E;if(b<=0&&g>=0&&E<=0)return u=g/(g-E),t.copy(r).addScaledVector(Zs,u);const S=x*E-M*v;if(S<=0&&v-x>=0&&M-E>=0)return h0.subVectors(l,o),u=(v-x)/(v-x+(M-E)),t.copy(o).addScaledVector(h0,u);const m=1/(S+b+y);return d=b*m,u=y*m,t.copy(r).addScaledVector(Ks,d).addScaledVector(Zs,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Lr={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function Ld(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=By(e,1),t=vn(t,0,1),r=vn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,d=2*r-l;this.r=Ld(d,l,e+1/3),this.g=Ld(d,l,e),this.b=Ld(d,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=o[1],u=o[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(d===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=Vg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,d=Math.max(r,o,l),u=Math.min(r,o,l);let h,g;const x=(u+d)/2;if(u===d)h=0,g=0;else{const v=d-u;switch(g=x<=.5?v/(d+u):v/(2-d-u),d){case r:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-r)/v+2;break;case l:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=g,e.l=x,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ai){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Lr),this.setHSL(Lr.h+e,Lr.s+t,Lr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Lr),e.getHSL(Bl);const r=md(Lr.h,Bl.h,t),o=md(Lr.s,Bl.s,t),l=md(Lr.l,Bl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=Vg;let r1=0;class xs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=rr(),this.name="",this.blending=uo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Jd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(r.blending=this.blending),this.side!==Fr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zd&&(r.blendSrc=this.blendSrc),this.blendDst!==Jd&&(r.blendDst=this.blendDst),this.blendEquation!==as&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const d=[];for(const u in l){const h=l[u];delete h.metadata,d.push(h)}return d}if(t){const l=o(e.textures),d=o(e.images);l.length>0&&(r.textures=l),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ir extends xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new G,jl=new Re;class wi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=kh,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)jl.fromBufferAttribute(this,t),jl.applyMatrix3(e),this.setXY(t,jl.x,jl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Di(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=kt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kh&&(e.usage=this.usage),e}}class Gg extends wi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Wg extends wi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class nn extends wi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let s1=0;const oi=new Bt,Dd=new cn,Js=new G,Zn=new ba,oa=new ba,mn=new G;class An extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Wg:Gg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ft().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,r){return oi.makeTranslation(e,t,r),this.applyMatrix4(oi),this}scale(e,t,r){return oi.makeScale(e,t,r),this.applyMatrix4(oi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const d=e[o];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new nn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Zn.setFromBufferAttribute(l),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ac);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const r=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let l=0,d=t.length;l<d;l++){const u=t[l];oa.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(Zn.min,oa.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,oa.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(oa.min),Zn.expandByPoint(oa.max))}Zn.getCenter(r);let o=0;for(let l=0,d=e.count;l<d;l++)mn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(mn));if(t)for(let l=0,d=t.length;l<d;l++){const u=t[l],h=this.morphTargetsRelative;for(let g=0,x=u.count;g<x;g++)mn.fromBufferAttribute(u,g),h&&(Js.fromBufferAttribute(e,g),mn.add(Js)),o=Math.max(o,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),u=[],h=[];for(let z=0;z<r.count;z++)u[z]=new G,h[z]=new G;const g=new G,x=new G,v=new G,y=new Re,M=new Re,E=new Re,b=new G,S=new G;function m(z,C,R){g.fromBufferAttribute(r,z),x.fromBufferAttribute(r,C),v.fromBufferAttribute(r,R),y.fromBufferAttribute(l,z),M.fromBufferAttribute(l,C),E.fromBufferAttribute(l,R),x.sub(g),v.sub(g),M.sub(y),E.sub(y);const B=1/(M.x*E.y-E.x*M.y);isFinite(B)&&(b.copy(x).multiplyScalar(E.y).addScaledVector(v,-M.y).multiplyScalar(B),S.copy(v).multiplyScalar(M.x).addScaledVector(x,-E.x).multiplyScalar(B),u[z].add(b),u[C].add(b),u[R].add(b),h[z].add(S),h[C].add(S),h[R].add(S))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,C=A.length;z<C;++z){const R=A[z],B=R.start,Q=R.count;for(let K=B,ae=B+Q;K<ae;K+=3)m(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const N=new G,w=new G,D=new G,U=new G;function I(z){D.fromBufferAttribute(o,z),U.copy(D);const C=u[z];N.copy(C),N.sub(D.multiplyScalar(D.dot(C))).normalize(),w.crossVectors(U,C);const B=w.dot(h[z])<0?-1:1;d.setXYZW(z,N.x,N.y,N.z,B)}for(let z=0,C=A.length;z<C;++z){const R=A[z],B=R.start,Q=R.count;for(let K=B,ae=B+Q;K<ae;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const o=new G,l=new G,d=new G,u=new G,h=new G,g=new G,x=new G,v=new G;if(e)for(let y=0,M=e.count;y<M;y+=3){const E=e.getX(y+0),b=e.getX(y+1),S=e.getX(y+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,b),d.fromBufferAttribute(t,S),x.subVectors(d,l),v.subVectors(o,l),x.cross(v),u.fromBufferAttribute(r,E),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.add(x),h.add(x),g.add(x),r.setXYZ(E,u.x,u.y,u.z),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,M=t.count;y<M;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),d.fromBufferAttribute(t,y+2),x.subVectors(d,l),v.subVectors(o,l),x.cross(v),r.setXYZ(y+0,x.x,x.y,x.z),r.setXYZ(y+1,x.x,x.y,x.z),r.setXYZ(y+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(u,h){const g=u.array,x=u.itemSize,v=u.normalized,y=new g.constructor(h.length*x);let M=0,E=0;for(let b=0,S=h.length;b<S;b++){u.isInterleavedBufferAttribute?M=h[b]*u.data.stride+u.offset:M=h[b]*x;for(let m=0;m<x;m++)y[E++]=g[M++]}return new wi(y,x,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,r=this.index.array,o=this.attributes;for(const u in o){const h=o[u],g=e(h,r);t.setAttribute(u,g)}const l=this.morphAttributes;for(const u in l){const h=[],g=l[u];for(let x=0,v=g.length;x<v;x++){const y=g[x],M=e(y,r);h.push(M)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,h=d.length;u<h;u++){const g=d[u];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const g in h)h[g]!==void 0&&(e[g]=h[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const g=r[h];e.data.attributes[h]=g.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const g=this.morphAttributes[h],x=[];for(let v=0,y=g.length;v<y;v++){const M=g[v];x.push(M.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(t))}const l=e.morphAttributes;for(const g in l){const x=[],v=l[g];for(let y=0,M=v.length;y<M;y++)x.push(v[y].clone(t));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,x=d.length;g<x;g++){const v=d[g];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const f0=new Bt,ns=new Cc,Hl=new Ac,p0=new G,Vl=new G,Gl=new G,Wl=new G,Id=new G,Xl=new G,m0=new G,Yl=new G;class pt extends cn{constructor(e=new An,t=new ir){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,d=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){Xl.set(0,0,0);for(let h=0,g=l.length;h<g;h++){const x=u[h],v=l[h];x!==0&&(Id.fromBufferAttribute(v,e),d?Xl.addScaledVector(Id,x):Xl.addScaledVector(Id.sub(t),x))}t.add(Xl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Hl.copy(r.boundingSphere),Hl.applyMatrix4(l),ns.copy(e.ray).recast(e.near),!(Hl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Hl,p0)===null||ns.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(f0.copy(l).invert(),ns.copy(e.ray).applyMatrix4(f0),!(r.boundingBox!==null&&ns.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,r){let o;const l=this.geometry,d=this.material,u=l.index,h=l.attributes.position,g=l.attributes.uv,x=l.attributes.uv1,v=l.attributes.normal,y=l.groups,M=l.drawRange;if(u!==null)if(Array.isArray(d))for(let E=0,b=y.length;E<b;E++){const S=y[E],m=d[S.materialIndex],A=Math.max(S.start,M.start),N=Math.min(u.count,Math.min(S.start+S.count,M.start+M.count));for(let w=A,D=N;w<D;w+=3){const U=u.getX(w),I=u.getX(w+1),z=u.getX(w+2);o=$l(this,m,e,r,g,x,v,U,I,z),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),b=Math.min(u.count,M.start+M.count);for(let S=E,m=b;S<m;S+=3){const A=u.getX(S),N=u.getX(S+1),w=u.getX(S+2);o=$l(this,d,e,r,g,x,v,A,N,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(d))for(let E=0,b=y.length;E<b;E++){const S=y[E],m=d[S.materialIndex],A=Math.max(S.start,M.start),N=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let w=A,D=N;w<D;w+=3){const U=w,I=w+1,z=w+2;o=$l(this,m,e,r,g,x,v,U,I,z),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),b=Math.min(h.count,M.start+M.count);for(let S=E,m=b;S<m;S+=3){const A=S,N=S+1,w=S+2;o=$l(this,d,e,r,g,x,v,A,N,w),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function o1(s,e,t,r,o,l,d,u){let h;if(e.side===Wn?h=r.intersectTriangle(d,l,o,!0,u):h=r.intersectTriangle(o,l,d,e.side===Fr,u),h===null)return null;Yl.copy(u),Yl.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo(Yl);return g<t.near||g>t.far?null:{distance:g,point:Yl.clone(),object:s}}function $l(s,e,t,r,o,l,d,u,h,g){s.getVertexPosition(u,Vl),s.getVertexPosition(h,Gl),s.getVertexPosition(g,Wl);const x=o1(s,e,t,r,Vl,Gl,Wl,m0);if(x){const v=new G;ci.getBarycoord(m0,Vl,Gl,Wl,v),o&&(x.uv=ci.getInterpolatedAttribute(o,u,h,g,v,new Re)),l&&(x.uv1=ci.getInterpolatedAttribute(l,u,h,g,v,new Re)),d&&(x.normal=ci.getInterpolatedAttribute(d,u,h,g,v,new G),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const y={a:u,b:h,c:g,normal:new G,materialIndex:0};ci.getNormal(Vl,Gl,Wl,y.normal),x.face=y,x.barycoord=v}return x}class Gt extends An{constructor(e=1,t=1,r=1,o=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:d};const u=this;o=Math.floor(o),l=Math.floor(l),d=Math.floor(d);const h=[],g=[],x=[],v=[];let y=0,M=0;E("z","y","x",-1,-1,r,t,e,d,l,0),E("z","y","x",1,-1,r,t,-e,d,l,1),E("x","z","y",1,1,e,r,t,o,d,2),E("x","z","y",1,-1,e,r,-t,o,d,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(v,2));function E(b,S,m,A,N,w,D,U,I,z,C){const R=w/I,B=D/z,Q=w/2,K=D/2,ae=U/2,j=I+1,ne=z+1;let ue=0,V=0;const he=new G;for(let le=0;le<ne;le++){const F=le*B-K;for(let oe=0;oe<j;oe++){const Ne=oe*R-Q;he[b]=Ne*A,he[S]=F*N,he[m]=ae,g.push(he.x,he.y,he.z),he[b]=0,he[S]=0,he[m]=U>0?1:-1,x.push(he.x,he.y,he.z),v.push(oe/I),v.push(1-le/z),ue+=1}}for(let le=0;le<z;le++)for(let F=0;F<I;F++){const oe=y+F+j*le,Ne=y+F+j*(le+1),J=y+(F+1)+j*(le+1),de=y+(F+1)+j*le;h.push(oe,Ne,de),h.push(Ne,J,de),V+=6}u.addGroup(M,V,C),M+=V,y+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Dn(s){const e={};for(let t=0;t<s.length;t++){const r=yo(s[t]);for(const o in r)e[o]=r[o]}return e}function a1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const l1={clone:yo,merge:Dn};var c1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zr extends xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?t.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[o]={type:"m4",value:d.toArray()}:t.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Yg extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new G,g0=new Re,x0=new Re;class li extends Yg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oh*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,g0,x0),t.subVectors(x0,g0)}setViewOffset(e,t,r,o,l,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,g=d.fullHeight;l+=d.offsetX*o/h,t-=d.offsetY*r/g,o*=d.width/h,r*=d.height/g}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,eo=1;class d1 extends cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(Qs,eo,e,t);o.layers=this.layers,this.add(o);const l=new li(Qs,eo,e,t);l.layers=this.layers,this.add(l);const d=new li(Qs,eo,e,t);d.layers=this.layers,this.add(d);const u=new li(Qs,eo,e,t);u.layers=this.layers,this.add(u);const h=new li(Qs,eo,e,t);h.layers=this.layers,this.add(h);const g=new li(Qs,eo,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,d,u,h]=t;for(const g of t)this.remove(g);if(e===nr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,h,g,x]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,d),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,x),e.setRenderTarget(v,y,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class $g extends In{constructor(e,t,r,o,l,d,u,h,g,x){e=e!==void 0?e:[],t=t!==void 0?t:go,super(e,t,r,o,l,d,u,h,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class h1 extends hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new $g(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Gt(5,5,5),l=new zr({name:"CubemapFromEquirect",uniforms:yo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:kr});l.uniforms.tEquirect.value=t;const d=new pt(o,l),u=t.minFilter;return t.minFilter===us&&(t.minFilter=Ii),new d1(1,10,this).update(e,d),t.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,r,o);e.setRenderTarget(l)}}const Ud=new G,f1=new G,p1=new ft;class Ir{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ud.subVectors(r,t).cross(f1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ud),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||p1.getNormalMatrix(e),o=this.coplanarPoint(Ud).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new Ac,ql=new G;class nf{constructor(e=new Ir,t=new Ir,r=new Ir,o=new Ir,l=new Ir,d=new Ir){this.planes=[e,t,r,o,l,d]}set(e,t,r,o,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(l),u[5].copy(d),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=nr){const r=this.planes,o=e.elements,l=o[0],d=o[1],u=o[2],h=o[3],g=o[4],x=o[5],v=o[6],y=o[7],M=o[8],E=o[9],b=o[10],S=o[11],m=o[12],A=o[13],N=o[14],w=o[15];if(r[0].setComponents(h-l,y-g,S-M,w-m).normalize(),r[1].setComponents(h+l,y+g,S+M,w+m).normalize(),r[2].setComponents(h+d,y+x,S+E,w+A).normalize(),r[3].setComponents(h-d,y-x,S-E,w-A).normalize(),r[4].setComponents(h-u,y-v,S-b,w-N).normalize(),t===nr)r[5].setComponents(h+u,y+v,S+b,w+N).normalize();else if(t===vc)r[5].setComponents(u,v,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ql.x=o.normal.x>0?e.max.x:e.min.x,ql.y=o.normal.y>0?e.max.y:e.min.y,ql.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qg(){let s=null,e=!1,t=null,r=null;function o(l,d){t(l,d),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function m1(s){const e=new WeakMap;function t(u,h){const g=u.array,x=u.usage,v=g.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,g,x),u.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)u.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,h,g){const x=h.array,v=h.updateRanges;if(s.bindBuffer(g,u),v.length===0)s.bufferSubData(g,0,x);else{v.sort((M,E)=>M.start-E.start);let y=0;for(let M=1;M<v.length;M++){const E=v[y],b=v[M];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++y,v[y]=b)}v.length=y+1;for(let M=0,E=v.length;M<E;M++){const b=v[M];s.bufferSubData(g,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(s.deleteBuffer(h.buffer),e.delete(u))}function d(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const x=e.get(u);(!x||x.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const g=e.get(u);if(g===void 0)e.set(u,t(u,h));else if(g.version<u.version){if(g.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,u,h),g.version=u.version}}return{get:o,remove:l,update:d}}class ps extends An{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,d=t/2,u=Math.floor(r),h=Math.floor(o),g=u+1,x=h+1,v=e/u,y=t/h,M=[],E=[],b=[],S=[];for(let m=0;m<x;m++){const A=m*y-d;for(let N=0;N<g;N++){const w=N*v-l;E.push(w,-A,0),b.push(0,0,1),S.push(N/u),S.push(1-m/h)}}for(let m=0;m<h;m++)for(let A=0;A<u;A++){const N=A+g*m,w=A+g*(m+1),D=A+1+g*(m+1),U=A+1+g*m;M.push(N,w,U),M.push(w,D,U)}this.setIndex(M),this.setAttribute("position",new nn(E,3)),this.setAttribute("normal",new nn(b,3)),this.setAttribute("uv",new nn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}var g1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,v1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,E1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,R1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,N1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,z1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,B1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,j1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,H1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,rS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_S=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ES=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,NS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,LS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,US=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,FS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,WS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$S=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,JS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,oM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,MM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,EM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,TM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,CM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,NM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,LM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,IM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,FM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,BM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,WM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,YM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$M=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:g1,alphahash_pars_fragment:x1,alphamap_fragment:v1,alphamap_pars_fragment:_1,alphatest_fragment:y1,alphatest_pars_fragment:S1,aomap_fragment:M1,aomap_pars_fragment:E1,batching_pars_vertex:w1,batching_vertex:b1,begin_vertex:T1,beginnormal_vertex:A1,bsdfs:C1,iridescence_fragment:R1,bumpmap_pars_fragment:N1,clipping_planes_fragment:P1,clipping_planes_pars_fragment:L1,clipping_planes_pars_vertex:D1,clipping_planes_vertex:I1,color_fragment:U1,color_pars_fragment:k1,color_pars_vertex:O1,color_vertex:F1,common:z1,cube_uv_reflection_fragment:B1,defaultnormal_vertex:j1,displacementmap_pars_vertex:H1,displacementmap_vertex:V1,emissivemap_fragment:G1,emissivemap_pars_fragment:W1,colorspace_fragment:X1,colorspace_pars_fragment:Y1,envmap_fragment:$1,envmap_common_pars_fragment:q1,envmap_pars_fragment:K1,envmap_pars_vertex:Z1,envmap_physical_pars_fragment:lS,envmap_vertex:J1,fog_vertex:Q1,fog_pars_vertex:eS,fog_fragment:tS,fog_pars_fragment:nS,gradientmap_pars_fragment:iS,lightmap_pars_fragment:rS,lights_lambert_fragment:sS,lights_lambert_pars_fragment:oS,lights_pars_begin:aS,lights_toon_fragment:cS,lights_toon_pars_fragment:uS,lights_phong_fragment:dS,lights_phong_pars_fragment:hS,lights_physical_fragment:fS,lights_physical_pars_fragment:pS,lights_fragment_begin:mS,lights_fragment_maps:gS,lights_fragment_end:xS,logdepthbuf_fragment:vS,logdepthbuf_pars_fragment:_S,logdepthbuf_pars_vertex:yS,logdepthbuf_vertex:SS,map_fragment:MS,map_pars_fragment:ES,map_particle_fragment:wS,map_particle_pars_fragment:bS,metalnessmap_fragment:TS,metalnessmap_pars_fragment:AS,morphinstance_vertex:CS,morphcolor_vertex:RS,morphnormal_vertex:NS,morphtarget_pars_vertex:PS,morphtarget_vertex:LS,normal_fragment_begin:DS,normal_fragment_maps:IS,normal_pars_fragment:US,normal_pars_vertex:kS,normal_vertex:OS,normalmap_pars_fragment:FS,clearcoat_normal_fragment_begin:zS,clearcoat_normal_fragment_maps:BS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:HS,opaque_fragment:VS,packing:GS,premultiplied_alpha_fragment:WS,project_vertex:XS,dithering_fragment:YS,dithering_pars_fragment:$S,roughnessmap_fragment:qS,roughnessmap_pars_fragment:KS,shadowmap_pars_fragment:ZS,shadowmap_pars_vertex:JS,shadowmap_vertex:QS,shadowmask_pars_fragment:eM,skinbase_vertex:tM,skinning_pars_vertex:nM,skinning_vertex:iM,skinnormal_vertex:rM,specularmap_fragment:sM,specularmap_pars_fragment:oM,tonemapping_fragment:aM,tonemapping_pars_fragment:lM,transmission_fragment:cM,transmission_pars_fragment:uM,uv_pars_fragment:dM,uv_pars_vertex:hM,uv_vertex:fM,worldpos_vertex:pM,background_vert:mM,background_frag:gM,backgroundCube_vert:xM,backgroundCube_frag:vM,cube_vert:_M,cube_frag:yM,depth_vert:SM,depth_frag:MM,distanceRGBA_vert:EM,distanceRGBA_frag:wM,equirect_vert:bM,equirect_frag:TM,linedashed_vert:AM,linedashed_frag:CM,meshbasic_vert:RM,meshbasic_frag:NM,meshlambert_vert:PM,meshlambert_frag:LM,meshmatcap_vert:DM,meshmatcap_frag:IM,meshnormal_vert:UM,meshnormal_frag:kM,meshphong_vert:OM,meshphong_frag:FM,meshphysical_vert:zM,meshphysical_frag:BM,meshtoon_vert:jM,meshtoon_frag:HM,points_vert:VM,points_frag:GM,shadow_vert:WM,shadow_frag:XM,sprite_vert:YM,sprite_frag:$M},Ie={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Dn([Ie.points,Ie.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Dn([Ie.common,Ie.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Dn([Ie.sprite,Ie.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Dn([Ie.lights,Ie.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Pi.physical={uniforms:Dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Kl={r:0,b:0,g:0},rs=new Ui,qM=new Bt;function KM(s,e,t,r,o,l,d){const u=new _t(0);let h=l===!0?0:1,g,x,v=null,y=0,M=null;function E(A){let N=A.isScene===!0?A.background:null;return N&&N.isTexture&&(N=(A.backgroundBlurriness>0?t:e).get(N)),N}function b(A){let N=!1;const w=E(A);w===null?m(u,h):w&&w.isColor&&(m(w,1),N=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?r.buffers.color.setClear(0,0,0,1,d):D==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(A,N){const w=E(N);w&&(w.isCubeTexture||w.mapping===bc)?(x===void 0&&(x=new pt(new Gt(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:yo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(D,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),rs.copy(N.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),x.material.uniforms.envMap.value=w,x.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(qM.makeRotationFromEuler(rs)),x.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,(v!==w||y!==w.version||M!==s.toneMapping)&&(x.material.needsUpdate=!0,v=w,y=w.version,M=s.toneMapping),x.layers.enableAll(),A.unshift(x,x.geometry,x.material,0,0,null)):w&&w.isTexture&&(g===void 0&&(g=new pt(new ps(2,2),new zr({name:"BackgroundMaterial",uniforms:yo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=w,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),g.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||y!==w.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,v=w,y=w.version,M=s.toneMapping),g.layers.enableAll(),A.unshift(g,g.geometry,g.material,0,0,null))}function m(A,N){A.getRGB(Kl,Xg(s)),r.buffers.color.setClear(Kl.r,Kl.g,Kl.b,N,d)}return{getClearColor:function(){return u},setClearColor:function(A,N=1){u.set(A),h=N,m(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(A){h=A,m(u,h)},render:b,addToRenderList:S}}function ZM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,d=!1;function u(R,B,Q,K,ae){let j=!1;const ne=v(K,Q,B);l!==ne&&(l=ne,g(l.object)),j=M(R,K,Q,ae),j&&E(R,K,Q,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,w(R,B,Q,K),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function h(){return s.createVertexArray()}function g(R){return s.bindVertexArray(R)}function x(R){return s.deleteVertexArray(R)}function v(R,B,Q){const K=Q.wireframe===!0;let ae=r[R.id];ae===void 0&&(ae={},r[R.id]=ae);let j=ae[B.id];j===void 0&&(j={},ae[B.id]=j);let ne=j[K];return ne===void 0&&(ne=y(h()),j[K]=ne),ne}function y(R){const B=[],Q=[],K=[];for(let ae=0;ae<t;ae++)B[ae]=0,Q[ae]=0,K[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Q,attributeDivisors:K,object:R,attributes:{},index:null}}function M(R,B,Q,K){const ae=l.attributes,j=B.attributes;let ne=0;const ue=Q.getAttributes();for(const V in ue)if(ue[V].location>=0){const le=ae[V];let F=j[V];if(F===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(F=R.instanceColor)),le===void 0||le.attribute!==F||F&&le.data!==F.data)return!0;ne++}return l.attributesNum!==ne||l.index!==K}function E(R,B,Q,K){const ae={},j=B.attributes;let ne=0;const ue=Q.getAttributes();for(const V in ue)if(ue[V].location>=0){let le=j[V];le===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(le=R.instanceColor));const F={};F.attribute=le,le&&le.data&&(F.data=le.data),ae[V]=F,ne++}l.attributes=ae,l.attributesNum=ne,l.index=K}function b(){const R=l.newAttributes;for(let B=0,Q=R.length;B<Q;B++)R[B]=0}function S(R){m(R,0)}function m(R,B){const Q=l.newAttributes,K=l.enabledAttributes,ae=l.attributeDivisors;Q[R]=1,K[R]===0&&(s.enableVertexAttribArray(R),K[R]=1),ae[R]!==B&&(s.vertexAttribDivisor(R,B),ae[R]=B)}function A(){const R=l.newAttributes,B=l.enabledAttributes;for(let Q=0,K=B.length;Q<K;Q++)B[Q]!==R[Q]&&(s.disableVertexAttribArray(Q),B[Q]=0)}function N(R,B,Q,K,ae,j,ne){ne===!0?s.vertexAttribIPointer(R,B,Q,ae,j):s.vertexAttribPointer(R,B,Q,K,ae,j)}function w(R,B,Q,K){b();const ae=K.attributes,j=Q.getAttributes(),ne=B.defaultAttributeValues;for(const ue in j){const V=j[ue];if(V.location>=0){let he=ae[ue];if(he===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),he!==void 0){const le=he.normalized,F=he.itemSize,oe=e.get(he);if(oe===void 0)continue;const Ne=oe.buffer,J=oe.type,de=oe.bytesPerElement,ge=J===s.INT||J===s.UNSIGNED_INT||he.gpuType===qh;if(he.isInterleavedBufferAttribute){const fe=he.data,Ae=fe.stride,be=he.offset;if(fe.isInstancedInterleavedBuffer){for(let We=0;We<V.locationSize;We++)m(V.location+We,fe.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let We=0;We<V.locationSize;We++)S(V.location+We);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let We=0;We<V.locationSize;We++)N(V.location+We,F/V.locationSize,J,le,Ae*de,(be+F/V.locationSize*We)*de,ge)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe,he.meshPerAttribute);R.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<V.locationSize;fe++)S(V.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let fe=0;fe<V.locationSize;fe++)N(V.location+fe,F/V.locationSize,J,le,F*de,F/V.locationSize*fe*de,ge)}}else if(ne!==void 0){const le=ne[ue];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(V.location,le);break;case 3:s.vertexAttrib3fv(V.location,le);break;case 4:s.vertexAttrib4fv(V.location,le);break;default:s.vertexAttrib1fv(V.location,le)}}}}A()}function D(){z();for(const R in r){const B=r[R];for(const Q in B){const K=B[Q];for(const ae in K)x(K[ae].object),delete K[ae];delete B[Q]}delete r[R]}}function U(R){if(r[R.id]===void 0)return;const B=r[R.id];for(const Q in B){const K=B[Q];for(const ae in K)x(K[ae].object),delete K[ae];delete B[Q]}delete r[R.id]}function I(R){for(const B in r){const Q=r[B];if(Q[R.id]===void 0)continue;const K=Q[R.id];for(const ae in K)x(K[ae].object),delete K[ae];delete Q[R.id]}}function z(){C(),d=!0,l!==o&&(l=o,g(l.object))}function C(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:z,resetDefaultState:C,dispose:D,releaseStatesOfGeometry:U,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:S,disableUnusedAttributes:A}}function JM(s,e,t){let r;function o(g){r=g}function l(g,x){s.drawArrays(r,g,x),t.update(x,r,1)}function d(g,x,v){v!==0&&(s.drawArraysInstanced(r,g,x,v),t.update(x,r,v))}function u(g,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,x,0,v);let M=0;for(let E=0;E<v;E++)M+=x[E];t.update(M,r,1)}function h(g,x,v,y){if(v===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)d(g[E],x[E],y[E]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,x,0,y,0,v);let E=0;for(let b=0;b<v;b++)E+=x[b]*y[b];t.update(E,r,1)}}this.setMode=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function QM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(I){return!(I!==Mi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(I){const z=I===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==or&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==tr&&!z)}function h(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const x=h(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const v=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=E>0,U=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:d,textureTypeReadable:u,precision:g,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:A,maxVaryings:N,maxFragmentUniforms:w,vertexTextures:D,maxSamples:U}}function eE(s){const e=this;let t=null,r=0,o=!1,l=!1;const d=new Ir,u=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const M=v.length!==0||y||r!==0||o;return o=y,r=v.length,M},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,y){t=x(v,y,0)},this.setState=function(v,y,M){const E=v.clippingPlanes,b=v.clipIntersection,S=v.clipShadows,m=s.get(v);if(!o||E===null||E.length===0||l&&!S)l?x(null):g();else{const A=l?0:r,N=A*4;let w=m.clippingState||null;h.value=w,w=x(E,y,N,M);for(let D=0;D!==N;++D)w[D]=t[D];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function g(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(v,y,M,E){const b=v!==null?v.length:0;let S=null;if(b!==0){if(S=h.value,E!==!0||S===null){const m=M+b*4,A=y.matrixWorldInverse;u.getNormalMatrix(A),(S===null||S.length<m)&&(S=new Float32Array(m));for(let N=0,w=M;N!==b;++N,w+=4)d.copy(v[N]).applyMatrix4(A,u),d.normal.toArray(S,w),S[w+3]=d.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,S}}function tE(s){let e=new WeakMap;function t(d,u){return u===oh?d.mapping=go:u===ah&&(d.mapping=xo),d}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===oh||u===ah)if(e.has(d)){const h=e.get(d).texture;return t(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const g=new h1(h.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",o),t(g.texture,d.mapping)}else return null}}return d}function o(d){const u=d.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Kg extends Yg{constructor(e=-1,t=1,r=1,o=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,d=r+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,d=l+g*this.view.width,u-=x*this.view.offsetY,h=u-x*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,v0=[.125,.215,.35,.446,.526,.582],ls=20,kd=new Kg,_0=new _t;let Od=null,Fd=0,zd=0,Bd=!1;const os=(1+Math.sqrt(5))/2,to=1/os,y0=[new G(-os,to,0),new G(os,to,0),new G(-to,0,os),new G(to,0,os),new G(0,os,-to),new G(0,os,to),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class S0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Od=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Od,Fd,zd),this._renderer.xr.enabled=Bd,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Od=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:wa,format:Mi,colorSpace:Eo,depthBuffer:!1},o=M0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nE(l)),this._blurMaterial=iE(l,e,t)}return o}_compileMaterial(e){const t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,kd)}_sceneToCubeUV(e,t,r,o){const u=new li(90,1,t,r),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,v=x.autoClear,y=x.toneMapping;x.getClearColor(_0),x.toneMapping=Or,x.autoClear=!1;const M=new ir({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),E=new pt(new Gt,M);let b=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,b=!0):(M.color.copy(_0),b=!0);for(let m=0;m<6;m++){const A=m%3;A===0?(u.up.set(0,h[m],0),u.lookAt(g[m],0,0)):A===1?(u.up.set(0,0,h[m]),u.lookAt(0,g[m],0)):(u.up.set(0,h[m],0),u.lookAt(0,0,g[m]));const N=this._cubeSize;Zl(o,A*N,m>2?N:0,N,N),x.setRenderTarget(o),b&&x.render(E,u),x.render(e,u)}E.geometry.dispose(),E.material.dispose(),x.toneMapping=y,x.autoClear=v,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===go||e.mapping===xo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());const l=o?this._cubemapMaterial:this._equirectMaterial,d=new pt(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;Zl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(d,kd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=y0[(o-l-1)%y0.length];this._blur(e,l-1,l,d,u)}t.autoClear=r}_blur(e,t,r,o,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,t,r,o,"latitudinal",l),this._halfBlur(d,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,d,u){const h=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,v=new pt(this._lodPlanes[o],g),y=g.uniforms,M=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*ls-1),b=l/E,S=isFinite(l)?1+Math.floor(x*b):ls;S>ls&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${ls}`);const m=[];let A=0;for(let I=0;I<ls;++I){const z=I/b,C=Math.exp(-z*z/2);m.push(C),I===0?A+=C:I<S&&(A+=2*C)}for(let I=0;I<m.length;I++)m[I]=m[I]/A;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=m,y.latitudinal.value=d==="latitudinal",u&&(y.poleAxis.value=u);const{_lodMax:N}=this;y.dTheta.value=E,y.mipInt.value=N-r;const w=this._sizeLods[o],D=3*w*(o>N-ao?o-N+ao:0),U=4*(this._cubeSize-w);Zl(t,D,U,3*w,2*w),h.setRenderTarget(t),h.render(v,kd)}}function nE(s){const e=[],t=[],r=[];let o=s;const l=s-ao+1+v0.length;for(let d=0;d<l;d++){const u=Math.pow(2,o);t.push(u);let h=1/u;d>s-ao?h=v0[d-s+ao-1]:d===0&&(h=0),r.push(h);const g=1/(u-2),x=-g,v=1+g,y=[x,x,v,x,v,v,x,x,v,v,x,v],M=6,E=6,b=3,S=2,m=1,A=new Float32Array(b*E*M),N=new Float32Array(S*E*M),w=new Float32Array(m*E*M);for(let U=0;U<M;U++){const I=U%3*2/3-1,z=U>2?0:-1,C=[I,z,0,I+2/3,z,0,I+2/3,z+1,0,I,z,0,I+2/3,z+1,0,I,z+1,0];A.set(C,b*E*U),N.set(y,S*E*U);const R=[U,U,U,U,U,U];w.set(R,m*E*U)}const D=new An;D.setAttribute("position",new wi(A,b)),D.setAttribute("uv",new wi(N,S)),D.setAttribute("faceIndex",new wi(w,m)),e.push(D),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function M0(s,e,t){const r=new hs(s,e,t);return r.texture.mapping=bc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function iE(s,e,t){const r=new Float32Array(ls),o=new G(0,1,0);return new zr({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function E0(){return new zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function w0(){return new zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function rf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rE(s){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const h=u.mapping,g=h===oh||h===ah,x=h===go||h===xo;if(g||x){let v=e.get(u);const y=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return t===null&&(t=new S0(s)),v=g?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const M=u.image;return g&&M&&M.height>0||x&&M&&o(M)?(t===null&&(t=new S0(s)),v=g?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",l),v.texture):null}}}return u}function o(u){let h=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&h++;return h===g}function l(u){const h=u.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:d}}function sE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&da("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function oE(s,e,t,r){const o={},l=new WeakMap;function d(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const b=y.morphAttributes[E];for(let S=0,m=b.length;S<m;S++)e.remove(b[S])}y.removeEventListener("dispose",d),delete o[y.id];const M=l.get(y);M&&(e.remove(M),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function u(v,y){return o[y.id]===!0||(y.addEventListener("dispose",d),o[y.id]=!0,t.memory.geometries++),y}function h(v){const y=v.attributes;for(const E in y)e.update(y[E],s.ARRAY_BUFFER);const M=v.morphAttributes;for(const E in M){const b=M[E];for(let S=0,m=b.length;S<m;S++)e.update(b[S],s.ARRAY_BUFFER)}}function g(v){const y=[],M=v.index,E=v.attributes.position;let b=0;if(M!==null){const A=M.array;b=M.version;for(let N=0,w=A.length;N<w;N+=3){const D=A[N+0],U=A[N+1],I=A[N+2];y.push(D,U,U,I,I,D)}}else if(E!==void 0){const A=E.array;b=E.version;for(let N=0,w=A.length/3-1;N<w;N+=3){const D=N+0,U=N+1,I=N+2;y.push(D,U,U,I,I,D)}}else return;const S=new(Bg(y)?Wg:Gg)(y,1);S.version=b;const m=l.get(v);m&&e.remove(m),l.set(v,S)}function x(v){const y=l.get(v);if(y){const M=v.index;M!==null&&y.version<M.version&&g(v)}else g(v);return l.get(v)}return{get:u,update:h,getWireframeAttribute:x}}function aE(s,e,t){let r;function o(y){r=y}let l,d;function u(y){l=y.type,d=y.bytesPerElement}function h(y,M){s.drawElements(r,M,l,y*d),t.update(M,r,1)}function g(y,M,E){E!==0&&(s.drawElementsInstanced(r,M,l,y*d,E),t.update(M,r,E))}function x(y,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,l,y,0,E);let S=0;for(let m=0;m<E;m++)S+=M[m];t.update(S,r,1)}function v(y,M,E,b){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<y.length;m++)g(y[m]/d,M[m],b[m]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,l,y,0,b,0,E);let m=0;for(let A=0;A<E;A++)m+=M[A]*b[A];t.update(m,r,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=v}function lE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,d,u){switch(t.calls++,d){case s.TRIANGLES:t.triangles+=u*(l/3);break;case s.LINES:t.lines+=u*(l/2);break;case s.LINE_STRIP:t.lines+=u*(l-1);break;case s.LINE_LOOP:t.lines+=u*l;break;case s.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function cE(s,e,t){const r=new WeakMap,o=new Jt;function l(d,u,h){const g=d.morphTargetInfluences,x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=x!==void 0?x.length:0;let y=r.get(u);if(y===void 0||y.count!==v){let R=function(){z.dispose(),r.delete(u),u.removeEventListener("dispose",R)};var M=R;y!==void 0&&y.texture.dispose();const E=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,m=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],N=u.morphAttributes.color||[];let w=0;E===!0&&(w=1),b===!0&&(w=2),S===!0&&(w=3);let D=u.attributes.position.count*w,U=1;D>e.maxTextureSize&&(U=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const I=new Float32Array(D*U*4*v),z=new Hg(I,D,U,v);z.type=tr,z.needsUpdate=!0;const C=w*4;for(let B=0;B<v;B++){const Q=m[B],K=A[B],ae=N[B],j=D*U*4*B;for(let ne=0;ne<Q.count;ne++){const ue=ne*C;E===!0&&(o.fromBufferAttribute(Q,ne),I[j+ue+0]=o.x,I[j+ue+1]=o.y,I[j+ue+2]=o.z,I[j+ue+3]=0),b===!0&&(o.fromBufferAttribute(K,ne),I[j+ue+4]=o.x,I[j+ue+5]=o.y,I[j+ue+6]=o.z,I[j+ue+7]=0),S===!0&&(o.fromBufferAttribute(ae,ne),I[j+ue+8]=o.x,I[j+ue+9]=o.y,I[j+ue+10]=o.z,I[j+ue+11]=ae.itemSize===4?o.w:1)}}y={count:v,texture:z,size:new Re(D,U)},r.set(u,y),u.addEventListener("dispose",R)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",d.morphTexture,t);else{let E=0;for(let S=0;S<g.length;S++)E+=g[S];const b=u.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",g)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function uE(s,e,t,r){let o=new WeakMap;function l(h){const g=r.render.frame,x=h.geometry,v=e.get(h,x);if(o.get(v)!==g&&(e.update(v),o.set(v,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==g&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,g))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==g&&(y.update(),o.set(y,g))}return v}function d(){o=new WeakMap}function u(h){const g=h.target;g.removeEventListener("dispose",u),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:d}}class Zg extends In{constructor(e,t,r,o,l,d,u,h,g,x=ho){if(x!==ho&&x!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===ho&&(r=ds),r===void 0&&x===_o&&(r=vo),super(null,o,l,d,u,h,x,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Ei,this.minFilter=h!==void 0?h:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Jg=new In,b0=new Zg(1,1),Qg=new Hg,ex=new Ky,tx=new $g,T0=[],A0=[],C0=new Float32Array(16),R0=new Float32Array(9),N0=new Float32Array(4);function wo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=T0[o];if(l===void 0&&(l=new Float32Array(o),T0[o]=l),e!==0){r.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=t,s[d].toArray(l,u)}return l}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Rc(s,e){let t=A0[e];t===void 0&&(t=new Int32Array(e),A0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function dE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function hE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function fE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function pE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function mE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;N0.set(r),s.uniformMatrix2fv(this.addr,!1,N0),dn(t,r)}}function gE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;R0.set(r),s.uniformMatrix3fv(this.addr,!1,R0),dn(t,r)}}function xE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;C0.set(r),s.uniformMatrix4fv(this.addr,!1,C0),dn(t,r)}}function vE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function _E(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function yE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function SE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function ME(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function TE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(b0.compareFunction=zg,l=b0):l=Jg,t.setTexture2D(e||l,o)}function AE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ex,o)}function CE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||tx,o)}function RE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Qg,o)}function NE(s){switch(s){case 5126:return dE;case 35664:return hE;case 35665:return fE;case 35666:return pE;case 35674:return mE;case 35675:return gE;case 35676:return xE;case 5124:case 35670:return vE;case 35667:case 35671:return _E;case 35668:case 35672:return yE;case 35669:case 35673:return SE;case 5125:return ME;case 36294:return EE;case 36295:return wE;case 36296:return bE;case 35678:case 36198:case 36298:case 36306:case 35682:return TE;case 35679:case 36299:case 36307:return AE;case 35680:case 36300:case 36308:case 36293:return CE;case 36289:case 36303:case 36311:case 36292:return RE}}function PE(s,e){s.uniform1fv(this.addr,e)}function LE(s,e){const t=wo(e,this.size,2);s.uniform2fv(this.addr,t)}function DE(s,e){const t=wo(e,this.size,3);s.uniform3fv(this.addr,t)}function IE(s,e){const t=wo(e,this.size,4);s.uniform4fv(this.addr,t)}function UE(s,e){const t=wo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kE(s,e){const t=wo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function OE(s,e){const t=wo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function FE(s,e){s.uniform1iv(this.addr,e)}function zE(s,e){s.uniform2iv(this.addr,e)}function BE(s,e){s.uniform3iv(this.addr,e)}function jE(s,e){s.uniform4iv(this.addr,e)}function HE(s,e){s.uniform1uiv(this.addr,e)}function VE(s,e){s.uniform2uiv(this.addr,e)}function GE(s,e){s.uniform3uiv(this.addr,e)}function WE(s,e){s.uniform4uiv(this.addr,e)}function XE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture2D(e[d]||Jg,l[d])}function YE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture3D(e[d]||ex,l[d])}function $E(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTextureCube(e[d]||tx,l[d])}function qE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture2DArray(e[d]||Qg,l[d])}function KE(s){switch(s){case 5126:return PE;case 35664:return LE;case 35665:return DE;case 35666:return IE;case 35674:return UE;case 35675:return kE;case 35676:return OE;case 5124:case 35670:return FE;case 35667:case 35671:return zE;case 35668:case 35672:return BE;case 35669:case 35673:return jE;case 5125:return HE;case 36294:return VE;case 36295:return GE;case 36296:return WE;case 35678:case 36198:case 36298:case 36306:case 35682:return XE;case 35679:case 36299:case 36307:return YE;case 35680:case 36300:case 36308:case 36293:return $E;case 36289:case 36303:case 36311:case 36292:return qE}}class ZE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=NE(t.type)}}class JE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=KE(t.type)}}class QE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,d=o.length;l!==d;++l){const u=o[l];u.setValue(e,t[u.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function P0(s,e){s.seq.push(e),s.map[e.id]=e}function ew(s,e,t){const r=s.name,o=r.length;for(jd.lastIndex=0;;){const l=jd.exec(r),d=jd.lastIndex;let u=l[1];const h=l[2]==="]",g=l[3];if(h&&(u=u|0),g===void 0||g==="["&&d+2===o){P0(t,g===void 0?new ZE(u,s,e):new JE(u,s,e));break}else{let v=t.map[u];v===void 0&&(v=new QE(u),P0(t,v)),t=v}}}class pc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),d=e.getUniformLocation(t,l.name);ew(l,d,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,d=t.length;l!==d;++l){const u=t[l],h=r[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const d=e[o];d.id in t&&r.push(d)}return r}}function L0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const tw=37297;let nw=0;function iw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let d=o;d<l;d++){const u=d+1;r.push(`${u===e?">":" "} ${u}: ${t[d]}`)}return r.join(`
`)}const D0=new ft;function rw(s){At._getMatrix(D0,At.workingColorSpace,s);const e=`mat3( ${D0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Tc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function I0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const d=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+iw(s.getShaderSource(e),d)}else return o}function sw(s,e){const t=rw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ow(s,e){let t;switch(e){case Ey:t="Linear";break;case wy:t="Reinhard";break;case by:t="Cineon";break;case Tg:t="ACESFilmic";break;case Ay:t="AgX";break;case Cy:t="Neutral";break;case Ty:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jl=new G;function aw(){At.getLuminanceCoefficients(Jl);const s=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function cw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function uw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),d=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),t[d]={type:l.type,location:s.getAttribLocation(e,d),locationSize:u}}return t}function ha(s){return s!==""}function U0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function k0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(s){return s.replace(dw,fw)}const hw=new Map;function fw(s,e){let t=gt[e];if(t===void 0){const r=hw.get(e);if(r!==void 0)t=gt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}const pw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(s){return s.replace(pw,mw)}function mw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function F0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function xw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case go:case xo:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function _w(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bg:e="ENVMAP_BLENDING_MULTIPLY";break;case Sy:e="ENVMAP_BLENDING_MIX";break;case My:e="ENVMAP_BLENDING_ADD";break}return e}function yw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Sw(s,e,t,r){const o=s.getContext(),l=t.defines;let d=t.vertexShader,u=t.fragmentShader;const h=gw(t),g=xw(t),x=vw(t),v=_w(t),y=yw(t),M=lw(t),E=cw(l),b=o.createProgram();let S,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ha).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(S=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?gt.tonemapping_pars_fragment:"",t.toneMapping!==Or?ow("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,sw("linearToOutputTexel",t.outputColorSpace),aw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),d=Fh(d),d=U0(d,t),d=k0(d,t),u=Fh(u),u=U0(u,t),u=k0(u,t),d=O0(d),u=O0(u),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const N=A+S+d,w=A+m+u,D=L0(o,o.VERTEX_SHADER,N),U=L0(o,o.FRAGMENT_SHADER,w);o.attachShader(b,D),o.attachShader(b,U),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function I(B){if(s.debug.checkShaderErrors){const Q=o.getProgramInfoLog(b).trim(),K=o.getShaderInfoLog(D).trim(),ae=o.getShaderInfoLog(U).trim();let j=!0,ne=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,D,U);else{const ue=I0(o,D,"vertex"),V=I0(o,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Q+`
`+ue+`
`+V)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(K===""||ae==="")&&(ne=!1);ne&&(B.diagnostics={runnable:j,programLog:Q,vertexShader:{log:K,prefix:S},fragmentShader:{log:ae,prefix:m}})}o.deleteShader(D),o.deleteShader(U),z=new pc(o,b),C=uw(o,b)}let z;this.getUniforms=function(){return z===void 0&&I(this),z};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=o.getProgramParameter(b,tw)),R},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nw++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=U,this}let Mw=0;class Ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new ww(e),t.set(e,r)),r}}class ww{constructor(e){this.id=Mw++,this.code=e,this.usedTimes=0}}function bw(s,e,t,r,o,l,d){const u=new tf,h=new Ew,g=new Set,x=[],v=o.logarithmicDepthBuffer,y=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(C){return g.add(C),C===0?"uv":`uv${C}`}function S(C,R,B,Q,K){const ae=Q.fog,j=K.geometry,ne=C.isMeshStandardMaterial?Q.environment:null,ue=(C.isMeshStandardMaterial?t:e).get(C.envMap||ne),V=ue&&ue.mapping===bc?ue.image.height:null,he=E[C.type];C.precision!==null&&(M=o.getMaxPrecision(C.precision),M!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",M,"instead."));const le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,F=le!==void 0?le.length:0;let oe=0;j.morphAttributes.position!==void 0&&(oe=1),j.morphAttributes.normal!==void 0&&(oe=2),j.morphAttributes.color!==void 0&&(oe=3);let Ne,J,de,ge;if(he){const bt=Pi[he];Ne=bt.vertexShader,J=bt.fragmentShader}else Ne=C.vertexShader,J=C.fragmentShader,h.update(C),de=h.getVertexShaderID(C),ge=h.getFragmentShaderID(C);const fe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),be=K.isInstancedMesh===!0,We=K.isBatchedMesh===!0,wt=!!C.map,xt=!!C.matcap,Lt=!!ue,Y=!!C.aoMap,Kt=!!C.lightMap,mt=!!C.bumpMap,ht=!!C.normalMap,Je=!!C.displacementMap,Dt=!!C.emissiveMap,Ze=!!C.metalnessMap,k=!!C.roughnessMap,P=C.anisotropy>0,te=C.clearcoat>0,xe=C.dispersion>0,_e=C.iridescence>0,pe=C.sheen>0,Xe=C.transmission>0,Pe=P&&!!C.anisotropyMap,Fe=te&&!!C.clearcoatMap,vt=te&&!!C.clearcoatNormalMap,Me=te&&!!C.clearcoatRoughnessMap,Be=_e&&!!C.iridescenceMap,it=_e&&!!C.iridescenceThicknessMap,rt=pe&&!!C.sheenColorMap,je=pe&&!!C.sheenRoughnessMap,yt=!!C.specularMap,ct=!!C.specularColorMap,Pt=!!C.specularIntensityMap,X=Xe&&!!C.transmissionMap,Le=Xe&&!!C.thicknessMap,ce=!!C.gradientMap,me=!!C.alphaMap,ke=C.alphaTest>0,Ue=!!C.alphaHash,ut=!!C.extensions;let jt=Or;C.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(jt=s.toneMapping);const rn={shaderID:he,shaderType:C.type,shaderName:C.name,vertexShader:Ne,fragmentShader:J,defines:C.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:M,batching:We,batchingColor:We&&K._colorsTexture!==null,instancing:be,instancingColor:be&&K.instanceColor!==null,instancingMorph:be&&K.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Eo,alphaToCoverage:!!C.alphaToCoverage,map:wt,matcap:xt,envMap:Lt,envMapMode:Lt&&ue.mapping,envMapCubeUVHeight:V,aoMap:Y,lightMap:Kt,bumpMap:mt,normalMap:ht,displacementMap:y&&Je,emissiveMap:Dt,normalMapObjectSpace:ht&&C.normalMapType===Ly,normalMapTangentSpace:ht&&C.normalMapType===Fg,metalnessMap:Ze,roughnessMap:k,anisotropy:P,anisotropyMap:Pe,clearcoat:te,clearcoatMap:Fe,clearcoatNormalMap:vt,clearcoatRoughnessMap:Me,dispersion:xe,iridescence:_e,iridescenceMap:Be,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:rt,sheenRoughnessMap:je,specularMap:yt,specularColorMap:ct,specularIntensityMap:Pt,transmission:Xe,transmissionMap:X,thicknessMap:Le,gradientMap:ce,opaque:C.transparent===!1&&C.blending===uo&&C.alphaToCoverage===!1,alphaMap:me,alphaTest:ke,alphaHash:Ue,combine:C.combine,mapUv:wt&&b(C.map.channel),aoMapUv:Y&&b(C.aoMap.channel),lightMapUv:Kt&&b(C.lightMap.channel),bumpMapUv:mt&&b(C.bumpMap.channel),normalMapUv:ht&&b(C.normalMap.channel),displacementMapUv:Je&&b(C.displacementMap.channel),emissiveMapUv:Dt&&b(C.emissiveMap.channel),metalnessMapUv:Ze&&b(C.metalnessMap.channel),roughnessMapUv:k&&b(C.roughnessMap.channel),anisotropyMapUv:Pe&&b(C.anisotropyMap.channel),clearcoatMapUv:Fe&&b(C.clearcoatMap.channel),clearcoatNormalMapUv:vt&&b(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&b(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&b(C.iridescenceMap.channel),iridescenceThicknessMapUv:it&&b(C.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&b(C.sheenColorMap.channel),sheenRoughnessMapUv:je&&b(C.sheenRoughnessMap.channel),specularMapUv:yt&&b(C.specularMap.channel),specularColorMapUv:ct&&b(C.specularColorMap.channel),specularIntensityMapUv:Pt&&b(C.specularIntensityMap.channel),transmissionMapUv:X&&b(C.transmissionMap.channel),thicknessMapUv:Le&&b(C.thicknessMap.channel),alphaMapUv:me&&b(C.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ht||P),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!j.attributes.uv&&(wt||me),fog:!!ae,useFog:C.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ae,skinning:K.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:oe,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:C.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:wt&&C.map.isVideoTexture===!0&&At.getTransfer(C.map.colorSpace)===Ut,decodeVideoTextureEmissive:Dt&&C.emissiveMap.isVideoTexture===!0&&At.getTransfer(C.emissiveMap.colorSpace)===Ut,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Gn,flipSided:C.side===Wn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ut&&C.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&C.extensions.multiDraw===!0||We)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return rn.vertexUv1s=g.has(1),rn.vertexUv2s=g.has(2),rn.vertexUv3s=g.has(3),g.clear(),rn}function m(C){const R=[];if(C.shaderID?R.push(C.shaderID):(R.push(C.customVertexShaderID),R.push(C.customFragmentShaderID)),C.defines!==void 0)for(const B in C.defines)R.push(B),R.push(C.defines[B]);return C.isRawShaderMaterial===!1&&(A(R,C),N(R,C),R.push(s.outputColorSpace)),R.push(C.customProgramCacheKey),R.join()}function A(C,R){C.push(R.precision),C.push(R.outputColorSpace),C.push(R.envMapMode),C.push(R.envMapCubeUVHeight),C.push(R.mapUv),C.push(R.alphaMapUv),C.push(R.lightMapUv),C.push(R.aoMapUv),C.push(R.bumpMapUv),C.push(R.normalMapUv),C.push(R.displacementMapUv),C.push(R.emissiveMapUv),C.push(R.metalnessMapUv),C.push(R.roughnessMapUv),C.push(R.anisotropyMapUv),C.push(R.clearcoatMapUv),C.push(R.clearcoatNormalMapUv),C.push(R.clearcoatRoughnessMapUv),C.push(R.iridescenceMapUv),C.push(R.iridescenceThicknessMapUv),C.push(R.sheenColorMapUv),C.push(R.sheenRoughnessMapUv),C.push(R.specularMapUv),C.push(R.specularColorMapUv),C.push(R.specularIntensityMapUv),C.push(R.transmissionMapUv),C.push(R.thicknessMapUv),C.push(R.combine),C.push(R.fogExp2),C.push(R.sizeAttenuation),C.push(R.morphTargetsCount),C.push(R.morphAttributeCount),C.push(R.numDirLights),C.push(R.numPointLights),C.push(R.numSpotLights),C.push(R.numSpotLightMaps),C.push(R.numHemiLights),C.push(R.numRectAreaLights),C.push(R.numDirLightShadows),C.push(R.numPointLightShadows),C.push(R.numSpotLightShadows),C.push(R.numSpotLightShadowsWithMaps),C.push(R.numLightProbes),C.push(R.shadowMapType),C.push(R.toneMapping),C.push(R.numClippingPlanes),C.push(R.numClipIntersection),C.push(R.depthPacking)}function N(C,R){u.disableAll(),R.supportsVertexTextures&&u.enable(0),R.instancing&&u.enable(1),R.instancingColor&&u.enable(2),R.instancingMorph&&u.enable(3),R.matcap&&u.enable(4),R.envMap&&u.enable(5),R.normalMapObjectSpace&&u.enable(6),R.normalMapTangentSpace&&u.enable(7),R.clearcoat&&u.enable(8),R.iridescence&&u.enable(9),R.alphaTest&&u.enable(10),R.vertexColors&&u.enable(11),R.vertexAlphas&&u.enable(12),R.vertexUv1s&&u.enable(13),R.vertexUv2s&&u.enable(14),R.vertexUv3s&&u.enable(15),R.vertexTangents&&u.enable(16),R.anisotropy&&u.enable(17),R.alphaHash&&u.enable(18),R.batching&&u.enable(19),R.dispersion&&u.enable(20),R.batchingColor&&u.enable(21),C.push(u.mask),u.disableAll(),R.fog&&u.enable(0),R.useFog&&u.enable(1),R.flatShading&&u.enable(2),R.logarithmicDepthBuffer&&u.enable(3),R.reverseDepthBuffer&&u.enable(4),R.skinning&&u.enable(5),R.morphTargets&&u.enable(6),R.morphNormals&&u.enable(7),R.morphColors&&u.enable(8),R.premultipliedAlpha&&u.enable(9),R.shadowMapEnabled&&u.enable(10),R.doubleSided&&u.enable(11),R.flipSided&&u.enable(12),R.useDepthPacking&&u.enable(13),R.dithering&&u.enable(14),R.transmission&&u.enable(15),R.sheen&&u.enable(16),R.opaque&&u.enable(17),R.pointsUvs&&u.enable(18),R.decodeVideoTexture&&u.enable(19),R.decodeVideoTextureEmissive&&u.enable(20),R.alphaToCoverage&&u.enable(21),C.push(u.mask)}function w(C){const R=E[C.type];let B;if(R){const Q=Pi[R];B=l1.clone(Q.uniforms)}else B=C.uniforms;return B}function D(C,R){let B;for(let Q=0,K=x.length;Q<K;Q++){const ae=x[Q];if(ae.cacheKey===R){B=ae,++B.usedTimes;break}}return B===void 0&&(B=new Sw(s,R,C,l),x.push(B)),B}function U(C){if(--C.usedTimes===0){const R=x.indexOf(C);x[R]=x[x.length-1],x.pop(),C.destroy()}}function I(C){h.remove(C)}function z(){h.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:w,acquireProgram:D,releaseProgram:U,releaseShaderCache:I,programs:x,dispose:z}}function Tw(){let s=new WeakMap;function e(d){return s.has(d)}function t(d){let u=s.get(d);return u===void 0&&(u={},s.set(d,u)),u}function r(d){s.delete(d)}function o(d,u,h){s.get(d)[u]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Aw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function z0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function B0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function d(v,y,M,E,b,S){let m=s[e];return m===void 0?(m={id:v.id,object:v,geometry:y,material:M,groupOrder:E,renderOrder:v.renderOrder,z:b,group:S},s[e]=m):(m.id=v.id,m.object=v,m.geometry=y,m.material=M,m.groupOrder=E,m.renderOrder=v.renderOrder,m.z=b,m.group=S),e++,m}function u(v,y,M,E,b,S){const m=d(v,y,M,E,b,S);M.transmission>0?r.push(m):M.transparent===!0?o.push(m):t.push(m)}function h(v,y,M,E,b,S){const m=d(v,y,M,E,b,S);M.transmission>0?r.unshift(m):M.transparent===!0?o.unshift(m):t.unshift(m)}function g(v,y){t.length>1&&t.sort(v||Aw),r.length>1&&r.sort(y||z0),o.length>1&&o.sort(y||z0)}function x(){for(let v=e,y=s.length;v<y;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:u,unshift:h,finish:x,sort:g}}function Cw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let d;return l===void 0?(d=new B0,s.set(r,[d])):o>=l.length?(d=new B0,l.push(d)):d=l[o],d}function t(){s=new WeakMap}return{get:e,dispose:t}}function Rw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new _t};break;case"SpotLight":t={position:new G,direction:new G,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function Nw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Pw=0;function Lw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dw(s){const e=new Rw,t=Nw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new G);const o=new G,l=new Bt,d=new Bt;function u(g){let x=0,v=0,y=0;for(let C=0;C<9;C++)r.probe[C].set(0,0,0);let M=0,E=0,b=0,S=0,m=0,A=0,N=0,w=0,D=0,U=0,I=0;g.sort(Lw);for(let C=0,R=g.length;C<R;C++){const B=g[C],Q=B.color,K=B.intensity,ae=B.distance,j=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)x+=Q.r*K,v+=Q.g*K,y+=Q.b*K;else if(B.isLightProbe){for(let ne=0;ne<9;ne++)r.probe[ne].addScaledVector(B.sh.coefficients[ne],K);I++}else if(B.isDirectionalLight){const ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ue=B.shadow,V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.directionalShadow[M]=V,r.directionalShadowMap[M]=j,r.directionalShadowMatrix[M]=B.shadow.matrix,A++}r.directional[M]=ne,M++}else if(B.isSpotLight){const ne=e.get(B);ne.position.setFromMatrixPosition(B.matrixWorld),ne.color.copy(Q).multiplyScalar(K),ne.distance=ae,ne.coneCos=Math.cos(B.angle),ne.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ne.decay=B.decay,r.spot[b]=ne;const ue=B.shadow;if(B.map&&(r.spotLightMap[D]=B.map,D++,ue.updateMatrices(B),B.castShadow&&U++),r.spotLightMatrix[b]=ue.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,r.spotShadow[b]=V,r.spotShadowMap[b]=j,w++}b++}else if(B.isRectAreaLight){const ne=e.get(B);ne.color.copy(Q).multiplyScalar(K),ne.halfWidth.set(B.width*.5,0,0),ne.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=ne,S++}else if(B.isPointLight){const ne=e.get(B);if(ne.color.copy(B.color).multiplyScalar(B.intensity),ne.distance=B.distance,ne.decay=B.decay,B.castShadow){const ue=B.shadow,V=t.get(B);V.shadowIntensity=ue.intensity,V.shadowBias=ue.bias,V.shadowNormalBias=ue.normalBias,V.shadowRadius=ue.radius,V.shadowMapSize=ue.mapSize,V.shadowCameraNear=ue.camera.near,V.shadowCameraFar=ue.camera.far,r.pointShadow[E]=V,r.pointShadowMap[E]=j,r.pointShadowMatrix[E]=B.shadow.matrix,N++}r.point[E]=ne,E++}else if(B.isHemisphereLight){const ne=e.get(B);ne.skyColor.copy(B.color).multiplyScalar(K),ne.groundColor.copy(B.groundColor).multiplyScalar(K),r.hemi[m]=ne,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=v,r.ambient[2]=y;const z=r.hash;(z.directionalLength!==M||z.pointLength!==E||z.spotLength!==b||z.rectAreaLength!==S||z.hemiLength!==m||z.numDirectionalShadows!==A||z.numPointShadows!==N||z.numSpotShadows!==w||z.numSpotMaps!==D||z.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=b,r.rectArea.length=S,r.point.length=E,r.hemi.length=m,r.directionalShadow.length=A,r.directionalShadowMap.length=A,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=A,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=w+D-U,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=I,z.directionalLength=M,z.pointLength=E,z.spotLength=b,z.rectAreaLength=S,z.hemiLength=m,z.numDirectionalShadows=A,z.numPointShadows=N,z.numSpotShadows=w,z.numSpotMaps=D,z.numLightProbes=I,r.version=Pw++)}function h(g,x){let v=0,y=0,M=0,E=0,b=0;const S=x.matrixWorldInverse;for(let m=0,A=g.length;m<A;m++){const N=g[m];if(N.isDirectionalLight){const w=r.directional[v];w.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),v++}else if(N.isSpotLight){const w=r.spot[M];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),M++}else if(N.isRectAreaLight){const w=r.rectArea[E];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),d.identity(),l.copy(N.matrixWorld),l.premultiply(S),d.extractRotation(l),w.halfWidth.set(N.width*.5,0,0),w.halfHeight.set(0,N.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),E++}else if(N.isPointLight){const w=r.point[y];w.position.setFromMatrixPosition(N.matrixWorld),w.position.applyMatrix4(S),y++}else if(N.isHemisphereLight){const w=r.hemi[b];w.direction.setFromMatrixPosition(N.matrixWorld),w.direction.transformDirection(S),b++}}}return{setup:u,setupView:h,state:r}}function j0(s){const e=new Dw(s),t=[],r=[];function o(x){g.camera=x,t.length=0,r.length=0}function l(x){t.push(x)}function d(x){r.push(x)}function u(){e.setup(t)}function h(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:d}}function Iw(s){let e=new WeakMap;function t(o,l=0){const d=e.get(o);let u;return d===void 0?(u=new j0(s),e.set(o,[u])):l>=d.length?(u=new j0(s),d.push(u)):u=d[l],u}function r(){e=new WeakMap}return{get:t,dispose:r}}class Uw extends xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ny,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kw extends xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ow=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function zw(s,e,t){let r=new nf;const o=new Re,l=new Re,d=new Jt,u=new Uw({depthPacking:Py}),h=new kw,g={},x=t.maxTextureSize,v={[Fr]:Wn,[Wn]:Fr,[Gn]:Gn},y=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Ow,fragmentShader:Fw}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const E=new An;E.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new pt(E,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eg;let m=this.type;this.render=function(U,I,z){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||U.length===0)return;const C=s.getRenderTarget(),R=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(kr),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const K=m!==Qi&&this.type===Qi,ae=m===Qi&&this.type!==Qi;for(let j=0,ne=U.length;j<ne;j++){const ue=U[j],V=ue.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const he=V.getFrameExtents();if(o.multiply(he),l.copy(V.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/he.x),o.x=l.x*he.x,V.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/he.y),o.y=l.y*he.y,V.mapSize.y=l.y)),V.map===null||K===!0||ae===!0){const F=this.type!==Qi?{minFilter:Ei,magFilter:Ei}:{};V.map!==null&&V.map.dispose(),V.map=new hs(o.x,o.y,F),V.map.texture.name=ue.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const le=V.getViewportCount();for(let F=0;F<le;F++){const oe=V.getViewport(F);d.set(l.x*oe.x,l.y*oe.y,l.x*oe.z,l.y*oe.w),Q.viewport(d),V.updateMatrices(ue,F),r=V.getFrustum(),w(I,z,V.camera,ue,this.type)}V.isPointLightShadow!==!0&&this.type===Qi&&A(V,z),V.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(C,R,B)};function A(U,I){const z=e.update(b);y.defines.VSM_SAMPLES!==U.blurSamples&&(y.defines.VSM_SAMPLES=U.blurSamples,M.defines.VSM_SAMPLES=U.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new hs(o.x,o.y)),y.uniforms.shadow_pass.value=U.map.texture,y.uniforms.resolution.value=U.mapSize,y.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(I,null,z,y,b,null),M.uniforms.shadow_pass.value=U.mapPass.texture,M.uniforms.resolution.value=U.mapSize,M.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(I,null,z,M,b,null)}function N(U,I,z,C){let R=null;const B=z.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(B!==void 0)R=B;else if(R=z.isPointLight===!0?h:u,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Q=R.uuid,K=I.uuid;let ae=g[Q];ae===void 0&&(ae={},g[Q]=ae);let j=ae[K];j===void 0&&(j=R.clone(),ae[K]=j,I.addEventListener("dispose",D)),R=j}if(R.visible=I.visible,R.wireframe=I.wireframe,C===Qi?R.side=I.shadowSide!==null?I.shadowSide:I.side:R.side=I.shadowSide!==null?I.shadowSide:v[I.side],R.alphaMap=I.alphaMap,R.alphaTest=I.alphaTest,R.map=I.map,R.clipShadows=I.clipShadows,R.clippingPlanes=I.clippingPlanes,R.clipIntersection=I.clipIntersection,R.displacementMap=I.displacementMap,R.displacementScale=I.displacementScale,R.displacementBias=I.displacementBias,R.wireframeLinewidth=I.wireframeLinewidth,R.linewidth=I.linewidth,z.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const Q=s.properties.get(R);Q.light=z}return R}function w(U,I,z,C,R){if(U.visible===!1)return;if(U.layers.test(I.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&R===Qi)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,U.matrixWorld);const K=e.update(U),ae=U.material;if(Array.isArray(ae)){const j=K.groups;for(let ne=0,ue=j.length;ne<ue;ne++){const V=j[ne],he=ae[V.materialIndex];if(he&&he.visible){const le=N(U,he,C,R);U.onBeforeShadow(s,U,I,z,K,le,V),s.renderBufferDirect(z,null,K,le,U,V),U.onAfterShadow(s,U,I,z,K,le,V)}}}else if(ae.visible){const j=N(U,ae,C,R);U.onBeforeShadow(s,U,I,z,K,j,null),s.renderBufferDirect(z,null,K,j,U,null),U.onAfterShadow(s,U,I,z,K,j,null)}}const Q=U.children;for(let K=0,ae=Q.length;K<ae;K++)w(Q[K],I,z,C,R)}function D(U){U.target.removeEventListener("dispose",D);for(const z in g){const C=g[z],R=U.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}const Bw={[Qd]:eh,[th]:rh,[nh]:sh,[mo]:ih,[eh]:Qd,[rh]:th,[sh]:nh,[ih]:mo};function jw(s,e){function t(){let X=!1;const Le=new Jt;let ce=null;const me=new Jt(0,0,0,0);return{setMask:function(ke){ce!==ke&&!X&&(s.colorMask(ke,ke,ke,ke),ce=ke)},setLocked:function(ke){X=ke},setClear:function(ke,Ue,ut,jt,rn){rn===!0&&(ke*=jt,Ue*=jt,ut*=jt),Le.set(ke,Ue,ut,jt),me.equals(Le)===!1&&(s.clearColor(ke,Ue,ut,jt),me.copy(Le))},reset:function(){X=!1,ce=null,me.set(-1,0,0,0)}}}function r(){let X=!1,Le=!1,ce=null,me=null,ke=null;return{setReversed:function(Ue){if(Le!==Ue){const ut=e.get("EXT_clip_control");Le?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const jt=ke;ke=null,this.setClear(jt)}Le=Ue},getReversed:function(){return Le},setTest:function(Ue){Ue?fe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!X&&(s.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(Le&&(Ue=Bw[Ue]),me!==Ue){switch(Ue){case Qd:s.depthFunc(s.NEVER);break;case eh:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case mo:s.depthFunc(s.LEQUAL);break;case nh:s.depthFunc(s.EQUAL);break;case ih:s.depthFunc(s.GEQUAL);break;case rh:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Ue}},setLocked:function(Ue){X=Ue},setClear:function(Ue){ke!==Ue&&(Le&&(Ue=1-Ue),s.clearDepth(Ue),ke=Ue)},reset:function(){X=!1,ce=null,me=null,ke=null,Le=!1}}}function o(){let X=!1,Le=null,ce=null,me=null,ke=null,Ue=null,ut=null,jt=null,rn=null;return{setTest:function(bt){X||(bt?fe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(bt){Le!==bt&&!X&&(s.stencilMask(bt),Le=bt)},setFunc:function(bt,Un,Cn){(ce!==bt||me!==Un||ke!==Cn)&&(s.stencilFunc(bt,Un,Cn),ce=bt,me=Un,ke=Cn)},setOp:function(bt,Un,Cn){(Ue!==bt||ut!==Un||jt!==Cn)&&(s.stencilOp(bt,Un,Cn),Ue=bt,ut=Un,jt=Cn)},setLocked:function(bt){X=bt},setClear:function(bt){rn!==bt&&(s.clearStencil(bt),rn=bt)},reset:function(){X=!1,Le=null,ce=null,me=null,ke=null,Ue=null,ut=null,jt=null,rn=null}}}const l=new t,d=new r,u=new o,h=new WeakMap,g=new WeakMap;let x={},v={},y=new WeakMap,M=[],E=null,b=!1,S=null,m=null,A=null,N=null,w=null,D=null,U=null,I=new _t(0,0,0),z=0,C=!1,R=null,B=null,Q=null,K=null,ae=null;const j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,ue=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(V)[1]),ne=ue>=1):V.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),ne=ue>=2);let he=null,le={};const F=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),Ne=new Jt().fromArray(F),J=new Jt().fromArray(oe);function de(X,Le,ce,me){const ke=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(X,Ue),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<ce;ut++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,ke):s.texImage2D(Le+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ke);return Ue}const ge={};ge[s.TEXTURE_2D]=de(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=de(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=de(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=de(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),fe(s.DEPTH_TEST),d.setFunc(mo),mt(!1),ht(Xm),fe(s.CULL_FACE),Y(kr);function fe(X){x[X]!==!0&&(s.enable(X),x[X]=!0)}function Ae(X){x[X]!==!1&&(s.disable(X),x[X]=!1)}function be(X,Le){return v[X]!==Le?(s.bindFramebuffer(X,Le),v[X]=Le,X===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Le),X===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function We(X,Le){let ce=M,me=!1;if(X){ce=y.get(Le),ce===void 0&&(ce=[],y.set(Le,ce));const ke=X.textures;if(ce.length!==ke.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,ut=ke.length;Ue<ut;Ue++)ce[Ue]=s.COLOR_ATTACHMENT0+Ue;ce.length=ke.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function wt(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const xt={[as]:s.FUNC_ADD,[ry]:s.FUNC_SUBTRACT,[sy]:s.FUNC_REVERSE_SUBTRACT};xt[oy]=s.MIN,xt[ay]=s.MAX;const Lt={[ly]:s.ZERO,[cy]:s.ONE,[uy]:s.SRC_COLOR,[Zd]:s.SRC_ALPHA,[gy]:s.SRC_ALPHA_SATURATE,[py]:s.DST_COLOR,[hy]:s.DST_ALPHA,[dy]:s.ONE_MINUS_SRC_COLOR,[Jd]:s.ONE_MINUS_SRC_ALPHA,[my]:s.ONE_MINUS_DST_COLOR,[fy]:s.ONE_MINUS_DST_ALPHA,[xy]:s.CONSTANT_COLOR,[vy]:s.ONE_MINUS_CONSTANT_COLOR,[_y]:s.CONSTANT_ALPHA,[yy]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(X,Le,ce,me,ke,Ue,ut,jt,rn,bt){if(X===kr){b===!0&&(Ae(s.BLEND),b=!1);return}if(b===!1&&(fe(s.BLEND),b=!0),X!==iy){if(X!==S||bt!==C){if((m!==as||w!==as)&&(s.blendEquation(s.FUNC_ADD),m=as,w=as),bt)switch(X){case uo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.ONE,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case uo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}A=null,N=null,D=null,U=null,I.set(0,0,0),z=0,S=X,C=bt}return}ke=ke||Le,Ue=Ue||ce,ut=ut||me,(Le!==m||ke!==w)&&(s.blendEquationSeparate(xt[Le],xt[ke]),m=Le,w=ke),(ce!==A||me!==N||Ue!==D||ut!==U)&&(s.blendFuncSeparate(Lt[ce],Lt[me],Lt[Ue],Lt[ut]),A=ce,N=me,D=Ue,U=ut),(jt.equals(I)===!1||rn!==z)&&(s.blendColor(jt.r,jt.g,jt.b,rn),I.copy(jt),z=rn),S=X,C=!1}function Kt(X,Le){X.side===Gn?Ae(s.CULL_FACE):fe(s.CULL_FACE);let ce=X.side===Wn;Le&&(ce=!ce),mt(ce),X.blending===uo&&X.transparent===!1?Y(kr):Y(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),l.setMask(X.colorWrite);const me=X.stencilWrite;u.setTest(me),me&&(u.setMask(X.stencilWriteMask),u.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),u.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Dt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(X){R!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),R=X)}function ht(X){X!==ty?(fe(s.CULL_FACE),X!==B&&(X===Xm?s.cullFace(s.BACK):X===ny?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),B=X}function Je(X){X!==Q&&(ne&&s.lineWidth(X),Q=X)}function Dt(X,Le,ce){X?(fe(s.POLYGON_OFFSET_FILL),(K!==Le||ae!==ce)&&(s.polygonOffset(Le,ce),K=Le,ae=ce)):Ae(s.POLYGON_OFFSET_FILL)}function Ze(X){X?fe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function k(X){X===void 0&&(X=s.TEXTURE0+j-1),he!==X&&(s.activeTexture(X),he=X)}function P(X,Le,ce){ce===void 0&&(he===null?ce=s.TEXTURE0+j-1:ce=he);let me=le[ce];me===void 0&&(me={type:void 0,texture:void 0},le[ce]=me),(me.type!==X||me.texture!==Le)&&(he!==ce&&(s.activeTexture(ce),he=ce),s.bindTexture(X,Le||ge[X]),me.type=X,me.texture=Le)}function te(){const X=le[he];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xe(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(X){Ne.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ne.copy(X))}function je(X){J.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function yt(X,Le){let ce=g.get(Le);ce===void 0&&(ce=new WeakMap,g.set(Le,ce));let me=ce.get(X);me===void 0&&(me=s.getUniformBlockIndex(Le,X.name),ce.set(X,me))}function ct(X,Le){const me=g.get(Le).get(X);h.get(Le)!==me&&(s.uniformBlockBinding(Le,me,X.__bindingPointIndex),h.set(Le,me))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},he=null,le={},v={},y=new WeakMap,M=[],E=null,b=!1,S=null,m=null,A=null,N=null,w=null,D=null,U=null,I=new _t(0,0,0),z=0,C=!1,R=null,B=null,Q=null,K=null,ae=null,Ne.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:fe,disable:Ae,bindFramebuffer:be,drawBuffers:We,useProgram:wt,setBlending:Y,setMaterial:Kt,setFlipSided:mt,setCullFace:ht,setLineWidth:Je,setPolygonOffset:Dt,setScissorTest:Ze,activeTexture:k,bindTexture:P,unbindTexture:te,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:Be,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:vt,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:Xe,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:rt,viewport:je,reset:Pt}}function H0(s,e,t,r){const o=Hw(r);switch(t){case Pg:return s*e;case Dg:return s*e;case Ig:return s*e*2;case Ug:return s*e/o.components*o.byteLength;case Jh:return s*e/o.components*o.byteLength;case kg:return s*e*2/o.components*o.byteLength;case Qh:return s*e*2/o.components*o.byteLength;case Lg:return s*e*3/o.components*o.byteLength;case Mi:return s*e*4/o.components*o.byteLength;case ef:return s*e*4/o.components*o.byteLength;case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uc:case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dh:case fh:return Math.max(s,16)*Math.max(e,8)/4;case uh:case hh:return Math.max(s,8)*Math.max(e,8)/2;case ph:case mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hc:case Ph:case Lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Og:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Uh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hw(s){switch(s){case or:case Cg:return{byteLength:1,components:1};case ya:case Rg:case wa:return{byteLength:2,components:1};case Kh:case Zh:return{byteLength:2,components:4};case ds:case qh:case tr:return{byteLength:4,components:1};case Ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Vw(s,e,t,r,o,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Re,x=new WeakMap;let v;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(k,P){return M?new OffscreenCanvas(k,P):_c("canvas")}function b(k,P,te){let xe=1;const _e=Ze(k);if((_e.width>te||_e.height>te)&&(xe=te/Math.max(_e.width,_e.height)),xe<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const pe=Math.floor(xe*_e.width),Xe=Math.floor(xe*_e.height);v===void 0&&(v=E(pe,Xe));const Pe=P?E(pe,Xe):v;return Pe.width=pe,Pe.height=Xe,Pe.getContext("2d").drawImage(k,0,0,pe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Xe+")."),Pe}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),k;return k}function S(k){return k.generateMipmaps}function m(k){s.generateMipmap(k)}function A(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(k,P,te,xe,_e=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let pe=P;if(P===s.RED&&(te===s.FLOAT&&(pe=s.R32F),te===s.HALF_FLOAT&&(pe=s.R16F),te===s.UNSIGNED_BYTE&&(pe=s.R8)),P===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.R8UI),te===s.UNSIGNED_SHORT&&(pe=s.R16UI),te===s.UNSIGNED_INT&&(pe=s.R32UI),te===s.BYTE&&(pe=s.R8I),te===s.SHORT&&(pe=s.R16I),te===s.INT&&(pe=s.R32I)),P===s.RG&&(te===s.FLOAT&&(pe=s.RG32F),te===s.HALF_FLOAT&&(pe=s.RG16F),te===s.UNSIGNED_BYTE&&(pe=s.RG8)),P===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RG8UI),te===s.UNSIGNED_SHORT&&(pe=s.RG16UI),te===s.UNSIGNED_INT&&(pe=s.RG32UI),te===s.BYTE&&(pe=s.RG8I),te===s.SHORT&&(pe=s.RG16I),te===s.INT&&(pe=s.RG32I)),P===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),te===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),te===s.UNSIGNED_INT&&(pe=s.RGB32UI),te===s.BYTE&&(pe=s.RGB8I),te===s.SHORT&&(pe=s.RGB16I),te===s.INT&&(pe=s.RGB32I)),P===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),te===s.UNSIGNED_INT&&(pe=s.RGBA32UI),te===s.BYTE&&(pe=s.RGBA8I),te===s.SHORT&&(pe=s.RGBA16I),te===s.INT&&(pe=s.RGBA32I)),P===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),P===s.RGBA){const Xe=_e?Tc:At.getTransfer(xe);te===s.FLOAT&&(pe=s.RGBA32F),te===s.HALF_FLOAT&&(pe=s.RGBA16F),te===s.UNSIGNED_BYTE&&(pe=Xe===Ut?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function w(k,P){let te;return k?P===null||P===ds||P===vo?te=s.DEPTH24_STENCIL8:P===tr?te=s.DEPTH32F_STENCIL8:P===ya&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ds||P===vo?te=s.DEPTH_COMPONENT24:P===tr?te=s.DEPTH_COMPONENT32F:P===ya&&(te=s.DEPTH_COMPONENT16),te}function D(k,P){return S(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ei&&k.minFilter!==Ii?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function U(k){const P=k.target;P.removeEventListener("dispose",U),z(P),P.isVideoTexture&&x.delete(P)}function I(k){const P=k.target;P.removeEventListener("dispose",I),R(P)}function z(k){const P=r.get(k);if(P.__webglInit===void 0)return;const te=k.source,xe=y.get(te);if(xe){const _e=xe[P.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&C(k),Object.keys(xe).length===0&&y.delete(te)}r.remove(k)}function C(k){const P=r.get(k);s.deleteTexture(P.__webglTexture);const te=k.source,xe=y.get(te);delete xe[P.__cacheKey],d.memory.textures--}function R(k){const P=r.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),r.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(P.__webglFramebuffer[xe]))for(let _e=0;_e<P.__webglFramebuffer[xe].length;_e++)s.deleteFramebuffer(P.__webglFramebuffer[xe][_e]);else s.deleteFramebuffer(P.__webglFramebuffer[xe]);P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer[xe])}else{if(Array.isArray(P.__webglFramebuffer))for(let xe=0;xe<P.__webglFramebuffer.length;xe++)s.deleteFramebuffer(P.__webglFramebuffer[xe]);else s.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&s.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&s.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let xe=0;xe<P.__webglColorRenderbuffer.length;xe++)P.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(P.__webglColorRenderbuffer[xe]);P.__webglDepthRenderbuffer&&s.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const te=k.textures;for(let xe=0,_e=te.length;xe<_e;xe++){const pe=r.get(te[xe]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),d.memory.textures--),r.remove(te[xe])}r.remove(k)}let B=0;function Q(){B=0}function K(){const k=B;return k>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+o.maxTextures),B+=1,k}function ae(k){const P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function j(k,P){const te=r.get(k);if(k.isVideoTexture&&Je(k),k.isRenderTargetTexture===!1&&k.version>0&&te.__version!==k.version){const xe=k.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(te,k,P);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+P)}function ne(k,P){const te=r.get(k);if(k.version>0&&te.__version!==k.version){J(te,k,P);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+P)}function ue(k,P){const te=r.get(k);if(k.version>0&&te.__version!==k.version){J(te,k,P);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+P)}function V(k,P){const te=r.get(k);if(k.version>0&&te.__version!==k.version){de(te,k,P);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+P)}const he={[lh]:s.REPEAT,[cs]:s.CLAMP_TO_EDGE,[ch]:s.MIRRORED_REPEAT},le={[Ei]:s.NEAREST,[Ry]:s.NEAREST_MIPMAP_NEAREST,[Ll]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[us]:s.LINEAR_MIPMAP_LINEAR},F={[Dy]:s.NEVER,[zy]:s.ALWAYS,[Iy]:s.LESS,[zg]:s.LEQUAL,[Uy]:s.EQUAL,[Fy]:s.GEQUAL,[ky]:s.GREATER,[Oy]:s.NOTEQUAL};function oe(k,P){if(P.type===tr&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Ii||P.magFilter===pd||P.magFilter===Ll||P.magFilter===us||P.minFilter===Ii||P.minFilter===pd||P.minFilter===Ll||P.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,he[P.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,he[P.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,he[P.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,le[P.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,le[P.minFilter]),P.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,F[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ei||P.minFilter!==Ll&&P.minFilter!==us||P.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function Ne(k,P){let te=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",U));const xe=P.source;let _e=y.get(xe);_e===void 0&&(_e={},y.set(xe,_e));const pe=ae(P);if(pe!==k.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,te=!0),_e[pe].usedTimes++;const Xe=_e[k.__cacheKey];Xe!==void 0&&(_e[k.__cacheKey].usedTimes--,Xe.usedTimes===0&&C(P)),k.__cacheKey=pe,k.__webglTexture=_e[pe].texture}return te}function J(k,P,te){let xe=s.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),P.isData3DTexture&&(xe=s.TEXTURE_3D);const _e=Ne(k,P),pe=P.source;t.bindTexture(xe,k.__webglTexture,s.TEXTURE0+te);const Xe=r.get(pe);if(pe.version!==Xe.__version||_e===!0){t.activeTexture(s.TEXTURE0+te);const Pe=At.getPrimaries(At.workingColorSpace),Fe=P.colorSpace===Ur?null:At.getPrimaries(P.colorSpace),vt=P.colorSpace===Ur||Pe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Me=b(P.image,!1,o.maxTextureSize);Me=Dt(P,Me);const Be=l.convert(P.format,P.colorSpace),it=l.convert(P.type);let rt=N(P.internalFormat,Be,it,P.colorSpace,P.isVideoTexture);oe(xe,P);let je;const yt=P.mipmaps,ct=P.isVideoTexture!==!0,Pt=Xe.__version===void 0||_e===!0,X=pe.dataReady,Le=D(P,Me);if(P.isDepthTexture)rt=w(P.format===_o,P.type),Pt&&(ct?t.texStorage2D(s.TEXTURE_2D,1,rt,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,rt,Me.width,Me.height,0,Be,it,null));else if(P.isDataTexture)if(yt.length>0){ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,Le,rt,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],ct?X&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,it,je.data):t.texImage2D(s.TEXTURE_2D,ce,rt,je.width,je.height,0,Be,it,je.data);P.generateMipmaps=!1}else ct?(Pt&&t.texStorage2D(s.TEXTURE_2D,Le,rt,Me.width,Me.height),X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Be,it,Me.data)):t.texImage2D(s.TEXTURE_2D,0,rt,Me.width,Me.height,0,Be,it,Me.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ct&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,rt,yt[0].width,yt[0].height,Me.depth);for(let ce=0,me=yt.length;ce<me;ce++)if(je=yt[ce],P.format!==Mi)if(Be!==null)if(ct){if(X)if(P.layerUpdates.size>0){const ke=H0(je.width,je.height,P.format,P.type);for(const Ue of P.layerUpdates){const ut=je.data.subarray(Ue*ke/je.data.BYTES_PER_ELEMENT,(Ue+1)*ke/je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ue,je.width,je.height,1,Be,ut)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,je.width,je.height,Me.depth,Be,je.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,rt,je.width,je.height,Me.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?X&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,je.width,je.height,Me.depth,Be,it,je.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,rt,je.width,je.height,Me.depth,0,Be,it,je.data)}else{ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,Le,rt,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],P.format!==Mi?Be!==null?ct?X&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,je.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,rt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?X&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,it,je.data):t.texImage2D(s.TEXTURE_2D,ce,rt,je.width,je.height,0,Be,it,je.data)}else if(P.isDataArrayTexture)if(ct){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,rt,Me.width,Me.height,Me.depth),X)if(P.layerUpdates.size>0){const ce=H0(Me.width,Me.height,P.format,P.type);for(const me of P.layerUpdates){const ke=Me.data.subarray(me*ce/Me.data.BYTES_PER_ELEMENT,(me+1)*ce/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,Be,it,ke)}P.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(P.isData3DTexture)ct?(Pt&&t.texStorage3D(s.TEXTURE_3D,Le,rt,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)):t.texImage3D(s.TEXTURE_3D,0,rt,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(P.isFramebufferTexture){if(Pt)if(ct)t.texStorage2D(s.TEXTURE_2D,Le,rt,Me.width,Me.height);else{let ce=Me.width,me=Me.height;for(let ke=0;ke<Le;ke++)t.texImage2D(s.TEXTURE_2D,ke,rt,ce,me,0,Be,it,null),ce>>=1,me>>=1}}else if(yt.length>0){if(ct&&Pt){const ce=Ze(yt[0]);t.texStorage2D(s.TEXTURE_2D,Le,rt,ce.width,ce.height)}for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],ct?X&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Be,it,je):t.texImage2D(s.TEXTURE_2D,ce,rt,Be,it,je);P.generateMipmaps=!1}else if(ct){if(Pt){const ce=Ze(Me);t.texStorage2D(s.TEXTURE_2D,Le,rt,ce.width,ce.height)}X&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,it,Me)}else t.texImage2D(s.TEXTURE_2D,0,rt,Be,it,Me);S(P)&&m(xe),Xe.__version=pe.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function de(k,P,te){if(P.image.length!==6)return;const xe=Ne(k,P),_e=P.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+te);const pe=r.get(_e);if(_e.version!==pe.__version||xe===!0){t.activeTexture(s.TEXTURE0+te);const Xe=At.getPrimaries(At.workingColorSpace),Pe=P.colorSpace===Ur?null:At.getPrimaries(P.colorSpace),Fe=P.colorSpace===Ur||Xe===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,P.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,P.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const vt=P.isCompressedTexture||P.image[0].isCompressedTexture,Me=P.image[0]&&P.image[0].isDataTexture,Be=[];for(let me=0;me<6;me++)!vt&&!Me?Be[me]=b(P.image[me],!0,o.maxCubemapSize):Be[me]=Me?P.image[me].image:P.image[me],Be[me]=Dt(P,Be[me]);const it=Be[0],rt=l.convert(P.format,P.colorSpace),je=l.convert(P.type),yt=N(P.internalFormat,rt,je,P.colorSpace),ct=P.isVideoTexture!==!0,Pt=pe.__version===void 0||xe===!0,X=_e.dataReady;let Le=D(P,it);oe(s.TEXTURE_CUBE_MAP,P);let ce;if(vt){ct&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,yt,it.width,it.height);for(let me=0;me<6;me++){ce=Be[me].mipmaps;for(let ke=0;ke<ce.length;ke++){const Ue=ce[ke];P.format!==Mi?rt!==null?ct?X&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ue.width,Ue.height,rt,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,yt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ue.width,Ue.height,rt,je,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,yt,Ue.width,Ue.height,0,rt,je,Ue.data)}}}else{if(ce=P.mipmaps,ct&&Pt){ce.length>0&&Le++;const me=Ze(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,yt,me.width,me.height)}for(let me=0;me<6;me++)if(Me){ct?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Be[me].width,Be[me].height,rt,je,Be[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,Be[me].width,Be[me].height,0,rt,je,Be[me].data);for(let ke=0;ke<ce.length;ke++){const ut=ce[ke].image[me].image;ct?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,ut.width,ut.height,rt,je,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,yt,ut.width,ut.height,0,rt,je,ut.data)}}else{ct?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,rt,je,Be[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,rt,je,Be[me]);for(let ke=0;ke<ce.length;ke++){const Ue=ce[ke];ct?X&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,rt,je,Ue.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,yt,rt,je,Ue.image[me])}}}S(P)&&m(s.TEXTURE_CUBE_MAP),pe.__version=_e.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function ge(k,P,te,xe,_e,pe){const Xe=l.convert(te.format,te.colorSpace),Pe=l.convert(te.type),Fe=N(te.internalFormat,Xe,Pe,te.colorSpace),vt=r.get(P),Me=r.get(te);if(Me.__renderTarget=P,!vt.__hasExternalTextures){const Be=Math.max(1,P.width>>pe),it=Math.max(1,P.height>>pe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Fe,Be,it,P.depth,0,Xe,Pe,null):t.texImage2D(_e,pe,Fe,Be,it,0,Xe,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),ht(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,0,mt(P)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(k,P,te){if(s.bindRenderbuffer(s.RENDERBUFFER,k),P.depthBuffer){const xe=P.depthTexture,_e=xe&&xe.isDepthTexture?xe.type:null,pe=w(P.stencilBuffer,_e),Xe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=mt(P);ht(P)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,pe,P.width,P.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,pe,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,pe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,k)}else{const xe=P.textures;for(let _e=0;_e<xe.length;_e++){const pe=xe[_e],Xe=l.convert(pe.format,pe.colorSpace),Pe=l.convert(pe.type),Fe=N(pe.internalFormat,Xe,Pe,pe.colorSpace),vt=mt(P);te&&ht(P)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,Fe,P.width,P.height):ht(P)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,Fe,P.width,P.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,P.width,P.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(k,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(P.depthTexture);xe.__renderTarget=P,(!xe.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),j(P.depthTexture,0);const _e=xe.__webglTexture,pe=mt(P);if(P.depthTexture.format===ho)ht(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(P.depthTexture.format===_o)ht(P)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function be(k){const P=r.get(k),te=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){const xe=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),xe){const _e=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,xe.removeEventListener("dispose",_e)};xe.addEventListener("dispose",_e),P.__depthDisposeCallback=_e}P.__boundDepthTexture=xe}if(k.depthTexture&&!P.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Ae(P.__webglFramebuffer,k)}else if(te){P.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer[xe]),P.__webglDepthbuffer[xe]===void 0)P.__webglDepthbuffer[xe]=s.createRenderbuffer(),fe(P.__webglDepthbuffer[xe],k,!1);else{const _e=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=P.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=s.createRenderbuffer(),fe(P.__webglDepthbuffer,k,!1);else{const xe=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=P.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(k,P,te){const xe=r.get(k);P!==void 0&&ge(xe.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&be(k)}function wt(k){const P=k.texture,te=r.get(k),xe=r.get(P);k.addEventListener("dispose",I);const _e=k.textures,pe=k.isWebGLCubeRenderTarget===!0,Xe=_e.length>1;if(Xe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=P.version,d.memory.textures++),pe){te.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<P.mipmaps.length;Fe++)te.__webglFramebuffer[Pe][Fe]=s.createFramebuffer()}else te.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer=[];for(let Pe=0;Pe<P.mipmaps.length;Pe++)te.__webglFramebuffer[Pe]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const vt=r.get(_e[Pe]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),d.memory.textures++)}if(k.samples>0&&ht(k)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Pe=0;Pe<_e.length;Pe++){const Fe=_e[Pe];te.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Pe]);const vt=l.convert(Fe.format,Fe.colorSpace),Me=l.convert(Fe.type),Be=N(Fe.internalFormat,vt,Me,Fe.colorSpace,k.isXRRenderTarget===!0),it=mt(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Be,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,te.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(te.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),oe(s.TEXTURE_CUBE_MAP,P);for(let Pe=0;Pe<6;Pe++)if(P.mipmaps&&P.mipmaps.length>0)for(let Fe=0;Fe<P.mipmaps.length;Fe++)ge(te.__webglFramebuffer[Pe][Fe],k,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else ge(te.__webglFramebuffer[Pe],k,P,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);S(P)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const vt=_e[Pe],Me=r.get(vt);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),oe(s.TEXTURE_2D,vt),ge(te.__webglFramebuffer,k,vt,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),S(vt)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Pe=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,xe.__webglTexture),oe(Pe,P),P.mipmaps&&P.mipmaps.length>0)for(let Fe=0;Fe<P.mipmaps.length;Fe++)ge(te.__webglFramebuffer[Fe],k,P,s.COLOR_ATTACHMENT0,Pe,Fe);else ge(te.__webglFramebuffer,k,P,s.COLOR_ATTACHMENT0,Pe,0);S(P)&&m(Pe),t.unbindTexture()}k.depthBuffer&&be(k)}function xt(k){const P=k.textures;for(let te=0,xe=P.length;te<xe;te++){const _e=P[te];if(S(_e)){const pe=A(k),Xe=r.get(_e).__webglTexture;t.bindTexture(pe,Xe),m(pe),t.unbindTexture()}}}const Lt=[],Y=[];function Kt(k){if(k.samples>0){if(ht(k)===!1){const P=k.textures,te=k.width,xe=k.height;let _e=s.COLOR_BUFFER_BIT;const pe=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=r.get(k),Pe=P.length>1;if(Pe)for(let Fe=0;Fe<P.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Fe=0;Fe<P.length;Fe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const vt=r.get(P[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,te,xe,0,0,te,xe,_e,s.NEAREST),h===!0&&(Lt.length=0,Y.length=0,Lt.push(s.COLOR_ATTACHMENT0+Fe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Lt.push(pe),Y.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<P.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const vt=r.get(P[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,vt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&h){const P=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[P])}}}function mt(k){return Math.min(o.maxSamples,k.samples)}function ht(k){const P=r.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Je(k){const P=d.render.frame;x.get(k)!==P&&(x.set(k,P),k.update())}function Dt(k,P){const te=k.colorSpace,xe=k.format,_e=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||te!==Eo&&te!==Ur&&(At.getTransfer(te)===Ut?(xe!==Mi||_e!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),P}function Ze(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(g.width=k.naturalWidth||k.width,g.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(g.width=k.displayWidth,g.height=k.displayHeight):(g.width=k.width,g.height=k.height),g}this.allocateTextureUnit=K,this.resetTextureUnits=Q,this.setTexture2D=j,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=V,this.rebindTextures=We,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ht}function Gw(s,e){function t(r,o=Ur){let l;const d=At.getTransfer(o);if(r===or)return s.UNSIGNED_BYTE;if(r===Kh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Zh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ng)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Cg)return s.BYTE;if(r===Rg)return s.SHORT;if(r===ya)return s.UNSIGNED_SHORT;if(r===qh)return s.INT;if(r===ds)return s.UNSIGNED_INT;if(r===tr)return s.FLOAT;if(r===wa)return s.HALF_FLOAT;if(r===Pg)return s.ALPHA;if(r===Lg)return s.RGB;if(r===Mi)return s.RGBA;if(r===Dg)return s.LUMINANCE;if(r===Ig)return s.LUMINANCE_ALPHA;if(r===ho)return s.DEPTH_COMPONENT;if(r===_o)return s.DEPTH_STENCIL;if(r===Ug)return s.RED;if(r===Jh)return s.RED_INTEGER;if(r===kg)return s.RG;if(r===Qh)return s.RG_INTEGER;if(r===ef)return s.RGBA_INTEGER;if(r===lc||r===cc||r===uc||r===dc)if(d===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===lc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===lc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uh||r===dh||r===hh||r===fh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===uh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ph||r===mh||r===gh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ph||r===mh)return d===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===gh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xh||r===vh||r===_h||r===yh||r===Sh||r===Mh||r===Eh||r===wh||r===bh||r===Th||r===Ah||r===Ch||r===Rh||r===Nh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===xh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===_h)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Mh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Eh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Th)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ah)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ch)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hc||r===Ph||r===Lh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===hc)return d===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ph)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Og||r===Dh||r===Ih||r===Uh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===hc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Dh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Ww extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ui extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xw={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,d=null;const u=this._targetRay,h=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const b of e.hand.values()){const S=t.getJointPose(b,r),m=this._getHandJoint(g,b);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const x=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],y=x.position.distanceTo(v.position),M=.02,E=.005;g.inputState.pinching&&y>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Xw)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=l!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ui;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$w=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new In,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new zr({vertexShader:Yw,fragmentShader:$w,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new ps(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Kw extends gs{constructor(e,t){super();const r=this;let o=null,l=1,d=null,u="local-floor",h=1,g=null,x=null,v=null,y=null,M=null,E=null;const b=new qw,S=t.getContextAttributes();let m=null,A=null;const N=[],w=[],D=new Re;let U=null;const I=new li;I.viewport=new Jt;const z=new li;z.viewport=new Jt;const C=[I,z],R=new Ww;let B=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=N[J];return de===void 0&&(de=new Hd,N[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=N[J];return de===void 0&&(de=new Hd,N[J]=de),de.getGripSpace()},this.getHand=function(J){let de=N[J];return de===void 0&&(de=new Hd,N[J]=de),de.getHandSpace()};function K(J){const de=w.indexOf(J.inputSource);if(de===-1)return;const ge=N[de];ge!==void 0&&(ge.update(J.inputSource,J.frame,g||d),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function ae(){o.removeEventListener("select",K),o.removeEventListener("selectstart",K),o.removeEventListener("selectend",K),o.removeEventListener("squeeze",K),o.removeEventListener("squeezestart",K),o.removeEventListener("squeezeend",K),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",j);for(let J=0;J<N.length;J++){const de=w[J];de!==null&&(w[J]=null,N[J].disconnect(de))}B=null,Q=null,b.reset(),e.setRenderTarget(m),M=null,y=null,v=null,o=null,A=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(U),e.setSize(D.width,D.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",K),o.addEventListener("selectstart",K),o.addEventListener("selectend",K),o.addEventListener("squeeze",K),o.addEventListener("squeezestart",K),o.addEventListener("squeezeend",K),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(D),o.renderState.layers===void 0){const de={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),A=new hs(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:or,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let de=null,ge=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=S.stencil?_o:ho,ge=S.stencil?vo:ds);const Ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:l};v=new XRWebGLBinding(o,t),y=v.createProjectionLayer(Ae),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new hs(y.textureWidth,y.textureHeight,{format:Mi,type:or,depthTexture:new Zg(y.textureWidth,y.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),g=null,d=await o.requestReferenceSpace(u),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function j(J){for(let de=0;de<J.removed.length;de++){const ge=J.removed[de],fe=w.indexOf(ge);fe>=0&&(w[fe]=null,N[fe].disconnect(ge))}for(let de=0;de<J.added.length;de++){const ge=J.added[de];let fe=w.indexOf(ge);if(fe===-1){for(let be=0;be<N.length;be++)if(be>=w.length){w.push(ge),fe=be;break}else if(w[be]===null){w[be]=ge,fe=be;break}if(fe===-1)break}const Ae=N[fe];Ae&&Ae.connect(ge)}}const ne=new G,ue=new G;function V(J,de,ge){ne.setFromMatrixPosition(de.matrixWorld),ue.setFromMatrixPosition(ge.matrixWorld);const fe=ne.distanceTo(ue),Ae=de.projectionMatrix.elements,be=ge.projectionMatrix.elements,We=Ae[14]/(Ae[10]-1),wt=Ae[14]/(Ae[10]+1),xt=(Ae[9]+1)/Ae[5],Lt=(Ae[9]-1)/Ae[5],Y=(Ae[8]-1)/Ae[0],Kt=(be[8]+1)/be[0],mt=We*Y,ht=We*Kt,Je=fe/(-Y+Kt),Dt=Je*-Y;if(de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Dt),J.translateZ(Je),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const Ze=We+Je,k=wt+Je,P=mt-Dt,te=ht+(fe-Dt),xe=xt*wt/k*Ze,_e=Lt*wt/k*Ze;J.projectionMatrix.makePerspective(P,te,xe,_e,Ze,k),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function he(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let de=J.near,ge=J.far;b.texture!==null&&(b.depthNear>0&&(de=b.depthNear),b.depthFar>0&&(ge=b.depthFar)),R.near=z.near=I.near=de,R.far=z.far=I.far=ge,(B!==R.near||Q!==R.far)&&(o.updateRenderState({depthNear:R.near,depthFar:R.far}),B=R.near,Q=R.far),I.layers.mask=J.layers.mask|2,z.layers.mask=J.layers.mask|4,R.layers.mask=I.layers.mask|z.layers.mask;const fe=J.parent,Ae=R.cameras;he(R,fe);for(let be=0;be<Ae.length;be++)he(Ae[be],fe);Ae.length===2?V(R,I,z):R.projectionMatrix.copy(I.projectionMatrix),le(J,R,fe)};function le(J,de,ge){ge===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Oh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(y===null&&M===null))return h},this.setFoveation=function(J){h=J,y!==null&&(y.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(R)};let F=null;function oe(J,de){if(x=de.getViewerPose(g||d),E=de,x!==null){const ge=x.views;M!==null&&(e.setRenderTargetFramebuffer(A,M.framebuffer),e.setRenderTarget(A));let fe=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,fe=!0);for(let be=0;be<ge.length;be++){const We=ge[be];let wt=null;if(M!==null)wt=M.getViewport(We);else{const Lt=v.getViewSubImage(y,We);wt=Lt.viewport,be===0&&(e.setRenderTargetTextures(A,Lt.colorTexture,y.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(A))}let xt=C[be];xt===void 0&&(xt=new li,xt.layers.enable(be),xt.viewport=new Jt,C[be]=xt),xt.matrix.fromArray(We.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(We.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(wt.x,wt.y,wt.width,wt.height),be===0&&(R.matrix.copy(xt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),fe===!0&&R.cameras.push(xt)}const Ae=o.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const be=v.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&b.init(e,be,o.renderState)}}for(let ge=0;ge<N.length;ge++){const fe=w[ge],Ae=N[ge];fe!==null&&Ae!==void 0&&Ae.update(fe,de,g||d)}F&&F(J,de),de.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:de}),E=null}const Ne=new qg;Ne.setAnimationLoop(oe),this.setAnimationLoop=function(J){F=J},this.dispose=function(){}}}const ss=new Ui,Zw=new Bt;function Jw(s,e){function t(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,Xg(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function o(S,m,A,N,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(S,m):m.isMeshToonMaterial?(l(S,m),v(S,m)):m.isMeshPhongMaterial?(l(S,m),x(S,m)):m.isMeshStandardMaterial?(l(S,m),y(S,m),m.isMeshPhysicalMaterial&&M(S,m,w)):m.isMeshMatcapMaterial?(l(S,m),E(S,m)):m.isMeshDepthMaterial?l(S,m):m.isMeshDistanceMaterial?(l(S,m),b(S,m)):m.isMeshNormalMaterial?l(S,m):m.isLineBasicMaterial?(d(S,m),m.isLineDashedMaterial&&u(S,m)):m.isPointsMaterial?h(S,m,A,N):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,t(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===Wn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,t(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===Wn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,t(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,t(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const A=e.get(m),N=A.envMap,w=A.envMapRotation;N&&(S.envMap.value=N,ss.copy(w),ss.x*=-1,ss.y*=-1,ss.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),S.envMapRotation.value.setFromMatrix4(Zw.makeRotationFromEuler(ss)),S.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,S.aoMapTransform))}function d(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform))}function u(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function h(S,m,A,N){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*A,S.scale.value=N*.5,m.map&&(S.map.value=m.map,t(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function x(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function v(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function y(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function M(S,m,A){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=A.texture,S.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,m){m.matcap&&(S.matcap.value=m.matcap)}function b(S,m){const A=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(A.matrixWorld),S.nearDistance.value=A.shadow.camera.near,S.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Qw(s,e,t,r){let o={},l={},d=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,N){const w=N.program;r.uniformBlockBinding(A,w)}function g(A,N){let w=o[A.id];w===void 0&&(E(A),w=x(A),o[A.id]=w,A.addEventListener("dispose",S));const D=N.program;r.updateUBOMapping(A,D);const U=e.render.frame;l[A.id]!==U&&(y(A),l[A.id]=U)}function x(A){const N=v();A.__bindingPointIndex=N;const w=s.createBuffer(),D=A.__size,U=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,D,U),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,w),w}function v(){for(let A=0;A<u;A++)if(d.indexOf(A)===-1)return d.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(A){const N=o[A.id],w=A.uniforms,D=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let U=0,I=w.length;U<I;U++){const z=Array.isArray(w[U])?w[U]:[w[U]];for(let C=0,R=z.length;C<R;C++){const B=z[C];if(M(B,U,C,D)===!0){const Q=B.__offset,K=Array.isArray(B.value)?B.value:[B.value];let ae=0;for(let j=0;j<K.length;j++){const ne=K[j],ue=b(ne);typeof ne=="number"||typeof ne=="boolean"?(B.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,Q+ae,B.__data)):ne.isMatrix3?(B.__data[0]=ne.elements[0],B.__data[1]=ne.elements[1],B.__data[2]=ne.elements[2],B.__data[3]=0,B.__data[4]=ne.elements[3],B.__data[5]=ne.elements[4],B.__data[6]=ne.elements[5],B.__data[7]=0,B.__data[8]=ne.elements[6],B.__data[9]=ne.elements[7],B.__data[10]=ne.elements[8],B.__data[11]=0):(ne.toArray(B.__data,ae),ae+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(A,N,w,D){const U=A.value,I=N+"_"+w;if(D[I]===void 0)return typeof U=="number"||typeof U=="boolean"?D[I]=U:D[I]=U.clone(),!0;{const z=D[I];if(typeof U=="number"||typeof U=="boolean"){if(z!==U)return D[I]=U,!0}else if(z.equals(U)===!1)return z.copy(U),!0}return!1}function E(A){const N=A.uniforms;let w=0;const D=16;for(let I=0,z=N.length;I<z;I++){const C=Array.isArray(N[I])?N[I]:[N[I]];for(let R=0,B=C.length;R<B;R++){const Q=C[R],K=Array.isArray(Q.value)?Q.value:[Q.value];for(let ae=0,j=K.length;ae<j;ae++){const ne=K[ae],ue=b(ne),V=w%D,he=V%ue.boundary,le=V+he;w+=he,le!==0&&D-le<ue.storage&&(w+=D-le),Q.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=w,w+=ue.storage}}}const U=w%D;return U>0&&(w+=D-U),A.__size=w,A.__cache={},this}function b(A){const N={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(N.boundary=4,N.storage=4):A.isVector2?(N.boundary=8,N.storage=8):A.isVector3||A.isColor?(N.boundary=16,N.storage=12):A.isVector4?(N.boundary=16,N.storage=16):A.isMatrix3?(N.boundary=48,N.storage=48):A.isMatrix4?(N.boundary=64,N.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),N}function S(A){const N=A.target;N.removeEventListener("dispose",S);const w=d.indexOf(N.__bindingPointIndex);d.splice(w,1),s.deleteBuffer(o[N.id]),delete o[N.id],delete l[N.id]}function m(){for(const A in o)s.deleteBuffer(o[A]);d=[],o={},l={}}return{bind:h,update:g,dispose:m}}class eb{constructor(e={}){const{canvas:t=Hy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),b=new Int32Array(4);let S=null,m=null;const A=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Or,this.toneMappingExposure=1;const w=this;let D=!1,U=0,I=0,z=null,C=-1,R=null;const B=new Jt,Q=new Jt;let K=null;const ae=new _t(0);let j=0,ne=t.width,ue=t.height,V=1,he=null,le=null;const F=new Jt(0,0,ne,ue),oe=new Jt(0,0,ne,ue);let Ne=!1;const J=new nf;let de=!1,ge=!1;const fe=new Bt,Ae=new Bt,be=new G,We=new Jt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Lt(){return z===null?V:1}let Y=r;function Kt(L,$){return t.getContext(L,$)}try{const L={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$h}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),Y===null){const $="webgl2";if(Y=Kt($,L),Y===null)throw Kt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let mt,ht,Je,Dt,Ze,k,P,te,xe,_e,pe,Xe,Pe,Fe,vt,Me,Be,it,rt,je,yt,ct,Pt,X;function Le(){mt=new sE(Y),mt.init(),ct=new Gw(Y,mt),ht=new QM(Y,mt,e,ct),Je=new jw(Y,mt),ht.reverseDepthBuffer&&y&&Je.buffers.depth.setReversed(!0),Dt=new lE(Y),Ze=new Tw,k=new Vw(Y,mt,Je,Ze,ht,ct,Dt),P=new tE(w),te=new rE(w),xe=new m1(Y),Pt=new ZM(Y,xe),_e=new oE(Y,xe,Dt,Pt),pe=new uE(Y,_e,xe,Dt),rt=new cE(Y,ht,k),Me=new eE(Ze),Xe=new bw(w,P,te,mt,ht,Pt,Me),Pe=new Jw(w,Ze),Fe=new Cw,vt=new Iw(mt),it=new KM(w,P,te,Je,pe,M,h),Be=new zw(w,pe,ht),X=new Qw(Y,Dt,ht,Je),je=new JM(Y,mt,Dt),yt=new aE(Y,mt,Dt),Dt.programs=Xe.programs,w.capabilities=ht,w.extensions=mt,w.properties=Ze,w.renderLists=Fe,w.shadowMap=Be,w.state=Je,w.info=Dt}Le();const ce=new Kw(w,Y);this.xr=ce,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const L=mt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=mt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(L){L!==void 0&&(V=L,this.setSize(ne,ue,!1))},this.getSize=function(L){return L.set(ne,ue)},this.setSize=function(L,$,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=L,ue=$,t.width=Math.floor(L*V),t.height=Math.floor($*V),re===!0&&(t.style.width=L+"px",t.style.height=$+"px"),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(ne*V,ue*V).floor()},this.setDrawingBufferSize=function(L,$,re){ne=L,ue=$,V=re,t.width=Math.floor(L*re),t.height=Math.floor($*re),this.setViewport(0,0,L,$)},this.getCurrentViewport=function(L){return L.copy(B)},this.getViewport=function(L){return L.copy(F)},this.setViewport=function(L,$,re,se){L.isVector4?F.set(L.x,L.y,L.z,L.w):F.set(L,$,re,se),Je.viewport(B.copy(F).multiplyScalar(V).round())},this.getScissor=function(L){return L.copy(oe)},this.setScissor=function(L,$,re,se){L.isVector4?oe.set(L.x,L.y,L.z,L.w):oe.set(L,$,re,se),Je.scissor(Q.copy(oe).multiplyScalar(V).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(L){Je.setScissorTest(Ne=L)},this.setOpaqueSort=function(L){he=L},this.setTransparentSort=function(L){le=L},this.getClearColor=function(L){return L.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(L=!0,$=!0,re=!0){let se=0;if(L){let q=!1;if(z!==null){const Te=z.texture.format;q=Te===ef||Te===Qh||Te===Jh}if(q){const Te=z.texture.type,Ee=Te===or||Te===ds||Te===ya||Te===vo||Te===Kh||Te===Zh,Ye=it.getClearColor(),Ve=it.getClearAlpha(),st=Ye.r,lt=Ye.g,$e=Ye.b;Ee?(E[0]=st,E[1]=lt,E[2]=$e,E[3]=Ve,Y.clearBufferuiv(Y.COLOR,0,E)):(b[0]=st,b[1]=lt,b[2]=$e,b[3]=Ve,Y.clearBufferiv(Y.COLOR,0,b))}else se|=Y.COLOR_BUFFER_BIT}$&&(se|=Y.DEPTH_BUFFER_BIT),re&&(se|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Fe.dispose(),vt.dispose(),Ze.dispose(),P.dispose(),te.dispose(),pe.dispose(),Pt.dispose(),X.dispose(),Xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",vs),ce.removeEventListener("sessionend",ar),Oi.stop()};function me(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const L=Dt.autoReset,$=Be.enabled,re=Be.autoUpdate,se=Be.needsUpdate,q=Be.type;Le(),Dt.autoReset=L,Be.enabled=$,Be.autoUpdate=re,Be.needsUpdate=se,Be.type=q}function Ue(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ut(L){const $=L.target;$.removeEventListener("dispose",ut),jt($)}function jt(L){rn(L),Ze.remove(L)}function rn(L){const $=Ze.get(L).programs;$!==void 0&&($.forEach(function(re){Xe.releaseProgram(re)}),L.isShaderMaterial&&Xe.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,re,se,q,Te){$===null&&($=wt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Ca(L,$,re,se,q);Je.setMaterial(se,Ee);let Ve=re.index,st=1;if(se.wireframe===!0){if(Ve=_e.getWireframeAttribute(re),Ve===void 0)return;st=2}const lt=re.drawRange,$e=re.attributes.position;let Et=lt.start*st,Nt=(lt.start+lt.count)*st;Te!==null&&(Et=Math.max(Et,Te.start*st),Nt=Math.min(Nt,(Te.start+Te.count)*st)),Ve!==null?(Et=Math.max(Et,0),Nt=Math.min(Nt,Ve.count)):$e!=null&&(Et=Math.max(Et,0),Nt=Math.min(Nt,$e.count));const Mt=Nt-Et;if(Mt<0||Mt===1/0)return;Pt.setup(q,se,Ye,re,Ve);let _n,dt=je;if(Ve!==null&&(_n=xe.get(Ve),dt=yt,dt.setIndex(_n)),q.isMesh)se.wireframe===!0?(Je.setLineWidth(se.wireframeLinewidth*Lt()),dt.setMode(Y.LINES)):dt.setMode(Y.TRIANGLES);else if(q.isLine){let Ke=se.linewidth;Ke===void 0&&(Ke=1),Je.setLineWidth(Ke*Lt()),q.isLineSegments?dt.setMode(Y.LINES):q.isLineLoop?dt.setMode(Y.LINE_LOOP):dt.setMode(Y.LINE_STRIP)}else q.isPoints?dt.setMode(Y.POINTS):q.isSprite&&dt.setMode(Y.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ke=q._multiDrawStarts,di=q._multiDrawCounts,Ct=q._multiDrawCount,yn=Ve?xe.get(Ve).bytesPerElement:1,hi=Ze.get(se).currentProgram.getUniforms();for(let sn=0;sn<Ct;sn++)hi.setValue(Y,"_gl_DrawID",sn),dt.render(Ke[sn]/yn,di[sn])}else if(q.isInstancedMesh)dt.renderInstances(Et,Mt,q.count);else if(re.isInstancedBufferGeometry){const Ke=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,di=Math.min(re.instanceCount,Ke);dt.renderInstances(Et,Mt,di)}else dt.render(Et,Mt)};function bt(L,$,re){L.transparent===!0&&L.side===Gn&&L.forceSinglePass===!1?(L.side=Wn,L.needsUpdate=!0,_s(L,$,re),L.side=Fr,L.needsUpdate=!0,_s(L,$,re),L.side=Gn):_s(L,$,re)}this.compile=function(L,$,re=null){re===null&&(re=L),m=vt.get(re),m.init($),N.push(m),re.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),L!==re&&L.traverseVisible(function(q){q.isLight&&q.layers.test($.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const se=new Set;return L.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Te=q.material;if(Te)if(Array.isArray(Te))for(let Ee=0;Ee<Te.length;Ee++){const Ye=Te[Ee];bt(Ye,re,q),se.add(Ye)}else bt(Te,re,q),se.add(Te)}),N.pop(),m=null,se},this.compileAsync=function(L,$,re=null){const se=this.compile(L,$,re);return new Promise(q=>{function Te(){if(se.forEach(function(Ee){Ze.get(Ee).currentProgram.isReady()&&se.delete(Ee)}),se.size===0){q(L);return}setTimeout(Te,10)}mt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Un=null;function Cn(L){Un&&Un(L)}function vs(){Oi.stop()}function ar(){Oi.start()}const Oi=new qg;Oi.setAnimationLoop(Cn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(L){Un=L,ce.setAnimationLoop(L),L===null?Oi.stop():Oi.start()},ce.addEventListener("sessionstart",vs),ce.addEventListener("sessionend",ar),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera($),$=ce.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,$,z),m=vt.get(L,N.length),m.init($),N.push(m),Ae.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),J.setFromProjectionMatrix(Ae),ge=this.localClippingEnabled,de=Me.init(this.clippingPlanes,ge),S=Fe.get(L,A.length),S.init(),A.push(S),ce.enabled===!0&&ce.isPresenting===!0){const Te=w.xr.getDepthSensingMesh();Te!==null&&Fi(Te,$,-1/0,w.sortObjects)}Fi(L,$,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(he,le),xt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,xt&&it.addToRenderList(S,L),this.info.render.frame++,de===!0&&Me.beginShadows();const re=m.state.shadowsArray;Be.render(re,L,$),de===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=S.opaque,q=S.transmissive;if(m.setupLights(),$.isArrayCamera){const Te=$.cameras;if(q.length>0)for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];jr(se,q,L,Ve)}xt&&it.render(L);for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];Br(S,L,Ve,Ve.viewport)}}else q.length>0&&jr(se,q,L,$),xt&&it.render(L),Br(S,L,$);z!==null&&(k.updateMultisampleRenderTarget(z),k.updateRenderTargetMipmap(z)),L.isScene===!0&&L.onAfterRender(w,L,$),Pt.resetDefaultState(),C=-1,R=null,N.pop(),N.length>0?(m=N[N.length-1],de===!0&&Me.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?S=A[A.length-1]:S=null};function Fi(L,$,re,se){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)re=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||J.intersectsSprite(L)){se&&We.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ae);const Ee=pe.update(L),Ye=L.material;Ye.visible&&S.push(L,Ee,Ye,re,We.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||J.intersectsObject(L))){const Ee=pe.update(L),Ye=L.material;if(se&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),We.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(L.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ye)){const Ve=Ee.groups;for(let st=0,lt=Ve.length;st<lt;st++){const $e=Ve[st],Et=Ye[$e.materialIndex];Et&&Et.visible&&S.push(L,Ee,Et,re,We.z,$e)}}else Ye.visible&&S.push(L,Ee,Ye,re,We.z,null)}}const Te=L.children;for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++)Fi(Te[Ee],$,re,se)}function Br(L,$,re,se){const q=L.opaque,Te=L.transmissive,Ee=L.transparent;m.setupLightsView(re),de===!0&&Me.setGlobalState(w.clippingPlanes,re),se&&Je.viewport(B.copy(se)),q.length>0&&lr(q,$,re),Te.length>0&&lr(Te,$,re),Ee.length>0&&lr(Ee,$,re),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function jr(L,$,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new hs(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?wa:or,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Te=m.state.transmissionRenderTarget[se.id],Ee=se.viewport||B;Te.setSize(Ee.z,Ee.w);const Ye=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(ae),j=w.getClearAlpha(),j<1&&w.setClearColor(16777215,.5),w.clear(),xt&&it.render(re);const Ve=w.toneMapping;w.toneMapping=Or;const st=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),de===!0&&Me.setGlobalState(w.clippingPlanes,se),lr(L,re,se),k.updateMultisampleRenderTarget(Te),k.updateRenderTargetMipmap(Te),mt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let $e=0,Et=$.length;$e<Et;$e++){const Nt=$[$e],Mt=Nt.object,_n=Nt.geometry,dt=Nt.material,Ke=Nt.group;if(dt.side===Gn&&Mt.layers.test(se.layers)){const di=dt.side;dt.side=Wn,dt.needsUpdate=!0,Ta(Mt,re,se,_n,dt,Ke),dt.side=di,dt.needsUpdate=!0,lt=!0}}lt===!0&&(k.updateMultisampleRenderTarget(Te),k.updateRenderTargetMipmap(Te))}w.setRenderTarget(Ye),w.setClearColor(ae,j),st!==void 0&&(se.viewport=st),w.toneMapping=Ve}function lr(L,$,re){const se=$.isScene===!0?$.overrideMaterial:null;for(let q=0,Te=L.length;q<Te;q++){const Ee=L[q],Ye=Ee.object,Ve=Ee.geometry,st=se===null?Ee.material:se,lt=Ee.group;Ye.layers.test(re.layers)&&Ta(Ye,$,re,Ve,st,lt)}}function Ta(L,$,re,se,q,Te){L.onBeforeRender(w,$,re,se,q,Te),L.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),q.onBeforeRender(w,$,re,se,L,Te),q.transparent===!0&&q.side===Gn&&q.forceSinglePass===!1?(q.side=Wn,q.needsUpdate=!0,w.renderBufferDirect(re,$,se,q,L,Te),q.side=Fr,q.needsUpdate=!0,w.renderBufferDirect(re,$,se,q,L,Te),q.side=Gn):w.renderBufferDirect(re,$,se,q,L,Te),L.onAfterRender(w,$,re,se,q,Te)}function _s(L,$,re){$.isScene!==!0&&($=wt);const se=Ze.get(L),q=m.state.lights,Te=m.state.shadowsArray,Ee=q.state.version,Ye=Xe.getParameters(L,q.state,Te,$,re),Ve=Xe.getProgramCacheKey(Ye);let st=se.programs;se.environment=L.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(L.isMeshStandardMaterial?te:P).get(L.envMap||se.environment),se.envMapRotation=se.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,st===void 0&&(L.addEventListener("dispose",ut),st=new Map,se.programs=st);let lt=st.get(Ve);if(lt!==void 0){if(se.currentProgram===lt&&se.lightsStateVersion===Ee)return bi(L,Ye),lt}else Ye.uniforms=Xe.getUniforms(L),L.onBeforeCompile(Ye,w),lt=Xe.acquireProgram(Ye,Ve),st.set(Ve,lt),se.uniforms=Ye.uniforms;const $e=se.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&($e.clippingPlanes=Me.uniform),bi(L,Ye),se.needsLights=Pc(L),se.lightsStateVersion=Ee,se.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),se.currentProgram=lt,se.uniformsList=null,lt}function Aa(L){if(L.uniformsList===null){const $=L.currentProgram.getUniforms();L.uniformsList=pc.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function bi(L,$){const re=Ze.get(L);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Ca(L,$,re,se,q){$.isScene!==!0&&($=wt),k.resetTextureUnits();const Te=$.fog,Ee=se.isMeshStandardMaterial?$.environment:null,Ye=z===null?w.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Eo,Ve=(se.isMeshStandardMaterial?te:P).get(se.envMap||Ee),st=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!re.morphAttributes.position,Et=!!re.morphAttributes.normal,Nt=!!re.morphAttributes.color;let Mt=Or;se.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Mt=w.toneMapping);const _n=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,dt=_n!==void 0?_n.length:0,Ke=Ze.get(se),di=m.state.lights;if(de===!0&&(ge===!0||L!==R)){const Rn=L===R&&se.id===C;Me.setState(se,L,Rn)}let Ct=!1;se.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==di.state.version||Ke.outputColorSpace!==Ye||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==Ve||se.fog===!0&&Ke.fog!==Te||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Me.numPlanes||Ke.numIntersection!==Me.numIntersection)||Ke.vertexAlphas!==st||Ke.vertexTangents!==lt||Ke.morphTargets!==$e||Ke.morphNormals!==Et||Ke.morphColors!==Nt||Ke.toneMapping!==Mt||Ke.morphTargetsCount!==dt)&&(Ct=!0):(Ct=!0,Ke.__version=se.version);let yn=Ke.currentProgram;Ct===!0&&(yn=_s(se,$,q));let hi=!1,sn=!1,Ti=!1;const Ft=yn.getUniforms(),Jn=Ke.uniforms;if(Je.useProgram(yn.program)&&(hi=!0,sn=!0,Ti=!0),se.id!==C&&(C=se.id,sn=!0),hi||R!==L){Je.buffers.depth.getReversed()?(fe.copy(L.projectionMatrix),Gy(fe),Wy(fe),Ft.setValue(Y,"projectionMatrix",fe)):Ft.setValue(Y,"projectionMatrix",L.projectionMatrix),Ft.setValue(Y,"viewMatrix",L.matrixWorldInverse);const Qn=Ft.map.cameraPosition;Qn!==void 0&&Qn.setValue(Y,be.setFromMatrixPosition(L.matrixWorld)),ht.logarithmicDepthBuffer&&Ft.setValue(Y,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ft.setValue(Y,"isOrthographic",L.isOrthographicCamera===!0),R!==L&&(R=L,sn=!0,Ti=!0)}if(q.isSkinnedMesh){Ft.setOptional(Y,q,"bindMatrix"),Ft.setOptional(Y,q,"bindMatrixInverse");const Rn=q.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ft.setValue(Y,"boneTexture",Rn.boneTexture,k))}q.isBatchedMesh&&(Ft.setOptional(Y,q,"batchingTexture"),Ft.setValue(Y,"batchingTexture",q._matricesTexture,k),Ft.setOptional(Y,q,"batchingIdTexture"),Ft.setValue(Y,"batchingIdTexture",q._indirectTexture,k),Ft.setOptional(Y,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(Y,"batchingColorTexture",q._colorsTexture,k));const zi=re.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&rt.update(q,re,yn),(sn||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,Ft.setValue(Y,"receiveShadow",q.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Jn.envMap.value=Ve,Jn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(Jn.envMapIntensity.value=$.environmentIntensity),sn&&(Ft.setValue(Y,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&Ra(Jn,Ti),Te&&se.fog===!0&&Pe.refreshFogUniforms(Jn,Te),Pe.refreshMaterialUniforms(Jn,se,V,ue,m.state.transmissionRenderTarget[L.id]),pc.upload(Y,Aa(Ke),Jn,k)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(pc.upload(Y,Aa(Ke),Jn,k),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ft.setValue(Y,"center",q.center),Ft.setValue(Y,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(Y,"normalMatrix",q.normalMatrix),Ft.setValue(Y,"modelMatrix",q.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Rn=se.uniformsGroups;for(let Qn=0,kn=Rn.length;Qn<kn;Qn++){const Na=Rn[Qn];X.update(Na,yn),X.bind(Na,yn)}}return yn}function Ra(L,$){L.ambientLightColor.needsUpdate=$,L.lightProbe.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function Pc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,$,re){Ze.get(L.texture).__webglTexture=$,Ze.get(L.depthTexture).__webglTexture=re;const se=Ze.get(L);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,$){const re=Ze.get(L);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,re=0){z=L,U=$,I=re;let se=!0,q=null,Te=!1,Ee=!1;if(L){const Ve=Ze.get(L);if(Ve.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(Y.FRAMEBUFFER,null),se=!1;else if(Ve.__webglFramebuffer===void 0)k.setupRenderTarget(L);else if(Ve.__hasExternalTextures)k.rebindTextures(L,Ze.get(L.texture).__webglTexture,Ze.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const $e=L.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&Ze.has($e)&&(L.width!==$e.image.width||L.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(L)}}const st=L.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Ee=!0);const lt=Ze.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(lt[$])?q=lt[$][re]:q=lt[$],Te=!0):L.samples>0&&k.useMultisampledRTT(L)===!1?q=Ze.get(L).__webglMultisampledFramebuffer:Array.isArray(lt)?q=lt[re]:q=lt,B.copy(L.viewport),Q.copy(L.scissor),K=L.scissorTest}else B.copy(F).multiplyScalar(V).floor(),Q.copy(oe).multiplyScalar(V).floor(),K=Ne;if(Je.bindFramebuffer(Y.FRAMEBUFFER,q)&&se&&Je.drawBuffers(L,q),Je.viewport(B),Je.scissor(Q),Je.setScissorTest(K),Te){const Ve=Ze.get(L.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ve.__webglTexture,re)}else if(Ee){const Ve=Ze.get(L.texture),st=$||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ve.__webglTexture,re||0,st)}C=-1},this.readRenderTargetPixels=function(L,$,re,se,q,Te,Ee){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){Je.bindFramebuffer(Y.FRAMEBUFFER,Ye);try{const Ve=L.texture,st=Ve.format,lt=Ve.type;if(!ht.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-se&&re>=0&&re<=L.height-q&&Y.readPixels($,re,se,q,ct.convert(st),ct.convert(lt),Te)}finally{const Ve=z!==null?Ze.get(z).__webglFramebuffer:null;Je.bindFramebuffer(Y.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(L,$,re,se,q,Te,Ee){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ze.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){const Ve=L.texture,st=Ve.format,lt=Ve.type;if(!ht.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=L.width-se&&re>=0&&re<=L.height-q){Je.bindFramebuffer(Y.FRAMEBUFFER,Ye);const $e=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.bufferData(Y.PIXEL_PACK_BUFFER,Te.byteLength,Y.STREAM_READ),Y.readPixels($,re,se,q,ct.convert(st),ct.convert(lt),0);const Et=z!==null?Ze.get(z).__webglFramebuffer:null;Je.bindFramebuffer(Y.FRAMEBUFFER,Et);const Nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Vy(Y,Nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,$e),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Te),Y.deleteBuffer($e),Y.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,$=null,re=0){L.isTexture!==!0&&(da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,L=arguments[1]);const se=Math.pow(2,-re),q=Math.floor(L.image.width*se),Te=Math.floor(L.image.height*se),Ee=$!==null?$.x:0,Ye=$!==null?$.y:0;k.setTexture2D(L,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,re,0,0,Ee,Ye,q,Te),Je.unbindTexture()},this.copyTextureToTexture=function(L,$,re=null,se=null,q=0){L.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1],$=arguments[2],q=arguments[3]||0,re=null);let Te,Ee,Ye,Ve,st,lt,$e,Et,Nt;const Mt=L.isCompressedTexture?L.mipmaps[q]:L.image;re!==null?(Te=re.max.x-re.min.x,Ee=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,st=re.min.y,lt=re.isBox3?re.min.z:0):(Te=Mt.width,Ee=Mt.height,Ye=Mt.depth||1,Ve=0,st=0,lt=0),se!==null?($e=se.x,Et=se.y,Nt=se.z):($e=0,Et=0,Nt=0);const _n=ct.convert($.format),dt=ct.convert($.type);let Ke;$.isData3DTexture?(k.setTexture3D($,0),Ke=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(k.setTexture2DArray($,0),Ke=Y.TEXTURE_2D_ARRAY):(k.setTexture2D($,0),Ke=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);const di=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ct=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),yn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),hi=Y.getParameter(Y.UNPACK_SKIP_ROWS),sn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Mt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Mt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ve),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,st),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,lt);const Ti=L.isDataArrayTexture||L.isData3DTexture,Ft=$.isDataArrayTexture||$.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Jn=Ze.get(L),zi=Ze.get($),Rn=Ze.get(Jn.__renderTarget),Qn=Ze.get(zi.__renderTarget);Je.bindFramebuffer(Y.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Je.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let kn=0;kn<Ye;kn++)Ti&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.get(L).__webglTexture,q,lt+kn),L.isDepthTexture?(Ft&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.get($).__webglTexture,q,Nt+kn),Y.blitFramebuffer(Ve,st,Te,Ee,$e,Et,Te,Ee,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Ft?Y.copyTexSubImage3D(Ke,q,$e,Et,Nt+kn,Ve,st,Te,Ee):Y.copyTexSubImage2D(Ke,q,$e,Et,Nt+kn,Ve,st,Te,Ee);Je.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Je.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ft?L.isDataTexture||L.isData3DTexture?Y.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,Mt.data):Y.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt):L.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt.data):L.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,q,$e,Et,Mt.width,Mt.height,_n,Mt.data):Y.texSubImage2D(Y.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,di),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ct),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,yn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,hi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,sn),q===0&&$.generateMipmaps&&Y.generateMipmap(Ke),Je.unbindTexture()},this.copyTextureToTexture3D=function(L,$,re=null,se=null,q=0){return L.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,L=arguments[2],$=arguments[3],q=arguments[4]||0),da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,$,re,se,q)},this.initRenderTarget=function(L){Ze.get(L).__webglFramebuffer===void 0&&k.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?k.setTextureCube(L,0):L.isData3DTexture?k.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?k.setTexture2DArray(L,0):k.setTexture2D(L,0),Je.unbindTexture()},this.resetState=function(){U=0,I=0,z=null,Je.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class sf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(e),this.density=t}clone(){return new sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class tb extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class nb{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new G;class yc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Di(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=kt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),r=kt(r,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new wi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nx extends xs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const aa=new G,io=new G,ro=new G,so=new Re,la=new Re,ix=new Bt,Ql=new G,ca=new G,ec=new G,V0=new Re,Vd=new Re,G0=new Re;class ib extends cn{constructor(e=new nx){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new An;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new nb(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new yc(r,3,0,!1)),no.setAttribute("uv",new yc(r,2,3,!1))}this.geometry=no,this.material=e,this.center=new Re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ro.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const d=this.center;tc(Ql.set(-.5,-.5,0),ro,d,io,o,l),tc(ca.set(.5,-.5,0),ro,d,io,o,l),tc(ec.set(.5,.5,0),ro,d,io,o,l),V0.set(0,0),Vd.set(1,0),G0.set(1,1);let u=e.ray.intersectTriangle(Ql,ca,ec,!1,aa);if(u===null&&(tc(ca.set(-.5,.5,0),ro,d,io,o,l),Vd.set(0,1),u=e.ray.intersectTriangle(Ql,ec,ca,!1,aa),u===null))return;const h=e.ray.origin.distanceTo(aa);h<e.near||h>e.far||t.push({distance:h,point:aa.clone(),uv:ci.getInterpolation(aa,Ql,ca,ec,V0,Vd,G0,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function tc(s,e,t,r,o,l){so.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(la.x=l*so.x-o*so.y,la.y=o*so.x+l*so.y):la.copy(so),s.copy(e),s.x+=la.x,s.y+=la.y,s.applyMatrix4(ix)}class ga extends xs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new G,Mc=new G,W0=new Bt,ua=new Cc,nc=new Ac,Gd=new G,X0=new G;class mc extends cn{constructor(e=new An,t=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Sc.fromBufferAttribute(t,o-1),Mc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Sc.distanceTo(Mc);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),nc.copy(r.boundingSphere),nc.applyMatrix4(o),nc.radius+=l,e.ray.intersectsSphere(nc)===!1)return;W0.copy(o).invert(),ua.copy(e.ray).applyMatrix4(W0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,g=this.isLineSegments?2:1,x=r.index,y=r.attributes.position;if(x!==null){const M=Math.max(0,d.start),E=Math.min(x.count,d.start+d.count);for(let b=M,S=E-1;b<S;b+=g){const m=x.getX(b),A=x.getX(b+1),N=ic(this,e,ua,h,m,A);N&&t.push(N)}if(this.isLineLoop){const b=x.getX(E-1),S=x.getX(M),m=ic(this,e,ua,h,b,S);m&&t.push(m)}}else{const M=Math.max(0,d.start),E=Math.min(y.count,d.start+d.count);for(let b=M,S=E-1;b<S;b+=g){const m=ic(this,e,ua,h,b,b+1);m&&t.push(m)}if(this.isLineLoop){const b=ic(this,e,ua,h,E-1,M);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function ic(s,e,t,r,o,l){const d=s.geometry.attributes.position;if(Sc.fromBufferAttribute(d,o),Mc.fromBufferAttribute(d,l),t.distanceSqToSegment(Sc,Mc,Gd,X0)>r)return;Gd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Gd);if(!(h<e.near||h>e.far))return{distance:h,point:X0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Y0=new G,$0=new G;class rb extends mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Y0.fromBufferAttribute(t,o),$0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Y0.distanceTo($0);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sb extends In{constructor(e,t,r,o,l,d,u,h,g){super(e,t,r,o,l,d,u,h,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let d;t?d=t:d=e*r[l-1];let u=0,h=l-1,g;for(;u<=h;)if(o=Math.floor(u+(h-u)/2),g=r[o]-d,g<0)u=o+1;else if(g>0)h=o-1;else{h=o;break}if(o=h,r[o]===d)return o/(l-1);const x=r[o],y=r[o+1]-x,M=(d-x)/y;return(o+M)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const d=this.getPoint(o),u=this.getPoint(l),h=t||(d.isVector2?new Re:new G);return h.copy(u).sub(d).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new G,o=[],l=[],d=[],u=new G,h=new Bt;for(let M=0;M<=e;M++){const E=M/e;o[M]=this.getTangentAt(E,new G)}l[0]=new G,d[0]=new G;let g=Number.MAX_VALUE;const x=Math.abs(o[0].x),v=Math.abs(o[0].y),y=Math.abs(o[0].z);x<=g&&(g=x,r.set(1,0,0)),v<=g&&(g=v,r.set(0,1,0)),y<=g&&r.set(0,0,1),u.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],u),d[0].crossVectors(o[0],l[0]);for(let M=1;M<=e;M++){if(l[M]=l[M-1].clone(),d[M]=d[M-1].clone(),u.crossVectors(o[M-1],o[M]),u.length()>Number.EPSILON){u.normalize();const E=Math.acos(vn(o[M-1].dot(o[M]),-1,1));l[M].applyMatrix4(h.makeRotationAxis(u,E))}d[M].crossVectors(o[M],l[M])}if(t===!0){let M=Math.acos(vn(l[0].dot(l[e]),-1,1));M/=e,o[0].dot(u.crossVectors(l[0],l[e]))>0&&(M=-M);for(let E=1;E<=e;E++)l[E].applyMatrix4(h.makeRotationAxis(o[E],M*E)),d[E].crossVectors(o[E],l[E])}return{tangents:o,normals:l,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class of extends ki{constructor(e=0,t=0,r=1,o=1,l=0,d=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=d,this.aClockwise=u,this.aRotation=h}getPoint(e,t=new Re){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const d=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(d?l=0:l=o),this.aClockwise===!0&&!d&&(l===o?l=-o:l=l-o);const u=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(u),g=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const x=Math.cos(this.aRotation),v=Math.sin(this.aRotation),y=h-this.aX,M=g-this.aY;h=y*x-M*v+this.aX,g=y*v+M*x+this.aY}return r.set(h,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ob extends of{constructor(e,t,r,o,l,d){super(e,t,r,r,o,l,d),this.isArcCurve=!0,this.type="ArcCurve"}}function af(){let s=0,e=0,t=0,r=0;function o(l,d,u,h){s=l,e=u,t=-3*l+3*d-2*u-h,r=2*l-2*d+u+h}return{initCatmullRom:function(l,d,u,h,g){o(d,u,g*(u-l),g*(h-d))},initNonuniformCatmullRom:function(l,d,u,h,g,x,v){let y=(d-l)/g-(u-l)/(g+x)+(u-d)/x,M=(u-d)/x-(h-d)/(x+v)+(h-u)/v;y*=x,M*=x,o(d,u,y,M)},calc:function(l){const d=l*l,u=d*l;return s+e*l+t*d+r*u}}}const rc=new G,Wd=new af,Xd=new af,Yd=new af;class ab extends ki{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new G){const r=t,o=this.points,l=o.length,d=(l-(this.closed?0:1))*e;let u=Math.floor(d),h=d-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l)+1)*l:h===0&&u===l-1&&(u=l-2,h=1);let g,x;this.closed||u>0?g=o[(u-1)%l]:(rc.subVectors(o[0],o[1]).add(o[0]),g=rc);const v=o[u%l],y=o[(u+1)%l];if(this.closed||u+2<l?x=o[(u+2)%l]:(rc.subVectors(o[l-1],o[l-2]).add(o[l-1]),x=rc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(g.distanceToSquared(v),M),b=Math.pow(v.distanceToSquared(y),M),S=Math.pow(y.distanceToSquared(x),M);b<1e-4&&(b=1),E<1e-4&&(E=b),S<1e-4&&(S=b),Wd.initNonuniformCatmullRom(g.x,v.x,y.x,x.x,E,b,S),Xd.initNonuniformCatmullRom(g.y,v.y,y.y,x.y,E,b,S),Yd.initNonuniformCatmullRom(g.z,v.z,y.z,x.z,E,b,S)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(g.x,v.x,y.x,x.x,this.tension),Xd.initCatmullRom(g.y,v.y,y.y,x.y,this.tension),Yd.initCatmullRom(g.z,v.z,y.z,x.z,this.tension));return r.set(Wd.calc(h),Xd.calc(h),Yd.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new G().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function q0(s,e,t,r,o){const l=(r-e)*.5,d=(o-t)*.5,u=s*s,h=s*u;return(2*t-2*r+l+d)*h+(-3*t+3*r-2*l-d)*u+l*s+t}function lb(s,e){const t=1-s;return t*t*e}function cb(s,e){return 2*(1-s)*s*e}function ub(s,e){return s*s*e}function xa(s,e,t,r){return lb(s,e)+cb(s,t)+ub(s,r)}function db(s,e){const t=1-s;return t*t*t*e}function hb(s,e){const t=1-s;return 3*t*t*s*e}function fb(s,e){return 3*(1-s)*s*s*e}function pb(s,e){return s*s*s*e}function va(s,e,t,r,o){return db(s,e)+hb(s,t)+fb(s,r)+pb(s,o)}class rx extends ki{constructor(e=new Re,t=new Re,r=new Re,o=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Re){const r=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return r.set(va(e,o.x,l.x,d.x,u.x),va(e,o.y,l.y,d.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mb extends ki{constructor(e=new G,t=new G,r=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return r.set(va(e,o.x,l.x,d.x,u.x),va(e,o.y,l.y,d.y,u.y),va(e,o.z,l.z,d.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sx extends ki{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gb extends ki{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends ki{constructor(e=new Re,t=new Re,r=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Re){const r=t,o=this.v0,l=this.v1,d=this.v2;return r.set(xa(e,o.x,l.x,d.x),xa(e,o.y,l.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xb extends ki{constructor(e=new G,t=new G,r=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,d=this.v2;return r.set(xa(e,o.x,l.x,d.x),xa(e,o.y,l.y,d.y),xa(e,o.z,l.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ax extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const r=t,o=this.points,l=(o.length-1)*e,d=Math.floor(l),u=l-d,h=o[d===0?d:d-1],g=o[d],x=o[d>o.length-2?o.length-1:d+1],v=o[d>o.length-3?o.length-1:d+2];return r.set(q0(u,h.x,g.x,x.x,v.x),q0(u,h.y,g.y,x.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Re().fromArray(o))}return this}}var K0=Object.freeze({__proto__:null,ArcCurve:ob,CatmullRomCurve3:ab,CubicBezierCurve:rx,CubicBezierCurve3:mb,EllipseCurve:of,LineCurve:sx,LineCurve3:gb,QuadraticBezierCurve:ox,QuadraticBezierCurve3:xb,SplineCurve:ax});class vb extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const d=o[l]-r,u=this.curves[l],h=u.getLength(),g=h===0?0:1-d/h;return u.getPointAt(g,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const d=l[o],u=d.isEllipseCurve?e*2:d.isLineCurve||d.isLineCurve3?1:d.isSplineCurve?e*d.points.length:e,h=d.getPoints(u);for(let g=0;g<h.length;g++){const x=h[g];r&&r.equals(x)||(t.push(x),r=x)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new K0[o.type]().fromJSON(o))}return this}}class Z0 extends vb{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new sx(this.currentPoint.clone(),new Re(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new ox(this.currentPoint.clone(),new Re(e,t),new Re(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,d){const u=new rx(this.currentPoint.clone(),new Re(e,t),new Re(r,o),new Re(l,d));return this.curves.push(u),this.currentPoint.set(l,d),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new ax(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,d){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+u,t+h,r,o,l,d),this}absarc(e,t,r,o,l,d){return this.absellipse(e,t,r,r,o,l,d),this}ellipse(e,t,r,o,l,d,u,h){const g=this.currentPoint.x,x=this.currentPoint.y;return this.absellipse(e+g,t+x,r,o,l,d,u,h),this}absellipse(e,t,r,o,l,d,u,h){const g=new of(e,t,r,o,l,d,u,h);if(this.curves.length>0){const v=g.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(g);const x=g.getPoint(1);return this.currentPoint.copy(x),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class So extends An{constructor(e=1,t=1,r=1,o=32,l=1,d=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:h};const g=this;o=Math.floor(o),l=Math.floor(l);const x=[],v=[],y=[],M=[];let E=0;const b=[],S=r/2;let m=0;A(),d===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(x),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(y,3)),this.setAttribute("uv",new nn(M,2));function A(){const w=new G,D=new G;let U=0;const I=(t-e)/r;for(let z=0;z<=l;z++){const C=[],R=z/l,B=R*(t-e)+e;for(let Q=0;Q<=o;Q++){const K=Q/o,ae=K*h+u,j=Math.sin(ae),ne=Math.cos(ae);D.x=B*j,D.y=-R*r+S,D.z=B*ne,v.push(D.x,D.y,D.z),w.set(j,I,ne).normalize(),y.push(w.x,w.y,w.z),M.push(K,1-R),C.push(E++)}b.push(C)}for(let z=0;z<o;z++)for(let C=0;C<l;C++){const R=b[C][z],B=b[C+1][z],Q=b[C+1][z+1],K=b[C][z+1];(e>0||C!==0)&&(x.push(R,B,K),U+=3),(t>0||C!==l-1)&&(x.push(B,Q,K),U+=3)}g.addGroup(m,U,0),m+=U}function N(w){const D=E,U=new Re,I=new G;let z=0;const C=w===!0?e:t,R=w===!0?1:-1;for(let Q=1;Q<=o;Q++)v.push(0,S*R,0),y.push(0,R,0),M.push(.5,.5),E++;const B=E;for(let Q=0;Q<=o;Q++){const ae=Q/o*h+u,j=Math.cos(ae),ne=Math.sin(ae);I.x=C*ne,I.y=S*R,I.z=C*j,v.push(I.x,I.y,I.z),y.push(0,R,0),U.x=j*.5+.5,U.y=ne*.5*R+.5,M.push(U.x,U.y),E++}for(let Q=0;Q<o;Q++){const K=D+Q,ae=B+Q;w===!0?x.push(ae,ae+1,K):x.push(ae+1,ae,K),z+=3}g.addGroup(m,z,w===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lx extends Z0{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Z0().fromJSON(o))}return this}}const _b={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=cx(s,0,o,t,!0);const d=[];if(!l||l.next===l.prev)return d;let u,h,g,x,v,y,M;if(r&&(l=wb(s,e,l,t)),s.length>80*t){u=g=s[0],h=x=s[1];for(let E=t;E<o;E+=t)v=s[E],y=s[E+1],v<u&&(u=v),y<h&&(h=y),v>g&&(g=v),y>x&&(x=y);M=Math.max(g-u,x-h),M=M!==0?32767/M:0}return Sa(l,d,t,u,h,M,0),d}};function cx(s,e,t,r,o){let l,d;if(o===Ub(s,e,t,r)>0)for(l=e;l<t;l+=r)d=J0(l,s[l],s[l+1],d);else for(l=t-r;l>=e;l-=r)d=J0(l,s[l],s[l+1],d);return d&&Nc(d,d.next)&&(Ea(d),d=d.next),d}function ms(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(Nc(t,t.next)||qt(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Sa(s,e,t,r,o,l,d){if(!s)return;!d&&l&&Rb(s,r,o,l);let u=s,h,g;for(;s.prev!==s.next;){if(h=s.prev,g=s.next,l?Sb(s,r,o,l):yb(s)){e.push(h.i/t|0),e.push(s.i/t|0),e.push(g.i/t|0),Ea(s),s=g.next,u=g.next;continue}if(s=g,s===u){d?d===1?(s=Mb(ms(s),e,t),Sa(s,e,t,r,o,l,2)):d===2&&Eb(s,e,t,r,o,l):Sa(ms(s),e,t,r,o,l,1);break}}}function yb(s){const e=s.prev,t=s,r=s.next;if(qt(e,t,r)>=0)return!1;const o=e.x,l=t.x,d=r.x,u=e.y,h=t.y,g=r.y,x=o<l?o<d?o:d:l<d?l:d,v=u<h?u<g?u:g:h<g?h:g,y=o>l?o>d?o:d:l>d?l:d,M=u>h?u>g?u:g:h>g?h:g;let E=r.next;for(;E!==e;){if(E.x>=x&&E.x<=y&&E.y>=v&&E.y<=M&&lo(o,u,l,h,d,g,E.x,E.y)&&qt(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function Sb(s,e,t,r){const o=s.prev,l=s,d=s.next;if(qt(o,l,d)>=0)return!1;const u=o.x,h=l.x,g=d.x,x=o.y,v=l.y,y=d.y,M=u<h?u<g?u:g:h<g?h:g,E=x<v?x<y?x:y:v<y?v:y,b=u>h?u>g?u:g:h>g?h:g,S=x>v?x>y?x:y:v>y?v:y,m=zh(M,E,e,t,r),A=zh(b,S,e,t,r);let N=s.prevZ,w=s.nextZ;for(;N&&N.z>=m&&w&&w.z<=A;){if(N.x>=M&&N.x<=b&&N.y>=E&&N.y<=S&&N!==o&&N!==d&&lo(u,x,h,v,g,y,N.x,N.y)&&qt(N.prev,N,N.next)>=0||(N=N.prevZ,w.x>=M&&w.x<=b&&w.y>=E&&w.y<=S&&w!==o&&w!==d&&lo(u,x,h,v,g,y,w.x,w.y)&&qt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;N&&N.z>=m;){if(N.x>=M&&N.x<=b&&N.y>=E&&N.y<=S&&N!==o&&N!==d&&lo(u,x,h,v,g,y,N.x,N.y)&&qt(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;w&&w.z<=A;){if(w.x>=M&&w.x<=b&&w.y>=E&&w.y<=S&&w!==o&&w!==d&&lo(u,x,h,v,g,y,w.x,w.y)&&qt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Mb(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!Nc(o,l)&&ux(o,r,r.next,l)&&Ma(o,l)&&Ma(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ea(r),Ea(r.next),r=s=l),r=r.next}while(r!==s);return ms(r)}function Eb(s,e,t,r,o,l){let d=s;do{let u=d.next.next;for(;u!==d.prev;){if(d.i!==u.i&&Lb(d,u)){let h=dx(d,u);d=ms(d,d.next),h=ms(h,h.next),Sa(d,e,t,r,o,l,0),Sa(h,e,t,r,o,l,0);return}u=u.next}d=d.next}while(d!==s)}function wb(s,e,t,r){const o=[];let l,d,u,h,g;for(l=0,d=e.length;l<d;l++)u=e[l]*r,h=l<d-1?e[l+1]*r:s.length,g=cx(s,u,h,r,!1),g===g.next&&(g.steiner=!0),o.push(Pb(g));for(o.sort(bb),l=0;l<o.length;l++)t=Tb(o[l],t);return t}function bb(s,e){return s.x-e.x}function Tb(s,e){const t=Ab(s,e);if(!t)return e;const r=dx(t,s);return ms(r,r.next),ms(t,t.next)}function Ab(s,e){let t=e,r=-1/0,o;const l=s.x,d=s.y;do{if(d<=t.y&&d>=t.next.y&&t.next.y!==t.y){const y=t.x+(d-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=l&&y>r&&(r=y,o=t.x<t.next.x?t:t.next,y===l))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,h=o.x,g=o.y;let x=1/0,v;t=o;do l>=t.x&&t.x>=h&&l!==t.x&&lo(d<g?l:r,d,h,g,d<g?r:l,d,t.x,t.y)&&(v=Math.abs(d-t.y)/(l-t.x),Ma(t,s)&&(v<x||v===x&&(t.x>o.x||t.x===o.x&&Cb(o,t)))&&(o=t,x=v)),t=t.next;while(t!==u);return o}function Cb(s,e){return qt(s.prev,s,e.prev)<0&&qt(e.next,s,s.next)<0}function Rb(s,e,t,r){let o=s;do o.z===0&&(o.z=zh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Nb(o)}function Nb(s){let e,t,r,o,l,d,u,h,g=1;do{for(t=s,s=null,l=null,d=0;t;){for(d++,r=t,u=0,e=0;e<g&&(u++,r=r.nextZ,!!r);e++);for(h=g;u>0||h>0&&r;)u!==0&&(h===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,u--):(o=r,r=r.nextZ,h--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,g*=2}while(d>1);return s}function zh(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Pb(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lo(s,e,t,r,o,l,d,u){return(o-d)*(e-u)>=(s-d)*(l-u)&&(s-d)*(r-u)>=(t-d)*(e-u)&&(t-d)*(l-u)>=(o-d)*(r-u)}function Lb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Db(s,e)&&(Ma(s,e)&&Ma(e,s)&&Ib(s,e)&&(qt(s.prev,s,e.prev)||qt(s,e.prev,e))||Nc(s,e)&&qt(s.prev,s,s.next)>0&&qt(e.prev,e,e.next)>0)}function qt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nc(s,e){return s.x===e.x&&s.y===e.y}function ux(s,e,t,r){const o=oc(qt(s,e,t)),l=oc(qt(s,e,r)),d=oc(qt(t,r,s)),u=oc(qt(t,r,e));return!!(o!==l&&d!==u||o===0&&sc(s,t,e)||l===0&&sc(s,r,e)||d===0&&sc(t,s,r)||u===0&&sc(t,e,r))}function sc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oc(s){return s>0?1:s<0?-1:0}function Db(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ux(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ma(s,e){return qt(s.prev,s,s.next)<0?qt(s,e,s.next)>=0&&qt(s,s.prev,e)>=0:qt(s,e,s.prev)<0||qt(s,s.next,e)<0}function Ib(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function dx(s,e){const t=new Bh(s.i,s.x,s.y),r=new Bh(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function J0(s,e,t,r){const o=new Bh(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ub(s,e,t,r){let o=0;for(let l=e,d=t-r;l<t;l+=r)o+=(s[d]-s[l])*(s[l+1]+s[d+1]),d=l;return o}class _a{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return _a.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Q0(e),eg(r,e);let d=e.length;t.forEach(Q0);for(let h=0;h<t.length;h++)o.push(d),d+=t[h].length,eg(r,t[h]);const u=_b.triangulate(r,o);for(let h=0;h<u.length;h+=3)l.push(u.slice(h,h+3));return l}}function Q0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function eg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class po extends An{constructor(e=.5,t=1,r=32,o=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:d},r=Math.max(3,r),o=Math.max(1,o);const u=[],h=[],g=[],x=[];let v=e;const y=(t-e)/o,M=new G,E=new Re;for(let b=0;b<=o;b++){for(let S=0;S<=r;S++){const m=l+S/r*d;M.x=v*Math.cos(m),M.y=v*Math.sin(m),h.push(M.x,M.y,M.z),g.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,x.push(E.x,E.y)}v+=y}for(let b=0;b<o;b++){const S=b*(r+1);for(let m=0;m<r;m++){const A=m+S,N=A,w=A+r+1,D=A+r+2,U=A+1;u.push(N,w,U),u.push(w,D,U)}}this.setIndex(u),this.setAttribute("position",new nn(h,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lf extends An{constructor(e=new lx([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],l=[],d=[];let u=0,h=0;if(Array.isArray(e)===!1)g(e);else for(let x=0;x<e.length;x++)g(e[x]),this.addGroup(u,h,x),u+=h,h=0;this.setIndex(r),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(l,3)),this.setAttribute("uv",new nn(d,2));function g(x){const v=o.length/3,y=x.extractPoints(t);let M=y.shape;const E=y.holes;_a.isClockWise(M)===!1&&(M=M.reverse());for(let S=0,m=E.length;S<m;S++){const A=E[S];_a.isClockWise(A)===!0&&(E[S]=A.reverse())}const b=_a.triangulateShape(M,E);for(let S=0,m=E.length;S<m;S++){const A=E[S];M=M.concat(A)}for(let S=0,m=M.length;S<m;S++){const A=M[S];o.push(A.x,A.y,0),l.push(0,0,1),d.push(A.x,A.y)}for(let S=0,m=b.length;S<m;S++){const A=b[S],N=A[0]+v,w=A[1]+v,D=A[2]+v;r.push(N,w,D),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kb(t,e)}static fromJSON(e,t){const r=[];for(let o=0,l=e.shapes.length;o<l;o++){const d=t[e.shapes[o]];r.push(d)}return new lf(r,e.curveSegments)}}function kb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const o=s[t];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e}class $t extends xs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fg,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ob extends hx{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $d=new Bt,tg=new G,ng=new G;class Fb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nf,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(tg),ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ng),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zb extends Fb{constructor(){super(new Kg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ig extends hx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new zb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rg=new Bt;class Bb{constructor(e,t,r=0,o=1/0){this.ray=new Cc(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rg),this}intersectObject(e,t=!0,r=[]){return jh(e,this,r,t),r.sort(sg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)jh(e[o],this,r,t);return r.sort(sg),r}}function sg(s,e){return s.distance-e.distance}function jh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let d=0,u=l.length;d<u;d++)jh(l[d],e,t,!0)}}class og{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jb extends rb{constructor(e=10,t=10,r=4473924,o=8947848){r=new _t(r),o=new _t(o);const l=t/2,d=e/t,u=e/2,h=[],g=[];for(let y=0,M=0,E=-u;y<=t;y++,E+=d){h.push(-u,0,E,u,0,E),h.push(E,0,-u,E,0,u);const b=y===l?r:o;b.toArray(g,M),M+=3,b.toArray(g,M),M+=3,b.toArray(g,M),M+=3,b.toArray(g,M),M+=3}const x=new An;x.setAttribute("position",new nn(h,3)),x.setAttribute("color",new nn(g,3));const v=new ga({vertexColors:!0,toneMapped:!1});super(x,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Hb extends gs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);const ag={type:"change"},cf={type:"start"},fx={type:"end"},ac=new Cc,lg=new Ir,Vb=Math.cos(70*jy.DEG2RAD),ln=new G,Vn=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6;class Gb extends Hb{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new fs,this._lastTargetPosition=new G,this._quat=new fs().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new og,this._sphericalDelta=new og,this._scale=1,this._panOffset=new G,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new G,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xb.bind(this),this._onPointerDown=Wb.bind(this),this._onPointerUp=Yb.bind(this),this._onContextMenu=eT.bind(this),this._onMouseWheel=Kb.bind(this),this._onKeyDown=Zb.bind(this),this._onTouchStart=Jb.bind(this),this._onTouchMove=Qb.bind(this),this._onMouseDown=$b.bind(this),this._onMouseMove=qb.bind(this),this._interceptControlDown=tT.bind(this),this._interceptControlUp=nT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ag),this.update(),this.state=Ot.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=d!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const u=ln.length();d=this._clampDistance(u*this._scale);const h=u-d;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const g=new G(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(u),this.object.updateMatrixWorld(),d=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<Vb?this.object.lookAt(this.target):(lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane(lg,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,d=r.width,u=r.height;this._mouse.x=o/d*2-1,this._mouse.y=-(l/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(d,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Wb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Xb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Yb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fx),this.state=Ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $b(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ot.DOLLY;break;case co.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ot.ROTATE}break;case co.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(cf)}function qb(s){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Kb(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(s.preventDefault(),this.dispatchEvent(cf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fx))}function Zb(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Jb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ot.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ot.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(cf)}function Qb(s){switch(this._trackPointer(s),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ot.NONE}}function eT(s){this.enabled!==!1&&s.preventDefault()}function tT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const fa=(s,e,t=0)=>[s,t,-e];function pa(s,e="#38bdf8",t="rgba(5,8,13,0.78)"){const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.fillStyle=t,o.beginPath(),o.roundRect(6,8,244,48,10),o.fill(),o.strokeStyle=e,o.lineWidth=3,o.stroke(),o.font="bold 26px Inter, sans-serif",o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",o.fillText(s,128,33);const l=new sb(r);l.needsUpdate=!0;const d=new nx({map:l,transparent:!0,depthTest:!1}),u=new ib(d);return u.scale.set(2.4,.6,1),u}function iT(s){const e=new ui;e.userData={robotId:s};const t=new $t({color:1450030,metalness:.65,roughness:.35}),r=new pt(new Gt(.95,.24,.68),t);r.position.y=.2,r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=new $t({color:2241095,metalness:.5,roughness:.4}),l=new pt(new Gt(.84,.08,.58),o);l.position.y=.35,l.castShadow=!0,e.add(l);const d=new $t({color:55551,emissive:55551,emissiveIntensity:1.5,roughness:.2}),u=new pt(new Gt(.98,.045,.71),d);u.position.y=.26,u.name="ledStrip",e.add(u);const h=new pt(new Gt(.06,.08,.42),new $t({color:14742270,emissive:3718648,emissiveIntensity:1.8}));h.position.set(.47,.29,0),e.add(h);const g=new So(.11,.11,.09,14);g.rotateX(Math.PI/2);const x=new $t({color:988970,roughness:.85,metalness:.1}),v=[[.28,.36],[.28,-.36],[-.28,.36],[-.28,-.36]];for(const[m,A]of v){const N=new pt(g,x);N.position.set(m,.11,A),N.castShadow=!0,e.add(N)}const y=new pt(new So(.09,.11,.11,16),new $t({color:959977,emissive:165063,emissiveIntensity:.9,metalness:.8,roughness:.15}));y.position.set(.26,.44,0),e.add(y);const M=new $t({color:14261074,roughness:.72,metalness:.05}),E=new pt(new Gt(.54,.38,.46),M);E.position.set(-.08,.58,0),E.castShadow=!0,E.visible=!1,E.name="cargoBox";const b=new pt(new Gt(.55,.05,.12),new $t({color:3718648,roughness:.4}));b.position.set(0,.18,0),E.add(b),e.add(E);const S=new pt(new po(.62,.72,32),new ir({color:55551,side:Gn,transparent:!0,opacity:.22}));return S.rotation.x=-Math.PI/2,S.position.y=.02,S.name="selectRing",e.add(S),e}function gc(s,e,t=3.2,r=1.1){const o=new ui;o.position.set(s,0,e);const l=new $t({color:2504009,metalness:.72,roughness:.35}),d=new $t({color:959977,metalness:.45,roughness:.45}),u=[11828292,9265976,3900150,4674921,165063,14251782],h=2.8;for(const x of[-t/2,t/2])for(const v of[-r/2,r/2]){const y=new pt(new Gt(.09,h,.09),l);y.position.set(x,h/2,v),y.castShadow=!0,y.receiveShadow=!0,o.add(y)}return[.22,1.12,2.02].forEach((x,v)=>{const y=new pt(new Gt(t+.06,.07,r+.06),d);y.position.y=x,y.castShadow=!0,y.receiveShadow=!0,o.add(y);for(let M=0;M<2;M++){const E=-t/4+M*(t/2),b=new pt(new Gt(1.15,.08,.9),new $t({color:7031855,roughness:.9}));b.position.set(E,x+.08,0),o.add(b);const S=Math.abs(Math.floor(s*7+e*13+v*3+M*5));if(S%5!==0){const m=.42+S%3*.1,A=new pt(new Gt(.95,m,.72),new $t({color:u[S%u.length],roughness:.65,metalness:.1}));A.position.set(E,x+.12+m/2,0),A.castShadow=!0,A.receiveShadow=!0,o.add(A)}}}),o}function rT(s){const e=new ui,t=s.nodes.map(w=>w.pose.x),r=s.nodes.map(w=>w.pose.y),o=Math.min(...t)-3.5,l=Math.max(...t)+3.5,d=Math.min(...r)-3.2,u=Math.max(...r)+3.2,h=l-o,g=u-d,x=(o+l)/2,v=-(d+u)/2,y=new pt(new ps(h,g),new $t({color:725532,roughness:.88,metalness:.12}));y.rotation.x=-Math.PI/2,y.position.set(x,0,v),y.receiveShadow=!0,e.add(y);const M=new jb(Math.max(h,g)+2,Math.round(Math.max(h,g)+2),1454412,991027);M.position.set(x,.006,v),e.add(M);const E=new $t({color:923430,roughness:.65,metalness:.45,transparent:!0,opacity:.55}),b=new pt(new Gt(h,3.2,.2),E);b.position.set(x,1.6,v-g/2),e.add(b);const S=new pt(new Gt(.2,3.2,g),E);S.position.set(x-h/2,1.6,v),e.add(S);const m=new pt(new Gt(.2,3.2,g),E);m.position.set(x+h/2,1.6,v),e.add(m);const A=new Map(s.nodes.map(w=>[w.id,w])),N=new ir({color:1981023});for(const w of s.edges){const D=A.get(w.start_node),U=A.get(w.end_node);if(!D||!U)continue;const I=U.pose.x-D.pose.x,z=U.pose.y-D.pose.y,C=Math.hypot(I,z),R=new pt(new ps(C,.62),N);R.rotation.x=-Math.PI/2,R.rotation.z=Math.atan2(z,I),R.position.set((D.pose.x+U.pose.x)/2,.012,-(D.pose.y+U.pose.y)/2),e.add(R)}for(const w of s.zones){if(!w.polygon||w.polygon.length<3)continue;const D=new lx;w.polygon.forEach(([C,R],B)=>{B===0?D.moveTo(C,R):D.lineTo(C,R)}),D.closePath();const U=new lf(D);U.rotateX(-Math.PI/2);const I=w.zone_type==="speed_limit"?16096779:w.zone_type==="keep_out"?15680580:10033947,z=new pt(U,new ir({color:I,transparent:!0,opacity:w.active?.14:.04,side:Gn}));z.position.y=.018,e.add(z)}for(const w of s.assets){const[D,,U]=fa(w.pose.x,w.pose.y);if(w.asset_type==="pick_station"){const I=new pt(new Gt(1.7,.06,1.5),new $t({color:805486,emissive:165063,emissiveIntensity:.45}));I.position.set(D,.03,U),e.add(I);const z=new pt(new Gt(.18,1.6,.18),new $t({color:55551,emissive:55551,emissiveIntensity:.6}));z.position.set(D-.72,.8,U-.62),e.add(z);const C=pa(w.parent_node.toUpperCase(),"#38bdf8");C.position.set(D,1.9,U),e.add(C)}else if(w.asset_type==="drop_station"){const I=new pt(new Gt(1.8,.07,1.6),new $t({color:413243,emissive:1096065,emissiveIntensity:.5}));I.position.set(D,.035,U),e.add(I);const z=new pt(new Gt(.22,2.2,1.7),new $t({color:1976635,metalness:.6,roughness:.35}));z.position.set(D+.95,1.1,U),e.add(z);const C=pa(w.parent_node.toUpperCase(),"#34d399");C.position.set(D,2.1,U),e.add(C)}else if(w.asset_type==="charging_station"){const I=new pt(new So(.75,.82,.08,24),new $t({color:7877903,emissive:16096779,emissiveIntensity:.65}));I.position.set(D,.04,U),e.add(I);const z=new pt(new Gt(.35,1.35,.35),new $t({color:1976635,metalness:.7,roughness:.3}));z.position.set(D,.68,U+(U<0?-.9:.9)),z.castShadow=!0,e.add(z);const C=new pt(new Gt(.18,.35,.4),new $t({color:16498468,emissive:16096779,emissiveIntensity:1.4}));C.position.set(D,1,U+(U<0?-.9:.9)),e.add(C);const R=pa("CHG","#fbbf24");R.scale.set(1.5,.42,1),R.position.set(D,1.75,U+(U<0?-.9:.9)),e.add(R)}}if(s.name==="warehouse-ai-2"){const w=[4,0,-4],D=[-7.5,-2.5,2.5,7.5];for(const I of w)for(const z of D)I===4&&z===-2.5||e.add(gc(z,-I,3,1.05));const U=[["AISLE A",-10,-7.2],["AISLE B",-10,-3.2],["AISLE C",-10,.8],["AISLE D",-10,4.8]];for(const[I,z,C]of U){const R=pa(I,"#94a3b8","rgba(10,16,25,0.65)");R.scale.set(2,.48,1),R.position.set(z,.45,C),e.add(R)}}else for(const w of[-2.5,2.5])e.add(gc(w,-1.5,2.6,.85)),e.add(gc(w,1.5,2.6,.85));return e}function sT(){const s=De.useRef(null),[e,t]=De.useState([]),r=Ce(m=>m.state),o=Ce(m=>m.selectedRobotId),l=Ce(m=>m.cameraMode),d=Ce(m=>m.showRoutes),u=Ce(m=>m.showLabels),h=Ce(m=>m.showCollisions),g=Ce(m=>m.showHeatmap),x=Ce(m=>m.resetCameraSignal),v=Ce(m=>m.compareResult),y=Ce(m=>m.replayMode),M=Ce(m=>m.replayFrame),E=Ce(m=>m.selectRobot);De.useEffect(()=>{u||t([])},[u]);const b=y&&M&&r?{...r,robots:r.robots.map(m=>{const A=M.robots.find(N=>N.robot_id===m.robot_id);return A?{...m,pose:A.pose,status:A.status,at_node:A.at_node,battery_pct:A.battery_pct,carried_sku:A.carried_sku,destination:A.destination}:m})}:r,S=De.useRef(null);return De.useEffect(()=>{S.current&&(S.current.latestState=b,S.current.latestFlags={showRoutes:d,showLabels:u,showCollisions:h,showHeatmap:g,selectedRobotId:o,cameraMode:l})},[b,d,u,h,g,o,l]),De.useEffect(()=>{const m=S.current;m&&(l==="top"?(m.camera.position.set(0,32,.01),m.controls.target.set(0,0,0),m.controls.update()):l==="perspective"&&(m.camera.position.set(0,17.5,22.5),m.controls.target.set(0,0,0),m.controls.update()))},[l,x]),De.useEffect(()=>{const m=s.current;if(!m)return;const A=new tb;A.background=new _t(329741),A.fog=new sf(329741,.014);const N=new li(46,m.clientWidth/Math.max(1,m.clientHeight),.2,160);N.position.set(0,17.5,22.5);const w=new eb({antialias:!0,powerPreference:"high-performance"});w.setPixelRatio(Math.min(window.devicePixelRatio,2)),w.setSize(m.clientWidth,m.clientHeight),w.shadowMap.enabled=!0,w.shadowMap.type=wg,w.toneMapping=Tg,w.toneMappingExposure=1.15,m.appendChild(w.domElement);const D=new Gb(N,w.domElement);D.enableDamping=!0,D.dampingFactor=.07,D.maxPolarAngle=Math.PI/2-.05,D.minDistance=4,D.maxDistance=58;const U=new Ob(9684477,988970,.9);A.add(U);const I=new ig(15792639,1.4);I.position.set(16,26,18),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),I.shadow.camera.left=-22,I.shadow.camera.right=22,I.shadow.camera.top=18,I.shadow.camera.bottom=-18,I.shadow.bias=-5e-4,A.add(I);const z=new ig(55551,.45);z.position.set(-18,12,-16),A.add(z);const C=new ui,R=new ui,B=new ui,Q=new ui;A.add(B,C,R,Q);const K={scene:A,camera:N,renderer:w,controls:D,facilityGroup:null,facilityName:"",robots:new Map,routeGroup:C,obstacleGroup:R,heatGroup:B,collisionGroup:Q,latestState:Ce.getState().state,latestFlags:{showRoutes:Ce.getState().showRoutes,showLabels:Ce.getState().showLabels,showCollisions:Ce.getState().showCollisions,showHeatmap:Ce.getState().showHeatmap,selectedRobotId:Ce.getState().selectedRobotId,cameraMode:Ce.getState().cameraMode}};S.current=K;const ae=new Bb,j=new Re,ne=Ne=>{var fe,Ae;const J=w.domElement.getBoundingClientRect();j.x=(Ne.clientX-J.left)/J.width*2-1,j.y=-((Ne.clientY-J.top)/J.height)*2+1,ae.setFromCamera(j,N);const de=[];K.robots.forEach(be=>de.push(be.group));const ge=ae.intersectObjects(de,!0);if(ge.length>0){let be=ge[0].object;for(;be&&!((fe=be.userData)!=null&&fe.robotId);)be=be.parent;(Ae=be==null?void 0:be.userData)!=null&&Ae.robotId&&E(be.userData.robotId)}};w.domElement.addEventListener("pointerdown",ne);const ue=()=>{if(!m)return;const Ne=m.clientWidth,J=Math.max(1,m.clientHeight);N.aspect=Ne/J,N.updateProjectionMatrix(),w.setSize(Ne,J)},V=new ResizeObserver(ue);V.observe(m);let he=0,le=0;const F=new G,oe=Ne=>{he=requestAnimationFrame(oe);const J=K.latestState,de=K.latestFlags;if(J){for(const ge of J.robots){const fe=K.robots.get(ge.robot_id);if(!fe)continue;const[Ae,,be]=fa(ge.pose.x,ge.pose.y);fe.target.set(Ae,0,be),fe.group.position.lerp(fe.target,.22);let We=ge.pose.theta-fe.curYaw;for(;We>Math.PI;)We-=Math.PI*2;for(;We<-Math.PI;)We+=Math.PI*2;fe.curYaw+=We*.22,fe.group.rotation.y=fe.curYaw;const wt=er[ge.status]??"#00d8ff",xt=fe.group.getObjectByName("ledStrip");if(xt){const Kt=xt.material;Kt.color.set(wt),Kt.emissive.set(wt)}const Lt=fe.group.getObjectByName("cargoBox");Lt&&(Lt.visible=ge.status==="TRANSPORTING"||ge.status==="DELIVERING"||ge.load_kg>0);const Y=fe.group.getObjectByName("selectRing");if(Y){const Kt=de.selectedRobotId===ge.robot_id,mt=Y.material;mt.color.set(Kt?55551:wt),mt.opacity=Kt?.85:ge.status==="EMERGENCY_STOP"?.75:.2;const ht=Kt?1.15+Math.sin(Ne*.006)*.1:1;Y.scale.set(ht,ht,1)}}if(de.cameraMode==="follow"&&de.selectedRobotId){const ge=K.robots.get(de.selectedRobotId);if(ge){const fe=ge.group.position;D.target.lerp(new G(fe.x,.5,fe.z),.12)}}}if(D.update(),w.render(A,N),J&&de.showLabels&&Ne-le>66){le=Ne;const ge=m.clientWidth,fe=m.clientHeight,Ae=[];for(const be of J.robots){const We=K.robots.get(be.robot_id);if(!We)continue;F.set(We.group.position.x,1.15,We.group.position.z),F.project(N);const wt=F.z<1&&F.x>=-1.05&&F.x<=1.05&&F.y>=-1.05&&F.y<=1.05;Ae.push({id:be.robot_id,x:(F.x*.5+.5)*ge,y:(-F.y*.5+.5)*fe,status:be.status,battery:Math.round(be.battery_pct),selected:de.selectedRobotId===be.robot_id,visible:wt,carried:be.carried_sku})}t(Ae)}else de.showLabels};return he=requestAnimationFrame(oe),()=>{cancelAnimationFrame(he),V.disconnect(),w.domElement.removeEventListener("pointerdown",ne),D.dispose(),w.dispose(),w.domElement.parentNode===m&&m.removeChild(w.domElement),S.current=null}},[E]),De.useEffect(()=>{const m=S.current;if(!m||!(r!=null&&r.facility)||m.facilityName===r.facility.name&&m.facilityGroup)return;m.facilityGroup&&m.scene.remove(m.facilityGroup);const A=rT(r.facility);m.scene.add(A),m.facilityGroup=A,m.facilityName=r.facility.name},[r==null?void 0:r.facility]),De.useEffect(()=>{const m=S.current;if(!m||!r)return;const A=new Set(r.robots.map(N=>N.robot_id));for(const[N,w]of m.robots)A.has(N)||(m.scene.remove(w.group),m.robots.delete(N));for(const N of r.robots)if(!m.robots.has(N.robot_id)){const w=iT(N.robot_id),[D,,U]=fa(N.pose.x,N.pose.y);w.position.set(D,0,U),w.rotation.y=N.pose.theta,m.scene.add(w),m.robots.set(N.robot_id,{group:w,target:new G(D,0,U),targetYaw:N.pose.theta,curYaw:N.pose.theta})}if(m.routeGroup.clear(),d)for(const N of r.robots){const w=new _t(er[N.status]??"#00d8ff");if(N.planned_points.length>=2){const D=N.planned_points.map(([z,C])=>new G(z,.08,-C)),U=new An().setFromPoints(D),I=new mc(U,new ga({color:w,transparent:!0,opacity:o===N.robot_id?1:.65}));m.routeGroup.add(I)}if(N.actual_trail.length>=2){const D=N.actual_trail.map(([z,C])=>new G(z,.04,-C)),U=new An().setFromPoints(D),I=new mc(U,new ga({color:3718648,transparent:!0,opacity:.25}));m.routeGroup.add(I)}}m.obstacleGroup.clear();for(const N of r.obstacles){if(!N.active)continue;const w=new ui,[D,,U]=fa(N.x,N.y);w.position.set(D,0,U);const I=new pt(new Gt(N.radius*1.1,.65,N.radius*.7),new $t({color:16347926,emissive:15357964,emissiveIntensity:.45,roughness:.4}));I.position.y=.32,I.castShadow=!0,w.add(I);const z=new pt(new po(N.radius*.85,N.radius,28),new ir({color:15680580,side:Gn,transparent:!0,opacity:.55}));z.rotation.x=-Math.PI/2,z.position.y=.03,w.add(z);const C=pa("OBSTACLE","#fb923c");C.scale.set(1.7,.42,1),C.position.y=1.15,w.add(C),m.obstacleGroup.add(w)}if(m.heatGroup.clear(),g&&r.analytics.edge_heat){const N=new Map(r.facility.nodes.map(I=>[I.id,I])),w=new Map(r.facility.edges.map(I=>[I.id,I])),D=Object.values(r.analytics.edge_heat),U=Math.max(1,...D);for(const[I,z]of Object.entries(r.analytics.edge_heat)){const C=w.get(I);if(!C)continue;const R=N.get(C.start_node),B=N.get(C.end_node);if(!R||!B)continue;const Q=Math.min(1,z/U),K=B.pose.x-R.pose.x,ae=B.pose.y-R.pose.y,j=Math.hypot(K,ae),ne=Q>.65?15680580:Q>.35?16096779:440020,ue=new pt(new ps(j,.72),new ir({color:ne,transparent:!0,opacity:.1+Q*.28}));ue.rotation.x=-Math.PI/2,ue.rotation.z=Math.atan2(ae,K),ue.position.set((R.pose.x+B.pose.x)/2,.02,-(R.pose.y+B.pose.y)/2),m.heatGroup.add(ue)}}if(g&&r.inventory_heatmap&&r.inventory_heatmap.length>0){const N=new Map(r.facility.nodes.map(w=>[w.id,w]));for(const w of r.inventory_heatmap){const D=N.get(w.node_id);if(!D)continue;const U=w.low_stock_skus.length>0?15680580:w.reserved_qty>0?16096779:959977,I=new pt(new po(.9,1.12,24),new ir({color:U,side:Gn,transparent:!0,opacity:.25+Math.min(.45,w.fill_pct/200)}));I.rotation.x=-Math.PI/2,I.position.set(D.pose.x,.025,-D.pose.y),m.heatGroup.add(I)}}if(r.packing_stations&&r.packing_stations.stations.length>0){const N=new Map(r.facility.nodes.map(w=>[w.id,w]));for(const w of r.packing_stations.stations){const D=N.get(w.node_id);if(!D)continue;const U=w.available?w.queue_depth>0?16096779:w.active_count>0?440020:1096065:15680580,I=new pt(new So(.2,.24,.4+Math.min(1.2,w.queue_depth*.25),14),new $t({color:U,emissive:U,emissiveIntensity:.9}));I.position.set(D.pose.x+1.05,.25,-D.pose.y),m.heatGroup.add(I)}}if(m.collisionGroup.clear(),h)for(const N of r.events.collisions.slice(0,8)){const[w,,D]=fa(N.x,N.y),U=new pt(new po(.45,.7,24),new ir({color:N.severity==="collision_alert"?15680580:16436245,side:Gn,transparent:!0,opacity:.65}));U.rotation.x=-Math.PI/2,U.position.set(w,.05,D),m.collisionGroup.add(U)}if(v){const N=new Map(r.facility.nodes.map(D=>[D.id,D])),w=[["dijkstra",9741240,.14],["astar",55551,.19],["congestion_astar",1096065,.24]];for(const[D,U,I]of w){const z=v.results[D];if(!(z!=null&&z.found)||z.node_ids.length<2)continue;const C=z.node_ids.map(R=>N.get(R)).filter(R=>!!R).map(R=>new G(R.pose.x,I,-R.pose.y));if(C.length>=2){const R=new mc(new An().setFromPoints(C),new ga({color:U,transparent:!0,opacity:.9}));m.routeGroup.add(R)}}}if(r.custom_shelves&&r.custom_shelves.length>0)for(const N of r.custom_shelves)m.obstacleGroup.add(gc(N.x,-N.y,1.8,1))},[r,d,h,g,o,v]),f.jsx("div",{ref:s,className:"relative h-full w-full overflow-hidden bg-[#05080d]",children:u&&e.map(m=>m.visible&&f.jsxs("div",{className:"robot-label-chip absolute",style:{left:`${m.x}px`,top:`${m.y}px`,borderColor:m.selected?"#00d8ff":er[m.status]??"#38bdf8"},children:[f.jsx("span",{className:"font-semibold text-cyan-200",children:m.id}),f.jsxs("span",{className:"ml-1.5 text-[9px] text-slate-300",children:[m.battery,"%"]}),f.jsx("div",{className:"text-[8px] uppercase tracking-wider",style:{color:er[m.status]??"#94a3b8"},children:m.status.replace("_"," ")})]},m.id))})}const cg=[{id:"overview",label:"Overview",icon:S_},{id:"fleet",label:"Fleet",icon:Vh},{id:"tasks",label:"Tasks",icon:m_},{id:"oms",label:"OMS",icon:R_},{id:"inventory",label:"Stock",icon:w_},{id:"routing",label:"Routing",icon:vg},{id:"coordination",label:"Coord",icon:pg},{id:"maintenance",label:"Health",icon:Sg},{id:"optimize",label:"Optim",icon:Yh},{id:"analytics",label:"Stats",icon:u_},{id:"twin",label:"Replay",icon:mg},{id:"assistant",label:"Assist",icon:M_},{id:"scenarios",label:"Scen",icon:__},{id:"builder",label:"Build",icon:N_}];function oT(){var x;const s=Ce(v=>v.activeTab),e=Ce(v=>v.drawerOpen),t=Ce(v=>v.state),r=Ce(v=>v.replayMode),o=Ce(v=>v.replayFrame),l=Ce(v=>v.toast),d=Ce(v=>v.setActiveTab),u=Ce(v=>v.setDrawerOpen),h=Ce(v=>v.setState),g=Ce(v=>v.setConnected);return De.useEffect(()=>{let v=!0,y=0;const M=async()=>{try{const E=await nt.getState();v&&h(E)}catch(E){v&&g(!1,E instanceof Error?E.message:"Disconnected")}finally{v&&(y=window.setTimeout(M,350))}};return M(),()=>{v=!1,window.clearTimeout(y)}},[h,g]),f.jsxs("div",{className:"flex h-[calc(100vh-1.5rem)] w-screen flex-col overflow-hidden bg-[#05080d] text-slate-100",children:[f.jsx(ey,{}),f.jsxs("div",{className:"relative flex flex-1 overflow-hidden",children:[f.jsx("nav",{className:"glass-panel scrollbar-thin z-20 flex w-14 shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-cyan-500/15 py-1.5",children:cg.map(v=>{const y=v.icon,M=s===v.id&&e;return f.jsxs("button",{type:"button",onClick:()=>d(v.id),title:v.label,className:`flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-lg py-1 text-[8px] transition ${M?"bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"}`,children:[f.jsx(y,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"truncate",children:v.label})]},v.id)})}),f.jsxs("main",{className:"relative flex-1 overflow-hidden",children:[f.jsx(sT,{}),r&&o&&f.jsxs("div",{className:"glass-panel absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full border border-amber-400/60 bg-amber-950/70 px-4 py-1 font-mono text-[11px] font-semibold text-amber-200",children:["REPLAY MODE · t=",o.sim_time,"s"]}),f.jsx("div",{className:"glass-panel pointer-events-none absolute bottom-3 left-3 hidden flex-wrap items-center gap-2 rounded-lg px-3 py-1.5 text-[10px] md:flex",children:["NAVIGATING","TRANSPORTING","PICKING","DELIVERING","CHARGING","IDLE","EMERGENCY_STOP"].map(v=>f.jsxs("span",{className:"flex items-center gap-1 font-mono text-slate-300",children:[f.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:er[v]}}),v.replace("_"," ")]},v))}),t&&f.jsxs("div",{className:"glass-panel pointer-events-none absolute bottom-3 right-3 flex items-center gap-3 rounded-lg px-3 py-1.5 font-mono text-[11px]",children:[f.jsxs("span",{className:"text-slate-400",children:["AMRs ",f.jsxs("strong",{className:"text-cyan-300",children:[t.overview.active_robots,"/",t.overview.total_robots]})]}),f.jsxs("span",{className:"text-slate-400",children:["Done ",f.jsx("strong",{className:"text-emerald-300",children:t.overview.completed_tasks})]}),f.jsxs("span",{className:"text-slate-400",children:["Eff ",f.jsx("strong",{className:"text-cyan-200",children:Li(t.overview.warehouse_efficiency_pct)})]}),f.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-300",children:t.algorithm})]}),l&&f.jsx("div",{className:"glass-panel absolute left-1/2 top-12 z-30 -translate-x-1/2 rounded-full border border-cyan-400/50 px-4 py-1.5 text-xs font-medium text-cyan-100 shadow-lg",children:l})]}),f.jsxs("aside",{className:`glass-panel z-20 flex shrink-0 flex-col border-l border-cyan-500/20 transition-all duration-200 ${e?"w-[345px] xl:w-[375px]":"w-0 overflow-hidden border-l-0"}`,children:[f.jsxs("div",{className:"flex h-10 shrink-0 items-center justify-between border-b border-slate-800/90 px-3",children:[f.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300",children:(x=cg.find(v=>v.id===s))==null?void 0:x.label}),f.jsx("button",{type:"button",onClick:()=>u(!1),className:"rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-cyan-200",title:"Collapse drawer",children:f.jsx(h_,{className:"h-4 w-4"})})]}),f.jsxs("div",{className:"scrollbar-thin flex-1 overflow-y-auto p-3",children:[s==="overview"&&f.jsx(Y_,{}),s==="fleet"&&f.jsx(H_,{}),s==="tasks"&&f.jsx(J_,{}),s==="oms"&&f.jsx(X_,{}),s==="inventory"&&f.jsx(V_,{}),s==="routing"&&f.jsx(q_,{}),s==="coordination"&&f.jsx(j_,{}),s==="maintenance"&&f.jsx(G_,{}),s==="optimize"&&f.jsx(W_,{}),s==="analytics"&&f.jsx(O_,{}),s==="twin"&&f.jsx(Z_,{}),s==="assistant"&&f.jsx(z_,{}),s==="scenarios"&&f.jsx(K_,{}),s==="builder"&&f.jsx(B_,{})]})]}),!e&&f.jsxs("button",{type:"button",onClick:()=>u(!0),className:"glass-panel absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-cyan-200 hover:border-cyan-400/60",children:[f.jsx(d_,{className:"h-3.5 w-3.5"})," Panel"]})]})]})}class aT extends ma.Component{constructor(){super(...arguments);Lm(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message}}componentDidCatch(t){console.error("Digital Twin UI error boundary caught:",t)}render(){return this.state.hasError?f.jsx("div",{className:"flex h-screen w-screen items-center justify-center bg-[#05080d] p-6 text-center text-slate-200",children:f.jsxs("div",{className:"max-w-md rounded-xl border border-rose-500/40 bg-[#0b111a] p-6",children:[f.jsx("h1",{className:"text-lg font-bold text-rose-300",children:"Digital Twin Interface Recovery"}),f.jsx("p",{className:"mt-2 font-mono text-xs text-slate-400",children:this.state.message}),f.jsx("button",{type:"button",onClick:()=>this.setState({hasError:!1,message:""}),className:"mt-4 rounded bg-cyan-500/25 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Reload View"})]})}):this.props.children}}i_.createRoot(document.getElementById("root")).render(f.jsx(ma.StrictMode,{children:f.jsx(aT,{children:f.jsx(oT,{})})}));
