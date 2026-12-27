var Xv=Object.defineProperty;var Yv=(s,e,t)=>e in s?Xv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Im=(s,e,t)=>Yv(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function hg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var cd={exports:{}},ea={},ud={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function $v(){if(Um)return St;Um=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),_=Symbol.iterator;function y(F){return F===null||typeof F!="object"?null:(F=_&&F[_]||F["@@iterator"],typeof F=="function"?F:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,b={};function S(F,te,Ce){this.props=F,this.context=te,this.refs=b,this.updater=Ce||M}S.prototype.isReactComponent={},S.prototype.setState=function(F,te){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,te,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function m(){}m.prototype=S.prototype;function L(F,te,Ce){this.props=F,this.context=te,this.refs=b,this.updater=Ce||M}var C=L.prototype=new m;C.constructor=L,w(C,S.prototype),C.isPureReactComponent=!0;var T=Array.isArray,B=Object.prototype.hasOwnProperty,O={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function D(F,te,Ce){var Z,he={},ge=null,fe=null;if(te!=null)for(Z in te.ref!==void 0&&(fe=te.ref),te.key!==void 0&&(ge=""+te.key),te)B.call(te,Z)&&!I.hasOwnProperty(Z)&&(he[Z]=te[Z]);var Ae=arguments.length-2;if(Ae===1)he.children=Ce;else if(1<Ae){for(var be=Array(Ae),We=0;We<Ae;We++)be[We]=arguments[We+2];he.children=be}if(F&&F.defaultProps)for(Z in Ae=F.defaultProps,Ae)he[Z]===void 0&&(he[Z]=Ae[Z]);return{$$typeof:s,type:F,key:ge,ref:fe,props:he,_owner:O.current}}function N(F,te){return{$$typeof:s,type:F.type,key:te,ref:F.ref,props:F.props,_owner:F._owner}}function E(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function z(F){var te={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ce){return te[Ce]})}var Q=/\/+/g;function $(F,te){return typeof F=="object"&&F!==null&&F.key!=null?z(""+F.key):te.toString(36)}function ae(F,te,Ce,Z,he){var ge=typeof F;(ge==="undefined"||ge==="boolean")&&(F=null);var fe=!1;if(F===null)fe=!0;else switch(ge){case"string":case"number":fe=!0;break;case"object":switch(F.$$typeof){case s:case e:fe=!0}}if(fe)return fe=F,he=he(fe),F=Z===""?"."+$(fe,0):Z,T(he)?(Ce="",F!=null&&(Ce=F.replace(Q,"$&/")+"/"),ae(he,te,Ce,"",function(We){return We})):he!=null&&(E(he)&&(he=N(he,Ce+(!he.key||fe&&fe.key===he.key?"":(""+he.key).replace(Q,"$&/")+"/")+F)),te.push(he)),1;if(fe=0,Z=Z===""?".":Z+":",T(F))for(var Ae=0;Ae<F.length;Ae++){ge=F[Ae];var be=Z+$(ge,Ae);fe+=ae(ge,te,Ce,be,he)}else if(be=y(F),typeof be=="function")for(F=be.call(F),Ae=0;!(ge=F.next()).done;)ge=ge.value,be=Z+$(ge,Ae++),fe+=ae(ge,te,Ce,be,he);else if(ge==="object")throw te=String(F),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return fe}function K(F,te,Ce){if(F==null)return F;var Z=[],he=0;return ae(F,Z,"","",function(ge){return te.call(Ce,ge,he++)}),Z}function oe(F){if(F._status===-1){var te=F._result;te=te(),te.then(function(Ce){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ce)},function(Ce){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ce)}),F._status===-1&&(F._status=0,F._result=te)}if(F._status===1)return F._result.default;throw F._result}var ue={current:null},H={transition:null},de={ReactCurrentDispatcher:ue,ReactCurrentBatchConfig:H,ReactCurrentOwner:O};function le(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:K,forEach:function(F,te,Ce){K(F,function(){te.apply(this,arguments)},Ce)},count:function(F){var te=0;return K(F,function(){te++}),te},toArray:function(F){return K(F,function(te){return te})||[]},only:function(F){if(!E(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},St.Component=S,St.Fragment=t,St.Profiler=o,St.PureComponent=L,St.StrictMode=r,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,St.act=le,St.cloneElement=function(F,te,Ce){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var Z=w({},F.props),he=F.key,ge=F.ref,fe=F._owner;if(te!=null){if(te.ref!==void 0&&(ge=te.ref,fe=O.current),te.key!==void 0&&(he=""+te.key),F.type&&F.type.defaultProps)var Ae=F.type.defaultProps;for(be in te)B.call(te,be)&&!I.hasOwnProperty(be)&&(Z[be]=te[be]===void 0&&Ae!==void 0?Ae[be]:te[be])}var be=arguments.length-2;if(be===1)Z.children=Ce;else if(1<be){Ae=Array(be);for(var We=0;We<be;We++)Ae[We]=arguments[We+2];Z.children=Ae}return{$$typeof:s,type:F.type,key:he,ref:ge,props:Z,_owner:fe}},St.createContext=function(F){return F={$$typeof:d,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},St.createElement=D,St.createFactory=function(F){var te=D.bind(null,F);return te.type=F,te},St.createRef=function(){return{current:null}},St.forwardRef=function(F){return{$$typeof:u,render:F}},St.isValidElement=E,St.lazy=function(F){return{$$typeof:x,_payload:{_status:-1,_result:F},_init:oe}},St.memo=function(F,te){return{$$typeof:g,type:F,compare:te===void 0?null:te}},St.startTransition=function(F){var te=H.transition;H.transition={};try{F()}finally{H.transition=te}},St.unstable_act=le,St.useCallback=function(F,te){return ue.current.useCallback(F,te)},St.useContext=function(F){return ue.current.useContext(F)},St.useDebugValue=function(){},St.useDeferredValue=function(F){return ue.current.useDeferredValue(F)},St.useEffect=function(F,te){return ue.current.useEffect(F,te)},St.useId=function(){return ue.current.useId()},St.useImperativeHandle=function(F,te,Ce){return ue.current.useImperativeHandle(F,te,Ce)},St.useInsertionEffect=function(F,te){return ue.current.useInsertionEffect(F,te)},St.useLayoutEffect=function(F,te){return ue.current.useLayoutEffect(F,te)},St.useMemo=function(F,te){return ue.current.useMemo(F,te)},St.useReducer=function(F,te,Ce){return ue.current.useReducer(F,te,Ce)},St.useRef=function(F){return ue.current.useRef(F)},St.useState=function(F){return ue.current.useState(F)},St.useSyncExternalStore=function(F,te,Ce){return ue.current.useSyncExternalStore(F,te,Ce)},St.useTransition=function(){return ue.current.useTransition()},St.version="18.3.1",St}var Om;function Vh(){return Om||(Om=1,ud.exports=$v()),ud.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function qv(){if(km)return ea;km=1;var s=Vh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(u,h,g){var x,_={},y=null,M=null;g!==void 0&&(y=""+g),h.key!==void 0&&(y=""+h.key),h.ref!==void 0&&(M=h.ref);for(x in h)r.call(h,x)&&!l.hasOwnProperty(x)&&(_[x]=h[x]);if(u&&u.defaultProps)for(x in h=u.defaultProps,h)_[x]===void 0&&(_[x]=h[x]);return{$$typeof:e,type:u,key:y,ref:M,props:_,_owner:o.current}}return ea.Fragment=t,ea.jsx=d,ea.jsxs=d,ea}var Fm;function Kv(){return Fm||(Fm=1,cd.exports=qv()),cd.exports}var f=Kv(),Ne=Vh();const fa=hg(Ne);var Ll={},dd={exports:{}},Hn={},hd={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function Zv(){return zm||(zm=1,(function(s){function e(H,de){var le=H.length;H.push(de);e:for(;0<le;){var F=le-1>>>1,te=H[F];if(0<o(te,de))H[F]=de,H[le]=te,le=F;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var de=H[0],le=H.pop();if(le!==de){H[0]=le;e:for(var F=0,te=H.length,Ce=te>>>1;F<Ce;){var Z=2*(F+1)-1,he=H[Z],ge=Z+1,fe=H[ge];if(0>o(he,le))ge<te&&0>o(fe,he)?(H[F]=fe,H[ge]=le,F=ge):(H[F]=he,H[Z]=le,F=Z);else if(ge<te&&0>o(fe,le))H[F]=fe,H[ge]=le,F=ge;else break e}}return de}function o(H,de){var le=H.sortIndex-de.sortIndex;return le!==0?le:H.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var d=Date,u=d.now();s.unstable_now=function(){return d.now()-u}}var h=[],g=[],x=1,_=null,y=3,M=!1,w=!1,b=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function C(H){for(var de=t(g);de!==null;){if(de.callback===null)r(g);else if(de.startTime<=H)r(g),de.sortIndex=de.expirationTime,e(h,de);else break;de=t(g)}}function T(H){if(b=!1,C(H),!w)if(t(h)!==null)w=!0,oe(B);else{var de=t(g);de!==null&&ue(T,de.startTime-H)}}function B(H,de){w=!1,b&&(b=!1,m(D),D=-1),M=!0;var le=y;try{for(C(de),_=t(h);_!==null&&(!(_.expirationTime>de)||H&&!z());){var F=_.callback;if(typeof F=="function"){_.callback=null,y=_.priorityLevel;var te=F(_.expirationTime<=de);de=s.unstable_now(),typeof te=="function"?_.callback=te:_===t(h)&&r(h),C(de)}else r(h);_=t(h)}if(_!==null)var Ce=!0;else{var Z=t(g);Z!==null&&ue(T,Z.startTime-de),Ce=!1}return Ce}finally{_=null,y=le,M=!1}}var O=!1,I=null,D=-1,N=5,E=-1;function z(){return!(s.unstable_now()-E<N)}function Q(){if(I!==null){var H=s.unstable_now();E=H;var de=!0;try{de=I(!0,H)}finally{de?$():(O=!1,I=null)}}else O=!1}var $;if(typeof L=="function")$=function(){L(Q)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,K=ae.port2;ae.port1.onmessage=Q,$=function(){K.postMessage(null)}}else $=function(){S(Q,0)};function oe(H){I=H,O||(O=!0,$())}function ue(H,de){D=S(function(){H(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){w||M||(w=!0,oe(B))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(H){switch(y){case 1:case 2:case 3:var de=3;break;default:de=y}var le=y;y=de;try{return H()}finally{y=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,de){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var le=y;y=H;try{return de()}finally{y=le}},s.unstable_scheduleCallback=function(H,de,le){var F=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?F+le:F):le=F,H){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=le+te,H={id:x++,callback:de,priorityLevel:H,startTime:le,expirationTime:te,sortIndex:-1},le>F?(H.sortIndex=le,e(g,H),t(h)===null&&H===t(g)&&(b?(m(D),D=-1):b=!0,ue(T,le-F))):(H.sortIndex=te,e(h,H),w||M||(w=!0,oe(B))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var de=y;return function(){var le=y;y=de;try{return H.apply(this,arguments)}finally{y=le}}}})(fd)),fd}var Bm;function Jv(){return Bm||(Bm=1,hd.exports=Zv()),hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function Qv(){if(jm)return Hn;jm=1;var s=Vh(),e=Jv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){d(n,i),d(n+"Capture",i)}function d(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},_={};function y(n){return h.call(_,n)?!0:h.call(x,n)?!1:g.test(n)?_[n]=!0:(x[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function b(n,i,a,c,p,v,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new b(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new b(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new b(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new b(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new b(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new b(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new b(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new b(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new b(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,L);S[i]=new b(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,L);S[i]=new b(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,L);S[i]=new b(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new b("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new b(n,1,!1,n.toLowerCase(),null,!0,!0)});function C(n,i,a,c){var p=S.hasOwnProperty(i)?S[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,p,c)&&(a=null),c||p===null?y(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),O=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),N=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),z=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),K=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),ue=Symbol.for("react.offscreen"),H=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,F;function te(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ce=!1;function Z(n,i){if(!n||Ce)return"";Ce=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var c=ie}Reflect.construct(n,[],i)}else{try{i.call()}catch(ie){c=ie}n.call(i.prototype)}else{try{throw Error()}catch(ie){c=ie}n()}}catch(ie){if(ie&&c&&typeof ie.stack=="string"){for(var p=ie.stack.split(`
`),v=c.stack.split(`
`),A=p.length-1,k=v.length-1;1<=A&&0<=k&&p[A]!==v[k];)k--;for(;1<=A&&0<=k;A--,k--)if(p[A]!==v[k]){if(A!==1||k!==1)do if(A--,k--,0>k||p[A]!==v[k]){var j=`
`+p[A].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=A&&0<=k);break}}}finally{Ce=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?te(n):""}function he(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case O:return"Portal";case N:return"Profiler";case D:return"StrictMode";case $:return"Suspense";case ae:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case E:return(n._context.displayName||"Context")+".Provider";case Q:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case K:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case oe:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ae(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function We(n){var i=be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(A){c=""+A,v.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function wt(n){n._valueTracker||(n._valueTracker=We(n))}function gt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function X(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function qt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ae(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function pt(n,i){i=i.checked,i!=null&&C(n,"checked",i,!1)}function ht(n,i){pt(n,i);var a=Ae(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Dt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Dt(n,i.type,Ae(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Dt(n,i,a){(i!=="number"||Lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Je=Array.isArray;function U(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ae(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function R(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Je(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ae(a)}}function xe(n,i){var a=Ae(i.value),c=Ae(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function xt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function it(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=it(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var je=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(je[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ct(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var De=null,ce=null,me=null;function Oe(n){if(n=zo(n)){if(typeof De!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ya(i),De(n.stateNode,n.type,i))}}function Ue(n){ce?me?me.push(n):me=[n]:ce=n}function ut(){if(ce){var n=ce,i=me;if(me=ce=null,Oe(n),i)for(n=0;n<i.length;n++)Oe(i[n])}}function jt(n,i){return n(i)}function rn(){}var bt=!1;function Un(n,i,a){if(bt)return n(i,a);bt=!0;try{return jt(n,i,a)}finally{bt=!1,(ce!==null||me!==null)&&(rn(),ut())}}function Cn(n,i){var a=n.stateNode;if(a===null)return null;var c=Ya(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var vs=!1;if(u)try{var or={};Object.defineProperty(or,"passive",{get:function(){vs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{vs=!1}function ki(n,i,a,c,p,v,A,k,j){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(a,ie)}catch(ye){this.onError(ye)}}var Fi=!1,Br=null,jr=!1,ar=null,Aa={onError:function(n){Fi=!0,Br=n}};function _s(n,i,a,c,p,v,A,k,j){Fi=!1,Br=null,ki.apply(Aa,arguments)}function Ca(n,i,a,c,p,v,A,k,j){if(_s.apply(this,arguments),Fi){if(Fi){var ie=Br;Fi=!1,Br=null}else throw Error(t(198));jr||(jr=!0,ar=ie)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ra(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Na(n){if(bi(n)!==n)throw Error(t(188))}function Pc(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===a)return Na(p),n;if(v===c)return Na(p),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=v;else{for(var A=!1,k=p.child;k;){if(k===a){A=!0,a=p,c=v;break}if(k===c){A=!0,c=p,a=v;break}k=k.sibling}if(!A){for(k=v.child;k;){if(k===a){A=!0,a=v,c=p;break}if(k===c){A=!0,c=v,a=p;break}k=k.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function P(n){return n=Pc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,q=e.unstable_shouldYield,Te=e.unstable_requestPaint,Ee=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,ot=e.unstable_UserBlockingPriority,lt=e.unstable_NormalPriority,$e=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Nt=null,Mt=null;function _n(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Ct,Ke=Math.log,di=Math.LN2;function Ct(n){return n>>>=0,n===0?32:31-(Ke(n)/di|0)|0}var yn=64,hi=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,v=n.pingedLanes,A=a&268435455;if(A!==0){var k=A&~p;k!==0?c=sn(k):(v&=A,v!==0&&(c=sn(v)))}else A=a&~p,A!==0?c=sn(A):v!==0&&(c=sn(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,v=i&-i,p>=v||p===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-dt(i),p=1<<a,c|=n[a],i&=~p;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var A=31-dt(v),k=1<<A,j=p[A];j===-1?((k&a)===0||(k&c)!==0)&&(p[A]=Ft(k,i)):j<=i&&(n.expiredLanes|=k),v&=~k}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=yn;return yn<<=1,(yn&4194240)===0&&(yn=64),n}function Qn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function On(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=a}function Pa(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-dt(a),v=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~v}}function Lc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-dt(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var It=0;function hf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ff,Dc,pf,mf,gf,Ic=!1,La=[],lr=null,cr=null,ur=null,Eo=new Map,wo=new Map,dr=[],px="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":Eo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wo.delete(i.pointerId)}}function bo(n,i,a,c,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[p]},i!==null&&(i=zo(i),i!==null&&Dc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function mx(n,i,a,c,p){switch(i){case"focusin":return lr=bo(lr,n,i,a,c,p),!0;case"dragenter":return cr=bo(cr,n,i,a,c,p),!0;case"mouseover":return ur=bo(ur,n,i,a,c,p),!0;case"pointerover":var v=p.pointerId;return Eo.set(v,bo(Eo.get(v)||null,n,i,a,c,p)),!0;case"gotpointercapture":return v=p.pointerId,wo.set(v,bo(wo.get(v)||null,n,i,a,c,p)),!0}return!1}function vf(n){var i=Hr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ra(a),i!==null){n.blockedOn=i,gf(n.priority,function(){pf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Da(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Oc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pt=c,a.target.dispatchEvent(c),Pt=null}else return i=zo(a),i!==null&&Dc(i),n.blockedOn=a,!1;i.shift()}return!0}function _f(n,i,a){Da(n)&&a.delete(i)}function gx(){Ic=!1,lr!==null&&Da(lr)&&(lr=null),cr!==null&&Da(cr)&&(cr=null),ur!==null&&Da(ur)&&(ur=null),Eo.forEach(_f),wo.forEach(_f)}function To(n,i){n.blockedOn===i&&(n.blockedOn=null,Ic||(Ic=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,gx)))}function Ao(n){function i(p){return To(p,n)}if(0<La.length){To(La[0],n);for(var a=1;a<La.length;a++){var c=La[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&To(lr,n),cr!==null&&To(cr,n),ur!==null&&To(ur,n),Eo.forEach(i),wo.forEach(i),a=0;a<dr.length;a++)c=dr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)vf(a),a.blockedOn===null&&dr.shift()}var ys=T.ReactCurrentBatchConfig,Ia=!0;function xx(n,i,a,c){var p=It,v=ys.transition;ys.transition=null;try{It=1,Uc(n,i,a,c)}finally{It=p,ys.transition=v}}function vx(n,i,a,c){var p=It,v=ys.transition;ys.transition=null;try{It=4,Uc(n,i,a,c)}finally{It=p,ys.transition=v}}function Uc(n,i,a,c){if(Ia){var p=Oc(n,i,a,c);if(p===null)Qc(n,i,c,Ua,a),xf(n,c);else if(mx(p,n,i,a,c))c.stopPropagation();else if(xf(n,c),i&4&&-1<px.indexOf(n)){for(;p!==null;){var v=zo(p);if(v!==null&&ff(v),v=Oc(n,i,a,c),v===null&&Qc(n,i,c,Ua,a),v===p)break;p=v}p!==null&&c.stopPropagation()}else Qc(n,i,c,null,a)}}var Ua=null;function Oc(n,i,a,c){if(Ua=null,n=W(c),n=Hr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ra(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ua=n,null}function yf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Ve:return 1;case ot:return 4;case lt:case $e:return 16;case Et:return 536870912;default:return 16}default:return 16}}var hr=null,kc=null,Oa=null;function Sf(){if(Oa)return Oa;var n,i=kc,a=i.length,c,p="value"in hr?hr.value:hr.textContent,v=p.length;for(n=0;n<a&&i[n]===p[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===p[v-c];c++);return Oa=p.slice(n,1<c?1-c:void 0)}function ka(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Fa(){return!0}function Mf(){return!1}function Wn(n){function i(a,c,p,v,A){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=v,this.target=A,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(v):v[k]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Fa:Mf,this.isPropagationStopped=Mf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fa)},persist:function(){},isPersistent:Fa}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fc=Wn(Ss),Co=le({},Ss,{view:0,detail:0}),_x=Wn(Co),zc,Bc,Ro,za=le({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ro&&(Ro&&n.type==="mousemove"?(zc=n.screenX-Ro.screenX,Bc=n.screenY-Ro.screenY):Bc=zc=0,Ro=n),zc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),Ef=Wn(za),yx=le({},za,{dataTransfer:0}),Sx=Wn(yx),Mx=le({},Co,{relatedTarget:0}),jc=Wn(Mx),Ex=le({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),wx=Wn(Ex),bx=le({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Tx=Wn(bx),Ax=le({},Ss,{data:0}),wf=Wn(Ax),Cx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Px(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Nx[n])?!!i[n]:!1}function Hc(){return Px}var Lx=le({},Co,{key:function(n){if(n.key){var i=Cx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ka(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hc,charCode:function(n){return n.type==="keypress"?ka(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ka(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Dx=Wn(Lx),Ix=le({},za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bf=Wn(Ix),Ux=le({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hc}),Ox=Wn(Ux),kx=le({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fx=Wn(kx),zx=le({},za,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Bx=Wn(zx),jx=[9,13,27,32],Vc=u&&"CompositionEvent"in window,No=null;u&&"documentMode"in document&&(No=document.documentMode);var Hx=u&&"TextEvent"in window&&!No,Tf=u&&(!Vc||No&&8<No&&11>=No),Af=" ",Cf=!1;function Rf(n,i){switch(n){case"keyup":return jx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function Vx(n,i){switch(n){case"compositionend":return Nf(i);case"keypress":return i.which!==32?null:(Cf=!0,Af);case"textInput":return n=i.data,n===Af&&Cf?null:n;default:return null}}function Gx(n,i){if(Ms)return n==="compositionend"||!Vc&&Rf(n,i)?(n=Sf(),Oa=kc=hr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Tf&&i.locale!=="ko"?null:i.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Wx[n.type]:i==="textarea"}function Lf(n,i,a,c){Ue(c),i=Ga(i,"onChange"),0<i.length&&(a=new Fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Po=null,Lo=null;function Xx(n){Kf(n,0)}function Ba(n){var i=As(n);if(gt(i))return n}function Yx(n,i){if(n==="change")return i}var Df=!1;if(u){var Gc;if(u){var Wc="oninput"in document;if(!Wc){var If=document.createElement("div");If.setAttribute("oninput","return;"),Wc=typeof If.oninput=="function"}Gc=Wc}else Gc=!1;Df=Gc&&(!document.documentMode||9<document.documentMode)}function Uf(){Po&&(Po.detachEvent("onpropertychange",Of),Lo=Po=null)}function Of(n){if(n.propertyName==="value"&&Ba(Lo)){var i=[];Lf(i,Lo,n,W(n)),Un(Xx,i)}}function $x(n,i,a){n==="focusin"?(Uf(),Po=i,Lo=a,Po.attachEvent("onpropertychange",Of)):n==="focusout"&&Uf()}function qx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ba(Lo)}function Kx(n,i){if(n==="click")return Ba(i)}function Zx(n,i){if(n==="input"||n==="change")return Ba(i)}function Jx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Jx;function Do(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!h.call(i,p)||!fi(n[p],i[p]))return!1}return!0}function kf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ff(n,i){var a=kf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=kf(a)}}function zf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?zf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Bf(){for(var n=window,i=Lt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Lt(n.document)}return i}function Xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Qx(n){var i=Bf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&zf(a.ownerDocument.documentElement,a)){if(c!==null&&Xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,v=Math.min(c.start,p);c=c.end===void 0?v:Math.min(c.end,p),!n.extend&&v>c&&(p=c,c=v,v=p),p=Ff(a,v);var A=Ff(a,c);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ev=u&&"documentMode"in document&&11>=document.documentMode,Es=null,Yc=null,Io=null,$c=!1;function jf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||Es==null||Es!==Lt(c)||(c=Es,"selectionStart"in c&&Xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Io&&Do(Io,c)||(Io=c,c=Ga(Yc,"onSelect"),0<c.length&&(i=new Fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Es)))}function ja(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ws={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},qc={},Hf={};u&&(Hf=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ha(n){if(qc[n])return qc[n];if(!ws[n])return n;var i=ws[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Hf)return qc[n]=i[a];return n}var Vf=Ha("animationend"),Gf=Ha("animationiteration"),Wf=Ha("animationstart"),Xf=Ha("transitionend"),Yf=new Map,$f="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){Yf.set(n,i),l(i,[n])}for(var Kc=0;Kc<$f.length;Kc++){var Zc=$f[Kc],tv=Zc.toLowerCase(),nv=Zc[0].toUpperCase()+Zc.slice(1);fr(tv,"on"+nv)}fr(Vf,"onAnimationEnd"),fr(Gf,"onAnimationIteration"),fr(Wf,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Xf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Uo));function qf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ca(c,i,void 0,n),n.currentTarget=null}function Kf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var A=c.length-1;0<=A;A--){var k=c[A],j=k.instance,ie=k.currentTarget;if(k=k.listener,j!==v&&p.isPropagationStopped())break e;qf(p,k,ie),v=j}else for(A=0;A<c.length;A++){if(k=c[A],j=k.instance,ie=k.currentTarget,k=k.listener,j!==v&&p.isPropagationStopped())break e;qf(p,k,ie),v=j}}}if(jr)throw n=ar,jr=!1,ar=null,n}function Ht(n,i){var a=i[su];a===void 0&&(a=i[su]=new Set);var c=n+"__bubble";a.has(c)||(Zf(i,n,2,!1),a.add(c))}function Jc(n,i,a){var c=0;i&&(c|=4),Zf(a,n,c,i)}var Va="_reactListening"+Math.random().toString(36).slice(2);function Oo(n){if(!n[Va]){n[Va]=!0,r.forEach(function(a){a!=="selectionchange"&&(iv.has(a)||Jc(a,!1,n),Jc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Va]||(i[Va]=!0,Jc("selectionchange",!1,i))}}function Zf(n,i,a,c){switch(yf(i)){case 1:var p=xx;break;case 4:p=vx;break;default:p=Uc}a=p.bind(null,i,a,n),p=void 0,!vs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Qc(n,i,a,c,p){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var k=c.stateNode.containerInfo;if(k===p||k.nodeType===8&&k.parentNode===p)break;if(A===4)for(A=c.return;A!==null;){var j=A.tag;if((j===3||j===4)&&(j=A.stateNode.containerInfo,j===p||j.nodeType===8&&j.parentNode===p))return;A=A.return}for(;k!==null;){if(A=Hr(k),A===null)return;if(j=A.tag,j===5||j===6){c=v=A;continue e}k=k.parentNode}}c=c.return}Un(function(){var ie=v,ye=W(a),Se=[];e:{var ve=Yf.get(n);if(ve!==void 0){var ke=Fc,He=n;switch(n){case"keypress":if(ka(a)===0)break e;case"keydown":case"keyup":ke=Dx;break;case"focusin":He="focus",ke=jc;break;case"focusout":He="blur",ke=jc;break;case"beforeblur":case"afterblur":ke=jc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=Sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=Ox;break;case Vf:case Gf:case Wf:ke=wx;break;case Xf:ke=Fx;break;case"scroll":ke=_x;break;case"wheel":ke=Bx;break;case"copy":case"cut":case"paste":ke=Tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=bf}var Ge=(i&4)!==0,Qt=!Ge&&n==="scroll",J=Ge?ve!==null?ve+"Capture":null:ve;Ge=[];for(var G=ie,ee;G!==null;){ee=G;var we=ee.stateNode;if(ee.tag===5&&we!==null&&(ee=we,J!==null&&(we=Cn(G,J),we!=null&&Ge.push(ko(G,we,ee)))),Qt)break;G=G.return}0<Ge.length&&(ve=new ke(ve,He,null,a,ye),Se.push({event:ve,listeners:Ge}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ve&&a!==Pt&&(He=a.relatedTarget||a.fromElement)&&(Hr(He)||He[Bi]))break e;if((ke||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,ke?(He=a.relatedTarget||a.toElement,ke=ie,He=He?Hr(He):null,He!==null&&(Qt=bi(He),He!==Qt||He.tag!==5&&He.tag!==6)&&(He=null)):(ke=null,He=ie),ke!==He)){if(Ge=Ef,we="onMouseLeave",J="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=bf,we="onPointerLeave",J="onPointerEnter",G="pointer"),Qt=ke==null?ve:As(ke),ee=He==null?ve:As(He),ve=new Ge(we,G+"leave",ke,a,ye),ve.target=Qt,ve.relatedTarget=ee,we=null,Hr(ye)===ie&&(Ge=new Ge(J,G+"enter",He,a,ye),Ge.target=ee,Ge.relatedTarget=Qt,we=Ge),Qt=we,ke&&He)t:{for(Ge=ke,J=He,G=0,ee=Ge;ee;ee=bs(ee))G++;for(ee=0,we=J;we;we=bs(we))ee++;for(;0<G-ee;)Ge=bs(Ge),G--;for(;0<ee-G;)J=bs(J),ee--;for(;G--;){if(Ge===J||J!==null&&Ge===J.alternate)break t;Ge=bs(Ge),J=bs(J)}Ge=null}else Ge=null;ke!==null&&Jf(Se,ve,ke,Ge,!1),He!==null&&Qt!==null&&Jf(Se,Qt,He,Ge,!0)}}e:{if(ve=ie?As(ie):window,ke=ve.nodeName&&ve.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ve.type==="file")var qe=Yx;else if(Pf(ve))if(Df)qe=Zx;else{qe=qx;var tt=$x}else(ke=ve.nodeName)&&ke.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(qe=Kx);if(qe&&(qe=qe(n,ie))){Lf(Se,qe,a,ye);break e}tt&&tt(n,ve,ie),n==="focusout"&&(tt=ve._wrapperState)&&tt.controlled&&ve.type==="number"&&Dt(ve,"number",ve.value)}switch(tt=ie?As(ie):window,n){case"focusin":(Pf(tt)||tt.contentEditable==="true")&&(Es=tt,Yc=ie,Io=null);break;case"focusout":Io=Yc=Es=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,jf(Se,a,ye);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":jf(Se,a,ye)}var nt;if(Vc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Ms?Rf(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Tf&&a.locale!=="ko"&&(Ms||at!=="onCompositionStart"?at==="onCompositionEnd"&&Ms&&(nt=Sf()):(hr=ye,kc="value"in hr?hr.value:hr.textContent,Ms=!0)),tt=Ga(ie,at),0<tt.length&&(at=new wf(at,n,null,a,ye),Se.push({event:at,listeners:tt}),nt?at.data=nt:(nt=Nf(a),nt!==null&&(at.data=nt)))),(nt=Hx?Vx(n,a):Gx(n,a))&&(ie=Ga(ie,"onBeforeInput"),0<ie.length&&(ye=new wf("onBeforeInput","beforeinput",null,a,ye),Se.push({event:ye,listeners:ie}),ye.data=nt))}Kf(Se,i)})}function ko(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ga(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=Cn(n,a),v!=null&&c.unshift(ko(n,v,p)),v=Cn(n,i),v!=null&&c.push(ko(n,v,p))),n=n.return}return c}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Jf(n,i,a,c,p){for(var v=i._reactName,A=[];a!==null&&a!==c;){var k=a,j=k.alternate,ie=k.stateNode;if(j!==null&&j===c)break;k.tag===5&&ie!==null&&(k=ie,p?(j=Cn(a,v),j!=null&&A.unshift(ko(a,j,k))):p||(j=Cn(a,v),j!=null&&A.push(ko(a,j,k)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var rv=/\r\n?/g,sv=/\u0000|\uFFFD/g;function Qf(n){return(typeof n=="string"?n:""+n).replace(rv,`
`).replace(sv,"")}function Wa(n,i,a){if(i=Qf(i),Qf(n)!==i&&a)throw Error(t(425))}function Xa(){}var eu=null,tu=null;function nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,ov=typeof clearTimeout=="function"?clearTimeout:void 0,ep=typeof Promise=="function"?Promise:void 0,av=typeof queueMicrotask=="function"?queueMicrotask:typeof ep<"u"?function(n){return ep.resolve(null).then(n).catch(lv)}:iu;function lv(n){setTimeout(function(){throw n})}function ru(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Ao(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Ao(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function tp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Ts,Fo="__reactProps$"+Ts,Bi="__reactContainer$"+Ts,su="__reactEvents$"+Ts,cv="__reactListeners$"+Ts,uv="__reactHandles$"+Ts;function Hr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=tp(n);n!==null;){if(a=n[Ai])return a;n=tp(n)}return i}n=a,a=n.parentNode}return null}function zo(n){return n=n[Ai]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function As(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ya(n){return n[Fo]||null}var ou=[],Cs=-1;function mr(n){return{current:n}}function Vt(n){0>Cs||(n.current=ou[Cs],ou[Cs]=null,Cs--)}function zt(n,i){Cs++,ou[Cs]=n.current,n.current=i}var gr={},Sn=mr(gr),kn=mr(!1),Vr=gr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in a)p[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Fn(n){return n=n.childContextTypes,n!=null}function $a(){Vt(kn),Vt(Sn)}function np(n,i,a){if(Sn.current!==gr)throw Error(t(168));zt(Sn,i),zt(kn,a)}function ip(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,fe(n)||"Unknown",p));return le({},a,c)}function qa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Vr=Sn.current,zt(Sn,n),zt(kn,kn.current),!0}function rp(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=ip(n,i,Vr),c.__reactInternalMemoizedMergedChildContext=n,Vt(kn),Vt(Sn),zt(Sn,n)):Vt(kn),zt(kn,a)}var ji=null,Ka=!1,au=!1;function sp(n){ji===null?ji=[n]:ji.push(n)}function dv(n){Ka=!0,sp(n)}function xr(){if(!au&&ji!==null){au=!0;var n=0,i=It;try{var a=ji;for(It=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}ji=null,Ka=!1}catch(p){throw ji!==null&&(ji=ji.slice(n+1)),re(Ve,xr),p}finally{It=i,au=!1}}return null}var Ns=[],Ps=0,Za=null,Ja=0,ei=[],ti=0,Gr=null,Hi=1,Vi="";function Wr(n,i){Ns[Ps++]=Ja,Ns[Ps++]=Za,Za=n,Ja=i}function op(n,i,a){ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Gr,Gr=n;var c=Hi;n=Vi;var p=32-dt(c)-1;c&=~(1<<p),a+=1;var v=32-dt(i)+p;if(30<v){var A=p-p%5;v=(c&(1<<A)-1).toString(32),c>>=A,p-=A,Hi=1<<32-dt(i)+p|a<<p|c,Vi=v+n}else Hi=1<<v|a<<p|c,Vi=n}function lu(n){n.return!==null&&(Wr(n,1),op(n,1,0))}function cu(n){for(;n===Za;)Za=Ns[--Ps],Ns[Ps]=null,Ja=Ns[--Ps],Ns[Ps]=null;for(;n===Gr;)Gr=ei[--ti],ei[ti]=null,Vi=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var Xn=null,Yn=null,Wt=!1,pi=null;function ap(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function lp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Gr!==null?{id:Hi,overflow:Vi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Xn=n,Yn=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function du(n){if(Wt){var i=Yn;if(i){var a=i;if(!lp(n,i)){if(uu(n))throw Error(t(418));i=pr(a.nextSibling);var c=Xn;i&&lp(n,i)?ap(c,a):(n.flags=n.flags&-4097|2,Wt=!1,Xn=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,Xn=n}}}function cp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Qa(n){if(n!==Xn)return!1;if(!Wt)return cp(n),Wt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!nu(n.type,n.memoizedProps)),i&&(i=Yn)){if(uu(n))throw up(),Error(t(418));for(;i;)ap(n,i),i=pr(i.nextSibling)}if(cp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Yn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=Xn?pr(n.stateNode.nextSibling):null;return!0}function up(){for(var n=Yn;n;)n=pr(n.nextSibling)}function Ls(){Yn=Xn=null,Wt=!1}function hu(n){pi===null?pi=[n]:pi.push(n)}var hv=T.ReactCurrentBatchConfig;function Bo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(A){var k=p.refs;A===null?delete k[v]:k[v]=A},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function el(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function dp(n){var i=n._init;return i(n._payload)}function hp(n){function i(J,G){if(n){var ee=J.deletions;ee===null?(J.deletions=[G],J.flags|=16):ee.push(G)}}function a(J,G){if(!n)return null;for(;G!==null;)i(J,G),G=G.sibling;return null}function c(J,G){for(J=new Map;G!==null;)G.key!==null?J.set(G.key,G):J.set(G.index,G),G=G.sibling;return J}function p(J,G){return J=br(J,G),J.index=0,J.sibling=null,J}function v(J,G,ee){return J.index=ee,n?(ee=J.alternate,ee!==null?(ee=ee.index,ee<G?(J.flags|=2,G):ee):(J.flags|=2,G)):(J.flags|=1048576,G)}function A(J){return n&&J.alternate===null&&(J.flags|=2),J}function k(J,G,ee,we){return G===null||G.tag!==6?(G=id(ee,J.mode,we),G.return=J,G):(G=p(G,ee),G.return=J,G)}function j(J,G,ee,we){var qe=ee.type;return qe===I?ye(J,G,ee.props.children,we,ee.key):G!==null&&(G.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===oe&&dp(qe)===G.type)?(we=p(G,ee.props),we.ref=Bo(J,G,ee),we.return=J,we):(we=wl(ee.type,ee.key,ee.props,null,J.mode,we),we.ref=Bo(J,G,ee),we.return=J,we)}function ie(J,G,ee,we){return G===null||G.tag!==4||G.stateNode.containerInfo!==ee.containerInfo||G.stateNode.implementation!==ee.implementation?(G=rd(ee,J.mode,we),G.return=J,G):(G=p(G,ee.children||[]),G.return=J,G)}function ye(J,G,ee,we,qe){return G===null||G.tag!==7?(G=Qr(ee,J.mode,we,qe),G.return=J,G):(G=p(G,ee),G.return=J,G)}function Se(J,G,ee){if(typeof G=="string"&&G!==""||typeof G=="number")return G=id(""+G,J.mode,ee),G.return=J,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case B:return ee=wl(G.type,G.key,G.props,null,J.mode,ee),ee.ref=Bo(J,null,G),ee.return=J,ee;case O:return G=rd(G,J.mode,ee),G.return=J,G;case oe:var we=G._init;return Se(J,we(G._payload),ee)}if(Je(G)||de(G))return G=Qr(G,J.mode,ee,null),G.return=J,G;el(J,G)}return null}function ve(J,G,ee,we){var qe=G!==null?G.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return qe!==null?null:k(J,G,""+ee,we);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case B:return ee.key===qe?j(J,G,ee,we):null;case O:return ee.key===qe?ie(J,G,ee,we):null;case oe:return qe=ee._init,ve(J,G,qe(ee._payload),we)}if(Je(ee)||de(ee))return qe!==null?null:ye(J,G,ee,we,null);el(J,ee)}return null}function ke(J,G,ee,we,qe){if(typeof we=="string"&&we!==""||typeof we=="number")return J=J.get(ee)||null,k(G,J,""+we,qe);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case B:return J=J.get(we.key===null?ee:we.key)||null,j(G,J,we,qe);case O:return J=J.get(we.key===null?ee:we.key)||null,ie(G,J,we,qe);case oe:var tt=we._init;return ke(J,G,ee,tt(we._payload),qe)}if(Je(we)||de(we))return J=J.get(ee)||null,ye(G,J,we,qe,null);el(G,we)}return null}function He(J,G,ee,we){for(var qe=null,tt=null,nt=G,at=G=0,pn=null;nt!==null&&at<ee.length;at++){nt.index>at?(pn=nt,nt=null):pn=nt.sibling;var Rt=ve(J,nt,ee[at],we);if(Rt===null){nt===null&&(nt=pn);break}n&&nt&&Rt.alternate===null&&i(J,nt),G=v(Rt,G,at),tt===null?qe=Rt:tt.sibling=Rt,tt=Rt,nt=pn}if(at===ee.length)return a(J,nt),Wt&&Wr(J,at),qe;if(nt===null){for(;at<ee.length;at++)nt=Se(J,ee[at],we),nt!==null&&(G=v(nt,G,at),tt===null?qe=nt:tt.sibling=nt,tt=nt);return Wt&&Wr(J,at),qe}for(nt=c(J,nt);at<ee.length;at++)pn=ke(nt,J,at,ee[at],we),pn!==null&&(n&&pn.alternate!==null&&nt.delete(pn.key===null?at:pn.key),G=v(pn,G,at),tt===null?qe=pn:tt.sibling=pn,tt=pn);return n&&nt.forEach(function(Tr){return i(J,Tr)}),Wt&&Wr(J,at),qe}function Ge(J,G,ee,we){var qe=de(ee);if(typeof qe!="function")throw Error(t(150));if(ee=qe.call(ee),ee==null)throw Error(t(151));for(var tt=qe=null,nt=G,at=G=0,pn=null,Rt=ee.next();nt!==null&&!Rt.done;at++,Rt=ee.next()){nt.index>at?(pn=nt,nt=null):pn=nt.sibling;var Tr=ve(J,nt,Rt.value,we);if(Tr===null){nt===null&&(nt=pn);break}n&&nt&&Tr.alternate===null&&i(J,nt),G=v(Tr,G,at),tt===null?qe=Tr:tt.sibling=Tr,tt=Tr,nt=pn}if(Rt.done)return a(J,nt),Wt&&Wr(J,at),qe;if(nt===null){for(;!Rt.done;at++,Rt=ee.next())Rt=Se(J,Rt.value,we),Rt!==null&&(G=v(Rt,G,at),tt===null?qe=Rt:tt.sibling=Rt,tt=Rt);return Wt&&Wr(J,at),qe}for(nt=c(J,nt);!Rt.done;at++,Rt=ee.next())Rt=ke(nt,J,at,Rt.value,we),Rt!==null&&(n&&Rt.alternate!==null&&nt.delete(Rt.key===null?at:Rt.key),G=v(Rt,G,at),tt===null?qe=Rt:tt.sibling=Rt,tt=Rt);return n&&nt.forEach(function(Wv){return i(J,Wv)}),Wt&&Wr(J,at),qe}function Qt(J,G,ee,we){if(typeof ee=="object"&&ee!==null&&ee.type===I&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case B:e:{for(var qe=ee.key,tt=G;tt!==null;){if(tt.key===qe){if(qe=ee.type,qe===I){if(tt.tag===7){a(J,tt.sibling),G=p(tt,ee.props.children),G.return=J,J=G;break e}}else if(tt.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===oe&&dp(qe)===tt.type){a(J,tt.sibling),G=p(tt,ee.props),G.ref=Bo(J,tt,ee),G.return=J,J=G;break e}a(J,tt);break}else i(J,tt);tt=tt.sibling}ee.type===I?(G=Qr(ee.props.children,J.mode,we,ee.key),G.return=J,J=G):(we=wl(ee.type,ee.key,ee.props,null,J.mode,we),we.ref=Bo(J,G,ee),we.return=J,J=we)}return A(J);case O:e:{for(tt=ee.key;G!==null;){if(G.key===tt)if(G.tag===4&&G.stateNode.containerInfo===ee.containerInfo&&G.stateNode.implementation===ee.implementation){a(J,G.sibling),G=p(G,ee.children||[]),G.return=J,J=G;break e}else{a(J,G);break}else i(J,G);G=G.sibling}G=rd(ee,J.mode,we),G.return=J,J=G}return A(J);case oe:return tt=ee._init,Qt(J,G,tt(ee._payload),we)}if(Je(ee))return He(J,G,ee,we);if(de(ee))return Ge(J,G,ee,we);el(J,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,G!==null&&G.tag===6?(a(J,G.sibling),G=p(G,ee),G.return=J,J=G):(a(J,G),G=id(ee,J.mode,we),G.return=J,J=G),A(J)):a(J,G)}return Qt}var Ds=hp(!0),fp=hp(!1),tl=mr(null),nl=null,Is=null,fu=null;function pu(){fu=Is=nl=null}function mu(n){var i=tl.current;Vt(tl),n._currentValue=i}function gu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Us(n,i){nl=n,fu=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(nl===null)throw Error(t(308));Is=n,nl.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var Xr=null;function xu(n){Xr===null?Xr=[n]:Xr.push(n)}function pp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,xu(i)):(a.next=p.next,p.next=a),i.interleaved=a,Gi(n,c)}function Gi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function vu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Gi(n,a)}return p=c.interleaved,p===null?(i.next=i,xu(c)):(i.next=p.next,p.next=i),c.interleaved=i,Gi(n,a)}function il(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}function gp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?p=v=A:v=v.next=A,a=a.next}while(a!==null);v===null?p=v=i:v=v.next=i}else p=v=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function rl(n,i,a,c){var p=n.updateQueue;vr=!1;var v=p.firstBaseUpdate,A=p.lastBaseUpdate,k=p.shared.pending;if(k!==null){p.shared.pending=null;var j=k,ie=j.next;j.next=null,A===null?v=ie:A.next=ie,A=j;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,k=ye.lastBaseUpdate,k!==A&&(k===null?ye.firstBaseUpdate=ie:k.next=ie,ye.lastBaseUpdate=j))}if(v!==null){var Se=p.baseState;A=0,ye=ie=j=null,k=v;do{var ve=k.lane,ke=k.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var He=n,Ge=k;switch(ve=i,ke=a,Ge.tag){case 1:if(He=Ge.payload,typeof He=="function"){Se=He.call(ke,Se,ve);break e}Se=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ge.payload,ve=typeof He=="function"?He.call(ke,Se,ve):He,ve==null)break e;Se=le({},Se,ve);break e;case 2:vr=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,ve=p.effects,ve===null?p.effects=[k]:ve.push(k))}else ke={eventTime:ke,lane:ve,tag:k.tag,payload:k.payload,callback:k.callback,next:null},ye===null?(ie=ye=ke,j=Se):ye=ye.next=ke,A|=ve;if(k=k.next,k===null){if(k=p.shared.pending,k===null)break;ve=k,k=ve.next,ve.next=null,p.lastBaseUpdate=ve,p.shared.pending=null}}while(!0);if(ye===null&&(j=Se),p.baseState=j,p.firstBaseUpdate=ie,p.lastBaseUpdate=ye,i=p.shared.interleaved,i!==null){p=i;do A|=p.lane,p=p.next;while(p!==i)}else v===null&&(p.shared.lanes=0);qr|=A,n.lanes=A,n.memoizedState=Se}}function xp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var jo={},Ci=mr(jo),Ho=mr(jo),Vo=mr(jo);function Yr(n){if(n===jo)throw Error(t(174));return n}function _u(n,i){switch(zt(Vo,i),zt(Ho,n),zt(Ci,jo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Xe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Xe(i,n)}Vt(Ci),zt(Ci,i)}function Os(){Vt(Ci),Vt(Ho),Vt(Vo)}function vp(n){Yr(Vo.current);var i=Yr(Ci.current),a=Xe(i,n.type);i!==a&&(zt(Ho,n),zt(Ci,a))}function yu(n){Ho.current===n&&(Vt(Ci),Vt(Ho))}var Xt=mr(0);function sl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var ol=T.ReactCurrentDispatcher,Eu=T.ReactCurrentBatchConfig,$r=0,Yt=null,on=null,hn=null,al=!1,Go=!1,Wo=0,fv=0;function Mn(){throw Error(t(321))}function wu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function bu(n,i,a,c,p,v){if($r=v,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ol.current=n===null||n.memoizedState===null?xv:vv,n=a(c,p),Go){v=0;do{if(Go=!1,Wo=0,25<=v)throw Error(t(301));v+=1,hn=on=null,i.updateQueue=null,ol.current=_v,n=a(c,p)}while(Go)}if(ol.current=ul,i=on!==null&&on.next!==null,$r=0,hn=on=Yt=null,al=!1,i)throw Error(t(300));return n}function Tu(){var n=Wo!==0;return Wo=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Yt.memoizedState=hn=n:hn=hn.next=n,hn}function ii(){if(on===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var i=hn===null?Yt.memoizedState:hn.next;if(i!==null)hn=i,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?Yt.memoizedState=hn=n:hn=hn.next=n}return hn}function Xo(n,i){return typeof i=="function"?i(n):i}function Au(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=on,p=c.baseQueue,v=a.pending;if(v!==null){if(p!==null){var A=p.next;p.next=v.next,v.next=A}c.baseQueue=p=v,a.pending=null}if(p!==null){v=p.next,c=c.baseState;var k=A=null,j=null,ie=v;do{var ye=ie.lane;if(($r&ye)===ye)j!==null&&(j=j.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),c=ie.hasEagerState?ie.eagerState:n(c,ie.action);else{var Se={lane:ye,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};j===null?(k=j=Se,A=c):j=j.next=Se,Yt.lanes|=ye,qr|=ye}ie=ie.next}while(ie!==null&&ie!==v);j===null?A=c:j.next=k,fi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=j,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do v=p.lane,Yt.lanes|=v,qr|=v,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Cu(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,v=i.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do v=n(v,A.action),A=A.next;while(A!==p);fi(v,i.memoizedState)||(zn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function _p(){}function yp(n,i){var a=Yt,c=ii(),p=i(),v=!fi(c.memoizedState,p);if(v&&(c.memoizedState=p,zn=!0),c=c.queue,Ru(Ep.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,Yo(9,Mp.bind(null,a,c,p,i),void 0,null),fn===null)throw Error(t(349));($r&30)!==0||Sp(a,i,p)}return p}function Sp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Mp(n,i,a,c){i.value=a,i.getSnapshot=c,wp(i)&&bp(n)}function Ep(n,i,a){return a(function(){wp(i)&&bp(n)})}function wp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function bp(n){var i=Gi(n,1);i!==null&&vi(i,n,1,-1)}function Tp(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xo,lastRenderedState:n},i.queue=n,n=n.dispatch=gv.bind(null,Yt,n),[i.memoizedState,n]}function Yo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Ap(){return ii().memoizedState}function ll(n,i,a,c){var p=Ri();Yt.flags|=n,p.memoizedState=Yo(1|i,a,void 0,c===void 0?null:c)}function cl(n,i,a,c){var p=ii();c=c===void 0?null:c;var v=void 0;if(on!==null){var A=on.memoizedState;if(v=A.destroy,c!==null&&wu(c,A.deps)){p.memoizedState=Yo(i,a,v,c);return}}Yt.flags|=n,p.memoizedState=Yo(1|i,a,v,c)}function Cp(n,i){return ll(8390656,8,n,i)}function Ru(n,i){return cl(2048,8,n,i)}function Rp(n,i){return cl(4,2,n,i)}function Np(n,i){return cl(4,4,n,i)}function Pp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Lp(n,i,a){return a=a!=null?a.concat([n]):null,cl(4,4,Pp.bind(null,i,n),a)}function Nu(){}function Dp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Ip(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Up(n,i,a){return($r&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(fi(a,i)||(a=Rn(),Yt.lanes|=a,qr|=a,n.baseState=!0),i)}function pv(n,i){var a=It;It=a!==0&&4>a?a:4,n(!0);var c=Eu.transition;Eu.transition={};try{n(!1),i()}finally{It=a,Eu.transition=c}}function Op(){return ii().memoizedState}function mv(n,i,a){var c=Er(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},kp(n))Fp(i,a);else if(a=pp(n,i,a,c),a!==null){var p=Pn();vi(a,n,c,p),zp(a,i,c)}}function gv(n,i,a){var c=Er(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(kp(n))Fp(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var A=i.lastRenderedState,k=v(A,a);if(p.hasEagerState=!0,p.eagerState=k,fi(k,A)){var j=i.interleaved;j===null?(p.next=p,xu(i)):(p.next=j.next,j.next=p),i.interleaved=p;return}}catch{}finally{}a=pp(n,i,p,c),a!==null&&(p=Pn(),vi(a,n,c,p),zp(a,i,c))}}function kp(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function Fp(n,i){Go=al=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function zp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}var ul={readContext:ni,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},xv={readContext:ni,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:Cp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,ll(4194308,4,Pp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return ll(4194308,4,n,i)},useInsertionEffect:function(n,i){return ll(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=mv.bind(null,Yt,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:Tp,useDebugValue:Nu,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=Tp(!1),i=n[0];return n=pv.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Yt,p=Ri();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),fn===null)throw Error(t(349));($r&30)!==0||Sp(c,i,a)}p.memoizedState=a;var v={value:a,getSnapshot:i};return p.queue=v,Cp(Ep.bind(null,c,v,n),[n]),c.flags|=2048,Yo(9,Mp.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=Ri(),i=fn.identifierPrefix;if(Wt){var a=Vi,c=Hi;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Wo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=fv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},vv={readContext:ni,useCallback:Dp,useContext:ni,useEffect:Ru,useImperativeHandle:Lp,useInsertionEffect:Rp,useLayoutEffect:Np,useMemo:Ip,useReducer:Au,useRef:Ap,useState:function(){return Au(Xo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return Up(i,on.memoizedState,n)},useTransition:function(){var n=Au(Xo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:_p,useSyncExternalStore:yp,useId:Op,unstable_isNewReconciler:!1},_v={readContext:ni,useCallback:Dp,useContext:ni,useEffect:Ru,useImperativeHandle:Lp,useInsertionEffect:Rp,useLayoutEffect:Np,useMemo:Ip,useReducer:Cu,useRef:Ap,useState:function(){return Cu(Xo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return on===null?i.memoizedState=n:Up(i,on.memoizedState,n)},useTransition:function(){var n=Cu(Xo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:_p,useSyncExternalStore:yp,useId:Op,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Pu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var dl={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Er(n),v=Wi(c,p);v.payload=i,a!=null&&(v.callback=a),i=_r(n,v,p),i!==null&&(vi(i,n,p,c),il(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Er(n),v=Wi(c,p);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=_r(n,v,p),i!==null&&(vi(i,n,p,c),il(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=Er(n),p=Wi(a,c);p.tag=2,i!=null&&(p.callback=i),i=_r(n,p,c),i!==null&&(vi(i,n,c,a),il(i,n,c))}};function Bp(n,i,a,c,p,v,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,A):i.prototype&&i.prototype.isPureReactComponent?!Do(a,c)||!Do(p,v):!0}function jp(n,i,a){var c=!1,p=gr,v=i.contextType;return typeof v=="object"&&v!==null?v=ni(v):(p=Fn(i)?Vr:Sn.current,c=i.contextTypes,v=(c=c!=null)?Rs(n,p):gr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=dl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),i}function Hp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&dl.enqueueReplaceState(i,i.state,null)}function Lu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},vu(n);var v=i.contextType;typeof v=="object"&&v!==null?p.context=ni(v):(v=Fn(i)?Vr:Sn.current,p.context=Rs(n,v)),p.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Pu(n,i,v,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&dl.enqueueReplaceState(p,p.state,null),rl(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function ks(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var p=a}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:p,digest:null}}function Du(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Iu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var yv=typeof WeakMap=="function"?WeakMap:Map;function Vp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){vl||(vl=!0,qu=c),Iu(n,i)},a}function Gp(n,i,a){a=Wi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){Iu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){Iu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function Wp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new yv;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=Iv.bind(null,n,i,a),i.then(n,n))}function Xp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Yp(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Sv=T.ReactCurrentOwner,zn=!1;function Nn(n,i,a,c){i.child=n===null?fp(i,null,a,c):Ds(i,n.child,a,c)}function $p(n,i,a,c,p){a=a.render;var v=i.ref;return Us(i,p),c=bu(n,i,a,c,v,p),a=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&a&&lu(i),i.flags|=1,Nn(n,i,c,p),i.child)}function qp(n,i,a,c,p){if(n===null){var v=a.type;return typeof v=="function"&&!nd(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,Kp(n,i,v,c,p)):(n=wl(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&p)===0){var A=v.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(A,c)&&n.ref===i.ref)return Xi(n,i,p)}return i.flags|=1,n=br(v,c),n.ref=i.ref,n.return=i,i.child=n}function Kp(n,i,a,c,p){if(n!==null){var v=n.memoizedProps;if(Do(v,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Xi(n,i,p)}return Uu(n,i,a,c,p)}function Zp(n,i,a){var c=i.pendingProps,p=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(zs,$n),$n|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(zs,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,zt(zs,$n),$n|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,zt(zs,$n),$n|=c;return Nn(n,i,p,a),i.child}function Jp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Uu(n,i,a,c,p){var v=Fn(a)?Vr:Sn.current;return v=Rs(i,v),Us(i,p),a=bu(n,i,a,c,v,p),c=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&c&&lu(i),i.flags|=1,Nn(n,i,a,p),i.child)}function Qp(n,i,a,c,p){if(Fn(a)){var v=!0;qa(i)}else v=!1;if(Us(i,p),i.stateNode===null)fl(n,i),jp(i,a,c),Lu(i,a,c,p),c=!0;else if(n===null){var A=i.stateNode,k=i.memoizedProps;A.props=k;var j=A.context,ie=a.contextType;typeof ie=="object"&&ie!==null?ie=ni(ie):(ie=Fn(a)?Vr:Sn.current,ie=Rs(i,ie));var ye=a.getDerivedStateFromProps,Se=typeof ye=="function"||typeof A.getSnapshotBeforeUpdate=="function";Se||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==c||j!==ie)&&Hp(i,A,c,ie),vr=!1;var ve=i.memoizedState;A.state=ve,rl(i,c,A,p),j=i.memoizedState,k!==c||ve!==j||kn.current||vr?(typeof ye=="function"&&(Pu(i,a,ye,c),j=i.memoizedState),(k=vr||Bp(i,a,k,c,ve,j,ie))?(Se||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=j),A.props=c,A.state=j,A.context=ie,c=k):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,mp(n,i),k=i.memoizedProps,ie=i.type===i.elementType?k:mi(i.type,k),A.props=ie,Se=i.pendingProps,ve=A.context,j=a.contextType,typeof j=="object"&&j!==null?j=ni(j):(j=Fn(a)?Vr:Sn.current,j=Rs(i,j));var ke=a.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==Se||ve!==j)&&Hp(i,A,c,j),vr=!1,ve=i.memoizedState,A.state=ve,rl(i,c,A,p);var He=i.memoizedState;k!==Se||ve!==He||kn.current||vr?(typeof ke=="function"&&(Pu(i,a,ke,c),He=i.memoizedState),(ie=vr||Bp(i,a,ie,c,ve,He,j)||!1)?(ye||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,He,j),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,He,j)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=He),A.props=c,A.state=He,A.context=j,c=ie):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return Ou(n,i,a,c,v,p)}function Ou(n,i,a,c,p,v){Jp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return p&&rp(i,a,!1),Xi(n,i,v);c=i.stateNode,Sv.current=i;var k=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=Ds(i,n.child,null,v),i.child=Ds(i,null,k,v)):Nn(n,i,k,v),i.memoizedState=c.state,p&&rp(i,a,!0),i.child}function em(n){var i=n.stateNode;i.pendingContext?np(n,i.pendingContext,i.pendingContext!==i.context):i.context&&np(n,i.context,!1),_u(n,i.containerInfo)}function tm(n,i,a,c,p){return Ls(),hu(p),i.flags|=256,Nn(n,i,a,c),i.child}var ku={dehydrated:null,treeContext:null,retryLane:0};function Fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function nm(n,i,a){var c=i.pendingProps,p=Xt.current,v=!1,A=(i.flags&128)!==0,k;if((k=A)||(k=n!==null&&n.memoizedState===null?!1:(p&2)!==0),k?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),zt(Xt,p&1),n===null)return du(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,v?(c=i.mode,v=i.child,A={mode:"hidden",children:A},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=A):v=bl(A,c,0,null),n=Qr(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Fu(a),i.memoizedState=ku,n):zu(i,A));if(p=n.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return Mv(n,i,A,c,k,p,a);if(v){v=c.fallback,A=i.mode,p=n.child,k=p.sibling;var j={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=j,i.deletions=null):(c=br(p,j),c.subtreeFlags=p.subtreeFlags&14680064),k!==null?v=br(k,v):(v=Qr(v,A,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,A=n.child.memoizedState,A=A===null?Fu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},v.memoizedState=A,v.childLanes=n.childLanes&~a,i.memoizedState=ku,c}return v=n.child,n=v.sibling,c=br(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function zu(n,i){return i=bl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function hl(n,i,a,c){return c!==null&&hu(c),Ds(i,n.child,null,a),n=zu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Mv(n,i,a,c,p,v,A){if(a)return i.flags&256?(i.flags&=-257,c=Du(Error(t(422))),hl(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,p=i.mode,c=bl({mode:"visible",children:c.children},p,0,null),v=Qr(v,p,A,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,A),i.child.memoizedState=Fu(A),i.memoizedState=ku,v);if((i.mode&1)===0)return hl(n,i,A,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var k=c.dgst;return c=k,v=Error(t(419)),c=Du(v,c,void 0),hl(n,i,A,c)}if(k=(A&n.childLanes)!==0,zn||k){if(c=fn,c!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|A))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,Gi(n,p),vi(c,n,p,-1))}return td(),c=Du(Error(t(421))),hl(n,i,A,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Uv.bind(null,n),p._reactRetry=i,null):(n=v.treeContext,Yn=pr(p.nextSibling),Xn=i,Wt=!0,pi=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Gr,Hi=n.id,Vi=n.overflow,Gr=i),i=zu(i,c.children),i.flags|=4096,i)}function im(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),gu(n.return,i,a)}function Bu(n,i,a,c,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=p)}function rm(n,i,a){var c=i.pendingProps,p=c.revealOrder,v=c.tail;if(Nn(n,i,c.children,a),c=Xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&im(n,a,i);else if(n.tag===19)im(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Xt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&sl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Bu(i,!1,p,a,v);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&sl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Bu(i,!0,a,null,v);break;case"together":Bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function fl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),qr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=br(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=br(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ev(n,i,a){switch(i.tag){case 3:em(i),Ls();break;case 5:vp(i);break;case 1:Fn(i.type)&&qa(i);break;case 4:_u(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;zt(tl,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Xt,Xt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?nm(n,i,a):(zt(Xt,Xt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);zt(Xt,Xt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return rm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),zt(Xt,Xt.current),c)break;return null;case 22:case 23:return i.lanes=0,Zp(n,i,a)}return Xi(n,i,a)}var sm,ju,om,am;sm=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ju=function(){},om=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Yr(Ci.current);var v=null;switch(a){case"input":p=X(n,p),c=X(n,c),v=[];break;case"select":p=le({},p,{value:void 0}),c=le({},c,{value:void 0}),v=[];break;case"textarea":p=R(n,p),c=R(n,c),v=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Xa)}yt(a,c);var A;a=null;for(ie in p)if(!c.hasOwnProperty(ie)&&p.hasOwnProperty(ie)&&p[ie]!=null)if(ie==="style"){var k=p[ie];for(A in k)k.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(o.hasOwnProperty(ie)?v||(v=[]):(v=v||[]).push(ie,null));for(ie in c){var j=c[ie];if(k=p!=null?p[ie]:void 0,c.hasOwnProperty(ie)&&j!==k&&(j!=null||k!=null))if(ie==="style")if(k){for(A in k)!k.hasOwnProperty(A)||j&&j.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in j)j.hasOwnProperty(A)&&k[A]!==j[A]&&(a||(a={}),a[A]=j[A])}else a||(v||(v=[]),v.push(ie,a)),a=j;else ie==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,k=k?k.__html:void 0,j!=null&&k!==j&&(v=v||[]).push(ie,j)):ie==="children"?typeof j!="string"&&typeof j!="number"||(v=v||[]).push(ie,""+j):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(o.hasOwnProperty(ie)?(j!=null&&ie==="onScroll"&&Ht("scroll",n),v||k===j||(v=[])):(v=v||[]).push(ie,j))}a&&(v=v||[]).push("style",a);var ie=v;(i.updateQueue=ie)&&(i.flags|=4)}},am=function(n,i,a,c){a!==c&&(i.flags|=4)};function $o(n,i){if(!Wt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function wv(n,i,a){var c=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&$a(),En(i),null;case 3:return c=i.stateNode,Os(),Vt(kn),Vt(Sn),Mu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Qa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ju(pi),pi=null))),ju(n,i),En(i),null;case 5:yu(i);var p=Yr(Vo.current);if(a=i.type,n!==null&&i.stateNode!=null)om(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Yr(Ci.current),Qa(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[Ai]=i,c[Fo]=v,n=(i.mode&1)!==0,a){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(p=0;p<Uo.length;p++)Ht(Uo[p],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":qt(c,v),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},Ht("invalid",c);break;case"textarea":ne(c,v),Ht("invalid",c)}yt(a,v),p=null;for(var A in v)if(v.hasOwnProperty(A)){var k=v[A];A==="children"?typeof k=="string"?c.textContent!==k&&(v.suppressHydrationWarning!==!0&&Wa(c.textContent,k,n),p=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(v.suppressHydrationWarning!==!0&&Wa(c.textContent,k,n),p=["children",""+k]):o.hasOwnProperty(A)&&k!=null&&A==="onScroll"&&Ht("scroll",c)}switch(a){case"input":wt(c),et(c,v,!0);break;case"textarea":wt(c),_e(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=Xa)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Ai]=i,n[Fo]=c,sm(n,i,!1,!1),i.stateNode=n;e:{switch(A=ct(a,c),a){case"dialog":Ht("cancel",n),Ht("close",n),p=c;break;case"iframe":case"object":case"embed":Ht("load",n),p=c;break;case"video":case"audio":for(p=0;p<Uo.length;p++)Ht(Uo[p],n);p=c;break;case"source":Ht("error",n),p=c;break;case"img":case"image":case"link":Ht("error",n),Ht("load",n),p=c;break;case"details":Ht("toggle",n),p=c;break;case"input":qt(n,c),p=X(n,c),Ht("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=le({},c,{value:void 0}),Ht("invalid",n);break;case"textarea":ne(n,c),p=R(n,c),Ht("invalid",n);break;default:p=c}yt(a,p),k=p;for(v in k)if(k.hasOwnProperty(v)){var j=k[v];v==="style"?st(n,j):v==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&Fe(n,j)):v==="children"?typeof j=="string"?(a!=="textarea"||j!=="")&&xt(n,j):typeof j=="number"&&xt(n,""+j):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?j!=null&&v==="onScroll"&&Ht("scroll",n):j!=null&&C(n,v,j,A))}switch(a){case"input":wt(n),et(n,c,!1);break;case"textarea":wt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ae(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?U(n,!!c.multiple,v,!1):c.defaultValue!=null&&U(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Xa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)am(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Yr(Vo.current),Yr(Ci.current),Qa(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(v=c.nodeValue!==a)&&(n=Xn,n!==null))switch(n.tag){case 3:Wa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Wa(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return En(i),null;case 13:if(Vt(Xt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)up(),Ls(),i.flags|=98560,v=!1;else if(v=Qa(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ai]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),v=!1}else pi!==null&&(Ju(pi),pi=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Xt.current&1)!==0?an===0&&(an=3):td())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return Os(),ju(n,i),n===null&&Oo(i.stateNode.containerInfo),En(i),null;case 10:return mu(i.type._context),En(i),null;case 17:return Fn(i.type)&&$a(),En(i),null;case 19:if(Vt(Xt),v=i.memoizedState,v===null)return En(i),null;if(c=(i.flags&128)!==0,A=v.rendering,A===null)if(c)$o(v,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=sl(n),A!==null){for(i.flags|=128,$o(v,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,A=v.alternate,A===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=A.childLanes,v.lanes=A.lanes,v.child=A.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=A.memoizedProps,v.memoizedState=A.memoizedState,v.updateQueue=A.updateQueue,v.type=A.type,n=A.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Xt,Xt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Ee()>Bs&&(i.flags|=128,c=!0,$o(v,!1),i.lanes=4194304)}else{if(!c)if(n=sl(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),$o(v,!0),v.tail===null&&v.tailMode==="hidden"&&!A.alternate&&!Wt)return En(i),null}else 2*Ee()-v.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,$o(v,!1),i.lanes=4194304);v.isBackwards?(A.sibling=i.child,i.child=A):(a=v.last,a!==null?a.sibling=A:i.child=A,v.last=A)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Ee(),i.sibling=null,a=Xt.current,zt(Xt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return ed(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?($n&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bv(n,i){switch(cu(i),i.tag){case 1:return Fn(i.type)&&$a(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Os(),Vt(kn),Vt(Sn),Mu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Vt(Xt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Xt),null;case 4:return Os(),null;case 10:return mu(i.type._context),null;case 22:case 23:return ed(),null;case 24:return null;default:return null}}var pl=!1,wn=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Kt(n,i,c)}else a.current=null}function Hu(n,i,a){try{a()}catch(c){Kt(n,i,c)}}var lm=!1;function Av(n,i){if(eu=Ia,n=Bf(),Xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var A=0,k=-1,j=-1,ie=0,ye=0,Se=n,ve=null;t:for(;;){for(var ke;Se!==a||p!==0&&Se.nodeType!==3||(k=A+p),Se!==v||c!==0&&Se.nodeType!==3||(j=A+c),Se.nodeType===3&&(A+=Se.nodeValue.length),(ke=Se.firstChild)!==null;)ve=Se,Se=ke;for(;;){if(Se===n)break t;if(ve===a&&++ie===p&&(k=A),ve===v&&++ye===c&&(j=A),(ke=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=ke}a=k===-1||j===-1?null:{start:k,end:j}}else a=null}a=a||{start:0,end:0}}else a=null;for(tu={focusedElem:n,selectionRange:a},Ia=!1,ze=i;ze!==null;)if(i=ze,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ze=n;else for(;ze!==null;){i=ze;try{var He=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var Ge=He.memoizedProps,Qt=He.memoizedState,J=i.stateNode,G=J.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:mi(i.type,Ge),Qt);J.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Kt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,ze=n;break}ze=i.return}return He=lm,lm=!1,He}function qo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&Hu(i,a,v)}p=p.next}while(p!==c)}}function ml(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function cm(n){var i=n.alternate;i!==null&&(n.alternate=null,cm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[Fo],delete i[su],delete i[cv],delete i[uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function um(n){return n.tag===5||n.tag===3||n.tag===4}function dm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||um(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Xa));else if(c!==4&&(n=n.child,n!==null))for(Gu(n,i,a),n=n.sibling;n!==null;)Gu(n,i,a),n=n.sibling}function Wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Wu(n,i,a),n=n.sibling;n!==null;)Wu(n,i,a),n=n.sibling}var gn=null,gi=!1;function yr(n,i,a){for(a=a.child;a!==null;)hm(n,i,a),a=a.sibling}function hm(n,i,a){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:wn||Fs(a,i);case 6:var c=gn,p=gi;gn=null,yr(n,i,a),gn=c,gi=p,gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?ru(n.parentNode,a):n.nodeType===1&&ru(n,a),Ao(n)):ru(gn,a.stateNode));break;case 4:c=gn,p=gi,gn=a.stateNode.containerInfo,gi=!0,yr(n,i,a),gn=c,gi=p;break;case 0:case 11:case 14:case 15:if(!wn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var v=p,A=v.destroy;v=v.tag,A!==void 0&&((v&2)!==0||(v&4)!==0)&&Hu(a,i,A),p=p.next}while(p!==c)}yr(n,i,a);break;case 1:if(!wn&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){Kt(a,i,k)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(wn=(c=wn)||a.memoizedState!==null,yr(n,i,a),wn=c):yr(n,i,a);break;default:yr(n,i,a)}}function fm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Tv),i.forEach(function(c){var p=Ov.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function xi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var v=n,A=i,k=A;e:for(;k!==null;){switch(k.tag){case 5:gn=k.stateNode,gi=!1;break e;case 3:gn=k.stateNode.containerInfo,gi=!0;break e;case 4:gn=k.stateNode.containerInfo,gi=!0;break e}k=k.return}if(gn===null)throw Error(t(160));hm(v,A,p),gn=null,gi=!1;var j=p.alternate;j!==null&&(j.return=null),p.return=null}catch(ie){Kt(p,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)pm(i,n),i=i.sibling}function pm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(i,n),Ni(n),c&4){try{qo(3,n,n.return),ml(3,n)}catch(Ge){Kt(n,n.return,Ge)}try{qo(5,n,n.return)}catch(Ge){Kt(n,n.return,Ge)}}break;case 1:xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var p=n.stateNode;try{xt(p,"")}catch(Ge){Kt(n,n.return,Ge)}}if(c&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,A=a!==null?a.memoizedProps:v,k=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{k==="input"&&v.type==="radio"&&v.name!=null&&pt(p,v),ct(k,A);var ie=ct(k,v);for(A=0;A<j.length;A+=2){var ye=j[A],Se=j[A+1];ye==="style"?st(p,Se):ye==="dangerouslySetInnerHTML"?Fe(p,Se):ye==="children"?xt(p,Se):C(p,ye,Se,ie)}switch(k){case"input":ht(p,v);break;case"textarea":xe(p,v);break;case"select":var ve=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var ke=v.value;ke!=null?U(p,!!v.multiple,ke,!1):ve!==!!v.multiple&&(v.defaultValue!=null?U(p,!!v.multiple,v.defaultValue,!0):U(p,!!v.multiple,v.multiple?[]:"",!1))}p[Fo]=v}catch(Ge){Kt(n,n.return,Ge)}}break;case 6:if(xi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(Ge){Kt(n,n.return,Ge)}}break;case 3:if(xi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ao(i.containerInfo)}catch(Ge){Kt(n,n.return,Ge)}break;case 4:xi(i,n),Ni(n);break;case 13:xi(i,n),Ni(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||($u=Ee())),c&4&&fm(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(wn=(ie=wn)||ye,xi(i,n),wn=ie):xi(i,n),Ni(n),c&8192){if(ie=n.memoizedState!==null,(n.stateNode.isHidden=ie)&&!ye&&(n.mode&1)!==0)for(ze=n,ye=n.child;ye!==null;){for(Se=ze=ye;ze!==null;){switch(ve=ze,ke=ve.child,ve.tag){case 0:case 11:case 14:case 15:qo(4,ve,ve.return);break;case 1:Fs(ve,ve.return);var He=ve.stateNode;if(typeof He.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,He.props=i.memoizedProps,He.state=i.memoizedState,He.componentWillUnmount()}catch(Ge){Kt(c,a,Ge)}}break;case 5:Fs(ve,ve.return);break;case 22:if(ve.memoizedState!==null){xm(Se);continue}}ke!==null?(ke.return=ve,ze=ke):xm(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{p=Se.stateNode,ie?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(k=Se.stateNode,j=Se.memoizedProps.style,A=j!=null&&j.hasOwnProperty("display")?j.display:null,k.style.display=it("display",A))}catch(Ge){Kt(n,n.return,Ge)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=ie?"":Se.memoizedProps}catch(Ge){Kt(n,n.return,Ge)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:xi(i,n),Ni(n),c&4&&fm(n);break;case 21:break;default:xi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(um(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(xt(p,""),c.flags&=-33);var v=dm(n);Wu(n,v,p);break;case 3:case 4:var A=c.stateNode.containerInfo,k=dm(n);Gu(n,k,A);break;default:throw Error(t(161))}}catch(j){Kt(n,n.return,j)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Cv(n,i,a){ze=n,mm(n)}function mm(n,i,a){for(var c=(n.mode&1)!==0;ze!==null;){var p=ze,v=p.child;if(p.tag===22&&c){var A=p.memoizedState!==null||pl;if(!A){var k=p.alternate,j=k!==null&&k.memoizedState!==null||wn;k=pl;var ie=wn;if(pl=A,(wn=j)&&!ie)for(ze=p;ze!==null;)A=ze,j=A.child,A.tag===22&&A.memoizedState!==null?vm(p):j!==null?(j.return=A,ze=j):vm(p);for(;v!==null;)ze=v,mm(v),v=v.sibling;ze=p,pl=k,wn=ie}gm(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,ze=v):gm(n)}}function gm(n){for(;ze!==null;){var i=ze;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||ml(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!wn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&xp(i,v,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}xp(i,A,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var j=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&a.focus();break;case"img":j.src&&(a.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var ye=ie.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&Ao(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||i.flags&512&&Vu(i)}catch(ve){Kt(i,i.return,ve)}}if(i===n){ze=null;break}if(a=i.sibling,a!==null){a.return=i.return,ze=a;break}ze=i.return}}function xm(n){for(;ze!==null;){var i=ze;if(i===n){ze=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ze=a;break}ze=i.return}}function vm(n){for(;ze!==null;){var i=ze;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ml(4,i)}catch(j){Kt(i,a,j)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(j){Kt(i,p,j)}}var v=i.return;try{Vu(i)}catch(j){Kt(i,v,j)}break;case 5:var A=i.return;try{Vu(i)}catch(j){Kt(i,A,j)}}}catch(j){Kt(i,i.return,j)}if(i===n){ze=null;break}var k=i.sibling;if(k!==null){k.return=i.return,ze=k;break}ze=i.return}}var Rv=Math.ceil,gl=T.ReactCurrentDispatcher,Xu=T.ReactCurrentOwner,ri=T.ReactCurrentBatchConfig,Tt=0,fn=null,en=null,xn=0,$n=0,zs=mr(0),an=0,Ko=null,qr=0,xl=0,Yu=0,Zo=null,Bn=null,$u=0,Bs=1/0,Yi=null,vl=!1,qu=null,Sr=null,_l=!1,Mr=null,yl=0,Jo=0,Ku=null,Sl=-1,Ml=0;function Pn(){return(Tt&6)!==0?Ee():Sl!==-1?Sl:Sl=Ee()}function Er(n){return(n.mode&1)===0?1:(Tt&2)!==0&&xn!==0?xn&-xn:hv.transition!==null?(Ml===0&&(Ml=Rn()),Ml):(n=It,n!==0||(n=window.event,n=n===void 0?16:yf(n.type)),n)}function vi(n,i,a,c){if(50<Jo)throw Jo=0,Ku=null,Error(t(185));On(n,a,c),((Tt&2)===0||n!==fn)&&(n===fn&&((Tt&2)===0&&(xl|=a),an===4&&wr(n,xn)),jn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Bs=Ee()+500,Ka&&xr()))}function jn(n,i){var a=n.callbackNode;Jn(n,i);var c=Ti(n,n===fn?xn:0);if(c===0)a!==null&&se(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&se(a),i===1)n.tag===0?dv(ym.bind(null,n)):sp(ym.bind(null,n)),av(function(){(Tt&6)===0&&xr()}),a=null;else{switch(hf(c)){case 1:a=Ve;break;case 4:a=ot;break;case 16:a=lt;break;case 536870912:a=Et;break;default:a=lt}a=Cm(a,_m.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function _m(n,i){if(Sl=-1,Ml=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Ti(n,n===fn?xn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=El(n,c);else{i=c;var p=Tt;Tt|=2;var v=Mm();(fn!==n||xn!==i)&&(Yi=null,Bs=Ee()+500,Zr(n,i));do try{Lv();break}catch(k){Sm(n,k)}while(!0);pu(),gl.current=v,Tt=p,en!==null?i=0:(fn=null,xn=0,i=an)}if(i!==0){if(i===2&&(p=zi(n),p!==0&&(c=p,i=Zu(n,p))),i===1)throw a=Ko,Zr(n,0),wr(n,c),jn(n,Ee()),a;if(i===6)wr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!Nv(p)&&(i=El(n,c),i===2&&(v=zi(n),v!==0&&(c=v,i=Zu(n,v))),i===1))throw a=Ko,Zr(n,0),wr(n,c),jn(n,Ee()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Jr(n,Bn,Yi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=$u+500-Ee(),10<i)){if(Ti(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=iu(Jr.bind(null,n,Bn,Yi),i);break}Jr(n,Bn,Yi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var A=31-dt(c);v=1<<A,A=i[A],A>p&&(p=A),c&=~v}if(c=p,c=Ee()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Rv(c/1960))-c,10<c){n.timeoutHandle=iu(Jr.bind(null,n,Bn,Yi),c);break}Jr(n,Bn,Yi);break;case 5:Jr(n,Bn,Yi);break;default:throw Error(t(329))}}}return jn(n,Ee()),n.callbackNode===a?_m.bind(null,n):null}function Zu(n,i){var a=Zo;return n.current.memoizedState.isDehydrated&&(Zr(n,i).flags|=256),n=El(n,i),n!==2&&(i=Bn,Bn=a,i!==null&&Ju(i)),n}function Ju(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],v=p.getSnapshot;p=p.value;try{if(!fi(v(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~Yu,i&=~xl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;n[a]=-1,i&=~c}}function ym(n){if((Tt&6)!==0)throw Error(t(327));js();var i=Ti(n,0);if((i&1)===0)return jn(n,Ee()),null;var a=El(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Zu(n,c))}if(a===1)throw a=Ko,Zr(n,0),wr(n,i),jn(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Jr(n,Bn,Yi),jn(n,Ee()),null}function Qu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Bs=Ee()+500,Ka&&xr())}}function Kr(n){Mr!==null&&Mr.tag===0&&(Tt&6)===0&&js();var i=Tt;Tt|=1;var a=ri.transition,c=It;try{if(ri.transition=null,It=1,n)return n()}finally{It=c,ri.transition=a,Tt=i,(Tt&6)===0&&xr()}}function ed(){$n=zs.current,Vt(zs)}function Zr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ov(a)),en!==null)for(a=en.return;a!==null;){var c=a;switch(cu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&$a();break;case 3:Os(),Vt(kn),Vt(Sn),Mu();break;case 5:yu(c);break;case 4:Os();break;case 13:Vt(Xt);break;case 19:Vt(Xt);break;case 10:mu(c.type._context);break;case 22:case 23:ed()}a=a.return}if(fn=n,en=n=br(n.current,null),xn=$n=i,an=0,Ko=null,Yu=xl=qr=0,Bn=Zo=null,Xr!==null){for(i=0;i<Xr.length;i++)if(a=Xr[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,v=a.pending;if(v!==null){var A=v.next;v.next=p,c.next=A}a.pending=c}Xr=null}return n}function Sm(n,i){do{var a=en;try{if(pu(),ol.current=ul,al){for(var c=Yt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}al=!1}if($r=0,hn=on=Yt=null,Go=!1,Wo=0,Xu.current=null,a===null||a.return===null){an=1,Ko=i,en=null;break}e:{var v=n,A=a.return,k=a,j=i;if(i=xn,k.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var ie=j,ye=k,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=Xp(A);if(ke!==null){ke.flags&=-257,Yp(ke,A,k,v,i),ke.mode&1&&Wp(v,ie,i),i=ke,j=ie;var He=i.updateQueue;if(He===null){var Ge=new Set;Ge.add(j),i.updateQueue=Ge}else He.add(j);break e}else{if((i&1)===0){Wp(v,ie,i),td();break e}j=Error(t(426))}}else if(Wt&&k.mode&1){var Qt=Xp(A);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),Yp(Qt,A,k,v,i),hu(ks(j,k));break e}}v=j=ks(j,k),an!==4&&(an=2),Zo===null?Zo=[v]:Zo.push(v),v=A;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var J=Vp(v,j,i);gp(v,J);break e;case 1:k=j;var G=v.type,ee=v.stateNode;if((v.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Sr===null||!Sr.has(ee)))){v.flags|=65536,i&=-i,v.lanes|=i;var we=Gp(v,k,i);gp(v,we);break e}}v=v.return}while(v!==null)}wm(a)}catch(qe){i=qe,en===a&&a!==null&&(en=a=a.return);continue}break}while(!0)}function Mm(){var n=gl.current;return gl.current=ul,n===null?ul:n}function td(){(an===0||an===3||an===2)&&(an=4),fn===null||(qr&268435455)===0&&(xl&268435455)===0||wr(fn,xn)}function El(n,i){var a=Tt;Tt|=2;var c=Mm();(fn!==n||xn!==i)&&(Yi=null,Zr(n,i));do try{Pv();break}catch(p){Sm(n,p)}while(!0);if(pu(),Tt=a,gl.current=c,en!==null)throw Error(t(261));return fn=null,xn=0,an}function Pv(){for(;en!==null;)Em(en)}function Lv(){for(;en!==null&&!q();)Em(en)}function Em(n){var i=Am(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?wm(n):en=i,Xu.current=null}function wm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=wv(a,i,$n),a!==null){en=a;return}}else{if(a=bv(a,i),a!==null){a.flags&=32767,en=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Jr(n,i,a){var c=It,p=ri.transition;try{ri.transition=null,It=1,Dv(n,i,a,c)}finally{ri.transition=p,It=c}return null}function Dv(n,i,a,c){do js();while(Mr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if(Pa(n,v),n===fn&&(en=fn=null,xn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||_l||(_l=!0,Cm(lt,function(){return js(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=ri.transition,ri.transition=null;var A=It;It=1;var k=Tt;Tt|=4,Xu.current=null,Av(n,a),pm(a,n),Qx(tu),Ia=!!eu,tu=eu=null,n.current=a,Cv(a),Te(),Tt=k,It=A,ri.transition=v}else n.current=a;if(_l&&(_l=!1,Mr=n,yl=p),v=n.pendingLanes,v===0&&(Sr=null),_n(a.stateNode),jn(n,Ee()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(vl)throw vl=!1,n=qu,qu=null,n;return(yl&1)!==0&&n.tag!==0&&js(),v=n.pendingLanes,(v&1)!==0?n===Ku?Jo++:(Jo=0,Ku=n):Jo=0,xr(),null}function js(){if(Mr!==null){var n=hf(yl),i=ri.transition,a=It;try{if(ri.transition=null,It=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,yl=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,ze=n.current;ze!==null;){var v=ze,A=v.child;if((ze.flags&16)!==0){var k=v.deletions;if(k!==null){for(var j=0;j<k.length;j++){var ie=k[j];for(ze=ie;ze!==null;){var ye=ze;switch(ye.tag){case 0:case 11:case 15:qo(8,ye,v)}var Se=ye.child;if(Se!==null)Se.return=ye,ze=Se;else for(;ze!==null;){ye=ze;var ve=ye.sibling,ke=ye.return;if(cm(ye),ye===ie){ze=null;break}if(ve!==null){ve.return=ke,ze=ve;break}ze=ke}}}var He=v.alternate;if(He!==null){var Ge=He.child;if(Ge!==null){He.child=null;do{var Qt=Ge.sibling;Ge.sibling=null,Ge=Qt}while(Ge!==null)}}ze=v}}if((v.subtreeFlags&2064)!==0&&A!==null)A.return=v,ze=A;else e:for(;ze!==null;){if(v=ze,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:qo(9,v,v.return)}var J=v.sibling;if(J!==null){J.return=v.return,ze=J;break e}ze=v.return}}var G=n.current;for(ze=G;ze!==null;){A=ze;var ee=A.child;if((A.subtreeFlags&2064)!==0&&ee!==null)ee.return=A,ze=ee;else e:for(A=G;ze!==null;){if(k=ze,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:ml(9,k)}}catch(qe){Kt(k,k.return,qe)}if(k===A){ze=null;break e}var we=k.sibling;if(we!==null){we.return=k.return,ze=we;break e}ze=k.return}}if(Tt=p,xr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{It=a,ri.transition=i}}return!1}function bm(n,i,a){i=ks(a,i),i=Vp(n,i,1),n=_r(n,i,1),i=Pn(),n!==null&&(On(n,1,i),jn(n,i))}function Kt(n,i,a){if(n.tag===3)bm(n,n,a);else for(;i!==null;){if(i.tag===3){bm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=ks(a,n),n=Gp(i,n,1),i=_r(i,n,1),n=Pn(),i!==null&&(On(i,1,n),jn(i,n));break}}i=i.return}}function Iv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,fn===n&&(xn&a)===a&&(an===4||an===3&&(xn&130023424)===xn&&500>Ee()-$u?Zr(n,0):Yu|=a),jn(n,i)}function Tm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=Pn();n=Gi(n,i),n!==null&&(On(n,i,a),jn(n,a))}function Uv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Tm(n,a)}function Ov(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Tm(n,a)}var Am;Am=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||kn.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,Ev(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Wt&&(i.flags&1048576)!==0&&op(i,Ja,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;fl(n,i),n=i.pendingProps;var p=Rs(i,Sn.current);Us(i,a),p=bu(null,i,c,n,p,a);var v=Tu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(v=!0,qa(i)):v=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,vu(i),p.updater=dl,i.stateNode=p,p._reactInternals=i,Lu(i,c,n,a),i=Ou(null,i,c,!0,v,a)):(i.tag=0,Wt&&v&&lu(i),Nn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(fl(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=Fv(c),n=mi(c,n),p){case 0:i=Uu(null,i,c,n,a);break e;case 1:i=Qp(null,i,c,n,a);break e;case 11:i=$p(null,i,c,n,a);break e;case 14:i=qp(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Uu(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Qp(n,i,c,p,a);case 3:e:{if(em(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,p=v.element,mp(n,i),rl(i,c,null,a);var A=i.memoizedState;if(c=A.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){p=ks(Error(t(423)),i),i=tm(n,i,c,a,p);break e}else if(c!==p){p=ks(Error(t(424)),i),i=tm(n,i,c,a,p);break e}else for(Yn=pr(i.stateNode.containerInfo.firstChild),Xn=i,Wt=!0,pi=null,a=fp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),c===p){i=Xi(n,i,a);break e}Nn(n,i,c,a)}i=i.child}return i;case 5:return vp(i),n===null&&du(i),c=i.type,p=i.pendingProps,v=n!==null?n.memoizedProps:null,A=p.children,nu(c,p)?A=null:v!==null&&nu(c,v)&&(i.flags|=32),Jp(n,i),Nn(n,i,A,a),i.child;case 6:return n===null&&du(i),null;case 13:return nm(n,i,a);case 4:return _u(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):Nn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),$p(n,i,c,p,a);case 7:return Nn(n,i,i.pendingProps,a),i.child;case 8:return Nn(n,i,i.pendingProps.children,a),i.child;case 12:return Nn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,v=i.memoizedProps,A=p.value,zt(tl,c._currentValue),c._currentValue=A,v!==null)if(fi(v.value,A)){if(v.children===p.children&&!kn.current){i=Xi(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var k=v.dependencies;if(k!==null){A=v.child;for(var j=k.firstContext;j!==null;){if(j.context===c){if(v.tag===1){j=Wi(-1,a&-a),j.tag=2;var ie=v.updateQueue;if(ie!==null){ie=ie.shared;var ye=ie.pending;ye===null?j.next=j:(j.next=ye.next,ye.next=j),ie.pending=j}}v.lanes|=a,j=v.alternate,j!==null&&(j.lanes|=a),gu(v.return,a,i),k.lanes|=a;break}j=j.next}}else if(v.tag===10)A=v.type===i.type?null:v.child;else if(v.tag===18){if(A=v.return,A===null)throw Error(t(341));A.lanes|=a,k=A.alternate,k!==null&&(k.lanes|=a),gu(A,a,i),A=v.sibling}else A=v.child;if(A!==null)A.return=v;else for(A=v;A!==null;){if(A===i){A=null;break}if(v=A.sibling,v!==null){v.return=A.return,A=v;break}A=A.return}v=A}Nn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Us(i,a),p=ni(p),c=c(p),i.flags|=1,Nn(n,i,c,a),i.child;case 14:return c=i.type,p=mi(c,i.pendingProps),p=mi(c.type,p),qp(n,i,c,p,a);case 15:return Kp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),fl(n,i),i.tag=1,Fn(c)?(n=!0,qa(i)):n=!1,Us(i,a),jp(i,c,p),Lu(i,c,p,a),Ou(null,i,c,!0,n,a);case 19:return rm(n,i,a);case 22:return Zp(n,i,a)}throw Error(t(156,i.tag))};function Cm(n,i){return re(n,i)}function kv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new kv(n,i,a,c)}function nd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Fv(n){if(typeof n=="function")return nd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Q)return 11;if(n===K)return 14}return 2}function br(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function wl(n,i,a,c,p,v){var A=2;if(c=n,typeof n=="function")nd(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case I:return Qr(a.children,p,v,i);case D:A=8,p|=8;break;case N:return n=si(12,a,i,p|2),n.elementType=N,n.lanes=v,n;case $:return n=si(13,a,i,p),n.elementType=$,n.lanes=v,n;case ae:return n=si(19,a,i,p),n.elementType=ae,n.lanes=v,n;case ue:return bl(a,p,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case E:A=10;break e;case z:A=9;break e;case Q:A=11;break e;case K:A=14;break e;case oe:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(A,a,i,p),i.elementType=n,i.type=c,i.lanes=v,i}function Qr(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function bl(n,i,a,c){return n=si(22,n,c,i),n.elementType=ue,n.lanes=a,n.stateNode={isHidden:!1},n}function id(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function rd(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function zv(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qn(0),this.expirationTimes=Qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function sd(n,i,a,c,p,v,A,k,j){return n=new zv(n,i,a,k,j),i===1?(i=1,v===!0&&(i|=8)):i=0,v=si(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},vu(v),n}function Bv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Rm(n){if(!n)return gr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return ip(n,a,i)}return i}function Nm(n,i,a,c,p,v,A,k,j){return n=sd(a,c,!0,n,p,v,A,k,j),n.context=Rm(null),a=n.current,c=Pn(),p=Er(a),v=Wi(c,p),v.callback=i??null,_r(a,v,p),n.current.lanes=p,On(n,p,c),jn(n,c),n}function Tl(n,i,a,c){var p=i.current,v=Pn(),A=Er(p);return a=Rm(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(v,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(p,i,A),n!==null&&(vi(n,p,A,v),il(n,p,A)),A}function Al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Pm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function od(n,i){Pm(n,i),(n=n.alternate)&&Pm(n,i)}function jv(){return null}var Lm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ad(n){this._internalRoot=n}Cl.prototype.render=ad.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Tl(n,i,null,null)},Cl.prototype.unmount=ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Kr(function(){Tl(null,n,null,null)}),i[Bi]=null}};function Cl(n){this._internalRoot=n}Cl.prototype.unstable_scheduleHydration=function(n){if(n){var i=mf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<dr.length&&i!==0&&i<dr[a].priority;a++);dr.splice(a,0,n),a===0&&vf(n)}};function ld(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Rl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Dm(){}function Hv(n,i,a,c,p){if(p){if(typeof c=="function"){var v=c;c=function(){var ie=Al(A);v.call(ie)}}var A=Nm(i,c,n,0,null,!1,!1,"",Dm);return n._reactRootContainer=A,n[Bi]=A.current,Oo(n.nodeType===8?n.parentNode:n),Kr(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var k=c;c=function(){var ie=Al(j);k.call(ie)}}var j=sd(n,0,!1,null,null,!1,!1,"",Dm);return n._reactRootContainer=j,n[Bi]=j.current,Oo(n.nodeType===8?n.parentNode:n),Kr(function(){Tl(i,j,a,c)}),j}function Nl(n,i,a,c,p){var v=a._reactRootContainer;if(v){var A=v;if(typeof p=="function"){var k=p;p=function(){var j=Al(A);k.call(j)}}Tl(i,A,n,p)}else A=Hv(a,i,n,p,c);return Al(A)}ff=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=sn(i.pendingLanes);a!==0&&(Lc(i,a|1),jn(i,Ee()),(Tt&6)===0&&(Bs=Ee()+500,xr()))}break;case 13:Kr(function(){var c=Gi(n,1);if(c!==null){var p=Pn();vi(c,n,1,p)}}),od(n,1)}},Dc=function(n){if(n.tag===13){var i=Gi(n,134217728);if(i!==null){var a=Pn();vi(i,n,134217728,a)}od(n,134217728)}},pf=function(n){if(n.tag===13){var i=Er(n),a=Gi(n,i);if(a!==null){var c=Pn();vi(a,n,i,c)}od(n,i)}},mf=function(){return It},gf=function(n,i){var a=It;try{return It=n,i()}finally{It=a}},De=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=Ya(c);if(!p)throw Error(t(90));gt(c),ht(c,p)}}}break;case"textarea":xe(n,a);break;case"select":i=a.value,i!=null&&U(n,!!a.multiple,i,!1)}},jt=Qu,rn=Kr;var Vv={usingClientEntryPoint:!1,Events:[zo,As,Ya,Ue,ut,Qu]},Qo={findFiberByHostInstance:Hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gv={bundleType:Qo.bundleType,version:Qo.version,rendererPackageName:Qo.rendererPackageName,rendererConfig:Qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Qo.findFiberByHostInstance||jv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pl.isDisabled&&Pl.supportsFiber)try{Nt=Pl.inject(Gv),Mt=Pl}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vv,Hn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ld(i))throw Error(t(200));return Bv(n,i,null,a)},Hn.createRoot=function(n,i){if(!ld(n))throw Error(t(299));var a=!1,c="",p=Lm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=sd(n,1,!1,null,null,a,!1,c,p),n[Bi]=i.current,Oo(n.nodeType===8?n.parentNode:n),new ad(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return Kr(n)},Hn.hydrate=function(n,i,a){if(!Rl(i))throw Error(t(200));return Nl(null,n,i,!0,a)},Hn.hydrateRoot=function(n,i,a){if(!ld(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,v="",A=Lm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Nm(i,null,n,1,a??null,p,!1,v,A),n[Bi]=i.current,Oo(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Cl(i)},Hn.render=function(n,i,a){if(!Rl(i))throw Error(t(200));return Nl(null,n,i,!1,a)},Hn.unmountComponentAtNode=function(n){if(!Rl(n))throw Error(t(40));return n._reactRootContainer?(Kr(function(){Nl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Hn.unstable_batchedUpdates=Qu,Hn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Rl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Nl(n,i,a,!1,c)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var Hm;function e_(){if(Hm)return dd.exports;Hm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),dd.exports=Qv(),dd.exports}var Vm;function t_(){if(Vm)return Ll;Vm=1;var s=e_();return Ll.createRoot=s.createRoot,Ll.hydrateRoot=s.hydrateRoot,Ll}var n_=t_();const i_=hg(n_);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),fg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=Ne.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:d,...u},h)=>Ne.createElement("svg",{ref:h,...s_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:fg("lucide",o),...u},[...d.map(([g,x])=>Ne.createElement(g,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=(s,e)=>{const t=Ne.forwardRef(({className:r,...o},l)=>Ne.createElement(o_,{ref:l,iconNode:e,className:fg(`lucide-${r_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=rt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=rt("BatteryCharging",[["path",{d:"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2",key:"1sdynx"}],["path",{d:"M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1",key:"1gkd3k"}],["path",{d:"m11 7-3 5h4l-3 5",key:"b4a64w"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=rt("Battery",[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=rt("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=rt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=rt("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=rt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=rt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=rt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const va=rt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=rt("CircleDot",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=rt("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=rt("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=rt("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=rt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=rt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=rt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=rt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=rt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=rt("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=rt("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=rt("GitMerge",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9",key:"7kw0sc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=rt("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=rt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=rt("MessageSquareCode",[["path",{d:"M10 7.5 8 10l2 2.5",key:"xb17xw"}],["path",{d:"m14 7.5 2 2.5-2 2.5",key:"5rap1v"}],["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=rt("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=rt("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=rt("PackagePlus",[["path",{d:"M16 16h6",key:"100bgy"}],["path",{d:"M19 13v6",key:"85cyf1"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=rt("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=rt("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ec=rt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=rt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=rt("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=rt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=rt("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=rt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=rt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=rt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=rt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=rt("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=rt("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=rt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=rt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I_=rt("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=rt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=rt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=rt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=rt("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=rt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Zd="/api/v1";async function Qe(s,e){var r;const t=await fetch(`${Zd}${s}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)??{}},...e});if(!t.ok){let o=`HTTP ${t.status}`;try{const l=await t.json();o=((r=l==null?void 0:l.error)==null?void 0:r.detail)??o}catch{}throw new Error(o)}return t.json()}const Ze={getState:()=>Qe("/v2/state"),simControl:s=>Qe("/sim/control",{method:"POST",body:JSON.stringify(s)}),resetSim:s=>Qe("/v2/sim/reset",{method:"POST",body:JSON.stringify({robot_count:s})}),setAutoAssign:s=>Qe("/v2/auto-assign",{method:"POST",body:JSON.stringify({enabled:s})}),addRobot:s=>Qe("/v2/robots/add",{method:"POST",body:JSON.stringify(s??{})}),removeRobot:s=>Qe("/v2/robots/remove",{method:"POST",body:JSON.stringify({robot_id:s})}),setRobotEstop:(s,e)=>Qe(`/v2/robots/${encodeURIComponent(s)}/estop`,{method:"POST",body:JSON.stringify({active:e})}),triggerEstop:s=>Qe("/v2/estop",{method:"POST",body:JSON.stringify({reason:s})}),releaseEstop:()=>Qe("/v2/estop/release",{method:"POST",body:JSON.stringify({})}),createTask:s=>Qe("/v2/tasks",{method:"POST",body:JSON.stringify(s)}),generateTasks:(s=6)=>Qe("/v2/tasks/generate",{method:"POST",body:JSON.stringify({count:s})}),clearTasks:()=>Qe("/v2/tasks/clear",{method:"POST",body:JSON.stringify({})}),setAlgorithm:s=>Qe("/v2/routing/algorithm",{method:"POST",body:JSON.stringify({algorithm:s})}),compareRoutes:(s,e)=>Qe("/v2/routing/compare",{method:"POST",body:JSON.stringify({start:s,goal:e})}),addObstacle:s=>Qe("/v2/obstacles",{method:"POST",body:JSON.stringify(s)}),deleteObstacle:s=>Qe(`/v2/obstacles/${encodeURIComponent(s)}`,{method:"DELETE"}),getInventory:s=>{const e=new URLSearchParams;s!=null&&s.search&&e.set("search",s.search),s!=null&&s.low_stock&&e.set("low_stock","true");const t=e.toString();return Qe(`/v2/inventory${t?`?${t}`:""}`)},addInventoryItem:s=>Qe("/v2/inventory/items",{method:"POST",body:JSON.stringify(s)}),replenishItem:(s,e=20)=>Qe("/v2/inventory/replenish",{method:"POST",body:JSON.stringify({sku:s,quantity:e})}),sendAssistant:s=>Qe("/v2/assistant",{method:"POST",body:JSON.stringify({prompt:s})}),runScenario:s=>Qe("/v2/scenarios/run",{method:"POST",body:JSON.stringify({scenario_id:s})}),getReplayFrames:(s=180)=>Qe(`/v2/replay/frames?limit=${s}`),getSnapshots:()=>Qe("/v2/snapshots"),saveSnapshot:s=>Qe("/v2/snapshots",{method:"POST",body:JSON.stringify({name:s})}),restoreSnapshot:s=>Qe(`/v2/snapshots/${encodeURIComponent(s)}/restore`,{method:"POST",body:JSON.stringify({})}),deleteSnapshot:s=>Qe(`/v2/snapshots/${encodeURIComponent(s)}`,{method:"DELETE"}),getCoordination:()=>Qe("/v2/coordination"),reassignStalled:()=>Qe("/v2/coordination/reassign",{method:"POST",body:JSON.stringify({})}),getMaintenance:()=>Qe("/v2/maintenance"),simulateFault:(s,e)=>Qe("/v2/maintenance/fault",{method:"POST",body:JSON.stringify({robot_id:s,fault_kind:e})}),scheduleMaintenance:(s,e,t)=>Qe("/v2/maintenance/schedule",{method:"POST",body:JSON.stringify({robot_id:s,task_type:e,note:t})}),startMaintenance:s=>Qe(`/v2/maintenance/${encodeURIComponent(s)}/start`,{method:"POST",body:JSON.stringify({})}),completeMaintenance:s=>Qe(`/v2/maintenance/${encodeURIComponent(s)}/complete`,{method:"POST",body:JSON.stringify({})}),getOptimization:()=>Qe("/v2/optimization"),applyPriorityOpt:()=>Qe("/v2/optimization/apply-priority",{method:"POST",body:JSON.stringify({})}),getOmsOrders:()=>Qe("/v2/oms/orders"),createOmsOrder:s=>Qe("/v2/oms/orders",{method:"POST",body:JSON.stringify(s)}),cancelOmsOrder:s=>Qe(`/v2/oms/orders/${encodeURIComponent(s)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryOmsOrder:s=>Qe(`/v2/oms/orders/${encodeURIComponent(s)}/retry`,{method:"POST",body:JSON.stringify({})}),getCustomScenarios:()=>Qe("/v2/builder/scenarios"),saveCustomScenario:s=>Qe("/v2/builder/scenarios",{method:"POST",body:JSON.stringify(s)}),runCustomScenario:s=>Qe("/v2/builder/run",{method:"POST",body:JSON.stringify(s)}),deleteCustomScenario:s=>Qe(`/v2/builder/scenarios/${encodeURIComponent(s)}`,{method:"DELETE"}),getPlatformSync:()=>Qe("/v2/platform/sync"),getPlatformSessions:s=>{const e=s?`?warehouse_id=${encodeURIComponent(s)}`:"";return Qe(`/v2/platform/sessions${e}`)},startPlatformSession:s=>Qe("/v2/platform/sessions/start",{method:"POST",body:JSON.stringify(s??{})}),stopPlatformSession:(s,e)=>Qe(`/v2/platform/sessions/${encodeURIComponent(s)}/stop`,{method:"POST",body:JSON.stringify({warehouse_id:e??""})}),getPlatformSessionFrames:(s,e=200,t=0,r)=>{const o=new URLSearchParams({limit:String(e),offset:String(t)});return r&&o.set("warehouse_id",r),Qe(`/v2/platform/sessions/${encodeURIComponent(s)}/frames?${o.toString()}`)},getPlatformSessionExport:(s,e)=>{const t=e?`?warehouse_id=${encodeURIComponent(e)}`:"";return Qe(`/v2/platform/sessions/${encodeURIComponent(s)}/export${t}`)},comparePlatformSessions:(s,e,t)=>Qe("/v2/platform/sessions/compare",{method:"POST",body:JSON.stringify({session_a:s,session_b:e,warehouse_id:t})}),getPlatformWarehouses:()=>Qe("/v2/platform/warehouses"),registerPlatformWarehouse:s=>Qe("/v2/platform/warehouses",{method:"POST",body:JSON.stringify(s)}),comparePlatformWarehouses:()=>Qe("/v2/platform/warehouses/compare"),getPlatformWarehouseState:s=>Qe(`/v2/platform/warehouses/${encodeURIComponent(s)}/state`),validatePlatformLayout:s=>Qe("/v2/platform/layout/validate",{method:"POST",body:JSON.stringify({layout:s})}),platformLayoutExportUrl:(s="json")=>`${Zd}/v2/platform/layout/export?format=${s}`,getPlatformDeployment:()=>Qe("/v2/platform/deployment"),analyticsCsvUrl:`${Zd}/v2/analytics/export`},Wm=s=>{let e;const t=new Set,r=(g,x)=>{const _=typeof g=="function"?g(e):g;if(!Object.is(_,e)){const y=e;e=x??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(M=>M(e,y))}},o=()=>e,u={setState:r,getState:o,getInitialState:()=>h,subscribe:g=>(t.add(g),()=>t.delete(g))},h=e=s(r,o,u);return u},O_=(s=>s?Wm(s):Wm),k_=s=>s;function F_(s,e=k_){const t=fa.useSyncExternalStore(s.subscribe,fa.useCallback(()=>e(s.getState()),[s,e]),()=>e(s.getInitialState()));return fa.useDebugValue(t),t}const Xm=s=>{const e=O_(s),t=r=>F_(e,r);return Object.assign(t,e),t},z_=(s=>s?Xm(s):Xm),Re=z_(s=>({state:null,connected:!1,error:null,activeTab:"overview",drawerOpen:!0,selectedRobotId:null,cameraMode:"perspective",showRoutes:!0,showLabels:!0,showCollisions:!0,showHeatmap:!0,resetCameraSignal:0,compareResult:null,inventoryItems:[],inventoryAlerts:[],inventoryMovements:[],replayMode:!1,replayFrame:null,assistantMessages:[{id:"welcome",role:"assistant",mode:"local_rule_parser",intent:"ready",text:"Warehouse assistant ready (local rule-based command parser; no language model). Try asking: 'Which robot is currently idle?', 'Show all robots with low battery', 'Create a delivery task for Package 102', or 'Optimize the warehouse routes'.",ts:Date.now()}],toast:null,setState:e=>s({state:e,connected:!0,error:null}),setConnected:(e,t=null)=>s({connected:e,error:t}),setActiveTab:e=>s({activeTab:e,drawerOpen:!0}),setDrawerOpen:e=>s({drawerOpen:e}),selectRobot:(e,t=!1)=>s(r=>({selectedRobotId:e,cameraMode:t&&e?"follow":r.cameraMode})),setCameraMode:e=>s({cameraMode:e}),toggleRoutes:()=>s(e=>({showRoutes:!e.showRoutes})),toggleLabels:()=>s(e=>({showLabels:!e.showLabels})),toggleCollisions:()=>s(e=>({showCollisions:!e.showCollisions})),toggleHeatmap:()=>s(e=>({showHeatmap:!e.showHeatmap})),triggerResetCamera:()=>s(e=>({resetCameraSignal:e.resetCameraSignal+1,cameraMode:"perspective"})),setCompareResult:e=>s({compareResult:e}),setInventory:(e,t,r)=>s({inventoryItems:e,inventoryAlerts:t,inventoryMovements:r}),pushAssistantMessage:e=>s(t=>({assistantMessages:[...t.assistantMessages.slice(-40),e]})),setReplay:(e,t)=>s({replayMode:e,replayFrame:t}),showToast:e=>{s({toast:e}),window.setTimeout(()=>{s(t=>t.toast===e?{toast:null}:t)},3200)}})),Li=s=>s==null?"—":`${s}%`,Ym=s=>s?"SIMULATION":"LIVE";function B_(){const s=Re(u=>u.state),[e,t]=Ne.useState("all");if(!s)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading analytics…"});const r=s.analytics,o=Math.max(10,...r.congestion_by_aisle.map(u=>u.score)),l=Math.max(1,...r.throughput_timeline.map(u=>u.completed)),d=(r.historical_trends??[]).filter(u=>e==="60s"?u.sim_time>=r.sim_time-60:e==="300s"?u.sim_time>=r.sim_time-300:!0);return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsx("div",{className:"flex gap-1",children:["all","60s","300s"].map(u=>f.jsx("button",{type:"button",onClick:()=>t(u),className:`rounded px-2 py-0.5 font-mono text-[10px] ${e===u?"bg-cyan-500/25 text-cyan-200":"bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:u==="all"?"All":u},u))}),f.jsxs("a",{href:Ze.analyticsCsvUrl,download:"warehouse_analytics.csv",className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx(Wh,{className:"h-3 w-3"})," Export CSV"]})]}),f.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{k:"Throughput / hr",v:`${r.throughput_per_hour}`,c:"text-cyan-300"},{k:"Avg Delivery",v:`${r.avg_delivery_time_s}s`,c:"text-emerald-300"},{k:"Utilization",v:`${r.fleet_utilization_pct}%`,c:"text-blue-300"},{k:"Robot Uptime",v:Li(r.avg_uptime_pct),c:"text-emerald-300"},{k:"Delivery Success",v:Li(r.delivery_success_rate_pct),c:"text-cyan-200"},{k:"Fulfillment Eff.",v:Li(r.order_fulfillment_efficiency_pct),c:"text-purple-300"},{k:"Traction Energy",v:`${r.traction_energy_wh} Wh`,c:"text-amber-300"},{k:"Standby Energy",v:`${r.idle_energy_wh} Wh`,c:"text-amber-200"},{k:"Route Efficiency",v:Li(r.route_efficiency_pct),c:"text-emerald-300"}].map(u=>f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] uppercase tracking-wider text-slate-400",children:u.k}),f.jsx("div",{className:`mt-0.5 font-mono text-sm font-bold ${u.c}`,children:u.v})]},u.k))}),d.length>=2&&f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:["Historical Efficiency Trend (",d.length," samples)"]}),f.jsx("div",{className:"flex h-16 items-end gap-0.5",children:d.map((u,h)=>f.jsx("div",{className:"flex-1 rounded-t bg-cyan-400/70",style:{height:`${u.efficiency_pct==null?4:Math.max(4,u.efficiency_pct/100*56)}px`},title:`t=${u.sim_time}s · eff=${Li(u.efficiency_pct)} · util=${u.utilization_pct}%`},h))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Completions per Sim Minute"}),f.jsx("div",{className:"flex h-20 items-end gap-1",children:r.throughput_timeline.map(u=>f.jsxs("div",{className:"flex flex-1 flex-col items-center gap-0.5",children:[f.jsx("div",{className:"w-full rounded-t bg-gradient-to-t from-blue-600 to-cyan-400",style:{height:`${Math.max(3,u.completed/l*60)}px`}}),f.jsx("span",{className:"font-mono text-[8px] text-slate-500",children:u.label})]},u.label))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Aisle Congestion Analysis"}),f.jsx("div",{className:"space-y-1",children:r.congestion_by_aisle.slice(0,5).map(u=>f.jsxs("div",{children:[f.jsxs("div",{className:"flex justify-between text-[10px]",children:[f.jsx("span",{className:"text-slate-300",children:u.aisle}),f.jsx("span",{className:"font-mono text-slate-400",children:u.score.toFixed(1)})]}),f.jsx("div",{className:"mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:u.score>65?"h-full bg-rose-500":u.score>35?"h-full bg-amber-400":"h-full bg-cyan-400",style:{width:`${u.score/o*100}%`}})})]},u.aisle))})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Robot Performance Comparison"}),f.jsx("div",{className:"scrollbar-thin max-h-44 overflow-auto",children:f.jsxs("table",{className:"w-full text-left font-mono text-[9px]",children:[f.jsx("thead",{className:"text-slate-500",children:f.jsxs("tr",{children:[f.jsx("th",{className:"py-1",children:"AMR"}),f.jsx("th",{children:"Done"}),f.jsx("th",{children:"Dist"}),f.jsx("th",{children:"Wh"}),f.jsx("th",{children:"Hlth"}),f.jsx("th",{children:"Up%"})]})}),f.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:(r.robot_comparison??[]).map(u=>f.jsxs("tr",{children:[f.jsx("td",{className:"py-1 font-semibold text-cyan-300",children:u.robot_id}),f.jsx("td",{children:u.completed_tasks}),f.jsxs("td",{children:[u.distance_m,"m"]}),f.jsx("td",{children:u.energy_wh}),f.jsx("td",{children:u.health_score}),f.jsxs("td",{className:"text-emerald-300",children:[u.uptime_pct,"%"]})]},u.robot_id))})]})})]})]})}const j_=["Which robot is currently idle?","Show all robots with low battery","Assign the nearest robot to Shelf A","Create a delivery task for Package 102","Optimize the warehouse routes","Which aisle has the highest congestion?","Show completed tasks","Show low stock alerts"];function H_(){const s=Re(u=>u.assistantMessages),e=Re(u=>u.pushAssistantMessage),[t,r]=Ne.useState(""),[o,l]=Ne.useState(!1),d=async u=>{const h=u.trim();if(!(!h||o)){e({id:`u-${Date.now()}`,role:"user",text:h,ts:Date.now()}),r(""),l(!0);try{const g=await Ze.sendAssistant(h);e({id:`a-${Date.now()}`,role:"assistant",text:g.message,intent:g.intent,mode:g.mode,actions:g.actions,ts:Date.now()})}catch(g){e({id:`e-${Date.now()}`,role:"assistant",text:`Command error: ${g instanceof Error?g.message:String(g)}`,intent:"error",ts:Date.now()})}finally{l(!1)}}};return f.jsxs("div",{className:"flex h-[540px] flex-col gap-2 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between rounded border border-cyan-500/25 bg-cyan-950/20 px-2.5 py-1.5 text-[10px]",children:[f.jsxs("span",{className:"flex items-center gap-1.5 font-semibold text-cyan-300",children:[f.jsx(qh,{className:"h-3 w-3"})," Local Rule-Based Command Parser"]}),f.jsx("span",{className:"font-mono text-slate-400",children:"real actions"})]}),f.jsx("div",{className:"flex flex-wrap gap-1",children:j_.map(u=>f.jsx("button",{type:"button",onClick:()=>d(u),className:"rounded border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200",children:u},u))}),f.jsx("div",{className:"scrollbar-thin flex-1 space-y-2 overflow-y-auto rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:s.map(u=>{var h;return f.jsxs("div",{className:`rounded-lg p-2 text-[11px] leading-relaxed ${u.role==="user"?"ml-6 border border-blue-500/35 bg-blue-500/15 text-blue-100":"mr-4 border border-slate-700/80 bg-slate-900/80 text-slate-200"}`,children:[f.jsx("div",{children:u.text}),u.role==="assistant"&&u.intent&&f.jsxs("div",{className:"mt-1 flex flex-wrap gap-1 font-mono text-[9px] text-slate-500",children:[f.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 text-cyan-400",children:["intent:",u.intent]}),(h=u.actions)==null?void 0:h.map(g=>f.jsx("span",{className:"rounded bg-emerald-500/15 px-1 py-0.5 text-emerald-300",children:g},g))]})]},u.id)})}),f.jsxs("form",{onSubmit:u=>{u.preventDefault(),d(t)},className:"flex gap-1.5",children:[f.jsx("input",{value:t,onChange:u=>r(u.target.value),placeholder:"Ask or command the warehouse…",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"}),f.jsx("button",{type:"submit",disabled:o,className:"flex items-center gap-1 rounded bg-cyan-500/25 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35 disabled:opacity-50",children:f.jsx(N_,{className:"h-3.5 w-3.5"})})]})]})}function V_(){const s=Re(K=>K.showToast),e=Re(K=>{var oe;return(oe=K.state)==null?void 0:oe.facility}),[t,r]=Ne.useState([]),[o,l]=Ne.useState("Custom Peak Ops"),[d,u]=Ne.useState(8),[h,g]=Ne.useState(85),[x,_]=Ne.useState("congestion_astar"),[y,M]=Ne.useState(32),[w,b]=Ne.useState(22),[S,m]=Ne.useState(!0),[L,C]=Ne.useState(!1),[T,B]=Ne.useState(6),[O,I]=Ne.useState(42),[D,N]=Ne.useState("medium"),[E,z]=Ne.useState(null),Q=Ne.useCallback(async()=>{try{const K=await Ze.getCustomScenarios();r(K.scenarios)}catch{}},[]);Ne.useEffect(()=>{Q()},[Q]);const $=()=>{const K=(e==null?void 0:e.nodes.map(F=>F.id))??[],oe=(e==null?void 0:e.edges.map(F=>F.id))??[],ue=K.filter(F=>F.startsWith("pick_")),H=K.filter(F=>F.startsWith("drop_")),de=ue.length>0?ue:K,le=oe.includes("e_bmid_bme")?"e_bmid_bme":oe[0];return{name:o.trim()||"Custom Scenario",width_m:y,depth_m:w,algorithm:x,sim_speed:2,random_seed:O,traffic_density:D,robots:Array.from({length:d},(F,te)=>({robot_id:`amr_${String(te+1).padStart(2,"0")}`,at_node:"",battery:Math.max(.1,Math.min(1,h/100))})),shelves:S?[{label:"Custom Rack X",x:-10.5,y:0}]:[],obstacles:L&&(le||!e)?[{label:"Builder Hazard",edge_ids:[le??"e_bmid_bme"],node_ids:[]}]:[],tasks:Array.from({length:T},(F,te)=>{const Ce=de.length>0?de[te%de.length]:`pick_${te%4+1}`,Z=H.length>0?H[(te+1)%H.length]:de.length>0?de[(te+1)%de.length]:`drop_${(te+1)%4+1}`;return{pickup_node:Ce,dropoff_node:Z,priority:te%3,sku:`SKU-10${te%8+1}`}})}},ae=K=>{const oe=new Blob([JSON.stringify(K,null,2)],{type:"application/json"}),ue=URL.createObjectURL(oe),H=document.createElement("a");H.href=ue,H.download=`${K.name.toLowerCase().replace(/\s+/g,"_")}.json`,H.click(),URL.revokeObjectURL(ue)};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Custom Scenario Builder"}),f.jsx("input",{value:o,onChange:K=>l(K.target.value),placeholder:"Scenario name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[f.jsxs("label",{children:[f.jsxs("span",{className:"text-slate-400",children:["Robots (",d,")"]}),f.jsx("input",{type:"range",min:1,max:24,value:d,onChange:K=>u(Number(K.target.value)),className:"w-full accent-cyan-400"})]}),f.jsxs("label",{children:[f.jsxs("span",{className:"text-slate-400",children:["Battery (",h,"%)"]}),f.jsx("input",{type:"range",min:15,max:100,value:h,onChange:K=>g(Number(K.target.value)),className:"w-full accent-emerald-400"})]}),f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Width (m)"}),f.jsx("input",{type:"number",min:16,max:80,value:y,onChange:K=>M(Number(K.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Depth (m)"}),f.jsx("input",{type:"number",min:12,max:60,value:w,onChange:K=>b(Number(K.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("select",{value:x,onChange:K=>_(K.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"astar",children:"astar"}),f.jsx("option",{value:"dijkstra",children:"dijkstra"}),f.jsx("option",{value:"congestion_astar",children:"congestion_astar"})]}),f.jsx("input",{type:"number",min:0,max:25,value:T,onChange:K=>B(Number(K.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",placeholder:"Tasks"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Seed"}),f.jsx("input",{type:"number",value:O,onChange:K=>I(Number(K.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),f.jsxs("label",{children:[f.jsx("span",{className:"text-slate-400",children:"Traffic Density"}),f.jsxs("select",{value:D,onChange:K=>N(K.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"low",children:"low"}),f.jsx("option",{value:"medium",children:"medium"}),f.jsx("option",{value:"high",children:"high"})]})]})]}),f.jsxs("div",{className:"flex gap-3 text-[10px] text-slate-300",children:[f.jsxs("label",{className:"flex items-center gap-1",children:[f.jsx("input",{type:"checkbox",checked:S,onChange:K=>m(K.target.checked),className:"accent-cyan-400"})," Custom Shelf"]}),f.jsxs("label",{className:"flex items-center gap-1",children:[f.jsx("input",{type:"checkbox",checked:L,onChange:K=>C(K.target.checked),className:"accent-orange-400"})," Dynamic Obstacle"]})]}),f.jsxs("div",{className:"flex gap-1.5 pt-1",children:[f.jsxs("button",{type:"button",onClick:()=>Ze.runCustomScenario($()).then(()=>s(`Running '${o}'`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100",children:[f.jsx(Ec,{className:"h-3.5 w-3.5"})," Run"]}),f.jsxs("button",{type:"button",onClick:()=>Ze.saveCustomScenario($()).then(()=>{s("Scenario saved"),Q()}),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-emerald-200",children:[f.jsx(C_,{className:"h-3.5 w-3.5"})," Save"]}),f.jsx("button",{type:"button",onClick:()=>ae($()),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-300 hover:border-cyan-400",title:"Export scenario JSON",children:f.jsx(Wh,{className:"h-3.5 w-3.5"})})]}),f.jsxs("div",{className:"flex gap-1.5 border-t border-slate-800/80 pt-2",children:[f.jsxs("button",{type:"button",onClick:()=>{e&&Ze.validatePlatformLayout(e).then(K=>{z(K),s(K.valid?"Layout valid":`Layout invalid (${K.errors.length} errors)`)})},className:"flex flex-1 items-center justify-center gap-1 rounded border border-cyan-500/35 bg-cyan-500/10 py-1 text-[10px] font-semibold text-cyan-200 hover:bg-cyan-500/20",children:[f.jsx(va,{className:"h-3 w-3"})," Validate Layout"]}),f.jsx("a",{href:Ze.platformLayoutExportUrl("json"),download:"warehouse_layout.json",className:"rounded border border-slate-700 px-2 py-1 text-[10px] text-slate-300 hover:border-cyan-400",children:"Layout JSON"})]}),E&&f.jsx("div",{className:`rounded border px-2 py-1 font-mono text-[10px] ${E.valid?"border-emerald-500/35 bg-emerald-500/10 text-emerald-300":"border-rose-500/40 bg-rose-500/10 text-rose-300"}`,children:E.valid?`VALID: ${E.summary.nodes??0} nodes · ${E.summary.edges??0} edges · ${E.summary.zones??0} zones`:`INVALID: ${E.errors.slice(0,2).join("; ")}`})]}),f.jsx("div",{className:"space-y-1.5",children:t.map(K=>f.jsxs("div",{className:"flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d16] p-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:K.name}),f.jsxs("div",{className:"font-mono text-[9px] text-slate-400",children:[K.robots.length," AMRs · ",K.tasks.length," tasks · ",K.width_m,"×",K.depth_m,"m"]})]}),f.jsxs("div",{className:"flex gap-1",children:[f.jsx("button",{type:"button",onClick:()=>Ze.runCustomScenario(K).then(()=>s(`Loaded '${K.name}'`)),className:"rounded bg-cyan-500/20 px-2 py-1 text-[10px] text-cyan-200",children:"Load"}),f.jsx("button",{type:"button",onClick:()=>K.id&&Ze.deleteCustomScenario(K.id).then(Q),className:"p-1 text-slate-500 hover:text-rose-400",children:f.jsx(yo,{className:"h-3.5 w-3.5"})})]})]},K.id))})]})}function G_(){const s=Re(o=>o.state),e=Re(o=>o.showToast),t=s==null?void 0:s.coordination;if(!t)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading coordination telemetry…"});const r=async()=>{const o=await Ze.reassignStalled();e(`Reassigned ${o.count} stalled task(s)`)};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Shared Map"}),f.jsxs("div",{className:"mt-0.5 font-mono text-base font-bold text-cyan-300",children:["v",t.shared_map_version]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Intersections"}),f.jsx("div",{className:"mt-0.5 font-mono text-base font-bold text-blue-300",children:t.intersection_count})]})]}),f.jsxs("button",{type:"button",onClick:r,className:"flex w-full items-center justify-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/15 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/25",children:[f.jsx(Yh,{className:"h-3.5 w-3.5"})," Dynamic Task Reassignment"]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:[f.jsx(yg,{className:"h-3.5 w-3.5"})," Predicted Conflicts (3-Step Horizon)"]}),f.jsxs("div",{className:"space-y-1.5",children:[t.predicted_conflicts.slice(0,6).map(o=>f.jsxs("div",{className:"rounded border border-amber-500/30 bg-amber-950/15 px-2 py-1.5 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"font-semibold text-amber-200",children:o.node_id}),f.jsx("span",{className:o.risk==="high"?"text-rose-400":"text-amber-300",children:o.risk.toUpperCase()})]}),f.jsxs("div",{className:"text-slate-400",children:["Winner: ",f.jsx("span",{className:"text-emerald-300",children:o.winner})," · ",o.contenders.map(l=>`${l.robot_id}(P${l.priority})`).join(", ")]})]},o.node_id)),t.predicted_conflicts.length===0&&f.jsx("div",{className:"text-[11px] text-emerald-400/80",children:"No near-horizon path conflicts predicted."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(mg,{className:"h-3.5 w-3.5 text-cyan-400"})," Active Intersection Priority Tokens"]}),f.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[t.active_intersection_tokens.map(o=>f.jsxs("span",{className:"rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300",children:[o.node_id,": ",f.jsx("strong",{className:"text-cyan-300",children:o.holder})]},o.node_id)),t.active_intersection_tokens.length===0&&f.jsx("span",{className:"text-[11px] text-slate-500",children:"All intersections clear."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(A_,{className:"h-3.5 w-3.5 text-emerald-400"})," Robot-to-robot message log (simulated)"]}),f.jsxs("div",{className:"scrollbar-thin max-h-48 space-y-1 overflow-y-auto pr-1 font-mono text-[10px]",children:[t.comms_log.map((o,l)=>f.jsxs("div",{className:"rounded border border-slate-800/80 bg-slate-900/50 px-2 py-1",children:[f.jsxs("div",{className:"flex justify-between text-[9px]",children:[f.jsx("span",{className:"text-cyan-400",children:o.type}),f.jsxs("span",{className:"text-slate-500",children:["t=",o.t,"s"]})]}),f.jsxs("div",{className:"text-slate-300",children:[o.from," → ",o.to,": ",o.summary]})]},l)),t.comms_log.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"No coordination messages yet."})]})]})]})}const er={IDLE:"#64748b",ASSIGNED:"#38bdf8",NAVIGATING:"#00d8ff",PICKING:"#a855f7",TRANSPORTING:"#3b82f6",DELIVERING:"#10b981",COMPLETED:"#22c55e",CHARGING:"#f59e0b",WAITING:"#eab308",EMERGENCY_STOP:"#ef4444",OBSTACLE_AVOIDANCE:"#f97316",ERROR:"#dc2626"};function W_(){const s=Re(l=>l.state),e=Re(l=>l.selectedRobotId),t=Re(l=>l.selectRobot),r=Re(l=>l.showToast);if(!s)return null;const o=s.robots.find(l=>l.robot_id===e)??null;return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"text-xs text-slate-400",children:["Fleet Size: ",f.jsx("strong",{className:"font-mono text-cyan-300",children:s.robots.length})," / 30"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>Ze.addRobot().then(l=>r(`Added ${l.robot_id}`)),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx(wc,{className:"h-3 w-3"})," Add AMR"]}),f.jsxs("button",{type:"button",onClick:()=>Ze.removeRobot().then(()=>r("Removed AMR")).catch(l=>r(l.message)),className:"flex items-center gap-1 rounded border border-slate-700 bg-slate-800/60 px-2 py-1 text-[11px] text-slate-300 hover:border-rose-500/40 hover:text-rose-300",children:[f.jsx(yo,{className:"h-3 w-3"})," Remove"]})]})]}),o&&f.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("div",{className:"font-mono text-sm font-bold text-cyan-200",children:o.robot_id}),f.jsx("span",{className:"rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",style:{backgroundColor:`${er[o.status]}22`,color:er[o.status],border:`1px solid ${er[o.status]}66`},children:o.status})]}),f.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[f.jsxs("span",{className:"text-slate-400",children:["Node: ",f.jsx("span",{className:"text-slate-100",children:o.at_node})]}),f.jsxs("span",{className:"text-slate-400",children:["Dest: ",f.jsx("span",{className:"text-slate-100",children:o.destination||"—"})]}),f.jsxs("span",{className:"text-slate-400",children:["Speed: ",f.jsxs("span",{className:"text-cyan-300",children:[o.speed_mps," m/s"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Load: ",f.jsxs("span",{className:"text-slate-100",children:[o.load_kg,"/",o.load_capacity_kg," kg"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Dist: ",f.jsxs("span",{className:"text-slate-100",children:[o.distance_traveled_m," m"]})]}),f.jsxs("span",{className:"text-slate-400",children:["Energy: ",f.jsxs("span",{className:"text-amber-300",children:[o.energy_consumed_wh," Wh"]})]}),f.jsxs("span",{className:"text-slate-400",children:["SKU: ",f.jsx("span",{className:"text-slate-100",children:o.carried_sku||"—"})]}),f.jsxs("span",{className:"text-slate-400",children:["ETA: ",f.jsx("span",{className:"text-emerald-300",children:o.eta_seconds!==null?`${o.eta_seconds}s`:"—"})]})]}),f.jsxs("div",{className:"mt-2.5 flex gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>t(o.robot_id,!0),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/20 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/30",children:[f.jsx(v_,{className:"h-3 w-3"})," Follow Cam"]}),f.jsxs("button",{type:"button",onClick:()=>Ze.setRobotEstop(o.robot_id,!o.estop).then(()=>r(`${o.robot_id} ${o.estop?"resumed":"e-stopped"}`)),className:`flex flex-1 items-center justify-center gap-1 rounded py-1 text-[11px] ${o.estop?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:[f.jsx(Xh,{className:"h-3 w-3"})," ",o.estop?"Clear E-Stop":"E-Stop"]})]}),o.task_history.length>0&&f.jsxs("div",{className:"mt-2.5 border-t border-slate-800 pt-2",children:[f.jsx("div",{className:"mb-1 text-[10px] uppercase tracking-wider text-slate-400",children:"Task History"}),f.jsx("div",{className:"space-y-1",children:o.task_history.slice(0,4).map(l=>f.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-300",children:[f.jsxs("span",{children:[l.order_id," (",l.pickup_node,"→",l.dropoff_node,")"]}),f.jsxs("span",{className:"text-emerald-400",children:[l.duration_s,"s"]})]},l.order_id))})]})]}),f.jsx("div",{className:"scrollbar-thin max-h-[420px] space-y-1.5 overflow-y-auto pr-1",children:s.robots.map(l=>{const d=e===l.robot_id,u=er[l.status]??"#64748b",h=l.battery_pct<25?"bg-rose-500":l.battery_pct<45?"bg-amber-400":"bg-emerald-400";return f.jsxs("div",{onClick:()=>t(l.robot_id),className:`cursor-pointer rounded-lg border p-2 transition ${d?"border-cyan-400/70 bg-cyan-500/10":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:u,boxShadow:`0 0 6px ${u}`}}),f.jsx("span",{className:"font-mono text-xs font-semibold text-slate-100",children:l.robot_id}),f.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["@",l.at_node]})]}),f.jsx("span",{className:"font-mono text-[9px] uppercase tracking-wider",style:{color:u},children:l.status.replace("_"," ")})]}),f.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[f.jsx(c_,{className:"h-3 w-3 text-slate-500"}),f.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:`h-full transition-all ${h}`,style:{width:`${l.battery_pct}%`}})}),f.jsxs("span",{className:"w-10 text-right font-mono text-[10px] text-slate-300",children:[l.battery_pct,"%"]})]}),l.current_order_id&&f.jsxs("div",{className:"mt-1 flex justify-between font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:[l.current_order_id," ",l.carried_sku?`· ${l.carried_sku}`:""]}),f.jsxs("span",{className:"text-cyan-300",children:["→ ",l.destination]})]})]},l.robot_id)})})]})}function X_(){const s=Re(E=>E.state),e=Re(E=>E.inventoryItems),t=Re(E=>E.inventoryAlerts),r=Re(E=>E.inventoryMovements),o=Re(E=>E.setInventory),l=Re(E=>E.showToast),[d,u]=Ne.useState(""),[h,g]=Ne.useState(!1),[x,_]=Ne.useState("catalog"),[y,M]=Ne.useState(!1),[w,b]=Ne.useState(""),[S,m]=Ne.useState(""),[L,C]=Ne.useState("pick_1"),[T,B]=Ne.useState(25),O=Ne.useCallback(async()=>{try{const E=await Ze.getInventory({search:d,low_stock:h});o(E.items,E.alerts,E.movements)}catch{}},[d,h,o]);Ne.useEffect(()=>{O();const E=window.setInterval(O,3e3);return()=>window.clearInterval(E)},[O]);const I=async E=>{await Ze.replenishItem(E,20),l(`Replenished ${E} (+20 units)`),O()},D=async E=>{if(E.preventDefault(),!(!w.trim()||!S.trim()))try{await Ze.addInventoryItem({sku:w.trim(),name:S.trim(),category:"General",location_node:L,shelf_code:`Rack ${L.toUpperCase()}`,quantity:T,min_threshold:8,max_capacity:100,unit_weight_kg:3}),l(`Registered ${w.trim().toUpperCase()}`),b(""),m(""),M(!1),O()}catch(z){l(`Error: ${z instanceof Error?z.message:String(z)}`)}},N=(s==null?void 0:s.facility.nodes.map(E=>E.id))??["pick_1"];return f.jsxs("div",{className:"space-y-3",children:[t.length>0&&f.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-200",children:[f.jsx(Sg,{className:"h-4 w-4 shrink-0 text-rose-400"}),f.jsxs("span",{children:[f.jsx("strong",{children:t.length})," low-stock alert(s): ",t.map(E=>E.sku).slice(0,4).join(", ")]})]}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsxs("div",{className:"relative flex-1",children:[f.jsx(R_,{className:"absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),f.jsx("input",{value:d,onChange:E=>u(E.target.value),placeholder:"Search SKU, name, barcode, shelf…",className:"w-full rounded border border-slate-700 bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-100 placeholder:text-slate-500"})]}),f.jsx("button",{type:"button",onClick:()=>M(E=>!E),className:"rounded border border-cyan-500/40 bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25",title:"Register new SKU",children:f.jsx(wc,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:O,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-500/40",title:"Refresh inventory",children:f.jsx(Yh,{className:"h-3.5 w-3.5"})})]}),y&&f.jsxs("form",{onSubmit:D,className:"space-y-1.5 rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-2.5 text-[11px]",children:[f.jsx("div",{className:"font-semibold text-cyan-200",children:"Register New SKU"}),f.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[f.jsx("input",{value:w,onChange:E=>b(E.target.value),placeholder:"SKU-113",required:!0,className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"}),f.jsx("input",{value:T,type:"number",min:1,max:100,onChange:E=>B(Number(E.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"})]}),f.jsx("input",{value:S,onChange:E=>m(E.target.value),placeholder:"Item description",required:!0,className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px]"}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsx("select",{value:L,onChange:E=>C(E.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:N.map(E=>f.jsx("option",{value:E,children:E},E))}),f.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Save"})]})]}),f.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[f.jsxs("div",{className:"flex gap-1",children:[f.jsxs("button",{type:"button",onClick:()=>_("catalog"),className:`rounded px-2 py-1 ${x==="catalog"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Catalog (",e.length,")"]}),f.jsxs("button",{type:"button",onClick:()=>_("ledger"),className:`rounded px-2 py-1 ${x==="ledger"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Movements (",r.length,")"]})]}),x==="catalog"&&f.jsxs("label",{className:"flex cursor-pointer items-center gap-1.5 text-[10px] text-slate-400",children:[f.jsx("input",{type:"checkbox",checked:h,onChange:E=>g(E.target.checked),className:"accent-rose-500"}),"Low stock only"]})]}),x==="catalog"?f.jsx("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:e.map(E=>f.jsxs("div",{className:`rounded-lg border p-2 text-xs ${E.low_stock?"border-rose-500/45 bg-rose-950/15":"border-slate-800/90 bg-[#080d16]"}`,children:[f.jsxs("div",{className:"flex items-start justify-between gap-2",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"font-mono font-semibold text-cyan-300",children:E.sku}),f.jsx("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-slate-400",children:E.shelf_code}),E.low_stock&&f.jsx("span",{className:"rounded bg-rose-500/25 px-1 py-0.5 text-[9px] font-semibold text-rose-300",children:"LOW"})]}),f.jsx("div",{className:"mt-0.5 text-[11px] text-slate-200",children:E.name}),f.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[E.barcode," · ",E.location_node," · ",E.unit_weight_kg,"kg"]})]}),f.jsxs("button",{type:"button",onClick:()=>I(E.sku),className:"flex shrink-0 items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/15 px-1.5 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",title:"Replenish +20 units",children:[f.jsx(b_,{className:"h-3 w-3"})," +20"]})]}),f.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[f.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:`h-full ${E.low_stock?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${E.utilization_pct}%`}})}),f.jsxs("span",{className:"font-mono text-[10px] text-slate-300",children:[E.quantity,"/",E.max_capacity]})]})]},E.sku))}):f.jsxs("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:[r.map(E=>f.jsxs("div",{className:"rounded border border-slate-800/80 bg-[#080d16] px-2.5 py-1.5 text-[10px]",children:[f.jsxs("div",{className:"flex items-center justify-between font-mono",children:[f.jsxs("span",{className:"font-semibold text-cyan-300",children:[E.movement_type," · ",E.sku]}),f.jsxs("span",{className:E.delta<0?"text-rose-400":E.delta>0?"text-emerald-400":"text-slate-400",children:[E.delta>0?`+${E.delta}`:E.delta," (bal ",E.quantity_after,")"]})]}),f.jsx("div",{className:"mt-0.5 text-slate-400",children:E.note}),f.jsxs("div",{className:"mt-0.5 flex justify-between font-mono text-[9px] text-slate-500",children:[f.jsxs("span",{children:[E.robot_id||"operator"," · ",E.barcode_scanned]}),f.jsxs("span",{children:["t=",E.timestamp.toFixed(1),"s"]})]})]},E.movement_id)),r.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No stock movements recorded yet. Dispatch tasks to trigger barcode pick/delivery verification."})]})]})}function Y_(){const s=Re(x=>x.showToast),[e,t]=Ne.useState(null),[r,o]=Ne.useState("motor_overtemp"),l=Ne.useCallback(async()=>{try{t(await Ze.getMaintenance())}catch{}},[]);Ne.useEffect(()=>{l();const x=window.setInterval(l,2500);return()=>window.clearInterval(x)},[l]);const d=async x=>{try{await Ze.simulateFault(x,r),s(`Injected ${r} on ${x}`),l()}catch(_){s(`Error: ${_ instanceof Error?_.message:String(_)}`),l()}},u=async x=>{try{await Ze.startMaintenance(x),s(`${x} in maintenance`),l()}catch(_){s(`Error: ${_ instanceof Error?_.message:String(_)}`),l()}},h=async x=>{try{await Ze.completeMaintenance(x),s(`${x} restored`),l()}catch(_){s(`Error: ${_ instanceof Error?_.message:String(_)}`),l()}};if(!e)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading health telemetry…"});const g=x=>x==="HEALTHY"?"bg-emerald-500/20 text-emerald-300":x==="MONITOR"?"bg-amber-500/20 text-amber-300":x==="IN_MAINTENANCE"?"bg-blue-500/20 text-blue-300":"bg-rose-500/20 text-rose-300";return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsx("div",{className:"rounded border border-amber-500/30 bg-amber-500/5 px-2.5 py-1.5 text-[10px] text-amber-200/90",children:e.disclaimer}),f.jsxs("div",{className:"grid grid-cols-3 gap-1.5 font-mono text-center",children:[f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"AVG HEALTH"}),f.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[e.summary.avg_health_score,"%"]})]}),f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"SERVICE DUE"}),f.jsx("div",{className:"text-sm font-bold text-rose-300",children:e.summary.service_due_count})]}),f.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[f.jsx("div",{className:"text-[9px] text-slate-400",children:"DOWNTIME"}),f.jsxs("div",{className:"text-sm font-bold text-amber-300",children:[e.summary.total_downtime_s,"s"]})]})]}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Simulate Fault:"}),f.jsxs("select",{value:r,onChange:x=>o(x.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[f.jsx("option",{value:"motor_overtemp",children:"motor_overtemp"}),f.jsx("option",{value:"battery_cell_drift",children:"battery_cell_drift"}),f.jsx("option",{value:"lidar_degradation",children:"lidar_degradation"}),f.jsx("option",{value:"wheel_slip",children:"wheel_slip"})]})]}),f.jsx("div",{className:"scrollbar-thin max-h-[300px] space-y-1.5 overflow-y-auto pr-1",children:e.profiles.map(x=>f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"font-mono font-bold text-slate-100",children:x.robot_id}),f.jsx("span",{className:`rounded px-1.5 py-0.5 font-mono text-[9px] ${g(x.maintenance_status)}`,children:x.maintenance_status})]}),f.jsxs("div",{className:"mt-1.5 grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:["Health: ",f.jsxs("strong",{className:"text-cyan-300",children:[x.health_score,"%"]})]}),f.jsxs("span",{children:["SoH: ",f.jsxs("strong",{className:"text-emerald-300",children:[x.battery_soh.toFixed(1),"%"]})]}),f.jsxs("span",{children:["Motor: ",f.jsxs("strong",{className:"text-slate-200",children:[x.motor_health.toFixed(1),"%"]})]}),f.jsxs("span",{children:["Temp: ",f.jsxs("strong",{className:x.motor_temp_c>55?"text-rose-400":"text-amber-300",children:[x.motor_temp_c.toFixed(1),"°C"]})]}),f.jsxs("span",{children:["Wear: ",f.jsxs("strong",{className:"text-slate-200",children:[x.wheel_wear_pct.toFixed(1),"%"]})]}),f.jsxs("span",{children:["RUL (est): ",f.jsxs("strong",{className:"text-blue-300",children:[x.predicted_rul_hours,"h"]})]})]}),x.active_faults.length>0&&f.jsxs("div",{className:"mt-1 flex items-center gap-1 text-[10px] text-rose-300",children:[f.jsx(Sg,{className:"h-3 w-3"})," ",x.active_faults.join(", ")]}),f.jsxs("div",{className:"mt-2 flex gap-1.5",children:[f.jsx("button",{type:"button",onClick:()=>d(x.robot_id),className:"flex-1 rounded border border-rose-500/35 bg-rose-500/15 py-1 text-[10px] text-rose-200 hover:bg-rose-500/25",children:"Fault"}),x.in_maintenance?f.jsxs("button",{type:"button",onClick:()=>h(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-emerald-500/25 py-1 text-[10px] text-emerald-200",children:[f.jsx(va,{className:"h-3 w-3"})," Complete"]}):f.jsxs("button",{type:"button",onClick:()=>u(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-blue-500/20 py-1 text-[10px] text-blue-200",children:[f.jsx(Mg,{className:"h-3 w-3"})," Service"]})]})]},x.robot_id))}),e.history.length>0&&f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsx("div",{className:"mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Maintenance History"}),f.jsx("div",{className:"scrollbar-thin max-h-28 space-y-1 overflow-y-auto text-[10px]",children:e.history.slice(0,8).map(x=>f.jsxs("div",{className:"font-mono text-slate-300",children:[f.jsx("span",{className:"text-cyan-400",children:x.robot_id})," · ",x.detail]},x.event_id))})]})]})}function $_(){const s=Re(l=>l.showToast),[e,t]=Ne.useState(null),r=Ne.useCallback(async()=>{try{t(await Ze.getOptimization())}catch{}},[]);if(Ne.useEffect(()=>{r()},[r]),!e)return f.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Calculating warehouse optimization…"});const o=async()=>{const l=await Ze.applyPriorityOpt();s(`Optimized ${l.optimized_pending} pending task(s) with ${l.algorithm}`),r()};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsx("div",{className:"text-[10px] uppercase tracking-wider text-cyan-300",children:"Warehouse Efficiency Score"}),f.jsx("div",{className:"font-mono text-2xl font-bold text-cyan-100",children:Li(e.efficiency_score)})]}),f.jsx("button",{type:"button",onClick:r,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400",title:"Recalculate",children:f.jsx(Yh,{className:"h-3.5 w-3.5"})})]}),f.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[f.jsxs("span",{children:["Route Eff: ",Li(e.breakdown.route_efficiency_pct)]}),f.jsxs("span",{children:["Traffic Flow: ",e.breakdown.traffic_flow_score,"%"]}),f.jsxs("span",{children:["Fleet Health: ",e.breakdown.fleet_health_score,"%"]}),f.jsxs("span",{children:["Fulfillment: ",Li(e.breakdown.fulfillment_rate_pct)]})]})]}),f.jsxs("button",{type:"button",onClick:o,className:"flex w-full items-center justify-center gap-1.5 rounded bg-cyan-500/25 py-2 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:[f.jsx(qh,{className:"h-3.5 w-3.5"})," Apply Priority & Congestion Optimization"]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300",children:[f.jsx(U_,{className:"h-3.5 w-3.5"})," Optimal Shelf Placement"]}),f.jsxs("div",{className:"space-y-1.5",children:[e.shelf_placement_recommendations.map(l=>f.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/50 p-2 text-[10px]",children:[f.jsxs("div",{className:"flex justify-between font-mono font-semibold text-cyan-300",children:[f.jsx("span",{children:l.sku}),f.jsxs("span",{className:"text-emerald-300",children:["Save ",l.distance_saving_per_trip_m,"m/trip"]})]}),f.jsxs("div",{className:"mt-0.5 text-slate-300",children:["Move ",f.jsx("strong",{children:l.current_node})," → ",f.jsx("strong",{children:l.recommended_node})," (",l.demand_score," picks)"]})]},l.sku)),e.shelf_placement_recommendations.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"Current SKU placement is already near-optimal for observed demand."})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-300",children:[f.jsx("span",{children:"Order Batching Candidates"}),f.jsxs("span",{className:"font-mono text-[10px] text-emerald-300",children:["~",e.estimated_batch_distance_saving_m,"m saved"]})]}),f.jsxs("div",{className:"space-y-1.5",children:[e.order_batches.map(l=>f.jsxs("div",{className:"rounded border border-blue-500/30 bg-blue-950/15 p-2 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between text-blue-200",children:[f.jsxs("span",{children:[l.batch_id," (",l.size," orders)"]}),f.jsxs("span",{children:["-",l.estimated_saving_m,"m"]})]}),f.jsx("div",{className:"text-slate-400",children:l.order_ids.join(", ")})]},l.batch_id)),e.order_batches.length===0&&f.jsx("div",{className:"text-[11px] text-slate-500",children:"No pending orders share pickup nodes right now."})]})]}),f.jsx("div",{className:"text-[9px] text-slate-500",children:e.data_source})]})}function q_(){const s=Re(b=>b.state),e=Re(b=>b.showToast),[t,r]=Ne.useState([]),[o,l]=Ne.useState("Acme Robotics"),[d,u]=Ne.useState("HIGH"),[h,g]=Ne.useState("drop_1"),[x,_]=Ne.useState([{sku:"SKU-102",quantity:2},{sku:"SKU-104",quantity:1}]),y=Ne.useCallback(async()=>{try{const b=await Ze.getOmsOrders();r(b.orders)}catch{}},[]);Ne.useEffect(()=>{y();const b=window.setInterval(y,2e3);return()=>window.clearInterval(b)},[y]);const M=async b=>{b.preventDefault();try{await Ze.createOmsOrder({customer_name:o,priority:d,dropoff_node:h,items:x.filter(S=>S.sku.trim())}),e(`Created multi-item order for ${o}`),y()}catch(S){e(`Error: ${S instanceof Error?S.message:String(S)}`)}},w=(s==null?void 0:s.facility.nodes.map(b=>b.id).filter(b=>b.startsWith("drop")))??["drop_1","drop_2"];return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("form",{onSubmit:M,className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[f.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"New Customer Order (Multi-Item)"}),f.jsx("input",{value:o,onChange:b=>l(b.target.value),placeholder:"Customer name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[f.jsxs("select",{value:d,onChange:b=>u(b.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"LOW",children:"LOW"}),f.jsx("option",{value:"NORMAL",children:"NORMAL"}),f.jsx("option",{value:"HIGH",children:"HIGH"}),f.jsx("option",{value:"URGENT",children:"URGENT"})]}),f.jsx("select",{value:h,onChange:b=>g(b.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:w.map(b=>f.jsx("option",{value:b,children:b},b))})]}),f.jsxs("div",{className:"space-y-1",children:[x.map((b,S)=>f.jsxs("div",{className:"flex gap-1",children:[f.jsx("input",{value:b.sku,onChange:m=>_(L=>L.map((C,T)=>T===S?{...C,sku:m.target.value}:C)),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]"}),f.jsx("input",{type:"number",min:1,max:20,value:b.quantity,onChange:m=>_(L=>L.map((C,T)=>T===S?{...C,quantity:Number(m.target.value)}:C)),className:"w-14 rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]},S)),f.jsxs("button",{type:"button",onClick:()=>_(b=>[...b,{sku:"SKU-101",quantity:1}]),className:"flex items-center gap-1 text-[10px] text-cyan-300 hover:underline",children:[f.jsx(wc,{className:"h-3 w-3"})," Add line item"]})]}),f.jsx("button",{type:"submit",className:"w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Create & Dispatch Order"})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-2 overflow-y-auto pr-1",children:[t.map(b=>f.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("div",{children:[f.jsx("span",{className:"font-mono font-bold text-cyan-200",children:b.customer_order_id}),f.jsx("span",{className:"ml-1.5 text-slate-300",children:b.customer_name})]}),f.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300",children:b.status})]}),f.jsx("div",{className:"mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:f.jsx("div",{className:"h-full bg-cyan-400 transition-all",style:{width:`${b.progress_pct}%`}})}),f.jsx("div",{className:"mt-1.5 space-y-0.5 font-mono text-[10px] text-slate-400",children:b.items.map((S,m)=>f.jsxs("div",{className:"flex justify-between",children:[f.jsxs("span",{children:[S.quantity,"× ",S.sku," (",S.pickup_node,"→",S.dropoff_node,")"]}),f.jsx("span",{className:S.status==="COMPLETED"?"text-emerald-400":"text-amber-300",children:S.status})]},m))}),f.jsxs("div",{className:"mt-2 flex gap-1.5",children:[b.status!=="FULFILLED"&&b.status!=="CANCELLED"&&f.jsxs("button",{type:"button",onClick:()=>Ze.cancelOmsOrder(b.customer_order_id).then(y),className:"flex flex-1 items-center justify-center gap-1 rounded bg-rose-500/15 py-1 text-[10px] text-rose-300",children:[f.jsx(g_,{className:"h-3 w-3"})," Cancel"]}),(b.status==="FAILED"||b.status==="PARTIAL"||b.status==="CANCELLED")&&f.jsxs("button",{type:"button",onClick:()=>Ze.retryOmsOrder(b.customer_order_id).then(()=>{e(`Retried ${b.customer_order_id}`),y()}),className:"flex flex-1 items-center justify-center gap-1 rounded bg-amber-500/20 py-1 text-[10px] text-amber-200",children:[f.jsx($h,{className:"h-3 w-3"})," Recover"]}),b.status==="FULFILLED"&&f.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-emerald-300",children:[f.jsx(xg,{className:"h-3 w-3"})," Fulfilled (",b.completed_items,"/",b.item_count,")"]})]})]},b.customer_order_id)),t.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No customer orders yet. Create a multi-item order above."})]})]})}function K_(){const s=Re(u=>u.state),e=Re(u=>u.showToast),[t,r]=Ne.useState(null);if(Ne.useEffect(()=>{let u=!0;const h=async()=>{try{const x=await Ze.comparePlatformWarehouses();u&&r(x)}catch{}};h();const g=window.setInterval(h,5e3);return()=>{u=!1,window.clearInterval(g)}},[]),!s)return f.jsx("div",{className:"p-4 text-xs text-slate-400",children:"Loading simulation telemetry…"});const o=s.overview,l=s.analytics,d=[{label:"Total Robots",value:o.total_robots,icon:Gh,color:"text-cyan-300"},{label:"Active",value:o.active_robots,icon:Kd,color:"text-blue-300"},{label:"Idle",value:o.idle_robots,icon:Gm,color:"text-slate-300"},{label:"Charging",value:o.charging_robots,icon:l_,color:"text-amber-300"},{label:"Pending Tasks",value:o.pending_tasks,icon:Gm,color:"text-yellow-300"},{label:"Completed",value:o.completed_tasks,icon:va,color:"text-emerald-300"},{label:"Packages Moved",value:o.total_packages_transported,icon:xg,color:"text-cyan-200"},{label:"Efficiency",value:Li(o.warehouse_efficiency_pct),icon:Kd,color:"text-emerald-300"}];return f.jsxs("div",{className:"space-y-4",children:[f.jsx("div",{className:"grid grid-cols-2 gap-2",children:d.map(u=>{const h=u.icon;return f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[f.jsxs("div",{className:"flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400",children:[f.jsx("span",{children:u.label}),f.jsx(h,{className:`h-3.5 w-3.5 ${u.color}`})]}),f.jsx("div",{className:`mt-1 font-mono text-lg font-bold ${u.color}`,children:u.value})]},u.label)})}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[f.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Auto-Dispatch & Planner"}),f.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300",children:s.algorithm})]}),f.jsxs("div",{className:"flex items-center justify-between gap-2 text-xs",children:[f.jsxs("label",{className:"flex cursor-pointer items-center gap-2 text-slate-300",children:[f.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:u=>{Ze.setAutoAssign(u.target.checked).then(()=>e(`Auto-assign ${u.target.checked?"enabled":"disabled"}`))},className:"accent-cyan-400"}),f.jsx("span",{children:"Automatic task assignment"})]}),f.jsx("button",{type:"button",onClick:()=>Ze.generateTasks(6).then(()=>e("Generated 6 SKU delivery tasks")),className:"rounded border border-cyan-500/35 bg-cyan-500/15 px-2 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-500/25",children:"+ Generate Tasks"})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Energy & Safety Snapshot"}),f.jsxs("div",{className:"space-y-1.5 font-mono text-[11px]",children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Traction Energy"}),f.jsxs("span",{className:"text-amber-300",children:[l.traction_energy_wh.toFixed(1)," Wh"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Standby Energy"}),f.jsxs("span",{className:"text-amber-200",children:[l.idle_energy_wh.toFixed(1)," Wh"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Total Distance"}),f.jsxs("span",{className:"text-cyan-300",children:[l.total_distance_m.toFixed(1)," m"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Near-Miss / Collision Alerts"}),f.jsx("span",{className:l.collision_events_count>0?"text-rose-400":"text-emerald-400",children:l.collision_events_count})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Deadlocks Detected"}),f.jsx("span",{className:l.deadlock_events_count>0?"text-amber-300":"text-emerald-400",children:l.deadlock_events_count})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Charging Queue"}),f.jsx("span",{className:"text-slate-200",children:l.charging_queue_size})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Low-Stock SKUs"}),f.jsx("span",{className:s.inventory_summary.low_stock_count>0?"text-rose-400":"text-emerald-400",children:s.inventory_summary.low_stock_count})]})]})]}),t&&f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[f.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[f.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[f.jsx(u_,{className:"h-3.5 w-3.5"})," Multi-Warehouse (",t.warehouse_count,")"]}),f.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] uppercase text-slate-300",children:t.evidence})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Total Robots"}),f.jsx("span",{className:"text-cyan-200",children:t.totals.total_robots})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Tasks Done"}),f.jsx("span",{className:"text-emerald-300",children:t.totals.total_tasks_completed})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Avg Util"}),f.jsxs("span",{className:"text-blue-200",children:[t.totals.avg_fleet_utilization_pct.toFixed(1),"%"]})]}),f.jsxs("div",{className:"flex justify-between",children:[f.jsx("span",{className:"text-slate-400",children:"Energy"}),f.jsxs("span",{className:"text-amber-300",children:[t.totals.total_energy_wh.toFixed(1)," Wh"]})]})]}),t.recommendations.length>0&&f.jsx("div",{className:"mt-2 border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-400",children:t.recommendations[0]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Event Log"}),f.jsx("div",{className:"scrollbar-thin max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px]",children:s.events.activity.map((u,h)=>f.jsxs("div",{className:"rounded border border-slate-800/70 bg-slate-900/50 px-2 py-1",children:[f.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px] text-slate-500",children:[f.jsx("span",{className:"uppercase text-cyan-400/90",children:u.kind}),f.jsxs("span",{children:["t=",u.t.toFixed(1),"s"]})]}),f.jsx("div",{className:"mt-0.5 text-slate-300",children:u.message})]},h))})]}),f.jsx("div",{className:"rounded border border-amber-500/25 bg-amber-500/5 px-2.5 py-2 text-[10px] leading-relaxed text-amber-200/80",children:s.disclaimer})]})}const Z_=[{id:"astar",label:"A* Search",desc:"Euclidean/max-speed heuristic shortest-time route."},{id:"dijkstra",label:"Dijkstra",desc:"Exhaustive minimum-time baseline graph search."},{id:"congestion_astar",label:"Congestion-Aware A*",desc:"Penalizes busy lanes, reservations & bottlenecks."}];function J_(){const s=Re(w=>w.state),e=Re(w=>w.compareResult),t=Re(w=>w.setCompareResult),r=Re(w=>w.showToast),o=(s==null?void 0:s.facility.nodes.map(w=>w.id))??[],l=(s==null?void 0:s.facility.edges.map(w=>w.id))??[],[d,u]=Ne.useState(o.includes("pick_1")?"pick_1":o[0]??"pick_1"),[h,g]=Ne.useState(o.includes("drop_4")?"drop_4":o[o.length-1]??"drop_1"),[x,_]=Ne.useState("");if(!s)return null;const y=async()=>{try{const w=await Ze.compareRoutes(d,h);t(w),r("Algorithm comparison completed")}catch(w){r(`Error: ${w instanceof Error?w.message:String(w)}`)}},M=async()=>{try{await Ze.addObstacle({label:x?`Blocked Lane ${x}`:"Dynamic Pallet Spill",edge_ids:x?[x]:void 0}),r("Dynamic obstacle injected")}catch(w){r(`Error: ${w instanceof Error?w.message:String(w)}`)}};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Active Planner"}),f.jsx("div",{className:"space-y-1.5",children:Z_.map(w=>f.jsxs("button",{type:"button",onClick:()=>Ze.setAlgorithm(w.id).then(()=>r(`Planner set to ${w.label}`)),className:`w-full rounded-md border p-2 text-left transition ${s.algorithm===w.id?"border-cyan-400/70 bg-cyan-500/15 text-cyan-100":"border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"}`,children:[f.jsx("div",{className:"font-semibold",children:w.label}),f.jsx("div",{className:"text-[10px] text-slate-400",children:w.desc})]},w.id))}),f.jsx("div",{className:"mt-2 text-[9px] text-amber-300/80",children:"Deterministic graph-search algorithms — not ML/AI-trained models."})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(M_,{className:"h-3.5 w-3.5 text-cyan-400"})," Compare Algorithms"]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("select",{value:d,onChange:w=>u(w.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(w=>f.jsx("option",{value:w,children:w},w))}),f.jsx("select",{value:h,onChange:w=>g(w.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(w=>f.jsx("option",{value:w,children:w},w))})]}),f.jsx("button",{type:"button",onClick:y,className:"mt-2 w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Run Benchmark"}),e&&f.jsxs("div",{className:"mt-2.5 space-y-1.5",children:[["dijkstra","astar","congestion_astar"].map(w=>{const b=e.results[w];return f.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/60 p-2 font-mono text-[10px]",children:[f.jsxs("div",{className:"flex justify-between font-semibold text-cyan-200",children:[f.jsx("span",{children:w}),f.jsx("span",{children:b.found?`${b.distance_m}m · ${b.estimated_time_s}s`:"BLOCKED"})]}),f.jsxs("div",{className:"mt-0.5 flex justify-between text-slate-400",children:[f.jsxs("span",{children:["Expanded: ",b.nodes_expanded]}),f.jsxs("span",{children:["Eff: ",b.efficiency_pct,"%"]}),f.jsxs("span",{children:[b.compute_time_ms,"ms"]})]})]},w)}),f.jsxs("div",{className:"text-[10px] text-emerald-300",children:["A* node reduction: ",e.summary.astar_node_reduction_pct,"% · Rerouted:"," ",e.summary.congestion_rerouted?"Yes":"No"]})]})]}),f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300",children:[f.jsx(Xh,{className:"h-3.5 w-3.5"})," Dynamic Obstacles"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsxs("select",{value:x,onChange:w=>_(w.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"",children:"Default central lane"}),l.map(w=>f.jsx("option",{value:w,children:w},w))]}),f.jsx("button",{type:"button",onClick:M,className:"rounded border border-orange-500/40 bg-orange-500/20 px-2.5 py-1 font-semibold text-orange-200 hover:bg-orange-500/30",children:"Inject"})]}),f.jsxs("div",{className:"mt-2 space-y-1",children:[s.obstacles.map(w=>f.jsxs("div",{className:"flex items-center justify-between rounded border border-orange-500/30 bg-orange-950/20 px-2 py-1 text-[10px]",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-orange-200",children:w.label}),f.jsx("div",{className:"font-mono text-[9px] text-slate-400",children:w.edge_ids.join(", ")})]}),f.jsx("button",{type:"button",onClick:()=>Ze.deleteObstacle(w.obstacle_id).then(()=>r("Obstacle removed")),className:"text-slate-400 hover:text-rose-400",children:f.jsx(yo,{className:"h-3.5 w-3.5"})})]},w.obstacle_id)),s.obstacles.length===0&&f.jsx("div",{className:"text-[10px] text-slate-500",children:"No active runtime obstacles."})]})]}),s.events.deadlocks.length>0&&f.jsxs("div",{className:"rounded-lg border border-amber-500/30 bg-amber-950/15 p-2.5 text-[10px]",children:[f.jsx("div",{className:"mb-1 font-semibold uppercase tracking-wider text-amber-300",children:"Recent Deadlock Recoveries"}),s.events.deadlocks.slice(0,4).map((w,b)=>f.jsxs("div",{className:"font-mono text-slate-300",children:["t=",w.t,"s · ",w.cycle.join(" → ")," (",w.action,")"]},b))]})]})}function Q_(){const s=Re(r=>r.state),e=Re(r=>r.showToast);if(!s)return null;const t=async(r,o)=>{try{await Ze.runScenario(r),e(`Scenario launched: ${o}`)}catch(l){e(`Error: ${l instanceof Error?l.message:String(l)}`)}};return f.jsxs("div",{className:"space-y-2.5 text-xs",children:[f.jsx("p",{className:"text-[11px] text-slate-400",children:"Select a predefined scenario to reconfigure the fleet, tasks, routing algorithm, battery levels, and obstacles."}),f.jsx("div",{className:"scrollbar-thin max-h-[500px] space-y-2 overflow-y-auto pr-1",children:s.scenarios.map(r=>{const o=s.active_scenario===r.id;return f.jsxs("div",{className:`rounded-lg border p-3 transition ${o?"border-cyan-400/70 bg-cyan-950/25":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[f.jsxs("div",{className:"flex items-start justify-between gap-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:r.name}),f.jsx("div",{className:"mt-0.5 text-[10px] leading-relaxed text-slate-400",children:r.description})]}),f.jsxs("button",{type:"button",onClick:()=>t(r.id,r.name),className:"flex shrink-0 items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30",children:[f.jsx(m_,{className:"h-3.5 w-3.5"})," Run"]})]}),f.jsxs("div",{className:"mt-2 flex flex-wrap gap-1.5 font-mono text-[9px]",children:[f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300",children:[r.robot_count," AMRs"]}),f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-blue-300",children:[r.task_count," tasks"]}),f.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300",children:r.algorithm}),f.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-amber-300",children:[r.sim_speed,"x"]})]})]},r.id)})})]})}const ey=[.5,1,2,4];function ty(){const s=Re(E=>E.replayMode),e=Re(E=>{var z,Q;return(Q=(z=E.state)==null?void 0:z.sim)==null?void 0:Q.enabled}),t=Re(E=>E.setReplay),r=Re(E=>E.showToast),[o,l]=Ne.useState(""),[d,u]=Ne.useState([]),[h,g]=Ne.useState([]),[x,_]=Ne.useState([]),[y,M]=Ne.useState(null),[w,b]=Ne.useState(1),[S,m]=Ne.useState(0),[L,C]=Ne.useState(!1),T=Ne.useCallback(async()=>{try{const[E,z,Q,$]=await Promise.all([Ze.getSnapshots(),Ze.getReplayFrames(180),Ze.getPlatformSessions(),Ze.getPlatformSync()]);u(E.snapshots),g(z.frames),_(Q.sessions),M($.active_session_id),!s&&z.frames.length>0&&m(z.frames.length-1)}catch{}},[s]);Ne.useEffect(()=>{T();const E=window.setInterval(T,2500);return()=>window.clearInterval(E)},[T]),Ne.useEffect(()=>{if(!L||!s||h.length===0)return;const E=Math.max(60,Math.round(300/w)),z=window.setInterval(()=>{m(Q=>{const $=Q+1;return $>=h.length?(C(!1),h.length-1):(t(!0,h[$]),$)})},E);return()=>window.clearInterval(z)},[L,s,h,w,t]);const B=async()=>{try{if(y)await Ze.stopPlatformSession(y),r("Stopped replay session recording");else{const E=await Ze.startPlatformSession({name:o.trim()||void 0});r(`Recording session ${E.session.session_id}`)}T()}catch(E){r(`Error: ${E instanceof Error?E.message:String(E)}`)}},O=async E=>{try{const z=await Ze.getPlatformSessionExport(E),Q=new Blob([JSON.stringify(z,null,2)],{type:"application/json"}),$=URL.createObjectURL(Q),ae=document.createElement("a");ae.href=$,ae.download=`${E}.json`,ae.click(),URL.revokeObjectURL($)}catch(z){r(`Export error: ${z instanceof Error?z.message:String(z)}`)}},I=async E=>{E.preventDefault();const z=await Ze.saveSnapshot(o);l(""),r(`Saved snapshot '${z.snapshot.name}'`),T()},D=async E=>{C(!1),t(!1,null),await Ze.restoreSnapshot(E),r("Restored warehouse snapshot"),T()},N=E=>{m(E),h[E]&&t(!0,h[E])};return f.jsxs("div",{className:"space-y-3 text-xs",children:[f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[f.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[f.jsx(gg,{className:"h-3.5 w-3.5"})," Historical Replay"]}),f.jsx("button",{type:"button",onClick:()=>{C(!1),t(!1,null)},className:`rounded px-2 py-0.5 font-mono text-[10px] ${s?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:s?`REPLAY → ${Ym(e)}`:Ym(e)})]}),s&&f.jsx("div",{className:"mb-2 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 font-mono text-[10px] font-semibold text-amber-300",children:"REPLAY MODE — NOT LIVE TELEMETRY"}),h.length>0?f.jsxs(f.Fragment,{children:[f.jsx("input",{type:"range",min:0,max:Math.max(0,h.length-1),value:Math.min(S,Math.max(0,h.length-1)),onChange:E=>N(Number(E.target.value)),className:"w-full accent-cyan-400"}),f.jsxs("div",{className:"mt-1.5 flex items-center justify-between gap-1 font-mono text-[10px] text-slate-400",children:[f.jsx("span",{children:h[S]?`t=${h[S].sim_time}s`:"—"}),f.jsxs("div",{className:"flex items-center gap-1",children:[f.jsxs("button",{type:"button",onClick:()=>{!s&&h.length>0&&t(!0,h[0]),s||m(0),C(E=>!E)},className:"flex items-center gap-1 rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-200",children:[L?f.jsx(vg,{className:"h-3 w-3"}):f.jsx(Ec,{className:"h-3 w-3"}),L?"Pause":"Play"]}),ey.map(E=>f.jsxs("button",{type:"button",onClick:()=>b(E),className:`rounded px-1 py-0.5 text-[9px] ${w===E?"bg-amber-500/25 text-amber-200":"text-slate-500 hover:text-slate-200"}`,children:[E,"x"]},E))]}),f.jsxs("span",{children:[h.length,"f"]})]})]}):f.jsx("div",{className:"text-[11px] text-slate-500",children:"Recording frames as simulation runs…"}),f.jsxs("div",{className:"mt-2.5 flex items-center justify-between border-t border-slate-800/80 pt-2",children:[f.jsxs("button",{type:"button",onClick:B,className:`flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-semibold ${y?"border-rose-500/40 bg-rose-500/15 text-rose-300":"border-cyan-500/35 bg-cyan-500/15 text-cyan-200"}`,children:[y?f.jsx(D_,{className:"h-3 w-3"}):f.jsx(p_,{className:"h-3 w-3"}),y?"Stop Recording":"Record Session"]}),f.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:[x.length," saved"]})]}),x.length>0&&f.jsx("div",{className:"mt-2 max-h-28 space-y-1 overflow-y-auto pr-1",children:x.slice(0,6).map(E=>f.jsxs("div",{className:"flex items-center justify-between rounded border border-slate-800/70 bg-slate-900/40 px-2 py-1 text-[10px]",children:[f.jsxs("div",{className:"truncate pr-2",children:[f.jsx("div",{className:"truncate text-slate-200",children:E.name}),f.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[E.status," · ",E.frame_count,"f · ",E.recorded_origin]})]}),f.jsx("button",{type:"button",onClick:()=>O(E.session_id),className:"rounded p-1 text-slate-400 hover:text-cyan-300",title:"Export session JSON",children:f.jsx(Wh,{className:"h-3 w-3"})})]},E.session_id))})]}),f.jsxs("form",{onSubmit:I,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[f.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[f.jsx(pg,{className:"h-3.5 w-3.5 text-cyan-400"})," Save Simulation Snapshot"]}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsx("input",{value:o,onChange:E=>l(E.target.value),placeholder:"Peak Shift Checkpoint",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),f.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Save"})]})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-1.5 overflow-y-auto pr-1",children:[d.map(E=>f.jsx("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("div",{children:[f.jsx("div",{className:"font-semibold text-slate-100",children:E.name}),f.jsxs("div",{className:"font-mono text-[10px] text-slate-400",children:["t=",E.sim_time,"s · ",E.robot_count," AMRs · ",E.order_count," orders · ",E.algorithm]})]}),f.jsxs("div",{className:"flex gap-1",children:[f.jsxs("button",{type:"button",onClick:()=>D(E.snapshot_id),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",children:[f.jsx($h,{className:"h-3 w-3"})," Restore"]}),f.jsx("button",{type:"button",onClick:()=>Ze.deleteSnapshot(E.snapshot_id).then(T),className:"rounded p-1 text-slate-500 hover:text-rose-400",children:f.jsx(yo,{className:"h-3.5 w-3.5"})})]})]})},E.snapshot_id)),d.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No snapshots saved yet. Capture a checkpoint to test restoration."})]})]})}function ny(){const s=Re(m=>m.state),e=Re(m=>m.showToast),t=(s==null?void 0:s.facility.nodes.map(m=>m.id))??[],r=t.includes("pick_1")?"pick_1":t[0]??"",o=t.includes("drop_1")?"drop_1":t[t.length-1]??"",[l,d]=Ne.useState(r),[u,h]=Ne.useState(o),[g,x]=Ne.useState(1),[_,y]=Ne.useState(""),[M,w]=Ne.useState("");if(!s)return null;const b=async m=>{m.preventDefault();try{await Ze.createTask({pickup_node:l||r,dropoff_node:u||o,priority:g,robot_id:_||void 0,sku:M||void 0}),e("Task created and queued"),w("")}catch(L){e(`Error: ${L instanceof Error?L.message:String(L)}`)}},S=m=>m==="COMPLETED"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":m==="IN_PROGRESS"?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":m==="PENDING"?"bg-amber-500/20 text-amber-300 border-amber-500/40":"bg-slate-700/40 text-slate-300 border-slate-600/40";return f.jsxs("div",{className:"space-y-3",children:[f.jsxs("form",{onSubmit:b,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Create Task"}),f.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-400",children:[f.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:m=>Ze.setAutoAssign(m.target.checked),className:"accent-cyan-400"}),"Auto-assign"]})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Pickup"}),f.jsx("select",{value:l||r,onChange:m=>d(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>f.jsx("option",{value:m,children:m},m))})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Delivery"}),f.jsx("select",{value:u||o,onChange:m=>h(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>f.jsx("option",{value:m,children:m},m))})]})]}),f.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Priority"}),f.jsxs("select",{value:g,onChange:m=>x(Number(m.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:0,children:"P0 Low"}),f.jsx("option",{value:1,children:"P1 Normal"}),f.jsx("option",{value:2,children:"P2 High"}),f.jsx("option",{value:3,children:"P3 Urgent"})]})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"Assign Robot"}),f.jsxs("select",{value:_,onChange:m=>y(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[f.jsx("option",{value:"",children:"Auto"}),s.robots.map(m=>f.jsx("option",{value:m.robot_id,children:m.robot_id},m.robot_id))]})]}),f.jsxs("label",{className:"space-y-1",children:[f.jsx("span",{className:"text-[10px] text-slate-400",children:"SKU (opt)"}),f.jsx("input",{value:M,onChange:m=>w(m.target.value),placeholder:"SKU-102",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100 placeholder:text-slate-600"})]})]}),f.jsxs("div",{className:"flex gap-1.5 pt-1",children:[f.jsxs("button",{type:"submit",className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/35",children:[f.jsx(Ec,{className:"h-3 w-3"})," Dispatch Task"]}),f.jsxs("button",{type:"button",onClick:()=>Ze.generateTasks(6).then(()=>e("Generated 6 tasks")),className:"flex items-center gap-1 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1.5 text-[11px] text-blue-300 hover:bg-blue-500/25",children:[f.jsx(Kd,{className:"h-3 w-3"})," +6"]}),f.jsx("button",{type:"button",onClick:()=>Ze.clearTasks().then(()=>e("Cleared pending tasks")),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300",title:"Clear pending",children:f.jsx(yo,{className:"h-3.5 w-3.5"})})]})]}),f.jsxs("div",{className:"scrollbar-thin max-h-[380px] space-y-1.5 overflow-y-auto pr-1",children:[s.orders.length===0&&f.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No tasks yet — create one or click +6 to generate workload."}),s.orders.map(m=>{var L,C;return f.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2 text-[11px]",children:[f.jsxs("div",{className:"flex items-center justify-between gap-2",children:[f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("span",{className:"font-mono font-semibold text-slate-100",children:m.order_id}),f.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-amber-300",children:["P",m.priority]}),m.sku&&f.jsx("span",{className:"font-mono text-[9px] text-cyan-400",children:m.sku})]}),f.jsx("span",{className:`rounded border px-1.5 py-0.5 font-mono text-[9px] ${S(m.state)}`,children:m.state})]}),f.jsxs("div",{className:"mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[f.jsxs("span",{children:[m.pickup_node," → ",m.dropoff_node]}),f.jsx("span",{className:"text-slate-200",children:m.robot_id??"unassigned"})]}),f.jsxs("div",{className:"mt-1 flex items-center justify-between text-[9px] text-slate-500",children:[f.jsxs("div",{className:"flex gap-2",children:[((L=m.verification)==null?void 0:L.pickup_verified)&&f.jsxs("span",{className:"flex items-center gap-0.5 text-purple-300",children:[f.jsx(va,{className:"h-2.5 w-2.5"})," Pick Verified"]}),((C=m.verification)==null?void 0:C.delivery_verified)&&f.jsxs("span",{className:"flex items-center gap-0.5 text-emerald-300",children:[f.jsx(va,{className:"h-2.5 w-2.5"})," Delivery Verified"]})]}),m.duration!==null&&f.jsxs("span",{className:"font-mono text-emerald-400",children:[m.duration.toFixed(1),"s"]})]})]},m.order_id)})]})]})}const iy=[1,2,5,10];function ry(){var O,I;const s=Re(D=>D.state),e=Re(D=>D.connected),t=Re(D=>D.replayMode),r=Re(D=>D.cameraMode),o=Re(D=>D.showRoutes),l=Re(D=>D.showLabels),d=Re(D=>D.showCollisions),u=Re(D=>D.showHeatmap),h=Re(D=>D.setCameraMode),g=Re(D=>D.toggleRoutes),x=Re(D=>D.toggleLabels),_=Re(D=>D.toggleCollisions),y=Re(D=>D.toggleHeatmap),M=Re(D=>D.triggerResetCamera),w=Re(D=>D.showToast),b=(s==null?void 0:s.sim.running)??!1,S=(s==null?void 0:s.sim.speed)??1,m=(s==null?void 0:s.global_estop)??!1,L=t?"REPLAY":((O=s==null?void 0:s.platform_sync)==null?void 0:O.sync_state)??(e?"SYNCED":"DISCONNECTED"),C=t?"REPLAYED":(((I=s==null?void 0:s.platform_sync)==null?void 0:I.data_origin)??"simulated").toUpperCase(),T=L==="SYNCED"?"border-emerald-500/35 bg-emerald-500/15 text-emerald-300":L==="REPLAY"||L==="STALE"?"border-amber-500/40 bg-amber-500/15 text-amber-300":L==="DISCONNECTED"?"border-rose-500/40 bg-rose-500/15 text-rose-300":"border-slate-600/50 bg-slate-800/60 text-slate-300",B=async(D,N)=>{try{await D(),w(N)}catch(E){w(`Error: ${E instanceof Error?E.message:String(E)}`)}};return f.jsxs("header",{className:"glass-panel z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-cyan-500/20 px-3",children:[f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 font-mono text-sm font-bold text-cyan-300 shadow-[0_0_16px_rgba(0,216,255,0.2)]",children:"WR"}),f.jsxs("div",{className:"leading-tight",children:[f.jsxs("div",{className:"flex items-center gap-1.5 text-sm font-bold tracking-wide text-slate-100",children:["FLEET ",f.jsx("span",{className:"text-cyan-400",children:"3D VIEW"})]}),f.jsxs("div",{className:"flex items-center gap-1.5 font-mono text-[10px] text-slate-400",children:[f.jsx("span",{className:`inline-block h-1.5 w-1.5 rounded-full ${e?"bg-emerald-400 shadow-[0_0_6px_#34d399]":"bg-rose-500"}`}),f.jsx("span",{children:s?`${s.facility.name} · t=${s.sim.sim_time.toFixed(1)}s`:"CONNECTING…"}),f.jsxs("span",{className:`rounded border px-1 py-0 text-[9px] font-semibold ${T}`,title:`Data origin: ${C}`,children:[L," · ",C]})]})]})]}),f.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#070b12]/80 px-2 py-1",children:[f.jsxs("button",{type:"button",onClick:()=>B(()=>Ze.simControl({action:b?"pause":"resume"}),b?"Simulation paused":"Simulation resumed"),className:`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${b?"bg-amber-500/15 text-amber-300 hover:bg-amber-500/25":"bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30"}`,title:b?"Pause simulation":"Start / Resume simulation",children:[b?f.jsx(vg,{className:"h-3.5 w-3.5"}):f.jsx(Ec,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"hidden xl:inline",children:b?"Pause":"Start"})]}),f.jsx("button",{type:"button",onClick:()=>B(()=>Ze.resetSim((s==null?void 0:s.overview.total_robots)??6),"Simulation reset"),className:"rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-cyan-300",title:"Reset simulation",children:f.jsx($h,{className:"h-3.5 w-3.5"})}),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),iy.map(D=>f.jsxs("button",{type:"button",onClick:()=>B(()=>Ze.simControl({action:"set_speed",speed:D}),`Speed set to ${D}x`),className:`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${Math.abs(S-D)<.1?"bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`,children:[D,"x"]},D)),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),f.jsxs("button",{type:"button",onClick:()=>B(()=>Ze.addRobot(),"Added new AMR"),className:"flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/15",title:"Add robot to fleet",children:[f.jsx(wc,{className:"h-3.5 w-3.5"}),f.jsx(Gh,{className:"h-3.5 w-3.5"})]}),f.jsxs("button",{type:"button",onClick:()=>B(()=>Ze.generateTasks(5),"Generated 5 tasks"),className:"hidden items-center gap-1 rounded px-1.5 py-1 text-[11px] text-blue-300 hover:bg-blue-500/15 lg:flex",title:"Generate 5 random SKU delivery tasks",children:[f.jsx(a_,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:"+5 Tasks"})]}),f.jsx("button",{type:"button",onClick:()=>B(()=>Ze.clearTasks(),"Cleared pending tasks"),className:"hidden rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-300 xl:block",title:"Clear pending tasks",children:f.jsx(yo,{className:"h-3.5 w-3.5"})})]}),f.jsxs("div",{className:"hidden items-center gap-1 md:flex",children:[f.jsx("button",{type:"button",onClick:g,title:"Toggle planned routes",className:`rounded p-1.5 text-xs ${o?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(_g,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:x,title:"Toggle robot labels",className:`rounded p-1.5 text-xs ${l?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(I_,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:_,title:"Toggle collision markers",className:`rounded p-1.5 text-xs ${d?"bg-amber-500/20 text-amber-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(yg,{className:"h-3.5 w-3.5"})}),f.jsx("button",{type:"button",onClick:y,title:"Toggle congestion heatmap",className:`rounded p-1.5 text-xs ${u?"bg-rose-500/20 text-rose-300":"text-slate-500 hover:bg-slate-800"}`,children:f.jsx(y_,{className:"h-3.5 w-3.5"})}),f.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),["perspective","top","follow"].map(D=>f.jsxs("button",{type:"button",onClick:()=>D==="perspective"?M():h(D),className:`flex items-center gap-1 rounded px-2 py-1 text-[11px] capitalize ${r===D?"bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/40":"text-slate-400 hover:bg-slate-800"}`,children:[D==="perspective"?f.jsx(pg,{className:"h-3 w-3"}):f.jsx(__,{className:"h-3 w-3"}),f.jsx("span",{className:"hidden lg:inline",children:D})]},D))]}),f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsxs("button",{type:"button",onClick:()=>B(()=>m?Ze.releaseEstop():Ze.triggerEstop("Operator Header E-Stop"),m?"Emergency stop released":"EMERGENCY STOP ENGAGED"),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${m?"animate-pulse border-rose-400 bg-rose-600 text-white shadow-[0_0_16px_rgba(244,63,94,0.6)]":"border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"}`,children:[f.jsx(Xh,{className:"h-3.5 w-3.5"}),f.jsx("span",{children:m?"RELEASE":"E-STOP"})]}),f.jsx("a",{href:"/",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"2D Graph"}),f.jsx("a",{href:"/wms",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"WMS"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="170",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sy=0,$m=1,oy=2,Eg=1,wg=2,Qi=3,Fr=0,Gn=1,Zn=2,Ur=0,uo=1,qm=2,Km=3,Zm=4,ay=5,as=100,ly=101,cy=102,uy=103,dy=104,hy=200,fy=201,py=202,my=203,Jd=204,Qd=205,gy=206,xy=207,vy=208,_y=209,yy=210,Sy=211,My=212,Ey=213,wy=214,eh=0,th=1,nh=2,po=3,ih=4,rh=5,sh=6,oh=7,bg=0,by=1,Ty=2,Or=0,Ay=1,Cy=2,Ry=3,Tg=4,Ny=5,Py=6,Ly=7,Ag=300,mo=301,go=302,ah=303,lh=304,bc=306,ch=1e3,cs=1001,uh=1002,Ei=1003,Dy=1004,Dl=1005,Ii=1006,pd=1007,us=1008,sr=1009,Cg=1010,Rg=1011,_a=1012,Zh=1013,ds=1014,tr=1015,ba=1016,Jh=1017,Qh=1018,xo=1020,Ng=35902,Pg=1021,Lg=1022,Mi=1023,Dg=1024,Ig=1025,ho=1026,vo=1027,Ug=1028,ef=1029,Og=1030,tf=1031,nf=1033,cc=33776,uc=33777,dc=33778,hc=33779,dh=35840,hh=35841,fh=35842,ph=35843,mh=36196,gh=37492,xh=37496,vh=37808,_h=37809,yh=37810,Sh=37811,Mh=37812,Eh=37813,wh=37814,bh=37815,Th=37816,Ah=37817,Ch=37818,Rh=37819,Nh=37820,Ph=37821,fc=36492,Lh=36494,Dh=36495,kg=36283,Ih=36284,Uh=36285,Oh=36286,Iy=3200,Uy=3201,Fg=0,Oy=1,Ir="",ai="srgb",So="srgb-linear",Tc="linear",Ut="srgb",Hs=7680,Jm=519,ky=512,Fy=513,zy=514,zg=515,By=516,jy=517,Hy=518,Vy=519,kh=35044,Qm="300 es",nr=2e3,vc=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,d=o.length;l<d;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=Math.PI/180,Fh=180/Math.PI;function ir(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function vn(s,e,t){return Math.max(e,Math.min(t,s))}function Gy(s,e){return(s%e+e)%e}function md(s,e,t){return(1-t)*s+t*e}function Di(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Wy={DEG2RAD:pc};class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,d=this.y-e.y;return this.x=l*r-d*o+e.x,this.y=l*o+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,r,o,l,d,u,h,g){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,d,u,h,g)}set(e,t,r,o,l,d,u,h,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=u,x[3]=t,x[4]=l,x[5]=h,x[6]=r,x[7]=d,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,d=r[0],u=r[3],h=r[6],g=r[1],x=r[4],_=r[7],y=r[2],M=r[5],w=r[8],b=o[0],S=o[3],m=o[6],L=o[1],C=o[4],T=o[7],B=o[2],O=o[5],I=o[8];return l[0]=d*b+u*L+h*B,l[3]=d*S+u*C+h*O,l[6]=d*m+u*T+h*I,l[1]=g*b+x*L+_*B,l[4]=g*S+x*C+_*O,l[7]=g*m+x*T+_*I,l[2]=y*b+M*L+w*B,l[5]=y*S+M*C+w*O,l[8]=y*m+M*T+w*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8];return t*d*x-t*u*g-r*l*x+r*u*h+o*l*g-o*d*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8],_=x*d-u*g,y=u*h-x*l,M=g*l-d*h,w=t*_+r*y+o*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/w;return e[0]=_*b,e[1]=(o*g-x*r)*b,e[2]=(u*r-o*d)*b,e[3]=y*b,e[4]=(x*t-o*h)*b,e[5]=(o*l-u*t)*b,e[6]=M*b,e[7]=(r*h-g*t)*b,e[8]=(d*t-r*l)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,d,u){const h=Math.cos(l),g=Math.sin(l);return this.set(r*h,r*g,-r*(h*d+g*u)+d+e,-o*g,o*h,-o*(-g*d+h*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gd.makeScale(e,t)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new ft;function Bg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _c(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xy(){const s=_c("canvas");return s.style.display="block",s}const e0={};function ca(s){s in e0||(e0[s]=!0,console.warn(s))}function Yy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function $y(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?Tc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const t0=[.64,.33,.3,.6,.15,.06],n0=[.2126,.7152,.0722],i0=[.3127,.329],r0=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[So]:{primaries:t0,whitePoint:i0,transfer:Tc,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t0,whitePoint:i0,transfer:Ut,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}});let Vs;class Ky{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=_c("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let d=0;d<l.length;d++)l[d]=rr(l[d]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(rr(t[r]/255)*255):t[r]=rr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zy=0;class jg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let d=0,u=o.length;d<u;d++)o[d].isDataTexture?l.push(xd(o[d].image)):l.push(xd(o[d]))}else l=xd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function xd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ky.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jy=0;class In extends gs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=cs,o=cs,l=Ii,d=us,u=Mi,h=sr,g=In.DEFAULT_ANISOTROPY,x=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=ir(),this.name="",this.source=new jg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=d,this.anisotropy=g,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ch:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ch:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ag;In.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,r=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,d=e.elements;return this.x=d[0]*t+d[4]*r+d[8]*o+d[12]*l,this.y=d[1]*t+d[5]*r+d[9]*o+d[13]*l,this.z=d[2]*t+d[6]*r+d[10]*o+d[14]*l,this.w=d[3]*t+d[7]*r+d[11]*o+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,g=h[0],x=h[4],_=h[8],y=h[1],M=h[5],w=h[9],b=h[2],S=h[6],m=h[10];if(Math.abs(x-y)<.01&&Math.abs(_-b)<.01&&Math.abs(w-S)<.01){if(Math.abs(x+y)<.1&&Math.abs(_+b)<.1&&Math.abs(w+S)<.1&&Math.abs(g+M+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(g+1)/2,T=(M+1)/2,B=(m+1)/2,O=(x+y)/4,I=(_+b)/4,D=(w+S)/4;return C>T&&C>B?C<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(C),o=O/r,l=I/r):T>B?T<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(T),r=O/o,l=D/o):B<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),r=I/l,o=D/l),this.set(r,o,l,t),this}let L=Math.sqrt((S-w)*(S-w)+(_-b)*(_-b)+(y-x)*(y-x));return Math.abs(L)<.001&&(L=1),this.x=(S-w)/L,this.y=(_-b)/L,this.z=(y-x)/L,this.w=Math.acos((g+M+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qy extends gs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new In(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends Qy{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Hg extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e1 extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,d,u){let h=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];const y=l[d+0],M=l[d+1],w=l[d+2],b=l[d+3];if(u===0){e[t+0]=h,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(u===1){e[t+0]=y,e[t+1]=M,e[t+2]=w,e[t+3]=b;return}if(_!==b||h!==y||g!==M||x!==w){let S=1-u;const m=h*y+g*M+x*w+_*b,L=m>=0?1:-1,C=1-m*m;if(C>Number.EPSILON){const B=Math.sqrt(C),O=Math.atan2(B,m*L);S=Math.sin(S*O)/B,u=Math.sin(u*O)/B}const T=u*L;if(h=h*S+y*T,g=g*S+M*T,x=x*S+w*T,_=_*S+b*T,S===1-u){const B=1/Math.sqrt(h*h+g*g+x*x+_*_);h*=B,g*=B,x*=B,_*=B}}e[t]=h,e[t+1]=g,e[t+2]=x,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,d){const u=r[o],h=r[o+1],g=r[o+2],x=r[o+3],_=l[d],y=l[d+1],M=l[d+2],w=l[d+3];return e[t]=u*w+x*_+h*M-g*y,e[t+1]=h*w+x*y+g*_-u*M,e[t+2]=g*w+x*M+u*y-h*_,e[t+3]=x*w-u*_-h*y-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,d=e._order,u=Math.cos,h=Math.sin,g=u(r/2),x=u(o/2),_=u(l/2),y=h(r/2),M=h(o/2),w=h(l/2);switch(d){case"XYZ":this._x=y*x*_+g*M*w,this._y=g*M*_-y*x*w,this._z=g*x*w+y*M*_,this._w=g*x*_-y*M*w;break;case"YXZ":this._x=y*x*_+g*M*w,this._y=g*M*_-y*x*w,this._z=g*x*w-y*M*_,this._w=g*x*_+y*M*w;break;case"ZXY":this._x=y*x*_-g*M*w,this._y=g*M*_+y*x*w,this._z=g*x*w+y*M*_,this._w=g*x*_-y*M*w;break;case"ZYX":this._x=y*x*_-g*M*w,this._y=g*M*_+y*x*w,this._z=g*x*w-y*M*_,this._w=g*x*_+y*M*w;break;case"YZX":this._x=y*x*_+g*M*w,this._y=g*M*_+y*x*w,this._z=g*x*w-y*M*_,this._w=g*x*_-y*M*w;break;case"XZY":this._x=y*x*_-g*M*w,this._y=g*M*_-y*x*w,this._z=g*x*w+y*M*_,this._w=g*x*_+y*M*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],d=t[1],u=t[5],h=t[9],g=t[2],x=t[6],_=t[10],y=r+u+_;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(x-h)*M,this._y=(l-g)*M,this._z=(d-o)*M}else if(r>u&&r>_){const M=2*Math.sqrt(1+r-u-_);this._w=(x-h)/M,this._x=.25*M,this._y=(o+d)/M,this._z=(l+g)/M}else if(u>_){const M=2*Math.sqrt(1+u-r-_);this._w=(l-g)/M,this._x=(o+d)/M,this._y=.25*M,this._z=(h+x)/M}else{const M=2*Math.sqrt(1+_-r-u);this._w=(d-o)/M,this._x=(l+g)/M,this._y=(h+x)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,d=e._w,u=t._x,h=t._y,g=t._z,x=t._w;return this._x=r*x+d*u+o*g-l*h,this._y=o*x+d*h+l*u-r*g,this._z=l*x+d*g+r*h-o*u,this._w=d*x-r*u-o*h-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,d=this._w;let u=d*e._w+r*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=r,this._y=o,this._z=l,this;const h=1-u*u;if(h<=Number.EPSILON){const M=1-t;return this._w=M*d+t*this._w,this._x=M*r+t*this._x,this._y=M*o+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const g=Math.sqrt(h),x=Math.atan2(g,u),_=Math.sin((1-t)*x)/g,y=Math.sin(t*x)/g;return this._w=d*_+this._w*y,this._x=r*_+this._x*y,this._y=o*_+this._y*y,this._z=l*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,r=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(o0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(o0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,d=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*d,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*d,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*d,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,d=e.y,u=e.z,h=e.w,g=2*(d*o-u*r),x=2*(u*t-l*o),_=2*(l*r-d*t);return this.x=t+h*g+d*_-u*x,this.y=r+h*x+u*g-l*_,this.z=o+h*_+l*x-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,d=t.x,u=t.y,h=t.z;return this.x=o*h-l*u,this.y=l*d-r*h,this.z=r*u-o*d,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new V,o0=new fs;class Ta{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,_i):_i.fromBufferAttribute(l,d),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Il.copy(r.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const o=e.children;for(let l=0,d=o.length;l<d;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Ul.subVectors(this.max,ta),Gs.subVectors(e.a,ta),Ws.subVectors(e.b,ta),Xs.subVectors(e.c,ta),Ar.subVectors(Ws,Gs),Cr.subVectors(Xs,Ws),es.subVectors(Gs,Xs);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-es.z,es.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,es.z,0,-es.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-es.y,es.x,0];return!_d(t,Gs,Ws,Xs,Ul)||(t=[1,0,0,0,1,0,0,0,1],!_d(t,Gs,Ws,Xs,Ul))?!1:(Ol.crossVectors(Ar,Cr),t=[Ol.x,Ol.y,Ol.z],_d(t,Gs,Ws,Xs,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,Il=new Ta,Gs=new V,Ws=new V,Xs=new V,Ar=new V,Cr=new V,es=new V,ta=new V,Ul=new V,Ol=new V,ts=new V;function _d(s,e,t,r,o){for(let l=0,d=s.length-3;l<=d;l+=3){ts.fromArray(s,l);const u=o.x*Math.abs(ts.x)+o.y*Math.abs(ts.y)+o.z*Math.abs(ts.z),h=e.dot(ts),g=t.dot(ts),x=r.dot(ts);if(Math.max(-Math.max(h,g,x),Math.min(h,g,x))>u)return!1}return!0}const t1=new Ta,na=new V,yd=new V;class Ac{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):t1.setFromPoints(e).getCenter(r);let o=0;for(let l=0,d=e.length;l<d;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(na,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(yd)),this.expandByPoint(na.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new V,Sd=new V,kl=new V,Rr=new V,Md=new V,Fl=new V,Ed=new V;class Cc{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Sd.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,d=-this.direction.dot(kl),u=Rr.dot(this.direction),h=-Rr.dot(kl),g=Rr.lengthSq(),x=Math.abs(1-d*d);let _,y,M,w;if(x>0)if(_=d*h-u,y=d*u-h,w=l*x,_>=0)if(y>=-w)if(y<=w){const b=1/x;_*=b,y*=b,M=_*(_+d*y+2*u)+y*(d*_+y+2*h)+g}else y=l,_=Math.max(0,-(d*y+u)),M=-_*_+y*(y+2*h)+g;else y=-l,_=Math.max(0,-(d*y+u)),M=-_*_+y*(y+2*h)+g;else y<=-w?(_=Math.max(0,-(-d*l+u)),y=_>0?-l:Math.min(Math.max(-l,-h),l),M=-_*_+y*(y+2*h)+g):y<=w?(_=0,y=Math.min(Math.max(-l,-h),l),M=y*(y+2*h)+g):(_=Math.max(0,-(d*l+u)),y=_>0?l:Math.min(Math.max(-l,-h),l),M=-_*_+y*(y+2*h)+g);else y=d>0?-l:l,_=Math.max(0,-(d*y+u)),M=-_*_+y*(y+2*h)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(Sd).addScaledVector(kl,y),M}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const r=qi.dot(this.direction),o=qi.dot(qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const d=Math.sqrt(l-o),u=r-d,h=r+d;return h<0?null:u<0?this.at(h,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,d,u,h;const g=1/this.direction.x,x=1/this.direction.y,_=1/this.direction.z,y=this.origin;return g>=0?(r=(e.min.x-y.x)*g,o=(e.max.x-y.x)*g):(r=(e.max.x-y.x)*g,o=(e.min.x-y.x)*g),x>=0?(l=(e.min.y-y.y)*x,d=(e.max.y-y.y)*x):(l=(e.max.y-y.y)*x,d=(e.min.y-y.y)*x),r>d||l>o||((l>r||isNaN(r))&&(r=l),(d<o||isNaN(o))&&(o=d),_>=0?(u=(e.min.z-y.z)*_,h=(e.max.z-y.z)*_):(u=(e.max.z-y.z)*_,h=(e.min.z-y.z)*_),r>h||u>o)||((u>r||r!==r)&&(r=u),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,r,o,l){Md.subVectors(t,e),Fl.subVectors(r,e),Ed.crossVectors(Md,Fl);let d=this.direction.dot(Ed),u;if(d>0){if(o)return null;u=1}else if(d<0)u=-1,d=-d;else return null;Rr.subVectors(this.origin,e);const h=u*this.direction.dot(Fl.crossVectors(Rr,Fl));if(h<0)return null;const g=u*this.direction.dot(Md.cross(Rr));if(g<0||h+g>d)return null;const x=-u*Rr.dot(Ed);return x<0?null:this.at(x/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,r,o,l,d,u,h,g,x,_,y,M,w,b,S){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,d,u,h,g,x,_,y,M,w,b,S)}set(e,t,r,o,l,d,u,h,g,x,_,y,M,w,b,S){const m=this.elements;return m[0]=e,m[4]=t,m[8]=r,m[12]=o,m[1]=l,m[5]=d,m[9]=u,m[13]=h,m[2]=g,m[6]=x,m[10]=_,m[14]=y,m[3]=M,m[7]=w,m[11]=b,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),l=1/Ys.setFromMatrixColumn(e,1).length(),d=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*d,t[9]=r[9]*d,t[10]=r[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,d=Math.cos(r),u=Math.sin(r),h=Math.cos(o),g=Math.sin(o),x=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const y=d*x,M=d*_,w=u*x,b=u*_;t[0]=h*x,t[4]=-h*_,t[8]=g,t[1]=M+w*g,t[5]=y-b*g,t[9]=-u*h,t[2]=b-y*g,t[6]=w+M*g,t[10]=d*h}else if(e.order==="YXZ"){const y=h*x,M=h*_,w=g*x,b=g*_;t[0]=y+b*u,t[4]=w*u-M,t[8]=d*g,t[1]=d*_,t[5]=d*x,t[9]=-u,t[2]=M*u-w,t[6]=b+y*u,t[10]=d*h}else if(e.order==="ZXY"){const y=h*x,M=h*_,w=g*x,b=g*_;t[0]=y-b*u,t[4]=-d*_,t[8]=w+M*u,t[1]=M+w*u,t[5]=d*x,t[9]=b-y*u,t[2]=-d*g,t[6]=u,t[10]=d*h}else if(e.order==="ZYX"){const y=d*x,M=d*_,w=u*x,b=u*_;t[0]=h*x,t[4]=w*g-M,t[8]=y*g+b,t[1]=h*_,t[5]=b*g+y,t[9]=M*g-w,t[2]=-g,t[6]=u*h,t[10]=d*h}else if(e.order==="YZX"){const y=d*h,M=d*g,w=u*h,b=u*g;t[0]=h*x,t[4]=b-y*_,t[8]=w*_+M,t[1]=_,t[5]=d*x,t[9]=-u*x,t[2]=-g*x,t[6]=M*_+w,t[10]=y-b*_}else if(e.order==="XZY"){const y=d*h,M=d*g,w=u*h,b=u*g;t[0]=h*x,t[4]=-_,t[8]=g*x,t[1]=y*_+b,t[5]=d*x,t[9]=M*_-w,t[2]=w*_-M,t[6]=u*x,t[10]=b*_+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n1,e,i1)}lookAt(e,t,r){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Nr.crossVectors(r,qn),Nr.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Nr.crossVectors(r,qn)),Nr.normalize(),zl.crossVectors(qn,Nr),o[0]=Nr.x,o[4]=zl.x,o[8]=qn.x,o[1]=Nr.y,o[5]=zl.y,o[9]=qn.y,o[2]=Nr.z,o[6]=zl.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,d=r[0],u=r[4],h=r[8],g=r[12],x=r[1],_=r[5],y=r[9],M=r[13],w=r[2],b=r[6],S=r[10],m=r[14],L=r[3],C=r[7],T=r[11],B=r[15],O=o[0],I=o[4],D=o[8],N=o[12],E=o[1],z=o[5],Q=o[9],$=o[13],ae=o[2],K=o[6],oe=o[10],ue=o[14],H=o[3],de=o[7],le=o[11],F=o[15];return l[0]=d*O+u*E+h*ae+g*H,l[4]=d*I+u*z+h*K+g*de,l[8]=d*D+u*Q+h*oe+g*le,l[12]=d*N+u*$+h*ue+g*F,l[1]=x*O+_*E+y*ae+M*H,l[5]=x*I+_*z+y*K+M*de,l[9]=x*D+_*Q+y*oe+M*le,l[13]=x*N+_*$+y*ue+M*F,l[2]=w*O+b*E+S*ae+m*H,l[6]=w*I+b*z+S*K+m*de,l[10]=w*D+b*Q+S*oe+m*le,l[14]=w*N+b*$+S*ue+m*F,l[3]=L*O+C*E+T*ae+B*H,l[7]=L*I+C*z+T*K+B*de,l[11]=L*D+C*Q+T*oe+B*le,l[15]=L*N+C*$+T*ue+B*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],d=e[1],u=e[5],h=e[9],g=e[13],x=e[2],_=e[6],y=e[10],M=e[14],w=e[3],b=e[7],S=e[11],m=e[15];return w*(+l*h*_-o*g*_-l*u*y+r*g*y+o*u*M-r*h*M)+b*(+t*h*M-t*g*y+l*d*y-o*d*M+o*g*x-l*h*x)+S*(+t*g*_-t*u*M-l*d*_+r*d*M+l*u*x-r*g*x)+m*(-o*u*x-t*h*_+t*u*y+o*d*_-r*d*y+r*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],d=e[4],u=e[5],h=e[6],g=e[7],x=e[8],_=e[9],y=e[10],M=e[11],w=e[12],b=e[13],S=e[14],m=e[15],L=_*S*g-b*y*g+b*h*M-u*S*M-_*h*m+u*y*m,C=w*y*g-x*S*g-w*h*M+d*S*M+x*h*m-d*y*m,T=x*b*g-w*_*g+w*u*M-d*b*M-x*u*m+d*_*m,B=w*_*h-x*b*h-w*u*y+d*b*y+x*u*S-d*_*S,O=t*L+r*C+o*T+l*B;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/O;return e[0]=L*I,e[1]=(b*y*l-_*S*l-b*o*M+r*S*M+_*o*m-r*y*m)*I,e[2]=(u*S*l-b*h*l+b*o*g-r*S*g-u*o*m+r*h*m)*I,e[3]=(_*h*l-u*y*l-_*o*g+r*y*g+u*o*M-r*h*M)*I,e[4]=C*I,e[5]=(x*S*l-w*y*l+w*o*M-t*S*M-x*o*m+t*y*m)*I,e[6]=(w*h*l-d*S*l-w*o*g+t*S*g+d*o*m-t*h*m)*I,e[7]=(d*y*l-x*h*l+x*o*g-t*y*g-d*o*M+t*h*M)*I,e[8]=T*I,e[9]=(w*_*l-x*b*l-w*r*M+t*b*M+x*r*m-t*_*m)*I,e[10]=(d*b*l-w*u*l+w*r*g-t*b*g-d*r*m+t*u*m)*I,e[11]=(x*u*l-d*_*l-x*r*g+t*_*g+d*r*M-t*u*M)*I,e[12]=B*I,e[13]=(x*b*o-w*_*o+w*r*y-t*b*y-x*r*S+t*_*S)*I,e[14]=(w*u*o-d*b*o-w*r*h+t*b*h+d*r*S-t*u*S)*I,e[15]=(d*_*o-x*u*o+x*r*h-t*_*h-d*r*y+t*u*y)*I,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,d=e.x,u=e.y,h=e.z,g=l*d,x=l*u;return this.set(g*d+r,g*u-o*h,g*h+o*u,0,g*u+o*h,x*u+r,x*h-o*d,0,g*h-o*u,x*h+o*d,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,d){return this.set(1,r,l,0,e,1,d,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,d=t._y,u=t._z,h=t._w,g=l+l,x=d+d,_=u+u,y=l*g,M=l*x,w=l*_,b=d*x,S=d*_,m=u*_,L=h*g,C=h*x,T=h*_,B=r.x,O=r.y,I=r.z;return o[0]=(1-(b+m))*B,o[1]=(M+T)*B,o[2]=(w-C)*B,o[3]=0,o[4]=(M-T)*O,o[5]=(1-(y+m))*O,o[6]=(S+L)*O,o[7]=0,o[8]=(w+C)*I,o[9]=(S-L)*I,o[10]=(1-(y+b))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ys.set(o[0],o[1],o[2]).length();const d=Ys.set(o[4],o[5],o[6]).length(),u=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],yi.copy(this);const g=1/l,x=1/d,_=1/u;return yi.elements[0]*=g,yi.elements[1]*=g,yi.elements[2]*=g,yi.elements[4]*=x,yi.elements[5]*=x,yi.elements[6]*=x,yi.elements[8]*=_,yi.elements[9]*=_,yi.elements[10]*=_,t.setFromRotationMatrix(yi),r.x=l,r.y=d,r.z=u,this}makePerspective(e,t,r,o,l,d,u=nr){const h=this.elements,g=2*l/(t-e),x=2*l/(r-o),_=(t+e)/(t-e),y=(r+o)/(r-o);let M,w;if(u===nr)M=-(d+l)/(d-l),w=-2*d*l/(d-l);else if(u===vc)M=-d/(d-l),w=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=g,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=x,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,d,u=nr){const h=this.elements,g=1/(t-e),x=1/(r-o),_=1/(d-l),y=(t+e)*g,M=(r+o)*x;let w,b;if(u===nr)w=(d+l)*_,b=-2*_;else if(u===vc)w=l*_,b=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=2*g,h[4]=0,h[8]=0,h[12]=-y,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-M,h[2]=0,h[6]=0,h[10]=b,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ys=new V,yi=new Bt,n1=new V(0,0,0),i1=new V(1,1,1),Nr=new V,zl=new V,qn=new V,a0=new Bt,l0=new fs;class Ui{constructor(e=0,t=0,r=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],d=o[4],u=o[8],h=o[1],g=o[5],x=o[9],_=o[2],y=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-x,M),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(y,g),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(u,M),this._z=Math.atan2(h,g)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(vn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(u,M));break;case"XZY":this._z=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,g),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-x,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r1=0;const c0=new V,$s=new fs,Ki=new Bt,Bl=new V,ia=new V,s1=new V,o1=new fs,u0=new V(1,0,0),d0=new V(0,1,0),h0=new V(0,0,1),f0={type:"added"},a1={type:"removed"},qs={type:"childadded",child:null},wd={type:"childremoved",child:null};class cn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new V,t=new Ui,r=new fs,o=new V(1,1,1);function l(){r.setFromEuler(t,!1)}function d(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(d0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(d0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Bl.copy(e):Bl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ia,Bl,this.up):Ki.lookAt(Bl,ia,this.up),this.quaternion.setFromRotationMatrix(Ki),o&&(Ki.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(Ki),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a1),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const d=this.children[r].getObjectByProperty(e,t);if(d!==void 0)return d}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,s1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,o1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const h=u.shapes;if(Array.isArray(h))for(let g=0,x=h.length;g<x;g++){const _=h[g];l(e.shapes,_)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let h=0,g=this.material.length;h<g;h++)u.push(l(e.materials,this.material[h]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const h=this.animations[u];o.animations.push(l(e.animations,h))}}if(t){const u=d(e.geometries),h=d(e.materials),g=d(e.textures),x=d(e.images),_=d(e.shapes),y=d(e.skeletons),M=d(e.animations),w=d(e.nodes);u.length>0&&(r.geometries=u),h.length>0&&(r.materials=h),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),_.length>0&&(r.shapes=_),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),w.length>0&&(r.nodes=w)}return r.object=o,r;function d(u){const h=[];for(const g in u){const x=u[g];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}cn.DEFAULT_UP=new V(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new V,Zi=new V,bd=new V,Ji=new V,Ks=new V,Zs=new V,p0=new V,Td=new V,Ad=new V,Cd=new V,Rd=new Jt,Nd=new Jt,Pd=new Jt;class ci{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),Zi.subVectors(r,t),bd.subVectors(e,t);const d=Si.dot(Si),u=Si.dot(Zi),h=Si.dot(bd),g=Zi.dot(Zi),x=Zi.dot(bd),_=d*g-u*u;if(_===0)return l.set(0,0,0),null;const y=1/_,M=(g*h-u*x)*y,w=(d*x-u*h)*y;return l.set(1-M-w,w,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,r,o,l,d,u,h){return this.getBarycoord(e,t,r,o,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Ji.x),h.addScaledVector(d,Ji.y),h.addScaledVector(u,Ji.z),h)}static getInterpolatedAttribute(e,t,r,o,l,d){return Rd.setScalar(0),Nd.setScalar(0),Pd.setScalar(0),Rd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,r),Pd.fromBufferAttribute(e,o),d.setScalar(0),d.addScaledVector(Rd,l.x),d.addScaledVector(Nd,l.y),d.addScaledVector(Pd,l.z),d}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),Zi.subVectors(e,t),Si.cross(Zi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Si.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let d,u;Ks.subVectors(o,r),Zs.subVectors(l,r),Td.subVectors(e,r);const h=Ks.dot(Td),g=Zs.dot(Td);if(h<=0&&g<=0)return t.copy(r);Ad.subVectors(e,o);const x=Ks.dot(Ad),_=Zs.dot(Ad);if(x>=0&&_<=x)return t.copy(o);const y=h*_-x*g;if(y<=0&&h>=0&&x<=0)return d=h/(h-x),t.copy(r).addScaledVector(Ks,d);Cd.subVectors(e,l);const M=Ks.dot(Cd),w=Zs.dot(Cd);if(w>=0&&M<=w)return t.copy(l);const b=M*g-h*w;if(b<=0&&g>=0&&w<=0)return u=g/(g-w),t.copy(r).addScaledVector(Zs,u);const S=x*w-M*_;if(S<=0&&_-x>=0&&M-w>=0)return p0.subVectors(l,o),u=(_-x)/(_-x+(M-w)),t.copy(o).addScaledVector(p0,u);const m=1/(S+b+y);return d=b*m,u=y*m,t.copy(r).addScaledVector(Ks,d).addScaledVector(Zs,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Ld(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=Gy(e,1),t=vn(t,0,1),r=vn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,d=2*r-l;this.r=Ld(d,l,e+1/3),this.g=Ld(d,l,e),this.b=Ld(d,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=o[1],u=o[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(d===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=Vg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,d=Math.max(r,o,l),u=Math.min(r,o,l);let h,g;const x=(u+d)/2;if(u===d)h=0,g=0;else{const _=d-u;switch(g=x<=.5?_/(d+u):_/(2-d-u),d){case r:h=(o-l)/_+(o<l?6:0);break;case o:h=(l-r)/_+2;break;case l:h=(r-o)/_+4;break}h/=6}return e.h=h,e.s=g,e.l=x,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ai){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(jl);const r=md(Pr.h,jl.h,t),o=md(Pr.s,jl.s,t),l=md(Pr.l,jl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=Vg;let l1=0;class xs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ir(),this.name="",this.blending=uo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Qd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(r.blending=this.blending),this.side!==Fr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Jd&&(r.blendSrc=this.blendSrc),this.blendDst!==Qd&&(r.blendDst=this.blendDst),this.blendEquation!==as&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const d=[];for(const u in l){const h=l[u];delete h.metadata,d.push(h)}return d}if(t){const l=o(e.textures),d=o(e.images);l.length>0&&(r.textures=l),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kr extends xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new V,Hl=new Pe;class wi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=kh,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Di(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array),l=Ot(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kh&&(e.usage=this.usage),e}}class Gg extends wi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Wg extends wi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class nn extends wi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let c1=0;const oi=new Bt,Dd=new cn,Js=new V,Kn=new Ta,ra=new Ta,mn=new V;class An extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Wg:Gg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ft().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,r){return oi.makeTranslation(e,t,r),this.applyMatrix4(oi),this}scale(e,t,r){return oi.makeScale(e,t,r),this.applyMatrix4(oi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const d=e[o];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new nn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ac);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,d=t.length;l<d;l++){const u=t[l];ra.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(Kn.min,ra.min),Kn.expandByPoint(mn),mn.addVectors(Kn.max,ra.max),Kn.expandByPoint(mn)):(Kn.expandByPoint(ra.min),Kn.expandByPoint(ra.max))}Kn.getCenter(r);let o=0;for(let l=0,d=e.count;l<d;l++)mn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(mn));if(t)for(let l=0,d=t.length;l<d;l++){const u=t[l],h=this.morphTargetsRelative;for(let g=0,x=u.count;g<x;g++)mn.fromBufferAttribute(u,g),h&&(Js.fromBufferAttribute(e,g),mn.add(Js)),o=Math.max(o,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),u=[],h=[];for(let D=0;D<r.count;D++)u[D]=new V,h[D]=new V;const g=new V,x=new V,_=new V,y=new Pe,M=new Pe,w=new Pe,b=new V,S=new V;function m(D,N,E){g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,N),_.fromBufferAttribute(r,E),y.fromBufferAttribute(l,D),M.fromBufferAttribute(l,N),w.fromBufferAttribute(l,E),x.sub(g),_.sub(g),M.sub(y),w.sub(y);const z=1/(M.x*w.y-w.x*M.y);isFinite(z)&&(b.copy(x).multiplyScalar(w.y).addScaledVector(_,-M.y).multiplyScalar(z),S.copy(_).multiplyScalar(M.x).addScaledVector(x,-w.x).multiplyScalar(z),u[D].add(b),u[N].add(b),u[E].add(b),h[D].add(S),h[N].add(S),h[E].add(S))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let D=0,N=L.length;D<N;++D){const E=L[D],z=E.start,Q=E.count;for(let $=z,ae=z+Q;$<ae;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const C=new V,T=new V,B=new V,O=new V;function I(D){B.fromBufferAttribute(o,D),O.copy(B);const N=u[D];C.copy(N),C.sub(B.multiplyScalar(B.dot(N))).normalize(),T.crossVectors(O,N);const z=T.dot(h[D])<0?-1:1;d.setXYZW(D,C.x,C.y,C.z,z)}for(let D=0,N=L.length;D<N;++D){const E=L[D],z=E.start,Q=E.count;for(let $=z,ae=z+Q;$<ae;$+=3)I(e.getX($+0)),I(e.getX($+1)),I(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const o=new V,l=new V,d=new V,u=new V,h=new V,g=new V,x=new V,_=new V;if(e)for(let y=0,M=e.count;y<M;y+=3){const w=e.getX(y+0),b=e.getX(y+1),S=e.getX(y+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,b),d.fromBufferAttribute(t,S),x.subVectors(d,l),_.subVectors(o,l),x.cross(_),u.fromBufferAttribute(r,w),h.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.add(x),h.add(x),g.add(x),r.setXYZ(w,u.x,u.y,u.z),r.setXYZ(b,h.x,h.y,h.z),r.setXYZ(S,g.x,g.y,g.z)}else for(let y=0,M=t.count;y<M;y+=3)o.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),d.fromBufferAttribute(t,y+2),x.subVectors(d,l),_.subVectors(o,l),x.cross(_),r.setXYZ(y+0,x.x,x.y,x.z),r.setXYZ(y+1,x.x,x.y,x.z),r.setXYZ(y+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(u,h){const g=u.array,x=u.itemSize,_=u.normalized,y=new g.constructor(h.length*x);let M=0,w=0;for(let b=0,S=h.length;b<S;b++){u.isInterleavedBufferAttribute?M=h[b]*u.data.stride+u.offset:M=h[b]*x;for(let m=0;m<x;m++)y[w++]=g[M++]}return new wi(y,x,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,r=this.index.array,o=this.attributes;for(const u in o){const h=o[u],g=e(h,r);t.setAttribute(u,g)}const l=this.morphAttributes;for(const u in l){const h=[],g=l[u];for(let x=0,_=g.length;x<_;x++){const y=g[x],M=e(y,r);h.push(M)}t.morphAttributes[u]=h}t.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,h=d.length;u<h;u++){const g=d[u];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const g in h)h[g]!==void 0&&(e[g]=h[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const g=r[h];e.data.attributes[h]=g.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const g=this.morphAttributes[h],x=[];for(let _=0,y=g.length;_<y;_++){const M=g[_];x.push(M.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(t))}const l=e.morphAttributes;for(const g in l){const x=[],_=l[g];for(let y=0,M=_.length;y<M;y++)x.push(_[y].clone(t));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,x=d.length;g<x;g++){const _=d[g];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const m0=new Bt,ns=new Cc,Vl=new Ac,g0=new V,Gl=new V,Wl=new V,Xl=new V,Id=new V,Yl=new V,x0=new V,$l=new V;class vt extends cn{constructor(e=new An,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,d=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){Yl.set(0,0,0);for(let h=0,g=l.length;h<g;h++){const x=u[h],_=l[h];x!==0&&(Id.fromBufferAttribute(_,e),d?Yl.addScaledVector(Id,x):Yl.addScaledVector(Id.sub(t),x))}t.add(Yl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(l),ns.copy(e.ray).recast(e.near),!(Vl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Vl,g0)===null||ns.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(l).invert(),ns.copy(e.ray).applyMatrix4(m0),!(r.boundingBox!==null&&ns.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,r){let o;const l=this.geometry,d=this.material,u=l.index,h=l.attributes.position,g=l.attributes.uv,x=l.attributes.uv1,_=l.attributes.normal,y=l.groups,M=l.drawRange;if(u!==null)if(Array.isArray(d))for(let w=0,b=y.length;w<b;w++){const S=y[w],m=d[S.materialIndex],L=Math.max(S.start,M.start),C=Math.min(u.count,Math.min(S.start+S.count,M.start+M.count));for(let T=L,B=C;T<B;T+=3){const O=u.getX(T),I=u.getX(T+1),D=u.getX(T+2);o=ql(this,m,e,r,g,x,_,O,I,D),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),b=Math.min(u.count,M.start+M.count);for(let S=w,m=b;S<m;S+=3){const L=u.getX(S),C=u.getX(S+1),T=u.getX(S+2);o=ql(this,d,e,r,g,x,_,L,C,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(d))for(let w=0,b=y.length;w<b;w++){const S=y[w],m=d[S.materialIndex],L=Math.max(S.start,M.start),C=Math.min(h.count,Math.min(S.start+S.count,M.start+M.count));for(let T=L,B=C;T<B;T+=3){const O=T,I=T+1,D=T+2;o=ql(this,m,e,r,g,x,_,O,I,D),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const w=Math.max(0,M.start),b=Math.min(h.count,M.start+M.count);for(let S=w,m=b;S<m;S+=3){const L=S,C=S+1,T=S+2;o=ql(this,d,e,r,g,x,_,L,C,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function u1(s,e,t,r,o,l,d,u){let h;if(e.side===Gn?h=r.intersectTriangle(d,l,o,!0,u):h=r.intersectTriangle(o,l,d,e.side===Fr,u),h===null)return null;$l.copy(u),$l.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo($l);return g<t.near||g>t.far?null:{distance:g,point:$l.clone(),object:s}}function ql(s,e,t,r,o,l,d,u,h,g){s.getVertexPosition(u,Gl),s.getVertexPosition(h,Wl),s.getVertexPosition(g,Xl);const x=u1(s,e,t,r,Gl,Wl,Xl,x0);if(x){const _=new V;ci.getBarycoord(x0,Gl,Wl,Xl,_),o&&(x.uv=ci.getInterpolatedAttribute(o,u,h,g,_,new Pe)),l&&(x.uv1=ci.getInterpolatedAttribute(l,u,h,g,_,new Pe)),d&&(x.normal=ci.getInterpolatedAttribute(d,u,h,g,_,new V),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const y={a:u,b:h,c:g,normal:new V,materialIndex:0};ci.getNormal(Gl,Wl,Xl,y.normal),x.face=y,x.barycoord=_}return x}class Gt extends An{constructor(e=1,t=1,r=1,o=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:d};const u=this;o=Math.floor(o),l=Math.floor(l),d=Math.floor(d);const h=[],g=[],x=[],_=[];let y=0,M=0;w("z","y","x",-1,-1,r,t,e,d,l,0),w("z","y","x",1,-1,r,t,-e,d,l,1),w("x","z","y",1,1,e,r,t,o,d,2),w("x","z","y",1,-1,e,r,-t,o,d,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(_,2));function w(b,S,m,L,C,T,B,O,I,D,N){const E=T/I,z=B/D,Q=T/2,$=B/2,ae=O/2,K=I+1,oe=D+1;let ue=0,H=0;const de=new V;for(let le=0;le<oe;le++){const F=le*z-$;for(let te=0;te<K;te++){const Ce=te*E-Q;de[b]=Ce*L,de[S]=F*C,de[m]=ae,g.push(de.x,de.y,de.z),de[b]=0,de[S]=0,de[m]=O>0?1:-1,x.push(de.x,de.y,de.z),_.push(te/I),_.push(1-le/D),ue+=1}}for(let le=0;le<D;le++)for(let F=0;F<I;F++){const te=y+F+K*le,Ce=y+F+K*(le+1),Z=y+(F+1)+K*(le+1),he=y+(F+1)+K*le;h.push(te,Ce,he),h.push(Ce,Z,he),H+=6}u.addGroup(M,H,N),M+=H,y+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Dn(s){const e={};for(let t=0;t<s.length;t++){const r=_o(s[t]);for(const o in r)e[o]=r[o]}return e}function d1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const h1={clone:_o,merge:Dn};var f1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zr extends xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=d1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?t.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[o]={type:"m4",value:d.toArray()}:t.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Yg extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new V,v0=new Pe,_0=new Pe;class li extends Yg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,v0,_0),t.subVectors(_0,v0)}setViewOffset(e,t,r,o,l,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,g=d.fullHeight;l+=d.offsetX*o/h,t-=d.offsetY*r/g,o*=d.width/h,r*=d.height/g}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,eo=1;class m1 extends cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(Qs,eo,e,t);o.layers=this.layers,this.add(o);const l=new li(Qs,eo,e,t);l.layers=this.layers,this.add(l);const d=new li(Qs,eo,e,t);d.layers=this.layers,this.add(d);const u=new li(Qs,eo,e,t);u.layers=this.layers,this.add(u);const h=new li(Qs,eo,e,t);h.layers=this.layers,this.add(h);const g=new li(Qs,eo,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,d,u,h]=t;for(const g of t)this.remove(g);if(e===nr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,h,g,x]=this.children,_=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,d),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,o),e.render(t,x),e.setRenderTarget(_,y,M),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class $g extends In{constructor(e,t,r,o,l,d,u,h,g,x){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,r,o,l,d,u,h,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class g1 extends hs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new $g(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Gt(5,5,5),l=new zr({name:"CubemapFromEquirect",uniforms:_o(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Ur});l.uniforms.tEquirect.value=t;const d=new vt(o,l),u=t.minFilter;return t.minFilter===us&&(t.minFilter=Ii),new m1(1,10,this).update(e,d),t.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,r,o);e.setRenderTarget(l)}}const Ud=new V,x1=new V,v1=new ft;class Dr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ud.subVectors(r,t).cross(x1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ud),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||v1.getNormalMatrix(e),o=this.coplanarPoint(Ud).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new Ac,Kl=new V;class sf{constructor(e=new Dr,t=new Dr,r=new Dr,o=new Dr,l=new Dr,d=new Dr){this.planes=[e,t,r,o,l,d]}set(e,t,r,o,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(l),u[5].copy(d),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=nr){const r=this.planes,o=e.elements,l=o[0],d=o[1],u=o[2],h=o[3],g=o[4],x=o[5],_=o[6],y=o[7],M=o[8],w=o[9],b=o[10],S=o[11],m=o[12],L=o[13],C=o[14],T=o[15];if(r[0].setComponents(h-l,y-g,S-M,T-m).normalize(),r[1].setComponents(h+l,y+g,S+M,T+m).normalize(),r[2].setComponents(h+d,y+x,S+w,T+L).normalize(),r[3].setComponents(h-d,y-x,S-w,T-L).normalize(),r[4].setComponents(h-u,y-_,S-b,T-C).normalize(),t===nr)r[5].setComponents(h+u,y+_,S+b,T+C).normalize();else if(t===vc)r[5].setComponents(u,_,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Kl.x=o.normal.x>0?e.max.x:e.min.x,Kl.y=o.normal.y>0?e.max.y:e.min.y,Kl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qg(){let s=null,e=!1,t=null,r=null;function o(l,d){t(l,d),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function _1(s){const e=new WeakMap;function t(u,h){const g=u.array,x=u.usage,_=g.byteLength,y=s.createBuffer();s.bindBuffer(h,y),s.bufferData(h,g,x),u.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(g instanceof Uint16Array)u.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:y,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:u.version,size:_}}function r(u,h,g){const x=h.array,_=h.updateRanges;if(s.bindBuffer(g,u),_.length===0)s.bufferSubData(g,0,x);else{_.sort((M,w)=>M.start-w.start);let y=0;for(let M=1;M<_.length;M++){const w=_[y],b=_[M];b.start<=w.start+w.count+1?w.count=Math.max(w.count,b.start+b.count-w.start):(++y,_[y]=b)}_.length=y+1;for(let M=0,w=_.length;M<w;M++){const b=_[M];s.bufferSubData(g,b.start*x.BYTES_PER_ELEMENT,x,b.start,b.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const h=e.get(u);h&&(s.deleteBuffer(h.buffer),e.delete(u))}function d(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const x=e.get(u);(!x||x.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const g=e.get(u);if(g===void 0)e.set(u,t(u,h));else if(g.version<u.version){if(g.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,u,h),g.version=u.version}}return{get:o,remove:l,update:d}}class ps extends An{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,d=t/2,u=Math.floor(r),h=Math.floor(o),g=u+1,x=h+1,_=e/u,y=t/h,M=[],w=[],b=[],S=[];for(let m=0;m<x;m++){const L=m*y-d;for(let C=0;C<g;C++){const T=C*_-l;w.push(T,-L,0),b.push(0,0,1),S.push(C/u),S.push(1-m/h)}}for(let m=0;m<h;m++)for(let L=0;L<u;L++){const C=L+g*m,T=L+g*(m+1),B=L+1+g*(m+1),O=L+1+g*m;M.push(C,T,O),M.push(T,B,O)}this.setIndex(M),this.setAttribute("position",new nn(w,3)),this.setAttribute("normal",new nn(b,3)),this.setAttribute("uv",new nn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.widthSegments,e.heightSegments)}}var y1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S1=`#ifdef USE_ALPHAHASH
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
#endif`,M1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,A1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
#endif`,R1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,I1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V1=`#define PI 3.141592653589793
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
} // validated`,G1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,Q1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,eS=`#ifdef USE_ENVMAP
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
#endif`,tS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nS=`#ifdef USE_ENVMAP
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
#endif`,iS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aS=`#ifdef USE_GRADIENTMAP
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
}`,lS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dS=`uniform bool receiveShadow;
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
#endif`,hS=`#ifdef USE_ENVMAP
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
#endif`,fS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xS=`PhysicalMaterial material;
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
#endif`,vS=`struct PhysicalMaterial {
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
}`,_S=`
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
#endif`,yS=`#if defined( RE_IndirectDiffuse )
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,MS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,TS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,AS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,RS=`#if defined( USE_POINTS_UV )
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
#endif`,NS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,PS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,DS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,OS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,FS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,HS=`#ifdef USE_NORMALMAP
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
#endif`,VS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,GS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,WS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,XS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _M=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yM=`uniform sampler2D t2D;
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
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
}`,TM=`#if DEPTH_PACKING == 3200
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
}`,AM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`uniform float scale;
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,kM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,BM=`#define NORMAL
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
}`,jM=`#define PHONG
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
}`,HM=`#define PHONG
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
}`,VM=`#define STANDARD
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
}`,GM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,XM=`#define TOON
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
}`,YM=`uniform float size;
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
}`,$M=`uniform vec3 diffuse;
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
}`,qM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,ZM=`uniform float rotation;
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
}`,JM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:y1,alphahash_pars_fragment:S1,alphamap_fragment:M1,alphamap_pars_fragment:E1,alphatest_fragment:w1,alphatest_pars_fragment:b1,aomap_fragment:T1,aomap_pars_fragment:A1,batching_pars_vertex:C1,batching_vertex:R1,begin_vertex:N1,beginnormal_vertex:P1,bsdfs:L1,iridescence_fragment:D1,bumpmap_pars_fragment:I1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:F1,color_fragment:z1,color_pars_fragment:B1,color_pars_vertex:j1,color_vertex:H1,common:V1,cube_uv_reflection_fragment:G1,defaultnormal_vertex:W1,displacementmap_pars_vertex:X1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:q1,colorspace_fragment:K1,colorspace_pars_fragment:Z1,envmap_fragment:J1,envmap_common_pars_fragment:Q1,envmap_pars_fragment:eS,envmap_pars_vertex:tS,envmap_physical_pars_fragment:hS,envmap_vertex:nS,fog_vertex:iS,fog_pars_vertex:rS,fog_fragment:sS,fog_pars_fragment:oS,gradientmap_pars_fragment:aS,lightmap_pars_fragment:lS,lights_lambert_fragment:cS,lights_lambert_pars_fragment:uS,lights_pars_begin:dS,lights_toon_fragment:fS,lights_toon_pars_fragment:pS,lights_phong_fragment:mS,lights_phong_pars_fragment:gS,lights_physical_fragment:xS,lights_physical_pars_fragment:vS,lights_fragment_begin:_S,lights_fragment_maps:yS,lights_fragment_end:SS,logdepthbuf_fragment:MS,logdepthbuf_pars_fragment:ES,logdepthbuf_pars_vertex:wS,logdepthbuf_vertex:bS,map_fragment:TS,map_pars_fragment:AS,map_particle_fragment:CS,map_particle_pars_fragment:RS,metalnessmap_fragment:NS,metalnessmap_pars_fragment:PS,morphinstance_vertex:LS,morphcolor_vertex:DS,morphnormal_vertex:IS,morphtarget_pars_vertex:US,morphtarget_vertex:OS,normal_fragment_begin:kS,normal_fragment_maps:FS,normal_pars_fragment:zS,normal_pars_vertex:BS,normal_vertex:jS,normalmap_pars_fragment:HS,clearcoat_normal_fragment_begin:VS,clearcoat_normal_fragment_maps:GS,clearcoat_pars_fragment:WS,iridescence_pars_fragment:XS,opaque_fragment:YS,packing:$S,premultiplied_alpha_fragment:qS,project_vertex:KS,dithering_fragment:ZS,dithering_pars_fragment:JS,roughnessmap_fragment:QS,roughnessmap_pars_fragment:eM,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:nM,shadowmap_vertex:iM,shadowmask_pars_fragment:rM,skinbase_vertex:sM,skinning_pars_vertex:oM,skinning_vertex:aM,skinnormal_vertex:lM,specularmap_fragment:cM,specularmap_pars_fragment:uM,tonemapping_fragment:dM,tonemapping_pars_fragment:hM,transmission_fragment:fM,transmission_pars_fragment:pM,uv_pars_fragment:mM,uv_pars_vertex:gM,uv_vertex:xM,worldpos_vertex:vM,background_vert:_M,background_frag:yM,backgroundCube_vert:SM,backgroundCube_frag:MM,cube_vert:EM,cube_frag:wM,depth_vert:bM,depth_frag:TM,distanceRGBA_vert:AM,distanceRGBA_frag:CM,equirect_vert:RM,equirect_frag:NM,linedashed_vert:PM,linedashed_frag:LM,meshbasic_vert:DM,meshbasic_frag:IM,meshlambert_vert:UM,meshlambert_frag:OM,meshmatcap_vert:kM,meshmatcap_frag:FM,meshnormal_vert:zM,meshnormal_frag:BM,meshphong_vert:jM,meshphong_frag:HM,meshphysical_vert:VM,meshphysical_frag:GM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:YM,points_frag:$M,shadow_vert:qM,shadow_frag:KM,sprite_vert:ZM,sprite_frag:JM},Ie={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Dn([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Dn([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Dn([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Dn([Ie.lights,Ie.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Pi.physical={uniforms:Dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Zl={r:0,b:0,g:0},rs=new Ui,QM=new Bt;function eE(s,e,t,r,o,l,d){const u=new _t(0);let h=l===!0?0:1,g,x,_=null,y=0,M=null;function w(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?t:e).get(C)),C}function b(L){let C=!1;const T=w(L);T===null?m(u,h):T&&T.isColor&&(m(T,1),C=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(L,C){const T=w(C);T&&(T.isCubeTexture||T.mapping===bc)?(x===void 0&&(x=new vt(new Gt(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:_o(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(B,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),rs.copy(C.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),x.material.uniforms.envMap.value=T,x.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(QM.makeRotationFromEuler(rs)),x.material.toneMapped=At.getTransfer(T.colorSpace)!==Ut,(_!==T||y!==T.version||M!==s.toneMapping)&&(x.material.needsUpdate=!0,_=T,y=T.version,M=s.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):T&&T.isTexture&&(g===void 0&&(g=new vt(new ps(2,2),new zr({name:"BackgroundMaterial",uniforms:_o(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=T,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.toneMapped=At.getTransfer(T.colorSpace)!==Ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),g.material.uniforms.uvTransform.value.copy(T.matrix),(_!==T||y!==T.version||M!==s.toneMapping)&&(g.material.needsUpdate=!0,_=T,y=T.version,M=s.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function m(L,C){L.getRGB(Zl,Xg(s)),r.buffers.color.setClear(Zl.r,Zl.g,Zl.b,C,d)}return{getClearColor:function(){return u},setClearColor:function(L,C=1){u.set(L),h=C,m(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,m(u,h)},render:b,addToRenderList:S}}function tE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let l=o,d=!1;function u(E,z,Q,$,ae){let K=!1;const oe=_($,Q,z);l!==oe&&(l=oe,g(l.object)),K=M(E,$,Q,ae),K&&w(E,$,Q,ae),ae!==null&&e.update(ae,s.ELEMENT_ARRAY_BUFFER),(K||d)&&(d=!1,T(E,z,Q,$),ae!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function h(){return s.createVertexArray()}function g(E){return s.bindVertexArray(E)}function x(E){return s.deleteVertexArray(E)}function _(E,z,Q){const $=Q.wireframe===!0;let ae=r[E.id];ae===void 0&&(ae={},r[E.id]=ae);let K=ae[z.id];K===void 0&&(K={},ae[z.id]=K);let oe=K[$];return oe===void 0&&(oe=y(h()),K[$]=oe),oe}function y(E){const z=[],Q=[],$=[];for(let ae=0;ae<t;ae++)z[ae]=0,Q[ae]=0,$[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Q,attributeDivisors:$,object:E,attributes:{},index:null}}function M(E,z,Q,$){const ae=l.attributes,K=z.attributes;let oe=0;const ue=Q.getAttributes();for(const H in ue)if(ue[H].location>=0){const le=ae[H];let F=K[H];if(F===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(F=E.instanceColor)),le===void 0||le.attribute!==F||F&&le.data!==F.data)return!0;oe++}return l.attributesNum!==oe||l.index!==$}function w(E,z,Q,$){const ae={},K=z.attributes;let oe=0;const ue=Q.getAttributes();for(const H in ue)if(ue[H].location>=0){let le=K[H];le===void 0&&(H==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),H==="instanceColor"&&E.instanceColor&&(le=E.instanceColor));const F={};F.attribute=le,le&&le.data&&(F.data=le.data),ae[H]=F,oe++}l.attributes=ae,l.attributesNum=oe,l.index=$}function b(){const E=l.newAttributes;for(let z=0,Q=E.length;z<Q;z++)E[z]=0}function S(E){m(E,0)}function m(E,z){const Q=l.newAttributes,$=l.enabledAttributes,ae=l.attributeDivisors;Q[E]=1,$[E]===0&&(s.enableVertexAttribArray(E),$[E]=1),ae[E]!==z&&(s.vertexAttribDivisor(E,z),ae[E]=z)}function L(){const E=l.newAttributes,z=l.enabledAttributes;for(let Q=0,$=z.length;Q<$;Q++)z[Q]!==E[Q]&&(s.disableVertexAttribArray(Q),z[Q]=0)}function C(E,z,Q,$,ae,K,oe){oe===!0?s.vertexAttribIPointer(E,z,Q,ae,K):s.vertexAttribPointer(E,z,Q,$,ae,K)}function T(E,z,Q,$){b();const ae=$.attributes,K=Q.getAttributes(),oe=z.defaultAttributeValues;for(const ue in K){const H=K[ue];if(H.location>=0){let de=ae[ue];if(de===void 0&&(ue==="instanceMatrix"&&E.instanceMatrix&&(de=E.instanceMatrix),ue==="instanceColor"&&E.instanceColor&&(de=E.instanceColor)),de!==void 0){const le=de.normalized,F=de.itemSize,te=e.get(de);if(te===void 0)continue;const Ce=te.buffer,Z=te.type,he=te.bytesPerElement,ge=Z===s.INT||Z===s.UNSIGNED_INT||de.gpuType===Zh;if(de.isInterleavedBufferAttribute){const fe=de.data,Ae=fe.stride,be=de.offset;if(fe.isInstancedInterleavedBuffer){for(let We=0;We<H.locationSize;We++)m(H.location+We,fe.meshPerAttribute);E.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let We=0;We<H.locationSize;We++)S(H.location+We);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let We=0;We<H.locationSize;We++)C(H.location+We,F/H.locationSize,Z,le,Ae*he,(be+F/H.locationSize*We)*he,ge)}else{if(de.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe,de.meshPerAttribute);E.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let fe=0;fe<H.locationSize;fe++)S(H.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let fe=0;fe<H.locationSize;fe++)C(H.location+fe,F/H.locationSize,Z,le,F*he,F/H.locationSize*fe*he,ge)}}else if(oe!==void 0){const le=oe[ue];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(H.location,le);break;case 3:s.vertexAttrib3fv(H.location,le);break;case 4:s.vertexAttrib4fv(H.location,le);break;default:s.vertexAttrib1fv(H.location,le)}}}}L()}function B(){D();for(const E in r){const z=r[E];for(const Q in z){const $=z[Q];for(const ae in $)x($[ae].object),delete $[ae];delete z[Q]}delete r[E]}}function O(E){if(r[E.id]===void 0)return;const z=r[E.id];for(const Q in z){const $=z[Q];for(const ae in $)x($[ae].object),delete $[ae];delete z[Q]}delete r[E.id]}function I(E){for(const z in r){const Q=r[z];if(Q[E.id]===void 0)continue;const $=Q[E.id];for(const ae in $)x($[ae].object),delete $[ae];delete Q[E.id]}}function D(){N(),d=!0,l!==o&&(l=o,g(l.object))}function N(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:D,resetDefaultState:N,dispose:B,releaseStatesOfGeometry:O,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:S,disableUnusedAttributes:L}}function nE(s,e,t){let r;function o(g){r=g}function l(g,x){s.drawArrays(r,g,x),t.update(x,r,1)}function d(g,x,_){_!==0&&(s.drawArraysInstanced(r,g,x,_),t.update(x,r,_))}function u(g,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,x,0,_);let M=0;for(let w=0;w<_;w++)M+=x[w];t.update(M,r,1)}function h(g,x,_,y){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let w=0;w<g.length;w++)d(g[w],x[w],y[w]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,x,0,y,0,_);let w=0;for(let b=0;b<_;b++)w+=x[b]*y[b];t.update(w,r,1)}}this.setMode=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function iE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(I){return!(I!==Mi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(I){const D=I===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==sr&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==tr&&!D)}function h(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const x=h(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const _=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=w>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:d,textureTypeReadable:u,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:w,maxTextureSize:b,maxCubemapSize:S,maxAttributes:m,maxVertexUniforms:L,maxVaryings:C,maxFragmentUniforms:T,vertexTextures:B,maxSamples:O}}function rE(s){const e=this;let t=null,r=0,o=!1,l=!1;const d=new Dr,u=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const M=_.length!==0||y||r!==0||o;return o=y,r=_.length,M},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,y){t=x(_,y,0)},this.setState=function(_,y,M){const w=_.clippingPlanes,b=_.clipIntersection,S=_.clipShadows,m=s.get(_);if(!o||w===null||w.length===0||l&&!S)l?x(null):g();else{const L=l?0:r,C=L*4;let T=m.clippingState||null;h.value=T,T=x(w,y,C,M);for(let B=0;B!==C;++B)T[B]=t[B];m.clippingState=T,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=L}};function g(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(_,y,M,w){const b=_!==null?_.length:0;let S=null;if(b!==0){if(S=h.value,w!==!0||S===null){const m=M+b*4,L=y.matrixWorldInverse;u.getNormalMatrix(L),(S===null||S.length<m)&&(S=new Float32Array(m));for(let C=0,T=M;C!==b;++C,T+=4)d.copy(_[C]).applyMatrix4(L,u),d.normal.toArray(S,T),S[T+3]=d.constant}h.value=S,h.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,S}}function sE(s){let e=new WeakMap;function t(d,u){return u===ah?d.mapping=mo:u===lh&&(d.mapping=go),d}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===ah||u===lh)if(e.has(d)){const h=e.get(d).texture;return t(h,d.mapping)}else{const h=d.image;if(h&&h.height>0){const g=new g1(h.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",o),t(g.texture,d.mapping)}else return null}}return d}function o(d){const u=d.target;u.removeEventListener("dispose",o);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Kg extends Yg{constructor(e=-1,t=1,r=1,o=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,d=r+e,u=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,d=l+g*this.view.width,u-=x*this.view.offsetY,h=u-x*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,y0=[.125,.215,.35,.446,.526,.582],ls=20,Od=new Kg,S0=new _t;let kd=null,Fd=0,zd=0,Bd=!1;const os=(1+Math.sqrt(5))/2,to=1/os,M0=[new V(-os,to,0),new V(os,to,0),new V(-to,0,os),new V(to,0,os),new V(0,os,-to),new V(0,os,to),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class E0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){kd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Fd,zd),this._renderer.xr.enabled=Bd,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ba,format:Mi,colorSpace:So,depthBuffer:!1},o=w0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=oE(l)),this._blurMaterial=aE(l,e,t)}return o}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Od)}_sceneToCubeUV(e,t,r,o){const u=new li(90,1,t,r),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,_=x.autoClear,y=x.toneMapping;x.getClearColor(S0),x.toneMapping=Or,x.autoClear=!1;const M=new kr({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),w=new vt(new Gt,M);let b=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,b=!0):(M.color.copy(S0),b=!0);for(let m=0;m<6;m++){const L=m%3;L===0?(u.up.set(0,h[m],0),u.lookAt(g[m],0,0)):L===1?(u.up.set(0,0,h[m]),u.lookAt(0,g[m],0)):(u.up.set(0,h[m],0),u.lookAt(0,0,g[m]));const C=this._cubeSize;Jl(o,L*C,m>2?C:0,C,C),x.setRenderTarget(o),b&&x.render(w,u),x.render(e,u)}w.geometry.dispose(),w.material.dispose(),x.toneMapping=y,x.autoClear=_,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===mo||e.mapping===go;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());const l=o?this._cubemapMaterial:this._equirectMaterial,d=new vt(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const h=this._cubeSize;Jl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(d,Od)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=M0[(o-l-1)%M0.length];this._blur(e,l-1,l,d,u)}t.autoClear=r}_blur(e,t,r,o,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,t,r,o,"latitudinal",l),this._halfBlur(d,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,d,u){const h=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,_=new vt(this._lodPlanes[o],g),y=g.uniforms,M=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*ls-1),b=l/w,S=isFinite(l)?1+Math.floor(x*b):ls;S>ls&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${ls}`);const m=[];let L=0;for(let I=0;I<ls;++I){const D=I/b,N=Math.exp(-D*D/2);m.push(N),I===0?L+=N:I<S&&(L+=2*N)}for(let I=0;I<m.length;I++)m[I]=m[I]/L;y.envMap.value=e.texture,y.samples.value=S,y.weights.value=m,y.latitudinal.value=d==="latitudinal",u&&(y.poleAxis.value=u);const{_lodMax:C}=this;y.dTheta.value=w,y.mipInt.value=C-r;const T=this._sizeLods[o],B=3*T*(o>C-ao?o-C+ao:0),O=4*(this._cubeSize-T);Jl(t,B,O,3*T,2*T),h.setRenderTarget(t),h.render(_,Od)}}function oE(s){const e=[],t=[],r=[];let o=s;const l=s-ao+1+y0.length;for(let d=0;d<l;d++){const u=Math.pow(2,o);t.push(u);let h=1/u;d>s-ao?h=y0[d-s+ao-1]:d===0&&(h=0),r.push(h);const g=1/(u-2),x=-g,_=1+g,y=[x,x,_,x,_,_,x,x,_,_,x,_],M=6,w=6,b=3,S=2,m=1,L=new Float32Array(b*w*M),C=new Float32Array(S*w*M),T=new Float32Array(m*w*M);for(let O=0;O<M;O++){const I=O%3*2/3-1,D=O>2?0:-1,N=[I,D,0,I+2/3,D,0,I+2/3,D+1,0,I,D,0,I+2/3,D+1,0,I,D+1,0];L.set(N,b*w*O),C.set(y,S*w*O);const E=[O,O,O,O,O,O];T.set(E,m*w*O)}const B=new An;B.setAttribute("position",new wi(L,b)),B.setAttribute("uv",new wi(C,S)),B.setAttribute("faceIndex",new wi(T,m)),e.push(B),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function w0(s,e,t){const r=new hs(s,e,t);return r.texture.mapping=bc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Jl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function aE(s,e,t){const r=new Float32Array(ls),o=new V(0,1,0);return new zr({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:of(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function b0(){return new zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function T0(){return new zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function lE(s){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const h=u.mapping,g=h===ah||h===lh,x=h===mo||h===go;if(g||x){let _=e.get(u);const y=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return t===null&&(t=new E0(s)),_=g?t.fromEquirectangular(u,_):t.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{const M=u.image;return g&&M&&M.height>0||x&&M&&o(M)?(t===null&&(t=new E0(s)),_=g?t.fromEquirectangular(u):t.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",l),_.texture):null}}}return u}function o(u){let h=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&h++;return h===g}function l(u){const h=u.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function d(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:d}}function cE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ca("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function uE(s,e,t,r){const o={},l=new WeakMap;function d(_){const y=_.target;y.index!==null&&e.remove(y.index);for(const w in y.attributes)e.remove(y.attributes[w]);for(const w in y.morphAttributes){const b=y.morphAttributes[w];for(let S=0,m=b.length;S<m;S++)e.remove(b[S])}y.removeEventListener("dispose",d),delete o[y.id];const M=l.get(y);M&&(e.remove(M),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function u(_,y){return o[y.id]===!0||(y.addEventListener("dispose",d),o[y.id]=!0,t.memory.geometries++),y}function h(_){const y=_.attributes;for(const w in y)e.update(y[w],s.ARRAY_BUFFER);const M=_.morphAttributes;for(const w in M){const b=M[w];for(let S=0,m=b.length;S<m;S++)e.update(b[S],s.ARRAY_BUFFER)}}function g(_){const y=[],M=_.index,w=_.attributes.position;let b=0;if(M!==null){const L=M.array;b=M.version;for(let C=0,T=L.length;C<T;C+=3){const B=L[C+0],O=L[C+1],I=L[C+2];y.push(B,O,O,I,I,B)}}else if(w!==void 0){const L=w.array;b=w.version;for(let C=0,T=L.length/3-1;C<T;C+=3){const B=C+0,O=C+1,I=C+2;y.push(B,O,O,I,I,B)}}else return;const S=new(Bg(y)?Wg:Gg)(y,1);S.version=b;const m=l.get(_);m&&e.remove(m),l.set(_,S)}function x(_){const y=l.get(_);if(y){const M=_.index;M!==null&&y.version<M.version&&g(_)}else g(_);return l.get(_)}return{get:u,update:h,getWireframeAttribute:x}}function dE(s,e,t){let r;function o(y){r=y}let l,d;function u(y){l=y.type,d=y.bytesPerElement}function h(y,M){s.drawElements(r,M,l,y*d),t.update(M,r,1)}function g(y,M,w){w!==0&&(s.drawElementsInstanced(r,M,l,y*d,w),t.update(M,r,w))}function x(y,M,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,l,y,0,w);let S=0;for(let m=0;m<w;m++)S+=M[m];t.update(S,r,1)}function _(y,M,w,b){if(w===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let m=0;m<y.length;m++)g(y[m]/d,M[m],b[m]);else{S.multiDrawElementsInstancedWEBGL(r,M,0,l,y,0,b,0,w);let m=0;for(let L=0;L<w;L++)m+=M[L]*b[L];t.update(m,r,1)}}this.setMode=o,this.setIndex=u,this.render=h,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=_}function hE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,d,u){switch(t.calls++,d){case s.TRIANGLES:t.triangles+=u*(l/3);break;case s.LINES:t.lines+=u*(l/2);break;case s.LINE_STRIP:t.lines+=u*(l-1);break;case s.LINE_LOOP:t.lines+=u*l;break;case s.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function fE(s,e,t){const r=new WeakMap,o=new Jt;function l(d,u,h){const g=d.morphTargetInfluences,x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=x!==void 0?x.length:0;let y=r.get(u);if(y===void 0||y.count!==_){let E=function(){D.dispose(),r.delete(u),u.removeEventListener("dispose",E)};var M=E;y!==void 0&&y.texture.dispose();const w=u.morphAttributes.position!==void 0,b=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,m=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],C=u.morphAttributes.color||[];let T=0;w===!0&&(T=1),b===!0&&(T=2),S===!0&&(T=3);let B=u.attributes.position.count*T,O=1;B>e.maxTextureSize&&(O=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const I=new Float32Array(B*O*4*_),D=new Hg(I,B,O,_);D.type=tr,D.needsUpdate=!0;const N=T*4;for(let z=0;z<_;z++){const Q=m[z],$=L[z],ae=C[z],K=B*O*4*z;for(let oe=0;oe<Q.count;oe++){const ue=oe*N;w===!0&&(o.fromBufferAttribute(Q,oe),I[K+ue+0]=o.x,I[K+ue+1]=o.y,I[K+ue+2]=o.z,I[K+ue+3]=0),b===!0&&(o.fromBufferAttribute($,oe),I[K+ue+4]=o.x,I[K+ue+5]=o.y,I[K+ue+6]=o.z,I[K+ue+7]=0),S===!0&&(o.fromBufferAttribute(ae,oe),I[K+ue+8]=o.x,I[K+ue+9]=o.y,I[K+ue+10]=o.z,I[K+ue+11]=ae.itemSize===4?o.w:1)}}y={count:_,texture:D,size:new Pe(B,O)},r.set(u,y),u.addEventListener("dispose",E)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",d.morphTexture,t);else{let w=0;for(let S=0;S<g.length;S++)w+=g[S];const b=u.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",b),h.getUniforms().setValue(s,"morphTargetInfluences",g)}h.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function pE(s,e,t,r){let o=new WeakMap;function l(h){const g=r.render.frame,x=h.geometry,_=e.get(h,x);if(o.get(_)!==g&&(e.update(_),o.set(_,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),o.get(h)!==g&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,g))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==g&&(y.update(),o.set(y,g))}return _}function d(){o=new WeakMap}function u(h){const g=h.target;g.removeEventListener("dispose",u),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:d}}class Zg extends In{constructor(e,t,r,o,l,d,u,h,g,x=ho){if(x!==ho&&x!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===ho&&(r=ds),r===void 0&&x===vo&&(r=xo),super(null,o,l,d,u,h,x,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Ei,this.minFilter=h!==void 0?h:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Jg=new In,A0=new Zg(1,1),Qg=new Hg,ex=new e1,tx=new $g,C0=[],R0=[],N0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function Mo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=C0[o];if(l===void 0&&(l=new Float32Array(o),C0[o]=l),e!==0){r.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=t,s[d].toArray(l,u)}return l}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Rc(s,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function mE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function gE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function xE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function vE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function _E(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;L0.set(r),s.uniformMatrix2fv(this.addr,!1,L0),dn(t,r)}}function yE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;P0.set(r),s.uniformMatrix3fv(this.addr,!1,P0),dn(t,r)}}function SE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;N0.set(r),s.uniformMatrix4fv(this.addr,!1,N0),dn(t,r)}}function ME(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function TE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function AE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function CE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function RE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function NE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(A0.compareFunction=zg,l=A0):l=Jg,t.setTexture2D(e||l,o)}function PE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ex,o)}function LE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||tx,o)}function DE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Qg,o)}function IE(s){switch(s){case 5126:return mE;case 35664:return gE;case 35665:return xE;case 35666:return vE;case 35674:return _E;case 35675:return yE;case 35676:return SE;case 5124:case 35670:return ME;case 35667:case 35671:return EE;case 35668:case 35672:return wE;case 35669:case 35673:return bE;case 5125:return TE;case 36294:return AE;case 36295:return CE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return NE;case 35679:case 36299:case 36307:return PE;case 35680:case 36300:case 36308:case 36293:return LE;case 36289:case 36303:case 36311:case 36292:return DE}}function UE(s,e){s.uniform1fv(this.addr,e)}function OE(s,e){const t=Mo(e,this.size,2);s.uniform2fv(this.addr,t)}function kE(s,e){const t=Mo(e,this.size,3);s.uniform3fv(this.addr,t)}function FE(s,e){const t=Mo(e,this.size,4);s.uniform4fv(this.addr,t)}function zE(s,e){const t=Mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function BE(s,e){const t=Mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function jE(s,e){const t=Mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function HE(s,e){s.uniform1iv(this.addr,e)}function VE(s,e){s.uniform2iv(this.addr,e)}function GE(s,e){s.uniform3iv(this.addr,e)}function WE(s,e){s.uniform4iv(this.addr,e)}function XE(s,e){s.uniform1uiv(this.addr,e)}function YE(s,e){s.uniform2uiv(this.addr,e)}function $E(s,e){s.uniform3uiv(this.addr,e)}function qE(s,e){s.uniform4uiv(this.addr,e)}function KE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture2D(e[d]||Jg,l[d])}function ZE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture3D(e[d]||ex,l[d])}function JE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTextureCube(e[d]||tx,l[d])}function QE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let d=0;d!==o;++d)t.setTexture2DArray(e[d]||Qg,l[d])}function ew(s){switch(s){case 5126:return UE;case 35664:return OE;case 35665:return kE;case 35666:return FE;case 35674:return zE;case 35675:return BE;case 35676:return jE;case 5124:case 35670:return HE;case 35667:case 35671:return VE;case 35668:case 35672:return GE;case 35669:case 35673:return WE;case 5125:return XE;case 36294:return YE;case 36295:return $E;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return QE}}class tw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=IE(t.type)}}class nw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ew(t.type)}}class iw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,d=o.length;l!==d;++l){const u=o[l];u.setValue(e,t[u.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function D0(s,e){s.seq.push(e),s.map[e.id]=e}function rw(s,e,t){const r=s.name,o=r.length;for(jd.lastIndex=0;;){const l=jd.exec(r),d=jd.lastIndex;let u=l[1];const h=l[2]==="]",g=l[3];if(h&&(u=u|0),g===void 0||g==="["&&d+2===o){D0(t,g===void 0?new tw(u,s,e):new nw(u,s,e));break}else{let _=t.map[u];_===void 0&&(_=new iw(u),D0(t,_)),t=_}}}class mc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),d=e.getUniformLocation(t,l.name);rw(l,d,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,d=t.length;l!==d;++l){const u=t[l],h=r[u.id];h.needsUpdate!==!1&&u.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const d=e[o];d.id in t&&r.push(d)}return r}}function I0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const sw=37297;let ow=0;function aw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let d=o;d<l;d++){const u=d+1;r.push(`${u===e?">":" "} ${u}: ${t[d]}`)}return r.join(`
`)}const U0=new ft;function lw(s){At._getMatrix(U0,At.workingColorSpace,s);const e=`mat3( ${U0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Tc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function O0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const d=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+aw(s.getShaderSource(e),d)}else return o}function cw(s,e){const t=lw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uw(s,e){let t;switch(e){case Ay:t="Linear";break;case Cy:t="Reinhard";break;case Ry:t="Cineon";break;case Tg:t="ACESFilmic";break;case Py:t="AgX";break;case Ly:t="Neutral";break;case Ny:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new V;function dw(){At.getLuminanceCoefficients(Ql);const s=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function fw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function pw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),d=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),t[d]={type:l.type,location:s.getAttribLocation(e,d),locationSize:u}}return t}function ua(s){return s!==""}function k0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mw=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(mw,xw)}const gw=new Map;function xw(s,e){let t=mt[e];if(t===void 0){const r=gw.get(e);if(r!==void 0)t=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}const vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(vw,_w)}function _w(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function B0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function yw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Sw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function Ew(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bg:e="ENVMAP_BLENDING_MULTIPLY";break;case by:e="ENVMAP_BLENDING_MIX";break;case Ty:e="ENVMAP_BLENDING_ADD";break}return e}function ww(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function bw(s,e,t,r){const o=s.getContext(),l=t.defines;let d=t.vertexShader,u=t.fragmentShader;const h=yw(t),g=Sw(t),x=Mw(t),_=Ew(t),y=ww(t),M=hw(t),w=fw(l),b=o.createProgram();let S,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ua).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(S=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?mt.tonemapping_pars_fragment:"",t.toneMapping!==Or?uw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,cw("linearToOutputTexel",t.outputColorSpace),dw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),d=zh(d),d=k0(d,t),d=F0(d,t),u=zh(u),u=k0(u,t),u=F0(u,t),d=z0(d),u=z0(u),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=L+S+d,T=L+m+u,B=I0(o,o.VERTEX_SHADER,C),O=I0(o,o.FRAGMENT_SHADER,T);o.attachShader(b,B),o.attachShader(b,O),t.index0AttributeName!==void 0?o.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(b,0,"position"),o.linkProgram(b);function I(z){if(s.debug.checkShaderErrors){const Q=o.getProgramInfoLog(b).trim(),$=o.getShaderInfoLog(B).trim(),ae=o.getShaderInfoLog(O).trim();let K=!0,oe=!0;if(o.getProgramParameter(b,o.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,b,B,O);else{const ue=O0(o,B,"vertex"),H=O0(o,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(b,o.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+Q+`
`+ue+`
`+H)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):($===""||ae==="")&&(oe=!1);oe&&(z.diagnostics={runnable:K,programLog:Q,vertexShader:{log:$,prefix:S},fragmentShader:{log:ae,prefix:m}})}o.deleteShader(B),o.deleteShader(O),D=new mc(o,b),N=pw(o,b)}let D;this.getUniforms=function(){return D===void 0&&I(this),D};let N;this.getAttributes=function(){return N===void 0&&I(this),N};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(b,sw)),E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ow++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=B,this.fragmentShader=O,this}let Tw=0;class Aw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Cw(e),t.set(e,r)),r}}class Cw{constructor(e){this.id=Tw++,this.code=e,this.usedTimes=0}}function Rw(s,e,t,r,o,l,d){const u=new rf,h=new Aw,g=new Set,x=[],_=o.logarithmicDepthBuffer,y=o.vertexTextures;let M=o.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(N){return g.add(N),N===0?"uv":`uv${N}`}function S(N,E,z,Q,$){const ae=Q.fog,K=$.geometry,oe=N.isMeshStandardMaterial?Q.environment:null,ue=(N.isMeshStandardMaterial?t:e).get(N.envMap||oe),H=ue&&ue.mapping===bc?ue.image.height:null,de=w[N.type];N.precision!==null&&(M=o.getMaxPrecision(N.precision),M!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",M,"instead."));const le=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,F=le!==void 0?le.length:0;let te=0;K.morphAttributes.position!==void 0&&(te=1),K.morphAttributes.normal!==void 0&&(te=2),K.morphAttributes.color!==void 0&&(te=3);let Ce,Z,he,ge;if(de){const bt=Pi[de];Ce=bt.vertexShader,Z=bt.fragmentShader}else Ce=N.vertexShader,Z=N.fragmentShader,h.update(N),he=h.getVertexShaderID(N),ge=h.getFragmentShaderID(N);const fe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),be=$.isInstancedMesh===!0,We=$.isBatchedMesh===!0,wt=!!N.map,gt=!!N.matcap,Lt=!!ue,X=!!N.aoMap,qt=!!N.lightMap,pt=!!N.bumpMap,ht=!!N.normalMap,et=!!N.displacementMap,Dt=!!N.emissiveMap,Je=!!N.metalnessMap,U=!!N.roughnessMap,R=N.anisotropy>0,ne=N.clearcoat>0,xe=N.dispersion>0,_e=N.iridescence>0,pe=N.sheen>0,Xe=N.transmission>0,Le=R&&!!N.anisotropyMap,Fe=ne&&!!N.clearcoatMap,xt=ne&&!!N.clearcoatNormalMap,Me=ne&&!!N.clearcoatRoughnessMap,Be=_e&&!!N.iridescenceMap,it=_e&&!!N.iridescenceThicknessMap,st=pe&&!!N.sheenColorMap,je=pe&&!!N.sheenRoughnessMap,yt=!!N.specularMap,ct=!!N.specularColorMap,Pt=!!N.specularIntensityMap,W=Xe&&!!N.transmissionMap,De=Xe&&!!N.thicknessMap,ce=!!N.gradientMap,me=!!N.alphaMap,Oe=N.alphaTest>0,Ue=!!N.alphaHash,ut=!!N.extensions;let jt=Or;N.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(jt=s.toneMapping);const rn={shaderID:de,shaderType:N.type,shaderName:N.name,vertexShader:Ce,fragmentShader:Z,defines:N.defines,customVertexShaderID:he,customFragmentShaderID:ge,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:M,batching:We,batchingColor:We&&$._colorsTexture!==null,instancing:be,instancingColor:be&&$.instanceColor!==null,instancingMorph:be&&$.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:So,alphaToCoverage:!!N.alphaToCoverage,map:wt,matcap:gt,envMap:Lt,envMapMode:Lt&&ue.mapping,envMapCubeUVHeight:H,aoMap:X,lightMap:qt,bumpMap:pt,normalMap:ht,displacementMap:y&&et,emissiveMap:Dt,normalMapObjectSpace:ht&&N.normalMapType===Oy,normalMapTangentSpace:ht&&N.normalMapType===Fg,metalnessMap:Je,roughnessMap:U,anisotropy:R,anisotropyMap:Le,clearcoat:ne,clearcoatMap:Fe,clearcoatNormalMap:xt,clearcoatRoughnessMap:Me,dispersion:xe,iridescence:_e,iridescenceMap:Be,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:st,sheenRoughnessMap:je,specularMap:yt,specularColorMap:ct,specularIntensityMap:Pt,transmission:Xe,transmissionMap:W,thicknessMap:De,gradientMap:ce,opaque:N.transparent===!1&&N.blending===uo&&N.alphaToCoverage===!1,alphaMap:me,alphaTest:Oe,alphaHash:Ue,combine:N.combine,mapUv:wt&&b(N.map.channel),aoMapUv:X&&b(N.aoMap.channel),lightMapUv:qt&&b(N.lightMap.channel),bumpMapUv:pt&&b(N.bumpMap.channel),normalMapUv:ht&&b(N.normalMap.channel),displacementMapUv:et&&b(N.displacementMap.channel),emissiveMapUv:Dt&&b(N.emissiveMap.channel),metalnessMapUv:Je&&b(N.metalnessMap.channel),roughnessMapUv:U&&b(N.roughnessMap.channel),anisotropyMapUv:Le&&b(N.anisotropyMap.channel),clearcoatMapUv:Fe&&b(N.clearcoatMap.channel),clearcoatNormalMapUv:xt&&b(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&b(N.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&b(N.iridescenceMap.channel),iridescenceThicknessMapUv:it&&b(N.iridescenceThicknessMap.channel),sheenColorMapUv:st&&b(N.sheenColorMap.channel),sheenRoughnessMapUv:je&&b(N.sheenRoughnessMap.channel),specularMapUv:yt&&b(N.specularMap.channel),specularColorMapUv:ct&&b(N.specularColorMap.channel),specularIntensityMapUv:Pt&&b(N.specularIntensityMap.channel),transmissionMapUv:W&&b(N.transmissionMap.channel),thicknessMapUv:De&&b(N.thicknessMap.channel),alphaMapUv:me&&b(N.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ht||R),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!K.attributes.uv&&(wt||me),fog:!!ae,useFog:N.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:N.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:jt,decodeVideoTexture:wt&&N.map.isVideoTexture===!0&&At.getTransfer(N.map.colorSpace)===Ut,decodeVideoTextureEmissive:Dt&&N.emissiveMap.isVideoTexture===!0&&At.getTransfer(N.emissiveMap.colorSpace)===Ut,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Zn,flipSided:N.side===Gn,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:ut&&N.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&N.extensions.multiDraw===!0||We)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return rn.vertexUv1s=g.has(1),rn.vertexUv2s=g.has(2),rn.vertexUv3s=g.has(3),g.clear(),rn}function m(N){const E=[];if(N.shaderID?E.push(N.shaderID):(E.push(N.customVertexShaderID),E.push(N.customFragmentShaderID)),N.defines!==void 0)for(const z in N.defines)E.push(z),E.push(N.defines[z]);return N.isRawShaderMaterial===!1&&(L(E,N),C(E,N),E.push(s.outputColorSpace)),E.push(N.customProgramCacheKey),E.join()}function L(N,E){N.push(E.precision),N.push(E.outputColorSpace),N.push(E.envMapMode),N.push(E.envMapCubeUVHeight),N.push(E.mapUv),N.push(E.alphaMapUv),N.push(E.lightMapUv),N.push(E.aoMapUv),N.push(E.bumpMapUv),N.push(E.normalMapUv),N.push(E.displacementMapUv),N.push(E.emissiveMapUv),N.push(E.metalnessMapUv),N.push(E.roughnessMapUv),N.push(E.anisotropyMapUv),N.push(E.clearcoatMapUv),N.push(E.clearcoatNormalMapUv),N.push(E.clearcoatRoughnessMapUv),N.push(E.iridescenceMapUv),N.push(E.iridescenceThicknessMapUv),N.push(E.sheenColorMapUv),N.push(E.sheenRoughnessMapUv),N.push(E.specularMapUv),N.push(E.specularColorMapUv),N.push(E.specularIntensityMapUv),N.push(E.transmissionMapUv),N.push(E.thicknessMapUv),N.push(E.combine),N.push(E.fogExp2),N.push(E.sizeAttenuation),N.push(E.morphTargetsCount),N.push(E.morphAttributeCount),N.push(E.numDirLights),N.push(E.numPointLights),N.push(E.numSpotLights),N.push(E.numSpotLightMaps),N.push(E.numHemiLights),N.push(E.numRectAreaLights),N.push(E.numDirLightShadows),N.push(E.numPointLightShadows),N.push(E.numSpotLightShadows),N.push(E.numSpotLightShadowsWithMaps),N.push(E.numLightProbes),N.push(E.shadowMapType),N.push(E.toneMapping),N.push(E.numClippingPlanes),N.push(E.numClipIntersection),N.push(E.depthPacking)}function C(N,E){u.disableAll(),E.supportsVertexTextures&&u.enable(0),E.instancing&&u.enable(1),E.instancingColor&&u.enable(2),E.instancingMorph&&u.enable(3),E.matcap&&u.enable(4),E.envMap&&u.enable(5),E.normalMapObjectSpace&&u.enable(6),E.normalMapTangentSpace&&u.enable(7),E.clearcoat&&u.enable(8),E.iridescence&&u.enable(9),E.alphaTest&&u.enable(10),E.vertexColors&&u.enable(11),E.vertexAlphas&&u.enable(12),E.vertexUv1s&&u.enable(13),E.vertexUv2s&&u.enable(14),E.vertexUv3s&&u.enable(15),E.vertexTangents&&u.enable(16),E.anisotropy&&u.enable(17),E.alphaHash&&u.enable(18),E.batching&&u.enable(19),E.dispersion&&u.enable(20),E.batchingColor&&u.enable(21),N.push(u.mask),u.disableAll(),E.fog&&u.enable(0),E.useFog&&u.enable(1),E.flatShading&&u.enable(2),E.logarithmicDepthBuffer&&u.enable(3),E.reverseDepthBuffer&&u.enable(4),E.skinning&&u.enable(5),E.morphTargets&&u.enable(6),E.morphNormals&&u.enable(7),E.morphColors&&u.enable(8),E.premultipliedAlpha&&u.enable(9),E.shadowMapEnabled&&u.enable(10),E.doubleSided&&u.enable(11),E.flipSided&&u.enable(12),E.useDepthPacking&&u.enable(13),E.dithering&&u.enable(14),E.transmission&&u.enable(15),E.sheen&&u.enable(16),E.opaque&&u.enable(17),E.pointsUvs&&u.enable(18),E.decodeVideoTexture&&u.enable(19),E.decodeVideoTextureEmissive&&u.enable(20),E.alphaToCoverage&&u.enable(21),N.push(u.mask)}function T(N){const E=w[N.type];let z;if(E){const Q=Pi[E];z=h1.clone(Q.uniforms)}else z=N.uniforms;return z}function B(N,E){let z;for(let Q=0,$=x.length;Q<$;Q++){const ae=x[Q];if(ae.cacheKey===E){z=ae,++z.usedTimes;break}}return z===void 0&&(z=new bw(s,E,N,l),x.push(z)),z}function O(N){if(--N.usedTimes===0){const E=x.indexOf(N);x[E]=x[x.length-1],x.pop(),N.destroy()}}function I(N){h.remove(N)}function D(){h.dispose()}return{getParameters:S,getProgramCacheKey:m,getUniforms:T,acquireProgram:B,releaseProgram:O,releaseShaderCache:I,programs:x,dispose:D}}function Nw(){let s=new WeakMap;function e(d){return s.has(d)}function t(d){let u=s.get(d);return u===void 0&&(u={},s.set(d,u)),u}function r(d){s.delete(d)}function o(d,u,h){s.get(d)[u]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Pw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function j0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function H0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function d(_,y,M,w,b,S){let m=s[e];return m===void 0?(m={id:_.id,object:_,geometry:y,material:M,groupOrder:w,renderOrder:_.renderOrder,z:b,group:S},s[e]=m):(m.id=_.id,m.object=_,m.geometry=y,m.material=M,m.groupOrder=w,m.renderOrder=_.renderOrder,m.z=b,m.group=S),e++,m}function u(_,y,M,w,b,S){const m=d(_,y,M,w,b,S);M.transmission>0?r.push(m):M.transparent===!0?o.push(m):t.push(m)}function h(_,y,M,w,b,S){const m=d(_,y,M,w,b,S);M.transmission>0?r.unshift(m):M.transparent===!0?o.unshift(m):t.unshift(m)}function g(_,y){t.length>1&&t.sort(_||Pw),r.length>1&&r.sort(y||j0),o.length>1&&o.sort(y||j0)}function x(){for(let _=e,y=s.length;_<y;_++){const M=s[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:u,unshift:h,finish:x,sort:g}}function Lw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let d;return l===void 0?(d=new H0,s.set(r,[d])):o>=l.length?(d=new H0,l.push(d)):d=l[o],d}function t(){s=new WeakMap}return{get:e,dispose:t}}function Dw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new _t};break;case"SpotLight":t={position:new V,direction:new V,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Iw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Uw=0;function Ow(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function kw(s){const e=new Dw,t=Iw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new V);const o=new V,l=new Bt,d=new Bt;function u(g){let x=0,_=0,y=0;for(let N=0;N<9;N++)r.probe[N].set(0,0,0);let M=0,w=0,b=0,S=0,m=0,L=0,C=0,T=0,B=0,O=0,I=0;g.sort(Ow);for(let N=0,E=g.length;N<E;N++){const z=g[N],Q=z.color,$=z.intensity,ae=z.distance,K=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)x+=Q.r*$,_+=Q.g*$,y+=Q.b*$;else if(z.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(z.sh.coefficients[oe],$);I++}else if(z.isDirectionalLight){const oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ue=z.shadow,H=t.get(z);H.shadowIntensity=ue.intensity,H.shadowBias=ue.bias,H.shadowNormalBias=ue.normalBias,H.shadowRadius=ue.radius,H.shadowMapSize=ue.mapSize,r.directionalShadow[M]=H,r.directionalShadowMap[M]=K,r.directionalShadowMatrix[M]=z.shadow.matrix,L++}r.directional[M]=oe,M++}else if(z.isSpotLight){const oe=e.get(z);oe.position.setFromMatrixPosition(z.matrixWorld),oe.color.copy(Q).multiplyScalar($),oe.distance=ae,oe.coneCos=Math.cos(z.angle),oe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),oe.decay=z.decay,r.spot[b]=oe;const ue=z.shadow;if(z.map&&(r.spotLightMap[B]=z.map,B++,ue.updateMatrices(z),z.castShadow&&O++),r.spotLightMatrix[b]=ue.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=ue.intensity,H.shadowBias=ue.bias,H.shadowNormalBias=ue.normalBias,H.shadowRadius=ue.radius,H.shadowMapSize=ue.mapSize,r.spotShadow[b]=H,r.spotShadowMap[b]=K,T++}b++}else if(z.isRectAreaLight){const oe=e.get(z);oe.color.copy(Q).multiplyScalar($),oe.halfWidth.set(z.width*.5,0,0),oe.halfHeight.set(0,z.height*.5,0),r.rectArea[S]=oe,S++}else if(z.isPointLight){const oe=e.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),oe.distance=z.distance,oe.decay=z.decay,z.castShadow){const ue=z.shadow,H=t.get(z);H.shadowIntensity=ue.intensity,H.shadowBias=ue.bias,H.shadowNormalBias=ue.normalBias,H.shadowRadius=ue.radius,H.shadowMapSize=ue.mapSize,H.shadowCameraNear=ue.camera.near,H.shadowCameraFar=ue.camera.far,r.pointShadow[w]=H,r.pointShadowMap[w]=K,r.pointShadowMatrix[w]=z.shadow.matrix,C++}r.point[w]=oe,w++}else if(z.isHemisphereLight){const oe=e.get(z);oe.skyColor.copy(z.color).multiplyScalar($),oe.groundColor.copy(z.groundColor).multiplyScalar($),r.hemi[m]=oe,m++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=_,r.ambient[2]=y;const D=r.hash;(D.directionalLength!==M||D.pointLength!==w||D.spotLength!==b||D.rectAreaLength!==S||D.hemiLength!==m||D.numDirectionalShadows!==L||D.numPointShadows!==C||D.numSpotShadows!==T||D.numSpotMaps!==B||D.numLightProbes!==I)&&(r.directional.length=M,r.spot.length=b,r.rectArea.length=S,r.point.length=w,r.hemi.length=m,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=T+B-O,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=I,D.directionalLength=M,D.pointLength=w,D.spotLength=b,D.rectAreaLength=S,D.hemiLength=m,D.numDirectionalShadows=L,D.numPointShadows=C,D.numSpotShadows=T,D.numSpotMaps=B,D.numLightProbes=I,r.version=Uw++)}function h(g,x){let _=0,y=0,M=0,w=0,b=0;const S=x.matrixWorldInverse;for(let m=0,L=g.length;m<L;m++){const C=g[m];if(C.isDirectionalLight){const T=r.directional[_];T.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),_++}else if(C.isSpotLight){const T=r.spot[M];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(C.matrixWorld),o.setFromMatrixPosition(C.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),M++}else if(C.isRectAreaLight){const T=r.rectArea[w];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),d.identity(),l.copy(C.matrixWorld),l.premultiply(S),d.extractRotation(l),T.halfWidth.set(C.width*.5,0,0),T.halfHeight.set(0,C.height*.5,0),T.halfWidth.applyMatrix4(d),T.halfHeight.applyMatrix4(d),w++}else if(C.isPointLight){const T=r.point[y];T.position.setFromMatrixPosition(C.matrixWorld),T.position.applyMatrix4(S),y++}else if(C.isHemisphereLight){const T=r.hemi[b];T.direction.setFromMatrixPosition(C.matrixWorld),T.direction.transformDirection(S),b++}}}return{setup:u,setupView:h,state:r}}function V0(s){const e=new kw(s),t=[],r=[];function o(x){g.camera=x,t.length=0,r.length=0}function l(x){t.push(x)}function d(x){r.push(x)}function u(){e.setup(t)}function h(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:u,setupLightsView:h,pushLight:l,pushShadow:d}}function Fw(s){let e=new WeakMap;function t(o,l=0){const d=e.get(o);let u;return d===void 0?(u=new V0(s),e.set(o,[u])):l>=d.length?(u=new V0(s),d.push(u)):u=d[l],u}function r(){e=new WeakMap}return{get:t,dispose:r}}class zw extends xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Iy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bw extends xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
}`;function Vw(s,e,t){let r=new sf;const o=new Pe,l=new Pe,d=new Jt,u=new zw({depthPacking:Uy}),h=new Bw,g={},x=t.maxTextureSize,_={[Fr]:Gn,[Gn]:Fr,[Zn]:Zn},y=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:jw,fragmentShader:Hw}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const w=new An;w.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new vt(w,y),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eg;let m=this.type;this.render=function(O,I,D){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const N=s.getRenderTarget(),E=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Ur),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const $=m!==Qi&&this.type===Qi,ae=m===Qi&&this.type!==Qi;for(let K=0,oe=O.length;K<oe;K++){const ue=O[K],H=ue.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const de=H.getFrameExtents();if(o.multiply(de),l.copy(H.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/de.x),o.x=l.x*de.x,H.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/de.y),o.y=l.y*de.y,H.mapSize.y=l.y)),H.map===null||$===!0||ae===!0){const F=this.type!==Qi?{minFilter:Ei,magFilter:Ei}:{};H.map!==null&&H.map.dispose(),H.map=new hs(o.x,o.y,F),H.map.texture.name=ue.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const le=H.getViewportCount();for(let F=0;F<le;F++){const te=H.getViewport(F);d.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),Q.viewport(d),H.updateMatrices(ue,F),r=H.getFrustum(),T(I,D,H.camera,ue,this.type)}H.isPointLightShadow!==!0&&this.type===Qi&&L(H,D),H.needsUpdate=!1}m=this.type,S.needsUpdate=!1,s.setRenderTarget(N,E,z)};function L(O,I){const D=e.update(b);y.defines.VSM_SAMPLES!==O.blurSamples&&(y.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new hs(o.x,o.y)),y.uniforms.shadow_pass.value=O.map.texture,y.uniforms.resolution.value=O.mapSize,y.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(I,null,D,y,b,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(I,null,D,M,b,null)}function C(O,I,D,N){let E=null;const z=D.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(z!==void 0)E=z;else if(E=D.isPointLight===!0?h:u,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Q=E.uuid,$=I.uuid;let ae=g[Q];ae===void 0&&(ae={},g[Q]=ae);let K=ae[$];K===void 0&&(K=E.clone(),ae[$]=K,I.addEventListener("dispose",B)),E=K}if(E.visible=I.visible,E.wireframe=I.wireframe,N===Qi?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:_[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const Q=s.properties.get(E);Q.light=D}return E}function T(O,I,D,N,E){if(O.visible===!1)return;if(O.layers.test(I.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&E===Qi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,O.matrixWorld);const $=e.update(O),ae=O.material;if(Array.isArray(ae)){const K=$.groups;for(let oe=0,ue=K.length;oe<ue;oe++){const H=K[oe],de=ae[H.materialIndex];if(de&&de.visible){const le=C(O,de,N,E);O.onBeforeShadow(s,O,I,D,$,le,H),s.renderBufferDirect(D,null,$,le,O,H),O.onAfterShadow(s,O,I,D,$,le,H)}}}else if(ae.visible){const K=C(O,ae,N,E);O.onBeforeShadow(s,O,I,D,$,K,null),s.renderBufferDirect(D,null,$,K,O,null),O.onAfterShadow(s,O,I,D,$,K,null)}}const Q=O.children;for(let $=0,ae=Q.length;$<ae;$++)T(Q[$],I,D,N,E)}function B(O){O.target.removeEventListener("dispose",B);for(const D in g){const N=g[D],E=O.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}const Gw={[eh]:th,[nh]:sh,[ih]:oh,[po]:rh,[th]:eh,[sh]:nh,[oh]:ih,[rh]:po};function Ww(s,e){function t(){let W=!1;const De=new Jt;let ce=null;const me=new Jt(0,0,0,0);return{setMask:function(Oe){ce!==Oe&&!W&&(s.colorMask(Oe,Oe,Oe,Oe),ce=Oe)},setLocked:function(Oe){W=Oe},setClear:function(Oe,Ue,ut,jt,rn){rn===!0&&(Oe*=jt,Ue*=jt,ut*=jt),De.set(Oe,Ue,ut,jt),me.equals(De)===!1&&(s.clearColor(Oe,Ue,ut,jt),me.copy(De))},reset:function(){W=!1,ce=null,me.set(-1,0,0,0)}}}function r(){let W=!1,De=!1,ce=null,me=null,Oe=null;return{setReversed:function(Ue){if(De!==Ue){const ut=e.get("EXT_clip_control");De?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const jt=Oe;Oe=null,this.setClear(jt)}De=Ue},getReversed:function(){return De},setTest:function(Ue){Ue?fe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ue){ce!==Ue&&!W&&(s.depthMask(Ue),ce=Ue)},setFunc:function(Ue){if(De&&(Ue=Gw[Ue]),me!==Ue){switch(Ue){case eh:s.depthFunc(s.NEVER);break;case th:s.depthFunc(s.ALWAYS);break;case nh:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case ih:s.depthFunc(s.EQUAL);break;case rh:s.depthFunc(s.GEQUAL);break;case sh:s.depthFunc(s.GREATER);break;case oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Ue}},setLocked:function(Ue){W=Ue},setClear:function(Ue){Oe!==Ue&&(De&&(Ue=1-Ue),s.clearDepth(Ue),Oe=Ue)},reset:function(){W=!1,ce=null,me=null,Oe=null,De=!1}}}function o(){let W=!1,De=null,ce=null,me=null,Oe=null,Ue=null,ut=null,jt=null,rn=null;return{setTest:function(bt){W||(bt?fe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(bt){De!==bt&&!W&&(s.stencilMask(bt),De=bt)},setFunc:function(bt,Un,Cn){(ce!==bt||me!==Un||Oe!==Cn)&&(s.stencilFunc(bt,Un,Cn),ce=bt,me=Un,Oe=Cn)},setOp:function(bt,Un,Cn){(Ue!==bt||ut!==Un||jt!==Cn)&&(s.stencilOp(bt,Un,Cn),Ue=bt,ut=Un,jt=Cn)},setLocked:function(bt){W=bt},setClear:function(bt){rn!==bt&&(s.clearStencil(bt),rn=bt)},reset:function(){W=!1,De=null,ce=null,me=null,Oe=null,Ue=null,ut=null,jt=null,rn=null}}}const l=new t,d=new r,u=new o,h=new WeakMap,g=new WeakMap;let x={},_={},y=new WeakMap,M=[],w=null,b=!1,S=null,m=null,L=null,C=null,T=null,B=null,O=null,I=new _t(0,0,0),D=0,N=!1,E=null,z=null,Q=null,$=null,ae=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,ue=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(H)[1]),oe=ue>=1):H.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),oe=ue>=2);let de=null,le={};const F=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),Ce=new Jt().fromArray(F),Z=new Jt().fromArray(te);function he(W,De,ce,me){const Oe=new Uint8Array(4),Ue=s.createTexture();s.bindTexture(W,Ue),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<ce;ut++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(De+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return Ue}const ge={};ge[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),fe(s.DEPTH_TEST),d.setFunc(po),pt(!1),ht($m),fe(s.CULL_FACE),X(Ur);function fe(W){x[W]!==!0&&(s.enable(W),x[W]=!0)}function Ae(W){x[W]!==!1&&(s.disable(W),x[W]=!1)}function be(W,De){return _[W]!==De?(s.bindFramebuffer(W,De),_[W]=De,W===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=De),W===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=De),!0):!1}function We(W,De){let ce=M,me=!1;if(W){ce=y.get(De),ce===void 0&&(ce=[],y.set(De,ce));const Oe=W.textures;if(ce.length!==Oe.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Ue=0,ut=Oe.length;Ue<ut;Ue++)ce[Ue]=s.COLOR_ATTACHMENT0+Ue;ce.length=Oe.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function wt(W){return w!==W?(s.useProgram(W),w=W,!0):!1}const gt={[as]:s.FUNC_ADD,[ly]:s.FUNC_SUBTRACT,[cy]:s.FUNC_REVERSE_SUBTRACT};gt[uy]=s.MIN,gt[dy]=s.MAX;const Lt={[hy]:s.ZERO,[fy]:s.ONE,[py]:s.SRC_COLOR,[Jd]:s.SRC_ALPHA,[yy]:s.SRC_ALPHA_SATURATE,[vy]:s.DST_COLOR,[gy]:s.DST_ALPHA,[my]:s.ONE_MINUS_SRC_COLOR,[Qd]:s.ONE_MINUS_SRC_ALPHA,[_y]:s.ONE_MINUS_DST_COLOR,[xy]:s.ONE_MINUS_DST_ALPHA,[Sy]:s.CONSTANT_COLOR,[My]:s.ONE_MINUS_CONSTANT_COLOR,[Ey]:s.CONSTANT_ALPHA,[wy]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,De,ce,me,Oe,Ue,ut,jt,rn,bt){if(W===Ur){b===!0&&(Ae(s.BLEND),b=!1);return}if(b===!1&&(fe(s.BLEND),b=!0),W!==ay){if(W!==S||bt!==N){if((m!==as||T!==as)&&(s.blendEquation(s.FUNC_ADD),m=as,T=as),bt)switch(W){case uo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qm:s.blendFunc(s.ONE,s.ONE);break;case Km:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case uo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Km:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}L=null,C=null,B=null,O=null,I.set(0,0,0),D=0,S=W,N=bt}return}Oe=Oe||De,Ue=Ue||ce,ut=ut||me,(De!==m||Oe!==T)&&(s.blendEquationSeparate(gt[De],gt[Oe]),m=De,T=Oe),(ce!==L||me!==C||Ue!==B||ut!==O)&&(s.blendFuncSeparate(Lt[ce],Lt[me],Lt[Ue],Lt[ut]),L=ce,C=me,B=Ue,O=ut),(jt.equals(I)===!1||rn!==D)&&(s.blendColor(jt.r,jt.g,jt.b,rn),I.copy(jt),D=rn),S=W,N=!1}function qt(W,De){W.side===Zn?Ae(s.CULL_FACE):fe(s.CULL_FACE);let ce=W.side===Gn;De&&(ce=!ce),pt(ce),W.blending===uo&&W.transparent===!1?X(Ur):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),d.setFunc(W.depthFunc),d.setTest(W.depthTest),d.setMask(W.depthWrite),l.setMask(W.colorWrite);const me=W.stencilWrite;u.setTest(me),me&&(u.setMask(W.stencilWriteMask),u.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),u.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Dt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){E!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),E=W)}function ht(W){W!==sy?(fe(s.CULL_FACE),W!==z&&(W===$m?s.cullFace(s.BACK):W===oy?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),z=W}function et(W){W!==Q&&(oe&&s.lineWidth(W),Q=W)}function Dt(W,De,ce){W?(fe(s.POLYGON_OFFSET_FILL),($!==De||ae!==ce)&&(s.polygonOffset(De,ce),$=De,ae=ce)):Ae(s.POLYGON_OFFSET_FILL)}function Je(W){W?fe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function U(W){W===void 0&&(W=s.TEXTURE0+K-1),de!==W&&(s.activeTexture(W),de=W)}function R(W,De,ce){ce===void 0&&(de===null?ce=s.TEXTURE0+K-1:ce=de);let me=le[ce];me===void 0&&(me={type:void 0,texture:void 0},le[ce]=me),(me.type!==W||me.texture!==De)&&(de!==ce&&(s.activeTexture(ce),de=ce),s.bindTexture(W,De||ge[W]),me.type=W,me.texture=De)}function ne(){const W=le[de];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(W){Ce.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Ce.copy(W))}function je(W){Z.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function yt(W,De){let ce=g.get(De);ce===void 0&&(ce=new WeakMap,g.set(De,ce));let me=ce.get(W);me===void 0&&(me=s.getUniformBlockIndex(De,W.name),ce.set(W,me))}function ct(W,De){const me=g.get(De).get(W);h.get(De)!==me&&(s.uniformBlockBinding(De,me,W.__bindingPointIndex),h.set(De,me))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},de=null,le={},_={},y=new WeakMap,M=[],w=null,b=!1,S=null,m=null,L=null,C=null,T=null,B=null,O=null,I=new _t(0,0,0),D=0,N=!1,E=null,z=null,Q=null,$=null,ae=null,Ce.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:fe,disable:Ae,bindFramebuffer:be,drawBuffers:We,useProgram:wt,setBlending:X,setMaterial:qt,setFlipSided:pt,setCullFace:ht,setLineWidth:et,setPolygonOffset:Dt,setScissorTest:Je,activeTexture:U,bindTexture:R,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:Be,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:xt,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:Xe,compressedTexSubImage2D:Le,compressedTexSubImage3D:Fe,scissor:st,viewport:je,reset:Pt}}function G0(s,e,t,r){const o=Xw(r);switch(t){case Pg:return s*e;case Dg:return s*e;case Ig:return s*e*2;case Ug:return s*e/o.components*o.byteLength;case ef:return s*e/o.components*o.byteLength;case Og:return s*e*2/o.components*o.byteLength;case tf:return s*e*2/o.components*o.byteLength;case Lg:return s*e*3/o.components*o.byteLength;case Mi:return s*e*4/o.components*o.byteLength;case nf:return s*e*4/o.components*o.byteLength;case cc:case uc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hh:case ph:return Math.max(s,16)*Math.max(e,8)/4;case dh:case fh:return Math.max(s,8)*Math.max(e,8)/2;case mh:case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case fc:case Lh:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case kg:case Ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Uh:case Oh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xw(s){switch(s){case sr:case Cg:return{byteLength:1,components:1};case _a:case Rg:case ba:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case ds:case Zh:case tr:return{byteLength:4,components:1};case Ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Yw(s,e,t,r,o,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Pe,x=new WeakMap;let _;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(U,R){return M?new OffscreenCanvas(U,R):_c("canvas")}function b(U,R,ne){let xe=1;const _e=Je(U);if((_e.width>ne||_e.height>ne)&&(xe=ne/Math.max(_e.width,_e.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pe=Math.floor(xe*_e.width),Xe=Math.floor(xe*_e.height);_===void 0&&(_=w(pe,Xe));const Le=R?w(pe,Xe):_;return Le.width=pe,Le.height=Xe,Le.getContext("2d").drawImage(U,0,0,pe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Xe+")."),Le}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),U;return U}function S(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(U,R,ne,xe,_e=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pe=R;if(R===s.RED&&(ne===s.FLOAT&&(pe=s.R32F),ne===s.HALF_FLOAT&&(pe=s.R16F),ne===s.UNSIGNED_BYTE&&(pe=s.R8)),R===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.R8UI),ne===s.UNSIGNED_SHORT&&(pe=s.R16UI),ne===s.UNSIGNED_INT&&(pe=s.R32UI),ne===s.BYTE&&(pe=s.R8I),ne===s.SHORT&&(pe=s.R16I),ne===s.INT&&(pe=s.R32I)),R===s.RG&&(ne===s.FLOAT&&(pe=s.RG32F),ne===s.HALF_FLOAT&&(pe=s.RG16F),ne===s.UNSIGNED_BYTE&&(pe=s.RG8)),R===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ne===s.UNSIGNED_INT&&(pe=s.RG32UI),ne===s.BYTE&&(pe=s.RG8I),ne===s.SHORT&&(pe=s.RG16I),ne===s.INT&&(pe=s.RG32I)),R===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ne===s.UNSIGNED_INT&&(pe=s.RGB32UI),ne===s.BYTE&&(pe=s.RGB8I),ne===s.SHORT&&(pe=s.RGB16I),ne===s.INT&&(pe=s.RGB32I)),R===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ne===s.BYTE&&(pe=s.RGBA8I),ne===s.SHORT&&(pe=s.RGBA16I),ne===s.INT&&(pe=s.RGBA32I)),R===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),R===s.RGBA){const Xe=_e?Tc:At.getTransfer(xe);ne===s.FLOAT&&(pe=s.RGBA32F),ne===s.HALF_FLOAT&&(pe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(pe=Xe===Ut?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function T(U,R){let ne;return U?R===null||R===ds||R===xo?ne=s.DEPTH24_STENCIL8:R===tr?ne=s.DEPTH32F_STENCIL8:R===_a&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ds||R===xo?ne=s.DEPTH_COMPONENT24:R===tr?ne=s.DEPTH_COMPONENT32F:R===_a&&(ne=s.DEPTH_COMPONENT16),ne}function B(U,R){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ei&&U.minFilter!==Ii?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function O(U){const R=U.target;R.removeEventListener("dispose",O),D(R),R.isVideoTexture&&x.delete(R)}function I(U){const R=U.target;R.removeEventListener("dispose",I),E(R)}function D(U){const R=r.get(U);if(R.__webglInit===void 0)return;const ne=U.source,xe=y.get(ne);if(xe){const _e=xe[R.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&N(U),Object.keys(xe).length===0&&y.delete(ne)}r.remove(U)}function N(U){const R=r.get(U);s.deleteTexture(R.__webglTexture);const ne=U.source,xe=y.get(ne);delete xe[R.__cacheKey],d.memory.textures--}function E(U){const R=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(R.__webglFramebuffer[xe]))for(let _e=0;_e<R.__webglFramebuffer[xe].length;_e++)s.deleteFramebuffer(R.__webglFramebuffer[xe][_e]);else s.deleteFramebuffer(R.__webglFramebuffer[xe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[xe])}else{if(Array.isArray(R.__webglFramebuffer))for(let xe=0;xe<R.__webglFramebuffer.length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[xe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let xe=0;xe<R.__webglColorRenderbuffer.length;xe++)R.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[xe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ne=U.textures;for(let xe=0,_e=ne.length;xe<_e;xe++){const pe=r.get(ne[xe]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),d.memory.textures--),r.remove(ne[xe])}r.remove(U)}let z=0;function Q(){z=0}function $(){const U=z;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),z+=1,U}function ae(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function K(U,R){const ne=r.get(U);if(U.isVideoTexture&&et(U),U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){const xe=U.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ne,U,R);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+R)}function oe(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){Z(ne,U,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+R)}function ue(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){Z(ne,U,R);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+R)}function H(U,R){const ne=r.get(U);if(U.version>0&&ne.__version!==U.version){he(ne,U,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+R)}const de={[ch]:s.REPEAT,[cs]:s.CLAMP_TO_EDGE,[uh]:s.MIRRORED_REPEAT},le={[Ei]:s.NEAREST,[Dy]:s.NEAREST_MIPMAP_NEAREST,[Dl]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[us]:s.LINEAR_MIPMAP_LINEAR},F={[ky]:s.NEVER,[Vy]:s.ALWAYS,[Fy]:s.LESS,[zg]:s.LEQUAL,[zy]:s.EQUAL,[Hy]:s.GEQUAL,[By]:s.GREATER,[jy]:s.NOTEQUAL};function te(U,R){if(R.type===tr&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Ii||R.magFilter===pd||R.magFilter===Dl||R.magFilter===us||R.minFilter===Ii||R.minFilter===pd||R.minFilter===Dl||R.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,de[R.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,de[R.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,de[R.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,le[R.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,le[R.minFilter]),R.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,F[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ei||R.minFilter!==Dl&&R.minFilter!==us||R.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Ce(U,R){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",O));const xe=R.source;let _e=y.get(xe);_e===void 0&&(_e={},y.set(xe,_e));const pe=ae(R);if(pe!==U.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),_e[pe].usedTimes++;const Xe=_e[U.__cacheKey];Xe!==void 0&&(_e[U.__cacheKey].usedTimes--,Xe.usedTimes===0&&N(R)),U.__cacheKey=pe,U.__webglTexture=_e[pe].texture}return ne}function Z(U,R,ne){let xe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=s.TEXTURE_3D);const _e=Ce(U,R),pe=R.source;t.bindTexture(xe,U.__webglTexture,s.TEXTURE0+ne);const Xe=r.get(pe);if(pe.version!==Xe.__version||_e===!0){t.activeTexture(s.TEXTURE0+ne);const Le=At.getPrimaries(At.workingColorSpace),Fe=R.colorSpace===Ir?null:At.getPrimaries(R.colorSpace),xt=R.colorSpace===Ir||Le===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Me=b(R.image,!1,o.maxTextureSize);Me=Dt(R,Me);const Be=l.convert(R.format,R.colorSpace),it=l.convert(R.type);let st=C(R.internalFormat,Be,it,R.colorSpace,R.isVideoTexture);te(xe,R);let je;const yt=R.mipmaps,ct=R.isVideoTexture!==!0,Pt=Xe.__version===void 0||_e===!0,W=pe.dataReady,De=B(R,Me);if(R.isDepthTexture)st=T(R.format===vo,R.type),Pt&&(ct?t.texStorage2D(s.TEXTURE_2D,1,st,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,st,Me.width,Me.height,0,Be,it,null));else if(R.isDataTexture)if(yt.length>0){ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,De,st,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,it,je.data):t.texImage2D(s.TEXTURE_2D,ce,st,je.width,je.height,0,Be,it,je.data);R.generateMipmaps=!1}else ct?(Pt&&t.texStorage2D(s.TEXTURE_2D,De,st,Me.width,Me.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Be,it,Me.data)):t.texImage2D(s.TEXTURE_2D,0,st,Me.width,Me.height,0,Be,it,Me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ct&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,st,yt[0].width,yt[0].height,Me.depth);for(let ce=0,me=yt.length;ce<me;ce++)if(je=yt[ce],R.format!==Mi)if(Be!==null)if(ct){if(W)if(R.layerUpdates.size>0){const Oe=G0(je.width,je.height,R.format,R.type);for(const Ue of R.layerUpdates){const ut=je.data.subarray(Ue*Oe/je.data.BYTES_PER_ELEMENT,(Ue+1)*Oe/je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ue,je.width,je.height,1,Be,ut)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,je.width,je.height,Me.depth,Be,je.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,st,je.width,je.height,Me.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,je.width,je.height,Me.depth,Be,it,je.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,st,je.width,je.height,Me.depth,0,Be,it,je.data)}else{ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,De,st,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],R.format!==Mi?Be!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,je.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,st,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,je.width,je.height,Be,it,je.data):t.texImage2D(s.TEXTURE_2D,ce,st,je.width,je.height,0,Be,it,je.data)}else if(R.isDataArrayTexture)if(ct){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,st,Me.width,Me.height,Me.depth),W)if(R.layerUpdates.size>0){const ce=G0(Me.width,Me.height,R.format,R.type);for(const me of R.layerUpdates){const Oe=Me.data.subarray(me*ce/Me.data.BYTES_PER_ELEMENT,(me+1)*ce/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,Be,it,Oe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(R.isData3DTexture)ct?(Pt&&t.texStorage3D(s.TEXTURE_3D,De,st,Me.width,Me.height,Me.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)):t.texImage3D(s.TEXTURE_3D,0,st,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(R.isFramebufferTexture){if(Pt)if(ct)t.texStorage2D(s.TEXTURE_2D,De,st,Me.width,Me.height);else{let ce=Me.width,me=Me.height;for(let Oe=0;Oe<De;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,st,ce,me,0,Be,it,null),ce>>=1,me>>=1}}else if(yt.length>0){if(ct&&Pt){const ce=Je(yt[0]);t.texStorage2D(s.TEXTURE_2D,De,st,ce.width,ce.height)}for(let ce=0,me=yt.length;ce<me;ce++)je=yt[ce],ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Be,it,je):t.texImage2D(s.TEXTURE_2D,ce,st,Be,it,je);R.generateMipmaps=!1}else if(ct){if(Pt){const ce=Je(Me);t.texStorage2D(s.TEXTURE_2D,De,st,ce.width,ce.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,it,Me)}else t.texImage2D(s.TEXTURE_2D,0,st,Be,it,Me);S(R)&&m(xe),Xe.__version=pe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function he(U,R,ne){if(R.image.length!==6)return;const xe=Ce(U,R),_e=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+ne);const pe=r.get(_e);if(_e.version!==pe.__version||xe===!0){t.activeTexture(s.TEXTURE0+ne);const Xe=At.getPrimaries(At.workingColorSpace),Le=R.colorSpace===Ir?null:At.getPrimaries(R.colorSpace),Fe=R.colorSpace===Ir||Xe===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const xt=R.isCompressedTexture||R.image[0].isCompressedTexture,Me=R.image[0]&&R.image[0].isDataTexture,Be=[];for(let me=0;me<6;me++)!xt&&!Me?Be[me]=b(R.image[me],!0,o.maxCubemapSize):Be[me]=Me?R.image[me].image:R.image[me],Be[me]=Dt(R,Be[me]);const it=Be[0],st=l.convert(R.format,R.colorSpace),je=l.convert(R.type),yt=C(R.internalFormat,st,je,R.colorSpace),ct=R.isVideoTexture!==!0,Pt=pe.__version===void 0||xe===!0,W=_e.dataReady;let De=B(R,it);te(s.TEXTURE_CUBE_MAP,R);let ce;if(xt){ct&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,yt,it.width,it.height);for(let me=0;me<6;me++){ce=Be[me].mipmaps;for(let Oe=0;Oe<ce.length;Oe++){const Ue=ce[Oe];R.format!==Mi?st!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,Ue.width,Ue.height,st,Ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,yt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,Ue.width,Ue.height,st,je,Ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,yt,Ue.width,Ue.height,0,st,je,Ue.data)}}}else{if(ce=R.mipmaps,ct&&Pt){ce.length>0&&De++;const me=Je(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,yt,me.width,me.height)}for(let me=0;me<6;me++)if(Me){ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Be[me].width,Be[me].height,st,je,Be[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,Be[me].width,Be[me].height,0,st,je,Be[me].data);for(let Oe=0;Oe<ce.length;Oe++){const ut=ce[Oe].image[me].image;ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,ut.width,ut.height,st,je,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,yt,ut.width,ut.height,0,st,je,ut.data)}}else{ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,st,je,Be[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,st,je,Be[me]);for(let Oe=0;Oe<ce.length;Oe++){const Ue=ce[Oe];ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,st,je,Ue.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,yt,st,je,Ue.image[me])}}}S(R)&&m(s.TEXTURE_CUBE_MAP),pe.__version=_e.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ge(U,R,ne,xe,_e,pe){const Xe=l.convert(ne.format,ne.colorSpace),Le=l.convert(ne.type),Fe=C(ne.internalFormat,Xe,Le,ne.colorSpace),xt=r.get(R),Me=r.get(ne);if(Me.__renderTarget=R,!xt.__hasExternalTextures){const Be=Math.max(1,R.width>>pe),it=Math.max(1,R.height>>pe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Fe,Be,it,R.depth,0,Xe,Le,null):t.texImage2D(_e,pe,Fe,Be,it,0,Xe,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ht(R)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,0,pt(R)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(U,R,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,U),R.depthBuffer){const xe=R.depthTexture,_e=xe&&xe.isDepthTexture?xe.type:null,pe=T(R.stencilBuffer,_e),Xe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=pt(R);ht(R)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,pe,R.width,R.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,U)}else{const xe=R.textures;for(let _e=0;_e<xe.length;_e++){const pe=xe[_e],Xe=l.convert(pe.format,pe.colorSpace),Le=l.convert(pe.type),Fe=C(pe.internalFormat,Xe,Le,pe.colorSpace),xt=pt(R);ne&&ht(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Fe,R.width,R.height):ht(R)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Fe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(R.depthTexture);xe.__renderTarget=R,(!xe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),K(R.depthTexture,0);const _e=xe.__webglTexture,pe=pt(R);if(R.depthTexture.format===ho)ht(R)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(R.depthTexture.format===vo)ht(R)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function be(U){const R=r.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const xe=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){const _e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",_e)};xe.addEventListener("dispose",_e),R.__depthDisposeCallback=_e}R.__boundDepthTexture=xe}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Ae(R.__webglFramebuffer,U)}else if(ne){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=s.createRenderbuffer(),fe(R.__webglDepthbuffer[xe],U,!1);else{const _e=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),fe(R.__webglDepthbuffer,U,!1);else{const xe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(U,R,ne){const xe=r.get(U);R!==void 0&&ge(xe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&be(U)}function wt(U){const R=U.texture,ne=r.get(U),xe=r.get(R);U.addEventListener("dispose",I);const _e=U.textures,pe=U.isWebGLCubeRenderTarget===!0,Xe=_e.length>1;if(Xe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=R.version,d.memory.textures++),pe){ne.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer[Le]=[];for(let Fe=0;Fe<R.mipmaps.length;Fe++)ne.__webglFramebuffer[Le][Fe]=s.createFramebuffer()}else ne.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Le=0;Le<R.mipmaps.length;Le++)ne.__webglFramebuffer[Le]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let Le=0,Fe=_e.length;Le<Fe;Le++){const xt=r.get(_e[Le]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),d.memory.textures++)}if(U.samples>0&&ht(U)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Le=0;Le<_e.length;Le++){const Fe=_e[Le];ne.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Le]);const xt=l.convert(Fe.format,Fe.colorSpace),Me=l.convert(Fe.type),Be=C(Fe.internalFormat,xt,Me,Fe.colorSpace,U.isXRRenderTarget===!0),it=pt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Be,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),te(s.TEXTURE_CUBE_MAP,R);for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)ge(ne.__webglFramebuffer[Le][Fe],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Fe);else ge(ne.__webglFramebuffer[Le],U,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);S(R)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Le=0,Fe=_e.length;Le<Fe;Le++){const xt=_e[Le],Me=r.get(xt);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),te(s.TEXTURE_2D,xt),ge(ne.__webglFramebuffer,U,xt,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),S(xt)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Le=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,xe.__webglTexture),te(Le,R),R.mipmaps&&R.mipmaps.length>0)for(let Fe=0;Fe<R.mipmaps.length;Fe++)ge(ne.__webglFramebuffer[Fe],U,R,s.COLOR_ATTACHMENT0,Le,Fe);else ge(ne.__webglFramebuffer,U,R,s.COLOR_ATTACHMENT0,Le,0);S(R)&&m(Le),t.unbindTexture()}U.depthBuffer&&be(U)}function gt(U){const R=U.textures;for(let ne=0,xe=R.length;ne<xe;ne++){const _e=R[ne];if(S(_e)){const pe=L(U),Xe=r.get(_e).__webglTexture;t.bindTexture(pe,Xe),m(pe),t.unbindTexture()}}}const Lt=[],X=[];function qt(U){if(U.samples>0){if(ht(U)===!1){const R=U.textures,ne=U.width,xe=U.height;let _e=s.COLOR_BUFFER_BIT;const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=r.get(U),Le=R.length>1;if(Le)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const xt=r.get(R[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,xt,0)}s.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,_e,s.NEAREST),h===!0&&(Lt.length=0,X.length=0,Lt.push(s.COLOR_ATTACHMENT0+Fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Lt.push(pe),X.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const xt=r.get(R[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,xt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&h){const R=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function pt(U){return Math.min(o.maxSamples,U.samples)}function ht(U){const R=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function et(U){const R=d.render.frame;x.get(U)!==R&&(x.set(U,R),U.update())}function Dt(U,R){const ne=U.colorSpace,xe=U.format,_e=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==So&&ne!==Ir&&(At.getTransfer(ne)===Ut?(xe!==Mi||_e!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),R}function Je(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=$,this.resetTextureUnits=Q,this.setTexture2D=K,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=H,this.rebindTextures=We,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ht}function $w(s,e){function t(r,o=Ir){let l;const d=At.getTransfer(o);if(r===sr)return s.UNSIGNED_BYTE;if(r===Jh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Qh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ng)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Cg)return s.BYTE;if(r===Rg)return s.SHORT;if(r===_a)return s.UNSIGNED_SHORT;if(r===Zh)return s.INT;if(r===ds)return s.UNSIGNED_INT;if(r===tr)return s.FLOAT;if(r===ba)return s.HALF_FLOAT;if(r===Pg)return s.ALPHA;if(r===Lg)return s.RGB;if(r===Mi)return s.RGBA;if(r===Dg)return s.LUMINANCE;if(r===Ig)return s.LUMINANCE_ALPHA;if(r===ho)return s.DEPTH_COMPONENT;if(r===vo)return s.DEPTH_STENCIL;if(r===Ug)return s.RED;if(r===ef)return s.RED_INTEGER;if(r===Og)return s.RG;if(r===tf)return s.RG_INTEGER;if(r===nf)return s.RGBA_INTEGER;if(r===cc||r===uc||r===dc||r===hc)if(d===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===cc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===cc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===dc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dh||r===hh||r===fh||r===ph)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===dh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===fh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ph)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===mh||r===gh||r===xh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===mh||r===gh)return d===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===xh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===vh||r===_h||r===yh||r===Sh||r===Mh||r===Eh||r===wh||r===bh||r===Th||r===Ah||r===Ch||r===Rh||r===Nh||r===Ph)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===vh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_h)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Sh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Eh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Th)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ah)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ch)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ph)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===Lh||r===Dh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===fc)return d===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===kg||r===Ih||r===Uh||r===Oh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===fc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Ih)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Uh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Oh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class qw extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ui extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kw={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,d=null;const u=this._targetRay,h=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const b of e.hand.values()){const S=t.getJointPose(b,r),m=this._getHandJoint(g,b);S!==null&&(m.matrix.fromArray(S.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=S.radius),m.visible=S!==null}const x=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],y=x.position.distanceTo(_.position),M=.02,w=.005;g.inputState.pinching&&y>M+w?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&y<=M-w&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Kw)))}return u!==null&&(u.visible=o!==null),h!==null&&(h.visible=l!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ui;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Zw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jw=`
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

}`;class Qw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new In,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new zr({vertexShader:Zw,fragmentShader:Jw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new ps(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eb extends gs{constructor(e,t){super();const r=this;let o=null,l=1,d=null,u="local-floor",h=1,g=null,x=null,_=null,y=null,M=null,w=null;const b=new Qw,S=t.getContextAttributes();let m=null,L=null;const C=[],T=[],B=new Pe;let O=null;const I=new li;I.viewport=new Jt;const D=new li;D.viewport=new Jt;const N=[I,D],E=new qw;let z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=C[Z];return he===void 0&&(he=new Hd,C[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=C[Z];return he===void 0&&(he=new Hd,C[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=C[Z];return he===void 0&&(he=new Hd,C[Z]=he),he.getHandSpace()};function $(Z){const he=T.indexOf(Z.inputSource);if(he===-1)return;const ge=C[he];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,g||d),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ae(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",K);for(let Z=0;Z<C.length;Z++){const he=T[Z];he!==null&&(T[Z]=null,C[Z].disconnect(he))}z=null,Q=null,b.reset(),e.setRenderTarget(m),M=null,y=null,_=null,o=null,L=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){u=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(Z){g=Z},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return _},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",K),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(B),o.renderState.layers===void 0){const he={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new hs(M.framebufferWidth,M.framebufferHeight,{format:Mi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let he=null,ge=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=S.stencil?vo:ho,ge=S.stencil?xo:ds);const Ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:l};_=new XRWebGLBinding(o,t),y=_.createProjectionLayer(Ae),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new hs(y.textureWidth,y.textureHeight,{format:Mi,type:sr,depthTexture:new Zg(y.textureWidth,y.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),g=null,d=await o.requestReferenceSpace(u),Ce.setContext(o),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function K(Z){for(let he=0;he<Z.removed.length;he++){const ge=Z.removed[he],fe=T.indexOf(ge);fe>=0&&(T[fe]=null,C[fe].disconnect(ge))}for(let he=0;he<Z.added.length;he++){const ge=Z.added[he];let fe=T.indexOf(ge);if(fe===-1){for(let be=0;be<C.length;be++)if(be>=T.length){T.push(ge),fe=be;break}else if(T[be]===null){T[be]=ge,fe=be;break}if(fe===-1)break}const Ae=C[fe];Ae&&Ae.connect(ge)}}const oe=new V,ue=new V;function H(Z,he,ge){oe.setFromMatrixPosition(he.matrixWorld),ue.setFromMatrixPosition(ge.matrixWorld);const fe=oe.distanceTo(ue),Ae=he.projectionMatrix.elements,be=ge.projectionMatrix.elements,We=Ae[14]/(Ae[10]-1),wt=Ae[14]/(Ae[10]+1),gt=(Ae[9]+1)/Ae[5],Lt=(Ae[9]-1)/Ae[5],X=(Ae[8]-1)/Ae[0],qt=(be[8]+1)/be[0],pt=We*X,ht=We*qt,et=fe/(-X+qt),Dt=et*-X;if(he.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Dt),Z.translateZ(et),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ae[10]===-1)Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Je=We+et,U=wt+et,R=pt-Dt,ne=ht+(fe-Dt),xe=gt*wt/U*Je,_e=Lt*wt/U*Je;Z.projectionMatrix.makePerspective(R,ne,xe,_e,Je,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function de(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let he=Z.near,ge=Z.far;b.texture!==null&&(b.depthNear>0&&(he=b.depthNear),b.depthFar>0&&(ge=b.depthFar)),E.near=D.near=I.near=he,E.far=D.far=I.far=ge,(z!==E.near||Q!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),z=E.near,Q=E.far),I.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,E.layers.mask=I.layers.mask|D.layers.mask;const fe=Z.parent,Ae=E.cameras;de(E,fe);for(let be=0;be<Ae.length;be++)de(Ae[be],fe);Ae.length===2?H(E,I,D):E.projectionMatrix.copy(I.projectionMatrix),le(Z,E,fe)};function le(Z,he,ge){ge===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(y===null&&M===null))return h},this.setFoveation=function(Z){h=Z,y!==null&&(y.fixedFoveation=Z),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Z)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(E)};let F=null;function te(Z,he){if(x=he.getViewerPose(g||d),w=he,x!==null){const ge=x.views;M!==null&&(e.setRenderTargetFramebuffer(L,M.framebuffer),e.setRenderTarget(L));let fe=!1;ge.length!==E.cameras.length&&(E.cameras.length=0,fe=!0);for(let be=0;be<ge.length;be++){const We=ge[be];let wt=null;if(M!==null)wt=M.getViewport(We);else{const Lt=_.getViewSubImage(y,We);wt=Lt.viewport,be===0&&(e.setRenderTargetTextures(L,Lt.colorTexture,y.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(L))}let gt=N[be];gt===void 0&&(gt=new li,gt.layers.enable(be),gt.viewport=new Jt,N[be]=gt),gt.matrix.fromArray(We.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(We.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(wt.x,wt.y,wt.width,wt.height),be===0&&(E.matrix.copy(gt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),fe===!0&&E.cameras.push(gt)}const Ae=o.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const be=_.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&b.init(e,be,o.renderState)}}for(let ge=0;ge<C.length;ge++){const fe=T[ge],Ae=C[ge];fe!==null&&Ae!==void 0&&Ae.update(fe,he,g||d)}F&&F(Z,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),w=null}const Ce=new qg;Ce.setAnimationLoop(te),this.setAnimationLoop=function(Z){F=Z},this.dispose=function(){}}}const ss=new Ui,tb=new Bt;function nb(s,e){function t(S,m){S.matrixAutoUpdate===!0&&S.updateMatrix(),m.value.copy(S.matrix)}function r(S,m){m.color.getRGB(S.fogColor.value,Xg(s)),m.isFog?(S.fogNear.value=m.near,S.fogFar.value=m.far):m.isFogExp2&&(S.fogDensity.value=m.density)}function o(S,m,L,C,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(S,m):m.isMeshToonMaterial?(l(S,m),_(S,m)):m.isMeshPhongMaterial?(l(S,m),x(S,m)):m.isMeshStandardMaterial?(l(S,m),y(S,m),m.isMeshPhysicalMaterial&&M(S,m,T)):m.isMeshMatcapMaterial?(l(S,m),w(S,m)):m.isMeshDepthMaterial?l(S,m):m.isMeshDistanceMaterial?(l(S,m),b(S,m)):m.isMeshNormalMaterial?l(S,m):m.isLineBasicMaterial?(d(S,m),m.isLineDashedMaterial&&u(S,m)):m.isPointsMaterial?h(S,m,L,C):m.isSpriteMaterial?g(S,m):m.isShadowMaterial?(S.color.value.copy(m.color),S.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(S,m){S.opacity.value=m.opacity,m.color&&S.diffuse.value.copy(m.color),m.emissive&&S.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.bumpMap&&(S.bumpMap.value=m.bumpMap,t(m.bumpMap,S.bumpMapTransform),S.bumpScale.value=m.bumpScale,m.side===Gn&&(S.bumpScale.value*=-1)),m.normalMap&&(S.normalMap.value=m.normalMap,t(m.normalMap,S.normalMapTransform),S.normalScale.value.copy(m.normalScale),m.side===Gn&&S.normalScale.value.negate()),m.displacementMap&&(S.displacementMap.value=m.displacementMap,t(m.displacementMap,S.displacementMapTransform),S.displacementScale.value=m.displacementScale,S.displacementBias.value=m.displacementBias),m.emissiveMap&&(S.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,S.emissiveMapTransform)),m.specularMap&&(S.specularMap.value=m.specularMap,t(m.specularMap,S.specularMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest);const L=e.get(m),C=L.envMap,T=L.envMapRotation;C&&(S.envMap.value=C,ss.copy(T),ss.x*=-1,ss.y*=-1,ss.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),S.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(ss)),S.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=m.reflectivity,S.ior.value=m.ior,S.refractionRatio.value=m.refractionRatio),m.lightMap&&(S.lightMap.value=m.lightMap,S.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,S.lightMapTransform)),m.aoMap&&(S.aoMap.value=m.aoMap,S.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,S.aoMapTransform))}function d(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform))}function u(S,m){S.dashSize.value=m.dashSize,S.totalSize.value=m.dashSize+m.gapSize,S.scale.value=m.scale}function h(S,m,L,C){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.size.value=m.size*L,S.scale.value=C*.5,m.map&&(S.map.value=m.map,t(m.map,S.uvTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function g(S,m){S.diffuse.value.copy(m.color),S.opacity.value=m.opacity,S.rotation.value=m.rotation,m.map&&(S.map.value=m.map,t(m.map,S.mapTransform)),m.alphaMap&&(S.alphaMap.value=m.alphaMap,t(m.alphaMap,S.alphaMapTransform)),m.alphaTest>0&&(S.alphaTest.value=m.alphaTest)}function x(S,m){S.specular.value.copy(m.specular),S.shininess.value=Math.max(m.shininess,1e-4)}function _(S,m){m.gradientMap&&(S.gradientMap.value=m.gradientMap)}function y(S,m){S.metalness.value=m.metalness,m.metalnessMap&&(S.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,S.metalnessMapTransform)),S.roughness.value=m.roughness,m.roughnessMap&&(S.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,S.roughnessMapTransform)),m.envMap&&(S.envMapIntensity.value=m.envMapIntensity)}function M(S,m,L){S.ior.value=m.ior,m.sheen>0&&(S.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),S.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(S.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,S.sheenColorMapTransform)),m.sheenRoughnessMap&&(S.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,S.sheenRoughnessMapTransform))),m.clearcoat>0&&(S.clearcoat.value=m.clearcoat,S.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(S.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,S.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(S.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&S.clearcoatNormalScale.value.negate())),m.dispersion>0&&(S.dispersion.value=m.dispersion),m.iridescence>0&&(S.iridescence.value=m.iridescence,S.iridescenceIOR.value=m.iridescenceIOR,S.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(S.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,S.iridescenceMapTransform)),m.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),m.transmission>0&&(S.transmission.value=m.transmission,S.transmissionSamplerMap.value=L.texture,S.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(S.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,S.transmissionMapTransform)),S.thickness.value=m.thickness,m.thicknessMap&&(S.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=m.attenuationDistance,S.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(S.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(S.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=m.specularIntensity,S.specularColor.value.copy(m.specularColor),m.specularColorMap&&(S.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,S.specularColorMapTransform)),m.specularIntensityMap&&(S.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,m){m.matcap&&(S.matcap.value=m.matcap)}function b(S,m){const L=e.get(m).light;S.referencePosition.value.setFromMatrixPosition(L.matrixWorld),S.nearDistance.value=L.shadow.camera.near,S.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function ib(s,e,t,r){let o={},l={},d=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,C){const T=C.program;r.uniformBlockBinding(L,T)}function g(L,C){let T=o[L.id];T===void 0&&(w(L),T=x(L),o[L.id]=T,L.addEventListener("dispose",S));const B=C.program;r.updateUBOMapping(L,B);const O=e.render.frame;l[L.id]!==O&&(y(L),l[L.id]=O)}function x(L){const C=_();L.__bindingPointIndex=C;const T=s.createBuffer(),B=L.__size,O=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,B,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,T),T}function _(){for(let L=0;L<u;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const C=o[L.id],T=L.uniforms,B=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let O=0,I=T.length;O<I;O++){const D=Array.isArray(T[O])?T[O]:[T[O]];for(let N=0,E=D.length;N<E;N++){const z=D[N];if(M(z,O,N,B)===!0){const Q=z.__offset,$=Array.isArray(z.value)?z.value:[z.value];let ae=0;for(let K=0;K<$.length;K++){const oe=$[K],ue=b(oe);typeof oe=="number"||typeof oe=="boolean"?(z.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,Q+ae,z.__data)):oe.isMatrix3?(z.__data[0]=oe.elements[0],z.__data[1]=oe.elements[1],z.__data[2]=oe.elements[2],z.__data[3]=0,z.__data[4]=oe.elements[3],z.__data[5]=oe.elements[4],z.__data[6]=oe.elements[5],z.__data[7]=0,z.__data[8]=oe.elements[6],z.__data[9]=oe.elements[7],z.__data[10]=oe.elements[8],z.__data[11]=0):(oe.toArray(z.__data,ae),ae+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(L,C,T,B){const O=L.value,I=C+"_"+T;if(B[I]===void 0)return typeof O=="number"||typeof O=="boolean"?B[I]=O:B[I]=O.clone(),!0;{const D=B[I];if(typeof O=="number"||typeof O=="boolean"){if(D!==O)return B[I]=O,!0}else if(D.equals(O)===!1)return D.copy(O),!0}return!1}function w(L){const C=L.uniforms;let T=0;const B=16;for(let I=0,D=C.length;I<D;I++){const N=Array.isArray(C[I])?C[I]:[C[I]];for(let E=0,z=N.length;E<z;E++){const Q=N[E],$=Array.isArray(Q.value)?Q.value:[Q.value];for(let ae=0,K=$.length;ae<K;ae++){const oe=$[ae],ue=b(oe),H=T%B,de=H%ue.boundary,le=H+de;T+=de,le!==0&&B-le<ue.storage&&(T+=B-le),Q.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=T,T+=ue.storage}}}const O=T%B;return O>0&&(T+=B-O),L.__size=T,L.__cache={},this}function b(L){const C={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(C.boundary=4,C.storage=4):L.isVector2?(C.boundary=8,C.storage=8):L.isVector3||L.isColor?(C.boundary=16,C.storage=12):L.isVector4?(C.boundary=16,C.storage=16):L.isMatrix3?(C.boundary=48,C.storage=48):L.isMatrix4?(C.boundary=64,C.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),C}function S(L){const C=L.target;C.removeEventListener("dispose",S);const T=d.indexOf(C.__bindingPointIndex);d.splice(T,1),s.deleteBuffer(o[C.id]),delete o[C.id],delete l[C.id]}function m(){for(const L in o)s.deleteBuffer(o[L]);d=[],o={},l={}}return{bind:h,update:g,dispose:m}}class rb{constructor(e={}){const{canvas:t=Xy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const w=new Uint32Array(4),b=new Int32Array(4);let S=null,m=null;const L=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Or,this.toneMappingExposure=1;const T=this;let B=!1,O=0,I=0,D=null,N=-1,E=null;const z=new Jt,Q=new Jt;let $=null;const ae=new _t(0);let K=0,oe=t.width,ue=t.height,H=1,de=null,le=null;const F=new Jt(0,0,oe,ue),te=new Jt(0,0,oe,ue);let Ce=!1;const Z=new sf;let he=!1,ge=!1;const fe=new Bt,Ae=new Bt,be=new V,We=new Jt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Lt(){return D===null?H:1}let X=r;function qt(P,Y){return t.getContext(P,Y)}try{const P={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kh}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),X===null){const Y="webgl2";if(X=qt(Y,P),X===null)throw qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,ht,et,Dt,Je,U,R,ne,xe,_e,pe,Xe,Le,Fe,xt,Me,Be,it,st,je,yt,ct,Pt,W;function De(){pt=new cE(X),pt.init(),ct=new $w(X,pt),ht=new iE(X,pt,e,ct),et=new Ww(X,pt),ht.reverseDepthBuffer&&y&&et.buffers.depth.setReversed(!0),Dt=new hE(X),Je=new Nw,U=new Yw(X,pt,et,Je,ht,ct,Dt),R=new sE(T),ne=new lE(T),xe=new _1(X),Pt=new tE(X,xe),_e=new uE(X,xe,Dt,Pt),pe=new pE(X,_e,xe,Dt),st=new fE(X,ht,U),Me=new rE(Je),Xe=new Rw(T,R,ne,pt,ht,Pt,Me),Le=new nb(T,Je),Fe=new Lw,xt=new Fw(pt),it=new eE(T,R,ne,et,pe,M,h),Be=new Vw(T,pe,ht),W=new ib(X,Dt,ht,et),je=new nE(X,pt,Dt),yt=new dE(X,pt,Dt),Dt.programs=Xe.programs,T.capabilities=ht,T.extensions=pt,T.properties=Je,T.renderLists=Fe,T.shadowMap=Be,T.state=et,T.info=Dt}De();const ce=new eb(T,X);this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(P){P!==void 0&&(H=P,this.setSize(oe,ue,!1))},this.getSize=function(P){return P.set(oe,ue)},this.setSize=function(P,Y,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=P,ue=Y,t.width=Math.floor(P*H),t.height=Math.floor(Y*H),re===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(oe*H,ue*H).floor()},this.setDrawingBufferSize=function(P,Y,re){oe=P,ue=Y,H=re,t.width=Math.floor(P*re),t.height=Math.floor(Y*re),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(F)},this.setViewport=function(P,Y,re,se){P.isVector4?F.set(P.x,P.y,P.z,P.w):F.set(P,Y,re,se),et.viewport(z.copy(F).multiplyScalar(H).round())},this.getScissor=function(P){return P.copy(te)},this.setScissor=function(P,Y,re,se){P.isVector4?te.set(P.x,P.y,P.z,P.w):te.set(P,Y,re,se),et.scissor(Q.copy(te).multiplyScalar(H).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(P){et.setScissorTest(Ce=P)},this.setOpaqueSort=function(P){de=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(P=!0,Y=!0,re=!0){let se=0;if(P){let q=!1;if(D!==null){const Te=D.texture.format;q=Te===nf||Te===tf||Te===ef}if(q){const Te=D.texture.type,Ee=Te===sr||Te===ds||Te===_a||Te===xo||Te===Jh||Te===Qh,Ye=it.getClearColor(),Ve=it.getClearAlpha(),ot=Ye.r,lt=Ye.g,$e=Ye.b;Ee?(w[0]=ot,w[1]=lt,w[2]=$e,w[3]=Ve,X.clearBufferuiv(X.COLOR,0,w)):(b[0]=ot,b[1]=lt,b[2]=$e,b[3]=Ve,X.clearBufferiv(X.COLOR,0,b))}else se|=X.COLOR_BUFFER_BIT}Y&&(se|=X.DEPTH_BUFFER_BIT),re&&(se|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Fe.dispose(),xt.dispose(),Je.dispose(),R.dispose(),ne.dispose(),pe.dispose(),Pt.dispose(),W.dispose(),Xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",vs),ce.removeEventListener("sessionend",or),ki.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=Dt.autoReset,Y=Be.enabled,re=Be.autoUpdate,se=Be.needsUpdate,q=Be.type;De(),Dt.autoReset=P,Be.enabled=Y,Be.autoUpdate=re,Be.needsUpdate=se,Be.type=q}function Ue(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ut(P){const Y=P.target;Y.removeEventListener("dispose",ut),jt(Y)}function jt(P){rn(P),Je.remove(P)}function rn(P){const Y=Je.get(P).programs;Y!==void 0&&(Y.forEach(function(re){Xe.releaseProgram(re)}),P.isShaderMaterial&&Xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,re,se,q,Te){Y===null&&(Y=wt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Ra(P,Y,re,se,q);et.setMaterial(se,Ee);let Ve=re.index,ot=1;if(se.wireframe===!0){if(Ve=_e.getWireframeAttribute(re),Ve===void 0)return;ot=2}const lt=re.drawRange,$e=re.attributes.position;let Et=lt.start*ot,Nt=(lt.start+lt.count)*ot;Te!==null&&(Et=Math.max(Et,Te.start*ot),Nt=Math.min(Nt,(Te.start+Te.count)*ot)),Ve!==null?(Et=Math.max(Et,0),Nt=Math.min(Nt,Ve.count)):$e!=null&&(Et=Math.max(Et,0),Nt=Math.min(Nt,$e.count));const Mt=Nt-Et;if(Mt<0||Mt===1/0)return;Pt.setup(q,se,Ye,re,Ve);let _n,dt=je;if(Ve!==null&&(_n=xe.get(Ve),dt=yt,dt.setIndex(_n)),q.isMesh)se.wireframe===!0?(et.setLineWidth(se.wireframeLinewidth*Lt()),dt.setMode(X.LINES)):dt.setMode(X.TRIANGLES);else if(q.isLine){let Ke=se.linewidth;Ke===void 0&&(Ke=1),et.setLineWidth(Ke*Lt()),q.isLineSegments?dt.setMode(X.LINES):q.isLineLoop?dt.setMode(X.LINE_LOOP):dt.setMode(X.LINE_STRIP)}else q.isPoints?dt.setMode(X.POINTS):q.isSprite&&dt.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ke=q._multiDrawStarts,di=q._multiDrawCounts,Ct=q._multiDrawCount,yn=Ve?xe.get(Ve).bytesPerElement:1,hi=Je.get(se).currentProgram.getUniforms();for(let sn=0;sn<Ct;sn++)hi.setValue(X,"_gl_DrawID",sn),dt.render(Ke[sn]/yn,di[sn])}else if(q.isInstancedMesh)dt.renderInstances(Et,Mt,q.count);else if(re.isInstancedBufferGeometry){const Ke=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,di=Math.min(re.instanceCount,Ke);dt.renderInstances(Et,Mt,di)}else dt.render(Et,Mt)};function bt(P,Y,re){P.transparent===!0&&P.side===Zn&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,_s(P,Y,re),P.side=Fr,P.needsUpdate=!0,_s(P,Y,re),P.side=Zn):_s(P,Y,re)}this.compile=function(P,Y,re=null){re===null&&(re=P),m=xt.get(re),m.init(Y),C.push(m),re.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),P!==re&&P.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const se=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Te=q.material;if(Te)if(Array.isArray(Te))for(let Ee=0;Ee<Te.length;Ee++){const Ye=Te[Ee];bt(Ye,re,q),se.add(Ye)}else bt(Te,re,q),se.add(Te)}),C.pop(),m=null,se},this.compileAsync=function(P,Y,re=null){const se=this.compile(P,Y,re);return new Promise(q=>{function Te(){if(se.forEach(function(Ee){Je.get(Ee).currentProgram.isReady()&&se.delete(Ee)}),se.size===0){q(P);return}setTimeout(Te,10)}pt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Un=null;function Cn(P){Un&&Un(P)}function vs(){ki.stop()}function or(){ki.start()}const ki=new qg;ki.setAnimationLoop(Cn),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(P){Un=P,ce.setAnimationLoop(P),P===null?ki.stop():ki.start()},ce.addEventListener("sessionstart",vs),ce.addEventListener("sessionend",or),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Y),Y=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,Y,D),m=xt.get(P,C.length),m.init(Y),C.push(m),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Ae),ge=this.localClippingEnabled,he=Me.init(this.clippingPlanes,ge),S=Fe.get(P,L.length),S.init(),L.push(S),ce.enabled===!0&&ce.isPresenting===!0){const Te=T.xr.getDepthSensingMesh();Te!==null&&Fi(Te,Y,-1/0,T.sortObjects)}Fi(P,Y,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(de,le),gt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,gt&&it.addToRenderList(S,P),this.info.render.frame++,he===!0&&Me.beginShadows();const re=m.state.shadowsArray;Be.render(re,P,Y),he===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=S.opaque,q=S.transmissive;if(m.setupLights(),Y.isArrayCamera){const Te=Y.cameras;if(q.length>0)for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];jr(se,q,P,Ve)}gt&&it.render(P);for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];Br(S,P,Ve,Ve.viewport)}}else q.length>0&&jr(se,q,P,Y),gt&&it.render(P),Br(S,P,Y);D!==null&&(U.updateMultisampleRenderTarget(D),U.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(T,P,Y),Pt.resetDefaultState(),N=-1,E=null,C.pop(),C.length>0?(m=C[C.length-1],he===!0&&Me.setGlobalState(T.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?S=L[L.length-1]:S=null};function Fi(P,Y,re,se){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){se&&We.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ae);const Ee=pe.update(P),Ye=P.material;Ye.visible&&S.push(P,Ee,Ye,re,We.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const Ee=pe.update(P),Ye=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),We.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(P.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ye)){const Ve=Ee.groups;for(let ot=0,lt=Ve.length;ot<lt;ot++){const $e=Ve[ot],Et=Ye[$e.materialIndex];Et&&Et.visible&&S.push(P,Ee,Et,re,We.z,$e)}}else Ye.visible&&S.push(P,Ee,Ye,re,We.z,null)}}const Te=P.children;for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++)Fi(Te[Ee],Y,re,se)}function Br(P,Y,re,se){const q=P.opaque,Te=P.transmissive,Ee=P.transparent;m.setupLightsView(re),he===!0&&Me.setGlobalState(T.clippingPlanes,re),se&&et.viewport(z.copy(se)),q.length>0&&ar(q,Y,re),Te.length>0&&ar(Te,Y,re),Ee.length>0&&ar(Ee,Y,re),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function jr(P,Y,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[se.id]===void 0&&(m.state.transmissionRenderTarget[se.id]=new hs(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?ba:sr,minFilter:us,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Te=m.state.transmissionRenderTarget[se.id],Ee=se.viewport||z;Te.setSize(Ee.z,Ee.w);const Ye=T.getRenderTarget();T.setRenderTarget(Te),T.getClearColor(ae),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),gt&&it.render(re);const Ve=T.toneMapping;T.toneMapping=Or;const ot=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),m.setupLightsView(se),he===!0&&Me.setGlobalState(T.clippingPlanes,se),ar(P,re,se),U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te),pt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let $e=0,Et=Y.length;$e<Et;$e++){const Nt=Y[$e],Mt=Nt.object,_n=Nt.geometry,dt=Nt.material,Ke=Nt.group;if(dt.side===Zn&&Mt.layers.test(se.layers)){const di=dt.side;dt.side=Gn,dt.needsUpdate=!0,Aa(Mt,re,se,_n,dt,Ke),dt.side=di,dt.needsUpdate=!0,lt=!0}}lt===!0&&(U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te))}T.setRenderTarget(Ye),T.setClearColor(ae,K),ot!==void 0&&(se.viewport=ot),T.toneMapping=Ve}function ar(P,Y,re){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Te=P.length;q<Te;q++){const Ee=P[q],Ye=Ee.object,Ve=Ee.geometry,ot=se===null?Ee.material:se,lt=Ee.group;Ye.layers.test(re.layers)&&Aa(Ye,Y,re,Ve,ot,lt)}}function Aa(P,Y,re,se,q,Te){P.onBeforeRender(T,Y,re,se,q,Te),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(T,Y,re,se,P,Te),q.transparent===!0&&q.side===Zn&&q.forceSinglePass===!1?(q.side=Gn,q.needsUpdate=!0,T.renderBufferDirect(re,Y,se,q,P,Te),q.side=Fr,q.needsUpdate=!0,T.renderBufferDirect(re,Y,se,q,P,Te),q.side=Zn):T.renderBufferDirect(re,Y,se,q,P,Te),P.onAfterRender(T,Y,re,se,q,Te)}function _s(P,Y,re){Y.isScene!==!0&&(Y=wt);const se=Je.get(P),q=m.state.lights,Te=m.state.shadowsArray,Ee=q.state.version,Ye=Xe.getParameters(P,q.state,Te,Y,re),Ve=Xe.getProgramCacheKey(Ye);let ot=se.programs;se.environment=P.isMeshStandardMaterial?Y.environment:null,se.fog=Y.fog,se.envMap=(P.isMeshStandardMaterial?ne:R).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,ot===void 0&&(P.addEventListener("dispose",ut),ot=new Map,se.programs=ot);let lt=ot.get(Ve);if(lt!==void 0){if(se.currentProgram===lt&&se.lightsStateVersion===Ee)return bi(P,Ye),lt}else Ye.uniforms=Xe.getUniforms(P),P.onBeforeCompile(Ye,T),lt=Xe.acquireProgram(Ye,Ve),ot.set(Ve,lt),se.uniforms=Ye.uniforms;const $e=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Me.uniform),bi(P,Ye),se.needsLights=Pc(P),se.lightsStateVersion=Ee,se.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),se.currentProgram=lt,se.uniformsList=null,lt}function Ca(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=mc.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function bi(P,Y){const re=Je.get(P);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function Ra(P,Y,re,se,q){Y.isScene!==!0&&(Y=wt),U.resetTextureUnits();const Te=Y.fog,Ee=se.isMeshStandardMaterial?Y.environment:null,Ye=D===null?T.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:So,Ve=(se.isMeshStandardMaterial?ne:R).get(se.envMap||Ee),ot=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,lt=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),$e=!!re.morphAttributes.position,Et=!!re.morphAttributes.normal,Nt=!!re.morphAttributes.color;let Mt=Or;se.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=T.toneMapping);const _n=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,dt=_n!==void 0?_n.length:0,Ke=Je.get(se),di=m.state.lights;if(he===!0&&(ge===!0||P!==E)){const Rn=P===E&&se.id===N;Me.setState(se,P,Rn)}let Ct=!1;se.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==di.state.version||Ke.outputColorSpace!==Ye||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==Ve||se.fog===!0&&Ke.fog!==Te||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Me.numPlanes||Ke.numIntersection!==Me.numIntersection)||Ke.vertexAlphas!==ot||Ke.vertexTangents!==lt||Ke.morphTargets!==$e||Ke.morphNormals!==Et||Ke.morphColors!==Nt||Ke.toneMapping!==Mt||Ke.morphTargetsCount!==dt)&&(Ct=!0):(Ct=!0,Ke.__version=se.version);let yn=Ke.currentProgram;Ct===!0&&(yn=_s(se,Y,q));let hi=!1,sn=!1,Ti=!1;const Ft=yn.getUniforms(),Jn=Ke.uniforms;if(et.useProgram(yn.program)&&(hi=!0,sn=!0,Ti=!0),se.id!==N&&(N=se.id,sn=!0),hi||E!==P){et.buffers.depth.getReversed()?(fe.copy(P.projectionMatrix),$y(fe),qy(fe),Ft.setValue(X,"projectionMatrix",fe)):Ft.setValue(X,"projectionMatrix",P.projectionMatrix),Ft.setValue(X,"viewMatrix",P.matrixWorldInverse);const Qn=Ft.map.cameraPosition;Qn!==void 0&&Qn.setValue(X,be.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&Ft.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Ft.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,sn=!0,Ti=!0)}if(q.isSkinnedMesh){Ft.setOptional(X,q,"bindMatrix"),Ft.setOptional(X,q,"bindMatrixInverse");const Rn=q.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ft.setValue(X,"boneTexture",Rn.boneTexture,U))}q.isBatchedMesh&&(Ft.setOptional(X,q,"batchingTexture"),Ft.setValue(X,"batchingTexture",q._matricesTexture,U),Ft.setOptional(X,q,"batchingIdTexture"),Ft.setValue(X,"batchingIdTexture",q._indirectTexture,U),Ft.setOptional(X,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(X,"batchingColorTexture",q._colorsTexture,U));const zi=re.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&st.update(q,re,yn),(sn||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,Ft.setValue(X,"receiveShadow",q.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Jn.envMap.value=Ve,Jn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Y.environment!==null&&(Jn.envMapIntensity.value=Y.environmentIntensity),sn&&(Ft.setValue(X,"toneMappingExposure",T.toneMappingExposure),Ke.needsLights&&Na(Jn,Ti),Te&&se.fog===!0&&Le.refreshFogUniforms(Jn,Te),Le.refreshMaterialUniforms(Jn,se,H,ue,m.state.transmissionRenderTarget[P.id]),mc.upload(X,Ca(Ke),Jn,U)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(mc.upload(X,Ca(Ke),Jn,U),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Ft.setValue(X,"center",q.center),Ft.setValue(X,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(X,"normalMatrix",q.normalMatrix),Ft.setValue(X,"modelMatrix",q.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Rn=se.uniformsGroups;for(let Qn=0,On=Rn.length;Qn<On;Qn++){const Pa=Rn[Qn];W.update(Pa,yn),W.bind(Pa,yn)}}return yn}function Na(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Pc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,Y,re){Je.get(P.texture).__webglTexture=Y,Je.get(P.depthTexture).__webglTexture=re;const se=Je.get(P);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const re=Je.get(P);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,re=0){D=P,O=Y,I=re;let se=!0,q=null,Te=!1,Ee=!1;if(P){const Ve=Je.get(P);if(Ve.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(X.FRAMEBUFFER,null),se=!1;else if(Ve.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Ve.__hasExternalTextures)U.rebindTextures(P,Je.get(P.texture).__webglTexture,Je.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const $e=P.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&Je.has($e)&&(P.width!==$e.image.width||P.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const ot=P.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ee=!0);const lt=Je.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(lt[Y])?q=lt[Y][re]:q=lt[Y],Te=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?q=Je.get(P).__webglMultisampledFramebuffer:Array.isArray(lt)?q=lt[re]:q=lt,z.copy(P.viewport),Q.copy(P.scissor),$=P.scissorTest}else z.copy(F).multiplyScalar(H).floor(),Q.copy(te).multiplyScalar(H).floor(),$=Ce;if(et.bindFramebuffer(X.FRAMEBUFFER,q)&&se&&et.drawBuffers(P,q),et.viewport(z),et.scissor(Q),et.setScissorTest($),Te){const Ve=Je.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,re)}else if(Ee){const Ve=Je.get(P.texture),ot=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,re||0,ot)}N=-1},this.readRenderTargetPixels=function(P,Y,re,se,q,Te,Ee){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){et.bindFramebuffer(X.FRAMEBUFFER,Ye);try{const Ve=P.texture,ot=Ve.format,lt=Ve.type;if(!ht.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-se&&re>=0&&re<=P.height-q&&X.readPixels(Y,re,se,q,ct.convert(ot),ct.convert(lt),Te)}finally{const Ve=D!==null?Je.get(D).__webglFramebuffer:null;et.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,Y,re,se,q,Te,Ee){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){const Ve=P.texture,ot=Ve.format,lt=Ve.type;if(!ht.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-se&&re>=0&&re<=P.height-q){et.bindFramebuffer(X.FRAMEBUFFER,Ye);const $e=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(Y,re,se,q,ct.convert(ot),ct.convert(lt),0);const Et=D!==null?Je.get(D).__webglFramebuffer:null;et.bindFramebuffer(X.FRAMEBUFFER,Et);const Nt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Yy(X,Nt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.deleteBuffer($e),X.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,re=0){P.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const se=Math.pow(2,-re),q=Math.floor(P.image.width*se),Te=Math.floor(P.image.height*se),Ee=Y!==null?Y.x:0,Ye=Y!==null?Y.y:0;U.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,re,0,0,Ee,Ye,q,Te),et.unbindTexture()},this.copyTextureToTexture=function(P,Y,re=null,se=null,q=0){P.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,P=arguments[1],Y=arguments[2],q=arguments[3]||0,re=null);let Te,Ee,Ye,Ve,ot,lt,$e,Et,Nt;const Mt=P.isCompressedTexture?P.mipmaps[q]:P.image;re!==null?(Te=re.max.x-re.min.x,Ee=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,ot=re.min.y,lt=re.isBox3?re.min.z:0):(Te=Mt.width,Ee=Mt.height,Ye=Mt.depth||1,Ve=0,ot=0,lt=0),se!==null?($e=se.x,Et=se.y,Nt=se.z):($e=0,Et=0,Nt=0);const _n=ct.convert(Y.format),dt=ct.convert(Y.type);let Ke;Y.isData3DTexture?(U.setTexture3D(Y,0),Ke=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),Ke=X.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),Ke=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);const di=X.getParameter(X.UNPACK_ROW_LENGTH),Ct=X.getParameter(X.UNPACK_IMAGE_HEIGHT),yn=X.getParameter(X.UNPACK_SKIP_PIXELS),hi=X.getParameter(X.UNPACK_SKIP_ROWS),sn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Mt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,ot),X.pixelStorei(X.UNPACK_SKIP_IMAGES,lt);const Ti=P.isDataArrayTexture||P.isData3DTexture,Ft=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Jn=Je.get(P),zi=Je.get(Y),Rn=Je.get(Jn.__renderTarget),Qn=Je.get(zi.__renderTarget);et.bindFramebuffer(X.READ_FRAMEBUFFER,Rn.__webglFramebuffer),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let On=0;On<Ye;On++)Ti&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(P).__webglTexture,q,lt+On),P.isDepthTexture?(Ft&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(Y).__webglTexture,q,Nt+On),X.blitFramebuffer(Ve,ot,Te,Ee,$e,Et,Te,Ee,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ft?X.copyTexSubImage3D(Ke,q,$e,Et,Nt+On,Ve,ot,Te,Ee):X.copyTexSubImage2D(Ke,q,$e,Et,Nt+On,Ve,ot,Te,Ee);et.bindFramebuffer(X.READ_FRAMEBUFFER,null),et.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ft?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,Mt.data):X.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,$e,Et,Mt.width,Mt.height,_n,Mt.data):X.texSubImage2D(X.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt);X.pixelStorei(X.UNPACK_ROW_LENGTH,di),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ct),X.pixelStorei(X.UNPACK_SKIP_PIXELS,yn),X.pixelStorei(X.UNPACK_SKIP_ROWS,hi),X.pixelStorei(X.UNPACK_SKIP_IMAGES,sn),q===0&&Y.generateMipmaps&&X.generateMipmap(Ke),et.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,re=null,se=null,q=0){return P.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,P=arguments[2],Y=arguments[3],q=arguments[4]||0),ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,re,se,q)},this.initRenderTarget=function(P){Je.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),et.unbindTexture()},this.resetState=function(){O=0,I=0,D=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class af{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(e),this.density=t}clone(){return new af(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sb extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ob{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=kh,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new V;class yc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Di(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array),l=Ot(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new wi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nx extends xs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const sa=new V,io=new V,ro=new V,so=new Pe,oa=new Pe,ix=new Bt,ec=new V,aa=new V,tc=new V,W0=new Pe,Vd=new Pe,X0=new Pe;class ab extends cn{constructor(e=new nx){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new An;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new ob(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new yc(r,3,0,!1)),no.setAttribute("uv",new yc(r,2,3,!1))}this.geometry=no,this.material=e,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ro.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const d=this.center;nc(ec.set(-.5,-.5,0),ro,d,io,o,l),nc(aa.set(.5,-.5,0),ro,d,io,o,l),nc(tc.set(.5,.5,0),ro,d,io,o,l),W0.set(0,0),Vd.set(1,0),X0.set(1,1);let u=e.ray.intersectTriangle(ec,aa,tc,!1,sa);if(u===null&&(nc(aa.set(-.5,.5,0),ro,d,io,o,l),Vd.set(0,1),u=e.ray.intersectTriangle(ec,tc,aa,!1,sa),u===null))return;const h=e.ray.origin.distanceTo(sa);h<e.near||h>e.far||t.push({distance:h,point:sa.clone(),uv:ci.getInterpolation(sa,ec,aa,tc,W0,Vd,X0,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function nc(s,e,t,r,o,l){so.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(oa.x=l*so.x-o*so.y,oa.y=o*so.x+l*so.y):oa.copy(so),s.copy(e),s.x+=oa.x,s.y+=oa.y,s.applyMatrix4(ix)}class pa extends xs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new V,Mc=new V,Y0=new Bt,la=new Cc,ic=new Ac,Gd=new V,$0=new V;class gc extends cn{constructor(e=new An,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Sc.fromBufferAttribute(t,o-1),Mc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Sc.distanceTo(Mc);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ic.copy(r.boundingSphere),ic.applyMatrix4(o),ic.radius+=l,e.ray.intersectsSphere(ic)===!1)return;Y0.copy(o).invert(),la.copy(e.ray).applyMatrix4(Y0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=u*u,g=this.isLineSegments?2:1,x=r.index,y=r.attributes.position;if(x!==null){const M=Math.max(0,d.start),w=Math.min(x.count,d.start+d.count);for(let b=M,S=w-1;b<S;b+=g){const m=x.getX(b),L=x.getX(b+1),C=rc(this,e,la,h,m,L);C&&t.push(C)}if(this.isLineLoop){const b=x.getX(w-1),S=x.getX(M),m=rc(this,e,la,h,b,S);m&&t.push(m)}}else{const M=Math.max(0,d.start),w=Math.min(y.count,d.start+d.count);for(let b=M,S=w-1;b<S;b+=g){const m=rc(this,e,la,h,b,b+1);m&&t.push(m)}if(this.isLineLoop){const b=rc(this,e,la,h,w-1,M);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function rc(s,e,t,r,o,l){const d=s.geometry.attributes.position;if(Sc.fromBufferAttribute(d,o),Mc.fromBufferAttribute(d,l),t.distanceSqToSegment(Sc,Mc,Gd,$0)>r)return;Gd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Gd);if(!(h<e.near||h>e.far))return{distance:h,point:$0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const q0=new V,K0=new V;class lb extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)q0.fromBufferAttribute(t,o),K0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+q0.distanceTo(K0);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cb extends In{constructor(e,t,r,o,l,d,u,h,g){super(e,t,r,o,l,d,u,h,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let d=1;d<=e;d++)r=this.getPoint(d/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let d;t?d=t:d=e*r[l-1];let u=0,h=l-1,g;for(;u<=h;)if(o=Math.floor(u+(h-u)/2),g=r[o]-d,g<0)u=o+1;else if(g>0)h=o-1;else{h=o;break}if(o=h,r[o]===d)return o/(l-1);const x=r[o],y=r[o+1]-x,M=(d-x)/y;return(o+M)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const d=this.getPoint(o),u=this.getPoint(l),h=t||(d.isVector2?new Pe:new V);return h.copy(u).sub(d).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new V,o=[],l=[],d=[],u=new V,h=new Bt;for(let M=0;M<=e;M++){const w=M/e;o[M]=this.getTangentAt(w,new V)}l[0]=new V,d[0]=new V;let g=Number.MAX_VALUE;const x=Math.abs(o[0].x),_=Math.abs(o[0].y),y=Math.abs(o[0].z);x<=g&&(g=x,r.set(1,0,0)),_<=g&&(g=_,r.set(0,1,0)),y<=g&&r.set(0,0,1),u.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],u),d[0].crossVectors(o[0],l[0]);for(let M=1;M<=e;M++){if(l[M]=l[M-1].clone(),d[M]=d[M-1].clone(),u.crossVectors(o[M-1],o[M]),u.length()>Number.EPSILON){u.normalize();const w=Math.acos(vn(o[M-1].dot(o[M]),-1,1));l[M].applyMatrix4(h.makeRotationAxis(u,w))}d[M].crossVectors(o[M],l[M])}if(t===!0){let M=Math.acos(vn(l[0].dot(l[e]),-1,1));M/=e,o[0].dot(u.crossVectors(l[0],l[e]))>0&&(M=-M);for(let w=1;w<=e;w++)l[w].applyMatrix4(h.makeRotationAxis(o[w],M*w)),d[w].crossVectors(o[w],l[w])}return{tangents:o,normals:l,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lf extends Oi{constructor(e=0,t=0,r=1,o=1,l=0,d=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=d,this.aClockwise=u,this.aRotation=h}getPoint(e,t=new Pe){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const d=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(d?l=0:l=o),this.aClockwise===!0&&!d&&(l===o?l=-o:l=l-o);const u=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(u),g=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const x=Math.cos(this.aRotation),_=Math.sin(this.aRotation),y=h-this.aX,M=g-this.aY;h=y*x-M*_+this.aX,g=y*_+M*x+this.aY}return r.set(h,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ub extends lf{constructor(e,t,r,o,l,d){super(e,t,r,r,o,l,d),this.isArcCurve=!0,this.type="ArcCurve"}}function cf(){let s=0,e=0,t=0,r=0;function o(l,d,u,h){s=l,e=u,t=-3*l+3*d-2*u-h,r=2*l-2*d+u+h}return{initCatmullRom:function(l,d,u,h,g){o(d,u,g*(u-l),g*(h-d))},initNonuniformCatmullRom:function(l,d,u,h,g,x,_){let y=(d-l)/g-(u-l)/(g+x)+(u-d)/x,M=(u-d)/x-(h-d)/(x+_)+(h-u)/_;y*=x,M*=x,o(d,u,y,M)},calc:function(l){const d=l*l,u=d*l;return s+e*l+t*d+r*u}}}const sc=new V,Wd=new cf,Xd=new cf,Yd=new cf;class db extends Oi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new V){const r=t,o=this.points,l=o.length,d=(l-(this.closed?0:1))*e;let u=Math.floor(d),h=d-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l)+1)*l:h===0&&u===l-1&&(u=l-2,h=1);let g,x;this.closed||u>0?g=o[(u-1)%l]:(sc.subVectors(o[0],o[1]).add(o[0]),g=sc);const _=o[u%l],y=o[(u+1)%l];if(this.closed||u+2<l?x=o[(u+2)%l]:(sc.subVectors(o[l-1],o[l-2]).add(o[l-1]),x=sc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let w=Math.pow(g.distanceToSquared(_),M),b=Math.pow(_.distanceToSquared(y),M),S=Math.pow(y.distanceToSquared(x),M);b<1e-4&&(b=1),w<1e-4&&(w=b),S<1e-4&&(S=b),Wd.initNonuniformCatmullRom(g.x,_.x,y.x,x.x,w,b,S),Xd.initNonuniformCatmullRom(g.y,_.y,y.y,x.y,w,b,S),Yd.initNonuniformCatmullRom(g.z,_.z,y.z,x.z,w,b,S)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(g.x,_.x,y.x,x.x,this.tension),Xd.initCatmullRom(g.y,_.y,y.y,x.y,this.tension),Yd.initCatmullRom(g.z,_.z,y.z,x.z,this.tension));return r.set(Wd.calc(h),Xd.calc(h),Yd.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new V().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Z0(s,e,t,r,o){const l=(r-e)*.5,d=(o-t)*.5,u=s*s,h=s*u;return(2*t-2*r+l+d)*h+(-3*t+3*r-2*l-d)*u+l*s+t}function hb(s,e){const t=1-s;return t*t*e}function fb(s,e){return 2*(1-s)*s*e}function pb(s,e){return s*s*e}function ma(s,e,t,r){return hb(s,e)+fb(s,t)+pb(s,r)}function mb(s,e){const t=1-s;return t*t*t*e}function gb(s,e){const t=1-s;return 3*t*t*s*e}function xb(s,e){return 3*(1-s)*s*s*e}function vb(s,e){return s*s*s*e}function ga(s,e,t,r,o){return mb(s,e)+gb(s,t)+xb(s,r)+vb(s,o)}class rx extends Oi{constructor(e=new Pe,t=new Pe,r=new Pe,o=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Pe){const r=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return r.set(ga(e,o.x,l.x,d.x,u.x),ga(e,o.y,l.y,d.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _b extends Oi{constructor(e=new V,t=new V,r=new V,o=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new V){const r=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return r.set(ga(e,o.x,l.x,d.x,u.x),ga(e,o.y,l.y,d.y,u.y),ga(e,o.z,l.z,d.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sx extends Oi{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yb extends Oi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends Oi{constructor(e=new Pe,t=new Pe,r=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Pe){const r=t,o=this.v0,l=this.v1,d=this.v2;return r.set(ma(e,o.x,l.x,d.x),ma(e,o.y,l.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sb extends Oi{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){const r=t,o=this.v0,l=this.v1,d=this.v2;return r.set(ma(e,o.x,l.x,d.x),ma(e,o.y,l.y,d.y),ma(e,o.z,l.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ax extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const r=t,o=this.points,l=(o.length-1)*e,d=Math.floor(l),u=l-d,h=o[d===0?d:d-1],g=o[d],x=o[d>o.length-2?o.length-1:d+1],_=o[d>o.length-3?o.length-1:d+2];return r.set(Z0(u,h.x,g.x,x.x,_.x),Z0(u,h.y,g.y,x.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Pe().fromArray(o))}return this}}var J0=Object.freeze({__proto__:null,ArcCurve:ub,CatmullRomCurve3:db,CubicBezierCurve:rx,CubicBezierCurve3:_b,EllipseCurve:lf,LineCurve:sx,LineCurve3:yb,QuadraticBezierCurve:ox,QuadraticBezierCurve3:Sb,SplineCurve:ax});class Mb extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new J0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const d=o[l]-r,u=this.curves[l],h=u.getLength(),g=h===0?0:1-d/h;return u.getPointAt(g,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const d=l[o],u=d.isEllipseCurve?e*2:d.isLineCurve||d.isLineCurve3?1:d.isSplineCurve?e*d.points.length:e,h=d.getPoints(u);for(let g=0;g<h.length;g++){const x=h[g];r&&r.equals(x)||(t.push(x),r=x)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new J0[o.type]().fromJSON(o))}return this}}class Q0 extends Mb{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new sx(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new ox(this.currentPoint.clone(),new Pe(e,t),new Pe(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,d){const u=new rx(this.currentPoint.clone(),new Pe(e,t),new Pe(r,o),new Pe(l,d));return this.curves.push(u),this.currentPoint.set(l,d),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new ax(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,d){const u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+u,t+h,r,o,l,d),this}absarc(e,t,r,o,l,d){return this.absellipse(e,t,r,r,o,l,d),this}ellipse(e,t,r,o,l,d,u,h){const g=this.currentPoint.x,x=this.currentPoint.y;return this.absellipse(e+g,t+x,r,o,l,d,u,h),this}absellipse(e,t,r,o,l,d,u,h){const g=new lf(e,t,r,o,l,d,u,h);if(this.curves.length>0){const _=g.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(g);const x=g.getPoint(1);return this.currentPoint.copy(x),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ya extends An{constructor(e=1,t=1,r=1,o=32,l=1,d=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:h};const g=this;o=Math.floor(o),l=Math.floor(l);const x=[],_=[],y=[],M=[];let w=0;const b=[],S=r/2;let m=0;L(),d===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(x),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(y,3)),this.setAttribute("uv",new nn(M,2));function L(){const T=new V,B=new V;let O=0;const I=(t-e)/r;for(let D=0;D<=l;D++){const N=[],E=D/l,z=E*(t-e)+e;for(let Q=0;Q<=o;Q++){const $=Q/o,ae=$*h+u,K=Math.sin(ae),oe=Math.cos(ae);B.x=z*K,B.y=-E*r+S,B.z=z*oe,_.push(B.x,B.y,B.z),T.set(K,I,oe).normalize(),y.push(T.x,T.y,T.z),M.push($,1-E),N.push(w++)}b.push(N)}for(let D=0;D<o;D++)for(let N=0;N<l;N++){const E=b[N][D],z=b[N+1][D],Q=b[N+1][D+1],$=b[N][D+1];(e>0||N!==0)&&(x.push(E,z,$),O+=3),(t>0||N!==l-1)&&(x.push(z,Q,$),O+=3)}g.addGroup(m,O,0),m+=O}function C(T){const B=w,O=new Pe,I=new V;let D=0;const N=T===!0?e:t,E=T===!0?1:-1;for(let Q=1;Q<=o;Q++)_.push(0,S*E,0),y.push(0,E,0),M.push(.5,.5),w++;const z=w;for(let Q=0;Q<=o;Q++){const ae=Q/o*h+u,K=Math.cos(ae),oe=Math.sin(ae);I.x=N*oe,I.y=S*E,I.z=N*K,_.push(I.x,I.y,I.z),y.push(0,E,0),O.x=K*.5+.5,O.y=oe*.5*E+.5,M.push(O.x,O.y),w++}for(let Q=0;Q<o;Q++){const $=B+Q,ae=z+Q;T===!0?x.push(ae,ae+1,$):x.push(ae+1,ae,$),D+=3}g.addGroup(m,D,T===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lx extends Q0{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Q0().fromJSON(o))}return this}}const Eb={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=cx(s,0,o,t,!0);const d=[];if(!l||l.next===l.prev)return d;let u,h,g,x,_,y,M;if(r&&(l=Cb(s,e,l,t)),s.length>80*t){u=g=s[0],h=x=s[1];for(let w=t;w<o;w+=t)_=s[w],y=s[w+1],_<u&&(u=_),y<h&&(h=y),_>g&&(g=_),y>x&&(x=y);M=Math.max(g-u,x-h),M=M!==0?32767/M:0}return Sa(l,d,t,u,h,M,0),d}};function cx(s,e,t,r,o){let l,d;if(o===zb(s,e,t,r)>0)for(l=e;l<t;l+=r)d=eg(l,s[l],s[l+1],d);else for(l=t-r;l>=e;l-=r)d=eg(l,s[l],s[l+1],d);return d&&Nc(d,d.next)&&(Ea(d),d=d.next),d}function ms(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(Nc(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Sa(s,e,t,r,o,l,d){if(!s)return;!d&&l&&Db(s,r,o,l);let u=s,h,g;for(;s.prev!==s.next;){if(h=s.prev,g=s.next,l?bb(s,r,o,l):wb(s)){e.push(h.i/t|0),e.push(s.i/t|0),e.push(g.i/t|0),Ea(s),s=g.next,u=g.next;continue}if(s=g,s===u){d?d===1?(s=Tb(ms(s),e,t),Sa(s,e,t,r,o,l,2)):d===2&&Ab(s,e,t,r,o,l):Sa(ms(s),e,t,r,o,l,1);break}}}function wb(s){const e=s.prev,t=s,r=s.next;if($t(e,t,r)>=0)return!1;const o=e.x,l=t.x,d=r.x,u=e.y,h=t.y,g=r.y,x=o<l?o<d?o:d:l<d?l:d,_=u<h?u<g?u:g:h<g?h:g,y=o>l?o>d?o:d:l>d?l:d,M=u>h?u>g?u:g:h>g?h:g;let w=r.next;for(;w!==e;){if(w.x>=x&&w.x<=y&&w.y>=_&&w.y<=M&&lo(o,u,l,h,d,g,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function bb(s,e,t,r){const o=s.prev,l=s,d=s.next;if($t(o,l,d)>=0)return!1;const u=o.x,h=l.x,g=d.x,x=o.y,_=l.y,y=d.y,M=u<h?u<g?u:g:h<g?h:g,w=x<_?x<y?x:y:_<y?_:y,b=u>h?u>g?u:g:h>g?h:g,S=x>_?x>y?x:y:_>y?_:y,m=Bh(M,w,e,t,r),L=Bh(b,S,e,t,r);let C=s.prevZ,T=s.nextZ;for(;C&&C.z>=m&&T&&T.z<=L;){if(C.x>=M&&C.x<=b&&C.y>=w&&C.y<=S&&C!==o&&C!==d&&lo(u,x,h,_,g,y,C.x,C.y)&&$t(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=M&&T.x<=b&&T.y>=w&&T.y<=S&&T!==o&&T!==d&&lo(u,x,h,_,g,y,T.x,T.y)&&$t(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=m;){if(C.x>=M&&C.x<=b&&C.y>=w&&C.y<=S&&C!==o&&C!==d&&lo(u,x,h,_,g,y,C.x,C.y)&&$t(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=L;){if(T.x>=M&&T.x<=b&&T.y>=w&&T.y<=S&&T!==o&&T!==d&&lo(u,x,h,_,g,y,T.x,T.y)&&$t(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Tb(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!Nc(o,l)&&ux(o,r,r.next,l)&&Ma(o,l)&&Ma(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ea(r),Ea(r.next),r=s=l),r=r.next}while(r!==s);return ms(r)}function Ab(s,e,t,r,o,l){let d=s;do{let u=d.next.next;for(;u!==d.prev;){if(d.i!==u.i&&Ob(d,u)){let h=dx(d,u);d=ms(d,d.next),h=ms(h,h.next),Sa(d,e,t,r,o,l,0),Sa(h,e,t,r,o,l,0);return}u=u.next}d=d.next}while(d!==s)}function Cb(s,e,t,r){const o=[];let l,d,u,h,g;for(l=0,d=e.length;l<d;l++)u=e[l]*r,h=l<d-1?e[l+1]*r:s.length,g=cx(s,u,h,r,!1),g===g.next&&(g.steiner=!0),o.push(Ub(g));for(o.sort(Rb),l=0;l<o.length;l++)t=Nb(o[l],t);return t}function Rb(s,e){return s.x-e.x}function Nb(s,e){const t=Pb(s,e);if(!t)return e;const r=dx(t,s);return ms(r,r.next),ms(t,t.next)}function Pb(s,e){let t=e,r=-1/0,o;const l=s.x,d=s.y;do{if(d<=t.y&&d>=t.next.y&&t.next.y!==t.y){const y=t.x+(d-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(y<=l&&y>r&&(r=y,o=t.x<t.next.x?t:t.next,y===l))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,h=o.x,g=o.y;let x=1/0,_;t=o;do l>=t.x&&t.x>=h&&l!==t.x&&lo(d<g?l:r,d,h,g,d<g?r:l,d,t.x,t.y)&&(_=Math.abs(d-t.y)/(l-t.x),Ma(t,s)&&(_<x||_===x&&(t.x>o.x||t.x===o.x&&Lb(o,t)))&&(o=t,x=_)),t=t.next;while(t!==u);return o}function Lb(s,e){return $t(s.prev,s,e.prev)<0&&$t(e.next,s,s.next)<0}function Db(s,e,t,r){let o=s;do o.z===0&&(o.z=Bh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Ib(o)}function Ib(s){let e,t,r,o,l,d,u,h,g=1;do{for(t=s,s=null,l=null,d=0;t;){for(d++,r=t,u=0,e=0;e<g&&(u++,r=r.nextZ,!!r);e++);for(h=g;u>0||h>0&&r;)u!==0&&(h===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,u--):(o=r,r=r.nextZ,h--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,g*=2}while(d>1);return s}function Bh(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ub(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lo(s,e,t,r,o,l,d,u){return(o-d)*(e-u)>=(s-d)*(l-u)&&(s-d)*(r-u)>=(t-d)*(e-u)&&(t-d)*(l-u)>=(o-d)*(r-u)}function Ob(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!kb(s,e)&&(Ma(s,e)&&Ma(e,s)&&Fb(s,e)&&($t(s.prev,s,e.prev)||$t(s,e.prev,e))||Nc(s,e)&&$t(s.prev,s,s.next)>0&&$t(e.prev,e,e.next)>0)}function $t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nc(s,e){return s.x===e.x&&s.y===e.y}function ux(s,e,t,r){const o=ac($t(s,e,t)),l=ac($t(s,e,r)),d=ac($t(t,r,s)),u=ac($t(t,r,e));return!!(o!==l&&d!==u||o===0&&oc(s,t,e)||l===0&&oc(s,r,e)||d===0&&oc(t,s,r)||u===0&&oc(t,e,r))}function oc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ac(s){return s>0?1:s<0?-1:0}function kb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ux(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ma(s,e){return $t(s.prev,s,s.next)<0?$t(s,e,s.next)>=0&&$t(s,s.prev,e)>=0:$t(s,e,s.prev)<0||$t(s,s.next,e)<0}function Fb(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function dx(s,e){const t=new jh(s.i,s.x,s.y),r=new jh(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function eg(s,e,t,r){const o=new jh(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Ea(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function jh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zb(s,e,t,r){let o=0;for(let l=e,d=t-r;l<t;l+=r)o+=(s[d]-s[l])*(s[l+1]+s[d+1]),d=l;return o}class xa{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return xa.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];tg(e),ng(r,e);let d=e.length;t.forEach(tg);for(let h=0;h<t.length;h++)o.push(d),d+=t[h].length,ng(r,t[h]);const u=Eb.triangulate(r,o);for(let h=0;h<u.length;h+=3)l.push(u.slice(h,h+3));return l}}function tg(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ng(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class wa extends An{constructor(e=.5,t=1,r=32,o=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:d},r=Math.max(3,r),o=Math.max(1,o);const u=[],h=[],g=[],x=[];let _=e;const y=(t-e)/o,M=new V,w=new Pe;for(let b=0;b<=o;b++){for(let S=0;S<=r;S++){const m=l+S/r*d;M.x=_*Math.cos(m),M.y=_*Math.sin(m),h.push(M.x,M.y,M.z),g.push(0,0,1),w.x=(M.x/t+1)/2,w.y=(M.y/t+1)/2,x.push(w.x,w.y)}_+=y}for(let b=0;b<o;b++){const S=b*(r+1);for(let m=0;m<r;m++){const L=m+S,C=L,T=L+r+1,B=L+r+2,O=L+1;u.push(C,T,O),u.push(T,B,O)}}this.setIndex(u),this.setAttribute("position",new nn(h,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uf extends An{constructor(e=new lx([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],l=[],d=[];let u=0,h=0;if(Array.isArray(e)===!1)g(e);else for(let x=0;x<e.length;x++)g(e[x]),this.addGroup(u,h,x),u+=h,h=0;this.setIndex(r),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(l,3)),this.setAttribute("uv",new nn(d,2));function g(x){const _=o.length/3,y=x.extractPoints(t);let M=y.shape;const w=y.holes;xa.isClockWise(M)===!1&&(M=M.reverse());for(let S=0,m=w.length;S<m;S++){const L=w[S];xa.isClockWise(L)===!0&&(w[S]=L.reverse())}const b=xa.triangulateShape(M,w);for(let S=0,m=w.length;S<m;S++){const L=w[S];M=M.concat(L)}for(let S=0,m=M.length;S<m;S++){const L=M[S];o.push(L.x,L.y,0),l.push(0,0,1),d.push(L.x,L.y)}for(let S=0,m=b.length;S<m;S++){const L=b[S],C=L[0]+_,T=L[1]+_,B=L[2]+_;r.push(C,T,B),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Bb(t,e)}static fromJSON(e,t){const r=[];for(let o=0,l=e.shapes.length;o<l;o++){const d=t[e.shapes[o]];r.push(d)}return new uf(r,e.curveSegments)}}function Bb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const o=s[t];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e}class Zt extends xs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fg,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class jb extends hx{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $d=new Bt,ig=new V,rg=new V;class Hb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sf,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rg),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Vb extends Hb{constructor(){super(new Kg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sg extends hx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Vb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const og=new Bt;class Gb{constructor(e,t,r=0,o=1/0){this.ray=new Cc(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new rf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,r=[]){return Hh(e,this,r,t),r.sort(ag),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Hh(e[o],this,r,t);return r.sort(ag),r}}function ag(s,e){return s.distance-e.distance}function Hh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let d=0,u=l.length;d<u;d++)Hh(l[d],e,t,!0)}}class lg{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Wb extends lb{constructor(e=10,t=10,r=4473924,o=8947848){r=new _t(r),o=new _t(o);const l=t/2,d=e/t,u=e/2,h=[],g=[];for(let y=0,M=0,w=-u;y<=t;y++,w+=d){h.push(-u,0,w,u,0,w),h.push(w,0,-u,w,0,u);const b=y===l?r:o;b.toArray(g,M),M+=3,b.toArray(g,M),M+=3,b.toArray(g,M),M+=3,b.toArray(g,M),M+=3}const x=new An;x.setAttribute("position",new nn(h,3)),x.setAttribute("color",new nn(g,3));const _=new pa({vertexColors:!0,toneMapped:!1});super(x,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Xb extends gs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);const cg={type:"change"},df={type:"start"},fx={type:"end"},lc=new Cc,ug=new Dr,Yb=Math.cos(70*Wy.DEG2RAD),ln=new V,Vn=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6;class $b extends Xb{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new fs,this._lastTargetPosition=new V,this._quat=new fs().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lg,this._sphericalDelta=new lg,this._scale=1,this._panOffset=new V,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new V,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Kb.bind(this),this._onPointerDown=qb.bind(this),this._onPointerUp=Zb.bind(this),this._onContextMenu=r2.bind(this),this._onMouseWheel=e2.bind(this),this._onKeyDown=t2.bind(this),this._onTouchStart=n2.bind(this),this._onTouchMove=i2.bind(this),this._onMouseDown=Jb.bind(this),this._onMouseMove=Qb.bind(this),this._interceptControlDown=s2.bind(this),this._interceptControlUp=o2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cg),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=d!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const u=ln.length();d=this._clampDistance(u*this._scale);const h=u-d;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const g=new V(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(u),this.object.updateMatrixWorld(),d=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(lc.origin.copy(this.object.position),lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lc.direction))<Yb?this.object.lookAt(this.target):(ug.setFromNormalAndCoplanarPoint(this.object.up,this.target),lc.intersectPlane(ug,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(cg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,d=r.width,u=r.height;this._mouse.x=o/d*2-1,this._mouse.y=-(l/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(d,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function qb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Kb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Zb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fx),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Jb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=kt.DOLLY;break;case co.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}break;case co.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(df)}function Qb(s){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function e2(s){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(s.preventDefault(),this.dispatchEvent(df),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fx))}function t2(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function n2(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=kt.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=kt.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(df)}function i2(s){switch(this._trackPointer(s),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=kt.NONE}}function r2(s){this.enabled!==!1&&s.preventDefault()}function s2(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o2(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const da=(s,e,t=0)=>[s,t,-e];function ha(s,e="#38bdf8",t="rgba(5,8,13,0.78)"){const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.fillStyle=t,o.beginPath(),o.roundRect(6,8,244,48,10),o.fill(),o.strokeStyle=e,o.lineWidth=3,o.stroke(),o.font="bold 26px Inter, sans-serif",o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",o.fillText(s,128,33);const l=new cb(r);l.needsUpdate=!0;const d=new nx({map:l,transparent:!0,depthTest:!1}),u=new ab(d);return u.scale.set(2.4,.6,1),u}function a2(s){const e=new ui;e.userData={robotId:s};const t=new Zt({color:1450030,metalness:.65,roughness:.35}),r=new vt(new Gt(.95,.24,.68),t);r.position.y=.2,r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=new Zt({color:2241095,metalness:.5,roughness:.4}),l=new vt(new Gt(.84,.08,.58),o);l.position.y=.35,l.castShadow=!0,e.add(l);const d=new Zt({color:55551,emissive:55551,emissiveIntensity:1.5,roughness:.2}),u=new vt(new Gt(.98,.045,.71),d);u.position.y=.26,u.name="ledStrip",e.add(u);const h=new vt(new Gt(.06,.08,.42),new Zt({color:14742270,emissive:3718648,emissiveIntensity:1.8}));h.position.set(.47,.29,0),e.add(h);const g=new ya(.11,.11,.09,14);g.rotateX(Math.PI/2);const x=new Zt({color:988970,roughness:.85,metalness:.1}),_=[[.28,.36],[.28,-.36],[-.28,.36],[-.28,-.36]];for(const[m,L]of _){const C=new vt(g,x);C.position.set(m,.11,L),C.castShadow=!0,e.add(C)}const y=new vt(new ya(.09,.11,.11,16),new Zt({color:959977,emissive:165063,emissiveIntensity:.9,metalness:.8,roughness:.15}));y.position.set(.26,.44,0),e.add(y);const M=new Zt({color:14261074,roughness:.72,metalness:.05}),w=new vt(new Gt(.54,.38,.46),M);w.position.set(-.08,.58,0),w.castShadow=!0,w.visible=!1,w.name="cargoBox";const b=new vt(new Gt(.55,.05,.12),new Zt({color:3718648,roughness:.4}));b.position.set(0,.18,0),w.add(b),e.add(w);const S=new vt(new wa(.62,.72,32),new kr({color:55551,side:Zn,transparent:!0,opacity:.22}));return S.rotation.x=-Math.PI/2,S.position.y=.02,S.name="selectRing",e.add(S),e}function xc(s,e,t=3.2,r=1.1){const o=new ui;o.position.set(s,0,e);const l=new Zt({color:2504009,metalness:.72,roughness:.35}),d=new Zt({color:959977,metalness:.45,roughness:.45}),u=[11828292,9265976,3900150,4674921,165063,14251782],h=2.8;for(const x of[-t/2,t/2])for(const _ of[-r/2,r/2]){const y=new vt(new Gt(.09,h,.09),l);y.position.set(x,h/2,_),y.castShadow=!0,y.receiveShadow=!0,o.add(y)}return[.22,1.12,2.02].forEach((x,_)=>{const y=new vt(new Gt(t+.06,.07,r+.06),d);y.position.y=x,y.castShadow=!0,y.receiveShadow=!0,o.add(y);for(let M=0;M<2;M++){const w=-t/4+M*(t/2),b=new vt(new Gt(1.15,.08,.9),new Zt({color:7031855,roughness:.9}));b.position.set(w,x+.08,0),o.add(b);const S=Math.abs(Math.floor(s*7+e*13+_*3+M*5));if(S%5!==0){const m=.42+S%3*.1,L=new vt(new Gt(.95,m,.72),new Zt({color:u[S%u.length],roughness:.65,metalness:.1}));L.position.set(w,x+.12+m/2,0),L.castShadow=!0,L.receiveShadow=!0,o.add(L)}}}),o}function l2(s){const e=new ui,t=s.nodes.map(T=>T.pose.x),r=s.nodes.map(T=>T.pose.y),o=Math.min(...t)-3.5,l=Math.max(...t)+3.5,d=Math.min(...r)-3.2,u=Math.max(...r)+3.2,h=l-o,g=u-d,x=(o+l)/2,_=-(d+u)/2,y=new vt(new ps(h,g),new Zt({color:725532,roughness:.88,metalness:.12}));y.rotation.x=-Math.PI/2,y.position.set(x,0,_),y.receiveShadow=!0,e.add(y);const M=new Wb(Math.max(h,g)+2,Math.round(Math.max(h,g)+2),1454412,991027);M.position.set(x,.006,_),e.add(M);const w=new Zt({color:923430,roughness:.65,metalness:.45,transparent:!0,opacity:.55}),b=new vt(new Gt(h,3.2,.2),w);b.position.set(x,1.6,_-g/2),e.add(b);const S=new vt(new Gt(.2,3.2,g),w);S.position.set(x-h/2,1.6,_),e.add(S);const m=new vt(new Gt(.2,3.2,g),w);m.position.set(x+h/2,1.6,_),e.add(m);const L=new Map(s.nodes.map(T=>[T.id,T])),C=new kr({color:1981023});for(const T of s.edges){const B=L.get(T.start_node),O=L.get(T.end_node);if(!B||!O)continue;const I=O.pose.x-B.pose.x,D=O.pose.y-B.pose.y,N=Math.hypot(I,D),E=new vt(new ps(N,.62),C);E.rotation.x=-Math.PI/2,E.rotation.z=Math.atan2(D,I),E.position.set((B.pose.x+O.pose.x)/2,.012,-(B.pose.y+O.pose.y)/2),e.add(E)}for(const T of s.zones){if(!T.polygon||T.polygon.length<3)continue;const B=new lx;T.polygon.forEach(([N,E],z)=>{z===0?B.moveTo(N,E):B.lineTo(N,E)}),B.closePath();const O=new uf(B);O.rotateX(-Math.PI/2);const I=T.zone_type==="speed_limit"?16096779:T.zone_type==="keep_out"?15680580:10033947,D=new vt(O,new kr({color:I,transparent:!0,opacity:T.active?.14:.04,side:Zn}));D.position.y=.018,e.add(D)}for(const T of s.assets){const[B,,O]=da(T.pose.x,T.pose.y);if(T.asset_type==="pick_station"){const I=new vt(new Gt(1.7,.06,1.5),new Zt({color:805486,emissive:165063,emissiveIntensity:.45}));I.position.set(B,.03,O),e.add(I);const D=new vt(new Gt(.18,1.6,.18),new Zt({color:55551,emissive:55551,emissiveIntensity:.6}));D.position.set(B-.72,.8,O-.62),e.add(D);const N=ha(T.parent_node.toUpperCase(),"#38bdf8");N.position.set(B,1.9,O),e.add(N)}else if(T.asset_type==="drop_station"){const I=new vt(new Gt(1.8,.07,1.6),new Zt({color:413243,emissive:1096065,emissiveIntensity:.5}));I.position.set(B,.035,O),e.add(I);const D=new vt(new Gt(.22,2.2,1.7),new Zt({color:1976635,metalness:.6,roughness:.35}));D.position.set(B+.95,1.1,O),e.add(D);const N=ha(T.parent_node.toUpperCase(),"#34d399");N.position.set(B,2.1,O),e.add(N)}else if(T.asset_type==="charging_station"){const I=new vt(new ya(.75,.82,.08,24),new Zt({color:7877903,emissive:16096779,emissiveIntensity:.65}));I.position.set(B,.04,O),e.add(I);const D=new vt(new Gt(.35,1.35,.35),new Zt({color:1976635,metalness:.7,roughness:.3}));D.position.set(B,.68,O+(O<0?-.9:.9)),D.castShadow=!0,e.add(D);const N=new vt(new Gt(.18,.35,.4),new Zt({color:16498468,emissive:16096779,emissiveIntensity:1.4}));N.position.set(B,1,O+(O<0?-.9:.9)),e.add(N);const E=ha("CHG","#fbbf24");E.scale.set(1.5,.42,1),E.position.set(B,1.75,O+(O<0?-.9:.9)),e.add(E)}}if(s.name==="warehouse-ai-2"){const T=[4,0,-4],B=[-7.5,-2.5,2.5,7.5];for(const I of T)for(const D of B)I===4&&D===-2.5||e.add(xc(D,-I,3,1.05));const O=[["AISLE A",-10,-7.2],["AISLE B",-10,-3.2],["AISLE C",-10,.8],["AISLE D",-10,4.8]];for(const[I,D,N]of O){const E=ha(I,"#94a3b8","rgba(10,16,25,0.65)");E.scale.set(2,.48,1),E.position.set(D,.45,N),e.add(E)}}else for(const T of[-2.5,2.5])e.add(xc(T,-1.5,2.6,.85)),e.add(xc(T,1.5,2.6,.85));return e}function c2(){const s=Ne.useRef(null),[e,t]=Ne.useState([]),r=Re(m=>m.state),o=Re(m=>m.selectedRobotId),l=Re(m=>m.cameraMode),d=Re(m=>m.showRoutes),u=Re(m=>m.showLabels),h=Re(m=>m.showCollisions),g=Re(m=>m.showHeatmap),x=Re(m=>m.resetCameraSignal),_=Re(m=>m.compareResult),y=Re(m=>m.replayMode),M=Re(m=>m.replayFrame),w=Re(m=>m.selectRobot);Ne.useEffect(()=>{u||t([])},[u]);const b=y&&M&&r?{...r,robots:r.robots.map(m=>{const L=M.robots.find(C=>C.robot_id===m.robot_id);return L?{...m,pose:L.pose,status:L.status,at_node:L.at_node,battery_pct:L.battery_pct,carried_sku:L.carried_sku,destination:L.destination}:m})}:r,S=Ne.useRef(null);return Ne.useEffect(()=>{S.current&&(S.current.latestState=b,S.current.latestFlags={showRoutes:d,showLabels:u,showCollisions:h,showHeatmap:g,selectedRobotId:o,cameraMode:l})},[b,d,u,h,g,o,l]),Ne.useEffect(()=>{const m=S.current;m&&(l==="top"?(m.camera.position.set(0,32,.01),m.controls.target.set(0,0,0),m.controls.update()):l==="perspective"&&(m.camera.position.set(0,17.5,22.5),m.controls.target.set(0,0,0),m.controls.update()))},[l,x]),Ne.useEffect(()=>{const m=s.current;if(!m)return;const L=new sb;L.background=new _t(329741),L.fog=new af(329741,.014);const C=new li(46,m.clientWidth/Math.max(1,m.clientHeight),.2,160);C.position.set(0,17.5,22.5);const T=new rb({antialias:!0,powerPreference:"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio,2)),T.setSize(m.clientWidth,m.clientHeight),T.shadowMap.enabled=!0,T.shadowMap.type=wg,T.toneMapping=Tg,T.toneMappingExposure=1.15,m.appendChild(T.domElement);const B=new $b(C,T.domElement);B.enableDamping=!0,B.dampingFactor=.07,B.maxPolarAngle=Math.PI/2-.05,B.minDistance=4,B.maxDistance=58;const O=new jb(9684477,988970,.9);L.add(O);const I=new sg(15792639,1.4);I.position.set(16,26,18),I.castShadow=!0,I.shadow.mapSize.set(2048,2048),I.shadow.camera.left=-22,I.shadow.camera.right=22,I.shadow.camera.top=18,I.shadow.camera.bottom=-18,I.shadow.bias=-5e-4,L.add(I);const D=new sg(55551,.45);D.position.set(-18,12,-16),L.add(D);const N=new ui,E=new ui,z=new ui,Q=new ui;L.add(z,N,E,Q);const $={scene:L,camera:C,renderer:T,controls:B,facilityGroup:null,facilityName:"",robots:new Map,routeGroup:N,obstacleGroup:E,heatGroup:z,collisionGroup:Q,latestState:Re.getState().state,latestFlags:{showRoutes:Re.getState().showRoutes,showLabels:Re.getState().showLabels,showCollisions:Re.getState().showCollisions,showHeatmap:Re.getState().showHeatmap,selectedRobotId:Re.getState().selectedRobotId,cameraMode:Re.getState().cameraMode}};S.current=$;const ae=new Gb,K=new Pe,oe=Ce=>{var fe,Ae;const Z=T.domElement.getBoundingClientRect();K.x=(Ce.clientX-Z.left)/Z.width*2-1,K.y=-((Ce.clientY-Z.top)/Z.height)*2+1,ae.setFromCamera(K,C);const he=[];$.robots.forEach(be=>he.push(be.group));const ge=ae.intersectObjects(he,!0);if(ge.length>0){let be=ge[0].object;for(;be&&!((fe=be.userData)!=null&&fe.robotId);)be=be.parent;(Ae=be==null?void 0:be.userData)!=null&&Ae.robotId&&w(be.userData.robotId)}};T.domElement.addEventListener("pointerdown",oe);const ue=()=>{if(!m)return;const Ce=m.clientWidth,Z=Math.max(1,m.clientHeight);C.aspect=Ce/Z,C.updateProjectionMatrix(),T.setSize(Ce,Z)},H=new ResizeObserver(ue);H.observe(m);let de=0,le=0;const F=new V,te=Ce=>{de=requestAnimationFrame(te);const Z=$.latestState,he=$.latestFlags;if(Z){for(const ge of Z.robots){const fe=$.robots.get(ge.robot_id);if(!fe)continue;const[Ae,,be]=da(ge.pose.x,ge.pose.y);fe.target.set(Ae,0,be),fe.group.position.lerp(fe.target,.22);let We=ge.pose.theta-fe.curYaw;for(;We>Math.PI;)We-=Math.PI*2;for(;We<-Math.PI;)We+=Math.PI*2;fe.curYaw+=We*.22,fe.group.rotation.y=fe.curYaw;const wt=er[ge.status]??"#00d8ff",gt=fe.group.getObjectByName("ledStrip");if(gt){const qt=gt.material;qt.color.set(wt),qt.emissive.set(wt)}const Lt=fe.group.getObjectByName("cargoBox");Lt&&(Lt.visible=ge.status==="TRANSPORTING"||ge.status==="DELIVERING"||ge.load_kg>0);const X=fe.group.getObjectByName("selectRing");if(X){const qt=he.selectedRobotId===ge.robot_id,pt=X.material;pt.color.set(qt?55551:wt),pt.opacity=qt?.85:ge.status==="EMERGENCY_STOP"?.75:.2;const ht=qt?1.15+Math.sin(Ce*.006)*.1:1;X.scale.set(ht,ht,1)}}if(he.cameraMode==="follow"&&he.selectedRobotId){const ge=$.robots.get(he.selectedRobotId);if(ge){const fe=ge.group.position;B.target.lerp(new V(fe.x,.5,fe.z),.12)}}}if(B.update(),T.render(L,C),Z&&he.showLabels&&Ce-le>66){le=Ce;const ge=m.clientWidth,fe=m.clientHeight,Ae=[];for(const be of Z.robots){const We=$.robots.get(be.robot_id);if(!We)continue;F.set(We.group.position.x,1.15,We.group.position.z),F.project(C);const wt=F.z<1&&F.x>=-1.05&&F.x<=1.05&&F.y>=-1.05&&F.y<=1.05;Ae.push({id:be.robot_id,x:(F.x*.5+.5)*ge,y:(-F.y*.5+.5)*fe,status:be.status,battery:Math.round(be.battery_pct),selected:he.selectedRobotId===be.robot_id,visible:wt,carried:be.carried_sku})}t(Ae)}else he.showLabels};return de=requestAnimationFrame(te),()=>{cancelAnimationFrame(de),H.disconnect(),T.domElement.removeEventListener("pointerdown",oe),B.dispose(),T.dispose(),T.domElement.parentNode===m&&m.removeChild(T.domElement),S.current=null}},[w]),Ne.useEffect(()=>{const m=S.current;if(!m||!(r!=null&&r.facility)||m.facilityName===r.facility.name&&m.facilityGroup)return;m.facilityGroup&&m.scene.remove(m.facilityGroup);const L=l2(r.facility);m.scene.add(L),m.facilityGroup=L,m.facilityName=r.facility.name},[r==null?void 0:r.facility]),Ne.useEffect(()=>{const m=S.current;if(!m||!r)return;const L=new Set(r.robots.map(C=>C.robot_id));for(const[C,T]of m.robots)L.has(C)||(m.scene.remove(T.group),m.robots.delete(C));for(const C of r.robots)if(!m.robots.has(C.robot_id)){const T=a2(C.robot_id),[B,,O]=da(C.pose.x,C.pose.y);T.position.set(B,0,O),T.rotation.y=C.pose.theta,m.scene.add(T),m.robots.set(C.robot_id,{group:T,target:new V(B,0,O),targetYaw:C.pose.theta,curYaw:C.pose.theta})}if(m.routeGroup.clear(),d)for(const C of r.robots){const T=new _t(er[C.status]??"#00d8ff");if(C.planned_points.length>=2){const B=C.planned_points.map(([D,N])=>new V(D,.08,-N)),O=new An().setFromPoints(B),I=new gc(O,new pa({color:T,transparent:!0,opacity:o===C.robot_id?1:.65}));m.routeGroup.add(I)}if(C.actual_trail.length>=2){const B=C.actual_trail.map(([D,N])=>new V(D,.04,-N)),O=new An().setFromPoints(B),I=new gc(O,new pa({color:3718648,transparent:!0,opacity:.25}));m.routeGroup.add(I)}}m.obstacleGroup.clear();for(const C of r.obstacles){if(!C.active)continue;const T=new ui,[B,,O]=da(C.x,C.y);T.position.set(B,0,O);const I=new vt(new Gt(C.radius*1.1,.65,C.radius*.7),new Zt({color:16347926,emissive:15357964,emissiveIntensity:.45,roughness:.4}));I.position.y=.32,I.castShadow=!0,T.add(I);const D=new vt(new wa(C.radius*.85,C.radius,28),new kr({color:15680580,side:Zn,transparent:!0,opacity:.55}));D.rotation.x=-Math.PI/2,D.position.y=.03,T.add(D);const N=ha("OBSTACLE","#fb923c");N.scale.set(1.7,.42,1),N.position.y=1.15,T.add(N),m.obstacleGroup.add(T)}if(m.heatGroup.clear(),g&&r.analytics.edge_heat){const C=new Map(r.facility.nodes.map(I=>[I.id,I])),T=new Map(r.facility.edges.map(I=>[I.id,I])),B=Object.values(r.analytics.edge_heat),O=Math.max(1,...B);for(const[I,D]of Object.entries(r.analytics.edge_heat)){const N=T.get(I);if(!N)continue;const E=C.get(N.start_node),z=C.get(N.end_node);if(!E||!z)continue;const Q=Math.min(1,D/O),$=z.pose.x-E.pose.x,ae=z.pose.y-E.pose.y,K=Math.hypot($,ae),oe=Q>.65?15680580:Q>.35?16096779:440020,ue=new vt(new ps(K,.72),new kr({color:oe,transparent:!0,opacity:.1+Q*.28}));ue.rotation.x=-Math.PI/2,ue.rotation.z=Math.atan2(ae,$),ue.position.set((E.pose.x+z.pose.x)/2,.02,-(E.pose.y+z.pose.y)/2),m.heatGroup.add(ue)}}if(m.collisionGroup.clear(),h)for(const C of r.events.collisions.slice(0,8)){const[T,,B]=da(C.x,C.y),O=new vt(new wa(.45,.7,24),new kr({color:C.severity==="collision_alert"?15680580:16436245,side:Zn,transparent:!0,opacity:.65}));O.rotation.x=-Math.PI/2,O.position.set(T,.05,B),m.collisionGroup.add(O)}if(_){const C=new Map(r.facility.nodes.map(B=>[B.id,B])),T=[["dijkstra",9741240,.14],["astar",55551,.19],["congestion_astar",1096065,.24]];for(const[B,O,I]of T){const D=_.results[B];if(!(D!=null&&D.found)||D.node_ids.length<2)continue;const N=D.node_ids.map(E=>C.get(E)).filter(E=>!!E).map(E=>new V(E.pose.x,I,-E.pose.y));if(N.length>=2){const E=new gc(new An().setFromPoints(N),new pa({color:O,transparent:!0,opacity:.9}));m.routeGroup.add(E)}}}if(r.custom_shelves&&r.custom_shelves.length>0)for(const C of r.custom_shelves)m.obstacleGroup.add(xc(C.x,-C.y,1.8,1))},[r,d,h,g,o,_]),f.jsx("div",{ref:s,className:"relative h-full w-full overflow-hidden bg-[#05080d]",children:u&&e.map(m=>m.visible&&f.jsxs("div",{className:"robot-label-chip absolute",style:{left:`${m.x}px`,top:`${m.y}px`,borderColor:m.selected?"#00d8ff":er[m.status]??"#38bdf8"},children:[f.jsx("span",{className:"font-semibold text-cyan-200",children:m.id}),f.jsxs("span",{className:"ml-1.5 text-[9px] text-slate-300",children:[m.battery,"%"]}),f.jsx("div",{className:"text-[8px] uppercase tracking-wider",style:{color:er[m.status]??"#94a3b8"},children:m.status.replace("_"," ")})]},m.id))})}const dg=[{id:"overview",label:"Overview",icon:E_},{id:"fleet",label:"Fleet",icon:Gh},{id:"tasks",label:"Tasks",icon:x_},{id:"oms",label:"OMS",icon:P_},{id:"inventory",label:"Stock",icon:T_},{id:"routing",label:"Routing",icon:_g},{id:"coordination",label:"Coord",icon:mg},{id:"maintenance",label:"Health",icon:Mg},{id:"optimize",label:"Optim",icon:qh},{id:"analytics",label:"Stats",icon:d_},{id:"twin",label:"Replay",icon:gg},{id:"assistant",label:"Assist",icon:w_},{id:"scenarios",label:"Scen",icon:S_},{id:"builder",label:"Build",icon:L_}];function u2(){var x;const s=Re(_=>_.activeTab),e=Re(_=>_.drawerOpen),t=Re(_=>_.state),r=Re(_=>_.replayMode),o=Re(_=>_.replayFrame),l=Re(_=>_.toast),d=Re(_=>_.setActiveTab),u=Re(_=>_.setDrawerOpen),h=Re(_=>_.setState),g=Re(_=>_.setConnected);return Ne.useEffect(()=>{let _=!0,y=0;const M=async()=>{try{const w=await Ze.getState();_&&h(w)}catch(w){_&&g(!1,w instanceof Error?w.message:"Disconnected")}finally{_&&(y=window.setTimeout(M,350))}};return M(),()=>{_=!1,window.clearTimeout(y)}},[h,g]),f.jsxs("div",{className:"flex h-[calc(100vh-1.5rem)] w-screen flex-col overflow-hidden bg-[#05080d] text-slate-100",children:[f.jsx(ry,{}),f.jsxs("div",{className:"relative flex flex-1 overflow-hidden",children:[f.jsx("nav",{className:"glass-panel scrollbar-thin z-20 flex w-14 shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-cyan-500/15 py-1.5",children:dg.map(_=>{const y=_.icon,M=s===_.id&&e;return f.jsxs("button",{type:"button",onClick:()=>d(_.id),title:_.label,className:`flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-lg py-1 text-[8px] transition ${M?"bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"}`,children:[f.jsx(y,{className:"h-3.5 w-3.5"}),f.jsx("span",{className:"truncate",children:_.label})]},_.id)})}),f.jsxs("main",{className:"relative flex-1 overflow-hidden",children:[f.jsx(c2,{}),r&&o&&f.jsxs("div",{className:"glass-panel absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full border border-amber-400/60 bg-amber-950/70 px-4 py-1 font-mono text-[11px] font-semibold text-amber-200",children:["REPLAY MODE · t=",o.sim_time,"s"]}),f.jsx("div",{className:"glass-panel pointer-events-none absolute bottom-3 left-3 hidden flex-wrap items-center gap-2 rounded-lg px-3 py-1.5 text-[10px] md:flex",children:["NAVIGATING","TRANSPORTING","PICKING","DELIVERING","CHARGING","IDLE","EMERGENCY_STOP"].map(_=>f.jsxs("span",{className:"flex items-center gap-1 font-mono text-slate-300",children:[f.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:er[_]}}),_.replace("_"," ")]},_))}),t&&f.jsxs("div",{className:"glass-panel pointer-events-none absolute bottom-3 right-3 flex items-center gap-3 rounded-lg px-3 py-1.5 font-mono text-[11px]",children:[f.jsxs("span",{className:"text-slate-400",children:["AMRs ",f.jsxs("strong",{className:"text-cyan-300",children:[t.overview.active_robots,"/",t.overview.total_robots]})]}),f.jsxs("span",{className:"text-slate-400",children:["Done ",f.jsx("strong",{className:"text-emerald-300",children:t.overview.completed_tasks})]}),f.jsxs("span",{className:"text-slate-400",children:["Eff ",f.jsx("strong",{className:"text-cyan-200",children:Li(t.overview.warehouse_efficiency_pct)})]}),f.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-300",children:t.algorithm})]}),l&&f.jsx("div",{className:"glass-panel absolute left-1/2 top-12 z-30 -translate-x-1/2 rounded-full border border-cyan-400/50 px-4 py-1.5 text-xs font-medium text-cyan-100 shadow-lg",children:l})]}),f.jsxs("aside",{className:`glass-panel z-20 flex shrink-0 flex-col border-l border-cyan-500/20 transition-all duration-200 ${e?"w-[345px] xl:w-[375px]":"w-0 overflow-hidden border-l-0"}`,children:[f.jsxs("div",{className:"flex h-10 shrink-0 items-center justify-between border-b border-slate-800/90 px-3",children:[f.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300",children:(x=dg.find(_=>_.id===s))==null?void 0:x.label}),f.jsx("button",{type:"button",onClick:()=>u(!1),className:"rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-cyan-200",title:"Collapse drawer",children:f.jsx(f_,{className:"h-4 w-4"})})]}),f.jsxs("div",{className:"scrollbar-thin flex-1 overflow-y-auto p-3",children:[s==="overview"&&f.jsx(K_,{}),s==="fleet"&&f.jsx(W_,{}),s==="tasks"&&f.jsx(ny,{}),s==="oms"&&f.jsx(q_,{}),s==="inventory"&&f.jsx(X_,{}),s==="routing"&&f.jsx(J_,{}),s==="coordination"&&f.jsx(G_,{}),s==="maintenance"&&f.jsx(Y_,{}),s==="optimize"&&f.jsx($_,{}),s==="analytics"&&f.jsx(B_,{}),s==="twin"&&f.jsx(ty,{}),s==="assistant"&&f.jsx(H_,{}),s==="scenarios"&&f.jsx(Q_,{}),s==="builder"&&f.jsx(V_,{})]})]}),!e&&f.jsxs("button",{type:"button",onClick:()=>u(!0),className:"glass-panel absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-cyan-200 hover:border-cyan-400/60",children:[f.jsx(h_,{className:"h-3.5 w-3.5"})," Panel"]})]})]})}class d2 extends fa.Component{constructor(){super(...arguments);Im(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message}}componentDidCatch(t){console.error("Digital Twin UI error boundary caught:",t)}render(){return this.state.hasError?f.jsx("div",{className:"flex h-screen w-screen items-center justify-center bg-[#05080d] p-6 text-center text-slate-200",children:f.jsxs("div",{className:"max-w-md rounded-xl border border-rose-500/40 bg-[#0b111a] p-6",children:[f.jsx("h1",{className:"text-lg font-bold text-rose-300",children:"Digital Twin Interface Recovery"}),f.jsx("p",{className:"mt-2 font-mono text-xs text-slate-400",children:this.state.message}),f.jsx("button",{type:"button",onClick:()=>this.setState({hasError:!1,message:""}),className:"mt-4 rounded bg-cyan-500/25 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Reload View"})]})}):this.props.children}}i_.createRoot(document.getElementById("root")).render(f.jsx(fa.StrictMode,{children:f.jsx(d2,{children:f.jsx(u2,{})})}));
