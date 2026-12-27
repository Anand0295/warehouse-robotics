var Xv=Object.defineProperty;var $v=(r,e,t)=>e in r?Xv(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Im=(r,e,t)=>$v(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function hg(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var cd={exports:{}},na={},ud={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function Yv(){if(Um)return St;Um=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.iterator;function S(j){return j===null||typeof j!="object"?null:(j=v&&j[v]||j["@@iterator"],typeof j=="function"?j:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,T={};function M(j,te,Re){this.props=j,this.context=te,this.refs=T,this.updater=Re||E}M.prototype.isReactComponent={},M.prototype.setState=function(j,te){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,te,"setState")},M.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function m(){}m.prototype=M.prototype;function L(j,te,Re){this.props=j,this.context=te,this.refs=T,this.updater=Re||E}var P=L.prototype=new m;P.constructor=L,y(P,M.prototype),P.isPureReactComponent=!0;var w=Array.isArray,D=Object.prototype.hasOwnProperty,I={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function U(j,te,Re){var J,he={},ge=null,fe=null;if(te!=null)for(J in te.ref!==void 0&&(fe=te.ref),te.key!==void 0&&(ge=""+te.key),te)D.call(te,J)&&!k.hasOwnProperty(J)&&(he[J]=te[J]);var Ce=arguments.length-2;if(Ce===1)he.children=Re;else if(1<Ce){for(var be=Array(Ce),Xe=0;Xe<Ce;Xe++)be[Xe]=arguments[Xe+2];he.children=be}if(j&&j.defaultProps)for(J in Ce=j.defaultProps,Ce)he[J]===void 0&&(he[J]=Ce[J]);return{$$typeof:r,type:j,key:ge,ref:fe,props:he,_owner:I.current}}function R(j,te){return{$$typeof:r,type:j.type,key:te,ref:j.ref,props:j.props,_owner:j._owner}}function b(j){return typeof j=="object"&&j!==null&&j.$$typeof===r}function B(j){var te={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(Re){return te[Re]})}var Z=/\/+/g;function $(j,te){return typeof j=="object"&&j!==null&&j.key!=null?B(""+j.key):te.toString(36)}function ae(j,te,Re,J,he){var ge=typeof j;(ge==="undefined"||ge==="boolean")&&(j=null);var fe=!1;if(j===null)fe=!0;else switch(ge){case"string":case"number":fe=!0;break;case"object":switch(j.$$typeof){case r:case e:fe=!0}}if(fe)return fe=j,he=he(fe),j=J===""?"."+$(fe,0):J,w(he)?(Re="",j!=null&&(Re=j.replace(Z,"$&/")+"/"),ae(he,te,Re,"",function(Xe){return Xe})):he!=null&&(b(he)&&(he=R(he,Re+(!he.key||fe&&fe.key===he.key?"":(""+he.key).replace(Z,"$&/")+"/")+j)),te.push(he)),1;if(fe=0,J=J===""?".":J+":",w(j))for(var Ce=0;Ce<j.length;Ce++){ge=j[Ce];var be=J+$(ge,Ce);fe+=ae(ge,te,Re,be,he)}else if(be=S(j),typeof be=="function")for(j=be.call(j),Ce=0;!(ge=j.next()).done;)ge=ge.value,be=J+$(ge,Ce++),fe+=ae(ge,te,Re,be,he);else if(ge==="object")throw te=String(j),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return fe}function F(j,te,Re){if(j==null)return j;var J=[],he=0;return ae(j,J,"","",function(ge){return te.call(Re,ge,he++)}),J}function ie(j){if(j._status===-1){var te=j._result;te=te(),te.then(function(Re){(j._status===0||j._status===-1)&&(j._status=1,j._result=Re)},function(Re){(j._status===0||j._status===-1)&&(j._status=2,j._result=Re)}),j._status===-1&&(j._status=0,j._result=te)}if(j._status===1)return j._result.default;throw j._result}var ce={current:null},H={transition:null},de={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:H,ReactCurrentOwner:I};function le(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:F,forEach:function(j,te,Re){F(j,function(){te.apply(this,arguments)},Re)},count:function(j){var te=0;return F(j,function(){te++}),te},toArray:function(j){return F(j,function(te){return te})||[]},only:function(j){if(!b(j))throw Error("React.Children.only expected to receive a single React element child.");return j}},St.Component=M,St.Fragment=t,St.Profiler=o,St.PureComponent=L,St.StrictMode=s,St.Suspense=f,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,St.act=le,St.cloneElement=function(j,te,Re){if(j==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+j+".");var J=y({},j.props),he=j.key,ge=j.ref,fe=j._owner;if(te!=null){if(te.ref!==void 0&&(ge=te.ref,fe=I.current),te.key!==void 0&&(he=""+te.key),j.type&&j.type.defaultProps)var Ce=j.type.defaultProps;for(be in te)D.call(te,be)&&!k.hasOwnProperty(be)&&(J[be]=te[be]===void 0&&Ce!==void 0?Ce[be]:te[be])}var be=arguments.length-2;if(be===1)J.children=Re;else if(1<be){Ce=Array(be);for(var Xe=0;Xe<be;Xe++)Ce[Xe]=arguments[Xe+2];J.children=Ce}return{$$typeof:r,type:j.type,key:he,ref:ge,props:J,_owner:fe}},St.createContext=function(j){return j={$$typeof:d,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},j.Provider={$$typeof:l,_context:j},j.Consumer=j},St.createElement=U,St.createFactory=function(j){var te=U.bind(null,j);return te.type=j,te},St.createRef=function(){return{current:null}},St.forwardRef=function(j){return{$$typeof:u,render:j}},St.isValidElement=b,St.lazy=function(j){return{$$typeof:x,_payload:{_status:-1,_result:j},_init:ie}},St.memo=function(j,te){return{$$typeof:g,type:j,compare:te===void 0?null:te}},St.startTransition=function(j){var te=H.transition;H.transition={};try{j()}finally{H.transition=te}},St.unstable_act=le,St.useCallback=function(j,te){return ce.current.useCallback(j,te)},St.useContext=function(j){return ce.current.useContext(j)},St.useDebugValue=function(){},St.useDeferredValue=function(j){return ce.current.useDeferredValue(j)},St.useEffect=function(j,te){return ce.current.useEffect(j,te)},St.useId=function(){return ce.current.useId()},St.useImperativeHandle=function(j,te,Re){return ce.current.useImperativeHandle(j,te,Re)},St.useInsertionEffect=function(j,te){return ce.current.useInsertionEffect(j,te)},St.useLayoutEffect=function(j,te){return ce.current.useLayoutEffect(j,te)},St.useMemo=function(j,te){return ce.current.useMemo(j,te)},St.useReducer=function(j,te,Re){return ce.current.useReducer(j,te,Re)},St.useRef=function(j){return ce.current.useRef(j)},St.useState=function(j){return ce.current.useState(j)},St.useSyncExternalStore=function(j,te,Re){return ce.current.useSyncExternalStore(j,te,Re)},St.useTransition=function(){return ce.current.useTransition()},St.version="18.3.1",St}var km;function Vh(){return km||(km=1,ud.exports=Yv()),ud.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Om;function qv(){if(Om)return na;Om=1;var r=Vh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(u,f,g){var x,v={},S=null,E=null;g!==void 0&&(S=""+g),f.key!==void 0&&(S=""+f.key),f.ref!==void 0&&(E=f.ref);for(x in f)s.call(f,x)&&!l.hasOwnProperty(x)&&(v[x]=f[x]);if(u&&u.defaultProps)for(x in f=u.defaultProps,f)v[x]===void 0&&(v[x]=f[x]);return{$$typeof:e,type:u,key:S,ref:E,props:v,_owner:o.current}}return na.Fragment=t,na.jsx=d,na.jsxs=d,na}var Fm;function Kv(){return Fm||(Fm=1,cd.exports=qv()),cd.exports}var h=Kv(),Ae=Vh();const ma=hg(Ae);var Ll={},dd={exports:{}},Hn={},hd={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function Zv(){return zm||(zm=1,(function(r){function e(H,de){var le=H.length;H.push(de);e:for(;0<le;){var j=le-1>>>1,te=H[j];if(0<o(te,de))H[j]=de,H[le]=te,le=j;else break e}}function t(H){return H.length===0?null:H[0]}function s(H){if(H.length===0)return null;var de=H[0],le=H.pop();if(le!==de){H[0]=le;e:for(var j=0,te=H.length,Re=te>>>1;j<Re;){var J=2*(j+1)-1,he=H[J],ge=J+1,fe=H[ge];if(0>o(he,le))ge<te&&0>o(fe,he)?(H[j]=fe,H[ge]=le,j=ge):(H[j]=he,H[J]=le,j=J);else if(ge<te&&0>o(fe,le))H[j]=fe,H[ge]=le,j=ge;else break e}}return de}function o(H,de){var le=H.sortIndex-de.sortIndex;return le!==0?le:H.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var d=Date,u=d.now();r.unstable_now=function(){return d.now()-u}}var f=[],g=[],x=1,v=null,S=3,E=!1,y=!1,T=!1,M=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function P(H){for(var de=t(g);de!==null;){if(de.callback===null)s(g);else if(de.startTime<=H)s(g),de.sortIndex=de.expirationTime,e(f,de);else break;de=t(g)}}function w(H){if(T=!1,P(H),!y)if(t(f)!==null)y=!0,ie(D);else{var de=t(g);de!==null&&ce(w,de.startTime-H)}}function D(H,de){y=!1,T&&(T=!1,m(U),U=-1),E=!0;var le=S;try{for(P(de),v=t(f);v!==null&&(!(v.expirationTime>de)||H&&!B());){var j=v.callback;if(typeof j=="function"){v.callback=null,S=v.priorityLevel;var te=j(v.expirationTime<=de);de=r.unstable_now(),typeof te=="function"?v.callback=te:v===t(f)&&s(f),P(de)}else s(f);v=t(f)}if(v!==null)var Re=!0;else{var J=t(g);J!==null&&ce(w,J.startTime-de),Re=!1}return Re}finally{v=null,S=le,E=!1}}var I=!1,k=null,U=-1,R=5,b=-1;function B(){return!(r.unstable_now()-b<R)}function Z(){if(k!==null){var H=r.unstable_now();b=H;var de=!0;try{de=k(!0,H)}finally{de?$():(I=!1,k=null)}}else I=!1}var $;if(typeof L=="function")$=function(){L(Z)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,F=ae.port2;ae.port1.onmessage=Z,$=function(){F.postMessage(null)}}else $=function(){M(Z,0)};function ie(H){k=H,I||(I=!0,$())}function ce(H,de){U=M(function(){H(r.unstable_now())},de)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(H){H.callback=null},r.unstable_continueExecution=function(){y||E||(y=!0,ie(D))},r.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},r.unstable_getCurrentPriorityLevel=function(){return S},r.unstable_getFirstCallbackNode=function(){return t(f)},r.unstable_next=function(H){switch(S){case 1:case 2:case 3:var de=3;break;default:de=S}var le=S;S=de;try{return H()}finally{S=le}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(H,de){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var le=S;S=H;try{return de()}finally{S=le}},r.unstable_scheduleCallback=function(H,de,le){var j=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?j+le:j):le=j,H){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=le+te,H={id:x++,callback:de,priorityLevel:H,startTime:le,expirationTime:te,sortIndex:-1},le>j?(H.sortIndex=le,e(g,H),t(f)===null&&H===t(g)&&(T?(m(U),U=-1):T=!0,ce(w,le-j))):(H.sortIndex=te,e(f,H),y||E||(y=!0,ie(D))),H},r.unstable_shouldYield=B,r.unstable_wrapCallback=function(H){var de=S;return function(){var le=S;S=de;try{return H.apply(this,arguments)}finally{S=le}}}})(fd)),fd}var Bm;function Jv(){return Bm||(Bm=1,hd.exports=Zv()),hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jm;function Qv(){if(jm)return Hn;jm=1;var r=Vh(),e=Jv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){d(n,i),d(n+"Capture",i)}function d(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},v={};function S(n){return f.call(v,n)?!0:f.call(x,n)?!1:g.test(n)?v[n]=!0:(x[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function y(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,p,_,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=A}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,L);M[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,L);M[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,L);M[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function P(n,i,a,c){var p=M.hasOwnProperty(i)?M[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(y(i,a,p,c)&&(a=null),c||p===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,c=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var w=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,D=Symbol.for("react.element"),I=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),B=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),ae=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),H=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,j;function te(n){if(j===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);j=i&&i[1]||""}return`
`+j+n}var Re=!1;function J(n,i){if(!n||Re)return"";Re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var p=re.stack.split(`
`),_=c.stack.split(`
`),A=p.length-1,z=_.length-1;1<=A&&0<=z&&p[A]!==_[z];)z--;for(;1<=A&&0<=z;A--,z--)if(p[A]!==_[z]){if(A!==1||z!==1)do if(A--,z--,0>z||p[A]!==_[z]){var V=`
`+p[A].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=A&&0<=z);break}}}finally{Re=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?te(n):""}function he(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case I:return"Portal";case R:return"Profiler";case U:return"StrictMode";case $:return"Suspense";case ae:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case Z:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case F:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case ie:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===U?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Xe(n){var i=be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(A){c=""+A,_.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function wt(n){n._valueTracker||(n._valueTracker=Xe(n))}function xt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Kt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(n,i){i=i.checked,i!=null&&P(n,"checked",i,!1)}function ft(n,i){mt(n,i);var a=Ce(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Dt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Dt(n,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Dt(n,i,a){(i!=="number"||Lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Qe=Array.isArray;function O(n,i,a,c){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Qe(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ce(a)}}function xe(n,i){var a=Ce(i.value),c=Ce(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ye(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,ze=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function vt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},je=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){je.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function it(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,p=it(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,p):n[a]=p}}var He=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ct(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var De=null,ue=null,me=null;function ke(n){if(n=jo(n)){if(typeof De!="function")throw Error(t(280));var i=n.stateNode;i&&(i=$a(i),De(n.stateNode,n.type,i))}}function Ue(n){ue?me?me.push(n):me=[n]:ue=n}function ut(){if(ue){var n=ue,i=me;if(me=ue=null,ke(n),i)for(n=0;n<i.length;n++)ke(i[n])}}function jt(n,i){return n(i)}function rn(){}var bt=!1;function Un(n,i,a){if(bt)return n(i,a);bt=!0;try{return jt(n,i,a)}finally{bt=!1,(ue!==null||me!==null)&&(rn(),ut())}}function Cn(n,i){var a=n.stateNode;if(a===null)return null;var c=$a(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var vs=!1;if(u)try{var or={};Object.defineProperty(or,"passive",{get:function(){vs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{vs=!1}function Oi(n,i,a,c,p,_,A,z,V){var re=Array.prototype.slice.call(arguments,3);try{i.apply(a,re)}catch(ye){this.onError(ye)}}var Fi=!1,jr=null,Hr=!1,ar=null,Aa={onError:function(n){Fi=!0,jr=n}};function _s(n,i,a,c,p,_,A,z,V){Fi=!1,jr=null,Oi.apply(Aa,arguments)}function Ca(n,i,a,c,p,_,A,z,V){if(_s.apply(this,arguments),Fi){if(Fi){var re=jr;Fi=!1,jr=null}else throw Error(t(198));Hr||(Hr=!0,ar=re)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ra(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Na(n){if(bi(n)!==n)throw Error(t(188))}function Pc(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(c=p.return,c!==null){a=c;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Na(p),n;if(_===c)return Na(p),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=p,c=_;else{for(var A=!1,z=p.child;z;){if(z===a){A=!0,a=p,c=_;break}if(z===c){A=!0,c=p,a=_;break}z=z.sibling}if(!A){for(z=_.child;z;){if(z===a){A=!0,a=_,c=p;break}if(z===c){A=!0,c=_,a=p;break}z=z.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function N(n){return n=Pc(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=q(n);if(i!==null)return i;n=n.sibling}return null}var se=e.unstable_scheduleCallback,oe=e.unstable_cancelCallback,K=e.unstable_shouldYield,Te=e.unstable_requestPaint,Ee=e.unstable_now,qe=e.unstable_getCurrentPriorityLevel,Ge=e.unstable_ImmediatePriority,ot=e.unstable_UserBlockingPriority,lt=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Nt=null,Mt=null;function _n(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Ct,Je=Math.log,di=Math.LN2;function Ct(n){return n>>>=0,n===0?32:31-(Je(n)/di|0)|0}var yn=64,hi=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,p=n.suspendedLanes,_=n.pingedLanes,A=a&268435455;if(A!==0){var z=A&~p;z!==0?c=sn(z):(_&=A,_!==0&&(c=sn(_)))}else A=a&~p,A!==0?c=sn(A):_!==0&&(c=sn(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,_=i&-i,p>=_||p===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-dt(i),p=1<<a,c|=n[a],i&=~p;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,_=n.pendingLanes;0<_;){var A=31-dt(_),z=1<<A,V=p[A];V===-1?((z&a)===0||(z&c)!==0)&&(p[A]=Ft(z,i)):V<=i&&(n.expiredLanes|=z),_&=~z}}function zi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=yn;return yn<<=1,(yn&4194240)===0&&(yn=64),n}function Qn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function kn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=a}function Pa(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-dt(a),_=1<<p;i[p]=0,c[p]=-1,n[p]=-1,a&=~_}}function Lc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-dt(a),p=1<<c;p&i|n[c]&i&&(n[c]|=i),a&=~p}}var It=0;function hf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ff,Dc,pf,mf,gf,Ic=!1,La=[],lr=null,cr=null,ur=null,bo=new Map,To=new Map,dr=[],px="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function xf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":bo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":To.delete(i.pointerId)}}function Ao(n,i,a,c,p,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[p]},i!==null&&(i=jo(i),i!==null&&Dc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function mx(n,i,a,c,p){switch(i){case"focusin":return lr=Ao(lr,n,i,a,c,p),!0;case"dragenter":return cr=Ao(cr,n,i,a,c,p),!0;case"mouseover":return ur=Ao(ur,n,i,a,c,p),!0;case"pointerover":var _=p.pointerId;return bo.set(_,Ao(bo.get(_)||null,n,i,a,c,p)),!0;case"gotpointercapture":return _=p.pointerId,To.set(_,Ao(To.get(_)||null,n,i,a,c,p)),!0}return!1}function vf(n){var i=Vr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ra(a),i!==null){n.blockedOn=i,gf(n.priority,function(){pf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Da(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=kc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pt=c,a.target.dispatchEvent(c),Pt=null}else return i=jo(a),i!==null&&Dc(i),n.blockedOn=a,!1;i.shift()}return!0}function _f(n,i,a){Da(n)&&a.delete(i)}function gx(){Ic=!1,lr!==null&&Da(lr)&&(lr=null),cr!==null&&Da(cr)&&(cr=null),ur!==null&&Da(ur)&&(ur=null),bo.forEach(_f),To.forEach(_f)}function Co(n,i){n.blockedOn===i&&(n.blockedOn=null,Ic||(Ic=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,gx)))}function Ro(n){function i(p){return Co(p,n)}if(0<La.length){Co(La[0],n);for(var a=1;a<La.length;a++){var c=La[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&Co(lr,n),cr!==null&&Co(cr,n),ur!==null&&Co(ur,n),bo.forEach(i),To.forEach(i),a=0;a<dr.length;a++)c=dr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)vf(a),a.blockedOn===null&&dr.shift()}var ys=w.ReactCurrentBatchConfig,Ia=!0;function xx(n,i,a,c){var p=It,_=ys.transition;ys.transition=null;try{It=1,Uc(n,i,a,c)}finally{It=p,ys.transition=_}}function vx(n,i,a,c){var p=It,_=ys.transition;ys.transition=null;try{It=4,Uc(n,i,a,c)}finally{It=p,ys.transition=_}}function Uc(n,i,a,c){if(Ia){var p=kc(n,i,a,c);if(p===null)Qc(n,i,c,Ua,a),xf(n,c);else if(mx(p,n,i,a,c))c.stopPropagation();else if(xf(n,c),i&4&&-1<px.indexOf(n)){for(;p!==null;){var _=jo(p);if(_!==null&&ff(_),_=kc(n,i,a,c),_===null&&Qc(n,i,c,Ua,a),_===p)break;p=_}p!==null&&c.stopPropagation()}else Qc(n,i,c,null,a)}}var Ua=null;function kc(n,i,a,c){if(Ua=null,n=X(c),n=Vr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ra(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ua=n,null}function yf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qe()){case Ge:return 1;case ot:return 4;case lt:case Ke:return 16;case Et:return 536870912;default:return 16}default:return 16}}var hr=null,Oc=null,ka=null;function Sf(){if(ka)return ka;var n,i=Oc,a=i.length,c,p="value"in hr?hr.value:hr.textContent,_=p.length;for(n=0;n<a&&i[n]===p[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===p[_-c];c++);return ka=p.slice(n,1<c?1-c:void 0)}function Oa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Fa(){return!0}function Mf(){return!1}function Xn(n){function i(a,c,p,_,A){this._reactName=a,this._targetInst=p,this.type=c,this.nativeEvent=_,this.target=A,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(a=n[z],this[z]=a?a(_):_[z]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Fa:Mf,this.isPropagationStopped=Mf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Fa)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Fa)},persist:function(){},isPersistent:Fa}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fc=Xn(Ss),No=le({},Ss,{view:0,detail:0}),_x=Xn(No),zc,Bc,Po,za=le({},No,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Po&&(Po&&n.type==="mousemove"?(zc=n.screenX-Po.screenX,Bc=n.screenY-Po.screenY):Bc=zc=0,Po=n),zc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),Ef=Xn(za),yx=le({},za,{dataTransfer:0}),Sx=Xn(yx),Mx=le({},No,{relatedTarget:0}),jc=Xn(Mx),Ex=le({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),wx=Xn(Ex),bx=le({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Tx=Xn(bx),Ax=le({},Ss,{data:0}),wf=Xn(Ax),Cx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Px(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Nx[n])?!!i[n]:!1}function Hc(){return Px}var Lx=le({},No,{key:function(n){if(n.key){var i=Cx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Oa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hc,charCode:function(n){return n.type==="keypress"?Oa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Dx=Xn(Lx),Ix=le({},za,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bf=Xn(Ix),Ux=le({},No,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hc}),kx=Xn(Ux),Ox=le({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fx=Xn(Ox),zx=le({},za,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Bx=Xn(zx),jx=[9,13,27,32],Vc=u&&"CompositionEvent"in window,Lo=null;u&&"documentMode"in document&&(Lo=document.documentMode);var Hx=u&&"TextEvent"in window&&!Lo,Tf=u&&(!Vc||Lo&&8<Lo&&11>=Lo),Af=" ",Cf=!1;function Rf(n,i){switch(n){case"keyup":return jx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function Vx(n,i){switch(n){case"compositionend":return Nf(i);case"keypress":return i.which!==32?null:(Cf=!0,Af);case"textInput":return n=i.data,n===Af&&Cf?null:n;default:return null}}function Gx(n,i){if(Ms)return n==="compositionend"||!Vc&&Rf(n,i)?(n=Sf(),ka=Oc=hr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Tf&&i.locale!=="ko"?null:i.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Wx[n.type]:i==="textarea"}function Lf(n,i,a,c){Ue(c),i=Ga(i,"onChange"),0<i.length&&(a=new Fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Do=null,Io=null;function Xx(n){Kf(n,0)}function Ba(n){var i=As(n);if(xt(i))return n}function $x(n,i){if(n==="change")return i}var Df=!1;if(u){var Gc;if(u){var Wc="oninput"in document;if(!Wc){var If=document.createElement("div");If.setAttribute("oninput","return;"),Wc=typeof If.oninput=="function"}Gc=Wc}else Gc=!1;Df=Gc&&(!document.documentMode||9<document.documentMode)}function Uf(){Do&&(Do.detachEvent("onpropertychange",kf),Io=Do=null)}function kf(n){if(n.propertyName==="value"&&Ba(Io)){var i=[];Lf(i,Io,n,X(n)),Un(Xx,i)}}function Yx(n,i,a){n==="focusin"?(Uf(),Do=i,Io=a,Do.attachEvent("onpropertychange",kf)):n==="focusout"&&Uf()}function qx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ba(Io)}function Kx(n,i){if(n==="click")return Ba(i)}function Zx(n,i){if(n==="input"||n==="change")return Ba(i)}function Jx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Jx;function Uo(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var p=a[c];if(!f.call(i,p)||!fi(n[p],i[p]))return!1}return!0}function Of(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ff(n,i){var a=Of(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Of(a)}}function zf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?zf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Bf(){for(var n=window,i=Lt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Lt(n.document)}return i}function Xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Qx(n){var i=Bf(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&zf(a.ownerDocument.documentElement,a)){if(c!==null&&Xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,_=Math.min(c.start,p);c=c.end===void 0?_:Math.min(c.end,p),!n.extend&&_>c&&(p=c,c=_,_=p),p=Ff(a,_);var A=Ff(a,c);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ev=u&&"documentMode"in document&&11>=document.documentMode,Es=null,$c=null,ko=null,Yc=!1;function jf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yc||Es==null||Es!==Lt(c)||(c=Es,"selectionStart"in c&&Xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),ko&&Uo(ko,c)||(ko=c,c=Ga($c,"onSelect"),0<c.length&&(i=new Fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Es)))}function ja(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ws={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},qc={},Hf={};u&&(Hf=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ha(n){if(qc[n])return qc[n];if(!ws[n])return n;var i=ws[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Hf)return qc[n]=i[a];return n}var Vf=Ha("animationend"),Gf=Ha("animationiteration"),Wf=Ha("animationstart"),Xf=Ha("transitionend"),$f=new Map,Yf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){$f.set(n,i),l(i,[n])}for(var Kc=0;Kc<Yf.length;Kc++){var Zc=Yf[Kc],tv=Zc.toLowerCase(),nv=Zc[0].toUpperCase()+Zc.slice(1);fr(tv,"on"+nv)}fr(Vf,"onAnimationEnd"),fr(Gf,"onAnimationIteration"),fr(Wf,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Xf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Oo));function qf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ca(c,i,void 0,n),n.currentTarget=null}function Kf(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],p=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var A=c.length-1;0<=A;A--){var z=c[A],V=z.instance,re=z.currentTarget;if(z=z.listener,V!==_&&p.isPropagationStopped())break e;qf(p,z,re),_=V}else for(A=0;A<c.length;A++){if(z=c[A],V=z.instance,re=z.currentTarget,z=z.listener,V!==_&&p.isPropagationStopped())break e;qf(p,z,re),_=V}}}if(Hr)throw n=ar,Hr=!1,ar=null,n}function Ht(n,i){var a=i[su];a===void 0&&(a=i[su]=new Set);var c=n+"__bubble";a.has(c)||(Zf(i,n,2,!1),a.add(c))}function Jc(n,i,a){var c=0;i&&(c|=4),Zf(a,n,c,i)}var Va="_reactListening"+Math.random().toString(36).slice(2);function Fo(n){if(!n[Va]){n[Va]=!0,s.forEach(function(a){a!=="selectionchange"&&(iv.has(a)||Jc(a,!1,n),Jc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Va]||(i[Va]=!0,Jc("selectionchange",!1,i))}}function Zf(n,i,a,c){switch(yf(i)){case 1:var p=xx;break;case 4:p=vx;break;default:p=Uc}a=p.bind(null,i,a,n),p=void 0,!vs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function Qc(n,i,a,c,p){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var z=c.stateNode.containerInfo;if(z===p||z.nodeType===8&&z.parentNode===p)break;if(A===4)for(A=c.return;A!==null;){var V=A.tag;if((V===3||V===4)&&(V=A.stateNode.containerInfo,V===p||V.nodeType===8&&V.parentNode===p))return;A=A.return}for(;z!==null;){if(A=Vr(z),A===null)return;if(V=A.tag,V===5||V===6){c=_=A;continue e}z=z.parentNode}}c=c.return}Un(function(){var re=_,ye=X(a),Se=[];e:{var ve=$f.get(n);if(ve!==void 0){var Oe=Fc,Ve=n;switch(n){case"keypress":if(Oa(a)===0)break e;case"keydown":case"keyup":Oe=Dx;break;case"focusin":Ve="focus",Oe=jc;break;case"focusout":Ve="blur",Oe=jc;break;case"beforeblur":case"afterblur":Oe=jc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Oe=Ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Oe=Sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Oe=kx;break;case Vf:case Gf:case Wf:Oe=wx;break;case Xf:Oe=Fx;break;case"scroll":Oe=_x;break;case"wheel":Oe=Bx;break;case"copy":case"cut":case"paste":Oe=Tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Oe=bf}var We=(i&4)!==0,Qt=!We&&n==="scroll",Q=We?ve!==null?ve+"Capture":null:ve;We=[];for(var W=re,ee;W!==null;){ee=W;var we=ee.stateNode;if(ee.tag===5&&we!==null&&(ee=we,Q!==null&&(we=Cn(W,Q),we!=null&&We.push(zo(W,we,ee)))),Qt)break;W=W.return}0<We.length&&(ve=new Oe(ve,Ve,null,a,ye),Se.push({event:ve,listeners:We}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Oe=n==="mouseout"||n==="pointerout",ve&&a!==Pt&&(Ve=a.relatedTarget||a.fromElement)&&(Vr(Ve)||Ve[Bi]))break e;if((Oe||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,Oe?(Ve=a.relatedTarget||a.toElement,Oe=re,Ve=Ve?Vr(Ve):null,Ve!==null&&(Qt=bi(Ve),Ve!==Qt||Ve.tag!==5&&Ve.tag!==6)&&(Ve=null)):(Oe=null,Ve=re),Oe!==Ve)){if(We=Ef,we="onMouseLeave",Q="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(We=bf,we="onPointerLeave",Q="onPointerEnter",W="pointer"),Qt=Oe==null?ve:As(Oe),ee=Ve==null?ve:As(Ve),ve=new We(we,W+"leave",Oe,a,ye),ve.target=Qt,ve.relatedTarget=ee,we=null,Vr(ye)===re&&(We=new We(Q,W+"enter",Ve,a,ye),We.target=ee,We.relatedTarget=Qt,we=We),Qt=we,Oe&&Ve)t:{for(We=Oe,Q=Ve,W=0,ee=We;ee;ee=bs(ee))W++;for(ee=0,we=Q;we;we=bs(we))ee++;for(;0<W-ee;)We=bs(We),W--;for(;0<ee-W;)Q=bs(Q),ee--;for(;W--;){if(We===Q||Q!==null&&We===Q.alternate)break t;We=bs(We),Q=bs(Q)}We=null}else We=null;Oe!==null&&Jf(Se,ve,Oe,We,!1),Ve!==null&&Qt!==null&&Jf(Se,Qt,Ve,We,!0)}}e:{if(ve=re?As(re):window,Oe=ve.nodeName&&ve.nodeName.toLowerCase(),Oe==="select"||Oe==="input"&&ve.type==="file")var Ze=$x;else if(Pf(ve))if(Df)Ze=Zx;else{Ze=qx;var tt=Yx}else(Oe=ve.nodeName)&&Oe.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(Ze=Kx);if(Ze&&(Ze=Ze(n,re))){Lf(Se,Ze,a,ye);break e}tt&&tt(n,ve,re),n==="focusout"&&(tt=ve._wrapperState)&&tt.controlled&&ve.type==="number"&&Dt(ve,"number",ve.value)}switch(tt=re?As(re):window,n){case"focusin":(Pf(tt)||tt.contentEditable==="true")&&(Es=tt,$c=re,ko=null);break;case"focusout":ko=$c=Es=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,jf(Se,a,ye);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":jf(Se,a,ye)}var nt;if(Vc)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else Ms?Rf(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&(Tf&&a.locale!=="ko"&&(Ms||at!=="onCompositionStart"?at==="onCompositionEnd"&&Ms&&(nt=Sf()):(hr=ye,Oc="value"in hr?hr.value:hr.textContent,Ms=!0)),tt=Ga(re,at),0<tt.length&&(at=new wf(at,n,null,a,ye),Se.push({event:at,listeners:tt}),nt?at.data=nt:(nt=Nf(a),nt!==null&&(at.data=nt)))),(nt=Hx?Vx(n,a):Gx(n,a))&&(re=Ga(re,"onBeforeInput"),0<re.length&&(ye=new wf("onBeforeInput","beforeinput",null,a,ye),Se.push({event:ye,listeners:re}),ye.data=nt))}Kf(Se,i)})}function zo(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ga(n,i){for(var a=i+"Capture",c=[];n!==null;){var p=n,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Cn(n,a),_!=null&&c.unshift(zo(n,_,p)),_=Cn(n,i),_!=null&&c.push(zo(n,_,p))),n=n.return}return c}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Jf(n,i,a,c,p){for(var _=i._reactName,A=[];a!==null&&a!==c;){var z=a,V=z.alternate,re=z.stateNode;if(V!==null&&V===c)break;z.tag===5&&re!==null&&(z=re,p?(V=Cn(a,_),V!=null&&A.unshift(zo(a,V,z))):p||(V=Cn(a,_),V!=null&&A.push(zo(a,V,z)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var rv=/\r\n?/g,sv=/\u0000|\uFFFD/g;function Qf(n){return(typeof n=="string"?n:""+n).replace(rv,`
`).replace(sv,"")}function Wa(n,i,a){if(i=Qf(i),Qf(n)!==i&&a)throw Error(t(425))}function Xa(){}var eu=null,tu=null;function nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,ov=typeof clearTimeout=="function"?clearTimeout:void 0,ep=typeof Promise=="function"?Promise:void 0,av=typeof queueMicrotask=="function"?queueMicrotask:typeof ep<"u"?function(n){return ep.resolve(null).then(n).catch(lv)}:iu;function lv(n){setTimeout(function(){throw n})}function ru(n,i){var a=i,c=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(c===0){n.removeChild(p),Ro(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=p}while(a);Ro(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function tp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Ts,Bo="__reactProps$"+Ts,Bi="__reactContainer$"+Ts,su="__reactEvents$"+Ts,cv="__reactListeners$"+Ts,uv="__reactHandles$"+Ts;function Vr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=tp(n);n!==null;){if(a=n[Ai])return a;n=tp(n)}return i}n=a,a=n.parentNode}return null}function jo(n){return n=n[Ai]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function As(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function $a(n){return n[Bo]||null}var ou=[],Cs=-1;function mr(n){return{current:n}}function Vt(n){0>Cs||(n.current=ou[Cs],ou[Cs]=null,Cs--)}function zt(n,i){Cs++,ou[Cs]=n.current,n.current=i}var gr={},Sn=mr(gr),On=mr(!1),Gr=gr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Fn(n){return n=n.childContextTypes,n!=null}function Ya(){Vt(On),Vt(Sn)}function np(n,i,a){if(Sn.current!==gr)throw Error(t(168));zt(Sn,i),zt(On,a)}function ip(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,fe(n)||"Unknown",p));return le({},a,c)}function qa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Gr=Sn.current,zt(Sn,n),zt(On,On.current),!0}function rp(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=ip(n,i,Gr),c.__reactInternalMemoizedMergedChildContext=n,Vt(On),Vt(Sn),zt(Sn,n)):Vt(On),zt(On,a)}var ji=null,Ka=!1,au=!1;function sp(n){ji===null?ji=[n]:ji.push(n)}function dv(n){Ka=!0,sp(n)}function xr(){if(!au&&ji!==null){au=!0;var n=0,i=It;try{var a=ji;for(It=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}ji=null,Ka=!1}catch(p){throw ji!==null&&(ji=ji.slice(n+1)),se(Ge,xr),p}finally{It=i,au=!1}}return null}var Ns=[],Ps=0,Za=null,Ja=0,ei=[],ti=0,Wr=null,Hi=1,Vi="";function Xr(n,i){Ns[Ps++]=Ja,Ns[Ps++]=Za,Za=n,Ja=i}function op(n,i,a){ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Wr,Wr=n;var c=Hi;n=Vi;var p=32-dt(c)-1;c&=~(1<<p),a+=1;var _=32-dt(i)+p;if(30<_){var A=p-p%5;_=(c&(1<<A)-1).toString(32),c>>=A,p-=A,Hi=1<<32-dt(i)+p|a<<p|c,Vi=_+n}else Hi=1<<_|a<<p|c,Vi=n}function lu(n){n.return!==null&&(Xr(n,1),op(n,1,0))}function cu(n){for(;n===Za;)Za=Ns[--Ps],Ns[Ps]=null,Ja=Ns[--Ps],Ns[Ps]=null;for(;n===Wr;)Wr=ei[--ti],ei[ti]=null,Vi=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var $n=null,Yn=null,Wt=!1,pi=null;function ap(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function lp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,$n=n,Yn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,$n=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Wr!==null?{id:Hi,overflow:Vi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,$n=n,Yn=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function du(n){if(Wt){var i=Yn;if(i){var a=i;if(!lp(n,i)){if(uu(n))throw Error(t(418));i=pr(a.nextSibling);var c=$n;i&&lp(n,i)?ap(c,a):(n.flags=n.flags&-4097|2,Wt=!1,$n=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,$n=n}}}function cp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function Qa(n){if(n!==$n)return!1;if(!Wt)return cp(n),Wt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!nu(n.type,n.memoizedProps)),i&&(i=Yn)){if(uu(n))throw up(),Error(t(418));for(;i;)ap(n,i),i=pr(i.nextSibling)}if(cp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Yn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=$n?pr(n.stateNode.nextSibling):null;return!0}function up(){for(var n=Yn;n;)n=pr(n.nextSibling)}function Ls(){Yn=$n=null,Wt=!1}function hu(n){pi===null?pi=[n]:pi.push(n)}var hv=w.ReactCurrentBatchConfig;function Ho(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var p=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(A){var z=p.refs;A===null?delete z[_]:z[_]=A},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function el(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function dp(n){var i=n._init;return i(n._payload)}function hp(n){function i(Q,W){if(n){var ee=Q.deletions;ee===null?(Q.deletions=[W],Q.flags|=16):ee.push(W)}}function a(Q,W){if(!n)return null;for(;W!==null;)i(Q,W),W=W.sibling;return null}function c(Q,W){for(Q=new Map;W!==null;)W.key!==null?Q.set(W.key,W):Q.set(W.index,W),W=W.sibling;return Q}function p(Q,W){return Q=br(Q,W),Q.index=0,Q.sibling=null,Q}function _(Q,W,ee){return Q.index=ee,n?(ee=Q.alternate,ee!==null?(ee=ee.index,ee<W?(Q.flags|=2,W):ee):(Q.flags|=2,W)):(Q.flags|=1048576,W)}function A(Q){return n&&Q.alternate===null&&(Q.flags|=2),Q}function z(Q,W,ee,we){return W===null||W.tag!==6?(W=id(ee,Q.mode,we),W.return=Q,W):(W=p(W,ee),W.return=Q,W)}function V(Q,W,ee,we){var Ze=ee.type;return Ze===k?ye(Q,W,ee.props.children,we,ee.key):W!==null&&(W.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ie&&dp(Ze)===W.type)?(we=p(W,ee.props),we.ref=Ho(Q,W,ee),we.return=Q,we):(we=wl(ee.type,ee.key,ee.props,null,Q.mode,we),we.ref=Ho(Q,W,ee),we.return=Q,we)}function re(Q,W,ee,we){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=rd(ee,Q.mode,we),W.return=Q,W):(W=p(W,ee.children||[]),W.return=Q,W)}function ye(Q,W,ee,we,Ze){return W===null||W.tag!==7?(W=es(ee,Q.mode,we,Ze),W.return=Q,W):(W=p(W,ee),W.return=Q,W)}function Se(Q,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=id(""+W,Q.mode,ee),W.return=Q,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case D:return ee=wl(W.type,W.key,W.props,null,Q.mode,ee),ee.ref=Ho(Q,null,W),ee.return=Q,ee;case I:return W=rd(W,Q.mode,ee),W.return=Q,W;case ie:var we=W._init;return Se(Q,we(W._payload),ee)}if(Qe(W)||de(W))return W=es(W,Q.mode,ee,null),W.return=Q,W;el(Q,W)}return null}function ve(Q,W,ee,we){var Ze=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return Ze!==null?null:z(Q,W,""+ee,we);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case D:return ee.key===Ze?V(Q,W,ee,we):null;case I:return ee.key===Ze?re(Q,W,ee,we):null;case ie:return Ze=ee._init,ve(Q,W,Ze(ee._payload),we)}if(Qe(ee)||de(ee))return Ze!==null?null:ye(Q,W,ee,we,null);el(Q,ee)}return null}function Oe(Q,W,ee,we,Ze){if(typeof we=="string"&&we!==""||typeof we=="number")return Q=Q.get(ee)||null,z(W,Q,""+we,Ze);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case D:return Q=Q.get(we.key===null?ee:we.key)||null,V(W,Q,we,Ze);case I:return Q=Q.get(we.key===null?ee:we.key)||null,re(W,Q,we,Ze);case ie:var tt=we._init;return Oe(Q,W,ee,tt(we._payload),Ze)}if(Qe(we)||de(we))return Q=Q.get(ee)||null,ye(W,Q,we,Ze,null);el(W,we)}return null}function Ve(Q,W,ee,we){for(var Ze=null,tt=null,nt=W,at=W=0,pn=null;nt!==null&&at<ee.length;at++){nt.index>at?(pn=nt,nt=null):pn=nt.sibling;var Rt=ve(Q,nt,ee[at],we);if(Rt===null){nt===null&&(nt=pn);break}n&&nt&&Rt.alternate===null&&i(Q,nt),W=_(Rt,W,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt,nt=pn}if(at===ee.length)return a(Q,nt),Wt&&Xr(Q,at),Ze;if(nt===null){for(;at<ee.length;at++)nt=Se(Q,ee[at],we),nt!==null&&(W=_(nt,W,at),tt===null?Ze=nt:tt.sibling=nt,tt=nt);return Wt&&Xr(Q,at),Ze}for(nt=c(Q,nt);at<ee.length;at++)pn=Oe(nt,Q,at,ee[at],we),pn!==null&&(n&&pn.alternate!==null&&nt.delete(pn.key===null?at:pn.key),W=_(pn,W,at),tt===null?Ze=pn:tt.sibling=pn,tt=pn);return n&&nt.forEach(function(Tr){return i(Q,Tr)}),Wt&&Xr(Q,at),Ze}function We(Q,W,ee,we){var Ze=de(ee);if(typeof Ze!="function")throw Error(t(150));if(ee=Ze.call(ee),ee==null)throw Error(t(151));for(var tt=Ze=null,nt=W,at=W=0,pn=null,Rt=ee.next();nt!==null&&!Rt.done;at++,Rt=ee.next()){nt.index>at?(pn=nt,nt=null):pn=nt.sibling;var Tr=ve(Q,nt,Rt.value,we);if(Tr===null){nt===null&&(nt=pn);break}n&&nt&&Tr.alternate===null&&i(Q,nt),W=_(Tr,W,at),tt===null?Ze=Tr:tt.sibling=Tr,tt=Tr,nt=pn}if(Rt.done)return a(Q,nt),Wt&&Xr(Q,at),Ze;if(nt===null){for(;!Rt.done;at++,Rt=ee.next())Rt=Se(Q,Rt.value,we),Rt!==null&&(W=_(Rt,W,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt);return Wt&&Xr(Q,at),Ze}for(nt=c(Q,nt);!Rt.done;at++,Rt=ee.next())Rt=Oe(nt,Q,at,Rt.value,we),Rt!==null&&(n&&Rt.alternate!==null&&nt.delete(Rt.key===null?at:Rt.key),W=_(Rt,W,at),tt===null?Ze=Rt:tt.sibling=Rt,tt=Rt);return n&&nt.forEach(function(Wv){return i(Q,Wv)}),Wt&&Xr(Q,at),Ze}function Qt(Q,W,ee,we){if(typeof ee=="object"&&ee!==null&&ee.type===k&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case D:e:{for(var Ze=ee.key,tt=W;tt!==null;){if(tt.key===Ze){if(Ze=ee.type,Ze===k){if(tt.tag===7){a(Q,tt.sibling),W=p(tt,ee.props.children),W.return=Q,Q=W;break e}}else if(tt.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ie&&dp(Ze)===tt.type){a(Q,tt.sibling),W=p(tt,ee.props),W.ref=Ho(Q,tt,ee),W.return=Q,Q=W;break e}a(Q,tt);break}else i(Q,tt);tt=tt.sibling}ee.type===k?(W=es(ee.props.children,Q.mode,we,ee.key),W.return=Q,Q=W):(we=wl(ee.type,ee.key,ee.props,null,Q.mode,we),we.ref=Ho(Q,W,ee),we.return=Q,Q=we)}return A(Q);case I:e:{for(tt=ee.key;W!==null;){if(W.key===tt)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){a(Q,W.sibling),W=p(W,ee.children||[]),W.return=Q,Q=W;break e}else{a(Q,W);break}else i(Q,W);W=W.sibling}W=rd(ee,Q.mode,we),W.return=Q,Q=W}return A(Q);case ie:return tt=ee._init,Qt(Q,W,tt(ee._payload),we)}if(Qe(ee))return Ve(Q,W,ee,we);if(de(ee))return We(Q,W,ee,we);el(Q,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(a(Q,W.sibling),W=p(W,ee),W.return=Q,Q=W):(a(Q,W),W=id(ee,Q.mode,we),W.return=Q,Q=W),A(Q)):a(Q,W)}return Qt}var Ds=hp(!0),fp=hp(!1),tl=mr(null),nl=null,Is=null,fu=null;function pu(){fu=Is=nl=null}function mu(n){var i=tl.current;Vt(tl),n._currentValue=i}function gu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Us(n,i){nl=n,fu=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(nl===null)throw Error(t(308));Is=n,nl.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var $r=null;function xu(n){$r===null?$r=[n]:$r.push(n)}function pp(n,i,a,c){var p=i.interleaved;return p===null?(a.next=a,xu(i)):(a.next=p.next,p.next=a),i.interleaved=a,Gi(n,c)}function Gi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function vu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,Gi(n,a)}return p=c.interleaved,p===null?(i.next=i,xu(c)):(i.next=p.next,p.next=i),c.interleaved=i,Gi(n,a)}function il(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}function gp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=A:_=_.next=A,a=a.next}while(a!==null);_===null?p=_=i:_=_.next=i}else p=_=i;a={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function rl(n,i,a,c){var p=n.updateQueue;vr=!1;var _=p.firstBaseUpdate,A=p.lastBaseUpdate,z=p.shared.pending;if(z!==null){p.shared.pending=null;var V=z,re=V.next;V.next=null,A===null?_=re:A.next=re,A=V;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,z=ye.lastBaseUpdate,z!==A&&(z===null?ye.firstBaseUpdate=re:z.next=re,ye.lastBaseUpdate=V))}if(_!==null){var Se=p.baseState;A=0,ye=re=V=null,z=_;do{var ve=z.lane,Oe=z.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:Oe,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var Ve=n,We=z;switch(ve=i,Oe=a,We.tag){case 1:if(Ve=We.payload,typeof Ve=="function"){Se=Ve.call(Oe,Se,ve);break e}Se=Ve;break e;case 3:Ve.flags=Ve.flags&-65537|128;case 0:if(Ve=We.payload,ve=typeof Ve=="function"?Ve.call(Oe,Se,ve):Ve,ve==null)break e;Se=le({},Se,ve);break e;case 2:vr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,ve=p.effects,ve===null?p.effects=[z]:ve.push(z))}else Oe={eventTime:Oe,lane:ve,tag:z.tag,payload:z.payload,callback:z.callback,next:null},ye===null?(re=ye=Oe,V=Se):ye=ye.next=Oe,A|=ve;if(z=z.next,z===null){if(z=p.shared.pending,z===null)break;ve=z,z=ve.next,ve.next=null,p.lastBaseUpdate=ve,p.shared.pending=null}}while(!0);if(ye===null&&(V=Se),p.baseState=V,p.firstBaseUpdate=re,p.lastBaseUpdate=ye,i=p.shared.interleaved,i!==null){p=i;do A|=p.lane,p=p.next;while(p!==i)}else _===null&&(p.shared.lanes=0);Kr|=A,n.lanes=A,n.memoizedState=Se}}function xp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=a,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var Vo={},Ci=mr(Vo),Go=mr(Vo),Wo=mr(Vo);function Yr(n){if(n===Vo)throw Error(t(174));return n}function _u(n,i){switch(zt(Wo,i),zt(Go,n),zt(Ci,Vo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ye(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ye(i,n)}Vt(Ci),zt(Ci,i)}function ks(){Vt(Ci),Vt(Go),Vt(Wo)}function vp(n){Yr(Wo.current);var i=Yr(Ci.current),a=Ye(i,n.type);i!==a&&(zt(Go,n),zt(Ci,a))}function yu(n){Go.current===n&&(Vt(Ci),Vt(Go))}var Xt=mr(0);function sl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var ol=w.ReactCurrentDispatcher,Eu=w.ReactCurrentBatchConfig,qr=0,$t=null,on=null,hn=null,al=!1,Xo=!1,$o=0,fv=0;function Mn(){throw Error(t(321))}function wu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function bu(n,i,a,c,p,_){if(qr=_,$t=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ol.current=n===null||n.memoizedState===null?xv:vv,n=a(c,p),Xo){_=0;do{if(Xo=!1,$o=0,25<=_)throw Error(t(301));_+=1,hn=on=null,i.updateQueue=null,ol.current=_v,n=a(c,p)}while(Xo)}if(ol.current=ul,i=on!==null&&on.next!==null,qr=0,hn=on=$t=null,al=!1,i)throw Error(t(300));return n}function Tu(){var n=$o!==0;return $o=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?$t.memoizedState=hn=n:hn=hn.next=n,hn}function ii(){if(on===null){var n=$t.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var i=hn===null?$t.memoizedState:hn.next;if(i!==null)hn=i,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?$t.memoizedState=hn=n:hn=hn.next=n}return hn}function Yo(n,i){return typeof i=="function"?i(n):i}function Au(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=on,p=c.baseQueue,_=a.pending;if(_!==null){if(p!==null){var A=p.next;p.next=_.next,_.next=A}c.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,c=c.baseState;var z=A=null,V=null,re=_;do{var ye=re.lane;if((qr&ye)===ye)V!==null&&(V=V.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Se={lane:ye,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};V===null?(z=V=Se,A=c):V=V.next=Se,$t.lanes|=ye,Kr|=ye}re=re.next}while(re!==null&&re!==_);V===null?A=c:V.next=z,fi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=V,a.lastRenderedState=c}if(n=a.interleaved,n!==null){p=n;do _=p.lane,$t.lanes|=_,Kr|=_,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Cu(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,p=a.pending,_=i.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do _=n(_,A.action),A=A.next;while(A!==p);fi(_,i.memoizedState)||(zn=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function _p(){}function yp(n,i){var a=$t,c=ii(),p=i(),_=!fi(c.memoizedState,p);if(_&&(c.memoizedState=p,zn=!0),c=c.queue,Ru(Ep.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,qo(9,Mp.bind(null,a,c,p,i),void 0,null),fn===null)throw Error(t(349));(qr&30)!==0||Sp(a,i,p)}return p}function Sp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=$t.updateQueue,i===null?(i={lastEffect:null,stores:null},$t.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Mp(n,i,a,c){i.value=a,i.getSnapshot=c,wp(i)&&bp(n)}function Ep(n,i,a){return a(function(){wp(i)&&bp(n)})}function wp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function bp(n){var i=Gi(n,1);i!==null&&vi(i,n,1,-1)}function Tp(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yo,lastRenderedState:n},i.queue=n,n=n.dispatch=gv.bind(null,$t,n),[i.memoizedState,n]}function qo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=$t.updateQueue,i===null?(i={lastEffect:null,stores:null},$t.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Ap(){return ii().memoizedState}function ll(n,i,a,c){var p=Ri();$t.flags|=n,p.memoizedState=qo(1|i,a,void 0,c===void 0?null:c)}function cl(n,i,a,c){var p=ii();c=c===void 0?null:c;var _=void 0;if(on!==null){var A=on.memoizedState;if(_=A.destroy,c!==null&&wu(c,A.deps)){p.memoizedState=qo(i,a,_,c);return}}$t.flags|=n,p.memoizedState=qo(1|i,a,_,c)}function Cp(n,i){return ll(8390656,8,n,i)}function Ru(n,i){return cl(2048,8,n,i)}function Rp(n,i){return cl(4,2,n,i)}function Np(n,i){return cl(4,4,n,i)}function Pp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Lp(n,i,a){return a=a!=null?a.concat([n]):null,cl(4,4,Pp.bind(null,i,n),a)}function Nu(){}function Dp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Ip(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Up(n,i,a){return(qr&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(fi(a,i)||(a=Rn(),$t.lanes|=a,Kr|=a,n.baseState=!0),i)}function pv(n,i){var a=It;It=a!==0&&4>a?a:4,n(!0);var c=Eu.transition;Eu.transition={};try{n(!1),i()}finally{It=a,Eu.transition=c}}function kp(){return ii().memoizedState}function mv(n,i,a){var c=Er(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Op(n))Fp(i,a);else if(a=pp(n,i,a,c),a!==null){var p=Pn();vi(a,n,c,p),zp(a,i,c)}}function gv(n,i,a){var c=Er(n),p={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Op(n))Fp(i,p);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var A=i.lastRenderedState,z=_(A,a);if(p.hasEagerState=!0,p.eagerState=z,fi(z,A)){var V=i.interleaved;V===null?(p.next=p,xu(i)):(p.next=V.next,V.next=p),i.interleaved=p;return}}catch{}finally{}a=pp(n,i,p,c),a!==null&&(p=Pn(),vi(a,n,c,p),zp(a,i,c))}}function Op(n){var i=n.alternate;return n===$t||i!==null&&i===$t}function Fp(n,i){Xo=al=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function zp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}var ul={readContext:ni,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},xv={readContext:ni,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:Cp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,ll(4194308,4,Pp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return ll(4194308,4,n,i)},useInsertionEffect:function(n,i){return ll(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=mv.bind(null,$t,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:Tp,useDebugValue:Nu,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=Tp(!1),i=n[0];return n=pv.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=$t,p=Ri();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),fn===null)throw Error(t(349));(qr&30)!==0||Sp(c,i,a)}p.memoizedState=a;var _={value:a,getSnapshot:i};return p.queue=_,Cp(Ep.bind(null,c,_,n),[n]),c.flags|=2048,qo(9,Mp.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Ri(),i=fn.identifierPrefix;if(Wt){var a=Vi,c=Hi;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=$o++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=fv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},vv={readContext:ni,useCallback:Dp,useContext:ni,useEffect:Ru,useImperativeHandle:Lp,useInsertionEffect:Rp,useLayoutEffect:Np,useMemo:Ip,useReducer:Au,useRef:Ap,useState:function(){return Au(Yo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return Up(i,on.memoizedState,n)},useTransition:function(){var n=Au(Yo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:_p,useSyncExternalStore:yp,useId:kp,unstable_isNewReconciler:!1},_v={readContext:ni,useCallback:Dp,useContext:ni,useEffect:Ru,useImperativeHandle:Lp,useInsertionEffect:Rp,useLayoutEffect:Np,useMemo:Ip,useReducer:Cu,useRef:Ap,useState:function(){return Cu(Yo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return on===null?i.memoizedState=n:Up(i,on.memoizedState,n)},useTransition:function(){var n=Cu(Yo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:_p,useSyncExternalStore:yp,useId:kp,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Pu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var dl={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Er(n),_=Wi(c,p);_.payload=i,a!=null&&(_.callback=a),i=_r(n,_,p),i!==null&&(vi(i,n,p,c),il(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),p=Er(n),_=Wi(c,p);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=_r(n,_,p),i!==null&&(vi(i,n,p,c),il(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=Er(n),p=Wi(a,c);p.tag=2,i!=null&&(p.callback=i),i=_r(n,p,c),i!==null&&(vi(i,n,c,a),il(i,n,c))}};function Bp(n,i,a,c,p,_,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,A):i.prototype&&i.prototype.isPureReactComponent?!Uo(a,c)||!Uo(p,_):!0}function jp(n,i,a){var c=!1,p=gr,_=i.contextType;return typeof _=="object"&&_!==null?_=ni(_):(p=Fn(i)?Gr:Sn.current,c=i.contextTypes,_=(c=c!=null)?Rs(n,p):gr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=dl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=_),i}function Hp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&dl.enqueueReplaceState(i,i.state,null)}function Lu(n,i,a,c){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},vu(n);var _=i.contextType;typeof _=="object"&&_!==null?p.context=ni(_):(_=Fn(i)?Gr:Sn.current,p.context=Rs(n,_)),p.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Pu(n,i,_,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&dl.enqueueReplaceState(p,p.state,null),rl(n,a,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Os(n,i){try{var a="",c=i;do a+=he(c),c=c.return;while(c);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:p,digest:null}}function Du(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Iu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var yv=typeof WeakMap=="function"?WeakMap:Map;function Vp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){vl||(vl=!0,qu=c),Iu(n,i)},a}function Gp(n,i,a){a=Wi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;a.payload=function(){return c(p)},a.callback=function(){Iu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Iu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function Wp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new yv;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(a)||(p.add(a),n=Iv.bind(null,n,i,a),i.then(n,n))}function Xp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function $p(n,i,a,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Sv=w.ReactCurrentOwner,zn=!1;function Nn(n,i,a,c){i.child=n===null?fp(i,null,a,c):Ds(i,n.child,a,c)}function Yp(n,i,a,c,p){a=a.render;var _=i.ref;return Us(i,p),c=bu(n,i,a,c,_,p),a=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&a&&lu(i),i.flags|=1,Nn(n,i,c,p),i.child)}function qp(n,i,a,c,p){if(n===null){var _=a.type;return typeof _=="function"&&!nd(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,Kp(n,i,_,c,p)):(n=wl(a.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&p)===0){var A=_.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(A,c)&&n.ref===i.ref)return Xi(n,i,p)}return i.flags|=1,n=br(_,c),n.ref=i.ref,n.return=i,i.child=n}function Kp(n,i,a,c,p){if(n!==null){var _=n.memoizedProps;if(Uo(_,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=_,(n.lanes&p)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Xi(n,i,p)}return Uu(n,i,a,c,p)}function Zp(n,i,a){var c=i.pendingProps,p=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(zs,qn),qn|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(zs,qn),qn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,zt(zs,qn),qn|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,zt(zs,qn),qn|=c;return Nn(n,i,p,a),i.child}function Jp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Uu(n,i,a,c,p){var _=Fn(a)?Gr:Sn.current;return _=Rs(i,_),Us(i,p),a=bu(n,i,a,c,_,p),c=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Xi(n,i,p)):(Wt&&c&&lu(i),i.flags|=1,Nn(n,i,a,p),i.child)}function Qp(n,i,a,c,p){if(Fn(a)){var _=!0;qa(i)}else _=!1;if(Us(i,p),i.stateNode===null)fl(n,i),jp(i,a,c),Lu(i,a,c,p),c=!0;else if(n===null){var A=i.stateNode,z=i.memoizedProps;A.props=z;var V=A.context,re=a.contextType;typeof re=="object"&&re!==null?re=ni(re):(re=Fn(a)?Gr:Sn.current,re=Rs(i,re));var ye=a.getDerivedStateFromProps,Se=typeof ye=="function"||typeof A.getSnapshotBeforeUpdate=="function";Se||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(z!==c||V!==re)&&Hp(i,A,c,re),vr=!1;var ve=i.memoizedState;A.state=ve,rl(i,c,A,p),V=i.memoizedState,z!==c||ve!==V||On.current||vr?(typeof ye=="function"&&(Pu(i,a,ye,c),V=i.memoizedState),(z=vr||Bp(i,a,z,c,ve,V,re))?(Se||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=V),A.props=c,A.state=V,A.context=re,c=z):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,mp(n,i),z=i.memoizedProps,re=i.type===i.elementType?z:mi(i.type,z),A.props=re,Se=i.pendingProps,ve=A.context,V=a.contextType,typeof V=="object"&&V!==null?V=ni(V):(V=Fn(a)?Gr:Sn.current,V=Rs(i,V));var Oe=a.getDerivedStateFromProps;(ye=typeof Oe=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(z!==Se||ve!==V)&&Hp(i,A,c,V),vr=!1,ve=i.memoizedState,A.state=ve,rl(i,c,A,p);var Ve=i.memoizedState;z!==Se||ve!==Ve||On.current||vr?(typeof Oe=="function"&&(Pu(i,a,Oe,c),Ve=i.memoizedState),(re=vr||Bp(i,a,re,c,ve,Ve,V)||!1)?(ye||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,Ve,V),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,Ve,V)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||z===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ve),A.props=c,A.state=Ve,A.context=V,c=re):(typeof A.componentDidUpdate!="function"||z===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return ku(n,i,a,c,_,p)}function ku(n,i,a,c,p,_){Jp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return p&&rp(i,a,!1),Xi(n,i,_);c=i.stateNode,Sv.current=i;var z=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=Ds(i,n.child,null,_),i.child=Ds(i,null,z,_)):Nn(n,i,z,_),i.memoizedState=c.state,p&&rp(i,a,!0),i.child}function em(n){var i=n.stateNode;i.pendingContext?np(n,i.pendingContext,i.pendingContext!==i.context):i.context&&np(n,i.context,!1),_u(n,i.containerInfo)}function tm(n,i,a,c,p){return Ls(),hu(p),i.flags|=256,Nn(n,i,a,c),i.child}var Ou={dehydrated:null,treeContext:null,retryLane:0};function Fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function nm(n,i,a){var c=i.pendingProps,p=Xt.current,_=!1,A=(i.flags&128)!==0,z;if((z=A)||(z=n!==null&&n.memoizedState===null?!1:(p&2)!==0),z?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),zt(Xt,p&1),n===null)return du(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,_?(c=i.mode,_=i.child,A={mode:"hidden",children:A},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=A):_=bl(A,c,0,null),n=es(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Fu(a),i.memoizedState=Ou,n):zu(i,A));if(p=n.memoizedState,p!==null&&(z=p.dehydrated,z!==null))return Mv(n,i,A,c,z,p,a);if(_){_=c.fallback,A=i.mode,p=n.child,z=p.sibling;var V={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=V,i.deletions=null):(c=br(p,V),c.subtreeFlags=p.subtreeFlags&14680064),z!==null?_=br(z,_):(_=es(_,A,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,A=n.child.memoizedState,A=A===null?Fu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},_.memoizedState=A,_.childLanes=n.childLanes&~a,i.memoizedState=Ou,c}return _=n.child,n=_.sibling,c=br(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function zu(n,i){return i=bl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function hl(n,i,a,c){return c!==null&&hu(c),Ds(i,n.child,null,a),n=zu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Mv(n,i,a,c,p,_,A){if(a)return i.flags&256?(i.flags&=-257,c=Du(Error(t(422))),hl(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,p=i.mode,c=bl({mode:"visible",children:c.children},p,0,null),_=es(_,p,A,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,A),i.child.memoizedState=Fu(A),i.memoizedState=Ou,_);if((i.mode&1)===0)return hl(n,i,A,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var z=c.dgst;return c=z,_=Error(t(419)),c=Du(_,c,void 0),hl(n,i,A,c)}if(z=(A&n.childLanes)!==0,zn||z){if(c=fn,c!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|A))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,Gi(n,p),vi(c,n,p,-1))}return td(),c=Du(Error(t(421))),hl(n,i,A,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Uv.bind(null,n),p._reactRetry=i,null):(n=_.treeContext,Yn=pr(p.nextSibling),$n=i,Wt=!0,pi=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=Vi,ei[ti++]=Wr,Hi=n.id,Vi=n.overflow,Wr=i),i=zu(i,c.children),i.flags|=4096,i)}function im(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),gu(n.return,i,a)}function Bu(n,i,a,c,p){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:p}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=p)}function rm(n,i,a){var c=i.pendingProps,p=c.revealOrder,_=c.tail;if(Nn(n,i,c.children,a),c=Xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&im(n,a,i);else if(n.tag===19)im(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Xt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&sl(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),Bu(i,!1,p,a,_);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&sl(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}Bu(i,!0,a,null,_);break;case"together":Bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function fl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Kr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=br(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=br(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ev(n,i,a){switch(i.tag){case 3:em(i),Ls();break;case 5:vp(i);break;case 1:Fn(i.type)&&qa(i);break;case 4:_u(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;zt(tl,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Xt,Xt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?nm(n,i,a):(zt(Xt,Xt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);zt(Xt,Xt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return rm(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),zt(Xt,Xt.current),c)break;return null;case 22:case 23:return i.lanes=0,Zp(n,i,a)}return Xi(n,i,a)}var sm,ju,om,am;sm=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},ju=function(){},om=function(n,i,a,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Yr(Ci.current);var _=null;switch(a){case"input":p=Y(n,p),c=Y(n,c),_=[];break;case"select":p=le({},p,{value:void 0}),c=le({},c,{value:void 0}),_=[];break;case"textarea":p=C(n,p),c=C(n,c),_=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Xa)}yt(a,c);var A;a=null;for(re in p)if(!c.hasOwnProperty(re)&&p.hasOwnProperty(re)&&p[re]!=null)if(re==="style"){var z=p[re];for(A in z)z.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(o.hasOwnProperty(re)?_||(_=[]):(_=_||[]).push(re,null));for(re in c){var V=c[re];if(z=p!=null?p[re]:void 0,c.hasOwnProperty(re)&&V!==z&&(V!=null||z!=null))if(re==="style")if(z){for(A in z)!z.hasOwnProperty(A)||V&&V.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in V)V.hasOwnProperty(A)&&z[A]!==V[A]&&(a||(a={}),a[A]=V[A])}else a||(_||(_=[]),_.push(re,a)),a=V;else re==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,z=z?z.__html:void 0,V!=null&&z!==V&&(_=_||[]).push(re,V)):re==="children"?typeof V!="string"&&typeof V!="number"||(_=_||[]).push(re,""+V):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(o.hasOwnProperty(re)?(V!=null&&re==="onScroll"&&Ht("scroll",n),_||z===V||(_=[])):(_=_||[]).push(re,V))}a&&(_=_||[]).push("style",a);var re=_;(i.updateQueue=re)&&(i.flags|=4)}},am=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ko(n,i){if(!Wt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function wv(n,i,a){var c=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&Ya(),En(i),null;case 3:return c=i.stateNode,ks(),Vt(On),Vt(Sn),Mu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Qa(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ju(pi),pi=null))),ju(n,i),En(i),null;case 5:yu(i);var p=Yr(Wo.current);if(a=i.type,n!==null&&i.stateNode!=null)om(n,i,a,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=Yr(Ci.current),Qa(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[Ai]=i,c[Bo]=_,n=(i.mode&1)!==0,a){case"dialog":Ht("cancel",c),Ht("close",c);break;case"iframe":case"object":case"embed":Ht("load",c);break;case"video":case"audio":for(p=0;p<Oo.length;p++)Ht(Oo[p],c);break;case"source":Ht("error",c);break;case"img":case"image":case"link":Ht("error",c),Ht("load",c);break;case"details":Ht("toggle",c);break;case"input":Kt(c,_),Ht("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},Ht("invalid",c);break;case"textarea":ne(c,_),Ht("invalid",c)}yt(a,_),p=null;for(var A in _)if(_.hasOwnProperty(A)){var z=_[A];A==="children"?typeof z=="string"?c.textContent!==z&&(_.suppressHydrationWarning!==!0&&Wa(c.textContent,z,n),p=["children",z]):typeof z=="number"&&c.textContent!==""+z&&(_.suppressHydrationWarning!==!0&&Wa(c.textContent,z,n),p=["children",""+z]):o.hasOwnProperty(A)&&z!=null&&A==="onScroll"&&Ht("scroll",c)}switch(a){case"input":wt(c),et(c,_,!0);break;case"textarea":wt(c),_e(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Xa)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Ai]=i,n[Bo]=c,sm(n,i,!1,!1),i.stateNode=n;e:{switch(A=ct(a,c),a){case"dialog":Ht("cancel",n),Ht("close",n),p=c;break;case"iframe":case"object":case"embed":Ht("load",n),p=c;break;case"video":case"audio":for(p=0;p<Oo.length;p++)Ht(Oo[p],n);p=c;break;case"source":Ht("error",n),p=c;break;case"img":case"image":case"link":Ht("error",n),Ht("load",n),p=c;break;case"details":Ht("toggle",n),p=c;break;case"input":Kt(n,c),p=Y(n,c),Ht("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=le({},c,{value:void 0}),Ht("invalid",n);break;case"textarea":ne(n,c),p=C(n,c),Ht("invalid",n);break;default:p=c}yt(a,p),z=p;for(_ in z)if(z.hasOwnProperty(_)){var V=z[_];_==="style"?st(n,V):_==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&ze(n,V)):_==="children"?typeof V=="string"?(a!=="textarea"||V!=="")&&vt(n,V):typeof V=="number"&&vt(n,""+V):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?V!=null&&_==="onScroll"&&Ht("scroll",n):V!=null&&P(n,_,V,A))}switch(a){case"input":wt(n),et(n,c,!1);break;case"textarea":wt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ce(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?O(n,!!c.multiple,_,!1):c.defaultValue!=null&&O(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=Xa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)am(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Yr(Wo.current),Yr(Ci.current),Qa(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(_=c.nodeValue!==a)&&(n=$n,n!==null))switch(n.tag){case 3:Wa(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Wa(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return En(i),null;case 13:if(Vt(Xt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)up(),Ls(),i.flags|=98560,_=!1;else if(_=Qa(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ai]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),_=!1}else pi!==null&&(Ju(pi),pi=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Xt.current&1)!==0?an===0&&(an=3):td())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return ks(),ju(n,i),n===null&&Fo(i.stateNode.containerInfo),En(i),null;case 10:return mu(i.type._context),En(i),null;case 17:return Fn(i.type)&&Ya(),En(i),null;case 19:if(Vt(Xt),_=i.memoizedState,_===null)return En(i),null;if(c=(i.flags&128)!==0,A=_.rendering,A===null)if(c)Ko(_,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=sl(n),A!==null){for(i.flags|=128,Ko(_,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,A=_.alternate,A===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=A.childLanes,_.lanes=A.lanes,_.child=A.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=A.memoizedProps,_.memoizedState=A.memoizedState,_.updateQueue=A.updateQueue,_.type=A.type,n=A.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Xt,Xt.current&1|2),i.child}n=n.sibling}_.tail!==null&&Ee()>Bs&&(i.flags|=128,c=!0,Ko(_,!1),i.lanes=4194304)}else{if(!c)if(n=sl(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ko(_,!0),_.tail===null&&_.tailMode==="hidden"&&!A.alternate&&!Wt)return En(i),null}else 2*Ee()-_.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,Ko(_,!1),i.lanes=4194304);_.isBackwards?(A.sibling=i.child,i.child=A):(a=_.last,a!==null?a.sibling=A:i.child=A,_.last=A)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=Ee(),i.sibling=null,a=Xt.current,zt(Xt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return ed(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(qn&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bv(n,i){switch(cu(i),i.tag){case 1:return Fn(i.type)&&Ya(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ks(),Vt(On),Vt(Sn),Mu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Vt(Xt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Xt),null;case 4:return ks(),null;case 10:return mu(i.type._context),null;case 22:case 23:return ed(),null;case 24:return null;default:return null}}var pl=!1,wn=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Zt(n,i,c)}else a.current=null}function Hu(n,i,a){try{a()}catch(c){Zt(n,i,c)}}var lm=!1;function Av(n,i){if(eu=Ia,n=Bf(),Xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var p=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var A=0,z=-1,V=-1,re=0,ye=0,Se=n,ve=null;t:for(;;){for(var Oe;Se!==a||p!==0&&Se.nodeType!==3||(z=A+p),Se!==_||c!==0&&Se.nodeType!==3||(V=A+c),Se.nodeType===3&&(A+=Se.nodeValue.length),(Oe=Se.firstChild)!==null;)ve=Se,Se=Oe;for(;;){if(Se===n)break t;if(ve===a&&++re===p&&(z=A),ve===_&&++ye===c&&(V=A),(Oe=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=Oe}a=z===-1||V===-1?null:{start:z,end:V}}else a=null}a=a||{start:0,end:0}}else a=null;for(tu={focusedElem:n,selectionRange:a},Ia=!1,Be=i;Be!==null;)if(i=Be,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Be=n;else for(;Be!==null;){i=Be;try{var Ve=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ve!==null){var We=Ve.memoizedProps,Qt=Ve.memoizedState,Q=i.stateNode,W=Q.getSnapshotBeforeUpdate(i.elementType===i.type?We:mi(i.type,We),Qt);Q.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Zt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,Be=n;break}Be=i.return}return Ve=lm,lm=!1,Ve}function Zo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var _=p.destroy;p.destroy=void 0,_!==void 0&&Hu(i,a,_)}p=p.next}while(p!==c)}}function ml(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function cm(n){var i=n.alternate;i!==null&&(n.alternate=null,cm(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[Bo],delete i[su],delete i[cv],delete i[uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function um(n){return n.tag===5||n.tag===3||n.tag===4}function dm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||um(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Xa));else if(c!==4&&(n=n.child,n!==null))for(Gu(n,i,a),n=n.sibling;n!==null;)Gu(n,i,a),n=n.sibling}function Wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Wu(n,i,a),n=n.sibling;n!==null;)Wu(n,i,a),n=n.sibling}var gn=null,gi=!1;function yr(n,i,a){for(a=a.child;a!==null;)hm(n,i,a),a=a.sibling}function hm(n,i,a){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:wn||Fs(a,i);case 6:var c=gn,p=gi;gn=null,yr(n,i,a),gn=c,gi=p,gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?ru(n.parentNode,a):n.nodeType===1&&ru(n,a),Ro(n)):ru(gn,a.stateNode));break;case 4:c=gn,p=gi,gn=a.stateNode.containerInfo,gi=!0,yr(n,i,a),gn=c,gi=p;break;case 0:case 11:case 14:case 15:if(!wn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var _=p,A=_.destroy;_=_.tag,A!==void 0&&((_&2)!==0||(_&4)!==0)&&Hu(a,i,A),p=p.next}while(p!==c)}yr(n,i,a);break;case 1:if(!wn&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(z){Zt(a,i,z)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(wn=(c=wn)||a.memoizedState!==null,yr(n,i,a),wn=c):yr(n,i,a);break;default:yr(n,i,a)}}function fm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Tv),i.forEach(function(c){var p=kv.bind(null,n,c);a.has(c)||(a.add(c),c.then(p,p))})}}function xi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var p=a[c];try{var _=n,A=i,z=A;e:for(;z!==null;){switch(z.tag){case 5:gn=z.stateNode,gi=!1;break e;case 3:gn=z.stateNode.containerInfo,gi=!0;break e;case 4:gn=z.stateNode.containerInfo,gi=!0;break e}z=z.return}if(gn===null)throw Error(t(160));hm(_,A,p),gn=null,gi=!1;var V=p.alternate;V!==null&&(V.return=null),p.return=null}catch(re){Zt(p,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)pm(i,n),i=i.sibling}function pm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(i,n),Ni(n),c&4){try{Zo(3,n,n.return),ml(3,n)}catch(We){Zt(n,n.return,We)}try{Zo(5,n,n.return)}catch(We){Zt(n,n.return,We)}}break;case 1:xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var p=n.stateNode;try{vt(p,"")}catch(We){Zt(n,n.return,We)}}if(c&4&&(p=n.stateNode,p!=null)){var _=n.memoizedProps,A=a!==null?a.memoizedProps:_,z=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{z==="input"&&_.type==="radio"&&_.name!=null&&mt(p,_),ct(z,A);var re=ct(z,_);for(A=0;A<V.length;A+=2){var ye=V[A],Se=V[A+1];ye==="style"?st(p,Se):ye==="dangerouslySetInnerHTML"?ze(p,Se):ye==="children"?vt(p,Se):P(p,ye,Se,re)}switch(z){case"input":ft(p,_);break;case"textarea":xe(p,_);break;case"select":var ve=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Oe=_.value;Oe!=null?O(p,!!_.multiple,Oe,!1):ve!==!!_.multiple&&(_.defaultValue!=null?O(p,!!_.multiple,_.defaultValue,!0):O(p,!!_.multiple,_.multiple?[]:"",!1))}p[Bo]=_}catch(We){Zt(n,n.return,We)}}break;case 6:if(xi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,_=n.memoizedProps;try{p.nodeValue=_}catch(We){Zt(n,n.return,We)}}break;case 3:if(xi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ro(i.containerInfo)}catch(We){Zt(n,n.return,We)}break;case 4:xi(i,n),Ni(n);break;case 13:xi(i,n),Ni(n),p=n.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(Yu=Ee())),c&4&&fm(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(wn=(re=wn)||ye,xi(i,n),wn=re):xi(i,n),Ni(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ye&&(n.mode&1)!==0)for(Be=n,ye=n.child;ye!==null;){for(Se=Be=ye;Be!==null;){switch(ve=Be,Oe=ve.child,ve.tag){case 0:case 11:case 14:case 15:Zo(4,ve,ve.return);break;case 1:Fs(ve,ve.return);var Ve=ve.stateNode;if(typeof Ve.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,Ve.props=i.memoizedProps,Ve.state=i.memoizedState,Ve.componentWillUnmount()}catch(We){Zt(c,a,We)}}break;case 5:Fs(ve,ve.return);break;case 22:if(ve.memoizedState!==null){xm(Se);continue}}Oe!==null?(Oe.return=ve,Be=Oe):xm(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{p=Se.stateNode,re?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(z=Se.stateNode,V=Se.memoizedProps.style,A=V!=null&&V.hasOwnProperty("display")?V.display:null,z.style.display=it("display",A))}catch(We){Zt(n,n.return,We)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=re?"":Se.memoizedProps}catch(We){Zt(n,n.return,We)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:xi(i,n),Ni(n),c&4&&fm(n);break;case 21:break;default:xi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(um(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(vt(p,""),c.flags&=-33);var _=dm(n);Wu(n,_,p);break;case 3:case 4:var A=c.stateNode.containerInfo,z=dm(n);Gu(n,z,A);break;default:throw Error(t(161))}}catch(V){Zt(n,n.return,V)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Cv(n,i,a){Be=n,mm(n)}function mm(n,i,a){for(var c=(n.mode&1)!==0;Be!==null;){var p=Be,_=p.child;if(p.tag===22&&c){var A=p.memoizedState!==null||pl;if(!A){var z=p.alternate,V=z!==null&&z.memoizedState!==null||wn;z=pl;var re=wn;if(pl=A,(wn=V)&&!re)for(Be=p;Be!==null;)A=Be,V=A.child,A.tag===22&&A.memoizedState!==null?vm(p):V!==null?(V.return=A,Be=V):vm(p);for(;_!==null;)Be=_,mm(_),_=_.sibling;Be=p,pl=z,wn=re}gm(n)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,Be=_):gm(n)}}function gm(n){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||ml(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!wn)if(a===null)c.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(p,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&xp(i,_,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}xp(i,A,a)}break;case 5:var z=i.stateNode;if(a===null&&i.flags&4){a=z;var V=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&a.focus();break;case"img":V.src&&(a.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ye=re.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&Ro(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||i.flags&512&&Vu(i)}catch(ve){Zt(i,i.return,ve)}}if(i===n){Be=null;break}if(a=i.sibling,a!==null){a.return=i.return,Be=a;break}Be=i.return}}function xm(n){for(;Be!==null;){var i=Be;if(i===n){Be=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Be=a;break}Be=i.return}}function vm(n){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ml(4,i)}catch(V){Zt(i,a,V)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(V){Zt(i,p,V)}}var _=i.return;try{Vu(i)}catch(V){Zt(i,_,V)}break;case 5:var A=i.return;try{Vu(i)}catch(V){Zt(i,A,V)}}}catch(V){Zt(i,i.return,V)}if(i===n){Be=null;break}var z=i.sibling;if(z!==null){z.return=i.return,Be=z;break}Be=i.return}}var Rv=Math.ceil,gl=w.ReactCurrentDispatcher,Xu=w.ReactCurrentOwner,ri=w.ReactCurrentBatchConfig,Tt=0,fn=null,en=null,xn=0,qn=0,zs=mr(0),an=0,Jo=null,Kr=0,xl=0,$u=0,Qo=null,Bn=null,Yu=0,Bs=1/0,$i=null,vl=!1,qu=null,Sr=null,_l=!1,Mr=null,yl=0,ea=0,Ku=null,Sl=-1,Ml=0;function Pn(){return(Tt&6)!==0?Ee():Sl!==-1?Sl:Sl=Ee()}function Er(n){return(n.mode&1)===0?1:(Tt&2)!==0&&xn!==0?xn&-xn:hv.transition!==null?(Ml===0&&(Ml=Rn()),Ml):(n=It,n!==0||(n=window.event,n=n===void 0?16:yf(n.type)),n)}function vi(n,i,a,c){if(50<ea)throw ea=0,Ku=null,Error(t(185));kn(n,a,c),((Tt&2)===0||n!==fn)&&(n===fn&&((Tt&2)===0&&(xl|=a),an===4&&wr(n,xn)),jn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Bs=Ee()+500,Ka&&xr()))}function jn(n,i){var a=n.callbackNode;Jn(n,i);var c=Ti(n,n===fn?xn:0);if(c===0)a!==null&&oe(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&oe(a),i===1)n.tag===0?dv(ym.bind(null,n)):sp(ym.bind(null,n)),av(function(){(Tt&6)===0&&xr()}),a=null;else{switch(hf(c)){case 1:a=Ge;break;case 4:a=ot;break;case 16:a=lt;break;case 536870912:a=Et;break;default:a=lt}a=Cm(a,_m.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function _m(n,i){if(Sl=-1,Ml=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Ti(n,n===fn?xn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=El(n,c);else{i=c;var p=Tt;Tt|=2;var _=Mm();(fn!==n||xn!==i)&&($i=null,Bs=Ee()+500,Jr(n,i));do try{Lv();break}catch(z){Sm(n,z)}while(!0);pu(),gl.current=_,Tt=p,en!==null?i=0:(fn=null,xn=0,i=an)}if(i!==0){if(i===2&&(p=zi(n),p!==0&&(c=p,i=Zu(n,p))),i===1)throw a=Jo,Jr(n,0),wr(n,c),jn(n,Ee()),a;if(i===6)wr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!Nv(p)&&(i=El(n,c),i===2&&(_=zi(n),_!==0&&(c=_,i=Zu(n,_))),i===1))throw a=Jo,Jr(n,0),wr(n,c),jn(n,Ee()),a;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,Bn,$i);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=Yu+500-Ee(),10<i)){if(Ti(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=iu(Qr.bind(null,n,Bn,$i),i);break}Qr(n,Bn,$i);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var A=31-dt(c);_=1<<A,A=i[A],A>p&&(p=A),c&=~_}if(c=p,c=Ee()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Rv(c/1960))-c,10<c){n.timeoutHandle=iu(Qr.bind(null,n,Bn,$i),c);break}Qr(n,Bn,$i);break;case 5:Qr(n,Bn,$i);break;default:throw Error(t(329))}}}return jn(n,Ee()),n.callbackNode===a?_m.bind(null,n):null}function Zu(n,i){var a=Qo;return n.current.memoizedState.isDehydrated&&(Jr(n,i).flags|=256),n=El(n,i),n!==2&&(i=Bn,Bn=a,i!==null&&Ju(i)),n}function Ju(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var p=a[c],_=p.getSnapshot;p=p.value;try{if(!fi(_(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~$u,i&=~xl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;n[a]=-1,i&=~c}}function ym(n){if((Tt&6)!==0)throw Error(t(327));js();var i=Ti(n,0);if((i&1)===0)return jn(n,Ee()),null;var a=El(n,i);if(n.tag!==0&&a===2){var c=zi(n);c!==0&&(i=c,a=Zu(n,c))}if(a===1)throw a=Jo,Jr(n,0),wr(n,i),jn(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,Bn,$i),jn(n,Ee()),null}function Qu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Bs=Ee()+500,Ka&&xr())}}function Zr(n){Mr!==null&&Mr.tag===0&&(Tt&6)===0&&js();var i=Tt;Tt|=1;var a=ri.transition,c=It;try{if(ri.transition=null,It=1,n)return n()}finally{It=c,ri.transition=a,Tt=i,(Tt&6)===0&&xr()}}function ed(){qn=zs.current,Vt(zs)}function Jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ov(a)),en!==null)for(a=en.return;a!==null;){var c=a;switch(cu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ya();break;case 3:ks(),Vt(On),Vt(Sn),Mu();break;case 5:yu(c);break;case 4:ks();break;case 13:Vt(Xt);break;case 19:Vt(Xt);break;case 10:mu(c.type._context);break;case 22:case 23:ed()}a=a.return}if(fn=n,en=n=br(n.current,null),xn=qn=i,an=0,Jo=null,$u=xl=Kr=0,Bn=Qo=null,$r!==null){for(i=0;i<$r.length;i++)if(a=$r[i],c=a.interleaved,c!==null){a.interleaved=null;var p=c.next,_=a.pending;if(_!==null){var A=_.next;_.next=p,c.next=A}a.pending=c}$r=null}return n}function Sm(n,i){do{var a=en;try{if(pu(),ol.current=ul,al){for(var c=$t.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}al=!1}if(qr=0,hn=on=$t=null,Xo=!1,$o=0,Xu.current=null,a===null||a.return===null){an=1,Jo=i,en=null;break}e:{var _=n,A=a.return,z=a,V=i;if(i=xn,z.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var re=V,ye=z,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Oe=Xp(A);if(Oe!==null){Oe.flags&=-257,$p(Oe,A,z,_,i),Oe.mode&1&&Wp(_,re,i),i=Oe,V=re;var Ve=i.updateQueue;if(Ve===null){var We=new Set;We.add(V),i.updateQueue=We}else Ve.add(V);break e}else{if((i&1)===0){Wp(_,re,i),td();break e}V=Error(t(426))}}else if(Wt&&z.mode&1){var Qt=Xp(A);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),$p(Qt,A,z,_,i),hu(Os(V,z));break e}}_=V=Os(V,z),an!==4&&(an=2),Qo===null?Qo=[_]:Qo.push(_),_=A;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var Q=Vp(_,V,i);gp(_,Q);break e;case 1:z=V;var W=_.type,ee=_.stateNode;if((_.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(Sr===null||!Sr.has(ee)))){_.flags|=65536,i&=-i,_.lanes|=i;var we=Gp(_,z,i);gp(_,we);break e}}_=_.return}while(_!==null)}wm(a)}catch(Ze){i=Ze,en===a&&a!==null&&(en=a=a.return);continue}break}while(!0)}function Mm(){var n=gl.current;return gl.current=ul,n===null?ul:n}function td(){(an===0||an===3||an===2)&&(an=4),fn===null||(Kr&268435455)===0&&(xl&268435455)===0||wr(fn,xn)}function El(n,i){var a=Tt;Tt|=2;var c=Mm();(fn!==n||xn!==i)&&($i=null,Jr(n,i));do try{Pv();break}catch(p){Sm(n,p)}while(!0);if(pu(),Tt=a,gl.current=c,en!==null)throw Error(t(261));return fn=null,xn=0,an}function Pv(){for(;en!==null;)Em(en)}function Lv(){for(;en!==null&&!K();)Em(en)}function Em(n){var i=Am(n.alternate,n,qn);n.memoizedProps=n.pendingProps,i===null?wm(n):en=i,Xu.current=null}function wm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=wv(a,i,qn),a!==null){en=a;return}}else{if(a=bv(a,i),a!==null){a.flags&=32767,en=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Qr(n,i,a){var c=It,p=ri.transition;try{ri.transition=null,It=1,Dv(n,i,a,c)}finally{ri.transition=p,It=c}return null}function Dv(n,i,a,c){do js();while(Mr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Pa(n,_),n===fn&&(en=fn=null,xn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||_l||(_l=!0,Cm(lt,function(){return js(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ri.transition,ri.transition=null;var A=It;It=1;var z=Tt;Tt|=4,Xu.current=null,Av(n,a),pm(a,n),Qx(tu),Ia=!!eu,tu=eu=null,n.current=a,Cv(a),Te(),Tt=z,It=A,ri.transition=_}else n.current=a;if(_l&&(_l=!1,Mr=n,yl=p),_=n.pendingLanes,_===0&&(Sr=null),_n(a.stateNode),jn(n,Ee()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],c(p.value,{componentStack:p.stack,digest:p.digest});if(vl)throw vl=!1,n=qu,qu=null,n;return(yl&1)!==0&&n.tag!==0&&js(),_=n.pendingLanes,(_&1)!==0?n===Ku?ea++:(ea=0,Ku=n):ea=0,xr(),null}function js(){if(Mr!==null){var n=hf(yl),i=ri.transition,a=It;try{if(ri.transition=null,It=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,yl=0,(Tt&6)!==0)throw Error(t(331));var p=Tt;for(Tt|=4,Be=n.current;Be!==null;){var _=Be,A=_.child;if((Be.flags&16)!==0){var z=_.deletions;if(z!==null){for(var V=0;V<z.length;V++){var re=z[V];for(Be=re;Be!==null;){var ye=Be;switch(ye.tag){case 0:case 11:case 15:Zo(8,ye,_)}var Se=ye.child;if(Se!==null)Se.return=ye,Be=Se;else for(;Be!==null;){ye=Be;var ve=ye.sibling,Oe=ye.return;if(cm(ye),ye===re){Be=null;break}if(ve!==null){ve.return=Oe,Be=ve;break}Be=Oe}}}var Ve=_.alternate;if(Ve!==null){var We=Ve.child;if(We!==null){Ve.child=null;do{var Qt=We.sibling;We.sibling=null,We=Qt}while(We!==null)}}Be=_}}if((_.subtreeFlags&2064)!==0&&A!==null)A.return=_,Be=A;else e:for(;Be!==null;){if(_=Be,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Zo(9,_,_.return)}var Q=_.sibling;if(Q!==null){Q.return=_.return,Be=Q;break e}Be=_.return}}var W=n.current;for(Be=W;Be!==null;){A=Be;var ee=A.child;if((A.subtreeFlags&2064)!==0&&ee!==null)ee.return=A,Be=ee;else e:for(A=W;Be!==null;){if(z=Be,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:ml(9,z)}}catch(Ze){Zt(z,z.return,Ze)}if(z===A){Be=null;break e}var we=z.sibling;if(we!==null){we.return=z.return,Be=we;break e}Be=z.return}}if(Tt=p,xr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{It=a,ri.transition=i}}return!1}function bm(n,i,a){i=Os(a,i),i=Vp(n,i,1),n=_r(n,i,1),i=Pn(),n!==null&&(kn(n,1,i),jn(n,i))}function Zt(n,i,a){if(n.tag===3)bm(n,n,a);else for(;i!==null;){if(i.tag===3){bm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Os(a,n),n=Gp(i,n,1),i=_r(i,n,1),n=Pn(),i!==null&&(kn(i,1,n),jn(i,n));break}}i=i.return}}function Iv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,fn===n&&(xn&a)===a&&(an===4||an===3&&(xn&130023424)===xn&&500>Ee()-Yu?Jr(n,0):$u|=a),jn(n,i)}function Tm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=Pn();n=Gi(n,i),n!==null&&(kn(n,i,a),jn(n,a))}function Uv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Tm(n,a)}function kv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Tm(n,a)}var Am;Am=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,Ev(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Wt&&(i.flags&1048576)!==0&&op(i,Ja,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;fl(n,i),n=i.pendingProps;var p=Rs(i,Sn.current);Us(i,a),p=bu(null,i,c,n,p,a);var _=Tu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(_=!0,qa(i)):_=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,vu(i),p.updater=dl,i.stateNode=p,p._reactInternals=i,Lu(i,c,n,a),i=ku(null,i,c,!0,_,a)):(i.tag=0,Wt&&_&&lu(i),Nn(null,i,p,a),i=i.child),i;case 16:c=i.elementType;e:{switch(fl(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=Fv(c),n=mi(c,n),p){case 0:i=Uu(null,i,c,n,a);break e;case 1:i=Qp(null,i,c,n,a);break e;case 11:i=Yp(null,i,c,n,a);break e;case 14:i=qp(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Uu(n,i,c,p,a);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Qp(n,i,c,p,a);case 3:e:{if(em(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,p=_.element,mp(n,i),rl(i,c,null,a);var A=i.memoizedState;if(c=A.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){p=Os(Error(t(423)),i),i=tm(n,i,c,a,p);break e}else if(c!==p){p=Os(Error(t(424)),i),i=tm(n,i,c,a,p);break e}else for(Yn=pr(i.stateNode.containerInfo.firstChild),$n=i,Wt=!0,pi=null,a=fp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),c===p){i=Xi(n,i,a);break e}Nn(n,i,c,a)}i=i.child}return i;case 5:return vp(i),n===null&&du(i),c=i.type,p=i.pendingProps,_=n!==null?n.memoizedProps:null,A=p.children,nu(c,p)?A=null:_!==null&&nu(c,_)&&(i.flags|=32),Jp(n,i),Nn(n,i,A,a),i.child;case 6:return n===null&&du(i),null;case 13:return nm(n,i,a);case 4:return _u(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):Nn(n,i,c,a),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),Yp(n,i,c,p,a);case 7:return Nn(n,i,i.pendingProps,a),i.child;case 8:return Nn(n,i,i.pendingProps.children,a),i.child;case 12:return Nn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,_=i.memoizedProps,A=p.value,zt(tl,c._currentValue),c._currentValue=A,_!==null)if(fi(_.value,A)){if(_.children===p.children&&!On.current){i=Xi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var z=_.dependencies;if(z!==null){A=_.child;for(var V=z.firstContext;V!==null;){if(V.context===c){if(_.tag===1){V=Wi(-1,a&-a),V.tag=2;var re=_.updateQueue;if(re!==null){re=re.shared;var ye=re.pending;ye===null?V.next=V:(V.next=ye.next,ye.next=V),re.pending=V}}_.lanes|=a,V=_.alternate,V!==null&&(V.lanes|=a),gu(_.return,a,i),z.lanes|=a;break}V=V.next}}else if(_.tag===10)A=_.type===i.type?null:_.child;else if(_.tag===18){if(A=_.return,A===null)throw Error(t(341));A.lanes|=a,z=A.alternate,z!==null&&(z.lanes|=a),gu(A,a,i),A=_.sibling}else A=_.child;if(A!==null)A.return=_;else for(A=_;A!==null;){if(A===i){A=null;break}if(_=A.sibling,_!==null){_.return=A.return,A=_;break}A=A.return}_=A}Nn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,Us(i,a),p=ni(p),c=c(p),i.flags|=1,Nn(n,i,c,a),i.child;case 14:return c=i.type,p=mi(c,i.pendingProps),p=mi(c.type,p),qp(n,i,c,p,a);case 15:return Kp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:mi(c,p),fl(n,i),i.tag=1,Fn(c)?(n=!0,qa(i)):n=!1,Us(i,a),jp(i,c,p),Lu(i,c,p,a),ku(null,i,c,!0,n,a);case 19:return rm(n,i,a);case 22:return Zp(n,i,a)}throw Error(t(156,i.tag))};function Cm(n,i){return se(n,i)}function Ov(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new Ov(n,i,a,c)}function nd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Fv(n){if(typeof n=="function")return nd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===F)return 14}return 2}function br(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function wl(n,i,a,c,p,_){var A=2;if(c=n,typeof n=="function")nd(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case k:return es(a.children,p,_,i);case U:A=8,p|=8;break;case R:return n=si(12,a,i,p|2),n.elementType=R,n.lanes=_,n;case $:return n=si(13,a,i,p),n.elementType=$,n.lanes=_,n;case ae:return n=si(19,a,i,p),n.elementType=ae,n.lanes=_,n;case ce:return bl(a,p,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:A=10;break e;case B:A=9;break e;case Z:A=11;break e;case F:A=14;break e;case ie:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(A,a,i,p),i.elementType=n,i.type=c,i.lanes=_,i}function es(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function bl(n,i,a,c){return n=si(22,n,c,i),n.elementType=ce,n.lanes=a,n.stateNode={isHidden:!1},n}function id(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function rd(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function zv(n,i,a,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qn(0),this.expirationTimes=Qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function sd(n,i,a,c,p,_,A,z,V){return n=new zv(n,i,a,z,V),i===1?(i=1,_===!0&&(i|=8)):i=0,_=si(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},vu(_),n}function Bv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Rm(n){if(!n)return gr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return ip(n,a,i)}return i}function Nm(n,i,a,c,p,_,A,z,V){return n=sd(a,c,!0,n,p,_,A,z,V),n.context=Rm(null),a=n.current,c=Pn(),p=Er(a),_=Wi(c,p),_.callback=i??null,_r(a,_,p),n.current.lanes=p,kn(n,p,c),jn(n,c),n}function Tl(n,i,a,c){var p=i.current,_=Pn(),A=Er(p);return a=Rm(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(_,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(p,i,A),n!==null&&(vi(n,p,A,_),il(n,p,A)),A}function Al(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Pm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function od(n,i){Pm(n,i),(n=n.alternate)&&Pm(n,i)}function jv(){return null}var Lm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ad(n){this._internalRoot=n}Cl.prototype.render=ad.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Tl(n,i,null,null)},Cl.prototype.unmount=ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Zr(function(){Tl(null,n,null,null)}),i[Bi]=null}};function Cl(n){this._internalRoot=n}Cl.prototype.unstable_scheduleHydration=function(n){if(n){var i=mf();n={blockedOn:null,target:n,priority:i};for(var a=0;a<dr.length&&i!==0&&i<dr[a].priority;a++);dr.splice(a,0,n),a===0&&vf(n)}};function ld(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Rl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Dm(){}function Hv(n,i,a,c,p){if(p){if(typeof c=="function"){var _=c;c=function(){var re=Al(A);_.call(re)}}var A=Nm(i,c,n,0,null,!1,!1,"",Dm);return n._reactRootContainer=A,n[Bi]=A.current,Fo(n.nodeType===8?n.parentNode:n),Zr(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var z=c;c=function(){var re=Al(V);z.call(re)}}var V=sd(n,0,!1,null,null,!1,!1,"",Dm);return n._reactRootContainer=V,n[Bi]=V.current,Fo(n.nodeType===8?n.parentNode:n),Zr(function(){Tl(i,V,a,c)}),V}function Nl(n,i,a,c,p){var _=a._reactRootContainer;if(_){var A=_;if(typeof p=="function"){var z=p;p=function(){var V=Al(A);z.call(V)}}Tl(i,A,n,p)}else A=Hv(a,i,n,p,c);return Al(A)}ff=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=sn(i.pendingLanes);a!==0&&(Lc(i,a|1),jn(i,Ee()),(Tt&6)===0&&(Bs=Ee()+500,xr()))}break;case 13:Zr(function(){var c=Gi(n,1);if(c!==null){var p=Pn();vi(c,n,1,p)}}),od(n,1)}},Dc=function(n){if(n.tag===13){var i=Gi(n,134217728);if(i!==null){var a=Pn();vi(i,n,134217728,a)}od(n,134217728)}},pf=function(n){if(n.tag===13){var i=Er(n),a=Gi(n,i);if(a!==null){var c=Pn();vi(a,n,i,c)}od(n,i)}},mf=function(){return It},gf=function(n,i){var a=It;try{return It=n,i()}finally{It=a}},De=function(n,i,a){switch(i){case"input":if(ft(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var p=$a(c);if(!p)throw Error(t(90));xt(c),ft(c,p)}}}break;case"textarea":xe(n,a);break;case"select":i=a.value,i!=null&&O(n,!!a.multiple,i,!1)}},jt=Qu,rn=Zr;var Vv={usingClientEntryPoint:!1,Events:[jo,As,$a,Ue,ut,Qu]},ta={findFiberByHostInstance:Vr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gv={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=N(n),n===null?null:n.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||jv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pl.isDisabled&&Pl.supportsFiber)try{Nt=Pl.inject(Gv),Mt=Pl}catch{}}return Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vv,Hn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ld(i))throw Error(t(200));return Bv(n,i,null,a)},Hn.createRoot=function(n,i){if(!ld(n))throw Error(t(299));var a=!1,c="",p=Lm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=sd(n,1,!1,null,null,a,!1,c,p),n[Bi]=i.current,Fo(n.nodeType===8?n.parentNode:n),new ad(i)},Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=N(i),n=n===null?null:n.stateNode,n},Hn.flushSync=function(n){return Zr(n)},Hn.hydrate=function(n,i,a){if(!Rl(i))throw Error(t(200));return Nl(null,n,i,!0,a)},Hn.hydrateRoot=function(n,i,a){if(!ld(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,p=!1,_="",A=Lm;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Nm(i,null,n,1,a??null,p,!1,_,A),n[Bi]=i.current,Fo(n),c)for(n=0;n<c.length;n++)a=c[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new Cl(i)},Hn.render=function(n,i,a){if(!Rl(i))throw Error(t(200));return Nl(null,n,i,!1,a)},Hn.unmountComponentAtNode=function(n){if(!Rl(n))throw Error(t(40));return n._reactRootContainer?(Zr(function(){Nl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Hn.unstable_batchedUpdates=Qu,Hn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Rl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Nl(n,i,a,!1,c)},Hn.version="18.3.1-next-f1338f8080-20240426",Hn}var Hm;function e_(){if(Hm)return dd.exports;Hm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),dd.exports=Qv(),dd.exports}var Vm;function t_(){if(Vm)return Ll;Vm=1;var r=e_();return Ll.createRoot=r.createRoot,Ll.hydrateRoot=r.hydrateRoot,Ll}var n_=t_();const i_=hg(n_);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r_=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),fg=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var s_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o_=Ae.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:o="",children:l,iconNode:d,...u},f)=>Ae.createElement("svg",{ref:f,...s_,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:fg("lucide",o),...u},[...d.map(([g,x])=>Ae.createElement(g,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rt=(r,e)=>{const t=Ae.forwardRef(({className:s,...o},l)=>Ae.createElement(o_,{ref:l,iconNode:e,className:fg(`lucide-${r_(r)}`,s),...o}));return t.displayName=`${r}`,t};/**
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
 */const ya=rt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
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
 */const $h=rt("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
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
 */const Mo=rt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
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
 */const Kd=rt("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Zd="/api/v1";async function Fe(r,e){var s;const t=await fetch(`${Zd}${r}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)??{}},...e});if(!t.ok){let o=`HTTP ${t.status}`;try{const l=await t.json();o=((s=l==null?void 0:l.error)==null?void 0:s.detail)??o}catch{}throw new Error(o)}return t.json()}const $e={getState:()=>Fe("/v2/state"),simControl:r=>Fe("/sim/control",{method:"POST",body:JSON.stringify(r)}),resetSim:r=>Fe("/v2/sim/reset",{method:"POST",body:JSON.stringify({robot_count:r})}),setAutoAssign:r=>Fe("/v2/auto-assign",{method:"POST",body:JSON.stringify({enabled:r})}),addRobot:r=>Fe("/v2/robots/add",{method:"POST",body:JSON.stringify(r??{})}),removeRobot:r=>Fe("/v2/robots/remove",{method:"POST",body:JSON.stringify({robot_id:r})}),setRobotEstop:(r,e)=>Fe(`/v2/robots/${encodeURIComponent(r)}/estop`,{method:"POST",body:JSON.stringify({active:e})}),triggerEstop:r=>Fe("/v2/estop",{method:"POST",body:JSON.stringify({reason:r})}),releaseEstop:()=>Fe("/v2/estop/release",{method:"POST",body:JSON.stringify({})}),createTask:r=>Fe("/v2/tasks",{method:"POST",body:JSON.stringify(r)}),generateTasks:(r=6)=>Fe("/v2/tasks/generate",{method:"POST",body:JSON.stringify({count:r})}),clearTasks:()=>Fe("/v2/tasks/clear",{method:"POST",body:JSON.stringify({})}),setAlgorithm:r=>Fe("/v2/routing/algorithm",{method:"POST",body:JSON.stringify({algorithm:r})}),compareRoutes:(r,e)=>Fe("/v2/routing/compare",{method:"POST",body:JSON.stringify({start:r,goal:e})}),addObstacle:r=>Fe("/v2/obstacles",{method:"POST",body:JSON.stringify(r)}),deleteObstacle:r=>Fe(`/v2/obstacles/${encodeURIComponent(r)}`,{method:"DELETE"}),getInventory:r=>{const e=new URLSearchParams;r!=null&&r.search&&e.set("search",r.search),r!=null&&r.low_stock&&e.set("low_stock","true");const t=e.toString();return Fe(`/v2/inventory${t?`?${t}`:""}`)},addInventoryItem:r=>Fe("/v2/inventory/items",{method:"POST",body:JSON.stringify(r)}),replenishItem:(r,e=20)=>Fe("/v2/inventory/replenish",{method:"POST",body:JSON.stringify({sku:r,quantity:e})}),sendAssistant:r=>Fe("/v2/assistant",{method:"POST",body:JSON.stringify({prompt:r})}),runScenario:r=>Fe("/v2/scenarios/run",{method:"POST",body:JSON.stringify({scenario_id:r})}),getReplayFrames:(r=180)=>Fe(`/v2/replay/frames?limit=${r}`),getSnapshots:()=>Fe("/v2/snapshots"),saveSnapshot:r=>Fe("/v2/snapshots",{method:"POST",body:JSON.stringify({name:r})}),restoreSnapshot:r=>Fe(`/v2/snapshots/${encodeURIComponent(r)}/restore`,{method:"POST",body:JSON.stringify({})}),deleteSnapshot:r=>Fe(`/v2/snapshots/${encodeURIComponent(r)}`,{method:"DELETE"}),getCoordination:()=>Fe("/v2/coordination"),reassignStalled:()=>Fe("/v2/coordination/reassign",{method:"POST",body:JSON.stringify({})}),getMaintenance:()=>Fe("/v2/maintenance"),simulateFault:(r,e)=>Fe("/v2/maintenance/fault",{method:"POST",body:JSON.stringify({robot_id:r,fault_kind:e})}),scheduleMaintenance:(r,e,t)=>Fe("/v2/maintenance/schedule",{method:"POST",body:JSON.stringify({robot_id:r,task_type:e,note:t})}),startMaintenance:r=>Fe(`/v2/maintenance/${encodeURIComponent(r)}/start`,{method:"POST",body:JSON.stringify({})}),completeMaintenance:r=>Fe(`/v2/maintenance/${encodeURIComponent(r)}/complete`,{method:"POST",body:JSON.stringify({})}),getOptimization:()=>Fe("/v2/optimization"),applyPriorityOpt:()=>Fe("/v2/optimization/apply-priority",{method:"POST",body:JSON.stringify({})}),getOmsOrders:()=>Fe("/v2/oms/orders"),createOmsOrder:r=>Fe("/v2/oms/orders",{method:"POST",body:JSON.stringify(r)}),cancelOmsOrder:r=>Fe(`/v2/oms/orders/${encodeURIComponent(r)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryOmsOrder:r=>Fe(`/v2/oms/orders/${encodeURIComponent(r)}/retry`,{method:"POST",body:JSON.stringify({})}),getCustomScenarios:()=>Fe("/v2/builder/scenarios"),saveCustomScenario:r=>Fe("/v2/builder/scenarios",{method:"POST",body:JSON.stringify(r)}),runCustomScenario:r=>Fe("/v2/builder/run",{method:"POST",body:JSON.stringify(r)}),deleteCustomScenario:r=>Fe(`/v2/builder/scenarios/${encodeURIComponent(r)}`,{method:"DELETE"}),getPlatformSync:()=>Fe("/v2/platform/sync"),getPlatformSessions:r=>{const e=r?`?warehouse_id=${encodeURIComponent(r)}`:"";return Fe(`/v2/platform/sessions${e}`)},startPlatformSession:r=>Fe("/v2/platform/sessions/start",{method:"POST",body:JSON.stringify(r??{})}),stopPlatformSession:(r,e)=>Fe(`/v2/platform/sessions/${encodeURIComponent(r)}/stop`,{method:"POST",body:JSON.stringify({warehouse_id:e??""})}),getPlatformSessionFrames:(r,e=200,t=0,s)=>{const o=new URLSearchParams({limit:String(e),offset:String(t)});return s&&o.set("warehouse_id",s),Fe(`/v2/platform/sessions/${encodeURIComponent(r)}/frames?${o.toString()}`)},getPlatformSessionExport:(r,e)=>{const t=e?`?warehouse_id=${encodeURIComponent(e)}`:"";return Fe(`/v2/platform/sessions/${encodeURIComponent(r)}/export${t}`)},comparePlatformSessions:(r,e,t)=>Fe("/v2/platform/sessions/compare",{method:"POST",body:JSON.stringify({session_a:r,session_b:e,warehouse_id:t})}),getPlatformWarehouses:()=>Fe("/v2/platform/warehouses"),registerPlatformWarehouse:r=>Fe("/v2/platform/warehouses",{method:"POST",body:JSON.stringify(r)}),comparePlatformWarehouses:()=>Fe("/v2/platform/warehouses/compare"),getPlatformWarehouseState:r=>Fe(`/v2/platform/warehouses/${encodeURIComponent(r)}/state`),validatePlatformLayout:r=>Fe("/v2/platform/layout/validate",{method:"POST",body:JSON.stringify({layout:r})}),platformLayoutExportUrl:(r="json")=>`${Zd}/v2/platform/layout/export?format=${r}`,getPlatformDeployment:()=>Fe("/v2/platform/deployment"),analyticsCsvUrl:`${Zd}/v2/analytics/export`,getIntelligenceState:r=>{const e=new URLSearchParams;r!=null&&r.zone&&e.set("zone",r.zone),r!=null&&r.robot&&e.set("robot",r.robot);const t=e.toString();return Fe(`/v2/intelligence/state${t?`?${t}`:""}`)},sendIntelligenceAssistant:r=>Fe("/v2/intelligence/assistant",{method:"POST",body:JSON.stringify({prompt:r})}),setAllocatorStrategy:r=>Fe("/v2/intelligence/strategy",{method:"POST",body:JSON.stringify({strategy:r})}),getFulfillmentMetrics:()=>Fe("/v2/fulfillment/metrics"),getFulfillmentOrders:r=>{const e=new URLSearchParams;r!=null&&r.status&&e.set("status",r.status),r!=null&&r.priority&&e.set("priority",r.priority),r!=null&&r.sku&&e.set("sku",r.sku),r!=null&&r.zone&&e.set("zone",r.zone);const t=e.toString();return Fe(`/v2/fulfillment/orders${t?`?${t}`:""}`)},createFulfillmentOrder:r=>Fe("/v2/fulfillment/orders",{method:"POST",body:JSON.stringify(r)}),cancelFulfillmentOrder:r=>Fe(`/v2/fulfillment/orders/${encodeURIComponent(r)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryFulfillmentOrder:r=>Fe(`/v2/fulfillment/orders/${encodeURIComponent(r)}/retry`,{method:"POST",body:JSON.stringify({})}),getFulfillmentReservations:(r="ACTIVE")=>Fe(`/v2/fulfillment/reservations${r?`?status=${encodeURIComponent(r)}`:""}`),getInventoryConsistency:()=>Fe("/v2/fulfillment/consistency"),getFulfillmentPacking:()=>Fe("/v2/fulfillment/packing"),setPackingStationAvailability:(r,e)=>Fe(`/v2/fulfillment/packing/${encodeURIComponent(r)}/availability`,{method:"POST",body:JSON.stringify({available:e})})},Wm=r=>{let e;const t=new Set,s=(g,x)=>{const v=typeof g=="function"?g(e):g;if(!Object.is(v,e)){const S=e;e=x??(typeof v!="object"||v===null)?v:Object.assign({},e,v),t.forEach(E=>E(e,S))}},o=()=>e,u={setState:s,getState:o,getInitialState:()=>f,subscribe:g=>(t.add(g),()=>t.delete(g))},f=e=r(s,o,u);return u},k_=(r=>r?Wm(r):Wm),O_=r=>r;function F_(r,e=O_){const t=ma.useSyncExternalStore(r.subscribe,ma.useCallback(()=>e(r.getState()),[r,e]),()=>e(r.getInitialState()));return ma.useDebugValue(t),t}const Xm=r=>{const e=k_(r),t=s=>F_(e,s);return Object.assign(t,e),t},z_=(r=>r?Xm(r):Xm),Ne=z_(r=>({state:null,connected:!1,error:null,activeTab:"overview",drawerOpen:!0,selectedRobotId:null,cameraMode:"perspective",showRoutes:!0,showLabels:!0,showCollisions:!0,showHeatmap:!0,resetCameraSignal:0,compareResult:null,inventoryItems:[],inventoryAlerts:[],inventoryMovements:[],replayMode:!1,replayFrame:null,assistantMessages:[{id:"welcome",role:"assistant",mode:"local_rule_parser",intent:"ready",text:"Warehouse assistant ready (local rule-based command parser; no language model). Try asking: 'Which robot is currently idle?', 'Show all robots with low battery', 'Create a delivery task for Package 102', or 'Optimize the warehouse routes'.",ts:Date.now()}],toast:null,setState:e=>r({state:e,connected:!0,error:null}),setConnected:(e,t=null)=>r({connected:e,error:t}),setActiveTab:e=>r({activeTab:e,drawerOpen:!0}),setDrawerOpen:e=>r({drawerOpen:e}),selectRobot:(e,t=!1)=>r(s=>({selectedRobotId:e,cameraMode:t&&e?"follow":s.cameraMode})),setCameraMode:e=>r({cameraMode:e}),toggleRoutes:()=>r(e=>({showRoutes:!e.showRoutes})),toggleLabels:()=>r(e=>({showLabels:!e.showLabels})),toggleCollisions:()=>r(e=>({showCollisions:!e.showCollisions})),toggleHeatmap:()=>r(e=>({showHeatmap:!e.showHeatmap})),triggerResetCamera:()=>r(e=>({resetCameraSignal:e.resetCameraSignal+1,cameraMode:"perspective"})),setCompareResult:e=>r({compareResult:e}),setInventory:(e,t,s)=>r({inventoryItems:e,inventoryAlerts:t,inventoryMovements:s}),pushAssistantMessage:e=>r(t=>({assistantMessages:[...t.assistantMessages.slice(-40),e]})),setReplay:(e,t)=>r({replayMode:e,replayFrame:t}),showToast:e=>{r({toast:e}),window.setTimeout(()=>{r(t=>t.toast===e?{toast:null}:t)},3200)}})),Ur=r=>r==null?"—":`${r}%`,$m=r=>r?"SIMULATION":"LIVE";function B_(){const r=Ne(y=>y.state),[e,t]=Ae.useState("all"),[s,o]=Ae.useState(""),[l,d]=Ae.useState("");if(!r)return h.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading analytics…"});const u=r.analytics,f=r.intelligence,g=Math.max(10,...u.congestion_by_aisle.map(y=>y.score)),x=Math.max(1,...u.throughput_timeline.map(y=>y.completed)),v=(u.historical_trends??[]).filter(y=>e==="60s"?y.sim_time>=u.sim_time-60:e==="300s"?y.sim_time>=u.sim_time-300:!0),S=((f==null?void 0:f.congestion.zones)??[]).filter(y=>!s||y.zone===s),E=(u.robot_comparison??[]).filter(y=>!l||y.robot_id===l);return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"flex items-center justify-between gap-2",children:[h.jsx("div",{className:"flex gap-1",children:["all","60s","300s"].map(y=>h.jsx("button",{type:"button",onClick:()=>t(y),className:`rounded px-2 py-0.5 font-mono text-[10px] ${e===y?"bg-cyan-500/25 text-cyan-200":"bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:y==="all"?"All":y},y))}),h.jsxs("a",{href:$e.analyticsCsvUrl,download:"warehouse_analytics.csv",className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/25",children:[h.jsx(Wh,{className:"h-3 w-3"})," Export CSV"]})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[h.jsxs("select",{value:l,onChange:y=>d(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"",children:"All Robots"}),(u.robot_comparison??[]).map(y=>h.jsx("option",{value:y.robot_id,children:y.robot_id},y.robot_id))]}),h.jsxs("select",{value:s,onChange:y=>o(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"",children:"All Zones"}),((f==null?void 0:f.zone_labels)??[]).map(y=>h.jsx("option",{value:y,children:y},y))]})]}),h.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{k:"Throughput / hr",v:`${u.throughput_per_hour}`,c:"text-cyan-300"},{k:"Avg Delivery",v:`${u.avg_delivery_time_s}s`,c:"text-emerald-300"},{k:"Utilization",v:`${u.fleet_utilization_pct}%`,c:"text-blue-300"},{k:"Robot Uptime",v:Ur(u.avg_uptime_pct),c:"text-emerald-300"},{k:"Active / Idle / Off",v:`${r.overview.active_robots}/${r.overview.idle_robots}/${(f==null?void 0:f.offline_robots)??0}`,c:"text-cyan-200"},{k:"Done / Active / Fail",v:`${u.tasks_completed}/${u.tasks_active}/${(f==null?void 0:f.failed_tasks)??0}`,c:"text-purple-300"},{k:"Total Distance",v:`${u.total_distance_m}m`,c:"text-sky-300"},{k:"Battery Avg / Min",v:f?`${f.battery.avg_pct}% / ${f.battery.min_pct}%`:"n/a",c:"text-amber-300"},{k:"Route Efficiency",v:Ur(u.route_efficiency_pct),c:"text-emerald-300"}].map(y=>h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2",children:[h.jsx("div",{className:"text-[9px] uppercase tracking-wider text-slate-400",children:y.k}),h.jsx("div",{className:`mt-0.5 font-mono text-sm font-bold ${y.c}`,children:y.v})]},y.k))}),f&&h.jsxs("div",{className:"rounded-lg border border-cyan-500/25 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-cyan-300",children:[h.jsxs("span",{children:["Predicted Congestion (",f.congestion.lookahead_seconds,"s)"]}),h.jsxs("span",{className:"font-mono text-[9px] text-slate-400",children:["reroutes:",f.routing.reroute_count," · conflicts:",f.routing.active_conflicts]})]}),h.jsxs("div",{className:"mb-1.5 flex gap-1 font-mono text-[9px]",children:[h.jsxs("span",{className:"rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300",children:["LOW:",f.congestion.severity_counts.LOW]}),h.jsxs("span",{className:"rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300",children:["MED:",f.congestion.severity_counts.MEDIUM]}),h.jsxs("span",{className:"rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-300",children:["HIGH:",f.congestion.severity_counts.HIGH]}),h.jsxs("span",{className:"rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300",children:["CRIT:",f.congestion.severity_counts.CRITICAL]})]}),h.jsx("div",{className:"space-y-1",children:S.slice(0,5).map(y=>h.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px]",children:[h.jsx("span",{className:"text-slate-300",children:y.zone}),h.jsxs("span",{className:y.severity==="CRITICAL"?"text-rose-400":y.severity==="HIGH"?"text-amber-300":y.severity==="MEDIUM"?"text-sky-300":"text-emerald-300",children:[y.severity," (",y.current_score,"→",y.predicted_score,") · ",y.robots_present,"r/+ ",y.incoming_robots]})]},y.zone))})]}),r.fulfillment_metrics&&h.jsxs("div",{className:"rounded-lg border border-cyan-500/25 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300",children:"Order Fulfillment KPIs"}),h.jsxs("div",{className:"grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[h.jsxs("span",{children:["Total Orders: ",r.fulfillment_metrics.total_orders]}),h.jsxs("span",{children:["Pending: ",r.fulfillment_metrics.pending_orders]}),h.jsxs("span",{children:["Active: ",r.fulfillment_metrics.orders_in_fulfillment]}),h.jsxs("span",{children:["Completed: ",r.fulfillment_metrics.completed_orders]}),h.jsxs("span",{children:["Failed: ",r.fulfillment_metrics.failed_orders]}),h.jsxs("span",{children:["Orders/hr: ",r.fulfillment_metrics.orders_per_hour]}),h.jsxs("span",{children:["Avg Fulfill: ",r.fulfillment_metrics.avg_fulfillment_time_s,"s"]}),h.jsxs("span",{children:["Inv. Util: ",r.fulfillment_metrics.inventory_utilization_pct,"%"]}),h.jsxs("span",{children:["Pack Util: ",r.fulfillment_metrics.packing_station_utilization_pct,"%"]}),h.jsxs("span",{children:["Reassigns: ",r.fulfillment_metrics.task_reassignment_count]})]})]}),r.packing_stations&&r.packing_stations.stations.length>0&&h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-emerald-300",children:[h.jsxs("span",{children:["Packing Stations (",r.packing_stations.online_count,"/",r.packing_stations.station_count,")"]}),h.jsxs("span",{className:"font-mono text-slate-400",children:["q=",r.packing_stations.total_queue_depth]})]}),h.jsx("div",{className:"space-y-1",children:r.packing_stations.stations.map(y=>h.jsxs("div",{className:"flex items-center justify-between rounded border border-slate-800 px-2 py-1 font-mono text-[9px]",children:[h.jsxs("span",{className:y.available?"text-emerald-300":"text-rose-400",children:[y.node_id," · ",y.available?"ON":"OFF"," · a=",y.active_count,"/",y.capacity," q=",y.queue_depth," (",y.utilization_pct,"%)"]}),h.jsx("button",{type:"button",onClick:()=>$e.setPackingStationAvailability(y.station_id,!y.available),className:"rounded border border-slate-700 px-1.5 py-0.5 text-[9px] text-slate-300 hover:border-cyan-400",children:y.available?"Offline":"Online"})]},y.station_id))})]}),v.length>=2&&h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:["Historical Efficiency Trend (",v.length," samples)"]}),h.jsx("div",{className:"flex h-16 items-end gap-0.5",children:v.map((y,T)=>h.jsx("div",{className:"flex-1 rounded-t bg-cyan-400/70",style:{height:`${y.efficiency_pct==null?4:Math.max(4,y.efficiency_pct/100*56)}px`},title:`t=${y.sim_time}s · eff=${Ur(y.efficiency_pct)} · util=${y.utilization_pct}%`},T))})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Completions per Sim Minute"}),h.jsx("div",{className:"flex h-20 items-end gap-1",children:u.throughput_timeline.map(y=>h.jsxs("div",{className:"flex flex-1 flex-col items-center gap-0.5",children:[h.jsx("div",{className:"w-full rounded-t bg-gradient-to-t from-blue-600 to-cyan-400",style:{height:`${Math.max(3,y.completed/x*60)}px`}}),h.jsx("span",{className:"font-mono text-[8px] text-slate-500",children:y.label})]},y.label))})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Aisle Congestion Analysis"}),h.jsx("div",{className:"space-y-1",children:u.congestion_by_aisle.slice(0,5).map(y=>h.jsxs("div",{children:[h.jsxs("div",{className:"flex justify-between text-[10px]",children:[h.jsx("span",{className:"text-slate-300",children:y.aisle}),h.jsx("span",{className:"font-mono text-slate-400",children:y.score.toFixed(1)})]}),h.jsx("div",{className:"mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:h.jsx("div",{className:y.score>65?"h-full bg-rose-500":y.score>35?"h-full bg-amber-400":"h-full bg-cyan-400",style:{width:`${y.score/g*100}%`}})})]},y.aisle))})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Robot Performance Comparison"}),h.jsx("div",{className:"scrollbar-thin max-h-44 overflow-auto",children:h.jsxs("table",{className:"w-full text-left font-mono text-[9px]",children:[h.jsx("thead",{className:"text-slate-500",children:h.jsxs("tr",{children:[h.jsx("th",{className:"py-1",children:"AMR"}),h.jsx("th",{children:"Done"}),h.jsx("th",{children:"Dist"}),h.jsx("th",{children:"Wh"}),h.jsx("th",{children:"Hlth"}),h.jsx("th",{children:"Up%"})]})}),h.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:E.map(y=>h.jsxs("tr",{children:[h.jsx("td",{className:"py-1 font-semibold text-cyan-300",children:y.robot_id}),h.jsx("td",{children:y.completed_tasks}),h.jsxs("td",{children:[y.distance_m,"m"]}),h.jsx("td",{children:y.energy_wh}),h.jsx("td",{children:y.health_score}),h.jsxs("td",{className:"text-emerald-300",children:[y.uptime_pct,"%"]})]},y.robot_id))})]})})]})]})}const j_=["Which robot is currently idle?","Show all robots with low battery","Assign the nearest robot to Shelf A","Create a delivery task for Package 102","Optimize the warehouse routes","Which aisle has the highest congestion?","Show completed tasks","Show low stock alerts"],H_=["What tasks are currently delayed?","Why was the latest task assigned?","Which route is optimal for the next task?","How can warehouse throughput be improved?"];function V_(){const r=Ne(u=>u.assistantMessages),e=Ne(u=>u.pushAssistantMessage),[t,s]=Ae.useState(""),[o,l]=Ae.useState(!1),d=async(u,f=!1)=>{const g=u.trim();if(!(!g||o)){e({id:`u-${Date.now()}`,role:"user",text:g,ts:Date.now()}),s(""),l(!0);try{if(f){const x=await $e.sendIntelligenceAssistant(g);e({id:`a-${Date.now()}`,role:"assistant",text:x.message,intent:x.intent,mode:x.mode,actions:["read_only_query"],ts:Date.now()})}else{const x=await $e.sendAssistant(g);e({id:`a-${Date.now()}`,role:"assistant",text:x.message,intent:x.intent,mode:x.mode,actions:x.actions,ts:Date.now()})}}catch(x){e({id:`e-${Date.now()}`,role:"assistant",text:`Command error: ${x instanceof Error?x.message:String(x)}`,intent:"error",ts:Date.now()})}finally{l(!1)}}};return h.jsxs("div",{className:"flex h-[540px] flex-col gap-2 text-xs",children:[h.jsxs("div",{className:"flex items-center justify-between rounded border border-cyan-500/25 bg-cyan-950/20 px-2.5 py-1.5 text-[10px]",children:[h.jsxs("span",{className:"flex items-center gap-1.5 font-semibold text-cyan-300",children:[h.jsx(qh,{className:"h-3 w-3"})," Local Rule-Based Command Parser"]}),h.jsx("span",{className:"font-mono text-slate-400",children:"real actions"})]}),h.jsxs("div",{className:"flex flex-wrap gap-1",children:[j_.map(u=>h.jsx("button",{type:"button",onClick:()=>d(u),className:"rounded border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200",children:u},u)),H_.map(u=>h.jsx("button",{type:"button",onClick:()=>d(u,!0),className:"rounded border border-emerald-500/40 bg-emerald-950/30 px-2 py-0.5 text-[10px] text-emerald-200 hover:border-emerald-400",children:u},u))]}),h.jsx("div",{className:"scrollbar-thin flex-1 space-y-2 overflow-y-auto rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:r.map(u=>{var f;return h.jsxs("div",{className:`rounded-lg p-2 text-[11px] leading-relaxed ${u.role==="user"?"ml-6 border border-blue-500/35 bg-blue-500/15 text-blue-100":"mr-4 border border-slate-700/80 bg-slate-900/80 text-slate-200"}`,children:[h.jsx("div",{children:u.text}),u.role==="assistant"&&u.intent&&h.jsxs("div",{className:"mt-1 flex flex-wrap gap-1 font-mono text-[9px] text-slate-500",children:[h.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 text-cyan-400",children:["intent:",u.intent]}),(f=u.actions)==null?void 0:f.map(g=>h.jsx("span",{className:"rounded bg-emerald-500/15 px-1 py-0.5 text-emerald-300",children:g},g))]})]},u.id)})}),h.jsxs("form",{onSubmit:u=>{u.preventDefault(),d(t)},className:"flex gap-1.5",children:[h.jsx("input",{value:t,onChange:u=>s(u.target.value),placeholder:"Ask or command the warehouse…",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"}),h.jsx("button",{type:"submit",disabled:o,className:"flex items-center gap-1 rounded bg-cyan-500/25 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35 disabled:opacity-50",children:h.jsx(N_,{className:"h-3.5 w-3.5"})})]})]})}function G_(){const r=Ne(F=>F.showToast),e=Ne(F=>{var ie;return(ie=F.state)==null?void 0:ie.facility}),[t,s]=Ae.useState([]),[o,l]=Ae.useState("Custom Peak Ops"),[d,u]=Ae.useState(8),[f,g]=Ae.useState(85),[x,v]=Ae.useState("congestion_astar"),[S,E]=Ae.useState(32),[y,T]=Ae.useState(22),[M,m]=Ae.useState(!0),[L,P]=Ae.useState(!1),[w,D]=Ae.useState(6),[I,k]=Ae.useState(42),[U,R]=Ae.useState("medium"),[b,B]=Ae.useState(null),Z=Ae.useCallback(async()=>{try{const F=await $e.getCustomScenarios();s(F.scenarios)}catch{}},[]);Ae.useEffect(()=>{Z()},[Z]);const $=()=>{const F=(e==null?void 0:e.nodes.map(j=>j.id))??[],ie=(e==null?void 0:e.edges.map(j=>j.id))??[],ce=F.filter(j=>j.startsWith("pick_")),H=F.filter(j=>j.startsWith("drop_")),de=ce.length>0?ce:F,le=ie.includes("e_bmid_bme")?"e_bmid_bme":ie[0];return{name:o.trim()||"Custom Scenario",width_m:S,depth_m:y,algorithm:x,sim_speed:2,random_seed:I,traffic_density:U,robots:Array.from({length:d},(j,te)=>({robot_id:`amr_${String(te+1).padStart(2,"0")}`,at_node:"",battery:Math.max(.1,Math.min(1,f/100))})),shelves:M?[{label:"Custom Rack X",x:-10.5,y:0}]:[],obstacles:L&&(le||!e)?[{label:"Builder Hazard",edge_ids:[le??"e_bmid_bme"],node_ids:[]}]:[],tasks:Array.from({length:w},(j,te)=>{const Re=de.length>0?de[te%de.length]:`pick_${te%4+1}`,J=H.length>0?H[(te+1)%H.length]:de.length>0?de[(te+1)%de.length]:`drop_${(te+1)%4+1}`;return{pickup_node:Re,dropoff_node:J,priority:te%3,sku:`SKU-10${te%8+1}`}})}},ae=F=>{const ie=new Blob([JSON.stringify(F,null,2)],{type:"application/json"}),ce=URL.createObjectURL(ie),H=document.createElement("a");H.href=ce,H.download=`${F.name.toLowerCase().replace(/\s+/g,"_")}.json`,H.click(),URL.revokeObjectURL(ce)};return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Custom Scenario Builder"}),h.jsx("input",{value:o,onChange:F=>l(F.target.value),placeholder:"Scenario name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),h.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[h.jsxs("label",{children:[h.jsxs("span",{className:"text-slate-400",children:["Robots (",d,")"]}),h.jsx("input",{type:"range",min:1,max:24,value:d,onChange:F=>u(Number(F.target.value)),className:"w-full accent-cyan-400"})]}),h.jsxs("label",{children:[h.jsxs("span",{className:"text-slate-400",children:["Battery (",f,"%)"]}),h.jsx("input",{type:"range",min:15,max:100,value:f,onChange:F=>g(Number(F.target.value)),className:"w-full accent-emerald-400"})]}),h.jsxs("label",{children:[h.jsx("span",{className:"text-slate-400",children:"Width (m)"}),h.jsx("input",{type:"number",min:16,max:80,value:S,onChange:F=>E(Number(F.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),h.jsxs("label",{children:[h.jsx("span",{className:"text-slate-400",children:"Depth (m)"}),h.jsx("input",{type:"number",min:12,max:60,value:y,onChange:F=>T(Number(F.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[h.jsxs("select",{value:x,onChange:F=>v(F.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"astar",children:"astar"}),h.jsx("option",{value:"dijkstra",children:"dijkstra"}),h.jsx("option",{value:"congestion_astar",children:"congestion_astar"})]}),h.jsx("input",{type:"number",min:0,max:25,value:w,onChange:F=>D(Number(F.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",placeholder:"Tasks"})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[h.jsxs("label",{children:[h.jsx("span",{className:"text-slate-400",children:"Seed"}),h.jsx("input",{type:"number",value:I,onChange:F=>k(Number(F.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),h.jsxs("label",{children:[h.jsx("span",{className:"text-slate-400",children:"Traffic Density"}),h.jsxs("select",{value:U,onChange:F=>R(F.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"low",children:"low"}),h.jsx("option",{value:"medium",children:"medium"}),h.jsx("option",{value:"high",children:"high"})]})]})]}),h.jsxs("div",{className:"flex gap-3 text-[10px] text-slate-300",children:[h.jsxs("label",{className:"flex items-center gap-1",children:[h.jsx("input",{type:"checkbox",checked:M,onChange:F=>m(F.target.checked),className:"accent-cyan-400"})," Custom Shelf"]}),h.jsxs("label",{className:"flex items-center gap-1",children:[h.jsx("input",{type:"checkbox",checked:L,onChange:F=>P(F.target.checked),className:"accent-orange-400"})," Dynamic Obstacle"]})]}),h.jsxs("div",{className:"flex gap-1.5 pt-1",children:[h.jsxs("button",{type:"button",onClick:()=>$e.runCustomScenario($()).then(()=>r(`Running '${o}'`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100",children:[h.jsx(Ec,{className:"h-3.5 w-3.5"})," Run"]}),h.jsxs("button",{type:"button",onClick:()=>$e.saveCustomScenario($()).then(()=>{r("Scenario saved"),Z()}),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-emerald-200",children:[h.jsx(C_,{className:"h-3.5 w-3.5"})," Save"]}),h.jsx("button",{type:"button",onClick:()=>ae($()),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-300 hover:border-cyan-400",title:"Export scenario JSON",children:h.jsx(Wh,{className:"h-3.5 w-3.5"})})]}),h.jsxs("div",{className:"flex gap-1.5 border-t border-slate-800/80 pt-2",children:[h.jsxs("button",{type:"button",onClick:()=>{e&&$e.validatePlatformLayout(e).then(F=>{B(F),r(F.valid?"Layout valid":`Layout invalid (${F.errors.length} errors)`)})},className:"flex flex-1 items-center justify-center gap-1 rounded border border-cyan-500/35 bg-cyan-500/10 py-1 text-[10px] font-semibold text-cyan-200 hover:bg-cyan-500/20",children:[h.jsx(ya,{className:"h-3 w-3"})," Validate Layout"]}),h.jsx("a",{href:$e.platformLayoutExportUrl("json"),download:"warehouse_layout.json",className:"rounded border border-slate-700 px-2 py-1 text-[10px] text-slate-300 hover:border-cyan-400",children:"Layout JSON"})]}),b&&h.jsx("div",{className:`rounded border px-2 py-1 font-mono text-[10px] ${b.valid?"border-emerald-500/35 bg-emerald-500/10 text-emerald-300":"border-rose-500/40 bg-rose-500/10 text-rose-300"}`,children:b.valid?`VALID: ${b.summary.nodes??0} nodes · ${b.summary.edges??0} edges · ${b.summary.zones??0} zones`:`INVALID: ${b.errors.slice(0,2).join("; ")}`})]}),h.jsx("div",{className:"space-y-1.5",children:t.map(F=>h.jsxs("div",{className:"flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d16] p-2",children:[h.jsxs("div",{children:[h.jsx("div",{className:"font-semibold text-slate-100",children:F.name}),h.jsxs("div",{className:"font-mono text-[9px] text-slate-400",children:[F.robots.length," AMRs · ",F.tasks.length," tasks · ",F.width_m,"×",F.depth_m,"m"]})]}),h.jsxs("div",{className:"flex gap-1",children:[h.jsx("button",{type:"button",onClick:()=>$e.runCustomScenario(F).then(()=>r(`Loaded '${F.name}'`)),className:"rounded bg-cyan-500/20 px-2 py-1 text-[10px] text-cyan-200",children:"Load"}),h.jsx("button",{type:"button",onClick:()=>F.id&&$e.deleteCustomScenario(F.id).then(Z),className:"p-1 text-slate-500 hover:text-rose-400",children:h.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]},F.id))})]})}function W_(){const r=Ne(o=>o.state),e=Ne(o=>o.showToast),t=r==null?void 0:r.coordination;if(!t)return h.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading coordination telemetry…"});const s=async()=>{const o=await $e.reassignStalled();e(`Reassigned ${o.count} stalled task(s)`)};return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Shared Map"}),h.jsxs("div",{className:"mt-0.5 font-mono text-base font-bold text-cyan-300",children:["v",t.shared_map_version]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Intersections"}),h.jsx("div",{className:"mt-0.5 font-mono text-base font-bold text-blue-300",children:t.intersection_count})]})]}),h.jsxs("button",{type:"button",onClick:s,className:"flex w-full items-center justify-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/15 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/25",children:[h.jsx($h,{className:"h-3.5 w-3.5"})," Dynamic Task Reassignment"]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:[h.jsx(yg,{className:"h-3.5 w-3.5"})," Predicted Conflicts (3-Step Horizon)"]}),h.jsxs("div",{className:"space-y-1.5",children:[t.predicted_conflicts.slice(0,6).map(o=>h.jsxs("div",{className:"rounded border border-amber-500/30 bg-amber-950/15 px-2 py-1.5 font-mono text-[10px]",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"font-semibold text-amber-200",children:o.node_id}),h.jsx("span",{className:o.risk==="high"?"text-rose-400":"text-amber-300",children:o.risk.toUpperCase()})]}),h.jsxs("div",{className:"text-slate-400",children:["Winner: ",h.jsx("span",{className:"text-emerald-300",children:o.winner})," · ",o.contenders.map(l=>`${l.robot_id}(P${l.priority})`).join(", ")]})]},o.node_id)),t.predicted_conflicts.length===0&&h.jsx("div",{className:"text-[11px] text-emerald-400/80",children:"No near-horizon path conflicts predicted."})]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[h.jsx(mg,{className:"h-3.5 w-3.5 text-cyan-400"})," Active Intersection Priority Tokens"]}),h.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[t.active_intersection_tokens.map(o=>h.jsxs("span",{className:"rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300",children:[o.node_id,": ",h.jsx("strong",{className:"text-cyan-300",children:o.holder})]},o.node_id)),t.active_intersection_tokens.length===0&&h.jsx("span",{className:"text-[11px] text-slate-500",children:"All intersections clear."})]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[h.jsx(A_,{className:"h-3.5 w-3.5 text-emerald-400"})," Robot-to-robot message log (simulated)"]}),h.jsxs("div",{className:"scrollbar-thin max-h-48 space-y-1 overflow-y-auto pr-1 font-mono text-[10px]",children:[t.comms_log.map((o,l)=>h.jsxs("div",{className:"rounded border border-slate-800/80 bg-slate-900/50 px-2 py-1",children:[h.jsxs("div",{className:"flex justify-between text-[9px]",children:[h.jsx("span",{className:"text-cyan-400",children:o.type}),h.jsxs("span",{className:"text-slate-500",children:["t=",o.t,"s"]})]}),h.jsxs("div",{className:"text-slate-300",children:[o.from," → ",o.to,": ",o.summary]})]},l)),t.comms_log.length===0&&h.jsx("div",{className:"text-[11px] text-slate-500",children:"No coordination messages yet."})]})]})]})}const er={IDLE:"#64748b",ASSIGNED:"#38bdf8",NAVIGATING:"#00d8ff",PICKING:"#a855f7",TRANSPORTING:"#3b82f6",DELIVERING:"#10b981",COMPLETED:"#22c55e",CHARGING:"#f59e0b",WAITING:"#eab308",EMERGENCY_STOP:"#ef4444",OBSTACLE_AVOIDANCE:"#f97316",ERROR:"#dc2626"};function X_(){const r=Ne(l=>l.state),e=Ne(l=>l.selectedRobotId),t=Ne(l=>l.selectRobot),s=Ne(l=>l.showToast);if(!r)return null;const o=r.robots.find(l=>l.robot_id===e)??null;return h.jsxs("div",{className:"space-y-3",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("span",{className:"text-xs text-slate-400",children:["Fleet Size: ",h.jsx("strong",{className:"font-mono text-cyan-300",children:r.robots.length})," / 30"]}),h.jsxs("div",{className:"flex gap-1.5",children:[h.jsxs("button",{type:"button",onClick:()=>$e.addRobot().then(l=>s(`Added ${l.robot_id}`)),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/25",children:[h.jsx(wc,{className:"h-3 w-3"})," Add AMR"]}),h.jsxs("button",{type:"button",onClick:()=>$e.removeRobot().then(()=>s("Removed AMR")).catch(l=>s(l.message)),className:"flex items-center gap-1 rounded border border-slate-700 bg-slate-800/60 px-2 py-1 text-[11px] text-slate-300 hover:border-rose-500/40 hover:text-rose-300",children:[h.jsx(Mo,{className:"h-3 w-3"})," Remove"]})]})]}),o&&h.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3 text-xs",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("div",{className:"font-mono text-sm font-bold text-cyan-200",children:o.robot_id}),h.jsx("span",{className:"rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",style:{backgroundColor:`${er[o.status]}22`,color:er[o.status],border:`1px solid ${er[o.status]}66`},children:o.status})]}),h.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[h.jsxs("span",{className:"text-slate-400",children:["Node: ",h.jsx("span",{className:"text-slate-100",children:o.at_node})]}),h.jsxs("span",{className:"text-slate-400",children:["Dest: ",h.jsx("span",{className:"text-slate-100",children:o.destination||"—"})]}),h.jsxs("span",{className:"text-slate-400",children:["Speed: ",h.jsxs("span",{className:"text-cyan-300",children:[o.speed_mps," m/s"]})]}),h.jsxs("span",{className:"text-slate-400",children:["Load: ",h.jsxs("span",{className:"text-slate-100",children:[o.load_kg,"/",o.load_capacity_kg," kg"]})]}),h.jsxs("span",{className:"text-slate-400",children:["Dist: ",h.jsxs("span",{className:"text-slate-100",children:[o.distance_traveled_m," m"]})]}),h.jsxs("span",{className:"text-slate-400",children:["Energy: ",h.jsxs("span",{className:"text-amber-300",children:[o.energy_consumed_wh," Wh"]})]}),h.jsxs("span",{className:"text-slate-400",children:["SKU: ",h.jsx("span",{className:"text-slate-100",children:o.carried_sku||"—"})]}),h.jsxs("span",{className:"text-slate-400",children:["ETA: ",h.jsx("span",{className:"text-emerald-300",children:o.eta_seconds!==null?`${o.eta_seconds}s`:"—"})]})]}),h.jsxs("div",{className:"mt-2.5 flex gap-1.5",children:[h.jsxs("button",{type:"button",onClick:()=>t(o.robot_id,!0),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/20 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/30",children:[h.jsx(v_,{className:"h-3 w-3"})," Follow Cam"]}),h.jsxs("button",{type:"button",onClick:()=>$e.setRobotEstop(o.robot_id,!o.estop).then(()=>s(`${o.robot_id} ${o.estop?"resumed":"e-stopped"}`)),className:`flex flex-1 items-center justify-center gap-1 rounded py-1 text-[11px] ${o.estop?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:[h.jsx(Xh,{className:"h-3 w-3"})," ",o.estop?"Clear E-Stop":"E-Stop"]})]}),o.task_history.length>0&&h.jsxs("div",{className:"mt-2.5 border-t border-slate-800 pt-2",children:[h.jsx("div",{className:"mb-1 text-[10px] uppercase tracking-wider text-slate-400",children:"Task History"}),h.jsx("div",{className:"space-y-1",children:o.task_history.slice(0,4).map(l=>h.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-300",children:[h.jsxs("span",{children:[l.order_id," (",l.pickup_node,"→",l.dropoff_node,")"]}),h.jsxs("span",{className:"text-emerald-400",children:[l.duration_s,"s"]})]},l.order_id))})]})]}),h.jsx("div",{className:"scrollbar-thin max-h-[420px] space-y-1.5 overflow-y-auto pr-1",children:r.robots.map(l=>{const d=e===l.robot_id,u=er[l.status]??"#64748b",f=l.battery_pct<25?"bg-rose-500":l.battery_pct<45?"bg-amber-400":"bg-emerald-400";return h.jsxs("div",{onClick:()=>t(l.robot_id),className:`cursor-pointer rounded-lg border p-2 transition ${d?"border-cyan-400/70 bg-cyan-500/10":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:u,boxShadow:`0 0 6px ${u}`}}),h.jsx("span",{className:"font-mono text-xs font-semibold text-slate-100",children:l.robot_id}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["@",l.at_node]})]}),h.jsx("span",{className:"font-mono text-[9px] uppercase tracking-wider",style:{color:u},children:l.status.replace("_"," ")})]}),h.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[h.jsx(c_,{className:"h-3 w-3 text-slate-500"}),h.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:h.jsx("div",{className:`h-full transition-all ${f}`,style:{width:`${l.battery_pct}%`}})}),h.jsxs("span",{className:"w-10 text-right font-mono text-[10px] text-slate-300",children:[l.battery_pct,"%"]})]}),l.current_order_id&&h.jsxs("div",{className:"mt-1 flex justify-between font-mono text-[10px] text-slate-400",children:[h.jsxs("span",{children:[l.current_order_id," ",l.carried_sku?`· ${l.carried_sku}`:""]}),h.jsxs("span",{className:"text-cyan-300",children:["→ ",l.destination]})]})]},l.robot_id)})})]})}function $_(){const r=Ne(F=>F.state),e=Ne(F=>F.inventoryItems),t=Ne(F=>F.inventoryAlerts),s=Ne(F=>F.inventoryMovements),o=Ne(F=>F.setInventory),l=Ne(F=>F.showToast),[d,u]=Ae.useState(""),[f,g]=Ae.useState(!1),[x,v]=Ae.useState("catalog"),[S,E]=Ae.useState(!1),[y,T]=Ae.useState(""),[M,m]=Ae.useState(""),[L,P]=Ae.useState("pick_1"),[w,D]=Ae.useState(25),[I,k]=Ae.useState({}),[U,R]=Ae.useState(""),b=Ae.useCallback(async()=>{try{const[F,ie]=await Promise.all([$e.getInventory({search:d,low_stock:f}),$e.getFulfillmentReservations("ACTIVE")]);o(F.items,F.alerts,F.movements);const ce={};for(const H of ie.reservations)ce[H.sku]=(ce[H.sku]??0)+Math.max(0,H.quantity-H.committed_qty);k(ce)}catch{}},[d,f,o]),B=async()=>{try{const F=await $e.getInventoryConsistency();R(F.ok?`OK (${F.accuracy_pct}% · ${F.total_reserved} rsv)`:`${F.issues.length} issue(s)`),l(F.ok?"Inventory consistency check passed":`Found ${F.issues.length} consistency issue(s)`)}catch(F){l(`Error: ${F instanceof Error?F.message:String(F)}`)}};Ae.useEffect(()=>{b();const F=window.setInterval(b,3e3);return()=>window.clearInterval(F)},[b]);const Z=async F=>{await $e.replenishItem(F,20),l(`Replenished ${F} (+20 units)`),b()},$=async F=>{if(F.preventDefault(),!(!y.trim()||!M.trim()))try{await $e.addInventoryItem({sku:y.trim(),name:M.trim(),category:"General",location_node:L,shelf_code:`Rack ${L.toUpperCase()}`,quantity:w,min_threshold:8,max_capacity:100,unit_weight_kg:3}),l(`Registered ${y.trim().toUpperCase()}`),T(""),m(""),E(!1),b()}catch(ie){l(`Error: ${ie instanceof Error?ie.message:String(ie)}`)}},ae=(r==null?void 0:r.facility.nodes.map(F=>F.id))??["pick_1"];return h.jsxs("div",{className:"space-y-3",children:[t.length>0&&h.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-200",children:[h.jsx(Sg,{className:"h-4 w-4 shrink-0 text-rose-400"}),h.jsxs("span",{children:[h.jsx("strong",{children:t.length})," low-stock alert(s): ",t.map(F=>F.sku).slice(0,4).join(", ")]})]}),h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsxs("div",{className:"relative flex-1",children:[h.jsx(R_,{className:"absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),h.jsx("input",{value:d,onChange:F=>u(F.target.value),placeholder:"Search SKU, name, barcode, shelf…",className:"w-full rounded border border-slate-700 bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-100 placeholder:text-slate-500"})]}),h.jsx("button",{type:"button",onClick:()=>E(F=>!F),className:"rounded border border-cyan-500/40 bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25",title:"Register new SKU",children:h.jsx(wc,{className:"h-3.5 w-3.5"})}),h.jsx("button",{type:"button",onClick:b,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-500/40",title:"Refresh inventory",children:h.jsx($h,{className:"h-3.5 w-3.5"})}),h.jsx("button",{type:"button",onClick:B,className:"rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/20",title:"Run inventory consistency check",children:"Check"})]}),U&&h.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] px-2 py-1 font-mono text-[10px] text-emerald-300",children:["Consistency: ",U]}),S&&h.jsxs("form",{onSubmit:$,className:"space-y-1.5 rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-2.5 text-[11px]",children:[h.jsx("div",{className:"font-semibold text-cyan-200",children:"Register New SKU"}),h.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[h.jsx("input",{value:y,onChange:F=>T(F.target.value),placeholder:"SKU-113",required:!0,className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"}),h.jsx("input",{value:w,type:"number",min:1,max:100,onChange:F=>D(Number(F.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"})]}),h.jsx("input",{value:M,onChange:F=>m(F.target.value),placeholder:"Item description",required:!0,className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px]"}),h.jsxs("div",{className:"flex gap-1.5",children:[h.jsx("select",{value:L,onChange:F=>P(F.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:ae.map(F=>h.jsx("option",{value:F,children:F},F))}),h.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Save"})]})]}),h.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[h.jsxs("div",{className:"flex gap-1",children:[h.jsxs("button",{type:"button",onClick:()=>v("catalog"),className:`rounded px-2 py-1 ${x==="catalog"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Catalog (",e.length,")"]}),h.jsxs("button",{type:"button",onClick:()=>v("ledger"),className:`rounded px-2 py-1 ${x==="ledger"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Movements (",s.length,")"]})]}),x==="catalog"&&h.jsxs("label",{className:"flex cursor-pointer items-center gap-1.5 text-[10px] text-slate-400",children:[h.jsx("input",{type:"checkbox",checked:f,onChange:F=>g(F.target.checked),className:"accent-rose-500"}),"Low stock only"]})]}),x==="catalog"?h.jsx("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:e.map(F=>h.jsxs("div",{className:`rounded-lg border p-2 text-xs ${F.low_stock?"border-rose-500/45 bg-rose-950/15":"border-slate-800/90 bg-[#080d16]"}`,children:[h.jsxs("div",{className:"flex items-start justify-between gap-2",children:[h.jsxs("div",{children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"font-mono font-semibold text-cyan-300",children:F.sku}),h.jsx("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-slate-400",children:F.shelf_code}),F.low_stock&&h.jsx("span",{className:"rounded bg-rose-500/25 px-1 py-0.5 text-[9px] font-semibold text-rose-300",children:"LOW"})]}),h.jsx("div",{className:"mt-0.5 text-[11px] text-slate-200",children:F.name}),h.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[F.barcode," · ",F.location_node," · ",F.unit_weight_kg,"kg"]})]}),h.jsxs("button",{type:"button",onClick:()=>Z(F.sku),className:"flex shrink-0 items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/15 px-1.5 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",title:"Replenish +20 units",children:[h.jsx(b_,{className:"h-3 w-3"})," +20"]})]}),h.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[h.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:h.jsx("div",{className:`h-full ${F.low_stock?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${F.utilization_pct}%`}})}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-300",children:[F.quantity,"/",F.max_capacity,(I[F.sku]??0)>0&&h.jsxs("span",{className:"ml-1 text-amber-300",children:["(",I[F.sku]," rsv)"]})]})]})]},F.sku))}):h.jsxs("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:[s.map(F=>h.jsxs("div",{className:"rounded border border-slate-800/80 bg-[#080d16] px-2.5 py-1.5 text-[10px]",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono",children:[h.jsxs("span",{className:"font-semibold text-cyan-300",children:[F.movement_type," · ",F.sku]}),h.jsxs("span",{className:F.delta<0?"text-rose-400":F.delta>0?"text-emerald-400":"text-slate-400",children:[F.delta>0?`+${F.delta}`:F.delta," (bal ",F.quantity_after,")"]})]}),h.jsx("div",{className:"mt-0.5 text-slate-400",children:F.note}),h.jsxs("div",{className:"mt-0.5 flex justify-between font-mono text-[9px] text-slate-500",children:[h.jsxs("span",{children:[F.robot_id||"operator"," · ",F.barcode_scanned]}),h.jsxs("span",{children:["t=",F.timestamp.toFixed(1),"s"]})]})]},F.movement_id)),s.length===0&&h.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No stock movements recorded yet. Dispatch tasks to trigger barcode pick/delivery verification."})]})]})}function Y_(){const r=Ne(x=>x.showToast),[e,t]=Ae.useState(null),[s,o]=Ae.useState("motor_overtemp"),l=Ae.useCallback(async()=>{try{t(await $e.getMaintenance())}catch{}},[]);Ae.useEffect(()=>{l();const x=window.setInterval(l,2500);return()=>window.clearInterval(x)},[l]);const d=async x=>{try{await $e.simulateFault(x,s),r(`Injected ${s} on ${x}`),l()}catch(v){r(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},u=async x=>{try{await $e.startMaintenance(x),r(`${x} in maintenance`),l()}catch(v){r(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},f=async x=>{try{await $e.completeMaintenance(x),r(`${x} restored`),l()}catch(v){r(`Error: ${v instanceof Error?v.message:String(v)}`),l()}};if(!e)return h.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading health telemetry…"});const g=x=>x==="HEALTHY"?"bg-emerald-500/20 text-emerald-300":x==="MONITOR"?"bg-amber-500/20 text-amber-300":x==="IN_MAINTENANCE"?"bg-blue-500/20 text-blue-300":"bg-rose-500/20 text-rose-300";return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsx("div",{className:"rounded border border-amber-500/30 bg-amber-500/5 px-2.5 py-1.5 text-[10px] text-amber-200/90",children:e.disclaimer}),h.jsxs("div",{className:"grid grid-cols-3 gap-1.5 font-mono text-center",children:[h.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[h.jsx("div",{className:"text-[9px] text-slate-400",children:"AVG HEALTH"}),h.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[e.summary.avg_health_score,"%"]})]}),h.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[h.jsx("div",{className:"text-[9px] text-slate-400",children:"SERVICE DUE"}),h.jsx("div",{className:"text-sm font-bold text-rose-300",children:e.summary.service_due_count})]}),h.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[h.jsx("div",{className:"text-[9px] text-slate-400",children:"DOWNTIME"}),h.jsxs("div",{className:"text-sm font-bold text-amber-300",children:[e.summary.total_downtime_s,"s"]})]})]}),h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"Simulate Fault:"}),h.jsxs("select",{value:s,onChange:x=>o(x.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"motor_overtemp",children:"motor_overtemp"}),h.jsx("option",{value:"battery_cell_drift",children:"battery_cell_drift"}),h.jsx("option",{value:"lidar_degradation",children:"lidar_degradation"}),h.jsx("option",{value:"wheel_slip",children:"wheel_slip"})]})]}),h.jsx("div",{className:"scrollbar-thin max-h-[300px] space-y-1.5 overflow-y-auto pr-1",children:e.profiles.map(x=>h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("span",{className:"font-mono font-bold text-slate-100",children:x.robot_id}),h.jsx("span",{className:`rounded px-1.5 py-0.5 font-mono text-[9px] ${g(x.maintenance_status)}`,children:x.maintenance_status})]}),h.jsxs("div",{className:"mt-1.5 grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-400",children:[h.jsxs("span",{children:["Health: ",h.jsxs("strong",{className:"text-cyan-300",children:[x.health_score,"%"]})]}),h.jsxs("span",{children:["SoH: ",h.jsxs("strong",{className:"text-emerald-300",children:[x.battery_soh.toFixed(1),"%"]})]}),h.jsxs("span",{children:["Motor: ",h.jsxs("strong",{className:"text-slate-200",children:[x.motor_health.toFixed(1),"%"]})]}),h.jsxs("span",{children:["Temp: ",h.jsxs("strong",{className:x.motor_temp_c>55?"text-rose-400":"text-amber-300",children:[x.motor_temp_c.toFixed(1),"°C"]})]}),h.jsxs("span",{children:["Wear: ",h.jsxs("strong",{className:"text-slate-200",children:[x.wheel_wear_pct.toFixed(1),"%"]})]}),h.jsxs("span",{children:["RUL (est): ",h.jsxs("strong",{className:"text-blue-300",children:[x.predicted_rul_hours,"h"]})]})]}),x.active_faults.length>0&&h.jsxs("div",{className:"mt-1 flex items-center gap-1 text-[10px] text-rose-300",children:[h.jsx(Sg,{className:"h-3 w-3"})," ",x.active_faults.join(", ")]}),h.jsxs("div",{className:"mt-2 flex gap-1.5",children:[h.jsx("button",{type:"button",onClick:()=>d(x.robot_id),className:"flex-1 rounded border border-rose-500/35 bg-rose-500/15 py-1 text-[10px] text-rose-200 hover:bg-rose-500/25",children:"Fault"}),x.in_maintenance?h.jsxs("button",{type:"button",onClick:()=>f(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-emerald-500/25 py-1 text-[10px] text-emerald-200",children:[h.jsx(ya,{className:"h-3 w-3"})," Complete"]}):h.jsxs("button",{type:"button",onClick:()=>u(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-blue-500/20 py-1 text-[10px] text-blue-200",children:[h.jsx(Mg,{className:"h-3 w-3"})," Service"]})]})]},x.robot_id))}),e.history.length>0&&h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[h.jsx("div",{className:"mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Maintenance History"}),h.jsx("div",{className:"scrollbar-thin max-h-28 space-y-1 overflow-y-auto text-[10px]",children:e.history.slice(0,8).map(x=>h.jsxs("div",{className:"font-mono text-slate-300",children:[h.jsx("span",{className:"text-cyan-400",children:x.robot_id})," · ",x.detail]},x.event_id))})]})]})}function q_(){const r=Ne(l=>l.showToast),[e,t]=Ae.useState(null),s=Ae.useCallback(async()=>{try{t(await $e.getOptimization())}catch{}},[]);if(Ae.useEffect(()=>{s()},[s]),!e)return h.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Calculating warehouse optimization…"});const o=async()=>{const l=await $e.applyPriorityOpt();r(`Optimized ${l.optimized_pending} pending task(s) with ${l.algorithm}`),s()};return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsx("div",{className:"text-[10px] uppercase tracking-wider text-cyan-300",children:"Warehouse Efficiency Score"}),h.jsx("div",{className:"font-mono text-2xl font-bold text-cyan-100",children:Ur(e.efficiency_score)})]}),h.jsx("button",{type:"button",onClick:s,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400",title:"Recalculate",children:h.jsx($h,{className:"h-3.5 w-3.5"})})]}),h.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[h.jsxs("span",{children:["Route Eff: ",Ur(e.breakdown.route_efficiency_pct)]}),h.jsxs("span",{children:["Traffic Flow: ",e.breakdown.traffic_flow_score,"%"]}),h.jsxs("span",{children:["Fleet Health: ",e.breakdown.fleet_health_score,"%"]}),h.jsxs("span",{children:["Fulfillment: ",Ur(e.breakdown.fulfillment_rate_pct)]})]})]}),h.jsxs("button",{type:"button",onClick:o,className:"flex w-full items-center justify-center gap-1.5 rounded bg-cyan-500/25 py-2 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:[h.jsx(qh,{className:"h-3.5 w-3.5"})," Apply Priority & Congestion Optimization"]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300",children:[h.jsx(U_,{className:"h-3.5 w-3.5"})," Optimal Shelf Placement"]}),h.jsxs("div",{className:"space-y-1.5",children:[e.shelf_placement_recommendations.map(l=>h.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/50 p-2 text-[10px]",children:[h.jsxs("div",{className:"flex justify-between font-mono font-semibold text-cyan-300",children:[h.jsx("span",{children:l.sku}),h.jsxs("span",{className:"text-emerald-300",children:["Save ",l.distance_saving_per_trip_m,"m/trip"]})]}),h.jsxs("div",{className:"mt-0.5 text-slate-300",children:["Move ",h.jsx("strong",{children:l.current_node})," → ",h.jsx("strong",{children:l.recommended_node})," (",l.demand_score," picks)"]})]},l.sku)),e.shelf_placement_recommendations.length===0&&h.jsx("div",{className:"text-[11px] text-slate-500",children:"Current SKU placement is already near-optimal for observed demand."})]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-300",children:[h.jsx("span",{children:"Order Batching Candidates"}),h.jsxs("span",{className:"font-mono text-[10px] text-emerald-300",children:["~",e.estimated_batch_distance_saving_m,"m saved"]})]}),h.jsxs("div",{className:"space-y-1.5",children:[e.order_batches.map(l=>h.jsxs("div",{className:"rounded border border-blue-500/30 bg-blue-950/15 p-2 font-mono text-[10px]",children:[h.jsxs("div",{className:"flex justify-between text-blue-200",children:[h.jsxs("span",{children:[l.batch_id," (",l.size," orders)"]}),h.jsxs("span",{children:["-",l.estimated_saving_m,"m"]})]}),h.jsx("div",{className:"text-slate-400",children:l.order_ids.join(", ")})]},l.batch_id)),e.order_batches.length===0&&h.jsx("div",{className:"text-[11px] text-slate-500",children:"No pending orders share pickup nodes right now."})]})]}),h.jsx("div",{className:"text-[9px] text-slate-500",children:e.data_source})]})}function K_(){const r=Ne(D=>D.state),e=Ne(D=>D.showToast),[t,s]=Ae.useState([]),[o,l]=Ae.useState("Acme Robotics"),[d,u]=Ae.useState("HIGH"),[f,g]=Ae.useState("drop_1"),[x,v]=Ae.useState(""),[S,E]=Ae.useState(""),[y,T]=Ae.useState(""),[M,m]=Ae.useState([{sku:"SKU-102",quantity:2},{sku:"SKU-104",quantity:1}]),L=Ae.useCallback(async()=>{try{const D=await $e.getFulfillmentOrders({status:x||void 0,priority:S||void 0,sku:y.trim()||void 0});s(D.orders)}catch{}},[x,S,y]);Ae.useEffect(()=>{L();const D=window.setInterval(L,2e3);return()=>window.clearInterval(D)},[L]);const P=async D=>{D.preventDefault();try{await $e.createFulfillmentOrder({customer_name:o,priority:d,dropoff_node:f,items:M.filter(I=>I.sku.trim()),use_optimizer:!0}),e(`Created & reserved order for ${o}`),L()}catch(I){e(`Error: ${I instanceof Error?I.message:String(I)}`)}},w=(r==null?void 0:r.facility.nodes.map(D=>D.id).filter(D=>D.startsWith("drop")))??["drop_1","drop_2"];return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("form",{onSubmit:P,className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[h.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"New Customer Order (Multi-Item)"}),h.jsx("input",{value:o,onChange:D=>l(D.target.value),placeholder:"Customer name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),h.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[h.jsxs("select",{value:d,onChange:D=>u(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[h.jsx("option",{value:"LOW",children:"LOW"}),h.jsx("option",{value:"NORMAL",children:"NORMAL"}),h.jsx("option",{value:"HIGH",children:"HIGH"}),h.jsx("option",{value:"URGENT",children:"URGENT"})]}),h.jsx("select",{value:f,onChange:D=>g(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:w.map(D=>h.jsx("option",{value:D,children:D},D))})]}),h.jsxs("div",{className:"space-y-1",children:[M.map((D,I)=>h.jsxs("div",{className:"flex gap-1",children:[h.jsx("input",{value:D.sku,onChange:k=>m(U=>U.map((R,b)=>b===I?{...R,sku:k.target.value}:R)),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]"}),h.jsx("input",{type:"number",min:1,max:20,value:D.quantity,onChange:k=>m(U=>U.map((R,b)=>b===I?{...R,quantity:Number(k.target.value)}:R)),className:"w-14 rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]},I)),h.jsxs("button",{type:"button",onClick:()=>m(D=>[...D,{sku:"SKU-101",quantity:1}]),className:"flex items-center gap-1 text-[10px] text-cyan-300 hover:underline",children:[h.jsx(wc,{className:"h-3 w-3"})," Add line item"]})]}),h.jsx("button",{type:"submit",className:"w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Create & Dispatch Order"})]}),h.jsxs("div",{className:"grid grid-cols-3 gap-1",children:[h.jsxs("select",{value:x,onChange:D=>v(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"",children:"All Status"}),h.jsx("option",{value:"QUEUED",children:"QUEUED"}),h.jsx("option",{value:"PICKING",children:"PICKING"}),h.jsx("option",{value:"PACKING",children:"PACKING"}),h.jsx("option",{value:"FULFILLED",children:"FULFILLED"}),h.jsx("option",{value:"FAILED",children:"FAILED"}),h.jsx("option",{value:"CANCELLED",children:"CANCELLED"})]}),h.jsxs("select",{value:S,onChange:D=>E(D.target.value),className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]",children:[h.jsx("option",{value:"",children:"All Prio"}),h.jsx("option",{value:"LOW",children:"LOW"}),h.jsx("option",{value:"NORMAL",children:"NORMAL"}),h.jsx("option",{value:"HIGH",children:"HIGH"}),h.jsx("option",{value:"URGENT",children:"URGENT"})]}),h.jsx("input",{value:y,onChange:D=>T(D.target.value),placeholder:"SKU filter",className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]}),h.jsxs("div",{className:"scrollbar-thin max-h-[310px] space-y-2 overflow-y-auto pr-1",children:[t.map(D=>h.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsxs("div",{children:[h.jsx("span",{className:"font-mono font-bold text-cyan-200",children:D.customer_order_id}),h.jsx("span",{className:"ml-1.5 text-slate-300",children:D.customer_name})]}),h.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300",children:D.status})]}),(D.packing_station||D.zone)&&h.jsxs("div",{className:"mt-1 font-mono text-[9px] text-slate-500",children:[D.zone?`${D.zone}`:"",D.packing_station?` · pack: ${D.packing_station}`:"",D.fulfillment_time_s!=null?` · ${D.fulfillment_time_s}s`:""]}),D.failure_reason&&h.jsx("div",{className:"mt-1 rounded bg-rose-950/40 px-1.5 py-0.5 text-[9px] text-rose-300",children:D.failure_reason}),h.jsx("div",{className:"mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:h.jsx("div",{className:"h-full bg-cyan-400 transition-all",style:{width:`${D.progress_pct}%`}})}),h.jsx("div",{className:"mt-1.5 space-y-0.5 font-mono text-[10px] text-slate-400",children:D.items.map((I,k)=>h.jsxs("div",{className:"flex justify-between",children:[h.jsxs("span",{children:[I.quantity,"× ",I.sku," (",I.pickup_node,"→",I.dropoff_node,")"]}),h.jsx("span",{className:I.status==="COMPLETED"?"text-emerald-400":"text-amber-300",children:I.status})]},k))}),h.jsxs("div",{className:"mt-2 flex gap-1.5",children:[D.status!=="FULFILLED"&&D.status!=="CANCELLED"&&h.jsxs("button",{type:"button",onClick:()=>$e.cancelFulfillmentOrder(D.customer_order_id).then(L),className:"flex flex-1 items-center justify-center gap-1 rounded bg-rose-500/15 py-1 text-[10px] text-rose-300",children:[h.jsx(g_,{className:"h-3 w-3"})," Cancel"]}),(D.status==="FAILED"||D.status==="PARTIAL"||D.status==="CANCELLED")&&h.jsxs("button",{type:"button",onClick:()=>$e.retryFulfillmentOrder(D.customer_order_id).then(()=>{e(`Retried ${D.customer_order_id}`),L()}).catch(I=>e(`Error: ${I instanceof Error?I.message:String(I)}`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-amber-500/20 py-1 text-[10px] text-amber-200",children:[h.jsx(Yh,{className:"h-3 w-3"})," Recover"]}),D.status==="FULFILLED"&&h.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-emerald-300",children:[h.jsx(xg,{className:"h-3 w-3"})," Fulfilled (",D.completed_items,"/",D.item_count,")"]})]})]},D.customer_order_id)),t.length===0&&h.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No customer orders yet. Create a multi-item order above."})]})]})}function Z_(){const r=Ne(u=>u.state),e=Ne(u=>u.showToast),[t,s]=Ae.useState(null);if(Ae.useEffect(()=>{let u=!0;const f=async()=>{try{const x=await $e.comparePlatformWarehouses();u&&s(x)}catch{}};f();const g=window.setInterval(f,5e3);return()=>{u=!1,window.clearInterval(g)}},[]),!r)return h.jsx("div",{className:"p-4 text-xs text-slate-400",children:"Loading simulation telemetry…"});const o=r.overview,l=r.analytics,d=[{label:"Total Robots",value:o.total_robots,icon:Gh,color:"text-cyan-300"},{label:"Active",value:o.active_robots,icon:Kd,color:"text-blue-300"},{label:"Idle",value:o.idle_robots,icon:Gm,color:"text-slate-300"},{label:"Charging",value:o.charging_robots,icon:l_,color:"text-amber-300"},{label:"Pending Tasks",value:o.pending_tasks,icon:Gm,color:"text-yellow-300"},{label:"Completed",value:o.completed_tasks,icon:ya,color:"text-emerald-300"},{label:"Packages Moved",value:o.total_packages_transported,icon:xg,color:"text-cyan-200"},{label:"Efficiency",value:Ur(o.warehouse_efficiency_pct),icon:Kd,color:"text-emerald-300"}];return h.jsxs("div",{className:"space-y-4",children:[h.jsx("div",{className:"grid grid-cols-2 gap-2",children:d.map(u=>{const f=u.icon;return h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[h.jsxs("div",{className:"flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400",children:[h.jsx("span",{children:u.label}),h.jsx(f,{className:`h-3.5 w-3.5 ${u.color}`})]}),h.jsx("div",{className:`mt-1 font-mono text-lg font-bold ${u.color}`,children:u.value})]},u.label)})}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[h.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Auto-Dispatch & Planner"}),h.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300",children:r.algorithm})]}),h.jsxs("div",{className:"flex items-center justify-between gap-2 text-xs",children:[h.jsxs("label",{className:"flex cursor-pointer items-center gap-2 text-slate-300",children:[h.jsx("input",{type:"checkbox",checked:r.auto_assign,onChange:u=>{$e.setAutoAssign(u.target.checked).then(()=>e(`Auto-assign ${u.target.checked?"enabled":"disabled"}`))},className:"accent-cyan-400"}),h.jsx("span",{children:"Automatic task assignment"})]}),h.jsx("button",{type:"button",onClick:()=>$e.generateTasks(6).then(()=>e("Generated 6 SKU delivery tasks")),className:"rounded border border-cyan-500/35 bg-cyan-500/15 px-2 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-500/25",children:"+ Generate Tasks"})]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[h.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Energy & Safety Snapshot"}),h.jsxs("div",{className:"space-y-1.5 font-mono text-[11px]",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Traction Energy"}),h.jsxs("span",{className:"text-amber-300",children:[l.traction_energy_wh.toFixed(1)," Wh"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Standby Energy"}),h.jsxs("span",{className:"text-amber-200",children:[l.idle_energy_wh.toFixed(1)," Wh"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Total Distance"}),h.jsxs("span",{className:"text-cyan-300",children:[l.total_distance_m.toFixed(1)," m"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Near-Miss / Collision Alerts"}),h.jsx("span",{className:l.collision_events_count>0?"text-rose-400":"text-emerald-400",children:l.collision_events_count})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Deadlocks Detected"}),h.jsx("span",{className:l.deadlock_events_count>0?"text-amber-300":"text-emerald-400",children:l.deadlock_events_count})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Charging Queue"}),h.jsx("span",{className:"text-slate-200",children:l.charging_queue_size})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Low-Stock SKUs"}),h.jsx("span",{className:r.inventory_summary.low_stock_count>0?"text-rose-400":"text-emerald-400",children:r.inventory_summary.low_stock_count})]})]})]}),t&&h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[h.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[h.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[h.jsx(u_,{className:"h-3.5 w-3.5"})," Multi-Warehouse (",t.warehouse_count,")"]}),h.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] uppercase text-slate-300",children:t.evidence})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Total Robots"}),h.jsx("span",{className:"text-cyan-200",children:t.totals.total_robots})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Tasks Done"}),h.jsx("span",{className:"text-emerald-300",children:t.totals.total_tasks_completed})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Avg Util"}),h.jsxs("span",{className:"text-blue-200",children:[t.totals.avg_fleet_utilization_pct.toFixed(1),"%"]})]}),h.jsxs("div",{className:"flex justify-between",children:[h.jsx("span",{className:"text-slate-400",children:"Energy"}),h.jsxs("span",{className:"text-amber-300",children:[t.totals.total_energy_wh.toFixed(1)," Wh"]})]})]}),t.recommendations.length>0&&h.jsx("div",{className:"mt-2 border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-400",children:t.recommendations[0]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Event Log"}),h.jsx("div",{className:"scrollbar-thin max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px]",children:r.events.activity.map((u,f)=>h.jsxs("div",{className:"rounded border border-slate-800/70 bg-slate-900/50 px-2 py-1",children:[h.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px] text-slate-500",children:[h.jsx("span",{className:"uppercase text-cyan-400/90",children:u.kind}),h.jsxs("span",{children:["t=",u.t.toFixed(1),"s"]})]}),h.jsx("div",{className:"mt-0.5 text-slate-300",children:u.message})]},f))})]}),h.jsx("div",{className:"rounded border border-amber-500/25 bg-amber-500/5 px-2.5 py-2 text-[10px] leading-relaxed text-amber-200/80",children:r.disclaimer})]})}const J_=[{id:"astar",label:"A* Search",desc:"Euclidean/max-speed heuristic shortest-time route."},{id:"dijkstra",label:"Dijkstra",desc:"Exhaustive minimum-time baseline graph search."},{id:"congestion_astar",label:"Congestion-Aware A*",desc:"Penalizes busy lanes, reservations & bottlenecks."}];function Q_(){const r=Ne(y=>y.state),e=Ne(y=>y.compareResult),t=Ne(y=>y.setCompareResult),s=Ne(y=>y.showToast),o=(r==null?void 0:r.facility.nodes.map(y=>y.id))??[],l=(r==null?void 0:r.facility.edges.map(y=>y.id))??[],[d,u]=Ae.useState(o.includes("pick_1")?"pick_1":o[0]??"pick_1"),[f,g]=Ae.useState(o.includes("drop_4")?"drop_4":o[o.length-1]??"drop_1"),[x,v]=Ae.useState("");if(!r)return null;const S=async()=>{try{const y=await $e.compareRoutes(d,f);t(y),s("Algorithm comparison completed")}catch(y){s(`Error: ${y instanceof Error?y.message:String(y)}`)}},E=async()=>{try{await $e.addObstacle({label:x?`Blocked Lane ${x}`:"Dynamic Pallet Spill",edge_ids:x?[x]:void 0}),s("Dynamic obstacle injected")}catch(y){s(`Error: ${y instanceof Error?y.message:String(y)}`)}};return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Active Planner"}),h.jsx("div",{className:"space-y-1.5",children:J_.map(y=>h.jsxs("button",{type:"button",onClick:()=>$e.setAlgorithm(y.id).then(()=>s(`Planner set to ${y.label}`)),className:`w-full rounded-md border p-2 text-left transition ${r.algorithm===y.id?"border-cyan-400/70 bg-cyan-500/15 text-cyan-100":"border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"}`,children:[h.jsx("div",{className:"font-semibold",children:y.label}),h.jsx("div",{className:"text-[10px] text-slate-400",children:y.desc})]},y.id))}),h.jsx("div",{className:"mt-2 text-[9px] text-amber-300/80",children:"Deterministic graph-search algorithms — not ML/AI-trained models."})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[h.jsx(M_,{className:"h-3.5 w-3.5 text-cyan-400"})," Compare Algorithms"]}),h.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[h.jsx("select",{value:d,onChange:y=>u(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(y=>h.jsx("option",{value:y,children:y},y))}),h.jsx("select",{value:f,onChange:y=>g(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(y=>h.jsx("option",{value:y,children:y},y))})]}),h.jsx("button",{type:"button",onClick:S,className:"mt-2 w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Run Benchmark"}),e&&h.jsxs("div",{className:"mt-2.5 space-y-1.5",children:[["dijkstra","astar","congestion_astar"].map(y=>{const T=e.results[y];return h.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/60 p-2 font-mono text-[10px]",children:[h.jsxs("div",{className:"flex justify-between font-semibold text-cyan-200",children:[h.jsx("span",{children:y}),h.jsx("span",{children:T.found?`${T.distance_m}m · ${T.estimated_time_s}s`:"BLOCKED"})]}),h.jsxs("div",{className:"mt-0.5 flex justify-between text-slate-400",children:[h.jsxs("span",{children:["Expanded: ",T.nodes_expanded]}),h.jsxs("span",{children:["Eff: ",T.efficiency_pct,"%"]}),h.jsxs("span",{children:[T.compute_time_ms,"ms"]})]})]},y)}),h.jsxs("div",{className:"text-[10px] text-emerald-300",children:["A* node reduction: ",e.summary.astar_node_reduction_pct,"% · Rerouted:"," ",e.summary.congestion_rerouted?"Yes":"No"]})]})]}),h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300",children:[h.jsx(Xh,{className:"h-3.5 w-3.5"})," Dynamic Obstacles"]}),h.jsxs("div",{className:"flex gap-1.5",children:[h.jsxs("select",{value:x,onChange:y=>v(y.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[h.jsx("option",{value:"",children:"Default central lane"}),l.map(y=>h.jsx("option",{value:y,children:y},y))]}),h.jsx("button",{type:"button",onClick:E,className:"rounded border border-orange-500/40 bg-orange-500/20 px-2.5 py-1 font-semibold text-orange-200 hover:bg-orange-500/30",children:"Inject"})]}),h.jsxs("div",{className:"mt-2 space-y-1",children:[r.obstacles.map(y=>h.jsxs("div",{className:"flex items-center justify-between rounded border border-orange-500/30 bg-orange-950/20 px-2 py-1 text-[10px]",children:[h.jsxs("div",{children:[h.jsx("div",{className:"font-semibold text-orange-200",children:y.label}),h.jsx("div",{className:"font-mono text-[9px] text-slate-400",children:y.edge_ids.join(", ")})]}),h.jsx("button",{type:"button",onClick:()=>$e.deleteObstacle(y.obstacle_id).then(()=>s("Obstacle removed")),className:"text-slate-400 hover:text-rose-400",children:h.jsx(Mo,{className:"h-3.5 w-3.5"})})]},y.obstacle_id)),r.obstacles.length===0&&h.jsx("div",{className:"text-[10px] text-slate-500",children:"No active runtime obstacles."})]})]}),r.events.deadlocks.length>0&&h.jsxs("div",{className:"rounded-lg border border-amber-500/30 bg-amber-950/15 p-2.5 text-[10px]",children:[h.jsx("div",{className:"mb-1 font-semibold uppercase tracking-wider text-amber-300",children:"Recent Deadlock Recoveries"}),r.events.deadlocks.slice(0,4).map((y,T)=>h.jsxs("div",{className:"font-mono text-slate-300",children:["t=",y.t,"s · ",y.cycle.join(" → ")," (",y.action,")"]},T))]})]})}function ey(){const r=Ne(s=>s.state),e=Ne(s=>s.showToast);if(!r)return null;const t=async(s,o)=>{try{await $e.runScenario(s),e(`Scenario launched: ${o}`)}catch(l){e(`Error: ${l instanceof Error?l.message:String(l)}`)}};return h.jsxs("div",{className:"space-y-2.5 text-xs",children:[h.jsx("p",{className:"text-[11px] text-slate-400",children:"Select a predefined scenario to reconfigure the fleet, tasks, routing algorithm, battery levels, and obstacles."}),h.jsx("div",{className:"scrollbar-thin max-h-[500px] space-y-2 overflow-y-auto pr-1",children:r.scenarios.map(s=>{const o=r.active_scenario===s.id;return h.jsxs("div",{className:`rounded-lg border p-3 transition ${o?"border-cyan-400/70 bg-cyan-950/25":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[h.jsxs("div",{className:"flex items-start justify-between gap-2",children:[h.jsxs("div",{children:[h.jsx("div",{className:"font-semibold text-slate-100",children:s.name}),h.jsx("div",{className:"mt-0.5 text-[10px] leading-relaxed text-slate-400",children:s.description})]}),h.jsxs("button",{type:"button",onClick:()=>t(s.id,s.name),className:"flex shrink-0 items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30",children:[h.jsx(m_,{className:"h-3.5 w-3.5"})," Run"]})]}),h.jsxs("div",{className:"mt-2 flex flex-wrap gap-1.5 font-mono text-[9px]",children:[h.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300",children:[s.robot_count," AMRs"]}),h.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-blue-300",children:[s.task_count," tasks"]}),h.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300",children:s.algorithm}),h.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-amber-300",children:[s.sim_speed,"x"]})]})]},s.id)})})]})}const ty=[.5,1,2,4];function ny(){const r=Ne(b=>b.replayMode),e=Ne(b=>{var B,Z;return(Z=(B=b.state)==null?void 0:B.sim)==null?void 0:Z.enabled}),t=Ne(b=>b.setReplay),s=Ne(b=>b.showToast),[o,l]=Ae.useState(""),[d,u]=Ae.useState([]),[f,g]=Ae.useState([]),[x,v]=Ae.useState([]),[S,E]=Ae.useState(null),[y,T]=Ae.useState(1),[M,m]=Ae.useState(0),[L,P]=Ae.useState(!1),w=Ae.useCallback(async()=>{try{const[b,B,Z,$]=await Promise.all([$e.getSnapshots(),$e.getReplayFrames(180),$e.getPlatformSessions(),$e.getPlatformSync()]);u(b.snapshots),g(B.frames),v(Z.sessions),E($.active_session_id),!r&&B.frames.length>0&&m(B.frames.length-1)}catch{}},[r]);Ae.useEffect(()=>{w();const b=window.setInterval(w,2500);return()=>window.clearInterval(b)},[w]),Ae.useEffect(()=>{if(!L||!r||f.length===0)return;const b=Math.max(60,Math.round(300/y)),B=window.setInterval(()=>{m(Z=>{const $=Z+1;return $>=f.length?(P(!1),f.length-1):(t(!0,f[$]),$)})},b);return()=>window.clearInterval(B)},[L,r,f,y,t]);const D=async()=>{try{if(S)await $e.stopPlatformSession(S),s("Stopped replay session recording");else{const b=await $e.startPlatformSession({name:o.trim()||void 0});s(`Recording session ${b.session.session_id}`)}w()}catch(b){s(`Error: ${b instanceof Error?b.message:String(b)}`)}},I=async b=>{try{const B=await $e.getPlatformSessionExport(b),Z=new Blob([JSON.stringify(B,null,2)],{type:"application/json"}),$=URL.createObjectURL(Z),ae=document.createElement("a");ae.href=$,ae.download=`${b}.json`,ae.click(),URL.revokeObjectURL($)}catch(B){s(`Export error: ${B instanceof Error?B.message:String(B)}`)}},k=async b=>{b.preventDefault();const B=await $e.saveSnapshot(o);l(""),s(`Saved snapshot '${B.snapshot.name}'`),w()},U=async b=>{P(!1),t(!1,null),await $e.restoreSnapshot(b),s("Restored warehouse snapshot"),w()},R=b=>{m(b),f[b]&&t(!0,f[b])};return h.jsxs("div",{className:"space-y-3 text-xs",children:[h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[h.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[h.jsx(gg,{className:"h-3.5 w-3.5"})," Historical Replay"]}),h.jsx("button",{type:"button",onClick:()=>{P(!1),t(!1,null)},className:`rounded px-2 py-0.5 font-mono text-[10px] ${r?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:r?`REPLAY → ${$m(e)}`:$m(e)})]}),r&&h.jsx("div",{className:"mb-2 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 font-mono text-[10px] font-semibold text-amber-300",children:"REPLAY MODE — NOT LIVE TELEMETRY"}),f.length>0?h.jsxs(h.Fragment,{children:[h.jsx("input",{type:"range",min:0,max:Math.max(0,f.length-1),value:Math.min(M,Math.max(0,f.length-1)),onChange:b=>R(Number(b.target.value)),className:"w-full accent-cyan-400"}),h.jsxs("div",{className:"mt-1.5 flex items-center justify-between gap-1 font-mono text-[10px] text-slate-400",children:[h.jsx("span",{children:f[M]?`t=${f[M].sim_time}s`:"—"}),h.jsxs("div",{className:"flex items-center gap-1",children:[h.jsxs("button",{type:"button",onClick:()=>{!r&&f.length>0&&t(!0,f[0]),r||m(0),P(b=>!b)},className:"flex items-center gap-1 rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-200",children:[L?h.jsx(vg,{className:"h-3 w-3"}):h.jsx(Ec,{className:"h-3 w-3"}),L?"Pause":"Play"]}),ty.map(b=>h.jsxs("button",{type:"button",onClick:()=>T(b),className:`rounded px-1 py-0.5 text-[9px] ${y===b?"bg-amber-500/25 text-amber-200":"text-slate-500 hover:text-slate-200"}`,children:[b,"x"]},b))]}),h.jsxs("span",{children:[f.length,"f"]})]})]}):h.jsx("div",{className:"text-[11px] text-slate-500",children:"Recording frames as simulation runs…"}),h.jsxs("div",{className:"mt-2.5 flex items-center justify-between border-t border-slate-800/80 pt-2",children:[h.jsxs("button",{type:"button",onClick:D,className:`flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-semibold ${S?"border-rose-500/40 bg-rose-500/15 text-rose-300":"border-cyan-500/35 bg-cyan-500/15 text-cyan-200"}`,children:[S?h.jsx(D_,{className:"h-3 w-3"}):h.jsx(p_,{className:"h-3 w-3"}),S?"Stop Recording":"Record Session"]}),h.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:[x.length," saved"]})]}),x.length>0&&h.jsx("div",{className:"mt-2 max-h-28 space-y-1 overflow-y-auto pr-1",children:x.slice(0,6).map(b=>h.jsxs("div",{className:"flex items-center justify-between rounded border border-slate-800/70 bg-slate-900/40 px-2 py-1 text-[10px]",children:[h.jsxs("div",{className:"truncate pr-2",children:[h.jsx("div",{className:"truncate text-slate-200",children:b.name}),h.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[b.status," · ",b.frame_count,"f · ",b.recorded_origin]})]}),h.jsx("button",{type:"button",onClick:()=>I(b.session_id),className:"rounded p-1 text-slate-400 hover:text-cyan-300",title:"Export session JSON",children:h.jsx(Wh,{className:"h-3 w-3"})})]},b.session_id))})]}),h.jsxs("form",{onSubmit:k,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[h.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[h.jsx(pg,{className:"h-3.5 w-3.5 text-cyan-400"})," Save Simulation Snapshot"]}),h.jsxs("div",{className:"flex gap-1.5",children:[h.jsx("input",{value:o,onChange:b=>l(b.target.value),placeholder:"Peak Shift Checkpoint",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),h.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Save"})]})]}),h.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-1.5 overflow-y-auto pr-1",children:[d.map(b=>h.jsx("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:h.jsxs("div",{className:"flex items-center justify-between gap-2",children:[h.jsxs("div",{children:[h.jsx("div",{className:"font-semibold text-slate-100",children:b.name}),h.jsxs("div",{className:"font-mono text-[10px] text-slate-400",children:["t=",b.sim_time,"s · ",b.robot_count," AMRs · ",b.order_count," orders · ",b.algorithm]})]}),h.jsxs("div",{className:"flex gap-1",children:[h.jsxs("button",{type:"button",onClick:()=>U(b.snapshot_id),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",children:[h.jsx(Yh,{className:"h-3 w-3"})," Restore"]}),h.jsx("button",{type:"button",onClick:()=>$e.deleteSnapshot(b.snapshot_id).then(w),className:"rounded p-1 text-slate-500 hover:text-rose-400",children:h.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]})},b.snapshot_id)),d.length===0&&h.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No snapshots saved yet. Capture a checkpoint to test restoration."})]})]})}function iy(){const r=Ne(m=>m.state),e=Ne(m=>m.showToast),t=(r==null?void 0:r.facility.nodes.map(m=>m.id))??[],s=t.includes("pick_1")?"pick_1":t[0]??"",o=t.includes("drop_1")?"drop_1":t[t.length-1]??"",[l,d]=Ae.useState(s),[u,f]=Ae.useState(o),[g,x]=Ae.useState(1),[v,S]=Ae.useState(""),[E,y]=Ae.useState("");if(!r)return null;const T=async m=>{m.preventDefault();try{await $e.createTask({pickup_node:l||s,dropoff_node:u||o,priority:g,robot_id:v||void 0,sku:E||void 0}),e("Task created and queued"),y("")}catch(L){e(`Error: ${L instanceof Error?L.message:String(L)}`)}},M=m=>m==="COMPLETED"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":m==="IN_PROGRESS"?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":m==="PENDING"?"bg-amber-500/20 text-amber-300 border-amber-500/40":"bg-slate-700/40 text-slate-300 border-slate-600/40";return h.jsxs("div",{className:"space-y-3",children:[h.jsxs("form",{onSubmit:T,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[h.jsxs("div",{className:"flex items-center justify-between",children:[h.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Create Task"}),h.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-400",children:[h.jsx("input",{type:"checkbox",checked:r.auto_assign,onChange:m=>$e.setAutoAssign(m.target.checked),className:"accent-cyan-400"}),"Auto-assign"]})]}),h.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[h.jsxs("label",{className:"space-y-1",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"Pickup"}),h.jsx("select",{value:l||s,onChange:m=>d(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>h.jsx("option",{value:m,children:m},m))})]}),h.jsxs("label",{className:"space-y-1",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"Delivery"}),h.jsx("select",{value:u||o,onChange:m=>f(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>h.jsx("option",{value:m,children:m},m))})]})]}),h.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[h.jsxs("label",{className:"space-y-1",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"Priority"}),h.jsxs("select",{value:g,onChange:m=>x(Number(m.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[h.jsx("option",{value:0,children:"P0 Low"}),h.jsx("option",{value:1,children:"P1 Normal"}),h.jsx("option",{value:2,children:"P2 High"}),h.jsx("option",{value:3,children:"P3 Urgent"})]})]}),h.jsxs("label",{className:"space-y-1",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"Assign Robot"}),h.jsxs("select",{value:v,onChange:m=>S(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[h.jsx("option",{value:"",children:"Auto"}),r.robots.map(m=>h.jsx("option",{value:m.robot_id,children:m.robot_id},m.robot_id))]})]}),h.jsxs("label",{className:"space-y-1",children:[h.jsx("span",{className:"text-[10px] text-slate-400",children:"SKU (opt)"}),h.jsx("input",{value:E,onChange:m=>y(m.target.value),placeholder:"SKU-102",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100 placeholder:text-slate-600"})]})]}),h.jsxs("div",{className:"flex gap-1.5 pt-1",children:[h.jsxs("button",{type:"submit",className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/35",children:[h.jsx(Ec,{className:"h-3 w-3"})," Dispatch Task"]}),h.jsxs("button",{type:"button",onClick:()=>$e.generateTasks(6).then(()=>e("Generated 6 tasks")),className:"flex items-center gap-1 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1.5 text-[11px] text-blue-300 hover:bg-blue-500/25",children:[h.jsx(Kd,{className:"h-3 w-3"})," +6"]}),h.jsx("button",{type:"button",onClick:()=>$e.clearTasks().then(()=>e("Cleared pending tasks")),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300",title:"Clear pending",children:h.jsx(Mo,{className:"h-3.5 w-3.5"})})]})]}),h.jsxs("div",{className:"scrollbar-thin max-h-[380px] space-y-1.5 overflow-y-auto pr-1",children:[r.orders.length===0&&h.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No tasks yet — create one or click +6 to generate workload."}),r.orders.map(m=>{var L,P;return h.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2 text-[11px]",children:[h.jsxs("div",{className:"flex items-center justify-between gap-2",children:[h.jsxs("div",{className:"flex items-center gap-1.5",children:[h.jsx("span",{className:"font-mono font-semibold text-slate-100",children:m.order_id}),h.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-amber-300",children:["P",m.priority]}),m.sku&&h.jsx("span",{className:"font-mono text-[9px] text-cyan-400",children:m.sku})]}),h.jsx("span",{className:`rounded border px-1.5 py-0.5 font-mono text-[9px] ${M(m.state)}`,children:m.state})]}),h.jsxs("div",{className:"mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[h.jsxs("span",{children:[m.pickup_node," → ",m.dropoff_node]}),h.jsx("span",{className:"text-slate-200",children:m.robot_id??"unassigned"})]}),h.jsxs("div",{className:"mt-1 flex items-center justify-between text-[9px] text-slate-500",children:[h.jsxs("div",{className:"flex gap-2",children:[((L=m.verification)==null?void 0:L.pickup_verified)&&h.jsxs("span",{className:"flex items-center gap-0.5 text-purple-300",children:[h.jsx(ya,{className:"h-2.5 w-2.5"})," Pick Verified"]}),((P=m.verification)==null?void 0:P.delivery_verified)&&h.jsxs("span",{className:"flex items-center gap-0.5 text-emerald-300",children:[h.jsx(ya,{className:"h-2.5 w-2.5"})," Delivery Verified"]})]}),m.duration!==null&&h.jsxs("span",{className:"font-mono text-emerald-400",children:[m.duration.toFixed(1),"s"]})]})]},m.order_id)})]})]})}const ry=[1,2,5,10];function sy(){var I,k;const r=Ne(U=>U.state),e=Ne(U=>U.connected),t=Ne(U=>U.replayMode),s=Ne(U=>U.cameraMode),o=Ne(U=>U.showRoutes),l=Ne(U=>U.showLabels),d=Ne(U=>U.showCollisions),u=Ne(U=>U.showHeatmap),f=Ne(U=>U.setCameraMode),g=Ne(U=>U.toggleRoutes),x=Ne(U=>U.toggleLabels),v=Ne(U=>U.toggleCollisions),S=Ne(U=>U.toggleHeatmap),E=Ne(U=>U.triggerResetCamera),y=Ne(U=>U.showToast),T=(r==null?void 0:r.sim.running)??!1,M=(r==null?void 0:r.sim.speed)??1,m=(r==null?void 0:r.global_estop)??!1,L=t?"REPLAY":((I=r==null?void 0:r.platform_sync)==null?void 0:I.sync_state)??(e?"SYNCED":"DISCONNECTED"),P=t?"REPLAYED":(((k=r==null?void 0:r.platform_sync)==null?void 0:k.data_origin)??"simulated").toUpperCase(),w=L==="SYNCED"?"border-emerald-500/35 bg-emerald-500/15 text-emerald-300":L==="REPLAY"||L==="STALE"?"border-amber-500/40 bg-amber-500/15 text-amber-300":L==="DISCONNECTED"?"border-rose-500/40 bg-rose-500/15 text-rose-300":"border-slate-600/50 bg-slate-800/60 text-slate-300",D=async(U,R)=>{try{await U(),y(R)}catch(b){y(`Error: ${b instanceof Error?b.message:String(b)}`)}};return h.jsxs("header",{className:"glass-panel z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-cyan-500/20 px-3",children:[h.jsxs("div",{className:"flex items-center gap-2.5",children:[h.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 font-mono text-sm font-bold text-cyan-300 shadow-[0_0_16px_rgba(0,216,255,0.2)]",children:"WR"}),h.jsxs("div",{className:"leading-tight",children:[h.jsxs("div",{className:"flex items-center gap-1.5 text-sm font-bold tracking-wide text-slate-100",children:["FLEET ",h.jsx("span",{className:"text-cyan-400",children:"3D VIEW"})]}),h.jsxs("div",{className:"flex items-center gap-1.5 font-mono text-[10px] text-slate-400",children:[h.jsx("span",{className:`inline-block h-1.5 w-1.5 rounded-full ${e?"bg-emerald-400 shadow-[0_0_6px_#34d399]":"bg-rose-500"}`}),h.jsx("span",{children:r?`${r.facility.name} · t=${r.sim.sim_time.toFixed(1)}s`:"CONNECTING…"}),h.jsxs("span",{className:`rounded border px-1 py-0 text-[9px] font-semibold ${w}`,title:`Data origin: ${P}`,children:[L," · ",P]})]})]})]}),h.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#070b12]/80 px-2 py-1",children:[h.jsxs("button",{type:"button",onClick:()=>D(()=>$e.simControl({action:T?"pause":"resume"}),T?"Simulation paused":"Simulation resumed"),className:`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${T?"bg-amber-500/15 text-amber-300 hover:bg-amber-500/25":"bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30"}`,title:T?"Pause simulation":"Start / Resume simulation",children:[T?h.jsx(vg,{className:"h-3.5 w-3.5"}):h.jsx(Ec,{className:"h-3.5 w-3.5"}),h.jsx("span",{className:"hidden xl:inline",children:T?"Pause":"Start"})]}),h.jsx("button",{type:"button",onClick:()=>D(()=>$e.resetSim((r==null?void 0:r.overview.total_robots)??6),"Simulation reset"),className:"rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-cyan-300",title:"Reset simulation",children:h.jsx(Yh,{className:"h-3.5 w-3.5"})}),h.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),ry.map(U=>h.jsxs("button",{type:"button",onClick:()=>D(()=>$e.simControl({action:"set_speed",speed:U}),`Speed set to ${U}x`),className:`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${Math.abs(M-U)<.1?"bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`,children:[U,"x"]},U)),h.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),h.jsxs("button",{type:"button",onClick:()=>D(()=>$e.addRobot(),"Added new AMR"),className:"flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/15",title:"Add robot to fleet",children:[h.jsx(wc,{className:"h-3.5 w-3.5"}),h.jsx(Gh,{className:"h-3.5 w-3.5"})]}),h.jsxs("button",{type:"button",onClick:()=>D(()=>$e.generateTasks(5),"Generated 5 tasks"),className:"hidden items-center gap-1 rounded px-1.5 py-1 text-[11px] text-blue-300 hover:bg-blue-500/15 lg:flex",title:"Generate 5 random SKU delivery tasks",children:[h.jsx(a_,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:"+5 Tasks"})]}),h.jsx("button",{type:"button",onClick:()=>D(()=>$e.clearTasks(),"Cleared pending tasks"),className:"hidden rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-300 xl:block",title:"Clear pending tasks",children:h.jsx(Mo,{className:"h-3.5 w-3.5"})})]}),h.jsxs("div",{className:"hidden items-center gap-1 md:flex",children:[h.jsx("button",{type:"button",onClick:g,title:"Toggle planned routes",className:`rounded p-1.5 text-xs ${o?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:h.jsx(_g,{className:"h-3.5 w-3.5"})}),h.jsx("button",{type:"button",onClick:x,title:"Toggle robot labels",className:`rounded p-1.5 text-xs ${l?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:h.jsx(I_,{className:"h-3.5 w-3.5"})}),h.jsx("button",{type:"button",onClick:v,title:"Toggle collision markers",className:`rounded p-1.5 text-xs ${d?"bg-amber-500/20 text-amber-300":"text-slate-500 hover:bg-slate-800"}`,children:h.jsx(yg,{className:"h-3.5 w-3.5"})}),h.jsx("button",{type:"button",onClick:S,title:"Toggle congestion heatmap",className:`rounded p-1.5 text-xs ${u?"bg-rose-500/20 text-rose-300":"text-slate-500 hover:bg-slate-800"}`,children:h.jsx(y_,{className:"h-3.5 w-3.5"})}),h.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),["perspective","top","follow"].map(U=>h.jsxs("button",{type:"button",onClick:()=>U==="perspective"?E():f(U),className:`flex items-center gap-1 rounded px-2 py-1 text-[11px] capitalize ${s===U?"bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/40":"text-slate-400 hover:bg-slate-800"}`,children:[U==="perspective"?h.jsx(pg,{className:"h-3 w-3"}):h.jsx(__,{className:"h-3 w-3"}),h.jsx("span",{className:"hidden lg:inline",children:U})]},U))]}),h.jsxs("div",{className:"flex items-center gap-2",children:[h.jsxs("button",{type:"button",onClick:()=>D(()=>m?$e.releaseEstop():$e.triggerEstop("Operator Header E-Stop"),m?"Emergency stop released":"EMERGENCY STOP ENGAGED"),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${m?"animate-pulse border-rose-400 bg-rose-600 text-white shadow-[0_0_16px_rgba(244,63,94,0.6)]":"border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"}`,children:[h.jsx(Xh,{className:"h-3.5 w-3.5"}),h.jsx("span",{children:m?"RELEASE":"E-STOP"})]}),h.jsx("a",{href:"/",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"2D Graph"}),h.jsx("a",{href:"/wms",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"WMS"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kh="170",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oy=0,Ym=1,ay=2,Eg=1,wg=2,Qi=3,Fr=0,Wn=1,Gn=2,kr=0,uo=1,qm=2,Km=3,Zm=4,ly=5,ls=100,cy=101,uy=102,dy=103,hy=104,fy=200,py=201,my=202,gy=203,Jd=204,Qd=205,xy=206,vy=207,_y=208,yy=209,Sy=210,My=211,Ey=212,wy=213,by=214,eh=0,th=1,nh=2,mo=3,ih=4,rh=5,sh=6,oh=7,bg=0,Ty=1,Ay=2,Or=0,Cy=1,Ry=2,Ny=3,Tg=4,Py=5,Ly=6,Dy=7,Ag=300,go=301,xo=302,ah=303,lh=304,bc=306,ch=1e3,us=1001,uh=1002,Ei=1003,Iy=1004,Dl=1005,Ii=1006,pd=1007,ds=1008,sr=1009,Cg=1010,Rg=1011,Sa=1012,Zh=1013,hs=1014,tr=1015,ba=1016,Jh=1017,Qh=1018,vo=1020,Ng=35902,Pg=1021,Lg=1022,Mi=1023,Dg=1024,Ig=1025,ho=1026,_o=1027,Ug=1028,ef=1029,kg=1030,tf=1031,nf=1033,cc=33776,uc=33777,dc=33778,hc=33779,dh=35840,hh=35841,fh=35842,ph=35843,mh=36196,gh=37492,xh=37496,vh=37808,_h=37809,yh=37810,Sh=37811,Mh=37812,Eh=37813,wh=37814,bh=37815,Th=37816,Ah=37817,Ch=37818,Rh=37819,Nh=37820,Ph=37821,fc=36492,Lh=36494,Dh=36495,Og=36283,Ih=36284,Uh=36285,kh=36286,Uy=3200,ky=3201,Fg=0,Oy=1,Ir="",ai="srgb",Eo="srgb-linear",Tc="linear",Ut="srgb",Hs=7680,Jm=519,Fy=512,zy=513,By=514,zg=515,jy=516,Hy=517,Vy=518,Gy=519,Oh=35044,Qm="300 es",nr=2e3,vc=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,d=o.length;l<d;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=Math.PI/180,Fh=180/Math.PI;function ir(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]).toLowerCase()}function vn(r,e,t){return Math.max(e,Math.min(t,r))}function Wy(r,e){return(r%e+e)%e}function md(r,e,t){return(1-t)*r+t*e}function Li(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function kt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Xy={DEG2RAD:pc};class Pe{constructor(e=0,t=0){Pe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,d=this.y-e.y;return this.x=l*s-d*o+e.x,this.y=l*o+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,s,o,l,d,u,f,g){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,d,u,f,g)}set(e,t,s,o,l,d,u,f,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=u,x[3]=t,x[4]=l,x[5]=f,x[6]=s,x[7]=d,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,d=s[0],u=s[3],f=s[6],g=s[1],x=s[4],v=s[7],S=s[2],E=s[5],y=s[8],T=o[0],M=o[3],m=o[6],L=o[1],P=o[4],w=o[7],D=o[2],I=o[5],k=o[8];return l[0]=d*T+u*L+f*D,l[3]=d*M+u*P+f*I,l[6]=d*m+u*w+f*k,l[1]=g*T+x*L+v*D,l[4]=g*M+x*P+v*I,l[7]=g*m+x*w+v*k,l[2]=S*T+E*L+y*D,l[5]=S*M+E*P+y*I,l[8]=S*m+E*w+y*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],d=e[4],u=e[5],f=e[6],g=e[7],x=e[8];return t*d*x-t*u*g-s*l*x+s*u*f+o*l*g-o*d*f}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],d=e[4],u=e[5],f=e[6],g=e[7],x=e[8],v=x*d-u*g,S=u*f-x*l,E=g*l-d*f,y=t*v+s*S+o*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/y;return e[0]=v*T,e[1]=(o*g-x*s)*T,e[2]=(u*s-o*d)*T,e[3]=S*T,e[4]=(x*t-o*f)*T,e[5]=(o*l-u*t)*T,e[6]=E*T,e[7]=(s*f-g*t)*T,e[8]=(d*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,d,u){const f=Math.cos(l),g=Math.sin(l);return this.set(s*f,s*g,-s*(f*d+g*u)+d+e,-o*g,o*f,-o*(-g*d+f*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(gd.makeScale(e,t)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new pt;function Bg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _c(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $y(){const r=_c("canvas");return r.style.display="block",r}const e0={};function da(r){r in e0||(e0[r]=!0,console.warn(r))}function Yy(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function qy(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ky(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(r.r=fo(r.r),r.g=fo(r.g),r.b=fo(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?Tc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function rr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function fo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const t0=[.64,.33,.3,.6,.15,.06],n0=[.2126,.7152,.0722],i0=[.3127,.329],r0=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[Eo]:{primaries:t0,whitePoint:i0,transfer:Tc,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:t0,whitePoint:i0,transfer:Ut,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n0,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}});let Vs;class Zy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=_c("canvas")),Vs.width=e.width,Vs.height=e.height;const s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let d=0;d<l.length;d++)l[d]=rr(l[d]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(rr(t[s]/255)*255):t[s]=rr(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jy=0;class jg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let d=0,u=o.length;d<u;d++)o[d].isDataTexture?l.push(xd(o[d].image)):l.push(xd(o[d]))}else l=xd(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function xd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Zy.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qy=0;class In extends gs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,s=us,o=us,l=Ii,d=ds,u=Mi,f=sr,g=In.DEFAULT_ANISOTROPY,x=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=ir(),this.name="",this.source=new jg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=d,this.anisotropy=g,this.format=u,this.internalFormat=null,this.type=f,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ch:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case uh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ch:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case uh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ag;In.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,s=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,d=e.elements;return this.x=d[0]*t+d[4]*s+d[8]*o+d[12]*l,this.y=d[1]*t+d[5]*s+d[9]*o+d[13]*l,this.z=d[2]*t+d[6]*s+d[10]*o+d[14]*l,this.w=d[3]*t+d[7]*s+d[11]*o+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const f=e.elements,g=f[0],x=f[4],v=f[8],S=f[1],E=f[5],y=f[9],T=f[2],M=f[6],m=f[10];if(Math.abs(x-S)<.01&&Math.abs(v-T)<.01&&Math.abs(y-M)<.01){if(Math.abs(x+S)<.1&&Math.abs(v+T)<.1&&Math.abs(y+M)<.1&&Math.abs(g+E+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const P=(g+1)/2,w=(E+1)/2,D=(m+1)/2,I=(x+S)/4,k=(v+T)/4,U=(y+M)/4;return P>w&&P>D?P<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(P),o=I/s,l=k/s):w>D?w<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),s=I/o,l=U/o):D<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(D),s=k/l,o=U/l),this.set(s,o,l,t),this}let L=Math.sqrt((M-y)*(M-y)+(v-T)*(v-T)+(S-x)*(S-x));return Math.abs(L)<.001&&(L=1),this.x=(M-y)/L,this.y=(v-T)/L,this.z=(S-x)/L,this.w=Math.acos((g+E+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class e1 extends gs{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const o={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new In(o,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,o=e.textures.length;s<o;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends e1{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Hg extends In{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class t1 extends In{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,d,u){let f=s[o+0],g=s[o+1],x=s[o+2],v=s[o+3];const S=l[d+0],E=l[d+1],y=l[d+2],T=l[d+3];if(u===0){e[t+0]=f,e[t+1]=g,e[t+2]=x,e[t+3]=v;return}if(u===1){e[t+0]=S,e[t+1]=E,e[t+2]=y,e[t+3]=T;return}if(v!==T||f!==S||g!==E||x!==y){let M=1-u;const m=f*S+g*E+x*y+v*T,L=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){const D=Math.sqrt(P),I=Math.atan2(D,m*L);M=Math.sin(M*I)/D,u=Math.sin(u*I)/D}const w=u*L;if(f=f*M+S*w,g=g*M+E*w,x=x*M+y*w,v=v*M+T*w,M===1-u){const D=1/Math.sqrt(f*f+g*g+x*x+v*v);f*=D,g*=D,x*=D,v*=D}}e[t]=f,e[t+1]=g,e[t+2]=x,e[t+3]=v}static multiplyQuaternionsFlat(e,t,s,o,l,d){const u=s[o],f=s[o+1],g=s[o+2],x=s[o+3],v=l[d],S=l[d+1],E=l[d+2],y=l[d+3];return e[t]=u*y+x*v+f*E-g*S,e[t+1]=f*y+x*S+g*v-u*E,e[t+2]=g*y+x*E+u*S-f*v,e[t+3]=x*y-u*v-f*S-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,d=e._order,u=Math.cos,f=Math.sin,g=u(s/2),x=u(o/2),v=u(l/2),S=f(s/2),E=f(o/2),y=f(l/2);switch(d){case"XYZ":this._x=S*x*v+g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v-S*E*y;break;case"YXZ":this._x=S*x*v+g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v+S*E*y;break;case"ZXY":this._x=S*x*v-g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v-S*E*y;break;case"ZYX":this._x=S*x*v-g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v+S*E*y;break;case"YZX":this._x=S*x*v+g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v-S*E*y;break;case"XZY":this._x=S*x*v-g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v+S*E*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],d=t[1],u=t[5],f=t[9],g=t[2],x=t[6],v=t[10],S=s+u+v;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(x-f)*E,this._y=(l-g)*E,this._z=(d-o)*E}else if(s>u&&s>v){const E=2*Math.sqrt(1+s-u-v);this._w=(x-f)/E,this._x=.25*E,this._y=(o+d)/E,this._z=(l+g)/E}else if(u>v){const E=2*Math.sqrt(1+u-s-v);this._w=(l-g)/E,this._x=(o+d)/E,this._y=.25*E,this._z=(f+x)/E}else{const E=2*Math.sqrt(1+v-s-u);this._w=(d-o)/E,this._x=(l+g)/E,this._y=(f+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,d=e._w,u=t._x,f=t._y,g=t._z,x=t._w;return this._x=s*x+d*u+o*g-l*f,this._y=o*x+d*f+l*u-s*g,this._z=l*x+d*g+s*f-o*u,this._w=d*x-s*u-o*f-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,o=this._y,l=this._z,d=this._w;let u=d*e._w+s*e._x+o*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=s,this._y=o,this._z=l,this;const f=1-u*u;if(f<=Number.EPSILON){const E=1-t;return this._w=E*d+t*this._w,this._x=E*s+t*this._x,this._y=E*o+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const g=Math.sqrt(f),x=Math.atan2(g,u),v=Math.sin((1-t)*x)/g,S=Math.sin(t*x)/g;return this._w=d*v+this._w*S,this._x=s*v+this._x*S,this._y=o*v+this._y*S,this._z=l*v+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,s=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(o0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(o0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,d=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*d,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*d,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*d,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,d=e.y,u=e.z,f=e.w,g=2*(d*o-u*s),x=2*(u*t-l*o),v=2*(l*s-d*t);return this.x=t+f*g+d*v-u*x,this.y=s+f*x+u*g-l*v,this.z=o+f*v+l*x-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,d=t.x,u=t.y,f=t.z;return this.x=o*f-l*u,this.y=l*d-s*f,this.z=s*u-o*d,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new G,o0=new ps;class Ta{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,_i):_i.fromBufferAttribute(l,d),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Il.copy(s.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const o=e.children;for(let l=0,d=o.length;l<d;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Ul.subVectors(this.max,ia),Gs.subVectors(e.a,ia),Ws.subVectors(e.b,ia),Xs.subVectors(e.c,ia),Ar.subVectors(Ws,Gs),Cr.subVectors(Xs,Ws),ts.subVectors(Gs,Xs);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-ts.z,ts.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,ts.z,0,-ts.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-ts.y,ts.x,0];return!_d(t,Gs,Ws,Xs,Ul)||(t=[1,0,0,0,1,0,0,0,1],!_d(t,Gs,Ws,Xs,Ul))?!1:(kl.crossVectors(Ar,Cr),t=[kl.x,kl.y,kl.z],_d(t,Gs,Ws,Xs,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yi=[new G,new G,new G,new G,new G,new G,new G,new G],_i=new G,Il=new Ta,Gs=new G,Ws=new G,Xs=new G,Ar=new G,Cr=new G,ts=new G,ia=new G,Ul=new G,kl=new G,ns=new G;function _d(r,e,t,s,o){for(let l=0,d=r.length-3;l<=d;l+=3){ns.fromArray(r,l);const u=o.x*Math.abs(ns.x)+o.y*Math.abs(ns.y)+o.z*Math.abs(ns.z),f=e.dot(ns),g=t.dot(ns),x=s.dot(ns);if(Math.max(-Math.max(f,g,x),Math.min(f,g,x))>u)return!1}return!0}const n1=new Ta,ra=new G,yd=new G;class Ac{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):n1.setFromPoints(e).getCenter(s);let o=0;for(let l=0,d=e.length;l<d;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(ra,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(yd)),this.expandByPoint(ra.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new G,Sd=new G,Ol=new G,Rr=new G,Md=new G,Fl=new G,Ed=new G;class Cc{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Sd.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,d=-this.direction.dot(Ol),u=Rr.dot(this.direction),f=-Rr.dot(Ol),g=Rr.lengthSq(),x=Math.abs(1-d*d);let v,S,E,y;if(x>0)if(v=d*f-u,S=d*u-f,y=l*x,v>=0)if(S>=-y)if(S<=y){const T=1/x;v*=T,S*=T,E=v*(v+d*S+2*u)+S*(d*v+S+2*f)+g}else S=l,v=Math.max(0,-(d*S+u)),E=-v*v+S*(S+2*f)+g;else S=-l,v=Math.max(0,-(d*S+u)),E=-v*v+S*(S+2*f)+g;else S<=-y?(v=Math.max(0,-(-d*l+u)),S=v>0?-l:Math.min(Math.max(-l,-f),l),E=-v*v+S*(S+2*f)+g):S<=y?(v=0,S=Math.min(Math.max(-l,-f),l),E=S*(S+2*f)+g):(v=Math.max(0,-(d*l+u)),S=v>0?l:Math.min(Math.max(-l,-f),l),E=-v*v+S*(S+2*f)+g);else S=d>0?-l:l,v=Math.max(0,-(d*S+u)),E=-v*v+S*(S+2*f)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Sd).addScaledVector(Ol,S),E}intersectSphere(e,t){qi.subVectors(e.center,this.origin);const s=qi.dot(this.direction),o=qi.dot(qi)-s*s,l=e.radius*e.radius;if(o>l)return null;const d=Math.sqrt(l-o),u=s-d,f=s+d;return f<0?null:u<0?this.at(f,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,d,u,f;const g=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,S=this.origin;return g>=0?(s=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(s=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),x>=0?(l=(e.min.y-S.y)*x,d=(e.max.y-S.y)*x):(l=(e.max.y-S.y)*x,d=(e.min.y-S.y)*x),s>d||l>o||((l>s||isNaN(s))&&(s=l),(d<o||isNaN(o))&&(o=d),v>=0?(u=(e.min.z-S.z)*v,f=(e.max.z-S.z)*v):(u=(e.max.z-S.z)*v,f=(e.min.z-S.z)*v),s>f||u>o)||((u>s||s!==s)&&(s=u),(f<o||o!==o)&&(o=f),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,s,o,l){Md.subVectors(t,e),Fl.subVectors(s,e),Ed.crossVectors(Md,Fl);let d=this.direction.dot(Ed),u;if(d>0){if(o)return null;u=1}else if(d<0)u=-1,d=-d;else return null;Rr.subVectors(this.origin,e);const f=u*this.direction.dot(Fl.crossVectors(Rr,Fl));if(f<0)return null;const g=u*this.direction.dot(Md.cross(Rr));if(g<0||f+g>d)return null;const x=-u*Rr.dot(Ed);return x<0?null:this.at(x/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,s,o,l,d,u,f,g,x,v,S,E,y,T,M){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,d,u,f,g,x,v,S,E,y,T,M)}set(e,t,s,o,l,d,u,f,g,x,v,S,E,y,T,M){const m=this.elements;return m[0]=e,m[4]=t,m[8]=s,m[12]=o,m[1]=l,m[5]=d,m[9]=u,m[13]=f,m[2]=g,m[6]=x,m[10]=v,m[14]=S,m[3]=E,m[7]=y,m[11]=T,m[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,o=1/$s.setFromMatrixColumn(e,0).length(),l=1/$s.setFromMatrixColumn(e,1).length(),d=1/$s.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*d,t[9]=s[9]*d,t[10]=s[10]*d,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,d=Math.cos(s),u=Math.sin(s),f=Math.cos(o),g=Math.sin(o),x=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const S=d*x,E=d*v,y=u*x,T=u*v;t[0]=f*x,t[4]=-f*v,t[8]=g,t[1]=E+y*g,t[5]=S-T*g,t[9]=-u*f,t[2]=T-S*g,t[6]=y+E*g,t[10]=d*f}else if(e.order==="YXZ"){const S=f*x,E=f*v,y=g*x,T=g*v;t[0]=S+T*u,t[4]=y*u-E,t[8]=d*g,t[1]=d*v,t[5]=d*x,t[9]=-u,t[2]=E*u-y,t[6]=T+S*u,t[10]=d*f}else if(e.order==="ZXY"){const S=f*x,E=f*v,y=g*x,T=g*v;t[0]=S-T*u,t[4]=-d*v,t[8]=y+E*u,t[1]=E+y*u,t[5]=d*x,t[9]=T-S*u,t[2]=-d*g,t[6]=u,t[10]=d*f}else if(e.order==="ZYX"){const S=d*x,E=d*v,y=u*x,T=u*v;t[0]=f*x,t[4]=y*g-E,t[8]=S*g+T,t[1]=f*v,t[5]=T*g+S,t[9]=E*g-y,t[2]=-g,t[6]=u*f,t[10]=d*f}else if(e.order==="YZX"){const S=d*f,E=d*g,y=u*f,T=u*g;t[0]=f*x,t[4]=T-S*v,t[8]=y*v+E,t[1]=v,t[5]=d*x,t[9]=-u*x,t[2]=-g*x,t[6]=E*v+y,t[10]=S-T*v}else if(e.order==="XZY"){const S=d*f,E=d*g,y=u*f,T=u*g;t[0]=f*x,t[4]=-v,t[8]=g*x,t[1]=S*v+T,t[5]=d*x,t[9]=E*v-y,t[2]=y*v-E,t[6]=u*x,t[10]=T*v+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i1,e,r1)}lookAt(e,t,s){const o=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Nr.crossVectors(s,Kn),Nr.lengthSq()===0&&(Math.abs(s.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Nr.crossVectors(s,Kn)),Nr.normalize(),zl.crossVectors(Kn,Nr),o[0]=Nr.x,o[4]=zl.x,o[8]=Kn.x,o[1]=Nr.y,o[5]=zl.y,o[9]=Kn.y,o[2]=Nr.z,o[6]=zl.z,o[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,d=s[0],u=s[4],f=s[8],g=s[12],x=s[1],v=s[5],S=s[9],E=s[13],y=s[2],T=s[6],M=s[10],m=s[14],L=s[3],P=s[7],w=s[11],D=s[15],I=o[0],k=o[4],U=o[8],R=o[12],b=o[1],B=o[5],Z=o[9],$=o[13],ae=o[2],F=o[6],ie=o[10],ce=o[14],H=o[3],de=o[7],le=o[11],j=o[15];return l[0]=d*I+u*b+f*ae+g*H,l[4]=d*k+u*B+f*F+g*de,l[8]=d*U+u*Z+f*ie+g*le,l[12]=d*R+u*$+f*ce+g*j,l[1]=x*I+v*b+S*ae+E*H,l[5]=x*k+v*B+S*F+E*de,l[9]=x*U+v*Z+S*ie+E*le,l[13]=x*R+v*$+S*ce+E*j,l[2]=y*I+T*b+M*ae+m*H,l[6]=y*k+T*B+M*F+m*de,l[10]=y*U+T*Z+M*ie+m*le,l[14]=y*R+T*$+M*ce+m*j,l[3]=L*I+P*b+w*ae+D*H,l[7]=L*k+P*B+w*F+D*de,l[11]=L*U+P*Z+w*ie+D*le,l[15]=L*R+P*$+w*ce+D*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],d=e[1],u=e[5],f=e[9],g=e[13],x=e[2],v=e[6],S=e[10],E=e[14],y=e[3],T=e[7],M=e[11],m=e[15];return y*(+l*f*v-o*g*v-l*u*S+s*g*S+o*u*E-s*f*E)+T*(+t*f*E-t*g*S+l*d*S-o*d*E+o*g*x-l*f*x)+M*(+t*g*v-t*u*E-l*d*v+s*d*E+l*u*x-s*g*x)+m*(-o*u*x-t*f*v+t*u*S+o*d*v-s*d*S+s*f*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],d=e[4],u=e[5],f=e[6],g=e[7],x=e[8],v=e[9],S=e[10],E=e[11],y=e[12],T=e[13],M=e[14],m=e[15],L=v*M*g-T*S*g+T*f*E-u*M*E-v*f*m+u*S*m,P=y*S*g-x*M*g-y*f*E+d*M*E+x*f*m-d*S*m,w=x*T*g-y*v*g+y*u*E-d*T*E-x*u*m+d*v*m,D=y*v*f-x*T*f-y*u*S+d*T*S+x*u*M-d*v*M,I=t*L+s*P+o*w+l*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return e[0]=L*k,e[1]=(T*S*l-v*M*l-T*o*E+s*M*E+v*o*m-s*S*m)*k,e[2]=(u*M*l-T*f*l+T*o*g-s*M*g-u*o*m+s*f*m)*k,e[3]=(v*f*l-u*S*l-v*o*g+s*S*g+u*o*E-s*f*E)*k,e[4]=P*k,e[5]=(x*M*l-y*S*l+y*o*E-t*M*E-x*o*m+t*S*m)*k,e[6]=(y*f*l-d*M*l-y*o*g+t*M*g+d*o*m-t*f*m)*k,e[7]=(d*S*l-x*f*l+x*o*g-t*S*g-d*o*E+t*f*E)*k,e[8]=w*k,e[9]=(y*v*l-x*T*l-y*s*E+t*T*E+x*s*m-t*v*m)*k,e[10]=(d*T*l-y*u*l+y*s*g-t*T*g-d*s*m+t*u*m)*k,e[11]=(x*u*l-d*v*l-x*s*g+t*v*g+d*s*E-t*u*E)*k,e[12]=D*k,e[13]=(x*T*o-y*v*o+y*s*S-t*T*S-x*s*M+t*v*M)*k,e[14]=(y*u*o-d*T*o-y*s*f+t*T*f+d*s*M-t*u*M)*k,e[15]=(d*v*o-x*u*o+x*s*f-t*v*f-d*s*S+t*u*S)*k,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,d=e.x,u=e.y,f=e.z,g=l*d,x=l*u;return this.set(g*d+s,g*u-o*f,g*f+o*u,0,g*u+o*f,x*u+s,x*f-o*d,0,g*f-o*u,x*f+o*d,l*f*f+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,d){return this.set(1,s,l,0,e,1,d,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,d=t._y,u=t._z,f=t._w,g=l+l,x=d+d,v=u+u,S=l*g,E=l*x,y=l*v,T=d*x,M=d*v,m=u*v,L=f*g,P=f*x,w=f*v,D=s.x,I=s.y,k=s.z;return o[0]=(1-(T+m))*D,o[1]=(E+w)*D,o[2]=(y-P)*D,o[3]=0,o[4]=(E-w)*I,o[5]=(1-(S+m))*I,o[6]=(M+L)*I,o[7]=0,o[8]=(y+P)*k,o[9]=(M-L)*k,o[10]=(1-(S+T))*k,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;let l=$s.set(o[0],o[1],o[2]).length();const d=$s.set(o[4],o[5],o[6]).length(),u=$s.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],yi.copy(this);const g=1/l,x=1/d,v=1/u;return yi.elements[0]*=g,yi.elements[1]*=g,yi.elements[2]*=g,yi.elements[4]*=x,yi.elements[5]*=x,yi.elements[6]*=x,yi.elements[8]*=v,yi.elements[9]*=v,yi.elements[10]*=v,t.setFromRotationMatrix(yi),s.x=l,s.y=d,s.z=u,this}makePerspective(e,t,s,o,l,d,u=nr){const f=this.elements,g=2*l/(t-e),x=2*l/(s-o),v=(t+e)/(t-e),S=(s+o)/(s-o);let E,y;if(u===nr)E=-(d+l)/(d-l),y=-2*d*l/(d-l);else if(u===vc)E=-d/(d-l),y=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=g,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=x,f[9]=S,f[13]=0,f[2]=0,f[6]=0,f[10]=E,f[14]=y,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,s,o,l,d,u=nr){const f=this.elements,g=1/(t-e),x=1/(s-o),v=1/(d-l),S=(t+e)*g,E=(s+o)*x;let y,T;if(u===nr)y=(d+l)*v,T=-2*v;else if(u===vc)y=l*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=2*g,f[4]=0,f[8]=0,f[12]=-S,f[1]=0,f[5]=2*x,f[9]=0,f[13]=-E,f[2]=0,f[6]=0,f[10]=T,f[14]=-y,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const $s=new G,yi=new Bt,i1=new G(0,0,0),r1=new G(1,1,1),Nr=new G,zl=new G,Kn=new G,a0=new Bt,l0=new ps;class Ui{constructor(e=0,t=0,s=0,o=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],d=o[4],u=o[8],f=o[1],g=o[5],x=o[9],v=o[2],S=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(u,E),this._z=Math.atan2(f,g)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(vn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-vn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(u,E));break;case"XZY":this._z=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-x,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class rf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let s1=0;const c0=new G,Ys=new ps,Ki=new Bt,Bl=new G,sa=new G,o1=new G,a1=new ps,u0=new G(1,0,0),d0=new G(0,1,0),h0=new G(0,0,1),f0={type:"added"},l1={type:"removed"},qs={type:"childadded",child:null},wd={type:"childremoved",child:null};class cn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new G,t=new Ui,s=new ps,o=new G(1,1,1);function l(){s.setFromEuler(t,!1)}function d(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new pt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(d0,e)}rotateZ(e){return this.rotateOnAxis(h0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(d0,e)}translateZ(e){return this.translateOnAxis(h0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Bl.copy(e):Bl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(sa,Bl,this.up):Ki.lookAt(Bl,sa,this.up),this.quaternion.setFromRotationMatrix(Ki),o&&(Ki.extractRotation(o.matrixWorld),Ys.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const d=this.children[s].getObjectByProperty(e,t);if(d!==void 0)return d}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,a1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,d=o.length;l<d;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const f=u.shapes;if(Array.isArray(f))for(let g=0,x=f.length;g<x;g++){const v=f[g];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let f=0,g=this.material.length;f<g;f++)u.push(l(e.materials,this.material[f]));o.material=u}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const f=this.animations[u];o.animations.push(l(e.animations,f))}}if(t){const u=d(e.geometries),f=d(e.materials),g=d(e.textures),x=d(e.images),v=d(e.shapes),S=d(e.skeletons),E=d(e.animations),y=d(e.nodes);u.length>0&&(s.geometries=u),f.length>0&&(s.materials=f),g.length>0&&(s.textures=g),x.length>0&&(s.images=x),v.length>0&&(s.shapes=v),S.length>0&&(s.skeletons=S),E.length>0&&(s.animations=E),y.length>0&&(s.nodes=y)}return s.object=o,s;function d(u){const f=[];for(const g in u){const x=u[g];delete x.metadata,f.push(x)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}}cn.DEFAULT_UP=new G(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new G,Zi=new G,bd=new G,Ji=new G,Ks=new G,Zs=new G,p0=new G,Td=new G,Ad=new G,Cd=new G,Rd=new Jt,Nd=new Jt,Pd=new Jt;class ci{constructor(e=new G,t=new G,s=new G){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){Si.subVectors(o,t),Zi.subVectors(s,t),bd.subVectors(e,t);const d=Si.dot(Si),u=Si.dot(Zi),f=Si.dot(bd),g=Zi.dot(Zi),x=Zi.dot(bd),v=d*g-u*u;if(v===0)return l.set(0,0,0),null;const S=1/v,E=(g*f-u*x)*S,y=(d*x-u*f)*S;return l.set(1-E-y,y,E)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,s,o,l,d,u,f){return this.getBarycoord(e,t,s,o,Ji)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,Ji.x),f.addScaledVector(d,Ji.y),f.addScaledVector(u,Ji.z),f)}static getInterpolatedAttribute(e,t,s,o,l,d){return Rd.setScalar(0),Nd.setScalar(0),Pd.setScalar(0),Rd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,s),Pd.fromBufferAttribute(e,o),d.setScalar(0),d.addScaledVector(Rd,l.x),d.addScaledVector(Nd,l.y),d.addScaledVector(Pd,l.z),d}static isFrontFacing(e,t,s,o){return Si.subVectors(s,t),Zi.subVectors(e,t),Si.cross(Zi).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Si.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let d,u;Ks.subVectors(o,s),Zs.subVectors(l,s),Td.subVectors(e,s);const f=Ks.dot(Td),g=Zs.dot(Td);if(f<=0&&g<=0)return t.copy(s);Ad.subVectors(e,o);const x=Ks.dot(Ad),v=Zs.dot(Ad);if(x>=0&&v<=x)return t.copy(o);const S=f*v-x*g;if(S<=0&&f>=0&&x<=0)return d=f/(f-x),t.copy(s).addScaledVector(Ks,d);Cd.subVectors(e,l);const E=Ks.dot(Cd),y=Zs.dot(Cd);if(y>=0&&E<=y)return t.copy(l);const T=E*g-f*y;if(T<=0&&g>=0&&y<=0)return u=g/(g-y),t.copy(s).addScaledVector(Zs,u);const M=x*y-E*v;if(M<=0&&v-x>=0&&E-y>=0)return p0.subVectors(l,o),u=(v-x)/(v-x+(E-y)),t.copy(o).addScaledVector(p0,u);const m=1/(M+T+S);return d=T*m,u=S*m,t.copy(s).addScaledVector(Ks,d).addScaledVector(Zs,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Ld(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class _t{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,s,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=s,At.toWorkingColorSpace(this,o),this}setHSL(e,t,s,o=At.workingColorSpace){if(e=Wy(e,1),t=vn(t,0,1),s=vn(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,d=2*s-l;this.r=Ld(d,l,e+1/3),this.g=Ld(d,l,e),this.b=Ld(d,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=ai){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=o[1],u=o[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(d===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const s=Vg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const s=Tn.r,o=Tn.g,l=Tn.b,d=Math.max(s,o,l),u=Math.min(s,o,l);let f,g;const x=(u+d)/2;if(u===d)f=0,g=0;else{const v=d-u;switch(g=x<=.5?v/(d+u):v/(2-d-u),d){case s:f=(o-l)/v+(o<l?6:0);break;case o:f=(l-s)/v+2;break;case l:f=(s-o)/v+4;break}f/=6}return e.h=f,e.s=g,e.l=x,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ai){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,s=Tn.g,o=Tn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(jl);const s=md(Pr.h,jl.h,t),o=md(Pr.s,jl.s,t),l=md(Pr.l,jl.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=Vg;let c1=0;class xs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ir(),this.name="",this.blending=uo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jd,this.blendDst=Qd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(s.blending=this.blending),this.side!==Fr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Jd&&(s.blendSrc=this.blendSrc),this.blendDst!==Qd&&(s.blendDst=this.blendDst),this.blendEquation!==ls&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const d=[];for(const u in l){const f=l[u];delete f.metadata,d.push(f)}return d}if(t){const l=o(e.textures),d=o(e.images);l.length>0&&(s.textures=l),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Di extends xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new G,Hl=new Pe;class wi{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Oh,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Li(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=kt(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array),o=kt(o,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}}class Gg extends wi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Wg extends wi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class nn extends wi{constructor(e,t,s){super(new Float32Array(e),t,s)}}let u1=0;const oi=new Bt,Dd=new cn,Js=new G,Zn=new Ta,oa=new Ta,mn=new G;class An extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Wg:Gg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new pt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,s){return oi.makeTranslation(e,t,s),this.applyMatrix4(oi),this}scale(e,t,s){return oi.makeScale(e,t,s),this.applyMatrix4(oi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const d=e[o];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new nn(s,3))}else{for(let s=0,o=t.count;s<o;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ta);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Zn.setFromBufferAttribute(l),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ac);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const s=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let l=0,d=t.length;l<d;l++){const u=t[l];oa.setFromBufferAttribute(u),this.morphTargetsRelative?(mn.addVectors(Zn.min,oa.min),Zn.expandByPoint(mn),mn.addVectors(Zn.max,oa.max),Zn.expandByPoint(mn)):(Zn.expandByPoint(oa.min),Zn.expandByPoint(oa.max))}Zn.getCenter(s);let o=0;for(let l=0,d=e.count;l<d;l++)mn.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(mn));if(t)for(let l=0,d=t.length;l<d;l++){const u=t[l],f=this.morphTargetsRelative;for(let g=0,x=u.count;g<x;g++)mn.fromBufferAttribute(u,g),f&&(Js.fromBufferAttribute(e,g),mn.add(Js)),o=Math.max(o,s.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),u=[],f=[];for(let U=0;U<s.count;U++)u[U]=new G,f[U]=new G;const g=new G,x=new G,v=new G,S=new Pe,E=new Pe,y=new Pe,T=new G,M=new G;function m(U,R,b){g.fromBufferAttribute(s,U),x.fromBufferAttribute(s,R),v.fromBufferAttribute(s,b),S.fromBufferAttribute(l,U),E.fromBufferAttribute(l,R),y.fromBufferAttribute(l,b),x.sub(g),v.sub(g),E.sub(S),y.sub(S);const B=1/(E.x*y.y-y.x*E.y);isFinite(B)&&(T.copy(x).multiplyScalar(y.y).addScaledVector(v,-E.y).multiplyScalar(B),M.copy(v).multiplyScalar(E.x).addScaledVector(x,-y.x).multiplyScalar(B),u[U].add(T),u[R].add(T),u[b].add(T),f[U].add(M),f[R].add(M),f[b].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let U=0,R=L.length;U<R;++U){const b=L[U],B=b.start,Z=b.count;for(let $=B,ae=B+Z;$<ae;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const P=new G,w=new G,D=new G,I=new G;function k(U){D.fromBufferAttribute(o,U),I.copy(D);const R=u[U];P.copy(R),P.sub(D.multiplyScalar(D.dot(R))).normalize(),w.crossVectors(I,R);const B=w.dot(f[U])<0?-1:1;d.setXYZW(U,P.x,P.y,P.z,B)}for(let U=0,R=L.length;U<R;++U){const b=L[U],B=b.start,Z=b.count;for(let $=B,ae=B+Z;$<ae;$+=3)k(e.getX($+0)),k(e.getX($+1)),k(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let S=0,E=s.count;S<E;S++)s.setXYZ(S,0,0,0);const o=new G,l=new G,d=new G,u=new G,f=new G,g=new G,x=new G,v=new G;if(e)for(let S=0,E=e.count;S<E;S+=3){const y=e.getX(S+0),T=e.getX(S+1),M=e.getX(S+2);o.fromBufferAttribute(t,y),l.fromBufferAttribute(t,T),d.fromBufferAttribute(t,M),x.subVectors(d,l),v.subVectors(o,l),x.cross(v),u.fromBufferAttribute(s,y),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,M),u.add(x),f.add(x),g.add(x),s.setXYZ(y,u.x,u.y,u.z),s.setXYZ(T,f.x,f.y,f.z),s.setXYZ(M,g.x,g.y,g.z)}else for(let S=0,E=t.count;S<E;S+=3)o.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),d.fromBufferAttribute(t,S+2),x.subVectors(d,l),v.subVectors(o,l),x.cross(v),s.setXYZ(S+0,x.x,x.y,x.z),s.setXYZ(S+1,x.x,x.y,x.z),s.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(u,f){const g=u.array,x=u.itemSize,v=u.normalized,S=new g.constructor(f.length*x);let E=0,y=0;for(let T=0,M=f.length;T<M;T++){u.isInterleavedBufferAttribute?E=f[T]*u.data.stride+u.offset:E=f[T]*x;for(let m=0;m<x;m++)S[y++]=g[E++]}return new wi(S,x,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,s=this.index.array,o=this.attributes;for(const u in o){const f=o[u],g=e(f,s);t.setAttribute(u,g)}const l=this.morphAttributes;for(const u in l){const f=[],g=l[u];for(let x=0,v=g.length;x<v;x++){const S=g[x],E=e(S,s);f.push(E)}t.morphAttributes[u]=f}t.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,f=d.length;u<f;u++){const g=d[u];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const g in f)f[g]!==void 0&&(e[g]=f[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const f in s){const g=s[f];e.data.attributes[f]=g.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const g=this.morphAttributes[f],x=[];for(let v=0,S=g.length;v<S;v++){const E=g[v];x.push(E.toJSON(e.data))}x.length>0&&(o[f]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(t))}const l=e.morphAttributes;for(const g in l){const x=[],v=l[g];for(let S=0,E=v.length;S<E;S++)x.push(v[S].clone(t));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,x=d.length;g<x;g++){const v=d[g];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const m0=new Bt,is=new Cc,Vl=new Ac,g0=new G,Gl=new G,Wl=new G,Xl=new G,Id=new G,$l=new G,x0=new G,Yl=new G;class ht extends cn{constructor(e=new An,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,t){const s=this.geometry,o=s.attributes.position,l=s.morphAttributes.position,d=s.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(l&&u){$l.set(0,0,0);for(let f=0,g=l.length;f<g;f++){const x=u[f],v=l[f];x!==0&&(Id.fromBufferAttribute(v,e),d?$l.addScaledVector(Id,x):$l.addScaledVector(Id.sub(t),x))}t.add($l)}return t}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Vl.copy(s.boundingSphere),Vl.applyMatrix4(l),is.copy(e.ray).recast(e.near),!(Vl.containsPoint(is.origin)===!1&&(is.intersectSphere(Vl,g0)===null||is.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(l).invert(),is.copy(e.ray).applyMatrix4(m0),!(s.boundingBox!==null&&is.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,s){let o;const l=this.geometry,d=this.material,u=l.index,f=l.attributes.position,g=l.attributes.uv,x=l.attributes.uv1,v=l.attributes.normal,S=l.groups,E=l.drawRange;if(u!==null)if(Array.isArray(d))for(let y=0,T=S.length;y<T;y++){const M=S[y],m=d[M.materialIndex],L=Math.max(M.start,E.start),P=Math.min(u.count,Math.min(M.start+M.count,E.start+E.count));for(let w=L,D=P;w<D;w+=3){const I=u.getX(w),k=u.getX(w+1),U=u.getX(w+2);o=ql(this,m,e,s,g,x,v,I,k,U),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const y=Math.max(0,E.start),T=Math.min(u.count,E.start+E.count);for(let M=y,m=T;M<m;M+=3){const L=u.getX(M),P=u.getX(M+1),w=u.getX(M+2);o=ql(this,d,e,s,g,x,v,L,P,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(d))for(let y=0,T=S.length;y<T;y++){const M=S[y],m=d[M.materialIndex],L=Math.max(M.start,E.start),P=Math.min(f.count,Math.min(M.start+M.count,E.start+E.count));for(let w=L,D=P;w<D;w+=3){const I=w,k=w+1,U=w+2;o=ql(this,m,e,s,g,x,v,I,k,U),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const y=Math.max(0,E.start),T=Math.min(f.count,E.start+E.count);for(let M=y,m=T;M<m;M+=3){const L=M,P=M+1,w=M+2;o=ql(this,d,e,s,g,x,v,L,P,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function d1(r,e,t,s,o,l,d,u){let f;if(e.side===Wn?f=s.intersectTriangle(d,l,o,!0,u):f=s.intersectTriangle(o,l,d,e.side===Fr,u),f===null)return null;Yl.copy(u),Yl.applyMatrix4(r.matrixWorld);const g=t.ray.origin.distanceTo(Yl);return g<t.near||g>t.far?null:{distance:g,point:Yl.clone(),object:r}}function ql(r,e,t,s,o,l,d,u,f,g){r.getVertexPosition(u,Gl),r.getVertexPosition(f,Wl),r.getVertexPosition(g,Xl);const x=d1(r,e,t,s,Gl,Wl,Xl,x0);if(x){const v=new G;ci.getBarycoord(x0,Gl,Wl,Xl,v),o&&(x.uv=ci.getInterpolatedAttribute(o,u,f,g,v,new Pe)),l&&(x.uv1=ci.getInterpolatedAttribute(l,u,f,g,v,new Pe)),d&&(x.normal=ci.getInterpolatedAttribute(d,u,f,g,v,new G),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const S={a:u,b:f,c:g,normal:new G,materialIndex:0};ci.getNormal(Gl,Wl,Xl,S.normal),x.face=S,x.barycoord=v}return x}class Gt extends An{constructor(e=1,t=1,s=1,o=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:d};const u=this;o=Math.floor(o),l=Math.floor(l),d=Math.floor(d);const f=[],g=[],x=[],v=[];let S=0,E=0;y("z","y","x",-1,-1,s,t,e,d,l,0),y("z","y","x",1,-1,s,t,-e,d,l,1),y("x","z","y",1,1,e,s,t,o,d,2),y("x","z","y",1,-1,e,s,-t,o,d,3),y("x","y","z",1,-1,e,t,s,o,l,4),y("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(f),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(v,2));function y(T,M,m,L,P,w,D,I,k,U,R){const b=w/k,B=D/U,Z=w/2,$=D/2,ae=I/2,F=k+1,ie=U+1;let ce=0,H=0;const de=new G;for(let le=0;le<ie;le++){const j=le*B-$;for(let te=0;te<F;te++){const Re=te*b-Z;de[T]=Re*L,de[M]=j*P,de[m]=ae,g.push(de.x,de.y,de.z),de[T]=0,de[M]=0,de[m]=I>0?1:-1,x.push(de.x,de.y,de.z),v.push(te/k),v.push(1-le/U),ce+=1}}for(let le=0;le<U;le++)for(let j=0;j<k;j++){const te=S+j+F*le,Re=S+j+F*(le+1),J=S+(j+1)+F*(le+1),he=S+(j+1)+F*le;f.push(te,Re,he),f.push(Re,J,he),H+=6}u.addGroup(E,H,R),E+=H,S+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function yo(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone():Array.isArray(o)?e[t][s]=o.slice():e[t][s]=o}}return e}function Dn(r){const e={};for(let t=0;t<r.length;t++){const s=yo(r[t]);for(const o in s)e[o]=s[o]}return e}function h1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Xg(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const f1={clone:yo,merge:Dn};var p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zr extends xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=m1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=h1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?t.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?t.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?t.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?t.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?t.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?t.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?t.uniforms[o]={type:"m4",value:d.toArray()}:t.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class $g extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=nr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new G,v0=new Pe,_0=new Pe;class li extends $g{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,v0,_0),t.subVectors(_0,v0)}setViewOffset(e,t,s,o,l,d){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pc*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const f=d.fullWidth,g=d.fullHeight;l+=d.offsetX*o/f,t-=d.offsetY*s/g,o*=d.width/f,s*=d.height/g}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,eo=1;class g1 extends cn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(Qs,eo,e,t);o.layers=this.layers,this.add(o);const l=new li(Qs,eo,e,t);l.layers=this.layers,this.add(l);const d=new li(Qs,eo,e,t);d.layers=this.layers,this.add(d);const u=new li(Qs,eo,e,t);u.layers=this.layers,this.add(u);const f=new li(Qs,eo,e,t);f.layers=this.layers,this.add(f);const g=new li(Qs,eo,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,d,u,f]=t;for(const g of t)this.remove(g);if(e===nr)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===vc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,f,g,x]=this.children,v=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,o),e.render(t,l),e.setRenderTarget(s,1,o),e.render(t,d),e.setRenderTarget(s,2,o),e.render(t,u),e.setRenderTarget(s,3,o),e.render(t,f),e.setRenderTarget(s,4,o),e.render(t,g),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,o),e.render(t,x),e.setRenderTarget(v,S,E),e.xr.enabled=y,s.texture.needsPMREMUpdate=!0}}class Yg extends In{constructor(e,t,s,o,l,d,u,f,g,x){e=e!==void 0?e:[],t=t!==void 0?t:go,super(e,t,s,o,l,d,u,f,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class x1 extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Yg(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Gt(5,5,5),l=new zr({name:"CubemapFromEquirect",uniforms:yo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:kr});l.uniforms.tEquirect.value=t;const d=new ht(o,l),u=t.minFilter;return t.minFilter===ds&&(t.minFilter=Ii),new g1(1,10,this).update(e,d),t.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,t,s,o){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(t,s,o);e.setRenderTarget(l)}}const Ud=new G,v1=new G,_1=new pt;class Dr{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Ud.subVectors(s,t).cross(v1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(Ud),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||_1.getNormalMatrix(e),o=this.coplanarPoint(Ud).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Ac,Kl=new G;class sf{constructor(e=new Dr,t=new Dr,s=new Dr,o=new Dr,l=new Dr,d=new Dr){this.planes=[e,t,s,o,l,d]}set(e,t,s,o,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(s),u[3].copy(o),u[4].copy(l),u[5].copy(d),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=nr){const s=this.planes,o=e.elements,l=o[0],d=o[1],u=o[2],f=o[3],g=o[4],x=o[5],v=o[6],S=o[7],E=o[8],y=o[9],T=o[10],M=o[11],m=o[12],L=o[13],P=o[14],w=o[15];if(s[0].setComponents(f-l,S-g,M-E,w-m).normalize(),s[1].setComponents(f+l,S+g,M+E,w+m).normalize(),s[2].setComponents(f+d,S+x,M+y,w+L).normalize(),s[3].setComponents(f-d,S-x,M-y,w-L).normalize(),s[4].setComponents(f-u,S-v,M-T,w-P).normalize(),t===nr)s[5].setComponents(f+u,S+v,M+T,w+P).normalize();else if(t===vc)s[5].setComponents(u,v,T,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Kl.x=o.normal.x>0?e.max.x:e.min.x,Kl.y=o.normal.y>0?e.max.y:e.min.y,Kl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qg(){let r=null,e=!1,t=null,s=null;function o(l,d){t(l,d),s=r.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function y1(r){const e=new WeakMap;function t(u,f){const g=u.array,x=u.usage,v=g.byteLength,S=r.createBuffer();r.bindBuffer(f,S),r.bufferData(f,g,x),u.onUploadCallback();let E;if(g instanceof Float32Array)E=r.FLOAT;else if(g instanceof Uint16Array)u.isFloat16BufferAttribute?E=r.HALF_FLOAT:E=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=r.SHORT;else if(g instanceof Uint32Array)E=r.UNSIGNED_INT;else if(g instanceof Int32Array)E=r.INT;else if(g instanceof Int8Array)E=r.BYTE;else if(g instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:u.version,size:v}}function s(u,f,g){const x=f.array,v=f.updateRanges;if(r.bindBuffer(g,u),v.length===0)r.bufferSubData(g,0,x);else{v.sort((E,y)=>E.start-y.start);let S=0;for(let E=1;E<v.length;E++){const y=v[S],T=v[E];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++S,v[S]=T)}v.length=S+1;for(let E=0,y=v.length;E<y;E++){const T=v[E];r.bufferSubData(g,T.start*x.BYTES_PER_ELEMENT,x,T.start,T.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=e.get(u);f&&(r.deleteBuffer(f.buffer),e.delete(u))}function d(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const x=e.get(u);(!x||x.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const g=e.get(u);if(g===void 0)e.set(u,t(u,f));else if(g.version<u.version){if(g.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,u,f),g.version=u.version}}return{get:o,remove:l,update:d}}class Br extends An{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,d=t/2,u=Math.floor(s),f=Math.floor(o),g=u+1,x=f+1,v=e/u,S=t/f,E=[],y=[],T=[],M=[];for(let m=0;m<x;m++){const L=m*S-d;for(let P=0;P<g;P++){const w=P*v-l;y.push(w,-L,0),T.push(0,0,1),M.push(P/u),M.push(1-m/f)}}for(let m=0;m<f;m++)for(let L=0;L<u;L++){const P=L+g*m,w=L+g*(m+1),D=L+1+g*(m+1),I=L+1+g*m;E.push(P,w,I),E.push(w,D,I)}this.setIndex(E),this.setAttribute("position",new nn(y,3)),this.setAttribute("normal",new nn(T,3)),this.setAttribute("uv",new nn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.widthSegments,e.heightSegments)}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A1=`#ifdef USE_AOMAP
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
#endif`,C1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,W1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",J1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,rS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hS=`uniform bool receiveShadow;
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
#endif`,fS=`#ifdef USE_ENVMAP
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
#endif`,pS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vS=`PhysicalMaterial material;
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
#endif`,_S=`struct PhysicalMaterial {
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
}`,yS=`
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ES=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,RS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,NS=`#if defined( USE_POINTS_UV )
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
#endif`,PS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,US=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kS=`#ifdef USE_MORPHTARGETS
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
#endif`,FS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,BS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,VS=`#ifdef USE_NORMALMAP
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
#endif`,GS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,WS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$S=`#ifdef USE_IRIDESCENCEMAP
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
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,KS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ZS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,JS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,QS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sM=`float getShadowMask() {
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SM=`uniform sampler2D t2D;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TM=`#include <common>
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
}`,AM=`#if DEPTH_PACKING == 3200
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
}`,CM=`#define DISTANCE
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
}`,RM=`#define DISTANCE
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,UM=`uniform vec3 diffuse;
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
}`,kM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,BM=`#define NORMAL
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
}`,jM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,GM=`#define STANDARD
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
}`,WM=`#define STANDARD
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
}`,XM=`#define TOON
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
}`,$M=`#define TOON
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
}`,qM=`uniform vec3 diffuse;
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
}`,KM=`#include <common>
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
}`,ZM=`uniform vec3 color;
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
}`,JM=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:S1,alphahash_pars_fragment:M1,alphamap_fragment:E1,alphamap_pars_fragment:w1,alphatest_fragment:b1,alphatest_pars_fragment:T1,aomap_fragment:A1,aomap_pars_fragment:C1,batching_pars_vertex:R1,batching_vertex:N1,begin_vertex:P1,beginnormal_vertex:L1,bsdfs:D1,iridescence_fragment:I1,bumpmap_pars_fragment:U1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:F1,clipping_planes_vertex:z1,color_fragment:B1,color_pars_fragment:j1,color_pars_vertex:H1,color_vertex:V1,common:G1,cube_uv_reflection_fragment:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:$1,displacementmap_vertex:Y1,emissivemap_fragment:q1,emissivemap_pars_fragment:K1,colorspace_fragment:Z1,colorspace_pars_fragment:J1,envmap_fragment:Q1,envmap_common_pars_fragment:eS,envmap_pars_fragment:tS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:fS,envmap_vertex:iS,fog_vertex:rS,fog_pars_vertex:sS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:uS,lights_lambert_pars_fragment:dS,lights_pars_begin:hS,lights_toon_fragment:pS,lights_toon_pars_fragment:mS,lights_phong_fragment:gS,lights_phong_pars_fragment:xS,lights_physical_fragment:vS,lights_physical_pars_fragment:_S,lights_fragment_begin:yS,lights_fragment_maps:SS,lights_fragment_end:MS,logdepthbuf_fragment:ES,logdepthbuf_pars_fragment:wS,logdepthbuf_pars_vertex:bS,logdepthbuf_vertex:TS,map_fragment:AS,map_pars_fragment:CS,map_particle_fragment:RS,map_particle_pars_fragment:NS,metalnessmap_fragment:PS,metalnessmap_pars_fragment:LS,morphinstance_vertex:DS,morphcolor_vertex:IS,morphnormal_vertex:US,morphtarget_pars_vertex:kS,morphtarget_vertex:OS,normal_fragment_begin:FS,normal_fragment_maps:zS,normal_pars_fragment:BS,normal_pars_vertex:jS,normal_vertex:HS,normalmap_pars_fragment:VS,clearcoat_normal_fragment_begin:GS,clearcoat_normal_fragment_maps:WS,clearcoat_pars_fragment:XS,iridescence_pars_fragment:$S,opaque_fragment:YS,packing:qS,premultiplied_alpha_fragment:KS,project_vertex:ZS,dithering_fragment:JS,dithering_pars_fragment:QS,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:rM,shadowmask_pars_fragment:sM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:dM,tonemapping_fragment:hM,tonemapping_pars_fragment:fM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:xM,uv_vertex:vM,worldpos_vertex:_M,background_vert:yM,background_frag:SM,backgroundCube_vert:MM,backgroundCube_frag:EM,cube_vert:wM,cube_frag:bM,depth_vert:TM,depth_frag:AM,distanceRGBA_vert:CM,distanceRGBA_frag:RM,equirect_vert:NM,equirect_frag:PM,linedashed_vert:LM,linedashed_frag:DM,meshbasic_vert:IM,meshbasic_frag:UM,meshlambert_vert:kM,meshlambert_frag:OM,meshmatcap_vert:FM,meshmatcap_frag:zM,meshnormal_vert:BM,meshnormal_frag:jM,meshphong_vert:HM,meshphong_frag:VM,meshphysical_vert:GM,meshphysical_frag:WM,meshtoon_vert:XM,meshtoon_frag:$M,points_vert:YM,points_frag:qM,shadow_vert:KM,shadow_frag:ZM,sprite_vert:JM,sprite_frag:QM},Ie={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Pi={basic:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Dn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Dn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Dn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Dn([Ie.points,Ie.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Dn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Dn([Ie.common,Ie.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Dn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Dn([Ie.sprite,Ie.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:Dn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:Dn([Ie.lights,Ie.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Pi.physical={uniforms:Dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Zl={r:0,b:0,g:0},ss=new Ui,eE=new Bt;function tE(r,e,t,s,o,l,d){const u=new _t(0);let f=l===!0?0:1,g,x,v=null,S=0,E=null;function y(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?t:e).get(P)),P}function T(L){let P=!1;const w=y(L);w===null?m(u,f):w&&w.isColor&&(m(w,1),P=!0);const D=r.xr.getEnvironmentBlendMode();D==="additive"?s.buffers.color.setClear(0,0,0,1,d):D==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(r.autoClear||P)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(L,P){const w=y(P);w&&(w.isCubeTexture||w.mapping===bc)?(x===void 0&&(x=new ht(new Gt(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:yo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(D,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),ss.copy(P.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),x.material.uniforms.envMap.value=w,x.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(eE.makeRotationFromEuler(ss)),x.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,(v!==w||S!==w.version||E!==r.toneMapping)&&(x.material.needsUpdate=!0,v=w,S=w.version,E=r.toneMapping),x.layers.enableAll(),L.unshift(x,x.geometry,x.material,0,0,null)):w&&w.isTexture&&(g===void 0&&(g=new ht(new Br(2,2),new zr({name:"BackgroundMaterial",uniforms:yo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=w,g.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,g.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),g.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||S!==w.version||E!==r.toneMapping)&&(g.material.needsUpdate=!0,v=w,S=w.version,E=r.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null))}function m(L,P){L.getRGB(Zl,Xg(r)),s.buffers.color.setClear(Zl.r,Zl.g,Zl.b,P,d)}return{getClearColor:function(){return u},setClearColor:function(L,P=1){u.set(L),f=P,m(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,m(u,f)},render:T,addToRenderList:M}}function nE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=S(null);let l=o,d=!1;function u(b,B,Z,$,ae){let F=!1;const ie=v($,Z,B);l!==ie&&(l=ie,g(l.object)),F=E(b,$,Z,ae),F&&y(b,$,Z,ae),ae!==null&&e.update(ae,r.ELEMENT_ARRAY_BUFFER),(F||d)&&(d=!1,w(b,B,Z,$),ae!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function f(){return r.createVertexArray()}function g(b){return r.bindVertexArray(b)}function x(b){return r.deleteVertexArray(b)}function v(b,B,Z){const $=Z.wireframe===!0;let ae=s[b.id];ae===void 0&&(ae={},s[b.id]=ae);let F=ae[B.id];F===void 0&&(F={},ae[B.id]=F);let ie=F[$];return ie===void 0&&(ie=S(f()),F[$]=ie),ie}function S(b){const B=[],Z=[],$=[];for(let ae=0;ae<t;ae++)B[ae]=0,Z[ae]=0,$[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Z,attributeDivisors:$,object:b,attributes:{},index:null}}function E(b,B,Z,$){const ae=l.attributes,F=B.attributes;let ie=0;const ce=Z.getAttributes();for(const H in ce)if(ce[H].location>=0){const le=ae[H];let j=F[H];if(j===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),le===void 0||le.attribute!==j||j&&le.data!==j.data)return!0;ie++}return l.attributesNum!==ie||l.index!==$}function y(b,B,Z,$){const ae={},F=B.attributes;let ie=0;const ce=Z.getAttributes();for(const H in ce)if(ce[H].location>=0){let le=F[H];le===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));const j={};j.attribute=le,le&&le.data&&(j.data=le.data),ae[H]=j,ie++}l.attributes=ae,l.attributesNum=ie,l.index=$}function T(){const b=l.newAttributes;for(let B=0,Z=b.length;B<Z;B++)b[B]=0}function M(b){m(b,0)}function m(b,B){const Z=l.newAttributes,$=l.enabledAttributes,ae=l.attributeDivisors;Z[b]=1,$[b]===0&&(r.enableVertexAttribArray(b),$[b]=1),ae[b]!==B&&(r.vertexAttribDivisor(b,B),ae[b]=B)}function L(){const b=l.newAttributes,B=l.enabledAttributes;for(let Z=0,$=B.length;Z<$;Z++)B[Z]!==b[Z]&&(r.disableVertexAttribArray(Z),B[Z]=0)}function P(b,B,Z,$,ae,F,ie){ie===!0?r.vertexAttribIPointer(b,B,Z,ae,F):r.vertexAttribPointer(b,B,Z,$,ae,F)}function w(b,B,Z,$){T();const ae=$.attributes,F=Z.getAttributes(),ie=B.defaultAttributeValues;for(const ce in F){const H=F[ce];if(H.location>=0){let de=ae[ce];if(de===void 0&&(ce==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),ce==="instanceColor"&&b.instanceColor&&(de=b.instanceColor)),de!==void 0){const le=de.normalized,j=de.itemSize,te=e.get(de);if(te===void 0)continue;const Re=te.buffer,J=te.type,he=te.bytesPerElement,ge=J===r.INT||J===r.UNSIGNED_INT||de.gpuType===Zh;if(de.isInterleavedBufferAttribute){const fe=de.data,Ce=fe.stride,be=de.offset;if(fe.isInstancedInterleavedBuffer){for(let Xe=0;Xe<H.locationSize;Xe++)m(H.location+Xe,fe.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Xe=0;Xe<H.locationSize;Xe++)M(H.location+Xe);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let Xe=0;Xe<H.locationSize;Xe++)P(H.location+Xe,j/H.locationSize,J,le,Ce*he,(be+j/H.locationSize*Xe)*he,ge)}else{if(de.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe,de.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let fe=0;fe<H.locationSize;fe++)M(H.location+fe);r.bindBuffer(r.ARRAY_BUFFER,Re);for(let fe=0;fe<H.locationSize;fe++)P(H.location+fe,j/H.locationSize,J,le,j*he,j/H.locationSize*fe*he,ge)}}else if(ie!==void 0){const le=ie[ce];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(H.location,le);break;case 3:r.vertexAttrib3fv(H.location,le);break;case 4:r.vertexAttrib4fv(H.location,le);break;default:r.vertexAttrib1fv(H.location,le)}}}}L()}function D(){U();for(const b in s){const B=s[b];for(const Z in B){const $=B[Z];for(const ae in $)x($[ae].object),delete $[ae];delete B[Z]}delete s[b]}}function I(b){if(s[b.id]===void 0)return;const B=s[b.id];for(const Z in B){const $=B[Z];for(const ae in $)x($[ae].object),delete $[ae];delete B[Z]}delete s[b.id]}function k(b){for(const B in s){const Z=s[B];if(Z[b.id]===void 0)continue;const $=Z[b.id];for(const ae in $)x($[ae].object),delete $[ae];delete Z[b.id]}}function U(){R(),d=!0,l!==o&&(l=o,g(l.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:U,resetDefaultState:R,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:k,initAttributes:T,enableAttribute:M,disableUnusedAttributes:L}}function iE(r,e,t){let s;function o(g){s=g}function l(g,x){r.drawArrays(s,g,x),t.update(x,s,1)}function d(g,x,v){v!==0&&(r.drawArraysInstanced(s,g,x,v),t.update(x,s,v))}function u(g,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,x,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,s,1)}function f(g,x,v,S){if(v===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<g.length;y++)d(g[y],x[y],S[y]);else{E.multiDrawArraysInstancedWEBGL(s,g,0,x,0,S,0,v);let y=0;for(let T=0;T<v;T++)y+=x[T]*S[T];t.update(y,s,1)}}this.setMode=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function rE(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(k){return!(k!==Mi&&s.convert(k)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(k){const U=k===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==sr&&s.convert(k)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==tr&&!U)}function f(k){if(k==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const x=f(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const v=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),L=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),P=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),D=y>0,I=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:d,textureTypeReadable:u,precision:g,logarithmicDepthBuffer:v,reverseDepthBuffer:S,maxTextures:E,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:M,maxAttributes:m,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:w,vertexTextures:D,maxSamples:I}}function sE(r){const e=this;let t=null,s=0,o=!1,l=!1;const d=new Dr,u=new pt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,S){const E=v.length!==0||S||s!==0||o;return o=S,s=v.length,E},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,S){t=x(v,S,0)},this.setState=function(v,S,E){const y=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,m=r.get(v);if(!o||y===null||y.length===0||l&&!M)l?x(null):g();else{const L=l?0:s,P=L*4;let w=m.clippingState||null;f.value=w,w=x(y,S,P,E);for(let D=0;D!==P;++D)w[D]=t[D];m.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=L}};function g(){f.value!==t&&(f.value=t,f.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(v,S,E,y){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=f.value,y!==!0||M===null){const m=E+T*4,L=S.matrixWorldInverse;u.getNormalMatrix(L),(M===null||M.length<m)&&(M=new Float32Array(m));for(let P=0,w=E;P!==T;++P,w+=4)d.copy(v[P]).applyMatrix4(L,u),d.normal.toArray(M,w),M[w+3]=d.constant}f.value=M,f.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function oE(r){let e=new WeakMap;function t(d,u){return u===ah?d.mapping=go:u===lh&&(d.mapping=xo),d}function s(d){if(d&&d.isTexture){const u=d.mapping;if(u===ah||u===lh)if(e.has(d)){const f=e.get(d).texture;return t(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const g=new x1(f.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",o),t(g.texture,d.mapping)}else return null}}return d}function o(d){const u=d.target;u.removeEventListener("dispose",o);const f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class Kg extends $g{constructor(e=-1,t=1,s=1,o=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,d=s+e,u=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,d=l+g*this.view.width,u-=x*this.view.offsetY,f=u-x*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,y0=[.125,.215,.35,.446,.526,.582],cs=20,kd=new Kg,S0=new _t;let Od=null,Fd=0,zd=0,Bd=!1;const as=(1+Math.sqrt(5))/2,to=1/as,M0=[new G(-as,to,0),new G(as,to,0),new G(-to,0,as),new G(to,0,as),new G(0,as,-to),new G(0,as,to),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class E0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,o=100){Od=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=T0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=b0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Od,Fd,zd),this._renderer.xr.enabled=Bd,e.scissorTest=!1,Jl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===go||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Od=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:ba,format:Mi,colorSpace:Eo,depthBuffer:!1},o=w0(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aE(l)),this._blurMaterial=lE(l,e,t)}return o}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,kd)}_sceneToCubeUV(e,t,s,o){const u=new li(90,1,t,s),f=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,v=x.autoClear,S=x.toneMapping;x.getClearColor(S0),x.toneMapping=Or,x.autoClear=!1;const E=new Di({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),y=new ht(new Gt,E);let T=!1;const M=e.background;M?M.isColor&&(E.color.copy(M),e.background=null,T=!0):(E.color.copy(S0),T=!0);for(let m=0;m<6;m++){const L=m%3;L===0?(u.up.set(0,f[m],0),u.lookAt(g[m],0,0)):L===1?(u.up.set(0,0,f[m]),u.lookAt(0,g[m],0)):(u.up.set(0,f[m],0),u.lookAt(0,0,g[m]));const P=this._cubeSize;Jl(o,L*P,m>2?P:0,P,P),x.setRenderTarget(o),T&&x.render(y,u),x.render(e,u)}y.geometry.dispose(),y.material.dispose(),x.toneMapping=S,x.autoClear=v,e.background=M}_textureToCubeUV(e,t){const s=this._renderer,o=e.mapping===go||e.mapping===xo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=T0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=b0());const l=o?this._cubemapMaterial:this._equirectMaterial,d=new ht(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const f=this._cubeSize;Jl(t,0,0,3*f,2*f),s.setRenderTarget(t),s.render(d,kd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=M0[(o-l-1)%M0.length];this._blur(e,l-1,l,d,u)}t.autoClear=s}_blur(e,t,s,o,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,t,s,o,"latitudinal",l),this._halfBlur(d,e,s,s,o,"longitudinal",l)}_halfBlur(e,t,s,o,l,d,u){const f=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,v=new ht(this._lodPlanes[o],g),S=g.uniforms,E=this._sizeLods[s]-1,y=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*cs-1),T=l/y,M=isFinite(l)?1+Math.floor(x*T):cs;M>cs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${cs}`);const m=[];let L=0;for(let k=0;k<cs;++k){const U=k/T,R=Math.exp(-U*U/2);m.push(R),k===0?L+=R:k<M&&(L+=2*R)}for(let k=0;k<m.length;k++)m[k]=m[k]/L;S.envMap.value=e.texture,S.samples.value=M,S.weights.value=m,S.latitudinal.value=d==="latitudinal",u&&(S.poleAxis.value=u);const{_lodMax:P}=this;S.dTheta.value=y,S.mipInt.value=P-s;const w=this._sizeLods[o],D=3*w*(o>P-ao?o-P+ao:0),I=4*(this._cubeSize-w);Jl(t,D,I,3*w,2*w),f.setRenderTarget(t),f.render(v,kd)}}function aE(r){const e=[],t=[],s=[];let o=r;const l=r-ao+1+y0.length;for(let d=0;d<l;d++){const u=Math.pow(2,o);t.push(u);let f=1/u;d>r-ao?f=y0[d-r+ao-1]:d===0&&(f=0),s.push(f);const g=1/(u-2),x=-g,v=1+g,S=[x,x,v,x,v,v,x,x,v,v,x,v],E=6,y=6,T=3,M=2,m=1,L=new Float32Array(T*y*E),P=new Float32Array(M*y*E),w=new Float32Array(m*y*E);for(let I=0;I<E;I++){const k=I%3*2/3-1,U=I>2?0:-1,R=[k,U,0,k+2/3,U,0,k+2/3,U+1,0,k,U,0,k+2/3,U+1,0,k,U+1,0];L.set(R,T*y*I),P.set(S,M*y*I);const b=[I,I,I,I,I,I];w.set(b,m*y*I)}const D=new An;D.setAttribute("position",new wi(L,T)),D.setAttribute("uv",new wi(P,M)),D.setAttribute("faceIndex",new wi(w,m)),e.push(D),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function w0(r,e,t){const s=new fs(r,e,t);return s.texture.mapping=bc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Jl(r,e,t,s,o){r.viewport.set(e,t,s,o),r.scissor.set(e,t,s,o)}function lE(r,e,t){const s=new Float32Array(cs),o=new G(0,1,0);return new zr({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:of(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function b0(){return new zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:kr,depthTest:!1,depthWrite:!1})}function T0(){return new zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function cE(r){let e=new WeakMap,t=null;function s(u){if(u&&u.isTexture){const f=u.mapping,g=f===ah||f===lh,x=f===go||f===xo;if(g||x){let v=e.get(u);const S=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==S)return t===null&&(t=new E0(r)),v=g?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const E=u.image;return g&&E&&E.height>0||x&&E&&o(E)?(t===null&&(t=new E0(r)),v=g?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",l),v.texture):null}}}return u}function o(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:d}}function uE(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let o;switch(s){case"WEBGL_depth_texture":o=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=r.getExtension(s)}return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&da("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function dE(r,e,t,s){const o={},l=new WeakMap;function d(v){const S=v.target;S.index!==null&&e.remove(S.index);for(const y in S.attributes)e.remove(S.attributes[y]);for(const y in S.morphAttributes){const T=S.morphAttributes[y];for(let M=0,m=T.length;M<m;M++)e.remove(T[M])}S.removeEventListener("dispose",d),delete o[S.id];const E=l.get(S);E&&(e.remove(E),l.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function u(v,S){return o[S.id]===!0||(S.addEventListener("dispose",d),o[S.id]=!0,t.memory.geometries++),S}function f(v){const S=v.attributes;for(const y in S)e.update(S[y],r.ARRAY_BUFFER);const E=v.morphAttributes;for(const y in E){const T=E[y];for(let M=0,m=T.length;M<m;M++)e.update(T[M],r.ARRAY_BUFFER)}}function g(v){const S=[],E=v.index,y=v.attributes.position;let T=0;if(E!==null){const L=E.array;T=E.version;for(let P=0,w=L.length;P<w;P+=3){const D=L[P+0],I=L[P+1],k=L[P+2];S.push(D,I,I,k,k,D)}}else if(y!==void 0){const L=y.array;T=y.version;for(let P=0,w=L.length/3-1;P<w;P+=3){const D=P+0,I=P+1,k=P+2;S.push(D,I,I,k,k,D)}}else return;const M=new(Bg(S)?Wg:Gg)(S,1);M.version=T;const m=l.get(v);m&&e.remove(m),l.set(v,M)}function x(v){const S=l.get(v);if(S){const E=v.index;E!==null&&S.version<E.version&&g(v)}else g(v);return l.get(v)}return{get:u,update:f,getWireframeAttribute:x}}function hE(r,e,t){let s;function o(S){s=S}let l,d;function u(S){l=S.type,d=S.bytesPerElement}function f(S,E){r.drawElements(s,E,l,S*d),t.update(E,s,1)}function g(S,E,y){y!==0&&(r.drawElementsInstanced(s,E,l,S*d,y),t.update(E,s,y))}function x(S,E,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,E,0,l,S,0,y);let M=0;for(let m=0;m<y;m++)M+=E[m];t.update(M,s,1)}function v(S,E,y,T){if(y===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let m=0;m<S.length;m++)g(S[m]/d,E[m],T[m]);else{M.multiDrawElementsInstancedWEBGL(s,E,0,l,S,0,T,0,y);let m=0;for(let L=0;L<y;L++)m+=E[L]*T[L];t.update(m,s,1)}}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=v}function fE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,d,u){switch(t.calls++,d){case r.TRIANGLES:t.triangles+=u*(l/3);break;case r.LINES:t.lines+=u*(l/2);break;case r.LINE_STRIP:t.lines+=u*(l-1);break;case r.LINE_LOOP:t.lines+=u*l;break;case r.POINTS:t.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function pE(r,e,t){const s=new WeakMap,o=new Jt;function l(d,u,f){const g=d.morphTargetInfluences,x=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=x!==void 0?x.length:0;let S=s.get(u);if(S===void 0||S.count!==v){let b=function(){U.dispose(),s.delete(u),u.removeEventListener("dispose",b)};var E=b;S!==void 0&&S.texture.dispose();const y=u.morphAttributes.position!==void 0,T=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,m=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],P=u.morphAttributes.color||[];let w=0;y===!0&&(w=1),T===!0&&(w=2),M===!0&&(w=3);let D=u.attributes.position.count*w,I=1;D>e.maxTextureSize&&(I=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const k=new Float32Array(D*I*4*v),U=new Hg(k,D,I,v);U.type=tr,U.needsUpdate=!0;const R=w*4;for(let B=0;B<v;B++){const Z=m[B],$=L[B],ae=P[B],F=D*I*4*B;for(let ie=0;ie<Z.count;ie++){const ce=ie*R;y===!0&&(o.fromBufferAttribute(Z,ie),k[F+ce+0]=o.x,k[F+ce+1]=o.y,k[F+ce+2]=o.z,k[F+ce+3]=0),T===!0&&(o.fromBufferAttribute($,ie),k[F+ce+4]=o.x,k[F+ce+5]=o.y,k[F+ce+6]=o.z,k[F+ce+7]=0),M===!0&&(o.fromBufferAttribute(ae,ie),k[F+ce+8]=o.x,k[F+ce+9]=o.y,k[F+ce+10]=o.z,k[F+ce+11]=ae.itemSize===4?o.w:1)}}S={count:v,texture:U,size:new Pe(D,I)},s.set(u,S),u.addEventListener("dispose",b)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",d.morphTexture,t);else{let y=0;for(let M=0;M<g.length;M++)y+=g[M];const T=u.morphTargetsRelative?1:1-y;f.getUniforms().setValue(r,"morphTargetBaseInfluence",T),f.getUniforms().setValue(r,"morphTargetInfluences",g)}f.getUniforms().setValue(r,"morphTargetsTexture",S.texture,t),f.getUniforms().setValue(r,"morphTargetsTextureSize",S.size)}return{update:l}}function mE(r,e,t,s){let o=new WeakMap;function l(f){const g=s.render.frame,x=f.geometry,v=e.get(f,x);if(o.get(v)!==g&&(e.update(v),o.set(v,g)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),o.get(f)!==g&&(t.update(f.instanceMatrix,r.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,r.ARRAY_BUFFER),o.set(f,g))),f.isSkinnedMesh){const S=f.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return v}function d(){o=new WeakMap}function u(f){const g=f.target;g.removeEventListener("dispose",u),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:d}}class Zg extends In{constructor(e,t,s,o,l,d,u,f,g,x=ho){if(x!==ho&&x!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&x===ho&&(s=hs),s===void 0&&x===_o&&(s=vo),super(null,o,l,d,u,f,x,s,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:Ei,this.minFilter=f!==void 0?f:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Jg=new In,A0=new Zg(1,1),Qg=new Hg,ex=new t1,tx=new Yg,C0=[],R0=[],N0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function wo(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=C0[o];if(l===void 0&&(l=new Float32Array(o),C0[o]=l),e!==0){s.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=t,r[d].toArray(l,u)}return l}function un(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function dn(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Rc(r,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function gE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function xE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2fv(this.addr,e),dn(t,e)}}function vE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;r.uniform3fv(this.addr,e),dn(t,e)}}function _E(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4fv(this.addr,e),dn(t,e)}}function yE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(un(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,s))return;L0.set(s),r.uniformMatrix2fv(this.addr,!1,L0),dn(t,s)}}function SE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(un(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,s))return;P0.set(s),r.uniformMatrix3fv(this.addr,!1,P0),dn(t,s)}}function ME(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(un(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,s))return;N0.set(s),r.uniformMatrix4fv(this.addr,!1,N0),dn(t,s)}}function EE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function wE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2iv(this.addr,e),dn(t,e)}}function bE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3iv(this.addr,e),dn(t,e)}}function TE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4iv(this.addr,e),dn(t,e)}}function AE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function CE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2uiv(this.addr,e),dn(t,e)}}function RE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3uiv(this.addr,e),dn(t,e)}}function NE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4uiv(this.addr,e),dn(t,e)}}function PE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?(A0.compareFunction=zg,l=A0):l=Jg,t.setTexture2D(e||l,o)}function LE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||ex,o)}function DE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTextureCube(e||tx,o)}function IE(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Qg,o)}function UE(r){switch(r){case 5126:return gE;case 35664:return xE;case 35665:return vE;case 35666:return _E;case 35674:return yE;case 35675:return SE;case 35676:return ME;case 5124:case 35670:return EE;case 35667:case 35671:return wE;case 35668:case 35672:return bE;case 35669:case 35673:return TE;case 5125:return AE;case 36294:return CE;case 36295:return RE;case 36296:return NE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return IE}}function kE(r,e){r.uniform1fv(this.addr,e)}function OE(r,e){const t=wo(e,this.size,2);r.uniform2fv(this.addr,t)}function FE(r,e){const t=wo(e,this.size,3);r.uniform3fv(this.addr,t)}function zE(r,e){const t=wo(e,this.size,4);r.uniform4fv(this.addr,t)}function BE(r,e){const t=wo(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function jE(r,e){const t=wo(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function HE(r,e){const t=wo(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function VE(r,e){r.uniform1iv(this.addr,e)}function GE(r,e){r.uniform2iv(this.addr,e)}function WE(r,e){r.uniform3iv(this.addr,e)}function XE(r,e){r.uniform4iv(this.addr,e)}function $E(r,e){r.uniform1uiv(this.addr,e)}function YE(r,e){r.uniform2uiv(this.addr,e)}function qE(r,e){r.uniform3uiv(this.addr,e)}function KE(r,e){r.uniform4uiv(this.addr,e)}function ZE(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);un(s,l)||(r.uniform1iv(this.addr,l),dn(s,l));for(let d=0;d!==o;++d)t.setTexture2D(e[d]||Jg,l[d])}function JE(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);un(s,l)||(r.uniform1iv(this.addr,l),dn(s,l));for(let d=0;d!==o;++d)t.setTexture3D(e[d]||ex,l[d])}function QE(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);un(s,l)||(r.uniform1iv(this.addr,l),dn(s,l));for(let d=0;d!==o;++d)t.setTextureCube(e[d]||tx,l[d])}function ew(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);un(s,l)||(r.uniform1iv(this.addr,l),dn(s,l));for(let d=0;d!==o;++d)t.setTexture2DArray(e[d]||Qg,l[d])}function tw(r){switch(r){case 5126:return kE;case 35664:return OE;case 35665:return FE;case 35666:return zE;case 35674:return BE;case 35675:return jE;case 35676:return HE;case 5124:case 35670:return VE;case 35667:case 35671:return GE;case 35668:case 35672:return WE;case 35669:case 35673:return XE;case 5125:return $E;case 36294:return YE;case 36295:return qE;case 36296:return KE;case 35678:case 36198:case 36298:case 36306:case 35682:return ZE;case 35679:case 36299:case 36307:return JE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return ew}}class nw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=UE(t.type)}}class iw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tw(t.type)}}class rw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,d=o.length;l!==d;++l){const u=o[l];u.setValue(e,t[u.id],s)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function D0(r,e){r.seq.push(e),r.map[e.id]=e}function sw(r,e,t){const s=r.name,o=s.length;for(jd.lastIndex=0;;){const l=jd.exec(s),d=jd.lastIndex;let u=l[1];const f=l[2]==="]",g=l[3];if(f&&(u=u|0),g===void 0||g==="["&&d+2===o){D0(t,g===void 0?new nw(u,r,e):new iw(u,r,e));break}else{let v=t.map[u];v===void 0&&(v=new rw(u),D0(t,v)),t=v}}}class mc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(t,o),d=e.getUniformLocation(t,l.name);sw(l,d,this)}}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,d=t.length;l!==d;++l){const u=t[l],f=s[u.id];f.needsUpdate!==!1&&u.setValue(e,f.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const d=e[o];d.id in t&&s.push(d)}return s}}function I0(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const ow=37297;let aw=0;function lw(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let d=o;d<l;d++){const u=d+1;s.push(`${u===e?">":" "} ${u}: ${t[d]}`)}return s.join(`
`)}const U0=new pt;function cw(r){At._getMatrix(U0,At.workingColorSpace,r);const e=`mat3( ${U0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(r)){case Tc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function k0(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),o=r.getShaderInfoLog(e).trim();if(s&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const d=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+lw(r.getShaderSource(e),d)}else return o}function uw(r,e){const t=cw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dw(r,e){let t;switch(e){case Cy:t="Linear";break;case Ry:t="Reinhard";break;case Ny:t="Cineon";break;case Tg:t="ACESFilmic";break;case Ly:t="AgX";break;case Dy:t="Neutral";break;case Py:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new G;function hw(){At.getLuminanceCoefficients(Ql);const r=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fw(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function pw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function mw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),d=l.name;let u=1;l.type===r.FLOAT_MAT2&&(u=2),l.type===r.FLOAT_MAT3&&(u=3),l.type===r.FLOAT_MAT4&&(u=4),t[d]={type:l.type,location:r.getAttribLocation(e,d),locationSize:u}}return t}function ha(r){return r!==""}function O0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gw=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(r){return r.replace(gw,vw)}const xw=new Map;function vw(r,e){let t=gt[e];if(t===void 0){const s=xw.get(e);if(s!==void 0)t=gt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}const _w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(r){return r.replace(_w,yw)}function yw(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function B0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Sw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===wg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function Mw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case go:case xo:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ew(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case xo:e="ENVMAP_MODE_REFRACTION";break}return e}function ww(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case bg:e="ENVMAP_BLENDING_MULTIPLY";break;case Ty:e="ENVMAP_BLENDING_MIX";break;case Ay:e="ENVMAP_BLENDING_ADD";break}return e}function bw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Tw(r,e,t,s){const o=r.getContext(),l=t.defines;let d=t.vertexShader,u=t.fragmentShader;const f=Sw(t),g=Mw(t),x=Ew(t),v=ww(t),S=bw(t),E=fw(t),y=pw(l),T=o.createProgram();let M,m,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ha).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(M=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[B0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+v:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Or?"#define TONE_MAPPING":"",t.toneMapping!==Or?gt.tonemapping_pars_fragment:"",t.toneMapping!==Or?dw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,uw("linearToOutputTexel",t.outputColorSpace),hw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),d=zh(d),d=O0(d,t),d=F0(d,t),u=zh(u),u=O0(u,t),u=F0(u,t),d=z0(d),u=z0(u),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const P=L+M+d,w=L+m+u,D=I0(o,o.VERTEX_SHADER,P),I=I0(o,o.FRAGMENT_SHADER,w);o.attachShader(T,D),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function k(B){if(r.debug.checkShaderErrors){const Z=o.getProgramInfoLog(T).trim(),$=o.getShaderInfoLog(D).trim(),ae=o.getShaderInfoLog(I).trim();let F=!0,ie=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(F=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,D,I);else{const ce=k0(o,D,"vertex"),H=k0(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+ce+`
`+H)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):($===""||ae==="")&&(ie=!1);ie&&(B.diagnostics={runnable:F,programLog:Z,vertexShader:{log:$,prefix:M},fragmentShader:{log:ae,prefix:m}})}o.deleteShader(D),o.deleteShader(I),U=new mc(o,T),R=mw(o,T)}let U;this.getUniforms=function(){return U===void 0&&k(this),U};let R;this.getAttributes=function(){return R===void 0&&k(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(T,ow)),b},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=I,this}let Aw=0;class Cw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(s),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new Rw(e),t.set(e,s)),s}}class Rw{constructor(e){this.id=Aw++,this.code=e,this.usedTimes=0}}function Nw(r,e,t,s,o,l,d){const u=new rf,f=new Cw,g=new Set,x=[],v=o.logarithmicDepthBuffer,S=o.vertexTextures;let E=o.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return g.add(R),R===0?"uv":`uv${R}`}function M(R,b,B,Z,$){const ae=Z.fog,F=$.geometry,ie=R.isMeshStandardMaterial?Z.environment:null,ce=(R.isMeshStandardMaterial?t:e).get(R.envMap||ie),H=ce&&ce.mapping===bc?ce.image.height:null,de=y[R.type];R.precision!==null&&(E=o.getMaxPrecision(R.precision),E!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",E,"instead."));const le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=le!==void 0?le.length:0;let te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let Re,J,he,ge;if(de){const bt=Pi[de];Re=bt.vertexShader,J=bt.fragmentShader}else Re=R.vertexShader,J=R.fragmentShader,f.update(R),he=f.getVertexShaderID(R),ge=f.getFragmentShaderID(R);const fe=r.getRenderTarget(),Ce=r.state.buffers.depth.getReversed(),be=$.isInstancedMesh===!0,Xe=$.isBatchedMesh===!0,wt=!!R.map,xt=!!R.matcap,Lt=!!ce,Y=!!R.aoMap,Kt=!!R.lightMap,mt=!!R.bumpMap,ft=!!R.normalMap,et=!!R.displacementMap,Dt=!!R.emissiveMap,Qe=!!R.metalnessMap,O=!!R.roughnessMap,C=R.anisotropy>0,ne=R.clearcoat>0,xe=R.dispersion>0,_e=R.iridescence>0,pe=R.sheen>0,Ye=R.transmission>0,Le=C&&!!R.anisotropyMap,ze=ne&&!!R.clearcoatMap,vt=ne&&!!R.clearcoatNormalMap,Me=ne&&!!R.clearcoatRoughnessMap,je=_e&&!!R.iridescenceMap,it=_e&&!!R.iridescenceThicknessMap,st=pe&&!!R.sheenColorMap,He=pe&&!!R.sheenRoughnessMap,yt=!!R.specularMap,ct=!!R.specularColorMap,Pt=!!R.specularIntensityMap,X=Ye&&!!R.transmissionMap,De=Ye&&!!R.thicknessMap,ue=!!R.gradientMap,me=!!R.alphaMap,ke=R.alphaTest>0,Ue=!!R.alphaHash,ut=!!R.extensions;let jt=Or;R.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(jt=r.toneMapping);const rn={shaderID:de,shaderType:R.type,shaderName:R.name,vertexShader:Re,fragmentShader:J,defines:R.defines,customVertexShaderID:he,customFragmentShaderID:ge,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:E,batching:Xe,batchingColor:Xe&&$._colorsTexture!==null,instancing:be,instancingColor:be&&$.instanceColor!==null,instancingMorph:be&&$.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:fe===null?r.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Eo,alphaToCoverage:!!R.alphaToCoverage,map:wt,matcap:xt,envMap:Lt,envMapMode:Lt&&ce.mapping,envMapCubeUVHeight:H,aoMap:Y,lightMap:Kt,bumpMap:mt,normalMap:ft,displacementMap:S&&et,emissiveMap:Dt,normalMapObjectSpace:ft&&R.normalMapType===Oy,normalMapTangentSpace:ft&&R.normalMapType===Fg,metalnessMap:Qe,roughnessMap:O,anisotropy:C,anisotropyMap:Le,clearcoat:ne,clearcoatMap:ze,clearcoatNormalMap:vt,clearcoatRoughnessMap:Me,dispersion:xe,iridescence:_e,iridescenceMap:je,iridescenceThicknessMap:it,sheen:pe,sheenColorMap:st,sheenRoughnessMap:He,specularMap:yt,specularColorMap:ct,specularIntensityMap:Pt,transmission:Ye,transmissionMap:X,thicknessMap:De,gradientMap:ue,opaque:R.transparent===!1&&R.blending===uo&&R.alphaToCoverage===!1,alphaMap:me,alphaTest:ke,alphaHash:Ue,combine:R.combine,mapUv:wt&&T(R.map.channel),aoMapUv:Y&&T(R.aoMap.channel),lightMapUv:Kt&&T(R.lightMap.channel),bumpMapUv:mt&&T(R.bumpMap.channel),normalMapUv:ft&&T(R.normalMap.channel),displacementMapUv:et&&T(R.displacementMap.channel),emissiveMapUv:Dt&&T(R.emissiveMap.channel),metalnessMapUv:Qe&&T(R.metalnessMap.channel),roughnessMapUv:O&&T(R.roughnessMap.channel),anisotropyMapUv:Le&&T(R.anisotropyMap.channel),clearcoatMapUv:ze&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:vt&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:it&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:st&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:He&&T(R.sheenRoughnessMap.channel),specularMapUv:yt&&T(R.specularMap.channel),specularColorMapUv:ct&&T(R.specularColorMap.channel),specularIntensityMapUv:Pt&&T(R.specularIntensityMap.channel),transmissionMapUv:X&&T(R.transmissionMap.channel),thicknessMapUv:De&&T(R.thicknessMap.channel),alphaMapUv:me&&T(R.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ft||C),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!F.attributes.uv&&(wt||me),fog:!!ae,useFog:R.fog===!0,fogExp2:!!ae&&ae.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ce,skinning:$.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:jt,decodeVideoTexture:wt&&R.map.isVideoTexture===!0&&At.getTransfer(R.map.colorSpace)===Ut,decodeVideoTextureEmissive:Dt&&R.emissiveMap.isVideoTexture===!0&&At.getTransfer(R.emissiveMap.colorSpace)===Ut,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Gn,flipSided:R.side===Wn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ut&&R.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&R.extensions.multiDraw===!0||Xe)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return rn.vertexUv1s=g.has(1),rn.vertexUv2s=g.has(2),rn.vertexUv3s=g.has(3),g.clear(),rn}function m(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const B in R.defines)b.push(B),b.push(R.defines[B]);return R.isRawShaderMaterial===!1&&(L(b,R),P(b,R),b.push(r.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function L(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function P(R,b){u.disableAll(),b.supportsVertexTextures&&u.enable(0),b.instancing&&u.enable(1),b.instancingColor&&u.enable(2),b.instancingMorph&&u.enable(3),b.matcap&&u.enable(4),b.envMap&&u.enable(5),b.normalMapObjectSpace&&u.enable(6),b.normalMapTangentSpace&&u.enable(7),b.clearcoat&&u.enable(8),b.iridescence&&u.enable(9),b.alphaTest&&u.enable(10),b.vertexColors&&u.enable(11),b.vertexAlphas&&u.enable(12),b.vertexUv1s&&u.enable(13),b.vertexUv2s&&u.enable(14),b.vertexUv3s&&u.enable(15),b.vertexTangents&&u.enable(16),b.anisotropy&&u.enable(17),b.alphaHash&&u.enable(18),b.batching&&u.enable(19),b.dispersion&&u.enable(20),b.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reverseDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),R.push(u.mask)}function w(R){const b=y[R.type];let B;if(b){const Z=Pi[b];B=f1.clone(Z.uniforms)}else B=R.uniforms;return B}function D(R,b){let B;for(let Z=0,$=x.length;Z<$;Z++){const ae=x[Z];if(ae.cacheKey===b){B=ae,++B.usedTimes;break}}return B===void 0&&(B=new Tw(r,b,R,l),x.push(B)),B}function I(R){if(--R.usedTimes===0){const b=x.indexOf(R);x[b]=x[x.length-1],x.pop(),R.destroy()}}function k(R){f.remove(R)}function U(){f.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:w,acquireProgram:D,releaseProgram:I,releaseShaderCache:k,programs:x,dispose:U}}function Pw(){let r=new WeakMap;function e(d){return r.has(d)}function t(d){let u=r.get(d);return u===void 0&&(u={},r.set(d,u)),u}function s(d){r.delete(d)}function o(d,u,f){r.get(d)[u]=f}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Lw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function j0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function H0(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function d(v,S,E,y,T,M){let m=r[e];return m===void 0?(m={id:v.id,object:v,geometry:S,material:E,groupOrder:y,renderOrder:v.renderOrder,z:T,group:M},r[e]=m):(m.id=v.id,m.object=v,m.geometry=S,m.material=E,m.groupOrder=y,m.renderOrder=v.renderOrder,m.z=T,m.group=M),e++,m}function u(v,S,E,y,T,M){const m=d(v,S,E,y,T,M);E.transmission>0?s.push(m):E.transparent===!0?o.push(m):t.push(m)}function f(v,S,E,y,T,M){const m=d(v,S,E,y,T,M);E.transmission>0?s.unshift(m):E.transparent===!0?o.unshift(m):t.unshift(m)}function g(v,S){t.length>1&&t.sort(v||Lw),s.length>1&&s.sort(S||j0),o.length>1&&o.sort(S||j0)}function x(){for(let v=e,S=r.length;v<S;v++){const E=r[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:u,unshift:f,finish:x,sort:g}}function Dw(){let r=new WeakMap;function e(s,o){const l=r.get(s);let d;return l===void 0?(d=new H0,r.set(s,[d])):o>=l.length?(d=new H0,l.push(d)):d=l[o],d}function t(){r=new WeakMap}return{get:e,dispose:t}}function Iw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new _t};break;case"SpotLight":t={position:new G,direction:new G,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function Uw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let kw=0;function Ow(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Fw(r){const e=new Iw,t=Uw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new G);const o=new G,l=new Bt,d=new Bt;function u(g){let x=0,v=0,S=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let E=0,y=0,T=0,M=0,m=0,L=0,P=0,w=0,D=0,I=0,k=0;g.sort(Ow);for(let R=0,b=g.length;R<b;R++){const B=g[R],Z=B.color,$=B.intensity,ae=B.distance,F=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)x+=Z.r*$,v+=Z.g*$,S+=Z.b*$;else if(B.isLightProbe){for(let ie=0;ie<9;ie++)s.probe[ie].addScaledVector(B.sh.coefficients[ie],$);k++}else if(B.isDirectionalLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ce=B.shadow,H=t.get(B);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,s.directionalShadow[E]=H,s.directionalShadowMap[E]=F,s.directionalShadowMatrix[E]=B.shadow.matrix,L++}s.directional[E]=ie,E++}else if(B.isSpotLight){const ie=e.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(Z).multiplyScalar($),ie.distance=ae,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,s.spot[T]=ie;const ce=B.shadow;if(B.map&&(s.spotLightMap[D]=B.map,D++,ce.updateMatrices(B),B.castShadow&&I++),s.spotLightMatrix[T]=ce.matrix,B.castShadow){const H=t.get(B);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,s.spotShadow[T]=H,s.spotShadowMap[T]=F,w++}T++}else if(B.isRectAreaLight){const ie=e.get(B);ie.color.copy(Z).multiplyScalar($),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),s.rectArea[M]=ie,M++}else if(B.isPointLight){const ie=e.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){const ce=B.shadow,H=t.get(B);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,H.shadowCameraNear=ce.camera.near,H.shadowCameraFar=ce.camera.far,s.pointShadow[y]=H,s.pointShadowMap[y]=F,s.pointShadowMatrix[y]=B.shadow.matrix,P++}s.point[y]=ie,y++}else if(B.isHemisphereLight){const ie=e.get(B);ie.skyColor.copy(B.color).multiplyScalar($),ie.groundColor.copy(B.groundColor).multiplyScalar($),s.hemi[m]=ie,m++}}M>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=v,s.ambient[2]=S;const U=s.hash;(U.directionalLength!==E||U.pointLength!==y||U.spotLength!==T||U.rectAreaLength!==M||U.hemiLength!==m||U.numDirectionalShadows!==L||U.numPointShadows!==P||U.numSpotShadows!==w||U.numSpotMaps!==D||U.numLightProbes!==k)&&(s.directional.length=E,s.spot.length=T,s.rectArea.length=M,s.point.length=y,s.hemi.length=m,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=w+D-I,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=k,U.directionalLength=E,U.pointLength=y,U.spotLength=T,U.rectAreaLength=M,U.hemiLength=m,U.numDirectionalShadows=L,U.numPointShadows=P,U.numSpotShadows=w,U.numSpotMaps=D,U.numLightProbes=k,s.version=kw++)}function f(g,x){let v=0,S=0,E=0,y=0,T=0;const M=x.matrixWorldInverse;for(let m=0,L=g.length;m<L;m++){const P=g[m];if(P.isDirectionalLight){const w=s.directional[v];w.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),v++}else if(P.isSpotLight){const w=s.spot[E];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),E++}else if(P.isRectAreaLight){const w=s.rectArea[y];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(M),d.identity(),l.copy(P.matrixWorld),l.premultiply(M),d.extractRotation(l),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),w.halfWidth.applyMatrix4(d),w.halfHeight.applyMatrix4(d),y++}else if(P.isPointLight){const w=s.point[S];w.position.setFromMatrixPosition(P.matrixWorld),w.position.applyMatrix4(M),S++}else if(P.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(P.matrixWorld),w.direction.transformDirection(M),T++}}}return{setup:u,setupView:f,state:s}}function V0(r){const e=new Fw(r),t=[],s=[];function o(x){g.camera=x,t.length=0,s.length=0}function l(x){t.push(x)}function d(x){s.push(x)}function u(){e.setup(t)}function f(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:d}}function zw(r){let e=new WeakMap;function t(o,l=0){const d=e.get(o);let u;return d===void 0?(u=new V0(r),e.set(o,[u])):l>=d.length?(u=new V0(r),d.push(u)):u=d[l],u}function s(){e=new WeakMap}return{get:t,dispose:s}}class Bw extends xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jw extends xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vw=`uniform sampler2D shadow_pass;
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
}`;function Gw(r,e,t){let s=new sf;const o=new Pe,l=new Pe,d=new Jt,u=new Bw({depthPacking:ky}),f=new jw,g={},x=t.maxTextureSize,v={[Fr]:Wn,[Wn]:Fr,[Gn]:Gn},S=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Hw,fragmentShader:Vw}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const y=new An;y.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new ht(y,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eg;let m=this.type;this.render=function(I,k,U){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const R=r.getRenderTarget(),b=r.getActiveCubeFace(),B=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(kr),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const $=m!==Qi&&this.type===Qi,ae=m===Qi&&this.type!==Qi;for(let F=0,ie=I.length;F<ie;F++){const ce=I[F],H=ce.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;o.copy(H.mapSize);const de=H.getFrameExtents();if(o.multiply(de),l.copy(H.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/de.x),o.x=l.x*de.x,H.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/de.y),o.y=l.y*de.y,H.mapSize.y=l.y)),H.map===null||$===!0||ae===!0){const j=this.type!==Qi?{minFilter:Ei,magFilter:Ei}:{};H.map!==null&&H.map.dispose(),H.map=new fs(o.x,o.y,j),H.map.texture.name=ce.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();const le=H.getViewportCount();for(let j=0;j<le;j++){const te=H.getViewport(j);d.set(l.x*te.x,l.y*te.y,l.x*te.z,l.y*te.w),Z.viewport(d),H.updateMatrices(ce,j),s=H.getFrustum(),w(k,U,H.camera,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Qi&&L(H,U),H.needsUpdate=!1}m=this.type,M.needsUpdate=!1,r.setRenderTarget(R,b,B)};function L(I,k){const U=e.update(T);S.defines.VSM_SAMPLES!==I.blurSamples&&(S.defines.VSM_SAMPLES=I.blurSamples,E.defines.VSM_SAMPLES=I.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new fs(o.x,o.y)),S.uniforms.shadow_pass.value=I.map.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(k,null,U,S,T,null),E.uniforms.shadow_pass.value=I.mapPass.texture,E.uniforms.resolution.value=I.mapSize,E.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(k,null,U,E,T,null)}function P(I,k,U,R){let b=null;const B=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(B!==void 0)b=B;else if(b=U.isPointLight===!0?f:u,r.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const Z=b.uuid,$=k.uuid;let ae=g[Z];ae===void 0&&(ae={},g[Z]=ae);let F=ae[$];F===void 0&&(F=b.clone(),ae[$]=F,k.addEventListener("dispose",D)),b=F}if(b.visible=k.visible,b.wireframe=k.wireframe,R===Qi?b.side=k.shadowSide!==null?k.shadowSide:k.side:b.side=k.shadowSide!==null?k.shadowSide:v[k.side],b.alphaMap=k.alphaMap,b.alphaTest=k.alphaTest,b.map=k.map,b.clipShadows=k.clipShadows,b.clippingPlanes=k.clippingPlanes,b.clipIntersection=k.clipIntersection,b.displacementMap=k.displacementMap,b.displacementScale=k.displacementScale,b.displacementBias=k.displacementBias,b.wireframeLinewidth=k.wireframeLinewidth,b.linewidth=k.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Z=r.properties.get(b);Z.light=U}return b}function w(I,k,U,R,b){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===Qi)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const $=e.update(I),ae=I.material;if(Array.isArray(ae)){const F=$.groups;for(let ie=0,ce=F.length;ie<ce;ie++){const H=F[ie],de=ae[H.materialIndex];if(de&&de.visible){const le=P(I,de,R,b);I.onBeforeShadow(r,I,k,U,$,le,H),r.renderBufferDirect(U,null,$,le,I,H),I.onAfterShadow(r,I,k,U,$,le,H)}}}else if(ae.visible){const F=P(I,ae,R,b);I.onBeforeShadow(r,I,k,U,$,F,null),r.renderBufferDirect(U,null,$,F,I,null),I.onAfterShadow(r,I,k,U,$,F,null)}}const Z=I.children;for(let $=0,ae=Z.length;$<ae;$++)w(Z[$],k,U,R,b)}function D(I){I.target.removeEventListener("dispose",D);for(const U in g){const R=g[U],b=I.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const Ww={[eh]:th,[nh]:sh,[ih]:oh,[mo]:rh,[th]:eh,[sh]:nh,[oh]:ih,[rh]:mo};function Xw(r,e){function t(){let X=!1;const De=new Jt;let ue=null;const me=new Jt(0,0,0,0);return{setMask:function(ke){ue!==ke&&!X&&(r.colorMask(ke,ke,ke,ke),ue=ke)},setLocked:function(ke){X=ke},setClear:function(ke,Ue,ut,jt,rn){rn===!0&&(ke*=jt,Ue*=jt,ut*=jt),De.set(ke,Ue,ut,jt),me.equals(De)===!1&&(r.clearColor(ke,Ue,ut,jt),me.copy(De))},reset:function(){X=!1,ue=null,me.set(-1,0,0,0)}}}function s(){let X=!1,De=!1,ue=null,me=null,ke=null;return{setReversed:function(Ue){if(De!==Ue){const ut=e.get("EXT_clip_control");De?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const jt=ke;ke=null,this.setClear(jt)}De=Ue},getReversed:function(){return De},setTest:function(Ue){Ue?fe(r.DEPTH_TEST):Ce(r.DEPTH_TEST)},setMask:function(Ue){ue!==Ue&&!X&&(r.depthMask(Ue),ue=Ue)},setFunc:function(Ue){if(De&&(Ue=Ww[Ue]),me!==Ue){switch(Ue){case eh:r.depthFunc(r.NEVER);break;case th:r.depthFunc(r.ALWAYS);break;case nh:r.depthFunc(r.LESS);break;case mo:r.depthFunc(r.LEQUAL);break;case ih:r.depthFunc(r.EQUAL);break;case rh:r.depthFunc(r.GEQUAL);break;case sh:r.depthFunc(r.GREATER);break;case oh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}me=Ue}},setLocked:function(Ue){X=Ue},setClear:function(Ue){ke!==Ue&&(De&&(Ue=1-Ue),r.clearDepth(Ue),ke=Ue)},reset:function(){X=!1,ue=null,me=null,ke=null,De=!1}}}function o(){let X=!1,De=null,ue=null,me=null,ke=null,Ue=null,ut=null,jt=null,rn=null;return{setTest:function(bt){X||(bt?fe(r.STENCIL_TEST):Ce(r.STENCIL_TEST))},setMask:function(bt){De!==bt&&!X&&(r.stencilMask(bt),De=bt)},setFunc:function(bt,Un,Cn){(ue!==bt||me!==Un||ke!==Cn)&&(r.stencilFunc(bt,Un,Cn),ue=bt,me=Un,ke=Cn)},setOp:function(bt,Un,Cn){(Ue!==bt||ut!==Un||jt!==Cn)&&(r.stencilOp(bt,Un,Cn),Ue=bt,ut=Un,jt=Cn)},setLocked:function(bt){X=bt},setClear:function(bt){rn!==bt&&(r.clearStencil(bt),rn=bt)},reset:function(){X=!1,De=null,ue=null,me=null,ke=null,Ue=null,ut=null,jt=null,rn=null}}}const l=new t,d=new s,u=new o,f=new WeakMap,g=new WeakMap;let x={},v={},S=new WeakMap,E=[],y=null,T=!1,M=null,m=null,L=null,P=null,w=null,D=null,I=null,k=new _t(0,0,0),U=0,R=!1,b=null,B=null,Z=null,$=null,ae=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,ce=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(H)[1]),ie=ce>=1):H.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ie=ce>=2);let de=null,le={};const j=r.getParameter(r.SCISSOR_BOX),te=r.getParameter(r.VIEWPORT),Re=new Jt().fromArray(j),J=new Jt().fromArray(te);function he(X,De,ue,me){const ke=new Uint8Array(4),Ue=r.createTexture();r.bindTexture(X,Ue),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ut=0;ut<ue;ut++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(De,0,r.RGBA,1,1,me,0,r.RGBA,r.UNSIGNED_BYTE,ke):r.texImage2D(De+ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ke);return Ue}const ge={};ge[r.TEXTURE_2D]=he(r.TEXTURE_2D,r.TEXTURE_2D,1),ge[r.TEXTURE_CUBE_MAP]=he(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[r.TEXTURE_2D_ARRAY]=he(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ge[r.TEXTURE_3D]=he(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),fe(r.DEPTH_TEST),d.setFunc(mo),mt(!1),ft(Ym),fe(r.CULL_FACE),Y(kr);function fe(X){x[X]!==!0&&(r.enable(X),x[X]=!0)}function Ce(X){x[X]!==!1&&(r.disable(X),x[X]=!1)}function be(X,De){return v[X]!==De?(r.bindFramebuffer(X,De),v[X]=De,X===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=De),X===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=De),!0):!1}function Xe(X,De){let ue=E,me=!1;if(X){ue=S.get(De),ue===void 0&&(ue=[],S.set(De,ue));const ke=X.textures;if(ue.length!==ke.length||ue[0]!==r.COLOR_ATTACHMENT0){for(let Ue=0,ut=ke.length;Ue<ut;Ue++)ue[Ue]=r.COLOR_ATTACHMENT0+Ue;ue.length=ke.length,me=!0}}else ue[0]!==r.BACK&&(ue[0]=r.BACK,me=!0);me&&r.drawBuffers(ue)}function wt(X){return y!==X?(r.useProgram(X),y=X,!0):!1}const xt={[ls]:r.FUNC_ADD,[cy]:r.FUNC_SUBTRACT,[uy]:r.FUNC_REVERSE_SUBTRACT};xt[dy]=r.MIN,xt[hy]=r.MAX;const Lt={[fy]:r.ZERO,[py]:r.ONE,[my]:r.SRC_COLOR,[Jd]:r.SRC_ALPHA,[Sy]:r.SRC_ALPHA_SATURATE,[_y]:r.DST_COLOR,[xy]:r.DST_ALPHA,[gy]:r.ONE_MINUS_SRC_COLOR,[Qd]:r.ONE_MINUS_SRC_ALPHA,[yy]:r.ONE_MINUS_DST_COLOR,[vy]:r.ONE_MINUS_DST_ALPHA,[My]:r.CONSTANT_COLOR,[Ey]:r.ONE_MINUS_CONSTANT_COLOR,[wy]:r.CONSTANT_ALPHA,[by]:r.ONE_MINUS_CONSTANT_ALPHA};function Y(X,De,ue,me,ke,Ue,ut,jt,rn,bt){if(X===kr){T===!0&&(Ce(r.BLEND),T=!1);return}if(T===!1&&(fe(r.BLEND),T=!0),X!==ly){if(X!==M||bt!==R){if((m!==ls||w!==ls)&&(r.blendEquation(r.FUNC_ADD),m=ls,w=ls),bt)switch(X){case uo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qm:r.blendFunc(r.ONE,r.ONE);break;case Km:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case uo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case qm:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Km:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}L=null,P=null,D=null,I=null,k.set(0,0,0),U=0,M=X,R=bt}return}ke=ke||De,Ue=Ue||ue,ut=ut||me,(De!==m||ke!==w)&&(r.blendEquationSeparate(xt[De],xt[ke]),m=De,w=ke),(ue!==L||me!==P||Ue!==D||ut!==I)&&(r.blendFuncSeparate(Lt[ue],Lt[me],Lt[Ue],Lt[ut]),L=ue,P=me,D=Ue,I=ut),(jt.equals(k)===!1||rn!==U)&&(r.blendColor(jt.r,jt.g,jt.b,rn),k.copy(jt),U=rn),M=X,R=!1}function Kt(X,De){X.side===Gn?Ce(r.CULL_FACE):fe(r.CULL_FACE);let ue=X.side===Wn;De&&(ue=!ue),mt(ue),X.blending===uo&&X.transparent===!1?Y(kr):Y(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),l.setMask(X.colorWrite);const me=X.stencilWrite;u.setTest(me),me&&(u.setMask(X.stencilWriteMask),u.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),u.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Dt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?fe(r.SAMPLE_ALPHA_TO_COVERAGE):Ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function mt(X){b!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),b=X)}function ft(X){X!==oy?(fe(r.CULL_FACE),X!==B&&(X===Ym?r.cullFace(r.BACK):X===ay?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ce(r.CULL_FACE),B=X}function et(X){X!==Z&&(ie&&r.lineWidth(X),Z=X)}function Dt(X,De,ue){X?(fe(r.POLYGON_OFFSET_FILL),($!==De||ae!==ue)&&(r.polygonOffset(De,ue),$=De,ae=ue)):Ce(r.POLYGON_OFFSET_FILL)}function Qe(X){X?fe(r.SCISSOR_TEST):Ce(r.SCISSOR_TEST)}function O(X){X===void 0&&(X=r.TEXTURE0+F-1),de!==X&&(r.activeTexture(X),de=X)}function C(X,De,ue){ue===void 0&&(de===null?ue=r.TEXTURE0+F-1:ue=de);let me=le[ue];me===void 0&&(me={type:void 0,texture:void 0},le[ue]=me),(me.type!==X||me.texture!==De)&&(de!==ue&&(r.activeTexture(ue),de=ue),r.bindTexture(X,De||ge[X]),me.type=X,me.texture=De)}function ne(){const X=le[de];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function xe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function _e(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ye(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ze(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function je(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(X){Re.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),Re.copy(X))}function He(X){J.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function yt(X,De){let ue=g.get(De);ue===void 0&&(ue=new WeakMap,g.set(De,ue));let me=ue.get(X);me===void 0&&(me=r.getUniformBlockIndex(De,X.name),ue.set(X,me))}function ct(X,De){const me=g.get(De).get(X);f.get(De)!==me&&(r.uniformBlockBinding(De,me,X.__bindingPointIndex),f.set(De,me))}function Pt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),d.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),x={},de=null,le={},v={},S=new WeakMap,E=[],y=null,T=!1,M=null,m=null,L=null,P=null,w=null,D=null,I=null,k=new _t(0,0,0),U=0,R=!1,b=null,B=null,Z=null,$=null,ae=null,Re.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:fe,disable:Ce,bindFramebuffer:be,drawBuffers:Xe,useProgram:wt,setBlending:Y,setMaterial:Kt,setFlipSided:mt,setCullFace:ft,setLineWidth:et,setPolygonOffset:Dt,setScissorTest:Qe,activeTexture:O,bindTexture:C,unbindTexture:ne,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:je,texImage3D:it,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:vt,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:Ye,compressedTexSubImage2D:Le,compressedTexSubImage3D:ze,scissor:st,viewport:He,reset:Pt}}function G0(r,e,t,s){const o=$w(s);switch(t){case Pg:return r*e;case Dg:return r*e;case Ig:return r*e*2;case Ug:return r*e/o.components*o.byteLength;case ef:return r*e/o.components*o.byteLength;case kg:return r*e*2/o.components*o.byteLength;case tf:return r*e*2/o.components*o.byteLength;case Lg:return r*e*3/o.components*o.byteLength;case Mi:return r*e*4/o.components*o.byteLength;case nf:return r*e*4/o.components*o.byteLength;case cc:case uc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dc:case hc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hh:case ph:return Math.max(r,16)*Math.max(e,8)/4;case dh:case fh:return Math.max(r,8)*Math.max(e,8)/2;case mh:case gh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case xh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case fc:case Lh:case Dh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Og:case Ih:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Uh:case kh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $w(r){switch(r){case sr:case Cg:return{byteLength:1,components:1};case Sa:case Rg:case ba:return{byteLength:2,components:1};case Jh:case Qh:return{byteLength:2,components:4};case hs:case Zh:case tr:return{byteLength:4,components:1};case Ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Yw(r,e,t,s,o,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Pe,x=new WeakMap;let v;const S=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,C){return E?new OffscreenCanvas(O,C):_c("canvas")}function T(O,C,ne){let xe=1;const _e=Qe(O);if((_e.width>ne||_e.height>ne)&&(xe=ne/Math.max(_e.width,_e.height)),xe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const pe=Math.floor(xe*_e.width),Ye=Math.floor(xe*_e.height);v===void 0&&(v=y(pe,Ye));const Le=C?y(pe,Ye):v;return Le.width=pe,Le.height=Ye,Le.getContext("2d").drawImage(O,0,0,pe,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Ye+")."),Le}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),O;return O}function M(O){return O.generateMipmaps}function m(O){r.generateMipmap(O)}function L(O){return O.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?r.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function P(O,C,ne,xe,_e=!1){if(O!==null){if(r[O]!==void 0)return r[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let pe=C;if(C===r.RED&&(ne===r.FLOAT&&(pe=r.R32F),ne===r.HALF_FLOAT&&(pe=r.R16F),ne===r.UNSIGNED_BYTE&&(pe=r.R8)),C===r.RED_INTEGER&&(ne===r.UNSIGNED_BYTE&&(pe=r.R8UI),ne===r.UNSIGNED_SHORT&&(pe=r.R16UI),ne===r.UNSIGNED_INT&&(pe=r.R32UI),ne===r.BYTE&&(pe=r.R8I),ne===r.SHORT&&(pe=r.R16I),ne===r.INT&&(pe=r.R32I)),C===r.RG&&(ne===r.FLOAT&&(pe=r.RG32F),ne===r.HALF_FLOAT&&(pe=r.RG16F),ne===r.UNSIGNED_BYTE&&(pe=r.RG8)),C===r.RG_INTEGER&&(ne===r.UNSIGNED_BYTE&&(pe=r.RG8UI),ne===r.UNSIGNED_SHORT&&(pe=r.RG16UI),ne===r.UNSIGNED_INT&&(pe=r.RG32UI),ne===r.BYTE&&(pe=r.RG8I),ne===r.SHORT&&(pe=r.RG16I),ne===r.INT&&(pe=r.RG32I)),C===r.RGB_INTEGER&&(ne===r.UNSIGNED_BYTE&&(pe=r.RGB8UI),ne===r.UNSIGNED_SHORT&&(pe=r.RGB16UI),ne===r.UNSIGNED_INT&&(pe=r.RGB32UI),ne===r.BYTE&&(pe=r.RGB8I),ne===r.SHORT&&(pe=r.RGB16I),ne===r.INT&&(pe=r.RGB32I)),C===r.RGBA_INTEGER&&(ne===r.UNSIGNED_BYTE&&(pe=r.RGBA8UI),ne===r.UNSIGNED_SHORT&&(pe=r.RGBA16UI),ne===r.UNSIGNED_INT&&(pe=r.RGBA32UI),ne===r.BYTE&&(pe=r.RGBA8I),ne===r.SHORT&&(pe=r.RGBA16I),ne===r.INT&&(pe=r.RGBA32I)),C===r.RGB&&ne===r.UNSIGNED_INT_5_9_9_9_REV&&(pe=r.RGB9_E5),C===r.RGBA){const Ye=_e?Tc:At.getTransfer(xe);ne===r.FLOAT&&(pe=r.RGBA32F),ne===r.HALF_FLOAT&&(pe=r.RGBA16F),ne===r.UNSIGNED_BYTE&&(pe=Ye===Ut?r.SRGB8_ALPHA8:r.RGBA8),ne===r.UNSIGNED_SHORT_4_4_4_4&&(pe=r.RGBA4),ne===r.UNSIGNED_SHORT_5_5_5_1&&(pe=r.RGB5_A1)}return(pe===r.R16F||pe===r.R32F||pe===r.RG16F||pe===r.RG32F||pe===r.RGBA16F||pe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function w(O,C){let ne;return O?C===null||C===hs||C===vo?ne=r.DEPTH24_STENCIL8:C===tr?ne=r.DEPTH32F_STENCIL8:C===Sa&&(ne=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===hs||C===vo?ne=r.DEPTH_COMPONENT24:C===tr?ne=r.DEPTH_COMPONENT32F:C===Sa&&(ne=r.DEPTH_COMPONENT16),ne}function D(O,C){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ei&&O.minFilter!==Ii?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function I(O){const C=O.target;C.removeEventListener("dispose",I),U(C),C.isVideoTexture&&x.delete(C)}function k(O){const C=O.target;C.removeEventListener("dispose",k),b(C)}function U(O){const C=s.get(O);if(C.__webglInit===void 0)return;const ne=O.source,xe=S.get(ne);if(xe){const _e=xe[C.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&R(O),Object.keys(xe).length===0&&S.delete(ne)}s.remove(O)}function R(O){const C=s.get(O);r.deleteTexture(C.__webglTexture);const ne=O.source,xe=S.get(ne);delete xe[C.__cacheKey],d.memory.textures--}function b(O){const C=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(C.__webglFramebuffer[xe]))for(let _e=0;_e<C.__webglFramebuffer[xe].length;_e++)r.deleteFramebuffer(C.__webglFramebuffer[xe][_e]);else r.deleteFramebuffer(C.__webglFramebuffer[xe]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[xe])}else{if(Array.isArray(C.__webglFramebuffer))for(let xe=0;xe<C.__webglFramebuffer.length;xe++)r.deleteFramebuffer(C.__webglFramebuffer[xe]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let xe=0;xe<C.__webglColorRenderbuffer.length;xe++)C.__webglColorRenderbuffer[xe]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[xe]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ne=O.textures;for(let xe=0,_e=ne.length;xe<_e;xe++){const pe=s.get(ne[xe]);pe.__webglTexture&&(r.deleteTexture(pe.__webglTexture),d.memory.textures--),s.remove(ne[xe])}s.remove(O)}let B=0;function Z(){B=0}function $(){const O=B;return O>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+o.maxTextures),B+=1,O}function ae(O){const C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function F(O,C){const ne=s.get(O);if(O.isVideoTexture&&et(O),O.isRenderTargetTexture===!1&&O.version>0&&ne.__version!==O.version){const xe=O.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(ne,O,C);return}}t.bindTexture(r.TEXTURE_2D,ne.__webglTexture,r.TEXTURE0+C)}function ie(O,C){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){J(ne,O,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ne.__webglTexture,r.TEXTURE0+C)}function ce(O,C){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){J(ne,O,C);return}t.bindTexture(r.TEXTURE_3D,ne.__webglTexture,r.TEXTURE0+C)}function H(O,C){const ne=s.get(O);if(O.version>0&&ne.__version!==O.version){he(ne,O,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture,r.TEXTURE0+C)}const de={[ch]:r.REPEAT,[us]:r.CLAMP_TO_EDGE,[uh]:r.MIRRORED_REPEAT},le={[Ei]:r.NEAREST,[Iy]:r.NEAREST_MIPMAP_NEAREST,[Dl]:r.NEAREST_MIPMAP_LINEAR,[Ii]:r.LINEAR,[pd]:r.LINEAR_MIPMAP_NEAREST,[ds]:r.LINEAR_MIPMAP_LINEAR},j={[Fy]:r.NEVER,[Gy]:r.ALWAYS,[zy]:r.LESS,[zg]:r.LEQUAL,[By]:r.EQUAL,[Vy]:r.GEQUAL,[jy]:r.GREATER,[Hy]:r.NOTEQUAL};function te(O,C){if(C.type===tr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ii||C.magFilter===pd||C.magFilter===Dl||C.magFilter===ds||C.minFilter===Ii||C.minFilter===pd||C.minFilter===Dl||C.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(O,r.TEXTURE_WRAP_S,de[C.wrapS]),r.texParameteri(O,r.TEXTURE_WRAP_T,de[C.wrapT]),(O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY)&&r.texParameteri(O,r.TEXTURE_WRAP_R,de[C.wrapR]),r.texParameteri(O,r.TEXTURE_MAG_FILTER,le[C.magFilter]),r.texParameteri(O,r.TEXTURE_MIN_FILTER,le[C.minFilter]),C.compareFunction&&(r.texParameteri(O,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(O,r.TEXTURE_COMPARE_FUNC,j[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ei||C.minFilter!==Dl&&C.minFilter!==ds||C.type===tr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");r.texParameterf(O,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,o.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function Re(O,C){let ne=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",I));const xe=C.source;let _e=S.get(xe);_e===void 0&&(_e={},S.set(xe,_e));const pe=ae(C);if(pe!==O.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:r.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),_e[pe].usedTimes++;const Ye=_e[O.__cacheKey];Ye!==void 0&&(_e[O.__cacheKey].usedTimes--,Ye.usedTimes===0&&R(C)),O.__cacheKey=pe,O.__webglTexture=_e[pe].texture}return ne}function J(O,C,ne){let xe=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xe=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xe=r.TEXTURE_3D);const _e=Re(O,C),pe=C.source;t.bindTexture(xe,O.__webglTexture,r.TEXTURE0+ne);const Ye=s.get(pe);if(pe.version!==Ye.__version||_e===!0){t.activeTexture(r.TEXTURE0+ne);const Le=At.getPrimaries(At.workingColorSpace),ze=C.colorSpace===Ir?null:At.getPrimaries(C.colorSpace),vt=C.colorSpace===Ir||Le===ze?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Me=T(C.image,!1,o.maxTextureSize);Me=Dt(C,Me);const je=l.convert(C.format,C.colorSpace),it=l.convert(C.type);let st=P(C.internalFormat,je,it,C.colorSpace,C.isVideoTexture);te(xe,C);let He;const yt=C.mipmaps,ct=C.isVideoTexture!==!0,Pt=Ye.__version===void 0||_e===!0,X=pe.dataReady,De=D(C,Me);if(C.isDepthTexture)st=w(C.format===_o,C.type),Pt&&(ct?t.texStorage2D(r.TEXTURE_2D,1,st,Me.width,Me.height):t.texImage2D(r.TEXTURE_2D,0,st,Me.width,Me.height,0,je,it,null));else if(C.isDataTexture)if(yt.length>0){ct&&Pt&&t.texStorage2D(r.TEXTURE_2D,De,st,yt[0].width,yt[0].height);for(let ue=0,me=yt.length;ue<me;ue++)He=yt[ue],ct?X&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,He.width,He.height,je,it,He.data):t.texImage2D(r.TEXTURE_2D,ue,st,He.width,He.height,0,je,it,He.data);C.generateMipmaps=!1}else ct?(Pt&&t.texStorage2D(r.TEXTURE_2D,De,st,Me.width,Me.height),X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me.width,Me.height,je,it,Me.data)):t.texImage2D(r.TEXTURE_2D,0,st,Me.width,Me.height,0,je,it,Me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ct&&Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,st,yt[0].width,yt[0].height,Me.depth);for(let ue=0,me=yt.length;ue<me;ue++)if(He=yt[ue],C.format!==Mi)if(je!==null)if(ct){if(X)if(C.layerUpdates.size>0){const ke=G0(He.width,He.height,C.format,C.type);for(const Ue of C.layerUpdates){const ut=He.data.subarray(Ue*ke/He.data.BYTES_PER_ELEMENT,(Ue+1)*ke/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,Ue,He.width,He.height,1,je,ut)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,Me.depth,je,He.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ue,st,He.width,He.height,Me.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?X&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,Me.depth,je,it,He.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ue,st,He.width,He.height,Me.depth,0,je,it,He.data)}else{ct&&Pt&&t.texStorage2D(r.TEXTURE_2D,De,st,yt[0].width,yt[0].height);for(let ue=0,me=yt.length;ue<me;ue++)He=yt[ue],C.format!==Mi?je!==null?ct?X&&t.compressedTexSubImage2D(r.TEXTURE_2D,ue,0,0,He.width,He.height,je,He.data):t.compressedTexImage2D(r.TEXTURE_2D,ue,st,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?X&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,He.width,He.height,je,it,He.data):t.texImage2D(r.TEXTURE_2D,ue,st,He.width,He.height,0,je,it,He.data)}else if(C.isDataArrayTexture)if(ct){if(Pt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,De,st,Me.width,Me.height,Me.depth),X)if(C.layerUpdates.size>0){const ue=G0(Me.width,Me.height,C.format,C.type);for(const me of C.layerUpdates){const ke=Me.data.subarray(me*ue/Me.data.BYTES_PER_ELEMENT,(me+1)*ue/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,je,it,ke)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,je,it,Me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,st,Me.width,Me.height,Me.depth,0,je,it,Me.data);else if(C.isData3DTexture)ct?(Pt&&t.texStorage3D(r.TEXTURE_3D,De,st,Me.width,Me.height,Me.depth),X&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,je,it,Me.data)):t.texImage3D(r.TEXTURE_3D,0,st,Me.width,Me.height,Me.depth,0,je,it,Me.data);else if(C.isFramebufferTexture){if(Pt)if(ct)t.texStorage2D(r.TEXTURE_2D,De,st,Me.width,Me.height);else{let ue=Me.width,me=Me.height;for(let ke=0;ke<De;ke++)t.texImage2D(r.TEXTURE_2D,ke,st,ue,me,0,je,it,null),ue>>=1,me>>=1}}else if(yt.length>0){if(ct&&Pt){const ue=Qe(yt[0]);t.texStorage2D(r.TEXTURE_2D,De,st,ue.width,ue.height)}for(let ue=0,me=yt.length;ue<me;ue++)He=yt[ue],ct?X&&t.texSubImage2D(r.TEXTURE_2D,ue,0,0,je,it,He):t.texImage2D(r.TEXTURE_2D,ue,st,je,it,He);C.generateMipmaps=!1}else if(ct){if(Pt){const ue=Qe(Me);t.texStorage2D(r.TEXTURE_2D,De,st,ue.width,ue.height)}X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,je,it,Me)}else t.texImage2D(r.TEXTURE_2D,0,st,je,it,Me);M(C)&&m(xe),Ye.__version=pe.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function he(O,C,ne){if(C.image.length!==6)return;const xe=Re(O,C),_e=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+ne);const pe=s.get(_e);if(_e.version!==pe.__version||xe===!0){t.activeTexture(r.TEXTURE0+ne);const Ye=At.getPrimaries(At.workingColorSpace),Le=C.colorSpace===Ir?null:At.getPrimaries(C.colorSpace),ze=C.colorSpace===Ir||Ye===Le?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);const vt=C.isCompressedTexture||C.image[0].isCompressedTexture,Me=C.image[0]&&C.image[0].isDataTexture,je=[];for(let me=0;me<6;me++)!vt&&!Me?je[me]=T(C.image[me],!0,o.maxCubemapSize):je[me]=Me?C.image[me].image:C.image[me],je[me]=Dt(C,je[me]);const it=je[0],st=l.convert(C.format,C.colorSpace),He=l.convert(C.type),yt=P(C.internalFormat,st,He,C.colorSpace),ct=C.isVideoTexture!==!0,Pt=pe.__version===void 0||xe===!0,X=_e.dataReady;let De=D(C,it);te(r.TEXTURE_CUBE_MAP,C);let ue;if(vt){ct&&Pt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,De,yt,it.width,it.height);for(let me=0;me<6;me++){ue=je[me].mipmaps;for(let ke=0;ke<ue.length;ke++){const Ue=ue[ke];C.format!==Mi?st!==null?ct?X&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ue.width,Ue.height,st,Ue.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,yt,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ue.width,Ue.height,st,He,Ue.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,yt,Ue.width,Ue.height,0,st,He,Ue.data)}}}else{if(ue=C.mipmaps,ct&&Pt){ue.length>0&&De++;const me=Qe(je[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,De,yt,me.width,me.height)}for(let me=0;me<6;me++)if(Me){ct?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,je[me].width,je[me].height,st,He,je[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,je[me].width,je[me].height,0,st,He,je[me].data);for(let ke=0;ke<ue.length;ke++){const ut=ue[ke].image[me].image;ct?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,ut.width,ut.height,st,He,ut.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,yt,ut.width,ut.height,0,st,He,ut.data)}}else{ct?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,st,He,je[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,st,He,je[me]);for(let ke=0;ke<ue.length;ke++){const Ue=ue[ke];ct?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,st,He,Ue.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,yt,st,He,Ue.image[me])}}}M(C)&&m(r.TEXTURE_CUBE_MAP),pe.__version=_e.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ge(O,C,ne,xe,_e,pe){const Ye=l.convert(ne.format,ne.colorSpace),Le=l.convert(ne.type),ze=P(ne.internalFormat,Ye,Le,ne.colorSpace),vt=s.get(C),Me=s.get(ne);if(Me.__renderTarget=C,!vt.__hasExternalTextures){const je=Math.max(1,C.width>>pe),it=Math.max(1,C.height>>pe);_e===r.TEXTURE_3D||_e===r.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,ze,je,it,C.depth,0,Ye,Le,null):t.texImage2D(_e,pe,ze,je,it,0,Ye,Le,null)}t.bindFramebuffer(r.FRAMEBUFFER,O),ft(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xe,_e,Me.__webglTexture,0,mt(C)):(_e===r.TEXTURE_2D||_e>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,xe,_e,Me.__webglTexture,pe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function fe(O,C,ne){if(r.bindRenderbuffer(r.RENDERBUFFER,O),C.depthBuffer){const xe=C.depthTexture,_e=xe&&xe.isDepthTexture?xe.type:null,pe=w(C.stencilBuffer,_e),Ye=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=mt(C);ft(C)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Le,pe,C.width,C.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Le,pe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,pe,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ye,r.RENDERBUFFER,O)}else{const xe=C.textures;for(let _e=0;_e<xe.length;_e++){const pe=xe[_e],Ye=l.convert(pe.format,pe.colorSpace),Le=l.convert(pe.type),ze=P(pe.internalFormat,Ye,Le,pe.colorSpace),vt=mt(C);ne&&ft(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,vt,ze,C.width,C.height):ft(C)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,vt,ze,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ze,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ce(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=s.get(C.depthTexture);xe.__renderTarget=C,(!xe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);const _e=xe.__webglTexture,pe=mt(C);if(C.depthTexture.format===ho)ft(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_e,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,_e,0);else if(C.depthTexture.format===_o)ft(C)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_e,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function be(O){const C=s.get(O),ne=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){const xe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xe){const _e=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xe.removeEventListener("dispose",_e)};xe.addEventListener("dispose",_e),C.__depthDisposeCallback=_e}C.__boundDepthTexture=xe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");Ce(C.__webglFramebuffer,O)}else if(ne){C.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[xe]),C.__webglDepthbuffer[xe]===void 0)C.__webglDepthbuffer[xe]=r.createRenderbuffer(),fe(C.__webglDepthbuffer[xe],O,!1);else{const _e=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[xe];r.bindRenderbuffer(r.RENDERBUFFER,pe),r.framebufferRenderbuffer(r.FRAMEBUFFER,_e,r.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),fe(C.__webglDepthbuffer,O,!1);else{const xe=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Xe(O,C,ne){const xe=s.get(O);C!==void 0&&ge(xe.__webglFramebuffer,O,O.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ne!==void 0&&be(O)}function wt(O){const C=O.texture,ne=s.get(O),xe=s.get(C);O.addEventListener("dispose",k);const _e=O.textures,pe=O.isWebGLCubeRenderTarget===!0,Ye=_e.length>1;if(Ye||(xe.__webglTexture===void 0&&(xe.__webglTexture=r.createTexture()),xe.__version=C.version,d.memory.textures++),pe){ne.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer[Le]=[];for(let ze=0;ze<C.mipmaps.length;ze++)ne.__webglFramebuffer[Le][ze]=r.createFramebuffer()}else ne.__webglFramebuffer[Le]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Le=0;Le<C.mipmaps.length;Le++)ne.__webglFramebuffer[Le]=r.createFramebuffer()}else ne.__webglFramebuffer=r.createFramebuffer();if(Ye)for(let Le=0,ze=_e.length;Le<ze;Le++){const vt=s.get(_e[Le]);vt.__webglTexture===void 0&&(vt.__webglTexture=r.createTexture(),d.memory.textures++)}if(O.samples>0&&ft(O)===!1){ne.__webglMultisampledFramebuffer=r.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Le=0;Le<_e.length;Le++){const ze=_e[Le];ne.__webglColorRenderbuffer[Le]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ne.__webglColorRenderbuffer[Le]);const vt=l.convert(ze.format,ze.colorSpace),Me=l.convert(ze.type),je=P(ze.internalFormat,vt,Me,ze.colorSpace,O.isXRRenderTarget===!0),it=mt(O);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,je,O.width,O.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Le,r.RENDERBUFFER,ne.__webglColorRenderbuffer[Le])}r.bindRenderbuffer(r.RENDERBUFFER,null),O.depthBuffer&&(ne.__webglDepthRenderbuffer=r.createRenderbuffer(),fe(ne.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(pe){t.bindTexture(r.TEXTURE_CUBE_MAP,xe.__webglTexture),te(r.TEXTURE_CUBE_MAP,C);for(let Le=0;Le<6;Le++)if(C.mipmaps&&C.mipmaps.length>0)for(let ze=0;ze<C.mipmaps.length;ze++)ge(ne.__webglFramebuffer[Le][ze],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ze);else ge(ne.__webglFramebuffer[Le],O,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);M(C)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Le=0,ze=_e.length;Le<ze;Le++){const vt=_e[Le],Me=s.get(vt);t.bindTexture(r.TEXTURE_2D,Me.__webglTexture),te(r.TEXTURE_2D,vt),ge(ne.__webglFramebuffer,O,vt,r.COLOR_ATTACHMENT0+Le,r.TEXTURE_2D,0),M(vt)&&m(r.TEXTURE_2D)}t.unbindTexture()}else{let Le=r.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Le=O.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Le,xe.__webglTexture),te(Le,C),C.mipmaps&&C.mipmaps.length>0)for(let ze=0;ze<C.mipmaps.length;ze++)ge(ne.__webglFramebuffer[ze],O,C,r.COLOR_ATTACHMENT0,Le,ze);else ge(ne.__webglFramebuffer,O,C,r.COLOR_ATTACHMENT0,Le,0);M(C)&&m(Le),t.unbindTexture()}O.depthBuffer&&be(O)}function xt(O){const C=O.textures;for(let ne=0,xe=C.length;ne<xe;ne++){const _e=C[ne];if(M(_e)){const pe=L(O),Ye=s.get(_e).__webglTexture;t.bindTexture(pe,Ye),m(pe),t.unbindTexture()}}}const Lt=[],Y=[];function Kt(O){if(O.samples>0){if(ft(O)===!1){const C=O.textures,ne=O.width,xe=O.height;let _e=r.COLOR_BUFFER_BIT;const pe=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ye=s.get(O),Le=C.length>1;if(Le)for(let ze=0;ze<C.length;ze++)t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let ze=0;ze<C.length;ze++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_e|=r.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_e|=r.STENCIL_BUFFER_BIT)),Le){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);const vt=s.get(C[ze]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,vt,0)}r.blitFramebuffer(0,0,ne,xe,0,0,ne,xe,_e,r.NEAREST),f===!0&&(Lt.length=0,Y.length=0,Lt.push(r.COLOR_ATTACHMENT0+ze),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Lt.push(pe),Y.push(pe),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Y)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Le)for(let ze=0;ze<C.length;ze++){t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[ze]);const vt=s.get(C[ze]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ze,r.TEXTURE_2D,vt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&f){const C=O.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function mt(O){return Math.min(o.maxSamples,O.samples)}function ft(O){const C=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function et(O){const C=d.render.frame;x.get(O)!==C&&(x.set(O,C),O.update())}function Dt(O,C){const ne=O.colorSpace,xe=O.format,_e=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ne!==Eo&&ne!==Ir&&(At.getTransfer(ne)===Ut?(xe!==Mi||_e!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),C}function Qe(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(g.width=O.naturalWidth||O.width,g.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(g.width=O.displayWidth,g.height=O.displayHeight):(g.width=O.width,g.height=O.height),g}this.allocateTextureUnit=$,this.resetTextureUnits=Z,this.setTexture2D=F,this.setTexture2DArray=ie,this.setTexture3D=ce,this.setTextureCube=H,this.rebindTextures=Xe,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ft}function qw(r,e){function t(s,o=Ir){let l;const d=At.getTransfer(o);if(s===sr)return r.UNSIGNED_BYTE;if(s===Jh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Qh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Ng)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Cg)return r.BYTE;if(s===Rg)return r.SHORT;if(s===Sa)return r.UNSIGNED_SHORT;if(s===Zh)return r.INT;if(s===hs)return r.UNSIGNED_INT;if(s===tr)return r.FLOAT;if(s===ba)return r.HALF_FLOAT;if(s===Pg)return r.ALPHA;if(s===Lg)return r.RGB;if(s===Mi)return r.RGBA;if(s===Dg)return r.LUMINANCE;if(s===Ig)return r.LUMINANCE_ALPHA;if(s===ho)return r.DEPTH_COMPONENT;if(s===_o)return r.DEPTH_STENCIL;if(s===Ug)return r.RED;if(s===ef)return r.RED_INTEGER;if(s===kg)return r.RG;if(s===tf)return r.RG_INTEGER;if(s===nf)return r.RGBA_INTEGER;if(s===cc||s===uc||s===dc||s===hc)if(d===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===cc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===cc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===dc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===hc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dh||s===hh||s===fh||s===ph)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===dh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===fh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ph)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mh||s===gh||s===xh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===mh||s===gh)return d===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===xh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===vh||s===_h||s===yh||s===Sh||s===Mh||s===Eh||s===wh||s===bh||s===Th||s===Ah||s===Ch||s===Rh||s===Nh||s===Ph)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===vh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_h)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Eh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===wh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Th)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ah)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ch)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Nh)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ph)return d===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===fc||s===Lh||s===Dh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===fc)return d===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Lh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Dh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Og||s===Ih||s===Uh||s===kh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===fc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Ih)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Uh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vo?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class Kw extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ui extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zw={type:"move"};class Hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,d=null;const u=this._targetRay,f=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const T of e.hand.values()){const M=t.getJointPose(T,s),m=this._getHandJoint(g,T);M!==null&&(m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius),m.visible=M!==null}const x=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],S=x.position.distanceTo(v.position),E=.02,y=.005;g.inputState.pinching&&S>E+y?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=E-y&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Zw)))}return u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ui;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Jw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qw=`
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

}`;class eb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const o=new In,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new zr({vertexShader:Jw,fragmentShader:Qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Br(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tb extends gs{constructor(e,t){super();const s=this;let o=null,l=1,d=null,u="local-floor",f=1,g=null,x=null,v=null,S=null,E=null,y=null;const T=new eb,M=t.getContextAttributes();let m=null,L=null;const P=[],w=[],D=new Pe;let I=null;const k=new li;k.viewport=new Jt;const U=new li;U.viewport=new Jt;const R=[k,U],b=new Kw;let B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=P[J];return he===void 0&&(he=new Hd,P[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=P[J];return he===void 0&&(he=new Hd,P[J]=he),he.getGripSpace()},this.getHand=function(J){let he=P[J];return he===void 0&&(he=new Hd,P[J]=he),he.getHandSpace()};function $(J){const he=w.indexOf(J.inputSource);if(he===-1)return;const ge=P[he];ge!==void 0&&(ge.update(J.inputSource,J.frame,g||d),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function ae(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",ae),o.removeEventListener("inputsourceschange",F);for(let J=0;J<P.length;J++){const he=w[J];he!==null&&(w[J]=null,P[J].disconnect(he))}B=null,Z=null,T.reset(),e.setRenderTarget(m),E=null,S=null,v=null,o=null,L=null,Re.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(D.width,D.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){u=J,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(J){g=J},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return v},this.getFrame=function(){return y},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",ae),o.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(D),o.renderState.layers===void 0){const he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),L=new fs(E.framebufferWidth,E.framebufferHeight,{format:Mi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let he=null,ge=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?_o:ho,ge=M.stencil?vo:hs);const Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:l};v=new XRWebGLBinding(o,t),S=v.createProjectionLayer(Ce),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),L=new fs(S.textureWidth,S.textureHeight,{format:Mi,type:sr,depthTexture:new Zg(S.textureWidth,S.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(f),g=null,d=await o.requestReferenceSpace(u),Re.setContext(o),Re.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function F(J){for(let he=0;he<J.removed.length;he++){const ge=J.removed[he],fe=w.indexOf(ge);fe>=0&&(w[fe]=null,P[fe].disconnect(ge))}for(let he=0;he<J.added.length;he++){const ge=J.added[he];let fe=w.indexOf(ge);if(fe===-1){for(let be=0;be<P.length;be++)if(be>=w.length){w.push(ge),fe=be;break}else if(w[be]===null){w[be]=ge,fe=be;break}if(fe===-1)break}const Ce=P[fe];Ce&&Ce.connect(ge)}}const ie=new G,ce=new G;function H(J,he,ge){ie.setFromMatrixPosition(he.matrixWorld),ce.setFromMatrixPosition(ge.matrixWorld);const fe=ie.distanceTo(ce),Ce=he.projectionMatrix.elements,be=ge.projectionMatrix.elements,Xe=Ce[14]/(Ce[10]-1),wt=Ce[14]/(Ce[10]+1),xt=(Ce[9]+1)/Ce[5],Lt=(Ce[9]-1)/Ce[5],Y=(Ce[8]-1)/Ce[0],Kt=(be[8]+1)/be[0],mt=Xe*Y,ft=Xe*Kt,et=fe/(-Y+Kt),Dt=et*-Y;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Dt),J.translateZ(et),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Qe=Xe+et,O=wt+et,C=mt-Dt,ne=ft+(fe-Dt),xe=xt*wt/O*Qe,_e=Lt*wt/O*Qe;J.projectionMatrix.makePerspective(C,ne,xe,_e,Qe,O),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;let he=J.near,ge=J.far;T.texture!==null&&(T.depthNear>0&&(he=T.depthNear),T.depthFar>0&&(ge=T.depthFar)),b.near=U.near=k.near=he,b.far=U.far=k.far=ge,(B!==b.near||Z!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),B=b.near,Z=b.far),k.layers.mask=J.layers.mask|2,U.layers.mask=J.layers.mask|4,b.layers.mask=k.layers.mask|U.layers.mask;const fe=J.parent,Ce=b.cameras;de(b,fe);for(let be=0;be<Ce.length;be++)de(Ce[be],fe);Ce.length===2?H(b,k,U):b.projectionMatrix.copy(k.projectionMatrix),le(J,b,fe)};function le(J,he,ge){ge===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(S===null&&E===null))return f},this.setFoveation=function(J){f=J,S!==null&&(S.fixedFoveation=J),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=J)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(b)};let j=null;function te(J,he){if(x=he.getViewerPose(g||d),y=he,x!==null){const ge=x.views;E!==null&&(e.setRenderTargetFramebuffer(L,E.framebuffer),e.setRenderTarget(L));let fe=!1;ge.length!==b.cameras.length&&(b.cameras.length=0,fe=!0);for(let be=0;be<ge.length;be++){const Xe=ge[be];let wt=null;if(E!==null)wt=E.getViewport(Xe);else{const Lt=v.getViewSubImage(S,Xe);wt=Lt.viewport,be===0&&(e.setRenderTargetTextures(L,Lt.colorTexture,S.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(L))}let xt=R[be];xt===void 0&&(xt=new li,xt.layers.enable(be),xt.viewport=new Jt,R[be]=xt),xt.matrix.fromArray(Xe.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Xe.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(wt.x,wt.y,wt.width,wt.height),be===0&&(b.matrix.copy(xt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),fe===!0&&b.cameras.push(xt)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const be=v.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&T.init(e,be,o.renderState)}}for(let ge=0;ge<P.length;ge++){const fe=w[ge],Ce=P[ge];fe!==null&&Ce!==void 0&&Ce.update(fe,he,g||d)}j&&j(J,he),he.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:he}),y=null}const Re=new qg;Re.setAnimationLoop(te),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}}const os=new Ui,nb=new Bt;function ib(r,e){function t(M,m){M.matrixAutoUpdate===!0&&M.updateMatrix(),m.value.copy(M.matrix)}function s(M,m){m.color.getRGB(M.fogColor.value,Xg(r)),m.isFog?(M.fogNear.value=m.near,M.fogFar.value=m.far):m.isFogExp2&&(M.fogDensity.value=m.density)}function o(M,m,L,P,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(M,m):m.isMeshToonMaterial?(l(M,m),v(M,m)):m.isMeshPhongMaterial?(l(M,m),x(M,m)):m.isMeshStandardMaterial?(l(M,m),S(M,m),m.isMeshPhysicalMaterial&&E(M,m,w)):m.isMeshMatcapMaterial?(l(M,m),y(M,m)):m.isMeshDepthMaterial?l(M,m):m.isMeshDistanceMaterial?(l(M,m),T(M,m)):m.isMeshNormalMaterial?l(M,m):m.isLineBasicMaterial?(d(M,m),m.isLineDashedMaterial&&u(M,m)):m.isPointsMaterial?f(M,m,L,P):m.isSpriteMaterial?g(M,m):m.isShadowMaterial?(M.color.value.copy(m.color),M.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(M,m){M.opacity.value=m.opacity,m.color&&M.diffuse.value.copy(m.color),m.emissive&&M.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(M.map.value=m.map,t(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.bumpMap&&(M.bumpMap.value=m.bumpMap,t(m.bumpMap,M.bumpMapTransform),M.bumpScale.value=m.bumpScale,m.side===Wn&&(M.bumpScale.value*=-1)),m.normalMap&&(M.normalMap.value=m.normalMap,t(m.normalMap,M.normalMapTransform),M.normalScale.value.copy(m.normalScale),m.side===Wn&&M.normalScale.value.negate()),m.displacementMap&&(M.displacementMap.value=m.displacementMap,t(m.displacementMap,M.displacementMapTransform),M.displacementScale.value=m.displacementScale,M.displacementBias.value=m.displacementBias),m.emissiveMap&&(M.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,M.emissiveMapTransform)),m.specularMap&&(M.specularMap.value=m.specularMap,t(m.specularMap,M.specularMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest);const L=e.get(m),P=L.envMap,w=L.envMapRotation;P&&(M.envMap.value=P,os.copy(w),os.x*=-1,os.y*=-1,os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),M.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(os)),M.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=m.reflectivity,M.ior.value=m.ior,M.refractionRatio.value=m.refractionRatio),m.lightMap&&(M.lightMap.value=m.lightMap,M.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,M.lightMapTransform)),m.aoMap&&(M.aoMap.value=m.aoMap,M.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,M.aoMapTransform))}function d(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,m.map&&(M.map.value=m.map,t(m.map,M.mapTransform))}function u(M,m){M.dashSize.value=m.dashSize,M.totalSize.value=m.dashSize+m.gapSize,M.scale.value=m.scale}function f(M,m,L,P){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.size.value=m.size*L,M.scale.value=P*.5,m.map&&(M.map.value=m.map,t(m.map,M.uvTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function g(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.rotation.value=m.rotation,m.map&&(M.map.value=m.map,t(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function x(M,m){M.specular.value.copy(m.specular),M.shininess.value=Math.max(m.shininess,1e-4)}function v(M,m){m.gradientMap&&(M.gradientMap.value=m.gradientMap)}function S(M,m){M.metalness.value=m.metalness,m.metalnessMap&&(M.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,M.metalnessMapTransform)),M.roughness.value=m.roughness,m.roughnessMap&&(M.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,M.roughnessMapTransform)),m.envMap&&(M.envMapIntensity.value=m.envMapIntensity)}function E(M,m,L){M.ior.value=m.ior,m.sheen>0&&(M.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),M.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(M.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,M.sheenColorMapTransform)),m.sheenRoughnessMap&&(M.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,M.sheenRoughnessMapTransform))),m.clearcoat>0&&(M.clearcoat.value=m.clearcoat,M.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(M.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,M.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(M.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&M.clearcoatNormalScale.value.negate())),m.dispersion>0&&(M.dispersion.value=m.dispersion),m.iridescence>0&&(M.iridescence.value=m.iridescence,M.iridescenceIOR.value=m.iridescenceIOR,M.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(M.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,M.iridescenceMapTransform)),m.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),m.transmission>0&&(M.transmission.value=m.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),m.transmissionMap&&(M.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,M.transmissionMapTransform)),M.thickness.value=m.thickness,m.thicknessMap&&(M.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=m.attenuationDistance,M.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(M.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(M.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=m.specularIntensity,M.specularColor.value.copy(m.specularColor),m.specularColorMap&&(M.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,M.specularColorMapTransform)),m.specularIntensityMap&&(M.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,m){m.matcap&&(M.matcap.value=m.matcap)}function T(M,m){const L=e.get(m).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function rb(r,e,t,s){let o={},l={},d=[];const u=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function f(L,P){const w=P.program;s.uniformBlockBinding(L,w)}function g(L,P){let w=o[L.id];w===void 0&&(y(L),w=x(L),o[L.id]=w,L.addEventListener("dispose",M));const D=P.program;s.updateUBOMapping(L,D);const I=e.render.frame;l[L.id]!==I&&(S(L),l[L.id]=I)}function x(L){const P=v();L.__bindingPointIndex=P;const w=r.createBuffer(),D=L.__size,I=L.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,D,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,P,w),w}function v(){for(let L=0;L<u;L++)if(d.indexOf(L)===-1)return d.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(L){const P=o[L.id],w=L.uniforms,D=L.__cache;r.bindBuffer(r.UNIFORM_BUFFER,P);for(let I=0,k=w.length;I<k;I++){const U=Array.isArray(w[I])?w[I]:[w[I]];for(let R=0,b=U.length;R<b;R++){const B=U[R];if(E(B,I,R,D)===!0){const Z=B.__offset,$=Array.isArray(B.value)?B.value:[B.value];let ae=0;for(let F=0;F<$.length;F++){const ie=$[F],ce=T(ie);typeof ie=="number"||typeof ie=="boolean"?(B.__data[0]=ie,r.bufferSubData(r.UNIFORM_BUFFER,Z+ae,B.__data)):ie.isMatrix3?(B.__data[0]=ie.elements[0],B.__data[1]=ie.elements[1],B.__data[2]=ie.elements[2],B.__data[3]=0,B.__data[4]=ie.elements[3],B.__data[5]=ie.elements[4],B.__data[6]=ie.elements[5],B.__data[7]=0,B.__data[8]=ie.elements[6],B.__data[9]=ie.elements[7],B.__data[10]=ie.elements[8],B.__data[11]=0):(ie.toArray(B.__data,ae),ae+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Z,B.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function E(L,P,w,D){const I=L.value,k=P+"_"+w;if(D[k]===void 0)return typeof I=="number"||typeof I=="boolean"?D[k]=I:D[k]=I.clone(),!0;{const U=D[k];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return D[k]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function y(L){const P=L.uniforms;let w=0;const D=16;for(let k=0,U=P.length;k<U;k++){const R=Array.isArray(P[k])?P[k]:[P[k]];for(let b=0,B=R.length;b<B;b++){const Z=R[b],$=Array.isArray(Z.value)?Z.value:[Z.value];for(let ae=0,F=$.length;ae<F;ae++){const ie=$[ae],ce=T(ie),H=w%D,de=H%ce.boundary,le=H+de;w+=de,le!==0&&D-le<ce.storage&&(w+=D-le),Z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=ce.storage}}}const I=w%D;return I>0&&(w+=D-I),L.__size=w,L.__cache={},this}function T(L){const P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function M(L){const P=L.target;P.removeEventListener("dispose",M);const w=d.indexOf(P.__bindingPointIndex);d.splice(w,1),r.deleteBuffer(o[P.id]),delete o[P.id],delete l[P.id]}function m(){for(const L in o)r.deleteBuffer(o[L]);d=[],o={},l={}}return{bind:f,update:g,dispose:m}}class sb{constructor(e={}){const{canvas:t=$y(),context:s=null,depth:o=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=d;const y=new Uint32Array(4),T=new Int32Array(4);let M=null,m=null;const L=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=Or,this.toneMappingExposure=1;const w=this;let D=!1,I=0,k=0,U=null,R=-1,b=null;const B=new Jt,Z=new Jt;let $=null;const ae=new _t(0);let F=0,ie=t.width,ce=t.height,H=1,de=null,le=null;const j=new Jt(0,0,ie,ce),te=new Jt(0,0,ie,ce);let Re=!1;const J=new sf;let he=!1,ge=!1;const fe=new Bt,Ce=new Bt,be=new G,Xe=new Jt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Lt(){return U===null?H:1}let Y=s;function Kt(N,q){return t.getContext(N,q)}try{const N={alpha:!0,depth:o,stencil:l,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Kh}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),Y===null){const q="webgl2";if(Y=Kt(q,N),Y===null)throw Kt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let mt,ft,et,Dt,Qe,O,C,ne,xe,_e,pe,Ye,Le,ze,vt,Me,je,it,st,He,yt,ct,Pt,X;function De(){mt=new uE(Y),mt.init(),ct=new qw(Y,mt),ft=new rE(Y,mt,e,ct),et=new Xw(Y,mt),ft.reverseDepthBuffer&&S&&et.buffers.depth.setReversed(!0),Dt=new fE(Y),Qe=new Pw,O=new Yw(Y,mt,et,Qe,ft,ct,Dt),C=new oE(w),ne=new cE(w),xe=new y1(Y),Pt=new nE(Y,xe),_e=new dE(Y,xe,Dt,Pt),pe=new mE(Y,_e,xe,Dt),st=new pE(Y,ft,O),Me=new sE(Qe),Ye=new Nw(w,C,ne,mt,ft,Pt,Me),Le=new ib(w,Qe),ze=new Dw,vt=new zw(mt),it=new tE(w,C,ne,et,pe,E,f),je=new Gw(w,pe,ft),X=new rb(Y,Dt,ft,et),He=new iE(Y,mt,Dt),yt=new hE(Y,mt,Dt),Dt.programs=Ye.programs,w.capabilities=ft,w.extensions=mt,w.properties=Qe,w.renderLists=ze,w.shadowMap=je,w.state=et,w.info=Dt}De();const ue=new tb(w,Y);this.xr=ue,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const N=mt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=mt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(N){N!==void 0&&(H=N,this.setSize(ie,ce,!1))},this.getSize=function(N){return N.set(ie,ce)},this.setSize=function(N,q,se=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=N,ce=q,t.width=Math.floor(N*H),t.height=Math.floor(q*H),se===!0&&(t.style.width=N+"px",t.style.height=q+"px"),this.setViewport(0,0,N,q)},this.getDrawingBufferSize=function(N){return N.set(ie*H,ce*H).floor()},this.setDrawingBufferSize=function(N,q,se){ie=N,ce=q,H=se,t.width=Math.floor(N*se),t.height=Math.floor(q*se),this.setViewport(0,0,N,q)},this.getCurrentViewport=function(N){return N.copy(B)},this.getViewport=function(N){return N.copy(j)},this.setViewport=function(N,q,se,oe){N.isVector4?j.set(N.x,N.y,N.z,N.w):j.set(N,q,se,oe),et.viewport(B.copy(j).multiplyScalar(H).round())},this.getScissor=function(N){return N.copy(te)},this.setScissor=function(N,q,se,oe){N.isVector4?te.set(N.x,N.y,N.z,N.w):te.set(N,q,se,oe),et.scissor(Z.copy(te).multiplyScalar(H).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(N){et.setScissorTest(Re=N)},this.setOpaqueSort=function(N){de=N},this.setTransparentSort=function(N){le=N},this.getClearColor=function(N){return N.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(N=!0,q=!0,se=!0){let oe=0;if(N){let K=!1;if(U!==null){const Te=U.texture.format;K=Te===nf||Te===tf||Te===ef}if(K){const Te=U.texture.type,Ee=Te===sr||Te===hs||Te===Sa||Te===vo||Te===Jh||Te===Qh,qe=it.getClearColor(),Ge=it.getClearAlpha(),ot=qe.r,lt=qe.g,Ke=qe.b;Ee?(y[0]=ot,y[1]=lt,y[2]=Ke,y[3]=Ge,Y.clearBufferuiv(Y.COLOR,0,y)):(T[0]=ot,T[1]=lt,T[2]=Ke,T[3]=Ge,Y.clearBufferiv(Y.COLOR,0,T))}else oe|=Y.COLOR_BUFFER_BIT}q&&(oe|=Y.DEPTH_BUFFER_BIT),se&&(oe|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),ze.dispose(),vt.dispose(),Qe.dispose(),C.dispose(),ne.dispose(),pe.dispose(),Pt.dispose(),X.dispose(),Ye.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",vs),ue.removeEventListener("sessionend",or),Oi.stop()};function me(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const N=Dt.autoReset,q=je.enabled,se=je.autoUpdate,oe=je.needsUpdate,K=je.type;De(),Dt.autoReset=N,je.enabled=q,je.autoUpdate=se,je.needsUpdate=oe,je.type=K}function Ue(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ut(N){const q=N.target;q.removeEventListener("dispose",ut),jt(q)}function jt(N){rn(N),Qe.remove(N)}function rn(N){const q=Qe.get(N).programs;q!==void 0&&(q.forEach(function(se){Ye.releaseProgram(se)}),N.isShaderMaterial&&Ye.releaseShaderCache(N))}this.renderBufferDirect=function(N,q,se,oe,K,Te){q===null&&(q=wt);const Ee=K.isMesh&&K.matrixWorld.determinant()<0,qe=Ra(N,q,se,oe,K);et.setMaterial(oe,Ee);let Ge=se.index,ot=1;if(oe.wireframe===!0){if(Ge=_e.getWireframeAttribute(se),Ge===void 0)return;ot=2}const lt=se.drawRange,Ke=se.attributes.position;let Et=lt.start*ot,Nt=(lt.start+lt.count)*ot;Te!==null&&(Et=Math.max(Et,Te.start*ot),Nt=Math.min(Nt,(Te.start+Te.count)*ot)),Ge!==null?(Et=Math.max(Et,0),Nt=Math.min(Nt,Ge.count)):Ke!=null&&(Et=Math.max(Et,0),Nt=Math.min(Nt,Ke.count));const Mt=Nt-Et;if(Mt<0||Mt===1/0)return;Pt.setup(K,oe,qe,se,Ge);let _n,dt=He;if(Ge!==null&&(_n=xe.get(Ge),dt=yt,dt.setIndex(_n)),K.isMesh)oe.wireframe===!0?(et.setLineWidth(oe.wireframeLinewidth*Lt()),dt.setMode(Y.LINES)):dt.setMode(Y.TRIANGLES);else if(K.isLine){let Je=oe.linewidth;Je===void 0&&(Je=1),et.setLineWidth(Je*Lt()),K.isLineSegments?dt.setMode(Y.LINES):K.isLineLoop?dt.setMode(Y.LINE_LOOP):dt.setMode(Y.LINE_STRIP)}else K.isPoints?dt.setMode(Y.POINTS):K.isSprite&&dt.setMode(Y.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)dt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Je=K._multiDrawStarts,di=K._multiDrawCounts,Ct=K._multiDrawCount,yn=Ge?xe.get(Ge).bytesPerElement:1,hi=Qe.get(oe).currentProgram.getUniforms();for(let sn=0;sn<Ct;sn++)hi.setValue(Y,"_gl_DrawID",sn),dt.render(Je[sn]/yn,di[sn])}else if(K.isInstancedMesh)dt.renderInstances(Et,Mt,K.count);else if(se.isInstancedBufferGeometry){const Je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,di=Math.min(se.instanceCount,Je);dt.renderInstances(Et,Mt,di)}else dt.render(Et,Mt)};function bt(N,q,se){N.transparent===!0&&N.side===Gn&&N.forceSinglePass===!1?(N.side=Wn,N.needsUpdate=!0,_s(N,q,se),N.side=Fr,N.needsUpdate=!0,_s(N,q,se),N.side=Gn):_s(N,q,se)}this.compile=function(N,q,se=null){se===null&&(se=N),m=vt.get(se),m.init(q),P.push(m),se.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),N!==se&&N.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const oe=new Set;return N.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Te=K.material;if(Te)if(Array.isArray(Te))for(let Ee=0;Ee<Te.length;Ee++){const qe=Te[Ee];bt(qe,se,K),oe.add(qe)}else bt(Te,se,K),oe.add(Te)}),P.pop(),m=null,oe},this.compileAsync=function(N,q,se=null){const oe=this.compile(N,q,se);return new Promise(K=>{function Te(){if(oe.forEach(function(Ee){Qe.get(Ee).currentProgram.isReady()&&oe.delete(Ee)}),oe.size===0){K(N);return}setTimeout(Te,10)}mt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Un=null;function Cn(N){Un&&Un(N)}function vs(){Oi.stop()}function or(){Oi.start()}const Oi=new qg;Oi.setAnimationLoop(Cn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(N){Un=N,ue.setAnimationLoop(N),N===null?Oi.stop():Oi.start()},ue.addEventListener("sessionstart",vs),ue.addEventListener("sessionend",or),this.render=function(N,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(q),q=ue.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,q,U),m=vt.get(N,P.length),m.init(q),P.push(m),Ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Ce),ge=this.localClippingEnabled,he=Me.init(this.clippingPlanes,ge),M=ze.get(N,L.length),M.init(),L.push(M),ue.enabled===!0&&ue.isPresenting===!0){const Te=w.xr.getDepthSensingMesh();Te!==null&&Fi(Te,q,-1/0,w.sortObjects)}Fi(N,q,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(de,le),xt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,xt&&it.addToRenderList(M,N),this.info.render.frame++,he===!0&&Me.beginShadows();const se=m.state.shadowsArray;je.render(se,N,q),he===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=M.opaque,K=M.transmissive;if(m.setupLights(),q.isArrayCamera){const Te=q.cameras;if(K.length>0)for(let Ee=0,qe=Te.length;Ee<qe;Ee++){const Ge=Te[Ee];Hr(oe,K,N,Ge)}xt&&it.render(N);for(let Ee=0,qe=Te.length;Ee<qe;Ee++){const Ge=Te[Ee];jr(M,N,Ge,Ge.viewport)}}else K.length>0&&Hr(oe,K,N,q),xt&&it.render(N),jr(M,N,q);U!==null&&(O.updateMultisampleRenderTarget(U),O.updateRenderTargetMipmap(U)),N.isScene===!0&&N.onAfterRender(w,N,q),Pt.resetDefaultState(),R=-1,b=null,P.pop(),P.length>0?(m=P[P.length-1],he===!0&&Me.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function Fi(N,q,se,oe){if(N.visible===!1)return;if(N.layers.test(q.layers)){if(N.isGroup)se=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(q);else if(N.isLight)m.pushLight(N),N.castShadow&&m.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||J.intersectsSprite(N)){oe&&Xe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Ce);const Ee=pe.update(N),qe=N.material;qe.visible&&M.push(N,Ee,qe,se,Xe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||J.intersectsObject(N))){const Ee=pe.update(N),qe=N.material;if(oe&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Xe.copy(N.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Xe.copy(Ee.boundingSphere.center)),Xe.applyMatrix4(N.matrixWorld).applyMatrix4(Ce)),Array.isArray(qe)){const Ge=Ee.groups;for(let ot=0,lt=Ge.length;ot<lt;ot++){const Ke=Ge[ot],Et=qe[Ke.materialIndex];Et&&Et.visible&&M.push(N,Ee,Et,se,Xe.z,Ke)}}else qe.visible&&M.push(N,Ee,qe,se,Xe.z,null)}}const Te=N.children;for(let Ee=0,qe=Te.length;Ee<qe;Ee++)Fi(Te[Ee],q,se,oe)}function jr(N,q,se,oe){const K=N.opaque,Te=N.transmissive,Ee=N.transparent;m.setupLightsView(se),he===!0&&Me.setGlobalState(w.clippingPlanes,se),oe&&et.viewport(B.copy(oe)),K.length>0&&ar(K,q,se),Te.length>0&&ar(Te,q,se),Ee.length>0&&ar(Ee,q,se),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Hr(N,q,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new fs(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?ba:sr,minFilter:ds,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Te=m.state.transmissionRenderTarget[oe.id],Ee=oe.viewport||B;Te.setSize(Ee.z,Ee.w);const qe=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(ae),F=w.getClearAlpha(),F<1&&w.setClearColor(16777215,.5),w.clear(),xt&&it.render(se);const Ge=w.toneMapping;w.toneMapping=Or;const ot=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),he===!0&&Me.setGlobalState(w.clippingPlanes,oe),ar(N,se,oe),O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te),mt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Ke=0,Et=q.length;Ke<Et;Ke++){const Nt=q[Ke],Mt=Nt.object,_n=Nt.geometry,dt=Nt.material,Je=Nt.group;if(dt.side===Gn&&Mt.layers.test(oe.layers)){const di=dt.side;dt.side=Wn,dt.needsUpdate=!0,Aa(Mt,se,oe,_n,dt,Je),dt.side=di,dt.needsUpdate=!0,lt=!0}}lt===!0&&(O.updateMultisampleRenderTarget(Te),O.updateRenderTargetMipmap(Te))}w.setRenderTarget(qe),w.setClearColor(ae,F),ot!==void 0&&(oe.viewport=ot),w.toneMapping=Ge}function ar(N,q,se){const oe=q.isScene===!0?q.overrideMaterial:null;for(let K=0,Te=N.length;K<Te;K++){const Ee=N[K],qe=Ee.object,Ge=Ee.geometry,ot=oe===null?Ee.material:oe,lt=Ee.group;qe.layers.test(se.layers)&&Aa(qe,q,se,Ge,ot,lt)}}function Aa(N,q,se,oe,K,Te){N.onBeforeRender(w,q,se,oe,K,Te),N.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),K.onBeforeRender(w,q,se,oe,N,Te),K.transparent===!0&&K.side===Gn&&K.forceSinglePass===!1?(K.side=Wn,K.needsUpdate=!0,w.renderBufferDirect(se,q,oe,K,N,Te),K.side=Fr,K.needsUpdate=!0,w.renderBufferDirect(se,q,oe,K,N,Te),K.side=Gn):w.renderBufferDirect(se,q,oe,K,N,Te),N.onAfterRender(w,q,se,oe,K,Te)}function _s(N,q,se){q.isScene!==!0&&(q=wt);const oe=Qe.get(N),K=m.state.lights,Te=m.state.shadowsArray,Ee=K.state.version,qe=Ye.getParameters(N,K.state,Te,q,se),Ge=Ye.getProgramCacheKey(qe);let ot=oe.programs;oe.environment=N.isMeshStandardMaterial?q.environment:null,oe.fog=q.fog,oe.envMap=(N.isMeshStandardMaterial?ne:C).get(N.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&N.envMap===null?q.environmentRotation:N.envMapRotation,ot===void 0&&(N.addEventListener("dispose",ut),ot=new Map,oe.programs=ot);let lt=ot.get(Ge);if(lt!==void 0){if(oe.currentProgram===lt&&oe.lightsStateVersion===Ee)return bi(N,qe),lt}else qe.uniforms=Ye.getUniforms(N),N.onBeforeCompile(qe,w),lt=Ye.acquireProgram(qe,Ge),ot.set(Ge,lt),oe.uniforms=qe.uniforms;const Ke=oe.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ke.clippingPlanes=Me.uniform),bi(N,qe),oe.needsLights=Pc(N),oe.lightsStateVersion=Ee,oe.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=lt,oe.uniformsList=null,lt}function Ca(N){if(N.uniformsList===null){const q=N.currentProgram.getUniforms();N.uniformsList=mc.seqWithValue(q.seq,N.uniforms)}return N.uniformsList}function bi(N,q){const se=Qe.get(N);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function Ra(N,q,se,oe,K){q.isScene!==!0&&(q=wt),O.resetTextureUnits();const Te=q.fog,Ee=oe.isMeshStandardMaterial?q.environment:null,qe=U===null?w.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Eo,Ge=(oe.isMeshStandardMaterial?ne:C).get(oe.envMap||Ee),ot=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,lt=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ke=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color;let Mt=Or;oe.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Mt=w.toneMapping);const _n=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,dt=_n!==void 0?_n.length:0,Je=Qe.get(oe),di=m.state.lights;if(he===!0&&(ge===!0||N!==b)){const Rn=N===b&&oe.id===R;Me.setState(oe,N,Rn)}let Ct=!1;oe.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==di.state.version||Je.outputColorSpace!==qe||K.isBatchedMesh&&Je.batching===!1||!K.isBatchedMesh&&Je.batching===!0||K.isBatchedMesh&&Je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Je.instancing===!1||!K.isInstancedMesh&&Je.instancing===!0||K.isSkinnedMesh&&Je.skinning===!1||!K.isSkinnedMesh&&Je.skinning===!0||K.isInstancedMesh&&Je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Je.instancingMorph===!1&&K.morphTexture!==null||Je.envMap!==Ge||oe.fog===!0&&Je.fog!==Te||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Me.numPlanes||Je.numIntersection!==Me.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==lt||Je.morphTargets!==Ke||Je.morphNormals!==Et||Je.morphColors!==Nt||Je.toneMapping!==Mt||Je.morphTargetsCount!==dt)&&(Ct=!0):(Ct=!0,Je.__version=oe.version);let yn=Je.currentProgram;Ct===!0&&(yn=_s(oe,q,K));let hi=!1,sn=!1,Ti=!1;const Ft=yn.getUniforms(),Jn=Je.uniforms;if(et.useProgram(yn.program)&&(hi=!0,sn=!0,Ti=!0),oe.id!==R&&(R=oe.id,sn=!0),hi||b!==N){et.buffers.depth.getReversed()?(fe.copy(N.projectionMatrix),qy(fe),Ky(fe),Ft.setValue(Y,"projectionMatrix",fe)):Ft.setValue(Y,"projectionMatrix",N.projectionMatrix),Ft.setValue(Y,"viewMatrix",N.matrixWorldInverse);const Qn=Ft.map.cameraPosition;Qn!==void 0&&Qn.setValue(Y,be.setFromMatrixPosition(N.matrixWorld)),ft.logarithmicDepthBuffer&&Ft.setValue(Y,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ft.setValue(Y,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,sn=!0,Ti=!0)}if(K.isSkinnedMesh){Ft.setOptional(Y,K,"bindMatrix"),Ft.setOptional(Y,K,"bindMatrixInverse");const Rn=K.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ft.setValue(Y,"boneTexture",Rn.boneTexture,O))}K.isBatchedMesh&&(Ft.setOptional(Y,K,"batchingTexture"),Ft.setValue(Y,"batchingTexture",K._matricesTexture,O),Ft.setOptional(Y,K,"batchingIdTexture"),Ft.setValue(Y,"batchingIdTexture",K._indirectTexture,O),Ft.setOptional(Y,K,"batchingColorTexture"),K._colorsTexture!==null&&Ft.setValue(Y,"batchingColorTexture",K._colorsTexture,O));const zi=se.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&st.update(K,se,yn),(sn||Je.receiveShadow!==K.receiveShadow)&&(Je.receiveShadow=K.receiveShadow,Ft.setValue(Y,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Jn.envMap.value=Ge,Jn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&q.environment!==null&&(Jn.envMapIntensity.value=q.environmentIntensity),sn&&(Ft.setValue(Y,"toneMappingExposure",w.toneMappingExposure),Je.needsLights&&Na(Jn,Ti),Te&&oe.fog===!0&&Le.refreshFogUniforms(Jn,Te),Le.refreshMaterialUniforms(Jn,oe,H,ce,m.state.transmissionRenderTarget[N.id]),mc.upload(Y,Ca(Je),Jn,O)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(mc.upload(Y,Ca(Je),Jn,O),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ft.setValue(Y,"center",K.center),Ft.setValue(Y,"modelViewMatrix",K.modelViewMatrix),Ft.setValue(Y,"normalMatrix",K.normalMatrix),Ft.setValue(Y,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Rn=oe.uniformsGroups;for(let Qn=0,kn=Rn.length;Qn<kn;Qn++){const Pa=Rn[Qn];X.update(Pa,yn),X.bind(Pa,yn)}}return yn}function Na(N,q){N.ambientLightColor.needsUpdate=q,N.lightProbe.needsUpdate=q,N.directionalLights.needsUpdate=q,N.directionalLightShadows.needsUpdate=q,N.pointLights.needsUpdate=q,N.pointLightShadows.needsUpdate=q,N.spotLights.needsUpdate=q,N.spotLightShadows.needsUpdate=q,N.rectAreaLights.needsUpdate=q,N.hemisphereLights.needsUpdate=q}function Pc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(N,q,se){Qe.get(N.texture).__webglTexture=q,Qe.get(N.depthTexture).__webglTexture=se;const oe=Qe.get(N);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,q){const se=Qe.get(N);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(N,q=0,se=0){U=N,I=q,k=se;let oe=!0,K=null,Te=!1,Ee=!1;if(N){const Ge=Qe.get(N);if(Ge.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(Y.FRAMEBUFFER,null),oe=!1;else if(Ge.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Ge.__hasExternalTextures)O.rebindTextures(N,Qe.get(N.texture).__webglTexture,Qe.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Ke=N.depthTexture;if(Ge.__boundDepthTexture!==Ke){if(Ke!==null&&Qe.has(Ke)&&(N.width!==Ke.image.width||N.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}const ot=N.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Ee=!0);const lt=Qe.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(lt[q])?K=lt[q][se]:K=lt[q],Te=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?K=Qe.get(N).__webglMultisampledFramebuffer:Array.isArray(lt)?K=lt[se]:K=lt,B.copy(N.viewport),Z.copy(N.scissor),$=N.scissorTest}else B.copy(j).multiplyScalar(H).floor(),Z.copy(te).multiplyScalar(H).floor(),$=Re;if(et.bindFramebuffer(Y.FRAMEBUFFER,K)&&oe&&et.drawBuffers(N,K),et.viewport(B),et.scissor(Z),et.setScissorTest($),Te){const Ge=Qe.get(N.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ge.__webglTexture,se)}else if(Ee){const Ge=Qe.get(N.texture),ot=q||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ge.__webglTexture,se||0,ot)}R=-1},this.readRenderTargetPixels=function(N,q,se,oe,K,Te,Ee){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Qe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ee!==void 0&&(qe=qe[Ee]),qe){et.bindFramebuffer(Y.FRAMEBUFFER,qe);try{const Ge=N.texture,ot=Ge.format,lt=Ge.type;if(!ft.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=N.width-oe&&se>=0&&se<=N.height-K&&Y.readPixels(q,se,oe,K,ct.convert(ot),ct.convert(lt),Te)}finally{const Ge=U!==null?Qe.get(U).__webglFramebuffer:null;et.bindFramebuffer(Y.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(N,q,se,oe,K,Te,Ee){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Qe.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ee!==void 0&&(qe=qe[Ee]),qe){const Ge=N.texture,ot=Ge.format,lt=Ge.type;if(!ft.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=N.width-oe&&se>=0&&se<=N.height-K){et.bindFramebuffer(Y.FRAMEBUFFER,qe);const Ke=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.bufferData(Y.PIXEL_PACK_BUFFER,Te.byteLength,Y.STREAM_READ),Y.readPixels(q,se,oe,K,ct.convert(ot),ct.convert(lt),0);const Et=U!==null?Qe.get(U).__webglFramebuffer:null;et.bindFramebuffer(Y.FRAMEBUFFER,Et);const Nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Yy(Y,Nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Te),Y.deleteBuffer(Ke),Y.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,q=null,se=0){N.isTexture!==!0&&(da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,N=arguments[1]);const oe=Math.pow(2,-se),K=Math.floor(N.image.width*oe),Te=Math.floor(N.image.height*oe),Ee=q!==null?q.x:0,qe=q!==null?q.y:0;O.setTexture2D(N,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,se,0,0,Ee,qe,K,Te),et.unbindTexture()},this.copyTextureToTexture=function(N,q,se=null,oe=null,K=0){N.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,N=arguments[1],q=arguments[2],K=arguments[3]||0,se=null);let Te,Ee,qe,Ge,ot,lt,Ke,Et,Nt;const Mt=N.isCompressedTexture?N.mipmaps[K]:N.image;se!==null?(Te=se.max.x-se.min.x,Ee=se.max.y-se.min.y,qe=se.isBox3?se.max.z-se.min.z:1,Ge=se.min.x,ot=se.min.y,lt=se.isBox3?se.min.z:0):(Te=Mt.width,Ee=Mt.height,qe=Mt.depth||1,Ge=0,ot=0,lt=0),oe!==null?(Ke=oe.x,Et=oe.y,Nt=oe.z):(Ke=0,Et=0,Nt=0);const _n=ct.convert(q.format),dt=ct.convert(q.type);let Je;q.isData3DTexture?(O.setTexture3D(q,0),Je=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(O.setTexture2DArray(q,0),Je=Y.TEXTURE_2D_ARRAY):(O.setTexture2D(q,0),Je=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const di=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ct=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),yn=Y.getParameter(Y.UNPACK_SKIP_PIXELS),hi=Y.getParameter(Y.UNPACK_SKIP_ROWS),sn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Mt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Mt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ge),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,ot),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,lt);const Ti=N.isDataArrayTexture||N.isData3DTexture,Ft=q.isDataArrayTexture||q.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){const Jn=Qe.get(N),zi=Qe.get(q),Rn=Qe.get(Jn.__renderTarget),Qn=Qe.get(zi.__renderTarget);et.bindFramebuffer(Y.READ_FRAMEBUFFER,Rn.__webglFramebuffer),et.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let kn=0;kn<qe;kn++)Ti&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(N).__webglTexture,K,lt+kn),N.isDepthTexture?(Ft&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qe.get(q).__webglTexture,K,Nt+kn),Y.blitFramebuffer(Ge,ot,Te,Ee,Ke,Et,Te,Ee,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Ft?Y.copyTexSubImage3D(Je,K,Ke,Et,Nt+kn,Ge,ot,Te,Ee):Y.copyTexSubImage2D(Je,K,Ke,Et,Nt+kn,Ge,ot,Te,Ee);et.bindFramebuffer(Y.READ_FRAMEBUFFER,null),et.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ft?N.isDataTexture||N.isData3DTexture?Y.texSubImage3D(Je,K,Ke,Et,Nt,Te,Ee,qe,_n,dt,Mt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Je,K,Ke,Et,Nt,Te,Ee,qe,_n,Mt.data):Y.texSubImage3D(Je,K,Ke,Et,Nt,Te,Ee,qe,_n,dt,Mt):N.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,K,Ke,Et,Te,Ee,_n,dt,Mt.data):N.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,K,Ke,Et,Mt.width,Mt.height,_n,Mt.data):Y.texSubImage2D(Y.TEXTURE_2D,K,Ke,Et,Te,Ee,_n,dt,Mt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,di),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ct),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,yn),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,hi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,sn),K===0&&q.generateMipmaps&&Y.generateMipmap(Je),et.unbindTexture()},this.copyTextureToTexture3D=function(N,q,se=null,oe=null,K=0){return N.isTexture!==!0&&(da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,N=arguments[2],q=arguments[3],K=arguments[4]||0),da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,q,se,oe,K)},this.initRenderTarget=function(N){Qe.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),et.unbindTexture()},this.resetState=function(){I=0,k=0,U=null,et.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class af{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(e),this.density=t}clone(){return new af(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ob extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ab{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,s){e*=this.stride,s*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[s+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(t,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new G;class yc{constructor(e,t,s,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=s,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,s=this.data.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let s=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(s=Li(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=kt(s,this.array)),this.data.array[e*this.data.stride+this.offset+t]=s,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this}setXYZ(e,t,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array),o=kt(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),s=kt(s,this.array),o=kt(o,this.array),l=kt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new wi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const o=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nx extends xs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const aa=new G,io=new G,ro=new G,so=new Pe,la=new Pe,ix=new Bt,ec=new G,ca=new G,tc=new G,W0=new Pe,Vd=new Pe,X0=new Pe;class lb extends cn{constructor(e=new nx){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new An;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new ab(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new yc(s,3,0,!1)),no.setAttribute("uv",new yc(s,2,3,!1))}this.geometry=no,this.material=e,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ro.z);const s=this.material.rotation;let o,l;s!==0&&(l=Math.cos(s),o=Math.sin(s));const d=this.center;nc(ec.set(-.5,-.5,0),ro,d,io,o,l),nc(ca.set(.5,-.5,0),ro,d,io,o,l),nc(tc.set(.5,.5,0),ro,d,io,o,l),W0.set(0,0),Vd.set(1,0),X0.set(1,1);let u=e.ray.intersectTriangle(ec,ca,tc,!1,aa);if(u===null&&(nc(ca.set(-.5,.5,0),ro,d,io,o,l),Vd.set(0,1),u=e.ray.intersectTriangle(ec,tc,ca,!1,aa),u===null))return;const f=e.ray.origin.distanceTo(aa);f<e.near||f>e.far||t.push({distance:f,point:aa.clone(),uv:ci.getInterpolation(aa,ec,ca,tc,W0,Vd,X0,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function nc(r,e,t,s,o,l){so.subVectors(r,t).addScalar(.5).multiply(s),o!==void 0?(la.x=l*so.x-o*so.y,la.y=o*so.x+l*so.y):la.copy(so),r.copy(e),r.x+=la.x,r.y+=la.y,r.applyMatrix4(ix)}class ga extends xs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new G,Mc=new G,$0=new Bt,ua=new Cc,ic=new Ac,Gd=new G,Y0=new G;class gc extends cn{constructor(e=new An,t=new ga){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)Sc.fromBufferAttribute(t,o-1),Mc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=Sc.distanceTo(Mc);e.setAttribute("lineDistance",new nn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ic.copy(s.boundingSphere),ic.applyMatrix4(o),ic.radius+=l,e.ray.intersectsSphere(ic)===!1)return;$0.copy(o).invert(),ua.copy(e.ray).applyMatrix4($0);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=u*u,g=this.isLineSegments?2:1,x=s.index,S=s.attributes.position;if(x!==null){const E=Math.max(0,d.start),y=Math.min(x.count,d.start+d.count);for(let T=E,M=y-1;T<M;T+=g){const m=x.getX(T),L=x.getX(T+1),P=rc(this,e,ua,f,m,L);P&&t.push(P)}if(this.isLineLoop){const T=x.getX(y-1),M=x.getX(E),m=rc(this,e,ua,f,T,M);m&&t.push(m)}}else{const E=Math.max(0,d.start),y=Math.min(S.count,d.start+d.count);for(let T=E,M=y-1;T<M;T+=g){const m=rc(this,e,ua,f,T,T+1);m&&t.push(m)}if(this.isLineLoop){const T=rc(this,e,ua,f,y-1,E);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=o.length;l<d;l++){const u=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function rc(r,e,t,s,o,l){const d=r.geometry.attributes.position;if(Sc.fromBufferAttribute(d,o),Mc.fromBufferAttribute(d,l),t.distanceSqToSegment(Sc,Mc,Gd,Y0)>s)return;Gd.applyMatrix4(r.matrixWorld);const f=e.ray.origin.distanceTo(Gd);if(!(f<e.near||f>e.far))return{distance:f,point:Y0.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const q0=new G,K0=new G;class cb extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let o=0,l=t.count;o<l;o+=2)q0.fromBufferAttribute(t,o),K0.fromBufferAttribute(t,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+q0.distanceTo(K0);e.setAttribute("lineDistance",new nn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ub extends In{constructor(e,t,s,o,l,d,u,f,g){super(e,t,s,o,l,d,u,f,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,o=this.getPoint(0),l=0;t.push(0);for(let d=1;d<=e;d++)s=this.getPoint(d/e),l+=s.distanceTo(o),t.push(l),o=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths();let o=0;const l=s.length;let d;t?d=t:d=e*s[l-1];let u=0,f=l-1,g;for(;u<=f;)if(o=Math.floor(u+(f-u)/2),g=s[o]-d,g<0)u=o+1;else if(g>0)f=o-1;else{f=o;break}if(o=f,s[o]===d)return o/(l-1);const x=s[o],S=s[o+1]-x,E=(d-x)/S;return(o+E)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const d=this.getPoint(o),u=this.getPoint(l),f=t||(d.isVector2?new Pe:new G);return f.copy(u).sub(d).normalize(),f}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){const s=new G,o=[],l=[],d=[],u=new G,f=new Bt;for(let E=0;E<=e;E++){const y=E/e;o[E]=this.getTangentAt(y,new G)}l[0]=new G,d[0]=new G;let g=Number.MAX_VALUE;const x=Math.abs(o[0].x),v=Math.abs(o[0].y),S=Math.abs(o[0].z);x<=g&&(g=x,s.set(1,0,0)),v<=g&&(g=v,s.set(0,1,0)),S<=g&&s.set(0,0,1),u.crossVectors(o[0],s).normalize(),l[0].crossVectors(o[0],u),d[0].crossVectors(o[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),d[E]=d[E-1].clone(),u.crossVectors(o[E-1],o[E]),u.length()>Number.EPSILON){u.normalize();const y=Math.acos(vn(o[E-1].dot(o[E]),-1,1));l[E].applyMatrix4(f.makeRotationAxis(u,y))}d[E].crossVectors(o[E],l[E])}if(t===!0){let E=Math.acos(vn(l[0].dot(l[e]),-1,1));E/=e,o[0].dot(u.crossVectors(l[0],l[e]))>0&&(E=-E);for(let y=1;y<=e;y++)l[y].applyMatrix4(f.makeRotationAxis(o[y],E*y)),d[y].crossVectors(o[y],l[y])}return{tangents:o,normals:l,binormals:d}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lf extends ki{constructor(e=0,t=0,s=1,o=1,l=0,d=Math.PI*2,u=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=d,this.aClockwise=u,this.aRotation=f}getPoint(e,t=new Pe){const s=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const d=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(d?l=0:l=o),this.aClockwise===!0&&!d&&(l===o?l=-o:l=l-o);const u=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(u),g=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const x=Math.cos(this.aRotation),v=Math.sin(this.aRotation),S=f-this.aX,E=g-this.aY;f=S*x-E*v+this.aX,g=S*v+E*x+this.aY}return s.set(f,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class db extends lf{constructor(e,t,s,o,l,d){super(e,t,s,s,o,l,d),this.isArcCurve=!0,this.type="ArcCurve"}}function cf(){let r=0,e=0,t=0,s=0;function o(l,d,u,f){r=l,e=u,t=-3*l+3*d-2*u-f,s=2*l-2*d+u+f}return{initCatmullRom:function(l,d,u,f,g){o(d,u,g*(u-l),g*(f-d))},initNonuniformCatmullRom:function(l,d,u,f,g,x,v){let S=(d-l)/g-(u-l)/(g+x)+(u-d)/x,E=(u-d)/x-(f-d)/(x+v)+(f-u)/v;S*=x,E*=x,o(d,u,S,E)},calc:function(l){const d=l*l,u=d*l;return r+e*l+t*d+s*u}}}const sc=new G,Wd=new cf,Xd=new cf,$d=new cf;class hb extends ki{constructor(e=[],t=!1,s="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=o}getPoint(e,t=new G){const s=t,o=this.points,l=o.length,d=(l-(this.closed?0:1))*e;let u=Math.floor(d),f=d-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/l)+1)*l:f===0&&u===l-1&&(u=l-2,f=1);let g,x;this.closed||u>0?g=o[(u-1)%l]:(sc.subVectors(o[0],o[1]).add(o[0]),g=sc);const v=o[u%l],S=o[(u+1)%l];if(this.closed||u+2<l?x=o[(u+2)%l]:(sc.subVectors(o[l-1],o[l-2]).add(o[l-1]),x=sc),this.curveType==="centripetal"||this.curveType==="chordal"){const E=this.curveType==="chordal"?.5:.25;let y=Math.pow(g.distanceToSquared(v),E),T=Math.pow(v.distanceToSquared(S),E),M=Math.pow(S.distanceToSquared(x),E);T<1e-4&&(T=1),y<1e-4&&(y=T),M<1e-4&&(M=T),Wd.initNonuniformCatmullRom(g.x,v.x,S.x,x.x,y,T,M),Xd.initNonuniformCatmullRom(g.y,v.y,S.y,x.y,y,T,M),$d.initNonuniformCatmullRom(g.z,v.z,S.z,x.z,y,T,M)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(g.x,v.x,S.x,x.x,this.tension),Xd.initCatmullRom(g.y,v.y,S.y,x.y,this.tension),$d.initCatmullRom(g.z,v.z,S.z,x.z,this.tension));return s.set(Wd.calc(f),Xd.calc(f),$d.calc(f)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(new G().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Z0(r,e,t,s,o){const l=(s-e)*.5,d=(o-t)*.5,u=r*r,f=r*u;return(2*t-2*s+l+d)*f+(-3*t+3*s-2*l-d)*u+l*r+t}function fb(r,e){const t=1-r;return t*t*e}function pb(r,e){return 2*(1-r)*r*e}function mb(r,e){return r*r*e}function xa(r,e,t,s){return fb(r,e)+pb(r,t)+mb(r,s)}function gb(r,e){const t=1-r;return t*t*t*e}function xb(r,e){const t=1-r;return 3*t*t*r*e}function vb(r,e){return 3*(1-r)*r*r*e}function _b(r,e){return r*r*r*e}function va(r,e,t,s,o){return gb(r,e)+xb(r,t)+vb(r,s)+_b(r,o)}class rx extends ki{constructor(e=new Pe,t=new Pe,s=new Pe,o=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=o}getPoint(e,t=new Pe){const s=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return s.set(va(e,o.x,l.x,d.x,u.x),va(e,o.y,l.y,d.y,u.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yb extends ki{constructor(e=new G,t=new G,s=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=o}getPoint(e,t=new G){const s=t,o=this.v0,l=this.v1,d=this.v2,u=this.v3;return s.set(va(e,o.x,l.x,d.x,u.x),va(e,o.y,l.y,d.y,u.y),va(e,o.z,l.z,d.z,u.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sx extends ki{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sb extends ki{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends ki{constructor(e=new Pe,t=new Pe,s=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new Pe){const s=t,o=this.v0,l=this.v1,d=this.v2;return s.set(xa(e,o.x,l.x,d.x),xa(e,o.y,l.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mb extends ki{constructor(e=new G,t=new G,s=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new G){const s=t,o=this.v0,l=this.v1,d=this.v2;return s.set(xa(e,o.x,l.x,d.x),xa(e,o.y,l.y,d.y),xa(e,o.z,l.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ax extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){const s=t,o=this.points,l=(o.length-1)*e,d=Math.floor(l),u=l-d,f=o[d===0?d:d-1],g=o[d],x=o[d>o.length-2?o.length-1:d+1],v=o[d>o.length-3?o.length-1:d+2];return s.set(Z0(u,f.x,g.x,x.x,v.x),Z0(u,f.y,g.y,x.y,v.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const o=e.points[t];this.points.push(new Pe().fromArray(o))}return this}}var J0=Object.freeze({__proto__:null,ArcCurve:db,CatmullRomCurve3:hb,CubicBezierCurve:rx,CubicBezierCurve3:yb,EllipseCurve:lf,LineCurve:sx,LineCurve3:Sb,QuadraticBezierCurve:ox,QuadraticBezierCurve3:Mb,SplineCurve:ax});class Eb extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new J0[s](t,e))}return this}getPoint(e,t){const s=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=s){const d=o[l]-s,u=this.curves[l],f=u.getLength(),g=f===0?0:1-d/f;return u.getPointAt(g,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let s=0,o=this.curves.length;s<o;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let s;for(let o=0,l=this.curves;o<l.length;o++){const d=l[o],u=d.isEllipseCurve?e*2:d.isLineCurve||d.isLineCurve3?1:d.isSplineCurve?e*d.points.length:e,f=d.getPoints(u);for(let g=0;g<f.length;g++){const x=f[g];s&&s.equals(x)||(t.push(x),s=x)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){const o=e.curves[t];this.curves.push(new J0[o.type]().fromJSON(o))}return this}}class Q0 extends Eb{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const s=new sx(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,o){const l=new ox(this.currentPoint.clone(),new Pe(e,t),new Pe(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}bezierCurveTo(e,t,s,o,l,d){const u=new rx(this.currentPoint.clone(),new Pe(e,t),new Pe(s,o),new Pe(l,d));return this.curves.push(u),this.currentPoint.set(l,d),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),s=new ax(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,o,l,d){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+u,t+f,s,o,l,d),this}absarc(e,t,s,o,l,d){return this.absellipse(e,t,s,s,o,l,d),this}ellipse(e,t,s,o,l,d,u,f){const g=this.currentPoint.x,x=this.currentPoint.y;return this.absellipse(e+g,t+x,s,o,l,d,u,f),this}absellipse(e,t,s,o,l,d,u,f){const g=new lf(e,t,s,o,l,d,u,f);if(this.curves.length>0){const v=g.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(g);const x=g.getPoint(1);return this.currentPoint.copy(x),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class So extends An{constructor(e=1,t=1,s=1,o=32,l=1,d=!1,u=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:s,radialSegments:o,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:f};const g=this;o=Math.floor(o),l=Math.floor(l);const x=[],v=[],S=[],E=[];let y=0;const T=[],M=s/2;let m=0;L(),d===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(x),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(E,2));function L(){const w=new G,D=new G;let I=0;const k=(t-e)/s;for(let U=0;U<=l;U++){const R=[],b=U/l,B=b*(t-e)+e;for(let Z=0;Z<=o;Z++){const $=Z/o,ae=$*f+u,F=Math.sin(ae),ie=Math.cos(ae);D.x=B*F,D.y=-b*s+M,D.z=B*ie,v.push(D.x,D.y,D.z),w.set(F,k,ie).normalize(),S.push(w.x,w.y,w.z),E.push($,1-b),R.push(y++)}T.push(R)}for(let U=0;U<o;U++)for(let R=0;R<l;R++){const b=T[R][U],B=T[R+1][U],Z=T[R+1][U+1],$=T[R][U+1];(e>0||R!==0)&&(x.push(b,B,$),I+=3),(t>0||R!==l-1)&&(x.push(B,Z,$),I+=3)}g.addGroup(m,I,0),m+=I}function P(w){const D=y,I=new Pe,k=new G;let U=0;const R=w===!0?e:t,b=w===!0?1:-1;for(let Z=1;Z<=o;Z++)v.push(0,M*b,0),S.push(0,b,0),E.push(.5,.5),y++;const B=y;for(let Z=0;Z<=o;Z++){const ae=Z/o*f+u,F=Math.cos(ae),ie=Math.sin(ae);k.x=R*ie,k.y=M*b,k.z=R*F,v.push(k.x,k.y,k.z),S.push(0,b,0),I.x=F*.5+.5,I.y=ie*.5*b+.5,E.push(I.x,I.y),y++}for(let Z=0;Z<o;Z++){const $=D+Z,ae=B+Z;w===!0?x.push(ae,ae+1,$):x.push(ae+1,ae,$),U+=3}g.addGroup(m,U,w===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lx extends Q0{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let s=0,o=this.holes.length;s<o;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){const o=e.holes[t];this.holes.push(new Q0().fromJSON(o))}return this}}const wb={triangulate:function(r,e,t=2){const s=e&&e.length,o=s?e[0]*t:r.length;let l=cx(r,0,o,t,!0);const d=[];if(!l||l.next===l.prev)return d;let u,f,g,x,v,S,E;if(s&&(l=Rb(r,e,l,t)),r.length>80*t){u=g=r[0],f=x=r[1];for(let y=t;y<o;y+=t)v=r[y],S=r[y+1],v<u&&(u=v),S<f&&(f=S),v>g&&(g=v),S>x&&(x=S);E=Math.max(g-u,x-f),E=E!==0?32767/E:0}return Ma(l,d,t,u,f,E,0),d}};function cx(r,e,t,s,o){let l,d;if(o===Bb(r,e,t,s)>0)for(l=e;l<t;l+=s)d=eg(l,r[l],r[l+1],d);else for(l=t-s;l>=e;l-=s)d=eg(l,r[l],r[l+1],d);return d&&Nc(d,d.next)&&(wa(d),d=d.next),d}function ms(r,e){if(!r)return r;e||(e=r);let t=r,s;do if(s=!1,!t.steiner&&(Nc(t,t.next)||qt(t.prev,t,t.next)===0)){if(wa(t),t=e=t.prev,t===t.next)break;s=!0}else t=t.next;while(s||t!==e);return e}function Ma(r,e,t,s,o,l,d){if(!r)return;!d&&l&&Ib(r,s,o,l);let u=r,f,g;for(;r.prev!==r.next;){if(f=r.prev,g=r.next,l?Tb(r,s,o,l):bb(r)){e.push(f.i/t|0),e.push(r.i/t|0),e.push(g.i/t|0),wa(r),r=g.next,u=g.next;continue}if(r=g,r===u){d?d===1?(r=Ab(ms(r),e,t),Ma(r,e,t,s,o,l,2)):d===2&&Cb(r,e,t,s,o,l):Ma(ms(r),e,t,s,o,l,1);break}}}function bb(r){const e=r.prev,t=r,s=r.next;if(qt(e,t,s)>=0)return!1;const o=e.x,l=t.x,d=s.x,u=e.y,f=t.y,g=s.y,x=o<l?o<d?o:d:l<d?l:d,v=u<f?u<g?u:g:f<g?f:g,S=o>l?o>d?o:d:l>d?l:d,E=u>f?u>g?u:g:f>g?f:g;let y=s.next;for(;y!==e;){if(y.x>=x&&y.x<=S&&y.y>=v&&y.y<=E&&lo(o,u,l,f,d,g,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Tb(r,e,t,s){const o=r.prev,l=r,d=r.next;if(qt(o,l,d)>=0)return!1;const u=o.x,f=l.x,g=d.x,x=o.y,v=l.y,S=d.y,E=u<f?u<g?u:g:f<g?f:g,y=x<v?x<S?x:S:v<S?v:S,T=u>f?u>g?u:g:f>g?f:g,M=x>v?x>S?x:S:v>S?v:S,m=Bh(E,y,e,t,s),L=Bh(T,M,e,t,s);let P=r.prevZ,w=r.nextZ;for(;P&&P.z>=m&&w&&w.z<=L;){if(P.x>=E&&P.x<=T&&P.y>=y&&P.y<=M&&P!==o&&P!==d&&lo(u,x,f,v,g,S,P.x,P.y)&&qt(P.prev,P,P.next)>=0||(P=P.prevZ,w.x>=E&&w.x<=T&&w.y>=y&&w.y<=M&&w!==o&&w!==d&&lo(u,x,f,v,g,S,w.x,w.y)&&qt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;P&&P.z>=m;){if(P.x>=E&&P.x<=T&&P.y>=y&&P.y<=M&&P!==o&&P!==d&&lo(u,x,f,v,g,S,P.x,P.y)&&qt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;w&&w.z<=L;){if(w.x>=E&&w.x<=T&&w.y>=y&&w.y<=M&&w!==o&&w!==d&&lo(u,x,f,v,g,S,w.x,w.y)&&qt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Ab(r,e,t){let s=r;do{const o=s.prev,l=s.next.next;!Nc(o,l)&&ux(o,s,s.next,l)&&Ea(o,l)&&Ea(l,o)&&(e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),wa(s),wa(s.next),s=r=l),s=s.next}while(s!==r);return ms(s)}function Cb(r,e,t,s,o,l){let d=r;do{let u=d.next.next;for(;u!==d.prev;){if(d.i!==u.i&&Ob(d,u)){let f=dx(d,u);d=ms(d,d.next),f=ms(f,f.next),Ma(d,e,t,s,o,l,0),Ma(f,e,t,s,o,l,0);return}u=u.next}d=d.next}while(d!==r)}function Rb(r,e,t,s){const o=[];let l,d,u,f,g;for(l=0,d=e.length;l<d;l++)u=e[l]*s,f=l<d-1?e[l+1]*s:r.length,g=cx(r,u,f,s,!1),g===g.next&&(g.steiner=!0),o.push(kb(g));for(o.sort(Nb),l=0;l<o.length;l++)t=Pb(o[l],t);return t}function Nb(r,e){return r.x-e.x}function Pb(r,e){const t=Lb(r,e);if(!t)return e;const s=dx(t,r);return ms(s,s.next),ms(t,t.next)}function Lb(r,e){let t=e,s=-1/0,o;const l=r.x,d=r.y;do{if(d<=t.y&&d>=t.next.y&&t.next.y!==t.y){const S=t.x+(d-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(S<=l&&S>s&&(s=S,o=t.x<t.next.x?t:t.next,S===l))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,f=o.x,g=o.y;let x=1/0,v;t=o;do l>=t.x&&t.x>=f&&l!==t.x&&lo(d<g?l:s,d,f,g,d<g?s:l,d,t.x,t.y)&&(v=Math.abs(d-t.y)/(l-t.x),Ea(t,r)&&(v<x||v===x&&(t.x>o.x||t.x===o.x&&Db(o,t)))&&(o=t,x=v)),t=t.next;while(t!==u);return o}function Db(r,e){return qt(r.prev,r,e.prev)<0&&qt(e.next,r,r.next)<0}function Ib(r,e,t,s){let o=r;do o.z===0&&(o.z=Bh(o.x,o.y,e,t,s)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,Ub(o)}function Ub(r){let e,t,s,o,l,d,u,f,g=1;do{for(t=r,r=null,l=null,d=0;t;){for(d++,s=t,u=0,e=0;e<g&&(u++,s=s.nextZ,!!s);e++);for(f=g;u>0||f>0&&s;)u!==0&&(f===0||!s||t.z<=s.z)?(o=t,t=t.nextZ,u--):(o=s,s=s.nextZ,f--),l?l.nextZ=o:r=o,o.prevZ=l,l=o;t=s}l.nextZ=null,g*=2}while(d>1);return r}function Bh(r,e,t,s,o){return r=(r-t)*o|0,e=(e-s)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function kb(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function lo(r,e,t,s,o,l,d,u){return(o-d)*(e-u)>=(r-d)*(l-u)&&(r-d)*(s-u)>=(t-d)*(e-u)&&(t-d)*(l-u)>=(o-d)*(s-u)}function Ob(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Fb(r,e)&&(Ea(r,e)&&Ea(e,r)&&zb(r,e)&&(qt(r.prev,r,e.prev)||qt(r,e.prev,e))||Nc(r,e)&&qt(r.prev,r,r.next)>0&&qt(e.prev,e,e.next)>0)}function qt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Nc(r,e){return r.x===e.x&&r.y===e.y}function ux(r,e,t,s){const o=ac(qt(r,e,t)),l=ac(qt(r,e,s)),d=ac(qt(t,s,r)),u=ac(qt(t,s,e));return!!(o!==l&&d!==u||o===0&&oc(r,t,e)||l===0&&oc(r,s,e)||d===0&&oc(t,r,s)||u===0&&oc(t,e,s))}function oc(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ac(r){return r>0?1:r<0?-1:0}function Fb(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&ux(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ea(r,e){return qt(r.prev,r,r.next)<0?qt(r,e,r.next)>=0&&qt(r,r.prev,e)>=0:qt(r,e,r.prev)<0||qt(r,r.next,e)<0}function zb(r,e){let t=r,s=!1;const o=(r.x+e.x)/2,l=(r.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(s=!s),t=t.next;while(t!==r);return s}function dx(r,e){const t=new jh(r.i,r.x,r.y),s=new jh(e.i,e.x,e.y),o=r.next,l=e.prev;return r.next=e,e.prev=r,t.next=o,o.prev=t,s.next=t,t.prev=s,l.next=s,s.prev=l,s}function eg(r,e,t,s){const o=new jh(r,e,t);return s?(o.next=s.next,o.prev=s,s.next.prev=o,s.next=o):(o.prev=o,o.next=o),o}function wa(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function jh(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bb(r,e,t,s){let o=0;for(let l=e,d=t-s;l<t;l+=s)o+=(r[d]-r[l])*(r[l+1]+r[d+1]),d=l;return o}class _a{static area(e){const t=e.length;let s=0;for(let o=t-1,l=0;l<t;o=l++)s+=e[o].x*e[l].y-e[l].x*e[o].y;return s*.5}static isClockWise(e){return _a.area(e)<0}static triangulateShape(e,t){const s=[],o=[],l=[];tg(e),ng(s,e);let d=e.length;t.forEach(tg);for(let f=0;f<t.length;f++)o.push(d),d+=t[f].length,ng(s,t[f]);const u=wb.triangulate(s,o);for(let f=0;f<u.length;f+=3)l.push(u.slice(f,f+3));return l}}function tg(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function ng(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class po extends An{constructor(e=.5,t=1,s=32,o=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:o,thetaStart:l,thetaLength:d},s=Math.max(3,s),o=Math.max(1,o);const u=[],f=[],g=[],x=[];let v=e;const S=(t-e)/o,E=new G,y=new Pe;for(let T=0;T<=o;T++){for(let M=0;M<=s;M++){const m=l+M/s*d;E.x=v*Math.cos(m),E.y=v*Math.sin(m),f.push(E.x,E.y,E.z),g.push(0,0,1),y.x=(E.x/t+1)/2,y.y=(E.y/t+1)/2,x.push(y.x,y.y)}v+=S}for(let T=0;T<o;T++){const M=T*(s+1);for(let m=0;m<s;m++){const L=m+M,P=L,w=L+s+1,D=L+s+2,I=L+1;u.push(P,w,I),u.push(w,D,I)}}this.setIndex(u),this.setAttribute("position",new nn(f,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class uf extends An{constructor(e=new lx([new Pe(0,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const s=[],o=[],l=[],d=[];let u=0,f=0;if(Array.isArray(e)===!1)g(e);else for(let x=0;x<e.length;x++)g(e[x]),this.addGroup(u,f,x),u+=f,f=0;this.setIndex(s),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(l,3)),this.setAttribute("uv",new nn(d,2));function g(x){const v=o.length/3,S=x.extractPoints(t);let E=S.shape;const y=S.holes;_a.isClockWise(E)===!1&&(E=E.reverse());for(let M=0,m=y.length;M<m;M++){const L=y[M];_a.isClockWise(L)===!0&&(y[M]=L.reverse())}const T=_a.triangulateShape(E,y);for(let M=0,m=y.length;M<m;M++){const L=y[M];E=E.concat(L)}for(let M=0,m=E.length;M<m;M++){const L=E[M];o.push(L.x,L.y,0),l.push(0,0,1),d.push(L.x,L.y)}for(let M=0,m=T.length;M<m;M++){const L=T[M],P=L[0]+v,w=L[1]+v,D=L[2]+v;s.push(P,w,D),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return jb(t,e)}static fromJSON(e,t){const s=[];for(let o=0,l=e.shapes.length;o<l;o++){const d=t[e.shapes[o]];s.push(d)}return new uf(s,e.curveSegments)}}function jb(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,s=r.length;t<s;t++){const o=r[t];e.shapes.push(o.uuid)}else e.shapes.push(r.uuid);return e}class Yt extends xs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fg,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hb extends hx{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yd=new Bt,ig=new G,rg=new G;class Vb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sf,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(ig),rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rg),t.updateMatrixWorld(),Yd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Gb extends Vb{constructor(){super(new Kg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sg extends hx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Gb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const og=new Bt;class Wb{constructor(e,t,s=0,o=1/0){this.ray=new Cc(e,t),this.near=s,this.far=o,this.camera=null,this.layers=new rf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return og.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(og),this}intersectObject(e,t=!0,s=[]){return Hh(e,this,s,t),s.sort(ag),s}intersectObjects(e,t=!0,s=[]){for(let o=0,l=e.length;o<l;o++)Hh(e[o],this,s,t);return s.sort(ag),s}}function ag(r,e){return r.distance-e.distance}function Hh(r,e,t,s){let o=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(o=!1),o===!0&&s===!0){const l=r.children;for(let d=0,u=l.length;d<u;d++)Hh(l[d],e,t,!0)}}class lg{constructor(e=1,t=0,s=0){return this.radius=e,this.phi=t,this.theta=s,this}set(e,t,s){return this.radius=e,this.phi=t,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,s){return this.radius=Math.sqrt(e*e+t*t+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Xb extends cb{constructor(e=10,t=10,s=4473924,o=8947848){s=new _t(s),o=new _t(o);const l=t/2,d=e/t,u=e/2,f=[],g=[];for(let S=0,E=0,y=-u;S<=t;S++,y+=d){f.push(-u,0,y,u,0,y),f.push(y,0,-u,y,0,u);const T=S===l?s:o;T.toArray(g,E),E+=3,T.toArray(g,E),E+=3,T.toArray(g,E),E+=3,T.toArray(g,E),E+=3}const x=new An;x.setAttribute("position",new nn(f,3)),x.setAttribute("color",new nn(g,3));const v=new ga({vertexColors:!0,toneMapped:!1});super(x,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class $b extends gs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kh);const cg={type:"change"},df={type:"start"},fx={type:"end"},lc=new Cc,ug=new Dr,Yb=Math.cos(70*Xy.DEG2RAD),ln=new G,Vn=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6;class qb extends $b{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new ps,this._lastTargetPosition=new G,this._quat=new ps().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lg,this._sphericalDelta=new lg,this._scale=1,this._panOffset=new G,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new G,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Zb.bind(this),this._onPointerDown=Kb.bind(this),this._onPointerUp=Jb.bind(this),this._onContextMenu=s2.bind(this),this._onMouseWheel=t2.bind(this),this._onKeyDown=n2.bind(this),this._onTouchStart=i2.bind(this),this._onTouchMove=r2.bind(this),this._onMouseDown=Qb.bind(this),this._onMouseMove=e2.bind(this),this._interceptControlDown=o2.bind(this),this._interceptControlUp=a2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cg),this.update(),this.state=Ot.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=Vn:s>Math.PI&&(s-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const d=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=d!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let d=null;if(this.object.isPerspectiveCamera){const u=ln.length();d=this._clampDistance(u*this._scale);const f=u-d;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const u=new G(this._mouse.x,this._mouse.y,0);u.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const g=new G(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(u),this.object.updateMatrixWorld(),d=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;d!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(d).add(this.object.position):(lc.origin.copy(this.object.position),lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lc.direction))<Yb?this.object.lookAt(this.target):(ug.setFromNormalAndCoplanarPoint(this.object.up,this.target),lc.intersectPlane(ug,this.target))))}else if(this.object.isOrthographicCamera){const d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),d!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(cg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const s=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/s.clientHeight,this.object.matrix),this._panUp(2*t*l/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),o=e-s.left,l=t-s.top,d=s.width,u=s.height;this._mouse.x=o/d*2-1,this._mouse.y=-(l/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(s,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),o=.5*(e.pageX+s.x),l=.5*(e.pageY+s.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),s=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),s=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const d=(e.pageX+t.x)*.5,u=(e.pageY+t.y)*.5;this._updateZoomParameters(d,u)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Kb(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r)))}function Zb(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function Jb(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fx),this.state=Ot.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Qb(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=Ot.DOLLY;break;case co.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ot.ROTATE}break;case co.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(df)}function e2(r){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function t2(r){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(r.preventDefault(),this.dispatchEvent(df),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(fx))}function n2(r){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(r)}function i2(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(r),this.state=Ot.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(r),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=Ot.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(df)}function r2(r){switch(this._trackPointer(r),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=Ot.NONE}}function s2(r){this.enabled!==!1&&r.preventDefault()}function o2(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function a2(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const fa=(r,e,t=0)=>[r,t,-e];function pa(r,e="#38bdf8",t="rgba(5,8,13,0.78)"){const s=document.createElement("canvas");s.width=256,s.height=64;const o=s.getContext("2d");o.fillStyle=t,o.beginPath(),o.roundRect(6,8,244,48,10),o.fill(),o.strokeStyle=e,o.lineWidth=3,o.stroke(),o.font="bold 26px Inter, sans-serif",o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",o.fillText(r,128,33);const l=new ub(s);l.needsUpdate=!0;const d=new nx({map:l,transparent:!0,depthTest:!1}),u=new lb(d);return u.scale.set(2.4,.6,1),u}function l2(r){const e=new ui;e.userData={robotId:r};const t=new Yt({color:1450030,metalness:.65,roughness:.35}),s=new ht(new Gt(.95,.24,.68),t);s.position.y=.2,s.castShadow=!0,s.receiveShadow=!0,e.add(s);const o=new Yt({color:2241095,metalness:.5,roughness:.4}),l=new ht(new Gt(.84,.08,.58),o);l.position.y=.35,l.castShadow=!0,e.add(l);const d=new Yt({color:55551,emissive:55551,emissiveIntensity:1.5,roughness:.2}),u=new ht(new Gt(.98,.045,.71),d);u.position.y=.26,u.name="ledStrip",e.add(u);const f=new ht(new Gt(.06,.08,.42),new Yt({color:14742270,emissive:3718648,emissiveIntensity:1.8}));f.position.set(.47,.29,0),e.add(f);const g=new So(.11,.11,.09,14);g.rotateX(Math.PI/2);const x=new Yt({color:988970,roughness:.85,metalness:.1}),v=[[.28,.36],[.28,-.36],[-.28,.36],[-.28,-.36]];for(const[m,L]of v){const P=new ht(g,x);P.position.set(m,.11,L),P.castShadow=!0,e.add(P)}const S=new ht(new So(.09,.11,.11,16),new Yt({color:959977,emissive:165063,emissiveIntensity:.9,metalness:.8,roughness:.15}));S.position.set(.26,.44,0),e.add(S);const E=new Yt({color:14261074,roughness:.72,metalness:.05}),y=new ht(new Gt(.54,.38,.46),E);y.position.set(-.08,.58,0),y.castShadow=!0,y.visible=!1,y.name="cargoBox";const T=new ht(new Gt(.55,.05,.12),new Yt({color:3718648,roughness:.4}));T.position.set(0,.18,0),y.add(T),e.add(y);const M=new ht(new po(.62,.72,32),new Di({color:55551,side:Gn,transparent:!0,opacity:.22}));return M.rotation.x=-Math.PI/2,M.position.y=.02,M.name="selectRing",e.add(M),e}function xc(r,e,t=3.2,s=1.1){const o=new ui;o.position.set(r,0,e);const l=new Yt({color:2504009,metalness:.72,roughness:.35}),d=new Yt({color:959977,metalness:.45,roughness:.45}),u=[11828292,9265976,3900150,4674921,165063,14251782],f=2.8;for(const x of[-t/2,t/2])for(const v of[-s/2,s/2]){const S=new ht(new Gt(.09,f,.09),l);S.position.set(x,f/2,v),S.castShadow=!0,S.receiveShadow=!0,o.add(S)}return[.22,1.12,2.02].forEach((x,v)=>{const S=new ht(new Gt(t+.06,.07,s+.06),d);S.position.y=x,S.castShadow=!0,S.receiveShadow=!0,o.add(S);for(let E=0;E<2;E++){const y=-t/4+E*(t/2),T=new ht(new Gt(1.15,.08,.9),new Yt({color:7031855,roughness:.9}));T.position.set(y,x+.08,0),o.add(T);const M=Math.abs(Math.floor(r*7+e*13+v*3+E*5));if(M%5!==0){const m=.42+M%3*.1,L=new ht(new Gt(.95,m,.72),new Yt({color:u[M%u.length],roughness:.65,metalness:.1}));L.position.set(y,x+.12+m/2,0),L.castShadow=!0,L.receiveShadow=!0,o.add(L)}}}),o}function c2(r){const e=new ui,t=r.nodes.map(w=>w.pose.x),s=r.nodes.map(w=>w.pose.y),o=Math.min(...t)-3.5,l=Math.max(...t)+3.5,d=Math.min(...s)-3.2,u=Math.max(...s)+3.2,f=l-o,g=u-d,x=(o+l)/2,v=-(d+u)/2,S=new ht(new Br(f,g),new Yt({color:725532,roughness:.88,metalness:.12}));S.rotation.x=-Math.PI/2,S.position.set(x,0,v),S.receiveShadow=!0,e.add(S);const E=new Xb(Math.max(f,g)+2,Math.round(Math.max(f,g)+2),1454412,991027);E.position.set(x,.006,v),e.add(E);const y=new Yt({color:923430,roughness:.65,metalness:.45,transparent:!0,opacity:.55}),T=new ht(new Gt(f,3.2,.2),y);T.position.set(x,1.6,v-g/2),e.add(T);const M=new ht(new Gt(.2,3.2,g),y);M.position.set(x-f/2,1.6,v),e.add(M);const m=new ht(new Gt(.2,3.2,g),y);m.position.set(x+f/2,1.6,v),e.add(m);const L=new Map(r.nodes.map(w=>[w.id,w])),P=new Di({color:1981023});for(const w of r.edges){const D=L.get(w.start_node),I=L.get(w.end_node);if(!D||!I)continue;const k=I.pose.x-D.pose.x,U=I.pose.y-D.pose.y,R=Math.hypot(k,U),b=new ht(new Br(R,.62),P);b.rotation.x=-Math.PI/2,b.rotation.z=Math.atan2(U,k),b.position.set((D.pose.x+I.pose.x)/2,.012,-(D.pose.y+I.pose.y)/2),e.add(b)}for(const w of r.zones){if(!w.polygon||w.polygon.length<3)continue;const D=new lx;w.polygon.forEach(([R,b],B)=>{B===0?D.moveTo(R,b):D.lineTo(R,b)}),D.closePath();const I=new uf(D);I.rotateX(-Math.PI/2);const k=w.zone_type==="speed_limit"?16096779:w.zone_type==="keep_out"?15680580:10033947,U=new ht(I,new Di({color:k,transparent:!0,opacity:w.active?.14:.04,side:Gn}));U.position.y=.018,e.add(U)}for(const w of r.assets){const[D,,I]=fa(w.pose.x,w.pose.y);if(w.asset_type==="pick_station"){const k=new ht(new Gt(1.7,.06,1.5),new Yt({color:805486,emissive:165063,emissiveIntensity:.45}));k.position.set(D,.03,I),e.add(k);const U=new ht(new Gt(.18,1.6,.18),new Yt({color:55551,emissive:55551,emissiveIntensity:.6}));U.position.set(D-.72,.8,I-.62),e.add(U);const R=pa(w.parent_node.toUpperCase(),"#38bdf8");R.position.set(D,1.9,I),e.add(R)}else if(w.asset_type==="drop_station"){const k=new ht(new Gt(1.8,.07,1.6),new Yt({color:413243,emissive:1096065,emissiveIntensity:.5}));k.position.set(D,.035,I),e.add(k);const U=new ht(new Gt(.22,2.2,1.7),new Yt({color:1976635,metalness:.6,roughness:.35}));U.position.set(D+.95,1.1,I),e.add(U);const R=pa(w.parent_node.toUpperCase(),"#34d399");R.position.set(D,2.1,I),e.add(R)}else if(w.asset_type==="charging_station"){const k=new ht(new So(.75,.82,.08,24),new Yt({color:7877903,emissive:16096779,emissiveIntensity:.65}));k.position.set(D,.04,I),e.add(k);const U=new ht(new Gt(.35,1.35,.35),new Yt({color:1976635,metalness:.7,roughness:.3}));U.position.set(D,.68,I+(I<0?-.9:.9)),U.castShadow=!0,e.add(U);const R=new ht(new Gt(.18,.35,.4),new Yt({color:16498468,emissive:16096779,emissiveIntensity:1.4}));R.position.set(D,1,I+(I<0?-.9:.9)),e.add(R);const b=pa("CHG","#fbbf24");b.scale.set(1.5,.42,1),b.position.set(D,1.75,I+(I<0?-.9:.9)),e.add(b)}}if(r.name==="warehouse-ai-2"){const w=[4,0,-4],D=[-7.5,-2.5,2.5,7.5];for(const k of w)for(const U of D)k===4&&U===-2.5||e.add(xc(U,-k,3,1.05));const I=[["AISLE A",-10,-7.2],["AISLE B",-10,-3.2],["AISLE C",-10,.8],["AISLE D",-10,4.8]];for(const[k,U,R]of I){const b=pa(k,"#94a3b8","rgba(10,16,25,0.65)");b.scale.set(2,.48,1),b.position.set(U,.45,R),e.add(b)}}else for(const w of[-2.5,2.5])e.add(xc(w,-1.5,2.6,.85)),e.add(xc(w,1.5,2.6,.85));return e}function u2(){const r=Ae.useRef(null),[e,t]=Ae.useState([]),s=Ne(m=>m.state),o=Ne(m=>m.selectedRobotId),l=Ne(m=>m.cameraMode),d=Ne(m=>m.showRoutes),u=Ne(m=>m.showLabels),f=Ne(m=>m.showCollisions),g=Ne(m=>m.showHeatmap),x=Ne(m=>m.resetCameraSignal),v=Ne(m=>m.compareResult),S=Ne(m=>m.replayMode),E=Ne(m=>m.replayFrame),y=Ne(m=>m.selectRobot);Ae.useEffect(()=>{u||t([])},[u]);const T=S&&E&&s?{...s,robots:s.robots.map(m=>{const L=E.robots.find(P=>P.robot_id===m.robot_id);return L?{...m,pose:L.pose,status:L.status,at_node:L.at_node,battery_pct:L.battery_pct,carried_sku:L.carried_sku,destination:L.destination}:m})}:s,M=Ae.useRef(null);return Ae.useEffect(()=>{M.current&&(M.current.latestState=T,M.current.latestFlags={showRoutes:d,showLabels:u,showCollisions:f,showHeatmap:g,selectedRobotId:o,cameraMode:l})},[T,d,u,f,g,o,l]),Ae.useEffect(()=>{const m=M.current;m&&(l==="top"?(m.camera.position.set(0,32,.01),m.controls.target.set(0,0,0),m.controls.update()):l==="perspective"&&(m.camera.position.set(0,17.5,22.5),m.controls.target.set(0,0,0),m.controls.update()))},[l,x]),Ae.useEffect(()=>{const m=r.current;if(!m)return;const L=new ob;L.background=new _t(329741),L.fog=new af(329741,.014);const P=new li(46,m.clientWidth/Math.max(1,m.clientHeight),.2,160);P.position.set(0,17.5,22.5);const w=new sb({antialias:!0,powerPreference:"high-performance"});w.setPixelRatio(Math.min(window.devicePixelRatio,2)),w.setSize(m.clientWidth,m.clientHeight),w.shadowMap.enabled=!0,w.shadowMap.type=wg,w.toneMapping=Tg,w.toneMappingExposure=1.15,m.appendChild(w.domElement);const D=new qb(P,w.domElement);D.enableDamping=!0,D.dampingFactor=.07,D.maxPolarAngle=Math.PI/2-.05,D.minDistance=4,D.maxDistance=58;const I=new Hb(9684477,988970,.9);L.add(I);const k=new sg(15792639,1.4);k.position.set(16,26,18),k.castShadow=!0,k.shadow.mapSize.set(2048,2048),k.shadow.camera.left=-22,k.shadow.camera.right=22,k.shadow.camera.top=18,k.shadow.camera.bottom=-18,k.shadow.bias=-5e-4,L.add(k);const U=new sg(55551,.45);U.position.set(-18,12,-16),L.add(U);const R=new ui,b=new ui,B=new ui,Z=new ui;L.add(B,R,b,Z);const $={scene:L,camera:P,renderer:w,controls:D,facilityGroup:null,facilityName:"",robots:new Map,routeGroup:R,obstacleGroup:b,heatGroup:B,collisionGroup:Z,latestState:Ne.getState().state,latestFlags:{showRoutes:Ne.getState().showRoutes,showLabels:Ne.getState().showLabels,showCollisions:Ne.getState().showCollisions,showHeatmap:Ne.getState().showHeatmap,selectedRobotId:Ne.getState().selectedRobotId,cameraMode:Ne.getState().cameraMode}};M.current=$;const ae=new Wb,F=new Pe,ie=Re=>{var fe,Ce;const J=w.domElement.getBoundingClientRect();F.x=(Re.clientX-J.left)/J.width*2-1,F.y=-((Re.clientY-J.top)/J.height)*2+1,ae.setFromCamera(F,P);const he=[];$.robots.forEach(be=>he.push(be.group));const ge=ae.intersectObjects(he,!0);if(ge.length>0){let be=ge[0].object;for(;be&&!((fe=be.userData)!=null&&fe.robotId);)be=be.parent;(Ce=be==null?void 0:be.userData)!=null&&Ce.robotId&&y(be.userData.robotId)}};w.domElement.addEventListener("pointerdown",ie);const ce=()=>{if(!m)return;const Re=m.clientWidth,J=Math.max(1,m.clientHeight);P.aspect=Re/J,P.updateProjectionMatrix(),w.setSize(Re,J)},H=new ResizeObserver(ce);H.observe(m);let de=0,le=0;const j=new G,te=Re=>{de=requestAnimationFrame(te);const J=$.latestState,he=$.latestFlags;if(J){for(const ge of J.robots){const fe=$.robots.get(ge.robot_id);if(!fe)continue;const[Ce,,be]=fa(ge.pose.x,ge.pose.y);fe.target.set(Ce,0,be),fe.group.position.lerp(fe.target,.22);let Xe=ge.pose.theta-fe.curYaw;for(;Xe>Math.PI;)Xe-=Math.PI*2;for(;Xe<-Math.PI;)Xe+=Math.PI*2;fe.curYaw+=Xe*.22,fe.group.rotation.y=fe.curYaw;const wt=er[ge.status]??"#00d8ff",xt=fe.group.getObjectByName("ledStrip");if(xt){const Kt=xt.material;Kt.color.set(wt),Kt.emissive.set(wt)}const Lt=fe.group.getObjectByName("cargoBox");Lt&&(Lt.visible=ge.status==="TRANSPORTING"||ge.status==="DELIVERING"||ge.load_kg>0);const Y=fe.group.getObjectByName("selectRing");if(Y){const Kt=he.selectedRobotId===ge.robot_id,mt=Y.material;mt.color.set(Kt?55551:wt),mt.opacity=Kt?.85:ge.status==="EMERGENCY_STOP"?.75:.2;const ft=Kt?1.15+Math.sin(Re*.006)*.1:1;Y.scale.set(ft,ft,1)}}if(he.cameraMode==="follow"&&he.selectedRobotId){const ge=$.robots.get(he.selectedRobotId);if(ge){const fe=ge.group.position;D.target.lerp(new G(fe.x,.5,fe.z),.12)}}}if(D.update(),w.render(L,P),J&&he.showLabels&&Re-le>66){le=Re;const ge=m.clientWidth,fe=m.clientHeight,Ce=[];for(const be of J.robots){const Xe=$.robots.get(be.robot_id);if(!Xe)continue;j.set(Xe.group.position.x,1.15,Xe.group.position.z),j.project(P);const wt=j.z<1&&j.x>=-1.05&&j.x<=1.05&&j.y>=-1.05&&j.y<=1.05;Ce.push({id:be.robot_id,x:(j.x*.5+.5)*ge,y:(-j.y*.5+.5)*fe,status:be.status,battery:Math.round(be.battery_pct),selected:he.selectedRobotId===be.robot_id,visible:wt,carried:be.carried_sku})}t(Ce)}else he.showLabels};return de=requestAnimationFrame(te),()=>{cancelAnimationFrame(de),H.disconnect(),w.domElement.removeEventListener("pointerdown",ie),D.dispose(),w.dispose(),w.domElement.parentNode===m&&m.removeChild(w.domElement),M.current=null}},[y]),Ae.useEffect(()=>{const m=M.current;if(!m||!(s!=null&&s.facility)||m.facilityName===s.facility.name&&m.facilityGroup)return;m.facilityGroup&&m.scene.remove(m.facilityGroup);const L=c2(s.facility);m.scene.add(L),m.facilityGroup=L,m.facilityName=s.facility.name},[s==null?void 0:s.facility]),Ae.useEffect(()=>{var P;const m=M.current;if(!m||!s)return;const L=new Set(s.robots.map(w=>w.robot_id));for(const[w,D]of m.robots)L.has(w)||(m.scene.remove(D.group),m.robots.delete(w));for(const w of s.robots)if(!m.robots.has(w.robot_id)){const D=l2(w.robot_id),[I,,k]=fa(w.pose.x,w.pose.y);D.position.set(I,0,k),D.rotation.y=w.pose.theta,m.scene.add(D),m.robots.set(w.robot_id,{group:D,target:new G(I,0,k),targetYaw:w.pose.theta,curYaw:w.pose.theta})}if(m.routeGroup.clear(),d)for(const w of s.robots){const D=new _t(er[w.status]??"#00d8ff");if(w.planned_points.length>=2){const I=w.planned_points.map(([R,b])=>new G(R,.08,-b)),k=new An().setFromPoints(I),U=new gc(k,new ga({color:D,transparent:!0,opacity:o===w.robot_id?1:.65}));m.routeGroup.add(U)}if(w.actual_trail.length>=2){const I=w.actual_trail.map(([R,b])=>new G(R,.04,-b)),k=new An().setFromPoints(I),U=new gc(k,new ga({color:3718648,transparent:!0,opacity:.25}));m.routeGroup.add(U)}}m.obstacleGroup.clear();for(const w of s.obstacles){if(!w.active)continue;const D=new ui,[I,,k]=fa(w.x,w.y);D.position.set(I,0,k);const U=new ht(new Gt(w.radius*1.1,.65,w.radius*.7),new Yt({color:16347926,emissive:15357964,emissiveIntensity:.45,roughness:.4}));U.position.y=.32,U.castShadow=!0,D.add(U);const R=new ht(new po(w.radius*.85,w.radius,28),new Di({color:15680580,side:Gn,transparent:!0,opacity:.55}));R.rotation.x=-Math.PI/2,R.position.y=.03,D.add(R);const b=pa("OBSTACLE","#fb923c");b.scale.set(1.7,.42,1),b.position.y=1.15,D.add(b),m.obstacleGroup.add(D)}if(m.heatGroup.clear(),g&&s.analytics.edge_heat){const w=new Map(s.facility.nodes.map(U=>[U.id,U])),D=new Map(s.facility.edges.map(U=>[U.id,U])),I=Object.values(s.analytics.edge_heat),k=Math.max(1,...I);for(const[U,R]of Object.entries(s.analytics.edge_heat)){const b=D.get(U);if(!b)continue;const B=w.get(b.start_node),Z=w.get(b.end_node);if(!B||!Z)continue;const $=Math.min(1,R/k),ae=Z.pose.x-B.pose.x,F=Z.pose.y-B.pose.y,ie=Math.hypot(ae,F),ce=$>.65?15680580:$>.35?16096779:440020,H=new ht(new Br(ie,.72),new Di({color:ce,transparent:!0,opacity:.1+$*.28}));H.rotation.x=-Math.PI/2,H.rotation.z=Math.atan2(F,ae),H.position.set((B.pose.x+Z.pose.x)/2,.02,-(B.pose.y+Z.pose.y)/2),m.heatGroup.add(H)}}if(g&&((P=s.intelligence)!=null&&P.congestion.hot_edges.length)){const w=new Map(s.facility.nodes.map(I=>[I.id,I])),D=new Map(s.facility.edges.map(I=>[I.id,I]));for(const I of s.intelligence.congestion.hot_edges){const k=D.get(I.edge_id);if(!k)continue;const U=w.get(k.start_node),R=w.get(k.end_node);if(!U||!R)continue;const b=I.score>=4.5?15680580:I.score>=2.5?16096779:3718648,B=R.pose.x-U.pose.x,Z=R.pose.y-U.pose.y,$=new ht(new Br(Math.hypot(B,Z),.9),new Di({color:b,transparent:!0,opacity:.14}));$.rotation.x=-Math.PI/2,$.rotation.z=Math.atan2(Z,B),$.position.set((U.pose.x+R.pose.x)/2,.024,-(U.pose.y+R.pose.y)/2),m.heatGroup.add($)}}if(g&&s.inventory_heatmap&&s.inventory_heatmap.length>0){const w=new Map(s.facility.nodes.map(D=>[D.id,D]));for(const D of s.inventory_heatmap){const I=w.get(D.node_id);if(!I)continue;const k=D.low_stock_skus.length>0?15680580:D.reserved_qty>0?16096779:959977,U=new ht(new po(.9,1.12,24),new Di({color:k,side:Gn,transparent:!0,opacity:.25+Math.min(.45,D.fill_pct/200)}));U.rotation.x=-Math.PI/2,U.position.set(I.pose.x,.025,-I.pose.y),m.heatGroup.add(U)}}if(s.packing_stations&&s.packing_stations.stations.length>0){const w=new Map(s.facility.nodes.map(D=>[D.id,D]));for(const D of s.packing_stations.stations){const I=w.get(D.node_id);if(!I)continue;const k=D.available?D.queue_depth>0?16096779:D.active_count>0?440020:1096065:15680580,U=new ht(new So(.2,.24,.4+Math.min(1.2,D.queue_depth*.25),14),new Yt({color:k,emissive:k,emissiveIntensity:.9}));U.position.set(I.pose.x+1.05,.25,-I.pose.y),m.heatGroup.add(U)}}if(m.collisionGroup.clear(),f)for(const w of s.events.collisions.slice(0,8)){const[D,,I]=fa(w.x,w.y),k=new ht(new po(.45,.7,24),new Di({color:w.severity==="collision_alert"?15680580:16436245,side:Gn,transparent:!0,opacity:.65}));k.rotation.x=-Math.PI/2,k.position.set(D,.05,I),m.collisionGroup.add(k)}if(v){const w=new Map(s.facility.nodes.map(I=>[I.id,I])),D=[["dijkstra",9741240,.14],["astar",55551,.19],["congestion_astar",1096065,.24]];for(const[I,k,U]of D){const R=v.results[I];if(!(R!=null&&R.found)||R.node_ids.length<2)continue;const b=R.node_ids.map(B=>w.get(B)).filter(B=>!!B).map(B=>new G(B.pose.x,U,-B.pose.y));if(b.length>=2){const B=new gc(new An().setFromPoints(b),new ga({color:k,transparent:!0,opacity:.9}));m.routeGroup.add(B)}}}if(s.custom_shelves&&s.custom_shelves.length>0)for(const w of s.custom_shelves)m.obstacleGroup.add(xc(w.x,-w.y,1.8,1))},[s,d,f,g,o,v]),h.jsx("div",{ref:r,className:"relative h-full w-full overflow-hidden bg-[#05080d]",children:u&&e.map(m=>m.visible&&h.jsxs("div",{className:"robot-label-chip absolute",style:{left:`${m.x}px`,top:`${m.y}px`,borderColor:m.selected?"#00d8ff":er[m.status]??"#38bdf8"},children:[h.jsx("span",{className:"font-semibold text-cyan-200",children:m.id}),h.jsxs("span",{className:"ml-1.5 text-[9px] text-slate-300",children:[m.battery,"%"]}),h.jsx("div",{className:"text-[8px] uppercase tracking-wider",style:{color:er[m.status]??"#94a3b8"},children:m.status.replace("_"," ")})]},m.id))})}const dg=[{id:"overview",label:"Overview",icon:E_},{id:"fleet",label:"Fleet",icon:Gh},{id:"tasks",label:"Tasks",icon:x_},{id:"oms",label:"OMS",icon:P_},{id:"inventory",label:"Stock",icon:T_},{id:"routing",label:"Routing",icon:_g},{id:"coordination",label:"Coord",icon:mg},{id:"maintenance",label:"Health",icon:Mg},{id:"optimize",label:"Optim",icon:qh},{id:"analytics",label:"Stats",icon:d_},{id:"twin",label:"Replay",icon:gg},{id:"assistant",label:"Assist",icon:w_},{id:"scenarios",label:"Scen",icon:S_},{id:"builder",label:"Build",icon:L_}];function d2(){var x;const r=Ne(v=>v.activeTab),e=Ne(v=>v.drawerOpen),t=Ne(v=>v.state),s=Ne(v=>v.replayMode),o=Ne(v=>v.replayFrame),l=Ne(v=>v.toast),d=Ne(v=>v.setActiveTab),u=Ne(v=>v.setDrawerOpen),f=Ne(v=>v.setState),g=Ne(v=>v.setConnected);return Ae.useEffect(()=>{let v=!0,S=0;const E=async()=>{try{const y=await $e.getState();v&&f(y)}catch(y){v&&g(!1,y instanceof Error?y.message:"Disconnected")}finally{v&&(S=window.setTimeout(E,350))}};return E(),()=>{v=!1,window.clearTimeout(S)}},[f,g]),h.jsxs("div",{className:"flex h-[calc(100vh-1.5rem)] w-screen flex-col overflow-hidden bg-[#05080d] text-slate-100",children:[h.jsx(sy,{}),h.jsxs("div",{className:"relative flex flex-1 overflow-hidden",children:[h.jsx("nav",{className:"glass-panel scrollbar-thin z-20 flex w-14 shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-cyan-500/15 py-1.5",children:dg.map(v=>{const S=v.icon,E=r===v.id&&e;return h.jsxs("button",{type:"button",onClick:()=>d(v.id),title:v.label,className:`flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-lg py-1 text-[8px] transition ${E?"bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"}`,children:[h.jsx(S,{className:"h-3.5 w-3.5"}),h.jsx("span",{className:"truncate",children:v.label})]},v.id)})}),h.jsxs("main",{className:"relative flex-1 overflow-hidden",children:[h.jsx(u2,{}),s&&o&&h.jsxs("div",{className:"glass-panel absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full border border-amber-400/60 bg-amber-950/70 px-4 py-1 font-mono text-[11px] font-semibold text-amber-200",children:["REPLAY MODE · t=",o.sim_time,"s"]}),h.jsx("div",{className:"glass-panel pointer-events-none absolute bottom-3 left-3 hidden flex-wrap items-center gap-2 rounded-lg px-3 py-1.5 text-[10px] md:flex",children:["NAVIGATING","TRANSPORTING","PICKING","DELIVERING","CHARGING","IDLE","EMERGENCY_STOP"].map(v=>h.jsxs("span",{className:"flex items-center gap-1 font-mono text-slate-300",children:[h.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:er[v]}}),v.replace("_"," ")]},v))}),t&&h.jsxs("div",{className:"glass-panel pointer-events-none absolute bottom-3 right-3 flex items-center gap-3 rounded-lg px-3 py-1.5 font-mono text-[11px]",children:[h.jsxs("span",{className:"text-slate-400",children:["AMRs ",h.jsxs("strong",{className:"text-cyan-300",children:[t.overview.active_robots,"/",t.overview.total_robots]})]}),h.jsxs("span",{className:"text-slate-400",children:["Done ",h.jsx("strong",{className:"text-emerald-300",children:t.overview.completed_tasks})]}),h.jsxs("span",{className:"text-slate-400",children:["Eff ",h.jsx("strong",{className:"text-cyan-200",children:Ur(t.overview.warehouse_efficiency_pct)})]}),h.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-300",children:t.algorithm})]}),l&&h.jsx("div",{className:"glass-panel absolute left-1/2 top-12 z-30 -translate-x-1/2 rounded-full border border-cyan-400/50 px-4 py-1.5 text-xs font-medium text-cyan-100 shadow-lg",children:l})]}),h.jsxs("aside",{className:`glass-panel z-20 flex shrink-0 flex-col border-l border-cyan-500/20 transition-all duration-200 ${e?"w-[345px] xl:w-[375px]":"w-0 overflow-hidden border-l-0"}`,children:[h.jsxs("div",{className:"flex h-10 shrink-0 items-center justify-between border-b border-slate-800/90 px-3",children:[h.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300",children:(x=dg.find(v=>v.id===r))==null?void 0:x.label}),h.jsx("button",{type:"button",onClick:()=>u(!1),className:"rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-cyan-200",title:"Collapse drawer",children:h.jsx(f_,{className:"h-4 w-4"})})]}),h.jsxs("div",{className:"scrollbar-thin flex-1 overflow-y-auto p-3",children:[r==="overview"&&h.jsx(Z_,{}),r==="fleet"&&h.jsx(X_,{}),r==="tasks"&&h.jsx(iy,{}),r==="oms"&&h.jsx(K_,{}),r==="inventory"&&h.jsx($_,{}),r==="routing"&&h.jsx(Q_,{}),r==="coordination"&&h.jsx(W_,{}),r==="maintenance"&&h.jsx(Y_,{}),r==="optimize"&&h.jsx(q_,{}),r==="analytics"&&h.jsx(B_,{}),r==="twin"&&h.jsx(ny,{}),r==="assistant"&&h.jsx(V_,{}),r==="scenarios"&&h.jsx(ey,{}),r==="builder"&&h.jsx(G_,{})]})]}),!e&&h.jsxs("button",{type:"button",onClick:()=>u(!0),className:"glass-panel absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-cyan-200 hover:border-cyan-400/60",children:[h.jsx(h_,{className:"h-3.5 w-3.5"})," Panel"]})]})]})}class h2 extends ma.Component{constructor(){super(...arguments);Im(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message}}componentDidCatch(t){console.error("Digital Twin UI error boundary caught:",t)}render(){return this.state.hasError?h.jsx("div",{className:"flex h-screen w-screen items-center justify-center bg-[#05080d] p-6 text-center text-slate-200",children:h.jsxs("div",{className:"max-w-md rounded-xl border border-rose-500/40 bg-[#0b111a] p-6",children:[h.jsx("h1",{className:"text-lg font-bold text-rose-300",children:"Digital Twin Interface Recovery"}),h.jsx("p",{className:"mt-2 font-mono text-xs text-slate-400",children:this.state.message}),h.jsx("button",{type:"button",onClick:()=>this.setState({hasError:!1,message:""}),className:"mt-4 rounded bg-cyan-500/25 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Reload View"})]})}):this.props.children}}i_.createRoot(document.getElementById("root")).render(h.jsx(ma.StrictMode,{children:h.jsx(h2,{children:h.jsx(d2,{})})}));
