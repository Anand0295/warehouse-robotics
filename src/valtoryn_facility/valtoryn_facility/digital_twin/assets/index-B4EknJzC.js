var Xv=Object.defineProperty;var Yv=(s,e,t)=>e in s?Xv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Lm=(s,e,t)=>Yv(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function ug(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var cd={exports:{}},ea={},ud={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function $v(){if(Dm)return St;Dm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.iterator;function S(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,T={};function M(z,se,Ne){this.props=z,this.context=se,this.refs=T,this.updater=Ne||E}M.prototype.isReactComponent={},M.prototype.setState=function(z,se){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,se,"setState")},M.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function m(){}m.prototype=M.prototype;function C(z,se,Ne){this.props=z,this.context=se,this.refs=T,this.updater=Ne||E}var L=C.prototype=new m;L.constructor=C,y(L,M.prototype),L.isPureReactComponent=!0;var w=Array.isArray,B=Object.prototype.hasOwnProperty,I={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function F(z,se,Ne){var Z,ue={},ge=null,fe=null;if(se!=null)for(Z in se.ref!==void 0&&(fe=se.ref),se.key!==void 0&&(ge=""+se.key),se)B.call(se,Z)&&!D.hasOwnProperty(Z)&&(ue[Z]=se[Z]);var Ae=arguments.length-2;if(Ae===1)ue.children=Ne;else if(1<Ae){for(var be=Array(Ae),We=0;We<Ae;We++)be[We]=arguments[We+2];ue.children=be}if(z&&z.defaultProps)for(Z in Ae=z.defaultProps,Ae)ue[Z]===void 0&&(ue[Z]=Ae[Z]);return{$$typeof:s,type:z,key:ge,ref:fe,props:ue,_owner:I.current}}function R(z,se){return{$$typeof:s,type:z.type,key:se,ref:z.ref,props:z.props,_owner:z._owner}}function b(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function k(z){var se={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(Ne){return se[Ne]})}var J=/\/+/g;function $(z,se){return typeof z=="object"&&z!==null&&z.key!=null?k(""+z.key):se.toString(36)}function oe(z,se,Ne,Z,ue){var ge=typeof z;(ge==="undefined"||ge==="boolean")&&(z=null);var fe=!1;if(z===null)fe=!0;else switch(ge){case"string":case"number":fe=!0;break;case"object":switch(z.$$typeof){case s:case e:fe=!0}}if(fe)return fe=z,ue=ue(fe),z=Z===""?"."+$(fe,0):Z,w(ue)?(Ne="",z!=null&&(Ne=z.replace(J,"$&/")+"/"),oe(ue,se,Ne,"",function(We){return We})):ue!=null&&(b(ue)&&(ue=R(ue,Ne+(!ue.key||fe&&fe.key===ue.key?"":(""+ue.key).replace(J,"$&/")+"/")+z)),se.push(ue)),1;if(fe=0,Z=Z===""?".":Z+":",w(z))for(var Ae=0;Ae<z.length;Ae++){ge=z[Ae];var be=Z+$(ge,Ae);fe+=oe(ge,se,Ne,be,ue)}else if(be=S(z),typeof be=="function")for(z=be.call(z),Ae=0;!(ge=z.next()).done;)ge=ge.value,be=Z+$(ge,Ae++),fe+=oe(ge,se,Ne,be,ue);else if(ge==="object")throw se=String(z),Error("Objects are not valid as a React child (found: "+(se==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":se)+"). If you meant to render a collection of children, use an array instead.");return fe}function ae(z,se,Ne){if(z==null)return z;var Z=[],ue=0;return oe(z,Z,"","",function(ge){return se.call(Ne,ge,ue++)}),Z}function ie(z){if(z._status===-1){var se=z._result;se=se(),se.then(function(Ne){(z._status===0||z._status===-1)&&(z._status=1,z._result=Ne)},function(Ne){(z._status===0||z._status===-1)&&(z._status=2,z._result=Ne)}),z._status===-1&&(z._status=0,z._result=se)}if(z._status===1)return z._result.default;throw z._result}var de={current:null},j={transition:null},he={ReactCurrentDispatcher:de,ReactCurrentBatchConfig:j,ReactCurrentOwner:I};function le(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:ae,forEach:function(z,se,Ne){ae(z,function(){se.apply(this,arguments)},Ne)},count:function(z){var se=0;return ae(z,function(){se++}),se},toArray:function(z){return ae(z,function(se){return se})||[]},only:function(z){if(!b(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},St.Component=M,St.Fragment=t,St.Profiler=o,St.PureComponent=C,St.StrictMode=r,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=he,St.act=le,St.cloneElement=function(z,se,Ne){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var Z=y({},z.props),ue=z.key,ge=z.ref,fe=z._owner;if(se!=null){if(se.ref!==void 0&&(ge=se.ref,fe=I.current),se.key!==void 0&&(ue=""+se.key),z.type&&z.type.defaultProps)var Ae=z.type.defaultProps;for(be in se)B.call(se,be)&&!D.hasOwnProperty(be)&&(Z[be]=se[be]===void 0&&Ae!==void 0?Ae[be]:se[be])}var be=arguments.length-2;if(be===1)Z.children=Ne;else if(1<be){Ae=Array(be);for(var We=0;We<be;We++)Ae[We]=arguments[We+2];Z.children=Ae}return{$$typeof:s,type:z.type,key:ue,ref:ge,props:Z,_owner:fe}},St.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},St.createElement=F,St.createFactory=function(z){var se=F.bind(null,z);return se.type=z,se},St.createRef=function(){return{current:null}},St.forwardRef=function(z){return{$$typeof:d,render:z}},St.isValidElement=b,St.lazy=function(z){return{$$typeof:x,_payload:{_status:-1,_result:z},_init:ie}},St.memo=function(z,se){return{$$typeof:g,type:z,compare:se===void 0?null:se}},St.startTransition=function(z){var se=j.transition;j.transition={};try{z()}finally{j.transition=se}},St.unstable_act=le,St.useCallback=function(z,se){return de.current.useCallback(z,se)},St.useContext=function(z){return de.current.useContext(z)},St.useDebugValue=function(){},St.useDeferredValue=function(z){return de.current.useDeferredValue(z)},St.useEffect=function(z,se){return de.current.useEffect(z,se)},St.useId=function(){return de.current.useId()},St.useImperativeHandle=function(z,se,Ne){return de.current.useImperativeHandle(z,se,Ne)},St.useInsertionEffect=function(z,se){return de.current.useInsertionEffect(z,se)},St.useLayoutEffect=function(z,se){return de.current.useLayoutEffect(z,se)},St.useMemo=function(z,se){return de.current.useMemo(z,se)},St.useReducer=function(z,se,Ne){return de.current.useReducer(z,se,Ne)},St.useRef=function(z){return de.current.useRef(z)},St.useState=function(z){return de.current.useState(z)},St.useSyncExternalStore=function(z,se,Ne){return de.current.useSyncExternalStore(z,se,Ne)},St.useTransition=function(){return de.current.useTransition()},St.version="18.3.1",St}var Im;function jh(){return Im||(Im=1,ud.exports=$v()),ud.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Um;function qv(){if(Um)return ea;Um=1;var s=jh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,g){var x,v={},S=null,E=null;g!==void 0&&(S=""+g),h.key!==void 0&&(S=""+h.key),h.ref!==void 0&&(E=h.ref);for(x in h)r.call(h,x)&&!l.hasOwnProperty(x)&&(v[x]=h[x]);if(d&&d.defaultProps)for(x in h=d.defaultProps,h)v[x]===void 0&&(v[x]=h[x]);return{$$typeof:e,type:d,key:S,ref:E,props:v,_owner:o.current}}return ea.Fragment=t,ea.jsx=u,ea.jsxs=u,ea}var Om;function Kv(){return Om||(Om=1,cd.exports=qv()),cd.exports}var p=Kv(),Ue=jh();const fa=ug(Ue);var Pl={},dd={exports:{}},jn={},hd={exports:{}},fd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var km;function Zv(){return km||(km=1,(function(s){function e(j,he){var le=j.length;j.push(he);e:for(;0<le;){var z=le-1>>>1,se=j[z];if(0<o(se,he))j[z]=he,j[le]=se,le=z;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var he=j[0],le=j.pop();if(le!==he){j[0]=le;e:for(var z=0,se=j.length,Ne=se>>>1;z<Ne;){var Z=2*(z+1)-1,ue=j[Z],ge=Z+1,fe=j[ge];if(0>o(ue,le))ge<se&&0>o(fe,ue)?(j[z]=fe,j[ge]=le,z=ge):(j[z]=ue,j[Z]=le,z=Z);else if(ge<se&&0>o(fe,le))j[z]=fe,j[ge]=le,z=ge;else break e}}return he}function o(j,he){var le=j.sortIndex-he.sortIndex;return le!==0?le:j.id-he.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],g=[],x=1,v=null,S=3,E=!1,y=!1,T=!1,M=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(j){for(var he=t(g);he!==null;){if(he.callback===null)r(g);else if(he.startTime<=j)r(g),he.sortIndex=he.expirationTime,e(h,he);else break;he=t(g)}}function w(j){if(T=!1,L(j),!y)if(t(h)!==null)y=!0,ie(B);else{var he=t(g);he!==null&&de(w,he.startTime-j)}}function B(j,he){y=!1,T&&(T=!1,m(F),F=-1),E=!0;var le=S;try{for(L(he),v=t(h);v!==null&&(!(v.expirationTime>he)||j&&!k());){var z=v.callback;if(typeof z=="function"){v.callback=null,S=v.priorityLevel;var se=z(v.expirationTime<=he);he=s.unstable_now(),typeof se=="function"?v.callback=se:v===t(h)&&r(h),L(he)}else r(h);v=t(h)}if(v!==null)var Ne=!0;else{var Z=t(g);Z!==null&&de(w,Z.startTime-he),Ne=!1}return Ne}finally{v=null,S=le,E=!1}}var I=!1,D=null,F=-1,R=5,b=-1;function k(){return!(s.unstable_now()-b<R)}function J(){if(D!==null){var j=s.unstable_now();b=j;var he=!0;try{he=D(!0,j)}finally{he?$():(I=!1,D=null)}}else I=!1}var $;if(typeof C=="function")$=function(){C(J)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ae=oe.port2;oe.port1.onmessage=J,$=function(){ae.postMessage(null)}}else $=function(){M(J,0)};function ie(j){D=j,I||(I=!0,$())}function de(j,he){F=M(function(){j(s.unstable_now())},he)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){y||E||(y=!0,ie(B))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(j){switch(S){case 1:case 2:case 3:var he=3;break;default:he=S}var le=S;S=he;try{return j()}finally{S=le}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,he){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var le=S;S=j;try{return he()}finally{S=le}},s.unstable_scheduleCallback=function(j,he,le){var z=s.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?z+le:z):le=z,j){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=le+se,j={id:x++,callback:he,priorityLevel:j,startTime:le,expirationTime:se,sortIndex:-1},le>z?(j.sortIndex=le,e(g,j),t(h)===null&&j===t(g)&&(T?(m(F),F=-1):T=!0,de(w,le-z))):(j.sortIndex=se,e(h,j),y||E||(y=!0,ie(B))),j},s.unstable_shouldYield=k,s.unstable_wrapCallback=function(j){var he=S;return function(){var le=S;S=he;try{return j.apply(this,arguments)}finally{S=le}}}})(fd)),fd}var Fm;function Jv(){return Fm||(Fm=1,hd.exports=Zv()),hd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm;function Qv(){if(zm)return jn;zm=1;var s=jh(),e=Jv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},v={};function S(n){return h.call(v,n)?!0:h.call(x,n)?!1:g.test(n)?v[n]=!0:(x[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function y(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,_,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=A}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var m=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(m,C);M[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(m,C);M[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(m,C);M[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,a,c){var f=M.hasOwnProperty(i)?M[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(y(i,a,f,c)&&(a=null),c||f===null?S(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var w=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),I=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),k=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),oe=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),de=Symbol.for("react.offscreen"),j=Symbol.iterator;function he(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,z;function se(n){if(z===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var Ne=!1;function Z(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(te){var c=te}Reflect.construct(n,[],i)}else{try{i.call()}catch(te){c=te}n.call(i.prototype)}else{try{throw Error()}catch(te){c=te}n()}}catch(te){if(te&&c&&typeof te.stack=="string"){for(var f=te.stack.split(`
`),_=c.stack.split(`
`),A=f.length-1,O=_.length-1;1<=A&&0<=O&&f[A]!==_[O];)O--;for(;1<=A&&0<=O;A--,O--)if(f[A]!==_[O]){if(A!==1||O!==1)do if(A--,O--,0>O||f[A]!==_[O]){var H=`
`+f[A].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=A&&0<=O);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?se(n):""}function ue(n){switch(n.tag){case 5:return se(n.type);case 16:return se("Lazy");case 13:return se("Suspense");case 19:return se("SuspenseList");case 0:case 2:case 15:return n=Z(n.type,!1),n;case 11:return n=Z(n.type.render,!1),n;case 1:return n=Z(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case I:return"Portal";case R:return"Profiler";case F:return"StrictMode";case $:return"Suspense";case oe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case k:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case J:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case ie:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ae(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function We(n){var i=be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(A){c=""+A,_.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function wt(n){n._valueTracker||(n._valueTracker=We(n))}function xt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=be(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Lt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function X(n,i){var a=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function qt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Ae(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function pt(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function ht(n,i){pt(n,i);var a=Ae(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Dt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Dt(n,i.type,Ae(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Je(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Dt(n,i,a){(i!=="number"||Lt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ze=Array.isArray;function U(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Ae(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function N(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ze(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Ae(a)}}function xe(n,i){var a=Ae(i.value),c=Ae(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Fe=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function vt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Be=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Be.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function it(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=tt(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var He=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yt(n,i){if(i){if(He[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ct(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Le=null,ce=null,me=null;function Oe(n){if(n=zo(n)){if(typeof Le!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Xa(i),Le(n.stateNode,n.type,i))}}function Ie(n){ce?me?me.push(n):me=[n]:ce=n}function ut(){if(ce){var n=ce,i=me;if(me=ce=null,Oe(n),i)for(n=0;n<i.length;n++)Oe(i[n])}}function Ht(n,i){return n(i)}function rn(){}var bt=!1;function Un(n,i,a){if(bt)return n(i,a);bt=!0;try{return Ht(n,i,a)}finally{bt=!1,(ce!==null||me!==null)&&(rn(),ut())}}function Cn(n,i){var a=n.stateNode;if(a===null)return null;var c=Xa(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var vs=!1;if(d)try{var or={};Object.defineProperty(or,"passive",{get:function(){vs=!0}}),window.addEventListener("test",or,or),window.removeEventListener("test",or,or)}catch{vs=!1}function Oi(n,i,a,c,f,_,A,O,H){var te=Array.prototype.slice.call(arguments,3);try{i.apply(a,te)}catch(ye){this.onError(ye)}}var ki=!1,Hr=null,jr=!1,ar=null,Ta={onError:function(n){ki=!0,Hr=n}};function _s(n,i,a,c,f,_,A,O,H){ki=!1,Hr=null,Oi.apply(Ta,arguments)}function Aa(n,i,a,c,f,_,A,O,H){if(_s.apply(this,arguments),ki){if(ki){var te=Hr;ki=!1,Hr=null}else throw Error(t(198));jr||(jr=!0,ar=te)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ca(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ra(n){if(bi(n)!==n)throw Error(t(188))}function Pc(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var _=f.alternate;if(_===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===_.child){for(_=f.child;_;){if(_===a)return Ra(f),n;if(_===c)return Ra(f),i;_=_.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=_;else{for(var A=!1,O=f.child;O;){if(O===a){A=!0,a=f,c=_;break}if(O===c){A=!0,c=f,a=_;break}O=O.sibling}if(!A){for(O=_.child;O;){if(O===a){A=!0,a=_,c=f;break}if(O===c){A=!0,c=_,a=f;break}O=O.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function P(n){return n=Pc(n),n!==null?Y(n):null}function Y(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Y(n);if(i!==null)return i;n=n.sibling}return null}var ne=e.unstable_scheduleCallback,re=e.unstable_cancelCallback,q=e.unstable_shouldYield,Te=e.unstable_requestPaint,Ee=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Ve=e.unstable_ImmediatePriority,rt=e.unstable_UserBlockingPriority,at=e.unstable_NormalPriority,$e=e.unstable_LowPriority,Et=e.unstable_IdlePriority,Nt=null,Mt=null;function _n(n){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:Ct,Ke=Math.log,di=Math.LN2;function Ct(n){return n>>>=0,n===0?32:31-(Ke(n)/di|0)|0}var yn=64,hi=4194304;function sn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ti(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,_=n.pingedLanes,A=a&268435455;if(A!==0){var O=A&~f;O!==0?c=sn(O):(_&=A,_!==0&&(c=sn(_)))}else A=a&~f,A!==0?c=sn(A):_!==0&&(c=sn(_));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,_=i&-i,f>=_||f===16&&(_&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-dt(i),f=1<<a,c|=n[a],i&=~f;return c}function Ft(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jn(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,_=n.pendingLanes;0<_;){var A=31-dt(_),O=1<<A,H=f[A];H===-1?((O&a)===0||(O&c)!==0)&&(f[A]=Ft(O,i)):H<=i&&(n.expiredLanes|=O),_&=~O}}function Fi(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rn(){var n=yn;return yn<<=1,(yn&4194240)===0&&(yn=64),n}function Qn(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function On(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=a}function Na(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-dt(a),_=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~_}}function Lc(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-dt(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var It=0;function uf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var df,Dc,hf,ff,pf,Ic=!1,Pa=[],lr=null,cr=null,ur=null,Eo=new Map,wo=new Map,dr=[],px="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function mf(n,i){switch(n){case"focusin":case"focusout":lr=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":ur=null;break;case"pointerover":case"pointerout":Eo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wo.delete(i.pointerId)}}function bo(n,i,a,c,f,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:_,targetContainers:[f]},i!==null&&(i=zo(i),i!==null&&Dc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function mx(n,i,a,c,f){switch(i){case"focusin":return lr=bo(lr,n,i,a,c,f),!0;case"dragenter":return cr=bo(cr,n,i,a,c,f),!0;case"mouseover":return ur=bo(ur,n,i,a,c,f),!0;case"pointerover":var _=f.pointerId;return Eo.set(_,bo(Eo.get(_)||null,n,i,a,c,f)),!0;case"gotpointercapture":return _=f.pointerId,wo.set(_,bo(wo.get(_)||null,n,i,a,c,f)),!0}return!1}function gf(n){var i=Vr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ca(a),i!==null){n.blockedOn=i,pf(n.priority,function(){hf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function La(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Oc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pt=c,a.target.dispatchEvent(c),Pt=null}else return i=zo(a),i!==null&&Dc(i),n.blockedOn=a,!1;i.shift()}return!0}function xf(n,i,a){La(n)&&a.delete(i)}function gx(){Ic=!1,lr!==null&&La(lr)&&(lr=null),cr!==null&&La(cr)&&(cr=null),ur!==null&&La(ur)&&(ur=null),Eo.forEach(xf),wo.forEach(xf)}function To(n,i){n.blockedOn===i&&(n.blockedOn=null,Ic||(Ic=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,gx)))}function Ao(n){function i(f){return To(f,n)}if(0<Pa.length){To(Pa[0],n);for(var a=1;a<Pa.length;a++){var c=Pa[a];c.blockedOn===n&&(c.blockedOn=null)}}for(lr!==null&&To(lr,n),cr!==null&&To(cr,n),ur!==null&&To(ur,n),Eo.forEach(i),wo.forEach(i),a=0;a<dr.length;a++)c=dr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<dr.length&&(a=dr[0],a.blockedOn===null);)gf(a),a.blockedOn===null&&dr.shift()}var ys=w.ReactCurrentBatchConfig,Da=!0;function xx(n,i,a,c){var f=It,_=ys.transition;ys.transition=null;try{It=1,Uc(n,i,a,c)}finally{It=f,ys.transition=_}}function vx(n,i,a,c){var f=It,_=ys.transition;ys.transition=null;try{It=4,Uc(n,i,a,c)}finally{It=f,ys.transition=_}}function Uc(n,i,a,c){if(Da){var f=Oc(n,i,a,c);if(f===null)Qc(n,i,c,Ia,a),mf(n,c);else if(mx(f,n,i,a,c))c.stopPropagation();else if(mf(n,c),i&4&&-1<px.indexOf(n)){for(;f!==null;){var _=zo(f);if(_!==null&&df(_),_=Oc(n,i,a,c),_===null&&Qc(n,i,c,Ia,a),_===f)break;f=_}f!==null&&c.stopPropagation()}else Qc(n,i,c,null,a)}}var Ia=null;function Oc(n,i,a,c){if(Ia=null,n=W(c),n=Vr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ca(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ia=n,null}function vf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Ve:return 1;case rt:return 4;case at:case $e:return 16;case Et:return 536870912;default:return 16}default:return 16}}var hr=null,kc=null,Ua=null;function _f(){if(Ua)return Ua;var n,i=kc,a=i.length,c,f="value"in hr?hr.value:hr.textContent,_=f.length;for(n=0;n<a&&i[n]===f[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===f[_-c];c++);return Ua=f.slice(n,1<c?1-c:void 0)}function Oa(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ka(){return!0}function yf(){return!1}function Wn(n){function i(a,c,f,_,A){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=_,this.target=A,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(a=n[O],this[O]=a?a(_):_[O]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?ka:yf,this.isPropagationStopped=yf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ka)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ka)},persist:function(){},isPersistent:ka}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fc=Wn(Ss),Co=le({},Ss,{view:0,detail:0}),_x=Wn(Co),zc,Bc,Ro,Fa=le({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ro&&(Ro&&n.type==="mousemove"?(zc=n.screenX-Ro.screenX,Bc=n.screenY-Ro.screenY):Bc=zc=0,Ro=n),zc)},movementY:function(n){return"movementY"in n?n.movementY:Bc}}),Sf=Wn(Fa),yx=le({},Fa,{dataTransfer:0}),Sx=Wn(yx),Mx=le({},Co,{relatedTarget:0}),Hc=Wn(Mx),Ex=le({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),wx=Wn(Ex),bx=le({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Tx=Wn(bx),Ax=le({},Ss,{data:0}),Mf=Wn(Ax),Cx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Px(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Nx[n])?!!i[n]:!1}function jc(){return Px}var Lx=le({},Co,{key:function(n){if(n.key){var i=Cx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Oa(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jc,charCode:function(n){return n.type==="keypress"?Oa(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Oa(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Dx=Wn(Lx),Ix=le({},Fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ef=Wn(Ix),Ux=le({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jc}),Ox=Wn(Ux),kx=le({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fx=Wn(kx),zx=le({},Fa,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Bx=Wn(zx),Hx=[9,13,27,32],Vc=d&&"CompositionEvent"in window,No=null;d&&"documentMode"in document&&(No=document.documentMode);var jx=d&&"TextEvent"in window&&!No,wf=d&&(!Vc||No&&8<No&&11>=No),bf=" ",Tf=!1;function Af(n,i){switch(n){case"keyup":return Hx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ms=!1;function Vx(n,i){switch(n){case"compositionend":return Cf(i);case"keypress":return i.which!==32?null:(Tf=!0,bf);case"textInput":return n=i.data,n===bf&&Tf?null:n;default:return null}}function Gx(n,i){if(Ms)return n==="compositionend"||!Vc&&Af(n,i)?(n=_f(),Ua=kc=hr=null,Ms=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return wf&&i.locale!=="ko"?null:i.data;default:return null}}var Wx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Wx[n.type]:i==="textarea"}function Nf(n,i,a,c){Ie(c),i=Va(i,"onChange"),0<i.length&&(a=new Fc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Po=null,Lo=null;function Xx(n){$f(n,0)}function za(n){var i=As(n);if(xt(i))return n}function Yx(n,i){if(n==="change")return i}var Pf=!1;if(d){var Gc;if(d){var Wc="oninput"in document;if(!Wc){var Lf=document.createElement("div");Lf.setAttribute("oninput","return;"),Wc=typeof Lf.oninput=="function"}Gc=Wc}else Gc=!1;Pf=Gc&&(!document.documentMode||9<document.documentMode)}function Df(){Po&&(Po.detachEvent("onpropertychange",If),Lo=Po=null)}function If(n){if(n.propertyName==="value"&&za(Lo)){var i=[];Nf(i,Lo,n,W(n)),Un(Xx,i)}}function $x(n,i,a){n==="focusin"?(Df(),Po=i,Lo=a,Po.attachEvent("onpropertychange",If)):n==="focusout"&&Df()}function qx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return za(Lo)}function Kx(n,i){if(n==="click")return za(i)}function Zx(n,i){if(n==="input"||n==="change")return za(i)}function Jx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var fi=typeof Object.is=="function"?Object.is:Jx;function Do(n,i){if(fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!fi(n[f],i[f]))return!1}return!0}function Uf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Of(n,i){var a=Uf(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Uf(a)}}function kf(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?kf(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Ff(){for(var n=window,i=Lt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Lt(n.document)}return i}function Xc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Qx(n){var i=Ff(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&kf(a.ownerDocument.documentElement,a)){if(c!==null&&Xc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,_=Math.min(c.start,f);c=c.end===void 0?_:Math.min(c.end,f),!n.extend&&_>c&&(f=c,c=_,_=f),f=Of(a,_);var A=Of(a,c);f&&A&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),_>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var ev=d&&"documentMode"in document&&11>=document.documentMode,Es=null,Yc=null,Io=null,$c=!1;function zf(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;$c||Es==null||Es!==Lt(c)||(c=Es,"selectionStart"in c&&Xc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Io&&Do(Io,c)||(Io=c,c=Va(Yc,"onSelect"),0<c.length&&(i=new Fc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Es)))}function Ba(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ws={animationend:Ba("Animation","AnimationEnd"),animationiteration:Ba("Animation","AnimationIteration"),animationstart:Ba("Animation","AnimationStart"),transitionend:Ba("Transition","TransitionEnd")},qc={},Bf={};d&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Ha(n){if(qc[n])return qc[n];if(!ws[n])return n;var i=ws[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bf)return qc[n]=i[a];return n}var Hf=Ha("animationend"),jf=Ha("animationiteration"),Vf=Ha("animationstart"),Gf=Ha("transitionend"),Wf=new Map,Xf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){Wf.set(n,i),l(i,[n])}for(var Kc=0;Kc<Xf.length;Kc++){var Zc=Xf[Kc],tv=Zc.toLowerCase(),nv=Zc[0].toUpperCase()+Zc.slice(1);fr(tv,"on"+nv)}fr(Hf,"onAnimationEnd"),fr(jf,"onAnimationIteration"),fr(Vf,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Gf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iv=new Set("cancel close invalid load scroll toggle".split(" ").concat(Uo));function Yf(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Aa(c,i,void 0,n),n.currentTarget=null}function $f(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var _=void 0;if(i)for(var A=c.length-1;0<=A;A--){var O=c[A],H=O.instance,te=O.currentTarget;if(O=O.listener,H!==_&&f.isPropagationStopped())break e;Yf(f,O,te),_=H}else for(A=0;A<c.length;A++){if(O=c[A],H=O.instance,te=O.currentTarget,O=O.listener,H!==_&&f.isPropagationStopped())break e;Yf(f,O,te),_=H}}}if(jr)throw n=ar,jr=!1,ar=null,n}function jt(n,i){var a=i[su];a===void 0&&(a=i[su]=new Set);var c=n+"__bubble";a.has(c)||(qf(i,n,2,!1),a.add(c))}function Jc(n,i,a){var c=0;i&&(c|=4),qf(a,n,c,i)}var ja="_reactListening"+Math.random().toString(36).slice(2);function Oo(n){if(!n[ja]){n[ja]=!0,r.forEach(function(a){a!=="selectionchange"&&(iv.has(a)||Jc(a,!1,n),Jc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[ja]||(i[ja]=!0,Jc("selectionchange",!1,i))}}function qf(n,i,a,c){switch(vf(i)){case 1:var f=xx;break;case 4:f=vx;break;default:f=Uc}a=f.bind(null,i,a,n),f=void 0,!vs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Qc(n,i,a,c,f){var _=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var O=c.stateNode.containerInfo;if(O===f||O.nodeType===8&&O.parentNode===f)break;if(A===4)for(A=c.return;A!==null;){var H=A.tag;if((H===3||H===4)&&(H=A.stateNode.containerInfo,H===f||H.nodeType===8&&H.parentNode===f))return;A=A.return}for(;O!==null;){if(A=Vr(O),A===null)return;if(H=A.tag,H===5||H===6){c=_=A;continue e}O=O.parentNode}}c=c.return}Un(function(){var te=_,ye=W(a),Se=[];e:{var ve=Wf.get(n);if(ve!==void 0){var ke=Fc,je=n;switch(n){case"keypress":if(Oa(a)===0)break e;case"keydown":case"keyup":ke=Dx;break;case"focusin":je="focus",ke=Hc;break;case"focusout":je="blur",ke=Hc;break;case"beforeblur":case"afterblur":ke=Hc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=Sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=Ox;break;case Hf:case jf:case Vf:ke=wx;break;case Gf:ke=Fx;break;case"scroll":ke=_x;break;case"wheel":ke=Bx;break;case"copy":case"cut":case"paste":ke=Tx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=Ef}var Ge=(i&4)!==0,Qt=!Ge&&n==="scroll",K=Ge?ve!==null?ve+"Capture":null:ve;Ge=[];for(var G=te,Q;G!==null;){Q=G;var we=Q.stateNode;if(Q.tag===5&&we!==null&&(Q=we,K!==null&&(we=Cn(G,K),we!=null&&Ge.push(ko(G,we,Q)))),Qt)break;G=G.return}0<Ge.length&&(ve=new ke(ve,je,null,a,ye),Se.push({event:ve,listeners:Ge}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ve&&a!==Pt&&(je=a.relatedTarget||a.fromElement)&&(Vr(je)||je[zi]))break e;if((ke||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,ke?(je=a.relatedTarget||a.toElement,ke=te,je=je?Vr(je):null,je!==null&&(Qt=bi(je),je!==Qt||je.tag!==5&&je.tag!==6)&&(je=null)):(ke=null,je=te),ke!==je)){if(Ge=Sf,we="onMouseLeave",K="onMouseEnter",G="mouse",(n==="pointerout"||n==="pointerover")&&(Ge=Ef,we="onPointerLeave",K="onPointerEnter",G="pointer"),Qt=ke==null?ve:As(ke),Q=je==null?ve:As(je),ve=new Ge(we,G+"leave",ke,a,ye),ve.target=Qt,ve.relatedTarget=Q,we=null,Vr(ye)===te&&(Ge=new Ge(K,G+"enter",je,a,ye),Ge.target=Q,Ge.relatedTarget=Qt,we=Ge),Qt=we,ke&&je)t:{for(Ge=ke,K=je,G=0,Q=Ge;Q;Q=bs(Q))G++;for(Q=0,we=K;we;we=bs(we))Q++;for(;0<G-Q;)Ge=bs(Ge),G--;for(;0<Q-G;)K=bs(K),Q--;for(;G--;){if(Ge===K||K!==null&&Ge===K.alternate)break t;Ge=bs(Ge),K=bs(K)}Ge=null}else Ge=null;ke!==null&&Kf(Se,ve,ke,Ge,!1),je!==null&&Qt!==null&&Kf(Se,Qt,je,Ge,!0)}}e:{if(ve=te?As(te):window,ke=ve.nodeName&&ve.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ve.type==="file")var qe=Yx;else if(Rf(ve))if(Pf)qe=Zx;else{qe=qx;var Qe=$x}else(ke=ve.nodeName)&&ke.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&(qe=Kx);if(qe&&(qe=qe(n,te))){Nf(Se,qe,a,ye);break e}Qe&&Qe(n,ve,te),n==="focusout"&&(Qe=ve._wrapperState)&&Qe.controlled&&ve.type==="number"&&Dt(ve,"number",ve.value)}switch(Qe=te?As(te):window,n){case"focusin":(Rf(Qe)||Qe.contentEditable==="true")&&(Es=Qe,Yc=te,Io=null);break;case"focusout":Io=Yc=Es=null;break;case"mousedown":$c=!0;break;case"contextmenu":case"mouseup":case"dragend":$c=!1,zf(Se,a,ye);break;case"selectionchange":if(ev)break;case"keydown":case"keyup":zf(Se,a,ye)}var et;if(Vc)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else Ms?Af(n,a)&&(st="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&(wf&&a.locale!=="ko"&&(Ms||st!=="onCompositionStart"?st==="onCompositionEnd"&&Ms&&(et=_f()):(hr=ye,kc="value"in hr?hr.value:hr.textContent,Ms=!0)),Qe=Va(te,st),0<Qe.length&&(st=new Mf(st,n,null,a,ye),Se.push({event:st,listeners:Qe}),et?st.data=et:(et=Cf(a),et!==null&&(st.data=et)))),(et=jx?Vx(n,a):Gx(n,a))&&(te=Va(te,"onBeforeInput"),0<te.length&&(ye=new Mf("onBeforeInput","beforeinput",null,a,ye),Se.push({event:ye,listeners:te}),ye.data=et))}$f(Se,i)})}function ko(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Va(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,_=f.stateNode;f.tag===5&&_!==null&&(f=_,_=Cn(n,a),_!=null&&c.unshift(ko(n,_,f)),_=Cn(n,i),_!=null&&c.push(ko(n,_,f))),n=n.return}return c}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Kf(n,i,a,c,f){for(var _=i._reactName,A=[];a!==null&&a!==c;){var O=a,H=O.alternate,te=O.stateNode;if(H!==null&&H===c)break;O.tag===5&&te!==null&&(O=te,f?(H=Cn(a,_),H!=null&&A.unshift(ko(a,H,O))):f||(H=Cn(a,_),H!=null&&A.push(ko(a,H,O)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var rv=/\r\n?/g,sv=/\u0000|\uFFFD/g;function Zf(n){return(typeof n=="string"?n:""+n).replace(rv,`
`).replace(sv,"")}function Ga(n,i,a){if(i=Zf(i),Zf(n)!==i&&a)throw Error(t(425))}function Wa(){}var eu=null,tu=null;function nu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var iu=typeof setTimeout=="function"?setTimeout:void 0,ov=typeof clearTimeout=="function"?clearTimeout:void 0,Jf=typeof Promise=="function"?Promise:void 0,av=typeof queueMicrotask=="function"?queueMicrotask:typeof Jf<"u"?function(n){return Jf.resolve(null).then(n).catch(lv)}:iu;function lv(n){setTimeout(function(){throw n})}function ru(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),Ao(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);Ao(i)}function pr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Qf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ai="__reactFiber$"+Ts,Fo="__reactProps$"+Ts,zi="__reactContainer$"+Ts,su="__reactEvents$"+Ts,cv="__reactListeners$"+Ts,uv="__reactHandles$"+Ts;function Vr(n){var i=n[Ai];if(i)return i;for(var a=n.parentNode;a;){if(i=a[zi]||a[Ai]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Qf(n);n!==null;){if(a=n[Ai])return a;n=Qf(n)}return i}n=a,a=n.parentNode}return null}function zo(n){return n=n[Ai]||n[zi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function As(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Xa(n){return n[Fo]||null}var ou=[],Cs=-1;function mr(n){return{current:n}}function Vt(n){0>Cs||(n.current=ou[Cs],ou[Cs]=null,Cs--)}function zt(n,i){Cs++,ou[Cs]=n.current,n.current=i}var gr={},Sn=mr(gr),kn=mr(!1),Gr=gr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return gr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},_;for(_ in a)f[_]=i[_];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Fn(n){return n=n.childContextTypes,n!=null}function Ya(){Vt(kn),Vt(Sn)}function ep(n,i,a){if(Sn.current!==gr)throw Error(t(168));zt(Sn,i),zt(kn,a)}function tp(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,fe(n)||"Unknown",f));return le({},a,c)}function $a(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||gr,Gr=Sn.current,zt(Sn,n),zt(kn,kn.current),!0}function np(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=tp(n,i,Gr),c.__reactInternalMemoizedMergedChildContext=n,Vt(kn),Vt(Sn),zt(Sn,n)):Vt(kn),zt(kn,a)}var Bi=null,qa=!1,au=!1;function ip(n){Bi===null?Bi=[n]:Bi.push(n)}function dv(n){qa=!0,ip(n)}function xr(){if(!au&&Bi!==null){au=!0;var n=0,i=It;try{var a=Bi;for(It=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Bi=null,qa=!1}catch(f){throw Bi!==null&&(Bi=Bi.slice(n+1)),ne(Ve,xr),f}finally{It=i,au=!1}}return null}var Ns=[],Ps=0,Ka=null,Za=0,ei=[],ti=0,Wr=null,Hi=1,ji="";function Xr(n,i){Ns[Ps++]=Za,Ns[Ps++]=Ka,Ka=n,Za=i}function rp(n,i,a){ei[ti++]=Hi,ei[ti++]=ji,ei[ti++]=Wr,Wr=n;var c=Hi;n=ji;var f=32-dt(c)-1;c&=~(1<<f),a+=1;var _=32-dt(i)+f;if(30<_){var A=f-f%5;_=(c&(1<<A)-1).toString(32),c>>=A,f-=A,Hi=1<<32-dt(i)+f|a<<f|c,ji=_+n}else Hi=1<<_|a<<f|c,ji=n}function lu(n){n.return!==null&&(Xr(n,1),rp(n,1,0))}function cu(n){for(;n===Ka;)Ka=Ns[--Ps],Ns[Ps]=null,Za=Ns[--Ps],Ns[Ps]=null;for(;n===Wr;)Wr=ei[--ti],ei[ti]=null,ji=ei[--ti],ei[ti]=null,Hi=ei[--ti],ei[ti]=null}var Xn=null,Yn=null,Wt=!1,pi=null;function sp(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function op(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=pr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,Yn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Wr!==null?{id:Hi,overflow:ji}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Xn=n,Yn=null,!0):!1;default:return!1}}function uu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function du(n){if(Wt){var i=Yn;if(i){var a=i;if(!op(n,i)){if(uu(n))throw Error(t(418));i=pr(a.nextSibling);var c=Xn;i&&op(n,i)?sp(c,a):(n.flags=n.flags&-4097|2,Wt=!1,Xn=n)}}else{if(uu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Wt=!1,Xn=n}}}function ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Ja(n){if(n!==Xn)return!1;if(!Wt)return ap(n),Wt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!nu(n.type,n.memoizedProps)),i&&(i=Yn)){if(uu(n))throw lp(),Error(t(418));for(;i;)sp(n,i),i=pr(i.nextSibling)}if(ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){Yn=pr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}Yn=null}}else Yn=Xn?pr(n.stateNode.nextSibling):null;return!0}function lp(){for(var n=Yn;n;)n=pr(n.nextSibling)}function Ls(){Yn=Xn=null,Wt=!1}function hu(n){pi===null?pi=[n]:pi.push(n)}var hv=w.ReactCurrentBatchConfig;function Bo(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(A){var O=f.refs;A===null?delete O[_]:O[_]=A},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Qa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function cp(n){var i=n._init;return i(n._payload)}function up(n){function i(K,G){if(n){var Q=K.deletions;Q===null?(K.deletions=[G],K.flags|=16):Q.push(G)}}function a(K,G){if(!n)return null;for(;G!==null;)i(K,G),G=G.sibling;return null}function c(K,G){for(K=new Map;G!==null;)G.key!==null?K.set(G.key,G):K.set(G.index,G),G=G.sibling;return K}function f(K,G){return K=br(K,G),K.index=0,K.sibling=null,K}function _(K,G,Q){return K.index=Q,n?(Q=K.alternate,Q!==null?(Q=Q.index,Q<G?(K.flags|=2,G):Q):(K.flags|=2,G)):(K.flags|=1048576,G)}function A(K){return n&&K.alternate===null&&(K.flags|=2),K}function O(K,G,Q,we){return G===null||G.tag!==6?(G=id(Q,K.mode,we),G.return=K,G):(G=f(G,Q),G.return=K,G)}function H(K,G,Q,we){var qe=Q.type;return qe===D?ye(K,G,Q.props.children,we,Q.key):G!==null&&(G.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ie&&cp(qe)===G.type)?(we=f(G,Q.props),we.ref=Bo(K,G,Q),we.return=K,we):(we=El(Q.type,Q.key,Q.props,null,K.mode,we),we.ref=Bo(K,G,Q),we.return=K,we)}function te(K,G,Q,we){return G===null||G.tag!==4||G.stateNode.containerInfo!==Q.containerInfo||G.stateNode.implementation!==Q.implementation?(G=rd(Q,K.mode,we),G.return=K,G):(G=f(G,Q.children||[]),G.return=K,G)}function ye(K,G,Q,we,qe){return G===null||G.tag!==7?(G=es(Q,K.mode,we,qe),G.return=K,G):(G=f(G,Q),G.return=K,G)}function Se(K,G,Q){if(typeof G=="string"&&G!==""||typeof G=="number")return G=id(""+G,K.mode,Q),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case B:return Q=El(G.type,G.key,G.props,null,K.mode,Q),Q.ref=Bo(K,null,G),Q.return=K,Q;case I:return G=rd(G,K.mode,Q),G.return=K,G;case ie:var we=G._init;return Se(K,we(G._payload),Q)}if(Ze(G)||he(G))return G=es(G,K.mode,Q,null),G.return=K,G;Qa(K,G)}return null}function ve(K,G,Q,we){var qe=G!==null?G.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return qe!==null?null:O(K,G,""+Q,we);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case B:return Q.key===qe?H(K,G,Q,we):null;case I:return Q.key===qe?te(K,G,Q,we):null;case ie:return qe=Q._init,ve(K,G,qe(Q._payload),we)}if(Ze(Q)||he(Q))return qe!==null?null:ye(K,G,Q,we,null);Qa(K,Q)}return null}function ke(K,G,Q,we,qe){if(typeof we=="string"&&we!==""||typeof we=="number")return K=K.get(Q)||null,O(G,K,""+we,qe);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case B:return K=K.get(we.key===null?Q:we.key)||null,H(G,K,we,qe);case I:return K=K.get(we.key===null?Q:we.key)||null,te(G,K,we,qe);case ie:var Qe=we._init;return ke(K,G,Q,Qe(we._payload),qe)}if(Ze(we)||he(we))return K=K.get(Q)||null,ye(G,K,we,qe,null);Qa(G,we)}return null}function je(K,G,Q,we){for(var qe=null,Qe=null,et=G,st=G=0,pn=null;et!==null&&st<Q.length;st++){et.index>st?(pn=et,et=null):pn=et.sibling;var Rt=ve(K,et,Q[st],we);if(Rt===null){et===null&&(et=pn);break}n&&et&&Rt.alternate===null&&i(K,et),G=_(Rt,G,st),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt,et=pn}if(st===Q.length)return a(K,et),Wt&&Xr(K,st),qe;if(et===null){for(;st<Q.length;st++)et=Se(K,Q[st],we),et!==null&&(G=_(et,G,st),Qe===null?qe=et:Qe.sibling=et,Qe=et);return Wt&&Xr(K,st),qe}for(et=c(K,et);st<Q.length;st++)pn=ke(et,K,st,Q[st],we),pn!==null&&(n&&pn.alternate!==null&&et.delete(pn.key===null?st:pn.key),G=_(pn,G,st),Qe===null?qe=pn:Qe.sibling=pn,Qe=pn);return n&&et.forEach(function(Tr){return i(K,Tr)}),Wt&&Xr(K,st),qe}function Ge(K,G,Q,we){var qe=he(Q);if(typeof qe!="function")throw Error(t(150));if(Q=qe.call(Q),Q==null)throw Error(t(151));for(var Qe=qe=null,et=G,st=G=0,pn=null,Rt=Q.next();et!==null&&!Rt.done;st++,Rt=Q.next()){et.index>st?(pn=et,et=null):pn=et.sibling;var Tr=ve(K,et,Rt.value,we);if(Tr===null){et===null&&(et=pn);break}n&&et&&Tr.alternate===null&&i(K,et),G=_(Tr,G,st),Qe===null?qe=Tr:Qe.sibling=Tr,Qe=Tr,et=pn}if(Rt.done)return a(K,et),Wt&&Xr(K,st),qe;if(et===null){for(;!Rt.done;st++,Rt=Q.next())Rt=Se(K,Rt.value,we),Rt!==null&&(G=_(Rt,G,st),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt);return Wt&&Xr(K,st),qe}for(et=c(K,et);!Rt.done;st++,Rt=Q.next())Rt=ke(et,K,st,Rt.value,we),Rt!==null&&(n&&Rt.alternate!==null&&et.delete(Rt.key===null?st:Rt.key),G=_(Rt,G,st),Qe===null?qe=Rt:Qe.sibling=Rt,Qe=Rt);return n&&et.forEach(function(Wv){return i(K,Wv)}),Wt&&Xr(K,st),qe}function Qt(K,G,Q,we){if(typeof Q=="object"&&Q!==null&&Q.type===D&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case B:e:{for(var qe=Q.key,Qe=G;Qe!==null;){if(Qe.key===qe){if(qe=Q.type,qe===D){if(Qe.tag===7){a(K,Qe.sibling),G=f(Qe,Q.props.children),G.return=K,K=G;break e}}else if(Qe.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===ie&&cp(qe)===Qe.type){a(K,Qe.sibling),G=f(Qe,Q.props),G.ref=Bo(K,Qe,Q),G.return=K,K=G;break e}a(K,Qe);break}else i(K,Qe);Qe=Qe.sibling}Q.type===D?(G=es(Q.props.children,K.mode,we,Q.key),G.return=K,K=G):(we=El(Q.type,Q.key,Q.props,null,K.mode,we),we.ref=Bo(K,G,Q),we.return=K,K=we)}return A(K);case I:e:{for(Qe=Q.key;G!==null;){if(G.key===Qe)if(G.tag===4&&G.stateNode.containerInfo===Q.containerInfo&&G.stateNode.implementation===Q.implementation){a(K,G.sibling),G=f(G,Q.children||[]),G.return=K,K=G;break e}else{a(K,G);break}else i(K,G);G=G.sibling}G=rd(Q,K.mode,we),G.return=K,K=G}return A(K);case ie:return Qe=Q._init,Qt(K,G,Qe(Q._payload),we)}if(Ze(Q))return je(K,G,Q,we);if(he(Q))return Ge(K,G,Q,we);Qa(K,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,G!==null&&G.tag===6?(a(K,G.sibling),G=f(G,Q),G.return=K,K=G):(a(K,G),G=id(Q,K.mode,we),G.return=K,K=G),A(K)):a(K,G)}return Qt}var Ds=up(!0),dp=up(!1),el=mr(null),tl=null,Is=null,fu=null;function pu(){fu=Is=tl=null}function mu(n){var i=el.current;Vt(el),n._currentValue=i}function gu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Us(n,i){tl=n,fu=Is=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(zn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(fu!==n)if(n={context:n,memoizedValue:i,next:null},Is===null){if(tl===null)throw Error(t(308));Is=n,tl.dependencies={lanes:0,firstContext:n}}else Is=Is.next=n;return i}var Yr=null;function xu(n){Yr===null?Yr=[n]:Yr.push(n)}function hp(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,xu(i)):(a.next=f.next,f.next=a),i.interleaved=a,Vi(n,c)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var vr=!1;function vu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Gi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Vi(n,a)}return f=c.interleaved,f===null?(i.next=i,xu(c)):(i.next=f.next,f.next=i),c.interleaved=i,Vi(n,a)}function nl(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}function pp(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?f=_=A:_=_.next=A,a=a.next}while(a!==null);_===null?f=_=i:_=_.next=i}else f=_=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:_,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function il(n,i,a,c){var f=n.updateQueue;vr=!1;var _=f.firstBaseUpdate,A=f.lastBaseUpdate,O=f.shared.pending;if(O!==null){f.shared.pending=null;var H=O,te=H.next;H.next=null,A===null?_=te:A.next=te,A=H;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,O=ye.lastBaseUpdate,O!==A&&(O===null?ye.firstBaseUpdate=te:O.next=te,ye.lastBaseUpdate=H))}if(_!==null){var Se=f.baseState;A=0,ye=te=H=null,O=_;do{var ve=O.lane,ke=O.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var je=n,Ge=O;switch(ve=i,ke=a,Ge.tag){case 1:if(je=Ge.payload,typeof je=="function"){Se=je.call(ke,Se,ve);break e}Se=je;break e;case 3:je.flags=je.flags&-65537|128;case 0:if(je=Ge.payload,ve=typeof je=="function"?je.call(ke,Se,ve):je,ve==null)break e;Se=le({},Se,ve);break e;case 2:vr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ve=f.effects,ve===null?f.effects=[O]:ve.push(O))}else ke={eventTime:ke,lane:ve,tag:O.tag,payload:O.payload,callback:O.callback,next:null},ye===null?(te=ye=ke,H=Se):ye=ye.next=ke,A|=ve;if(O=O.next,O===null){if(O=f.shared.pending,O===null)break;ve=O,O=ve.next,ve.next=null,f.lastBaseUpdate=ve,f.shared.pending=null}}while(!0);if(ye===null&&(H=Se),f.baseState=H,f.firstBaseUpdate=te,f.lastBaseUpdate=ye,i=f.shared.interleaved,i!==null){f=i;do A|=f.lane,f=f.next;while(f!==i)}else _===null&&(f.shared.lanes=0);Kr|=A,n.lanes=A,n.memoizedState=Se}}function mp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Ho={},Ci=mr(Ho),jo=mr(Ho),Vo=mr(Ho);function $r(n){if(n===Ho)throw Error(t(174));return n}function _u(n,i){switch(zt(Vo,i),zt(jo,n),zt(Ci,Ho),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Xe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Xe(i,n)}Vt(Ci),zt(Ci,i)}function Os(){Vt(Ci),Vt(jo),Vt(Vo)}function gp(n){$r(Vo.current);var i=$r(Ci.current),a=Xe(i,n.type);i!==a&&(zt(jo,n),zt(Ci,a))}function yu(n){jo.current===n&&(Vt(Ci),Vt(jo))}var Xt=mr(0);function rl(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Su=[];function Mu(){for(var n=0;n<Su.length;n++)Su[n]._workInProgressVersionPrimary=null;Su.length=0}var sl=w.ReactCurrentDispatcher,Eu=w.ReactCurrentBatchConfig,qr=0,Yt=null,on=null,hn=null,ol=!1,Go=!1,Wo=0,fv=0;function Mn(){throw Error(t(321))}function wu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!fi(n[a],i[a]))return!1;return!0}function bu(n,i,a,c,f,_){if(qr=_,Yt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,sl.current=n===null||n.memoizedState===null?xv:vv,n=a(c,f),Go){_=0;do{if(Go=!1,Wo=0,25<=_)throw Error(t(301));_+=1,hn=on=null,i.updateQueue=null,sl.current=_v,n=a(c,f)}while(Go)}if(sl.current=cl,i=on!==null&&on.next!==null,qr=0,hn=on=Yt=null,ol=!1,i)throw Error(t(300));return n}function Tu(){var n=Wo!==0;return Wo=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?Yt.memoizedState=hn=n:hn=hn.next=n,hn}function ii(){if(on===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var i=hn===null?Yt.memoizedState:hn.next;if(i!==null)hn=i,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},hn===null?Yt.memoizedState=hn=n:hn=hn.next=n}return hn}function Xo(n,i){return typeof i=="function"?i(n):i}function Au(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=on,f=c.baseQueue,_=a.pending;if(_!==null){if(f!==null){var A=f.next;f.next=_.next,_.next=A}c.baseQueue=f=_,a.pending=null}if(f!==null){_=f.next,c=c.baseState;var O=A=null,H=null,te=_;do{var ye=te.lane;if((qr&ye)===ye)H!==null&&(H=H.next={lane:0,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),c=te.hasEagerState?te.eagerState:n(c,te.action);else{var Se={lane:ye,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null};H===null?(O=H=Se,A=c):H=H.next=Se,Yt.lanes|=ye,Kr|=ye}te=te.next}while(te!==null&&te!==_);H===null?A=c:H.next=O,fi(c,i.memoizedState)||(zn=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=H,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do _=f.lane,Yt.lanes|=_,Kr|=_,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Cu(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,_=i.memoizedState;if(f!==null){a.pending=null;var A=f=f.next;do _=n(_,A.action),A=A.next;while(A!==f);fi(_,i.memoizedState)||(zn=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,c]}function xp(){}function vp(n,i){var a=Yt,c=ii(),f=i(),_=!fi(c.memoizedState,f);if(_&&(c.memoizedState=f,zn=!0),c=c.queue,Ru(Sp.bind(null,a,c,n),[n]),c.getSnapshot!==i||_||hn!==null&&hn.memoizedState.tag&1){if(a.flags|=2048,Yo(9,yp.bind(null,a,c,f,i),void 0,null),fn===null)throw Error(t(349));(qr&30)!==0||_p(a,i,f)}return f}function _p(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function yp(n,i,a,c){i.value=a,i.getSnapshot=c,Mp(i)&&Ep(n)}function Sp(n,i,a){return a(function(){Mp(i)&&Ep(n)})}function Mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!fi(n,a)}catch{return!0}}function Ep(n){var i=Vi(n,1);i!==null&&vi(i,n,1,-1)}function wp(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xo,lastRenderedState:n},i.queue=n,n=n.dispatch=gv.bind(null,Yt,n),[i.memoizedState,n]}function Yo(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Yt.updateQueue,i===null?(i={lastEffect:null,stores:null},Yt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function bp(){return ii().memoizedState}function al(n,i,a,c){var f=Ri();Yt.flags|=n,f.memoizedState=Yo(1|i,a,void 0,c===void 0?null:c)}function ll(n,i,a,c){var f=ii();c=c===void 0?null:c;var _=void 0;if(on!==null){var A=on.memoizedState;if(_=A.destroy,c!==null&&wu(c,A.deps)){f.memoizedState=Yo(i,a,_,c);return}}Yt.flags|=n,f.memoizedState=Yo(1|i,a,_,c)}function Tp(n,i){return al(8390656,8,n,i)}function Ru(n,i){return ll(2048,8,n,i)}function Ap(n,i){return ll(4,2,n,i)}function Cp(n,i){return ll(4,4,n,i)}function Rp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Np(n,i,a){return a=a!=null?a.concat([n]):null,ll(4,4,Rp.bind(null,i,n),a)}function Nu(){}function Pp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Lp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&wu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function Dp(n,i,a){return(qr&21)===0?(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=a):(fi(a,i)||(a=Rn(),Yt.lanes|=a,Kr|=a,n.baseState=!0),i)}function pv(n,i){var a=It;It=a!==0&&4>a?a:4,n(!0);var c=Eu.transition;Eu.transition={};try{n(!1),i()}finally{It=a,Eu.transition=c}}function Ip(){return ii().memoizedState}function mv(n,i,a){var c=Er(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Up(n))Op(i,a);else if(a=hp(n,i,a,c),a!==null){var f=Pn();vi(a,n,c,f),kp(a,i,c)}}function gv(n,i,a){var c=Er(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Up(n))Op(i,f);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var A=i.lastRenderedState,O=_(A,a);if(f.hasEagerState=!0,f.eagerState=O,fi(O,A)){var H=i.interleaved;H===null?(f.next=f,xu(i)):(f.next=H.next,H.next=f),i.interleaved=f;return}}catch{}finally{}a=hp(n,i,f,c),a!==null&&(f=Pn(),vi(a,n,c,f),kp(a,i,c))}}function Up(n){var i=n.alternate;return n===Yt||i!==null&&i===Yt}function Op(n,i){Go=ol=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function kp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,Lc(n,a)}}var cl={readContext:ni,useCallback:Mn,useContext:Mn,useEffect:Mn,useImperativeHandle:Mn,useInsertionEffect:Mn,useLayoutEffect:Mn,useMemo:Mn,useReducer:Mn,useRef:Mn,useState:Mn,useDebugValue:Mn,useDeferredValue:Mn,useTransition:Mn,useMutableSource:Mn,useSyncExternalStore:Mn,useId:Mn,unstable_isNewReconciler:!1},xv={readContext:ni,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:Tp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,al(4194308,4,Rp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return al(4194308,4,n,i)},useInsertionEffect:function(n,i){return al(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=mv.bind(null,Yt,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:wp,useDebugValue:Nu,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=wp(!1),i=n[0];return n=pv.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Yt,f=Ri();if(Wt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),fn===null)throw Error(t(349));(qr&30)!==0||_p(c,i,a)}f.memoizedState=a;var _={value:a,getSnapshot:i};return f.queue=_,Tp(Sp.bind(null,c,_,n),[n]),c.flags|=2048,Yo(9,yp.bind(null,c,_,a,i),void 0,null),a},useId:function(){var n=Ri(),i=fn.identifierPrefix;if(Wt){var a=ji,c=Hi;a=(c&~(1<<32-dt(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Wo++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=fv++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},vv={readContext:ni,useCallback:Pp,useContext:ni,useEffect:Ru,useImperativeHandle:Np,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Lp,useReducer:Au,useRef:bp,useState:function(){return Au(Xo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return Dp(i,on.memoizedState,n)},useTransition:function(){var n=Au(Xo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:xp,useSyncExternalStore:vp,useId:Ip,unstable_isNewReconciler:!1},_v={readContext:ni,useCallback:Pp,useContext:ni,useEffect:Ru,useImperativeHandle:Np,useInsertionEffect:Ap,useLayoutEffect:Cp,useMemo:Lp,useReducer:Cu,useRef:bp,useState:function(){return Cu(Xo)},useDebugValue:Nu,useDeferredValue:function(n){var i=ii();return on===null?i.memoizedState=n:Dp(i,on.memoizedState,n)},useTransition:function(){var n=Cu(Xo)[0],i=ii().memoizedState;return[n,i]},useMutableSource:xp,useSyncExternalStore:vp,useId:Ip,unstable_isNewReconciler:!1};function mi(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Pu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:le({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var ul={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Pn(),f=Er(n),_=Gi(c,f);_.payload=i,a!=null&&(_.callback=a),i=_r(n,_,f),i!==null&&(vi(i,n,f,c),nl(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Pn(),f=Er(n),_=Gi(c,f);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=_r(n,_,f),i!==null&&(vi(i,n,f,c),nl(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Pn(),c=Er(n),f=Gi(a,c);f.tag=2,i!=null&&(f.callback=i),i=_r(n,f,c),i!==null&&(vi(i,n,c,a),nl(i,n,c))}};function Fp(n,i,a,c,f,_,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,_,A):i.prototype&&i.prototype.isPureReactComponent?!Do(a,c)||!Do(f,_):!0}function zp(n,i,a){var c=!1,f=gr,_=i.contextType;return typeof _=="object"&&_!==null?_=ni(_):(f=Fn(i)?Gr:Sn.current,c=i.contextTypes,_=(c=c!=null)?Rs(n,f):gr),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ul,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=_),i}function Bp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&ul.enqueueReplaceState(i,i.state,null)}function Lu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},vu(n);var _=i.contextType;typeof _=="object"&&_!==null?f.context=ni(_):(_=Fn(i)?Gr:Sn.current,f.context=Rs(n,_)),f.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Pu(n,i,_,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&ul.enqueueReplaceState(f,f.state,null),il(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function ks(n,i){try{var a="",c=i;do a+=ue(c),c=c.return;while(c);var f=a}catch(_){f=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:f,digest:null}}function Du(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Iu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var yv=typeof WeakMap=="function"?WeakMap:Map;function Hp(n,i,a){a=Gi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){xl||(xl=!0,qu=c),Iu(n,i)},a}function jp(n,i,a){a=Gi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){Iu(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){Iu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function Vp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new yv;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=Iv.bind(null,n,i,a),i.then(n,n))}function Gp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Wp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Gi(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var Sv=w.ReactCurrentOwner,zn=!1;function Nn(n,i,a,c){i.child=n===null?dp(i,null,a,c):Ds(i,n.child,a,c)}function Xp(n,i,a,c,f){a=a.render;var _=i.ref;return Us(i,f),c=bu(n,i,a,c,_,f),a=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Wi(n,i,f)):(Wt&&a&&lu(i),i.flags|=1,Nn(n,i,c,f),i.child)}function Yp(n,i,a,c,f){if(n===null){var _=a.type;return typeof _=="function"&&!nd(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,$p(n,i,_,c,f)):(n=El(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&f)===0){var A=_.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(A,c)&&n.ref===i.ref)return Wi(n,i,f)}return i.flags|=1,n=br(_,c),n.ref=i.ref,n.return=i,i.child=n}function $p(n,i,a,c,f){if(n!==null){var _=n.memoizedProps;if(Do(_,c)&&n.ref===i.ref)if(zn=!1,i.pendingProps=c=_,(n.lanes&f)!==0)(n.flags&131072)!==0&&(zn=!0);else return i.lanes=n.lanes,Wi(n,i,f)}return Uu(n,i,a,c,f)}function qp(n,i,a){var c=i.pendingProps,f=c.children,_=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(zs,$n),$n|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,zt(zs,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=_!==null?_.baseLanes:a,zt(zs,$n),$n|=c}else _!==null?(c=_.baseLanes|a,i.memoizedState=null):c=a,zt(zs,$n),$n|=c;return Nn(n,i,f,a),i.child}function Kp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Uu(n,i,a,c,f){var _=Fn(a)?Gr:Sn.current;return _=Rs(i,_),Us(i,f),a=bu(n,i,a,c,_,f),c=Tu(),n!==null&&!zn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,Wi(n,i,f)):(Wt&&c&&lu(i),i.flags|=1,Nn(n,i,a,f),i.child)}function Zp(n,i,a,c,f){if(Fn(a)){var _=!0;$a(i)}else _=!1;if(Us(i,f),i.stateNode===null)hl(n,i),zp(i,a,c),Lu(i,a,c,f),c=!0;else if(n===null){var A=i.stateNode,O=i.memoizedProps;A.props=O;var H=A.context,te=a.contextType;typeof te=="object"&&te!==null?te=ni(te):(te=Fn(a)?Gr:Sn.current,te=Rs(i,te));var ye=a.getDerivedStateFromProps,Se=typeof ye=="function"||typeof A.getSnapshotBeforeUpdate=="function";Se||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==c||H!==te)&&Bp(i,A,c,te),vr=!1;var ve=i.memoizedState;A.state=ve,il(i,c,A,f),H=i.memoizedState,O!==c||ve!==H||kn.current||vr?(typeof ye=="function"&&(Pu(i,a,ye,c),H=i.memoizedState),(O=vr||Fp(i,a,O,c,ve,H,te))?(Se||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),A.props=c,A.state=H,A.context=te,c=O):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,fp(n,i),O=i.memoizedProps,te=i.type===i.elementType?O:mi(i.type,O),A.props=te,Se=i.pendingProps,ve=A.context,H=a.contextType,typeof H=="object"&&H!==null?H=ni(H):(H=Fn(a)?Gr:Sn.current,H=Rs(i,H));var ke=a.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(O!==Se||ve!==H)&&Bp(i,A,c,H),vr=!1,ve=i.memoizedState,A.state=ve,il(i,c,A,f);var je=i.memoizedState;O!==Se||ve!==je||kn.current||vr?(typeof ke=="function"&&(Pu(i,a,ke,c),je=i.memoizedState),(te=vr||Fp(i,a,te,c,ve,je,H)||!1)?(ye||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,je,H),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,je,H)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=je),A.props=c,A.state=je,A.context=H,c=te):(typeof A.componentDidUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return Ou(n,i,a,c,_,f)}function Ou(n,i,a,c,f,_){Kp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return f&&np(i,a,!1),Wi(n,i,_);c=i.stateNode,Sv.current=i;var O=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=Ds(i,n.child,null,_),i.child=Ds(i,null,O,_)):Nn(n,i,O,_),i.memoizedState=c.state,f&&np(i,a,!0),i.child}function Jp(n){var i=n.stateNode;i.pendingContext?ep(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ep(n,i.context,!1),_u(n,i.containerInfo)}function Qp(n,i,a,c,f){return Ls(),hu(f),i.flags|=256,Nn(n,i,a,c),i.child}var ku={dehydrated:null,treeContext:null,retryLane:0};function Fu(n){return{baseLanes:n,cachePool:null,transitions:null}}function em(n,i,a){var c=i.pendingProps,f=Xt.current,_=!1,A=(i.flags&128)!==0,O;if((O=A)||(O=n!==null&&n.memoizedState===null?!1:(f&2)!==0),O?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),zt(Xt,f&1),n===null)return du(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,_?(c=i.mode,_=i.child,A={mode:"hidden",children:A},(c&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=A):_=wl(A,c,0,null),n=es(n,c,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=Fu(a),i.memoizedState=ku,n):zu(i,A));if(f=n.memoizedState,f!==null&&(O=f.dehydrated,O!==null))return Mv(n,i,A,c,O,f,a);if(_){_=c.fallback,A=i.mode,f=n.child,O=f.sibling;var H={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=br(f,H),c.subtreeFlags=f.subtreeFlags&14680064),O!==null?_=br(O,_):(_=es(_,A,a,null),_.flags|=2),_.return=i,c.return=i,c.sibling=_,i.child=c,c=_,_=i.child,A=n.child.memoizedState,A=A===null?Fu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},_.memoizedState=A,_.childLanes=n.childLanes&~a,i.memoizedState=ku,c}return _=n.child,n=_.sibling,c=br(_,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function zu(n,i){return i=wl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function dl(n,i,a,c){return c!==null&&hu(c),Ds(i,n.child,null,a),n=zu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Mv(n,i,a,c,f,_,A){if(a)return i.flags&256?(i.flags&=-257,c=Du(Error(t(422))),dl(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=c.fallback,f=i.mode,c=wl({mode:"visible",children:c.children},f,0,null),_=es(_,f,A,null),_.flags|=2,c.return=i,_.return=i,c.sibling=_,i.child=c,(i.mode&1)!==0&&Ds(i,n.child,null,A),i.child.memoizedState=Fu(A),i.memoizedState=ku,_);if((i.mode&1)===0)return dl(n,i,A,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var O=c.dgst;return c=O,_=Error(t(419)),c=Du(_,c,void 0),dl(n,i,A,c)}if(O=(A&n.childLanes)!==0,zn||O){if(c=fn,c!==null){switch(A&-A){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|A))!==0?0:f,f!==0&&f!==_.retryLane&&(_.retryLane=f,Vi(n,f),vi(c,n,f,-1))}return td(),c=Du(Error(t(421))),dl(n,i,A,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Uv.bind(null,n),f._reactRetry=i,null):(n=_.treeContext,Yn=pr(f.nextSibling),Xn=i,Wt=!0,pi=null,n!==null&&(ei[ti++]=Hi,ei[ti++]=ji,ei[ti++]=Wr,Hi=n.id,ji=n.overflow,Wr=i),i=zu(i,c.children),i.flags|=4096,i)}function tm(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),gu(n.return,i,a)}function Bu(n,i,a,c,f){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=c,_.tail=a,_.tailMode=f)}function nm(n,i,a){var c=i.pendingProps,f=c.revealOrder,_=c.tail;if(Nn(n,i,c.children,a),c=Xt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&tm(n,a,i);else if(n.tag===19)tm(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(zt(Xt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&rl(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),Bu(i,!1,f,a,_);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&rl(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}Bu(i,!0,a,null,_);break;case"together":Bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function hl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Wi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Kr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=br(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=br(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Ev(n,i,a){switch(i.tag){case 3:Jp(i),Ls();break;case 5:gp(i);break;case 1:Fn(i.type)&&$a(i);break;case 4:_u(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;zt(el,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(zt(Xt,Xt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?em(n,i,a):(zt(Xt,Xt.current&1),n=Wi(n,i,a),n!==null?n.sibling:null);zt(Xt,Xt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return nm(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),zt(Xt,Xt.current),c)break;return null;case 22:case 23:return i.lanes=0,qp(n,i,a)}return Wi(n,i,a)}var im,Hu,rm,sm;im=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Hu=function(){},rm=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,$r(Ci.current);var _=null;switch(a){case"input":f=X(n,f),c=X(n,c),_=[];break;case"select":f=le({},f,{value:void 0}),c=le({},c,{value:void 0}),_=[];break;case"textarea":f=N(n,f),c=N(n,c),_=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Wa)}yt(a,c);var A;a=null;for(te in f)if(!c.hasOwnProperty(te)&&f.hasOwnProperty(te)&&f[te]!=null)if(te==="style"){var O=f[te];for(A in O)O.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else te!=="dangerouslySetInnerHTML"&&te!=="children"&&te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&te!=="autoFocus"&&(o.hasOwnProperty(te)?_||(_=[]):(_=_||[]).push(te,null));for(te in c){var H=c[te];if(O=f!=null?f[te]:void 0,c.hasOwnProperty(te)&&H!==O&&(H!=null||O!=null))if(te==="style")if(O){for(A in O)!O.hasOwnProperty(A)||H&&H.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in H)H.hasOwnProperty(A)&&O[A]!==H[A]&&(a||(a={}),a[A]=H[A])}else a||(_||(_=[]),_.push(te,a)),a=H;else te==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,O=O?O.__html:void 0,H!=null&&O!==H&&(_=_||[]).push(te,H)):te==="children"?typeof H!="string"&&typeof H!="number"||(_=_||[]).push(te,""+H):te!=="suppressContentEditableWarning"&&te!=="suppressHydrationWarning"&&(o.hasOwnProperty(te)?(H!=null&&te==="onScroll"&&jt("scroll",n),_||O===H||(_=[])):(_=_||[]).push(te,H))}a&&(_=_||[]).push("style",a);var te=_;(i.updateQueue=te)&&(i.flags|=4)}},sm=function(n,i,a,c){a!==c&&(i.flags|=4)};function $o(n,i){if(!Wt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function En(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function wv(n,i,a){var c=i.pendingProps;switch(cu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(i),null;case 1:return Fn(i.type)&&Ya(),En(i),null;case 3:return c=i.stateNode,Os(),Vt(kn),Vt(Sn),Mu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ja(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pi!==null&&(Ju(pi),pi=null))),Hu(n,i),En(i),null;case 5:yu(i);var f=$r(Vo.current);if(a=i.type,n!==null&&i.stateNode!=null)rm(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return En(i),null}if(n=$r(Ci.current),Ja(i)){c=i.stateNode,a=i.type;var _=i.memoizedProps;switch(c[Ai]=i,c[Fo]=_,n=(i.mode&1)!==0,a){case"dialog":jt("cancel",c),jt("close",c);break;case"iframe":case"object":case"embed":jt("load",c);break;case"video":case"audio":for(f=0;f<Uo.length;f++)jt(Uo[f],c);break;case"source":jt("error",c);break;case"img":case"image":case"link":jt("error",c),jt("load",c);break;case"details":jt("toggle",c);break;case"input":qt(c,_),jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!_.multiple},jt("invalid",c);break;case"textarea":ee(c,_),jt("invalid",c)}yt(a,_),f=null;for(var A in _)if(_.hasOwnProperty(A)){var O=_[A];A==="children"?typeof O=="string"?c.textContent!==O&&(_.suppressHydrationWarning!==!0&&Ga(c.textContent,O,n),f=["children",O]):typeof O=="number"&&c.textContent!==""+O&&(_.suppressHydrationWarning!==!0&&Ga(c.textContent,O,n),f=["children",""+O]):o.hasOwnProperty(A)&&O!=null&&A==="onScroll"&&jt("scroll",c)}switch(a){case"input":wt(c),Je(c,_,!0);break;case"textarea":wt(c),_e(c);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(c.onclick=Wa)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Ai]=i,n[Fo]=c,im(n,i,!1,!1),i.stateNode=n;e:{switch(A=ct(a,c),a){case"dialog":jt("cancel",n),jt("close",n),f=c;break;case"iframe":case"object":case"embed":jt("load",n),f=c;break;case"video":case"audio":for(f=0;f<Uo.length;f++)jt(Uo[f],n);f=c;break;case"source":jt("error",n),f=c;break;case"img":case"image":case"link":jt("error",n),jt("load",n),f=c;break;case"details":jt("toggle",n),f=c;break;case"input":qt(n,c),f=X(n,c),jt("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=le({},c,{value:void 0}),jt("invalid",n);break;case"textarea":ee(n,c),f=N(n,c),jt("invalid",n);break;default:f=c}yt(a,f),O=f;for(_ in O)if(O.hasOwnProperty(_)){var H=O[_];_==="style"?it(n,H):_==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Fe(n,H)):_==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&vt(n,H):typeof H=="number"&&vt(n,""+H):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?H!=null&&_==="onScroll"&&jt("scroll",n):H!=null&&L(n,_,H,A))}switch(a){case"input":wt(n),Je(n,c,!1);break;case"textarea":wt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Ae(c.value));break;case"select":n.multiple=!!c.multiple,_=c.value,_!=null?U(n,!!c.multiple,_,!1):c.defaultValue!=null&&U(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=Wa)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return En(i),null;case 6:if(n&&i.stateNode!=null)sm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=$r(Vo.current),$r(Ci.current),Ja(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ai]=i,(_=c.nodeValue!==a)&&(n=Xn,n!==null))switch(n.tag){case 3:Ga(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ga(c.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ai]=i,i.stateNode=c}return En(i),null;case 13:if(Vt(Xt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&Yn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)lp(),Ls(),i.flags|=98560,_=!1;else if(_=Ja(i),c!==null&&c.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Ai]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;En(i),_=!1}else pi!==null&&(Ju(pi),pi=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Xt.current&1)!==0?an===0&&(an=3):td())),i.updateQueue!==null&&(i.flags|=4),En(i),null);case 4:return Os(),Hu(n,i),n===null&&Oo(i.stateNode.containerInfo),En(i),null;case 10:return mu(i.type._context),En(i),null;case 17:return Fn(i.type)&&Ya(),En(i),null;case 19:if(Vt(Xt),_=i.memoizedState,_===null)return En(i),null;if(c=(i.flags&128)!==0,A=_.rendering,A===null)if(c)$o(_,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=rl(n),A!==null){for(i.flags|=128,$o(_,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)_=a,n=c,_.flags&=14680066,A=_.alternate,A===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=A.childLanes,_.lanes=A.lanes,_.child=A.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=A.memoizedProps,_.memoizedState=A.memoizedState,_.updateQueue=A.updateQueue,_.type=A.type,n=A.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return zt(Xt,Xt.current&1|2),i.child}n=n.sibling}_.tail!==null&&Ee()>Bs&&(i.flags|=128,c=!0,$o(_,!1),i.lanes=4194304)}else{if(!c)if(n=rl(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),$o(_,!0),_.tail===null&&_.tailMode==="hidden"&&!A.alternate&&!Wt)return En(i),null}else 2*Ee()-_.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,$o(_,!1),i.lanes=4194304);_.isBackwards?(A.sibling=i.child,i.child=A):(a=_.last,a!==null?a.sibling=A:i.child=A,_.last=A)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=Ee(),i.sibling=null,a=Xt.current,zt(Xt,c?a&1|2:a&1),i):(En(i),null);case 22:case 23:return ed(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?($n&1073741824)!==0&&(En(i),i.subtreeFlags&6&&(i.flags|=8192)):En(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function bv(n,i){switch(cu(i),i.tag){case 1:return Fn(i.type)&&Ya(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Os(),Vt(kn),Vt(Sn),Mu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return yu(i),null;case 13:if(Vt(Xt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Xt),null;case 4:return Os(),null;case 10:return mu(i.type._context),null;case 22:case 23:return ed(),null;case 24:return null;default:return null}}var fl=!1,wn=!1,Tv=typeof WeakSet=="function"?WeakSet:Set,ze=null;function Fs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Kt(n,i,c)}else a.current=null}function ju(n,i,a){try{a()}catch(c){Kt(n,i,c)}}var om=!1;function Av(n,i){if(eu=Da,n=Ff(),Xc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var A=0,O=-1,H=-1,te=0,ye=0,Se=n,ve=null;t:for(;;){for(var ke;Se!==a||f!==0&&Se.nodeType!==3||(O=A+f),Se!==_||c!==0&&Se.nodeType!==3||(H=A+c),Se.nodeType===3&&(A+=Se.nodeValue.length),(ke=Se.firstChild)!==null;)ve=Se,Se=ke;for(;;){if(Se===n)break t;if(ve===a&&++te===f&&(O=A),ve===_&&++ye===c&&(H=A),(ke=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=ke}a=O===-1||H===-1?null:{start:O,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(tu={focusedElem:n,selectionRange:a},Da=!1,ze=i;ze!==null;)if(i=ze,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,ze=n;else for(;ze!==null;){i=ze;try{var je=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(je!==null){var Ge=je.memoizedProps,Qt=je.memoizedState,K=i.stateNode,G=K.getSnapshotBeforeUpdate(i.elementType===i.type?Ge:mi(i.type,Ge),Qt);K.__reactInternalSnapshotBeforeUpdate=G}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){Kt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,ze=n;break}ze=i.return}return je=om,om=!1,je}function qo(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var _=f.destroy;f.destroy=void 0,_!==void 0&&ju(i,a,_)}f=f.next}while(f!==c)}}function pl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function am(n){var i=n.alternate;i!==null&&(n.alternate=null,am(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ai],delete i[Fo],delete i[su],delete i[cv],delete i[uv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function lm(n){return n.tag===5||n.tag===3||n.tag===4}function cm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||lm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Gu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Wa));else if(c!==4&&(n=n.child,n!==null))for(Gu(n,i,a),n=n.sibling;n!==null;)Gu(n,i,a),n=n.sibling}function Wu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Wu(n,i,a),n=n.sibling;n!==null;)Wu(n,i,a),n=n.sibling}var gn=null,gi=!1;function yr(n,i,a){for(a=a.child;a!==null;)um(n,i,a),a=a.sibling}function um(n,i,a){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Nt,a)}catch{}switch(a.tag){case 5:wn||Fs(a,i);case 6:var c=gn,f=gi;gn=null,yr(n,i,a),gn=c,gi=f,gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):gn.removeChild(a.stateNode));break;case 18:gn!==null&&(gi?(n=gn,a=a.stateNode,n.nodeType===8?ru(n.parentNode,a):n.nodeType===1&&ru(n,a),Ao(n)):ru(gn,a.stateNode));break;case 4:c=gn,f=gi,gn=a.stateNode.containerInfo,gi=!0,yr(n,i,a),gn=c,gi=f;break;case 0:case 11:case 14:case 15:if(!wn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var _=f,A=_.destroy;_=_.tag,A!==void 0&&((_&2)!==0||(_&4)!==0)&&ju(a,i,A),f=f.next}while(f!==c)}yr(n,i,a);break;case 1:if(!wn&&(Fs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(O){Kt(a,i,O)}yr(n,i,a);break;case 21:yr(n,i,a);break;case 22:a.mode&1?(wn=(c=wn)||a.memoizedState!==null,yr(n,i,a),wn=c):yr(n,i,a);break;default:yr(n,i,a)}}function dm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Tv),i.forEach(function(c){var f=Ov.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function xi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var _=n,A=i,O=A;e:for(;O!==null;){switch(O.tag){case 5:gn=O.stateNode,gi=!1;break e;case 3:gn=O.stateNode.containerInfo,gi=!0;break e;case 4:gn=O.stateNode.containerInfo,gi=!0;break e}O=O.return}if(gn===null)throw Error(t(160));um(_,A,f),gn=null,gi=!1;var H=f.alternate;H!==null&&(H.return=null),f.return=null}catch(te){Kt(f,i,te)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)hm(i,n),i=i.sibling}function hm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(xi(i,n),Ni(n),c&4){try{qo(3,n,n.return),pl(3,n)}catch(Ge){Kt(n,n.return,Ge)}try{qo(5,n,n.return)}catch(Ge){Kt(n,n.return,Ge)}}break;case 1:xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return);break;case 5:if(xi(i,n),Ni(n),c&512&&a!==null&&Fs(a,a.return),n.flags&32){var f=n.stateNode;try{vt(f,"")}catch(Ge){Kt(n,n.return,Ge)}}if(c&4&&(f=n.stateNode,f!=null)){var _=n.memoizedProps,A=a!==null?a.memoizedProps:_,O=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{O==="input"&&_.type==="radio"&&_.name!=null&&pt(f,_),ct(O,A);var te=ct(O,_);for(A=0;A<H.length;A+=2){var ye=H[A],Se=H[A+1];ye==="style"?it(f,Se):ye==="dangerouslySetInnerHTML"?Fe(f,Se):ye==="children"?vt(f,Se):L(f,ye,Se,te)}switch(O){case"input":ht(f,_);break;case"textarea":xe(f,_);break;case"select":var ve=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!_.multiple;var ke=_.value;ke!=null?U(f,!!_.multiple,ke,!1):ve!==!!_.multiple&&(_.defaultValue!=null?U(f,!!_.multiple,_.defaultValue,!0):U(f,!!_.multiple,_.multiple?[]:"",!1))}f[Fo]=_}catch(Ge){Kt(n,n.return,Ge)}}break;case 6:if(xi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,_=n.memoizedProps;try{f.nodeValue=_}catch(Ge){Kt(n,n.return,Ge)}}break;case 3:if(xi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Ao(i.containerInfo)}catch(Ge){Kt(n,n.return,Ge)}break;case 4:xi(i,n),Ni(n);break;case 13:xi(i,n),Ni(n),f=n.child,f.flags&8192&&(_=f.memoizedState!==null,f.stateNode.isHidden=_,!_||f.alternate!==null&&f.alternate.memoizedState!==null||($u=Ee())),c&4&&dm(n);break;case 22:if(ye=a!==null&&a.memoizedState!==null,n.mode&1?(wn=(te=wn)||ye,xi(i,n),wn=te):xi(i,n),Ni(n),c&8192){if(te=n.memoizedState!==null,(n.stateNode.isHidden=te)&&!ye&&(n.mode&1)!==0)for(ze=n,ye=n.child;ye!==null;){for(Se=ze=ye;ze!==null;){switch(ve=ze,ke=ve.child,ve.tag){case 0:case 11:case 14:case 15:qo(4,ve,ve.return);break;case 1:Fs(ve,ve.return);var je=ve.stateNode;if(typeof je.componentWillUnmount=="function"){c=ve,a=ve.return;try{i=c,je.props=i.memoizedProps,je.state=i.memoizedState,je.componentWillUnmount()}catch(Ge){Kt(c,a,Ge)}}break;case 5:Fs(ve,ve.return);break;case 22:if(ve.memoizedState!==null){mm(Se);continue}}ke!==null?(ke.return=ve,ze=ke):mm(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{f=Se.stateNode,te?(_=f.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(O=Se.stateNode,H=Se.memoizedProps.style,A=H!=null&&H.hasOwnProperty("display")?H.display:null,O.style.display=tt("display",A))}catch(Ge){Kt(n,n.return,Ge)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=te?"":Se.memoizedProps}catch(Ge){Kt(n,n.return,Ge)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:xi(i,n),Ni(n),c&4&&dm(n);break;case 21:break;default:xi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(lm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(vt(f,""),c.flags&=-33);var _=cm(n);Wu(n,_,f);break;case 3:case 4:var A=c.stateNode.containerInfo,O=cm(n);Gu(n,O,A);break;default:throw Error(t(161))}}catch(H){Kt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Cv(n,i,a){ze=n,fm(n)}function fm(n,i,a){for(var c=(n.mode&1)!==0;ze!==null;){var f=ze,_=f.child;if(f.tag===22&&c){var A=f.memoizedState!==null||fl;if(!A){var O=f.alternate,H=O!==null&&O.memoizedState!==null||wn;O=fl;var te=wn;if(fl=A,(wn=H)&&!te)for(ze=f;ze!==null;)A=ze,H=A.child,A.tag===22&&A.memoizedState!==null?gm(f):H!==null?(H.return=A,ze=H):gm(f);for(;_!==null;)ze=_,fm(_),_=_.sibling;ze=f,fl=O,wn=te}pm(n)}else(f.subtreeFlags&8772)!==0&&_!==null?(_.return=f,ze=_):pm(n)}}function pm(n){for(;ze!==null;){var i=ze;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:wn||pl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!wn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:mi(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&mp(i,_,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}mp(i,A,a)}break;case 5:var O=i.stateNode;if(a===null&&i.flags&4){a=O;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var te=i.alternate;if(te!==null){var ye=te.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&Ao(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}wn||i.flags&512&&Vu(i)}catch(ve){Kt(i,i.return,ve)}}if(i===n){ze=null;break}if(a=i.sibling,a!==null){a.return=i.return,ze=a;break}ze=i.return}}function mm(n){for(;ze!==null;){var i=ze;if(i===n){ze=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ze=a;break}ze=i.return}}function gm(n){for(;ze!==null;){var i=ze;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{pl(4,i)}catch(H){Kt(i,a,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(H){Kt(i,f,H)}}var _=i.return;try{Vu(i)}catch(H){Kt(i,_,H)}break;case 5:var A=i.return;try{Vu(i)}catch(H){Kt(i,A,H)}}}catch(H){Kt(i,i.return,H)}if(i===n){ze=null;break}var O=i.sibling;if(O!==null){O.return=i.return,ze=O;break}ze=i.return}}var Rv=Math.ceil,ml=w.ReactCurrentDispatcher,Xu=w.ReactCurrentOwner,ri=w.ReactCurrentBatchConfig,Tt=0,fn=null,en=null,xn=0,$n=0,zs=mr(0),an=0,Ko=null,Kr=0,gl=0,Yu=0,Zo=null,Bn=null,$u=0,Bs=1/0,Xi=null,xl=!1,qu=null,Sr=null,vl=!1,Mr=null,_l=0,Jo=0,Ku=null,yl=-1,Sl=0;function Pn(){return(Tt&6)!==0?Ee():yl!==-1?yl:yl=Ee()}function Er(n){return(n.mode&1)===0?1:(Tt&2)!==0&&xn!==0?xn&-xn:hv.transition!==null?(Sl===0&&(Sl=Rn()),Sl):(n=It,n!==0||(n=window.event,n=n===void 0?16:vf(n.type)),n)}function vi(n,i,a,c){if(50<Jo)throw Jo=0,Ku=null,Error(t(185));On(n,a,c),((Tt&2)===0||n!==fn)&&(n===fn&&((Tt&2)===0&&(gl|=a),an===4&&wr(n,xn)),Hn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Bs=Ee()+500,qa&&xr()))}function Hn(n,i){var a=n.callbackNode;Jn(n,i);var c=Ti(n,n===fn?xn:0);if(c===0)a!==null&&re(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&re(a),i===1)n.tag===0?dv(vm.bind(null,n)):ip(vm.bind(null,n)),av(function(){(Tt&6)===0&&xr()}),a=null;else{switch(uf(c)){case 1:a=Ve;break;case 4:a=rt;break;case 16:a=at;break;case 536870912:a=Et;break;default:a=at}a=Tm(a,xm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function xm(n,i){if(yl=-1,Sl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Hs()&&n.callbackNode!==a)return null;var c=Ti(n,n===fn?xn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Ml(n,c);else{i=c;var f=Tt;Tt|=2;var _=ym();(fn!==n||xn!==i)&&(Xi=null,Bs=Ee()+500,Jr(n,i));do try{Lv();break}catch(O){_m(n,O)}while(!0);pu(),ml.current=_,Tt=f,en!==null?i=0:(fn=null,xn=0,i=an)}if(i!==0){if(i===2&&(f=Fi(n),f!==0&&(c=f,i=Zu(n,f))),i===1)throw a=Ko,Jr(n,0),wr(n,c),Hn(n,Ee()),a;if(i===6)wr(n,c);else{if(f=n.current.alternate,(c&30)===0&&!Nv(f)&&(i=Ml(n,c),i===2&&(_=Fi(n),_!==0&&(c=_,i=Zu(n,_))),i===1))throw a=Ko,Jr(n,0),wr(n,c),Hn(n,Ee()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:Qr(n,Bn,Xi);break;case 3:if(wr(n,c),(c&130023424)===c&&(i=$u+500-Ee(),10<i)){if(Ti(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Pn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=iu(Qr.bind(null,n,Bn,Xi),i);break}Qr(n,Bn,Xi);break;case 4:if(wr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var A=31-dt(c);_=1<<A,A=i[A],A>f&&(f=A),c&=~_}if(c=f,c=Ee()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Rv(c/1960))-c,10<c){n.timeoutHandle=iu(Qr.bind(null,n,Bn,Xi),c);break}Qr(n,Bn,Xi);break;case 5:Qr(n,Bn,Xi);break;default:throw Error(t(329))}}}return Hn(n,Ee()),n.callbackNode===a?xm.bind(null,n):null}function Zu(n,i){var a=Zo;return n.current.memoizedState.isDehydrated&&(Jr(n,i).flags|=256),n=Ml(n,i),n!==2&&(i=Bn,Bn=a,i!==null&&Ju(i)),n}function Ju(n){Bn===null?Bn=n:Bn.push.apply(Bn,n)}function Nv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],_=f.getSnapshot;f=f.value;try{if(!fi(_(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(n,i){for(i&=~Yu,i&=~gl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-dt(i),c=1<<a;n[a]=-1,i&=~c}}function vm(n){if((Tt&6)!==0)throw Error(t(327));Hs();var i=Ti(n,0);if((i&1)===0)return Hn(n,Ee()),null;var a=Ml(n,i);if(n.tag!==0&&a===2){var c=Fi(n);c!==0&&(i=c,a=Zu(n,c))}if(a===1)throw a=Ko,Jr(n,0),wr(n,i),Hn(n,Ee()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Qr(n,Bn,Xi),Hn(n,Ee()),null}function Qu(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Bs=Ee()+500,qa&&xr())}}function Zr(n){Mr!==null&&Mr.tag===0&&(Tt&6)===0&&Hs();var i=Tt;Tt|=1;var a=ri.transition,c=It;try{if(ri.transition=null,It=1,n)return n()}finally{It=c,ri.transition=a,Tt=i,(Tt&6)===0&&xr()}}function ed(){$n=zs.current,Vt(zs)}function Jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,ov(a)),en!==null)for(a=en.return;a!==null;){var c=a;switch(cu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ya();break;case 3:Os(),Vt(kn),Vt(Sn),Mu();break;case 5:yu(c);break;case 4:Os();break;case 13:Vt(Xt);break;case 19:Vt(Xt);break;case 10:mu(c.type._context);break;case 22:case 23:ed()}a=a.return}if(fn=n,en=n=br(n.current,null),xn=$n=i,an=0,Ko=null,Yu=gl=Kr=0,Bn=Zo=null,Yr!==null){for(i=0;i<Yr.length;i++)if(a=Yr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,_=a.pending;if(_!==null){var A=_.next;_.next=f,c.next=A}a.pending=c}Yr=null}return n}function _m(n,i){do{var a=en;try{if(pu(),sl.current=cl,ol){for(var c=Yt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}ol=!1}if(qr=0,hn=on=Yt=null,Go=!1,Wo=0,Xu.current=null,a===null||a.return===null){an=1,Ko=i,en=null;break}e:{var _=n,A=a.return,O=a,H=i;if(i=xn,O.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var te=H,ye=O,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=Gp(A);if(ke!==null){ke.flags&=-257,Wp(ke,A,O,_,i),ke.mode&1&&Vp(_,te,i),i=ke,H=te;var je=i.updateQueue;if(je===null){var Ge=new Set;Ge.add(H),i.updateQueue=Ge}else je.add(H);break e}else{if((i&1)===0){Vp(_,te,i),td();break e}H=Error(t(426))}}else if(Wt&&O.mode&1){var Qt=Gp(A);if(Qt!==null){(Qt.flags&65536)===0&&(Qt.flags|=256),Wp(Qt,A,O,_,i),hu(ks(H,O));break e}}_=H=ks(H,O),an!==4&&(an=2),Zo===null?Zo=[_]:Zo.push(_),_=A;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var K=Hp(_,H,i);pp(_,K);break e;case 1:O=H;var G=_.type,Q=_.stateNode;if((_.flags&128)===0&&(typeof G.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(Sr===null||!Sr.has(Q)))){_.flags|=65536,i&=-i,_.lanes|=i;var we=jp(_,O,i);pp(_,we);break e}}_=_.return}while(_!==null)}Mm(a)}catch(qe){i=qe,en===a&&a!==null&&(en=a=a.return);continue}break}while(!0)}function ym(){var n=ml.current;return ml.current=cl,n===null?cl:n}function td(){(an===0||an===3||an===2)&&(an=4),fn===null||(Kr&268435455)===0&&(gl&268435455)===0||wr(fn,xn)}function Ml(n,i){var a=Tt;Tt|=2;var c=ym();(fn!==n||xn!==i)&&(Xi=null,Jr(n,i));do try{Pv();break}catch(f){_m(n,f)}while(!0);if(pu(),Tt=a,ml.current=c,en!==null)throw Error(t(261));return fn=null,xn=0,an}function Pv(){for(;en!==null;)Sm(en)}function Lv(){for(;en!==null&&!q();)Sm(en)}function Sm(n){var i=bm(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?Mm(n):en=i,Xu.current=null}function Mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=wv(a,i,$n),a!==null){en=a;return}}else{if(a=bv(a,i),a!==null){a.flags&=32767,en=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,en=null;return}}if(i=i.sibling,i!==null){en=i;return}en=i=n}while(i!==null);an===0&&(an=5)}function Qr(n,i,a){var c=It,f=ri.transition;try{ri.transition=null,It=1,Dv(n,i,a,c)}finally{ri.transition=f,It=c}return null}function Dv(n,i,a,c){do Hs();while(Mr!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Na(n,_),n===fn&&(en=fn=null,xn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||vl||(vl=!0,Tm(at,function(){return Hs(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=ri.transition,ri.transition=null;var A=It;It=1;var O=Tt;Tt|=4,Xu.current=null,Av(n,a),hm(a,n),Qx(tu),Da=!!eu,tu=eu=null,n.current=a,Cv(a),Te(),Tt=O,It=A,ri.transition=_}else n.current=a;if(vl&&(vl=!1,Mr=n,_l=f),_=n.pendingLanes,_===0&&(Sr=null),_n(a.stateNode),Hn(n,Ee()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(xl)throw xl=!1,n=qu,qu=null,n;return(_l&1)!==0&&n.tag!==0&&Hs(),_=n.pendingLanes,(_&1)!==0?n===Ku?Jo++:(Jo=0,Ku=n):Jo=0,xr(),null}function Hs(){if(Mr!==null){var n=uf(_l),i=ri.transition,a=It;try{if(ri.transition=null,It=16>n?16:n,Mr===null)var c=!1;else{if(n=Mr,Mr=null,_l=0,(Tt&6)!==0)throw Error(t(331));var f=Tt;for(Tt|=4,ze=n.current;ze!==null;){var _=ze,A=_.child;if((ze.flags&16)!==0){var O=_.deletions;if(O!==null){for(var H=0;H<O.length;H++){var te=O[H];for(ze=te;ze!==null;){var ye=ze;switch(ye.tag){case 0:case 11:case 15:qo(8,ye,_)}var Se=ye.child;if(Se!==null)Se.return=ye,ze=Se;else for(;ze!==null;){ye=ze;var ve=ye.sibling,ke=ye.return;if(am(ye),ye===te){ze=null;break}if(ve!==null){ve.return=ke,ze=ve;break}ze=ke}}}var je=_.alternate;if(je!==null){var Ge=je.child;if(Ge!==null){je.child=null;do{var Qt=Ge.sibling;Ge.sibling=null,Ge=Qt}while(Ge!==null)}}ze=_}}if((_.subtreeFlags&2064)!==0&&A!==null)A.return=_,ze=A;else e:for(;ze!==null;){if(_=ze,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:qo(9,_,_.return)}var K=_.sibling;if(K!==null){K.return=_.return,ze=K;break e}ze=_.return}}var G=n.current;for(ze=G;ze!==null;){A=ze;var Q=A.child;if((A.subtreeFlags&2064)!==0&&Q!==null)Q.return=A,ze=Q;else e:for(A=G;ze!==null;){if(O=ze,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:pl(9,O)}}catch(qe){Kt(O,O.return,qe)}if(O===A){ze=null;break e}var we=O.sibling;if(we!==null){we.return=O.return,ze=we;break e}ze=O.return}}if(Tt=f,xr(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Nt,n)}catch{}c=!0}return c}finally{It=a,ri.transition=i}}return!1}function Em(n,i,a){i=ks(a,i),i=Hp(n,i,1),n=_r(n,i,1),i=Pn(),n!==null&&(On(n,1,i),Hn(n,i))}function Kt(n,i,a){if(n.tag===3)Em(n,n,a);else for(;i!==null;){if(i.tag===3){Em(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=ks(a,n),n=jp(i,n,1),i=_r(i,n,1),n=Pn(),i!==null&&(On(i,1,n),Hn(i,n));break}}i=i.return}}function Iv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Pn(),n.pingedLanes|=n.suspendedLanes&a,fn===n&&(xn&a)===a&&(an===4||an===3&&(xn&130023424)===xn&&500>Ee()-$u?Jr(n,0):Yu|=a),Hn(n,i)}function wm(n,i){i===0&&((n.mode&1)===0?i=1:(i=hi,hi<<=1,(hi&130023424)===0&&(hi=4194304)));var a=Pn();n=Vi(n,i),n!==null&&(On(n,i,a),Hn(n,a))}function Uv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),wm(n,a)}function Ov(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),wm(n,a)}var bm;bm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||kn.current)zn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return zn=!1,Ev(n,i,a);zn=(n.flags&131072)!==0}else zn=!1,Wt&&(i.flags&1048576)!==0&&rp(i,Za,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;hl(n,i),n=i.pendingProps;var f=Rs(i,Sn.current);Us(i,a),f=bu(null,i,c,n,f,a);var _=Tu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(_=!0,$a(i)):_=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,vu(i),f.updater=ul,i.stateNode=f,f._reactInternals=i,Lu(i,c,n,a),i=Ou(null,i,c,!0,_,a)):(i.tag=0,Wt&&_&&lu(i),Nn(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(hl(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=Fv(c),n=mi(c,n),f){case 0:i=Uu(null,i,c,n,a);break e;case 1:i=Zp(null,i,c,n,a);break e;case 11:i=Xp(null,i,c,n,a);break e;case 14:i=Yp(null,i,c,mi(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Uu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Zp(n,i,c,f,a);case 3:e:{if(Jp(i),n===null)throw Error(t(387));c=i.pendingProps,_=i.memoizedState,f=_.element,fp(n,i),il(i,c,null,a);var A=i.memoizedState;if(c=A.element,_.isDehydrated)if(_={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){f=ks(Error(t(423)),i),i=Qp(n,i,c,a,f);break e}else if(c!==f){f=ks(Error(t(424)),i),i=Qp(n,i,c,a,f);break e}else for(Yn=pr(i.stateNode.containerInfo.firstChild),Xn=i,Wt=!0,pi=null,a=dp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),c===f){i=Wi(n,i,a);break e}Nn(n,i,c,a)}i=i.child}return i;case 5:return gp(i),n===null&&du(i),c=i.type,f=i.pendingProps,_=n!==null?n.memoizedProps:null,A=f.children,nu(c,f)?A=null:_!==null&&nu(c,_)&&(i.flags|=32),Kp(n,i),Nn(n,i,A,a),i.child;case 6:return n===null&&du(i),null;case 13:return em(n,i,a);case 4:return _u(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ds(i,null,c,a):Nn(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),Xp(n,i,c,f,a);case 7:return Nn(n,i,i.pendingProps,a),i.child;case 8:return Nn(n,i,i.pendingProps.children,a),i.child;case 12:return Nn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,_=i.memoizedProps,A=f.value,zt(el,c._currentValue),c._currentValue=A,_!==null)if(fi(_.value,A)){if(_.children===f.children&&!kn.current){i=Wi(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var O=_.dependencies;if(O!==null){A=_.child;for(var H=O.firstContext;H!==null;){if(H.context===c){if(_.tag===1){H=Gi(-1,a&-a),H.tag=2;var te=_.updateQueue;if(te!==null){te=te.shared;var ye=te.pending;ye===null?H.next=H:(H.next=ye.next,ye.next=H),te.pending=H}}_.lanes|=a,H=_.alternate,H!==null&&(H.lanes|=a),gu(_.return,a,i),O.lanes|=a;break}H=H.next}}else if(_.tag===10)A=_.type===i.type?null:_.child;else if(_.tag===18){if(A=_.return,A===null)throw Error(t(341));A.lanes|=a,O=A.alternate,O!==null&&(O.lanes|=a),gu(A,a,i),A=_.sibling}else A=_.child;if(A!==null)A.return=_;else for(A=_;A!==null;){if(A===i){A=null;break}if(_=A.sibling,_!==null){_.return=A.return,A=_;break}A=A.return}_=A}Nn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,Us(i,a),f=ni(f),c=c(f),i.flags|=1,Nn(n,i,c,a),i.child;case 14:return c=i.type,f=mi(c,i.pendingProps),f=mi(c.type,f),Yp(n,i,c,f,a);case 15:return $p(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:mi(c,f),hl(n,i),i.tag=1,Fn(c)?(n=!0,$a(i)):n=!1,Us(i,a),zp(i,c,f),Lu(i,c,f,a),Ou(null,i,c,!0,n,a);case 19:return nm(n,i,a);case 22:return qp(n,i,a)}throw Error(t(156,i.tag))};function Tm(n,i){return ne(n,i)}function kv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new kv(n,i,a,c)}function nd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Fv(n){if(typeof n=="function")return nd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===J)return 11;if(n===ae)return 14}return 2}function br(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function El(n,i,a,c,f,_){var A=2;if(c=n,typeof n=="function")nd(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case D:return es(a.children,f,_,i);case F:A=8,f|=8;break;case R:return n=si(12,a,i,f|2),n.elementType=R,n.lanes=_,n;case $:return n=si(13,a,i,f),n.elementType=$,n.lanes=_,n;case oe:return n=si(19,a,i,f),n.elementType=oe,n.lanes=_,n;case de:return wl(a,f,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:A=10;break e;case k:A=9;break e;case J:A=11;break e;case ae:A=14;break e;case ie:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(A,a,i,f),i.elementType=n,i.type=c,i.lanes=_,i}function es(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function wl(n,i,a,c){return n=si(22,n,c,i),n.elementType=de,n.lanes=a,n.stateNode={isHidden:!1},n}function id(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function rd(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function zv(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Qn(0),this.expirationTimes=Qn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qn(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function sd(n,i,a,c,f,_,A,O,H){return n=new zv(n,i,a,O,H),i===1?(i=1,_===!0&&(i|=8)):i=0,_=si(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},vu(_),n}function Bv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Am(n){if(!n)return gr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return tp(n,a,i)}return i}function Cm(n,i,a,c,f,_,A,O,H){return n=sd(a,c,!0,n,f,_,A,O,H),n.context=Am(null),a=n.current,c=Pn(),f=Er(a),_=Gi(c,f),_.callback=i??null,_r(a,_,f),n.current.lanes=f,On(n,f,c),Hn(n,c),n}function bl(n,i,a,c){var f=i.current,_=Pn(),A=Er(f);return a=Am(a),i.context===null?i.context=a:i.pendingContext=a,i=Gi(_,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(f,i,A),n!==null&&(vi(n,f,A,_),nl(n,f,A)),A}function Tl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Rm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function od(n,i){Rm(n,i),(n=n.alternate)&&Rm(n,i)}function Hv(){return null}var Nm=typeof reportError=="function"?reportError:function(n){console.error(n)};function ad(n){this._internalRoot=n}Al.prototype.render=ad.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));bl(n,i,null,null)},Al.prototype.unmount=ad.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Zr(function(){bl(null,n,null,null)}),i[zi]=null}};function Al(n){this._internalRoot=n}Al.prototype.unstable_scheduleHydration=function(n){if(n){var i=ff();n={blockedOn:null,target:n,priority:i};for(var a=0;a<dr.length&&i!==0&&i<dr[a].priority;a++);dr.splice(a,0,n),a===0&&gf(n)}};function ld(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Cl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Pm(){}function jv(n,i,a,c,f){if(f){if(typeof c=="function"){var _=c;c=function(){var te=Tl(A);_.call(te)}}var A=Cm(i,c,n,0,null,!1,!1,"",Pm);return n._reactRootContainer=A,n[zi]=A.current,Oo(n.nodeType===8?n.parentNode:n),Zr(),A}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var O=c;c=function(){var te=Tl(H);O.call(te)}}var H=sd(n,0,!1,null,null,!1,!1,"",Pm);return n._reactRootContainer=H,n[zi]=H.current,Oo(n.nodeType===8?n.parentNode:n),Zr(function(){bl(i,H,a,c)}),H}function Rl(n,i,a,c,f){var _=a._reactRootContainer;if(_){var A=_;if(typeof f=="function"){var O=f;f=function(){var H=Tl(A);O.call(H)}}bl(i,A,n,f)}else A=jv(a,i,n,f,c);return Tl(A)}df=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=sn(i.pendingLanes);a!==0&&(Lc(i,a|1),Hn(i,Ee()),(Tt&6)===0&&(Bs=Ee()+500,xr()))}break;case 13:Zr(function(){var c=Vi(n,1);if(c!==null){var f=Pn();vi(c,n,1,f)}}),od(n,1)}},Dc=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=Pn();vi(i,n,134217728,a)}od(n,134217728)}},hf=function(n){if(n.tag===13){var i=Er(n),a=Vi(n,i);if(a!==null){var c=Pn();vi(a,n,i,c)}od(n,i)}},ff=function(){return It},pf=function(n,i){var a=It;try{return It=n,i()}finally{It=a}},Le=function(n,i,a){switch(i){case"input":if(ht(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Xa(c);if(!f)throw Error(t(90));xt(c),ht(c,f)}}}break;case"textarea":xe(n,a);break;case"select":i=a.value,i!=null&&U(n,!!a.multiple,i,!1)}},Ht=Qu,rn=Zr;var Vv={usingClientEntryPoint:!1,Events:[zo,As,Xa,Ie,ut,Qu]},Qo={findFiberByHostInstance:Vr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gv={bundleType:Qo.bundleType,version:Qo.version,rendererPackageName:Qo.rendererPackageName,rendererConfig:Qo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:w.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Qo.findFiberByHostInstance||Hv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nl.isDisabled&&Nl.supportsFiber)try{Nt=Nl.inject(Gv),Mt=Nl}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vv,jn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ld(i))throw Error(t(200));return Bv(n,i,null,a)},jn.createRoot=function(n,i){if(!ld(n))throw Error(t(299));var a=!1,c="",f=Nm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=sd(n,1,!1,null,null,a,!1,c,f),n[zi]=i.current,Oo(n.nodeType===8?n.parentNode:n),new ad(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return Zr(n)},jn.hydrate=function(n,i,a){if(!Cl(i))throw Error(t(200));return Rl(null,n,i,!0,a)},jn.hydrateRoot=function(n,i,a){if(!ld(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,_="",A=Nm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Cm(i,null,n,1,a??null,f,!1,_,A),n[zi]=i.current,Oo(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Al(i)},jn.render=function(n,i,a){if(!Cl(i))throw Error(t(200));return Rl(null,n,i,!1,a)},jn.unmountComponentAtNode=function(n){if(!Cl(n))throw Error(t(40));return n._reactRootContainer?(Zr(function(){Rl(null,null,n,!1,function(){n._reactRootContainer=null,n[zi]=null})}),!0):!1},jn.unstable_batchedUpdates=Qu,jn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Cl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Rl(n,i,a,!1,c)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var Bm;function e_(){if(Bm)return dd.exports;Bm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),dd.exports=Qv(),dd.exports}var Hm;function t_(){if(Hm)return Pl;Hm=1;var s=e_();return Pl.createRoot=s.createRoot,Pl.hydrateRoot=s.hydrateRoot,Pl}var n_=t_();const i_=ug(n_);/**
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
 */const o_=Ue.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...d},h)=>Ue.createElement("svg",{ref:h,...s_,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:dg("lucide",o),...d},[...u.map(([g,x])=>Ue.createElement(g,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ot=(s,e)=>{const t=Ue.forwardRef(({className:r,...o},l)=>Ue.createElement(o_,{ref:l,iconNode:e,className:dg(`lucide-${r_(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a_=ot("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l_=ot("BatteryCharging",[["path",{d:"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2",key:"1sdynx"}],["path",{d:"M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1",key:"1gkd3k"}],["path",{d:"m11 7-3 5h4l-3 5",key:"b4a64w"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c_=ot("Battery",[["rect",{width:"16",height:"10",x:"2",y:"7",rx:"2",ry:"2",key:"1w10f2"}],["line",{x1:"22",x2:"22",y1:"11",y2:"13",key:"4dh1rd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=ot("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=ot("Camera",[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u_=ot("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d_=ot("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h_=ot("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=ot("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f_=ot("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p_=ot("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=ot("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=ot("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=ot("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=ot("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=ot("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=ot("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=ot("FlaskConical",[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=ot("GitCompare",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pg=ot("GitMerge",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M6 21V9a9 9 0 0 0 9 9",key:"7kw0sc"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=ot("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S_=ot("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=ot("MessageSquareCode",[["path",{d:"M10 7.5 8 10l2 2.5",key:"xb17xw"}],["path",{d:"m14 7.5 2 2.5-2 2.5",key:"5rap1v"}],["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=ot("OctagonAlert",[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z",key:"1fd625"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=ot("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E_=ot("PackagePlus",[["path",{d:"M16 16h6",key:"100bgy"}],["path",{d:"M19 13v6",key:"85cyf1"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w_=ot("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=ot("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ec=ot("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wc=ot("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b_=ot("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=ot("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=ot("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=ot("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T_=ot("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A_=ot("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C_=ot("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=ot("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R_=ot("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N_=ot("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=ot("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P_=ot("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=ot("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=ot("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=ot("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=ot("Wrench",[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=ot("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Mg="/api/v1";async function lt(s,e){var r;const t=await fetch(`${Mg}${s}`,{headers:{"Content-Type":"application/json",...(e==null?void 0:e.headers)??{}},...e});if(!t.ok){let o=`HTTP ${t.status}`;try{const l=await t.json();o=((r=l==null?void 0:l.error)==null?void 0:r.detail)??o}catch{}throw new Error(o)}return t.json()}const nt={getState:()=>lt("/v2/state"),simControl:s=>lt("/sim/control",{method:"POST",body:JSON.stringify(s)}),resetSim:s=>lt("/v2/sim/reset",{method:"POST",body:JSON.stringify({robot_count:s})}),setAutoAssign:s=>lt("/v2/auto-assign",{method:"POST",body:JSON.stringify({enabled:s})}),addRobot:s=>lt("/v2/robots/add",{method:"POST",body:JSON.stringify(s??{})}),removeRobot:s=>lt("/v2/robots/remove",{method:"POST",body:JSON.stringify({robot_id:s})}),setRobotEstop:(s,e)=>lt(`/v2/robots/${encodeURIComponent(s)}/estop`,{method:"POST",body:JSON.stringify({active:e})}),triggerEstop:s=>lt("/v2/estop",{method:"POST",body:JSON.stringify({reason:s})}),releaseEstop:()=>lt("/v2/estop/release",{method:"POST",body:JSON.stringify({})}),createTask:s=>lt("/v2/tasks",{method:"POST",body:JSON.stringify(s)}),generateTasks:(s=6)=>lt("/v2/tasks/generate",{method:"POST",body:JSON.stringify({count:s})}),clearTasks:()=>lt("/v2/tasks/clear",{method:"POST",body:JSON.stringify({})}),setAlgorithm:s=>lt("/v2/routing/algorithm",{method:"POST",body:JSON.stringify({algorithm:s})}),compareRoutes:(s,e)=>lt("/v2/routing/compare",{method:"POST",body:JSON.stringify({start:s,goal:e})}),addObstacle:s=>lt("/v2/obstacles",{method:"POST",body:JSON.stringify(s)}),deleteObstacle:s=>lt(`/v2/obstacles/${encodeURIComponent(s)}`,{method:"DELETE"}),getInventory:s=>{const e=new URLSearchParams;s!=null&&s.search&&e.set("search",s.search),s!=null&&s.low_stock&&e.set("low_stock","true");const t=e.toString();return lt(`/v2/inventory${t?`?${t}`:""}`)},addInventoryItem:s=>lt("/v2/inventory/items",{method:"POST",body:JSON.stringify(s)}),replenishItem:(s,e=20)=>lt("/v2/inventory/replenish",{method:"POST",body:JSON.stringify({sku:s,quantity:e})}),sendAssistant:s=>lt("/v2/assistant",{method:"POST",body:JSON.stringify({prompt:s})}),runScenario:s=>lt("/v2/scenarios/run",{method:"POST",body:JSON.stringify({scenario_id:s})}),getReplayFrames:(s=180)=>lt(`/v2/replay/frames?limit=${s}`),getSnapshots:()=>lt("/v2/snapshots"),saveSnapshot:s=>lt("/v2/snapshots",{method:"POST",body:JSON.stringify({name:s})}),restoreSnapshot:s=>lt(`/v2/snapshots/${encodeURIComponent(s)}/restore`,{method:"POST",body:JSON.stringify({})}),deleteSnapshot:s=>lt(`/v2/snapshots/${encodeURIComponent(s)}`,{method:"DELETE"}),getCoordination:()=>lt("/v2/coordination"),reassignStalled:()=>lt("/v2/coordination/reassign",{method:"POST",body:JSON.stringify({})}),getMaintenance:()=>lt("/v2/maintenance"),simulateFault:(s,e)=>lt("/v2/maintenance/fault",{method:"POST",body:JSON.stringify({robot_id:s,fault_kind:e})}),scheduleMaintenance:(s,e,t)=>lt("/v2/maintenance/schedule",{method:"POST",body:JSON.stringify({robot_id:s,task_type:e,note:t})}),startMaintenance:s=>lt(`/v2/maintenance/${encodeURIComponent(s)}/start`,{method:"POST",body:JSON.stringify({})}),completeMaintenance:s=>lt(`/v2/maintenance/${encodeURIComponent(s)}/complete`,{method:"POST",body:JSON.stringify({})}),getOptimization:()=>lt("/v2/optimization"),applyPriorityOpt:()=>lt("/v2/optimization/apply-priority",{method:"POST",body:JSON.stringify({})}),getOmsOrders:()=>lt("/v2/oms/orders"),createOmsOrder:s=>lt("/v2/oms/orders",{method:"POST",body:JSON.stringify(s)}),cancelOmsOrder:s=>lt(`/v2/oms/orders/${encodeURIComponent(s)}/cancel`,{method:"POST",body:JSON.stringify({})}),retryOmsOrder:s=>lt(`/v2/oms/orders/${encodeURIComponent(s)}/retry`,{method:"POST",body:JSON.stringify({})}),getCustomScenarios:()=>lt("/v2/builder/scenarios"),saveCustomScenario:s=>lt("/v2/builder/scenarios",{method:"POST",body:JSON.stringify(s)}),runCustomScenario:s=>lt("/v2/builder/run",{method:"POST",body:JSON.stringify(s)}),deleteCustomScenario:s=>lt(`/v2/builder/scenarios/${encodeURIComponent(s)}`,{method:"DELETE"}),analyticsCsvUrl:`${Mg}/v2/analytics/export`,getIntelligenceState:s=>{const e=new URLSearchParams;s!=null&&s.zone&&e.set("zone",s.zone),s!=null&&s.robot&&e.set("robot",s.robot);const t=e.toString();return lt(`/v2/intelligence/state${t?`?${t}`:""}`)},sendIntelligenceAssistant:s=>lt("/v2/intelligence/assistant",{method:"POST",body:JSON.stringify({prompt:s})}),setAllocatorStrategy:s=>lt("/v2/intelligence/strategy",{method:"POST",body:JSON.stringify({strategy:s})})},Vm=s=>{let e;const t=new Set,r=(g,x)=>{const v=typeof g=="function"?g(e):g;if(!Object.is(v,e)){const S=e;e=x??(typeof v!="object"||v===null)?v:Object.assign({},e,v),t.forEach(E=>E(e,S))}},o=()=>e,d={setState:r,getState:o,getInitialState:()=>h,subscribe:g=>(t.add(g),()=>t.delete(g))},h=e=s(r,o,d);return d},D_=(s=>s?Vm(s):Vm),I_=s=>s;function U_(s,e=I_){const t=fa.useSyncExternalStore(s.subscribe,fa.useCallback(()=>e(s.getState()),[s,e]),()=>e(s.getInitialState()));return fa.useDebugValue(t),t}const Gm=s=>{const e=D_(s),t=r=>U_(e,r);return Object.assign(t,e),t},O_=(s=>s?Gm(s):Gm),Ce=O_(s=>({state:null,connected:!1,error:null,activeTab:"overview",drawerOpen:!0,selectedRobotId:null,cameraMode:"perspective",showRoutes:!0,showLabels:!0,showCollisions:!0,showHeatmap:!0,resetCameraSignal:0,compareResult:null,inventoryItems:[],inventoryAlerts:[],inventoryMovements:[],replayMode:!1,replayFrame:null,assistantMessages:[{id:"welcome",role:"assistant",mode:"local_rule_parser",intent:"ready",text:"Warehouse assistant ready (local rule-based command parser; no language model). Try asking: 'Which robot is currently idle?', 'Show all robots with low battery', 'Create a delivery task for Package 102', or 'Optimize the warehouse routes'.",ts:Date.now()}],toast:null,setState:e=>s({state:e,connected:!0,error:null}),setConnected:(e,t=null)=>s({connected:e,error:t}),setActiveTab:e=>s({activeTab:e,drawerOpen:!0}),setDrawerOpen:e=>s({drawerOpen:e}),selectRobot:(e,t=!1)=>s(r=>({selectedRobotId:e,cameraMode:t&&e?"follow":r.cameraMode})),setCameraMode:e=>s({cameraMode:e}),toggleRoutes:()=>s(e=>({showRoutes:!e.showRoutes})),toggleLabels:()=>s(e=>({showLabels:!e.showLabels})),toggleCollisions:()=>s(e=>({showCollisions:!e.showCollisions})),toggleHeatmap:()=>s(e=>({showHeatmap:!e.showHeatmap})),triggerResetCamera:()=>s(e=>({resetCameraSignal:e.resetCameraSignal+1,cameraMode:"perspective"})),setCompareResult:e=>s({compareResult:e}),setInventory:(e,t,r)=>s({inventoryItems:e,inventoryAlerts:t,inventoryMovements:r}),pushAssistantMessage:e=>s(t=>({assistantMessages:[...t.assistantMessages.slice(-40),e]})),setReplay:(e,t)=>s({replayMode:e,replayFrame:t}),showToast:e=>{s({toast:e}),window.setTimeout(()=>{s(t=>t.toast===e?{toast:null}:t)},3200)}})),Ur=s=>s==null?"—":`${s}%`,Wm=s=>s?"SIMULATION":"LIVE";function k_(){const s=Ce(y=>y.state),[e,t]=Ue.useState("all"),[r,o]=Ue.useState(""),[l,u]=Ue.useState("");if(!s)return p.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading analytics…"});const d=s.analytics,h=s.intelligence,g=Math.max(10,...d.congestion_by_aisle.map(y=>y.score)),x=Math.max(1,...d.throughput_timeline.map(y=>y.completed)),v=(d.historical_trends??[]).filter(y=>e==="60s"?y.sim_time>=d.sim_time-60:e==="300s"?y.sim_time>=d.sim_time-300:!0),S=((h==null?void 0:h.congestion.zones)??[]).filter(y=>!r||y.zone===r),E=(d.robot_comparison??[]).filter(y=>!l||y.robot_id===l);return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"flex items-center justify-between gap-2",children:[p.jsx("div",{className:"flex gap-1",children:["all","60s","300s"].map(y=>p.jsx("button",{type:"button",onClick:()=>t(y),className:`rounded px-2 py-0.5 font-mono text-[10px] ${e===y?"bg-cyan-500/25 text-cyan-200":"bg-slate-900 text-slate-400 hover:text-slate-200"}`,children:y==="all"?"All":y},y))}),p.jsxs("a",{href:nt.analyticsCsvUrl,download:"warehouse_analytics.csv",className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold text-emerald-300 hover:bg-emerald-500/25",children:[p.jsx(fg,{className:"h-3 w-3"})," Export CSV"]})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[p.jsxs("select",{value:l,onChange:y=>u(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[p.jsx("option",{value:"",children:"All Robots"}),(d.robot_comparison??[]).map(y=>p.jsx("option",{value:y.robot_id,children:y.robot_id},y.robot_id))]}),p.jsxs("select",{value:r,onChange:y=>o(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[p.jsx("option",{value:"",children:"All Zones"}),((h==null?void 0:h.zone_labels)??[]).map(y=>p.jsx("option",{value:y,children:y},y))]})]}),p.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{k:"Throughput / hr",v:`${d.throughput_per_hour}`,c:"text-cyan-300"},{k:"Avg Delivery",v:`${d.avg_delivery_time_s}s`,c:"text-emerald-300"},{k:"Utilization",v:`${d.fleet_utilization_pct}%`,c:"text-blue-300"},{k:"Robot Uptime",v:Ur(d.avg_uptime_pct),c:"text-emerald-300"},{k:"Active / Idle / Off",v:`${s.overview.active_robots}/${s.overview.idle_robots}/${(h==null?void 0:h.offline_robots)??0}`,c:"text-cyan-200"},{k:"Done / Active / Fail",v:`${d.tasks_completed}/${d.tasks_active}/${(h==null?void 0:h.failed_tasks)??0}`,c:"text-purple-300"},{k:"Total Distance",v:`${d.total_distance_m}m`,c:"text-sky-300"},{k:"Battery Avg / Min",v:h?`${h.battery.avg_pct}% / ${h.battery.min_pct}%`:"n/a",c:"text-amber-300"},{k:"Route Efficiency",v:Ur(d.route_efficiency_pct),c:"text-emerald-300"}].map(y=>p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2",children:[p.jsx("div",{className:"text-[9px] uppercase tracking-wider text-slate-400",children:y.k}),p.jsx("div",{className:`mt-0.5 font-mono text-sm font-bold ${y.c}`,children:y.v})]},y.k))}),h&&p.jsxs("div",{className:"rounded-lg border border-cyan-500/25 bg-[#080d16] p-2.5",children:[p.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-cyan-300",children:[p.jsxs("span",{children:["Predicted Congestion (",h.congestion.lookahead_seconds,"s)"]}),p.jsxs("span",{className:"font-mono text-[9px] text-slate-400",children:["reroutes:",h.routing.reroute_count," · conflicts:",h.routing.active_conflicts]})]}),p.jsxs("div",{className:"mb-1.5 flex gap-1 font-mono text-[9px]",children:[p.jsxs("span",{className:"rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300",children:["LOW:",h.congestion.severity_counts.LOW]}),p.jsxs("span",{className:"rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300",children:["MED:",h.congestion.severity_counts.MEDIUM]}),p.jsxs("span",{className:"rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-300",children:["HIGH:",h.congestion.severity_counts.HIGH]}),p.jsxs("span",{className:"rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300",children:["CRIT:",h.congestion.severity_counts.CRITICAL]})]}),p.jsx("div",{className:"space-y-1",children:S.slice(0,5).map(y=>p.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px]",children:[p.jsx("span",{className:"text-slate-300",children:y.zone}),p.jsxs("span",{className:y.severity==="CRITICAL"?"text-rose-400":y.severity==="HIGH"?"text-amber-300":y.severity==="MEDIUM"?"text-sky-300":"text-emerald-300",children:[y.severity," (",y.current_score,"→",y.predicted_score,") · ",y.robots_present,"r/+ ",y.incoming_robots]})]},y.zone))})]}),v.length>=2&&p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsxs("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:["Historical Efficiency Trend (",v.length," samples)"]}),p.jsx("div",{className:"flex h-16 items-end gap-0.5",children:v.map((y,T)=>p.jsx("div",{className:"flex-1 rounded-t bg-cyan-400/70",style:{height:`${y.efficiency_pct==null?4:Math.max(4,y.efficiency_pct/100*56)}px`},title:`t=${y.sim_time}s · eff=${Ur(y.efficiency_pct)} · util=${y.utilization_pct}%`},T))})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Completions per Sim Minute"}),p.jsx("div",{className:"flex h-20 items-end gap-1",children:d.throughput_timeline.map(y=>p.jsxs("div",{className:"flex flex-1 flex-col items-center gap-0.5",children:[p.jsx("div",{className:"w-full rounded-t bg-gradient-to-t from-blue-600 to-cyan-400",style:{height:`${Math.max(3,y.completed/x*60)}px`}}),p.jsx("span",{className:"font-mono text-[8px] text-slate-500",children:y.label})]},y.label))})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Aisle Congestion Analysis"}),p.jsx("div",{className:"space-y-1",children:d.congestion_by_aisle.slice(0,5).map(y=>p.jsxs("div",{children:[p.jsxs("div",{className:"flex justify-between text-[10px]",children:[p.jsx("span",{className:"text-slate-300",children:y.aisle}),p.jsx("span",{className:"font-mono text-slate-400",children:y.score.toFixed(1)})]}),p.jsx("div",{className:"mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:p.jsx("div",{className:y.score>65?"h-full bg-rose-500":y.score>35?"h-full bg-amber-400":"h-full bg-cyan-400",style:{width:`${y.score/g*100}%`}})})]},y.aisle))})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300",children:"Robot Performance Comparison"}),p.jsx("div",{className:"scrollbar-thin max-h-44 overflow-auto",children:p.jsxs("table",{className:"w-full text-left font-mono text-[9px]",children:[p.jsx("thead",{className:"text-slate-500",children:p.jsxs("tr",{children:[p.jsx("th",{className:"py-1",children:"AMR"}),p.jsx("th",{children:"Done"}),p.jsx("th",{children:"Dist"}),p.jsx("th",{children:"Wh"}),p.jsx("th",{children:"Hlth"}),p.jsx("th",{children:"Up%"})]})}),p.jsx("tbody",{className:"divide-y divide-slate-800/60 text-slate-300",children:E.map(y=>p.jsxs("tr",{children:[p.jsx("td",{className:"py-1 font-semibold text-cyan-300",children:y.robot_id}),p.jsx("td",{children:y.completed_tasks}),p.jsxs("td",{children:[y.distance_m,"m"]}),p.jsx("td",{children:y.energy_wh}),p.jsx("td",{children:y.health_score}),p.jsxs("td",{className:"text-emerald-300",children:[y.uptime_pct,"%"]})]},y.robot_id))})]})})]})]})}const F_=["Which robot is currently idle?","Show all robots with low battery","Assign the nearest robot to Shelf A","Create a delivery task for Package 102","Optimize the warehouse routes","Which aisle has the highest congestion?","Show completed tasks","Show low stock alerts"],z_=["What tasks are currently delayed?","Why was the latest task assigned?","Which route is optimal for the next task?","How can warehouse throughput be improved?"];function B_(){const s=Ce(d=>d.assistantMessages),e=Ce(d=>d.pushAssistantMessage),[t,r]=Ue.useState(""),[o,l]=Ue.useState(!1),u=async(d,h=!1)=>{const g=d.trim();if(!(!g||o)){e({id:`u-${Date.now()}`,role:"user",text:g,ts:Date.now()}),r(""),l(!0);try{if(h){const x=await nt.sendIntelligenceAssistant(g);e({id:`a-${Date.now()}`,role:"assistant",text:x.message,intent:x.intent,mode:x.mode,actions:["read_only_query"],ts:Date.now()})}else{const x=await nt.sendAssistant(g);e({id:`a-${Date.now()}`,role:"assistant",text:x.message,intent:x.intent,mode:x.mode,actions:x.actions,ts:Date.now()})}}catch(x){e({id:`e-${Date.now()}`,role:"assistant",text:`Command error: ${x instanceof Error?x.message:String(x)}`,intent:"error",ts:Date.now()})}finally{l(!1)}}};return p.jsxs("div",{className:"flex h-[540px] flex-col gap-2 text-xs",children:[p.jsxs("div",{className:"flex items-center justify-between rounded border border-cyan-500/25 bg-cyan-950/20 px-2.5 py-1.5 text-[10px]",children:[p.jsxs("span",{className:"flex items-center gap-1.5 font-semibold text-cyan-300",children:[p.jsx(Yh,{className:"h-3 w-3"})," Local Rule-Based Command Parser"]}),p.jsx("span",{className:"font-mono text-slate-400",children:"real actions"})]}),p.jsxs("div",{className:"flex flex-wrap gap-1",children:[F_.map(d=>p.jsx("button",{type:"button",onClick:()=>u(d),className:"rounded border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200",children:d},d)),z_.map(d=>p.jsx("button",{type:"button",onClick:()=>u(d,!0),className:"rounded border border-emerald-500/40 bg-emerald-950/30 px-2 py-0.5 text-[10px] text-emerald-200 hover:border-emerald-400",children:d},d))]}),p.jsx("div",{className:"scrollbar-thin flex-1 space-y-2 overflow-y-auto rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:s.map(d=>{var h;return p.jsxs("div",{className:`rounded-lg p-2 text-[11px] leading-relaxed ${d.role==="user"?"ml-6 border border-blue-500/35 bg-blue-500/15 text-blue-100":"mr-4 border border-slate-700/80 bg-slate-900/80 text-slate-200"}`,children:[p.jsx("div",{children:d.text}),d.role==="assistant"&&d.intent&&p.jsxs("div",{className:"mt-1 flex flex-wrap gap-1 font-mono text-[9px] text-slate-500",children:[p.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 text-cyan-400",children:["intent:",d.intent]}),(h=d.actions)==null?void 0:h.map(g=>p.jsx("span",{className:"rounded bg-emerald-500/15 px-1 py-0.5 text-emerald-300",children:g},g))]})]},d.id)})}),p.jsxs("form",{onSubmit:d=>{d.preventDefault(),u(t)},className:"flex gap-1.5",children:[p.jsx("input",{value:t,onChange:d=>r(d.target.value),placeholder:"Ask or command the warehouse…",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"}),p.jsx("button",{type:"submit",disabled:o,className:"flex items-center gap-1 rounded bg-cyan-500/25 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35 disabled:opacity-50",children:p.jsx(C_,{className:"h-3.5 w-3.5"})})]})]})}function H_(){const s=Ce(R=>R.showToast),e=Ce(R=>{var b;return(b=R.state)==null?void 0:b.facility}),[t,r]=Ue.useState([]),[o,l]=Ue.useState("Custom Peak Ops"),[u,d]=Ue.useState(8),[h,g]=Ue.useState(85),[x,v]=Ue.useState("congestion_astar"),[S,E]=Ue.useState(32),[y,T]=Ue.useState(22),[M,m]=Ue.useState(!0),[C,L]=Ue.useState(!1),[w,B]=Ue.useState(6),I=Ue.useCallback(async()=>{try{const R=await nt.getCustomScenarios();r(R.scenarios)}catch{}},[]);Ue.useEffect(()=>{I()},[I]);const D=()=>{const R=(e==null?void 0:e.nodes.map(ae=>ae.id))??[],b=(e==null?void 0:e.edges.map(ae=>ae.id))??[],k=R.filter(ae=>ae.startsWith("pick_")),J=R.filter(ae=>ae.startsWith("drop_")),$=k.length>0?k:R,oe=b.includes("e_bmid_bme")?"e_bmid_bme":b[0];return{name:o.trim()||"Custom Scenario",width_m:S,depth_m:y,algorithm:x,sim_speed:2,robots:Array.from({length:u},(ae,ie)=>({robot_id:`amr_${String(ie+1).padStart(2,"0")}`,at_node:"",battery:Math.max(.1,Math.min(1,h/100))})),shelves:M?[{label:"Custom Rack X",x:-10.5,y:0}]:[],obstacles:C&&(oe||!e)?[{label:"Builder Hazard",edge_ids:[oe??"e_bmid_bme"],node_ids:[]}]:[],tasks:Array.from({length:w},(ae,ie)=>{const de=$.length>0?$[ie%$.length]:`pick_${ie%4+1}`,j=J.length>0?J[(ie+1)%J.length]:$.length>0?$[(ie+1)%$.length]:`drop_${(ie+1)%4+1}`;return{pickup_node:de,dropoff_node:j,priority:ie%3,sku:`SKU-10${ie%8+1}`}})}},F=R=>{const b=new Blob([JSON.stringify(R,null,2)],{type:"application/json"}),k=URL.createObjectURL(b),J=document.createElement("a");J.href=k,J.download=`${R.name.toLowerCase().replace(/\s+/g,"_")}.json`,J.click(),URL.revokeObjectURL(k)};return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Custom Scenario Builder"}),p.jsx("input",{value:o,onChange:R=>l(R.target.value),placeholder:"Scenario name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),p.jsxs("div",{className:"grid grid-cols-2 gap-2 text-[10px]",children:[p.jsxs("label",{children:[p.jsxs("span",{className:"text-slate-400",children:["Robots (",u,")"]}),p.jsx("input",{type:"range",min:1,max:24,value:u,onChange:R=>d(Number(R.target.value)),className:"w-full accent-cyan-400"})]}),p.jsxs("label",{children:[p.jsxs("span",{className:"text-slate-400",children:["Battery (",h,"%)"]}),p.jsx("input",{type:"range",min:15,max:100,value:h,onChange:R=>g(Number(R.target.value)),className:"w-full accent-emerald-400"})]}),p.jsxs("label",{children:[p.jsx("span",{className:"text-slate-400",children:"Width (m)"}),p.jsx("input",{type:"number",min:16,max:80,value:S,onChange:R=>E(Number(R.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]}),p.jsxs("label",{children:[p.jsx("span",{className:"text-slate-400",children:"Depth (m)"}),p.jsx("input",{type:"number",min:12,max:60,value:y,onChange:R=>T(Number(R.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono"})]})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsxs("select",{value:x,onChange:R=>v(R.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[p.jsx("option",{value:"astar",children:"astar"}),p.jsx("option",{value:"dijkstra",children:"dijkstra"}),p.jsx("option",{value:"congestion_astar",children:"congestion_astar"})]}),p.jsx("input",{type:"number",min:0,max:25,value:w,onChange:R=>B(Number(R.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",placeholder:"Tasks"})]}),p.jsxs("div",{className:"flex gap-3 text-[10px] text-slate-300",children:[p.jsxs("label",{className:"flex items-center gap-1",children:[p.jsx("input",{type:"checkbox",checked:M,onChange:R=>m(R.target.checked),className:"accent-cyan-400"})," Custom Shelf"]}),p.jsxs("label",{className:"flex items-center gap-1",children:[p.jsx("input",{type:"checkbox",checked:C,onChange:R=>L(R.target.checked),className:"accent-orange-400"})," Dynamic Obstacle"]})]}),p.jsxs("div",{className:"flex gap-1.5 pt-1",children:[p.jsxs("button",{type:"button",onClick:()=>nt.runCustomScenario(D()).then(()=>s(`Running '${o}'`)),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100",children:[p.jsx(Ec,{className:"h-3.5 w-3.5"})," Run"]}),p.jsxs("button",{type:"button",onClick:()=>nt.saveCustomScenario(D()).then(()=>{s("Scenario saved"),I()}),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1.5 text-emerald-200",children:[p.jsx(T_,{className:"h-3.5 w-3.5"})," Save"]}),p.jsx("button",{type:"button",onClick:()=>F(D()),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-300 hover:border-cyan-400",title:"Export JSON",children:p.jsx(fg,{className:"h-3.5 w-3.5"})})]})]}),p.jsx("div",{className:"space-y-1.5",children:t.map(R=>p.jsxs("div",{className:"flex items-center justify-between rounded-lg border border-slate-800 bg-[#080d16] p-2",children:[p.jsxs("div",{children:[p.jsx("div",{className:"font-semibold text-slate-100",children:R.name}),p.jsxs("div",{className:"font-mono text-[9px] text-slate-400",children:[R.robots.length," AMRs · ",R.tasks.length," tasks · ",R.width_m,"×",R.depth_m,"m"]})]}),p.jsxs("div",{className:"flex gap-1",children:[p.jsx("button",{type:"button",onClick:()=>nt.runCustomScenario(R).then(()=>s(`Loaded '${R.name}'`)),className:"rounded bg-cyan-500/20 px-2 py-1 text-[10px] text-cyan-200",children:"Load"}),p.jsx("button",{type:"button",onClick:()=>R.id&&nt.deleteCustomScenario(R.id).then(I),className:"p-1 text-slate-500 hover:text-rose-400",children:p.jsx(yo,{className:"h-3.5 w-3.5"})})]})]},R.id))})]})}function j_(){const s=Ce(o=>o.state),e=Ce(o=>o.showToast),t=s==null?void 0:s.coordination;if(!t)return p.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading coordination telemetry…"});const r=async()=>{const o=await nt.reassignStalled();e(`Reassigned ${o.count} stalled task(s)`)};return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Shared Map"}),p.jsxs("div",{className:"mt-0.5 font-mono text-base font-bold text-cyan-300",children:["v",t.shared_map_version]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"text-[10px] uppercase text-slate-400",children:"Intersections"}),p.jsx("div",{className:"mt-0.5 font-mono text-base font-bold text-blue-300",children:t.intersection_count})]})]}),p.jsxs("button",{type:"button",onClick:r,className:"flex w-full items-center justify-center gap-1.5 rounded border border-cyan-500/40 bg-cyan-500/15 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/25",children:[p.jsx(Wh,{className:"h-3.5 w-3.5"})," Dynamic Task Reassignment"]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:[p.jsx(_g,{className:"h-3.5 w-3.5"})," Predicted Conflicts (3-Step Horizon)"]}),p.jsxs("div",{className:"space-y-1.5",children:[t.predicted_conflicts.slice(0,6).map(o=>p.jsxs("div",{className:"rounded border border-amber-500/30 bg-amber-950/15 px-2 py-1.5 font-mono text-[10px]",children:[p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"font-semibold text-amber-200",children:o.node_id}),p.jsx("span",{className:o.risk==="high"?"text-rose-400":"text-amber-300",children:o.risk.toUpperCase()})]}),p.jsxs("div",{className:"text-slate-400",children:["Winner: ",p.jsx("span",{className:"text-emerald-300",children:o.winner})," · ",o.contenders.map(l=>`${l.robot_id}(P${l.priority})`).join(", ")]})]},o.node_id)),t.predicted_conflicts.length===0&&p.jsx("div",{className:"text-[11px] text-emerald-400/80",children:"No near-horizon path conflicts predicted."})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[p.jsx(pg,{className:"h-3.5 w-3.5 text-cyan-400"})," Active Intersection Priority Tokens"]}),p.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[t.active_intersection_tokens.map(o=>p.jsxs("span",{className:"rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300",children:[o.node_id,": ",p.jsx("strong",{className:"text-cyan-300",children:o.holder})]},o.node_id)),t.active_intersection_tokens.length===0&&p.jsx("span",{className:"text-[11px] text-slate-500",children:"All intersections clear."})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[p.jsx(b_,{className:"h-3.5 w-3.5 text-emerald-400"})," Robot-to-robot message log (simulated)"]}),p.jsxs("div",{className:"scrollbar-thin max-h-48 space-y-1 overflow-y-auto pr-1 font-mono text-[10px]",children:[t.comms_log.map((o,l)=>p.jsxs("div",{className:"rounded border border-slate-800/80 bg-slate-900/50 px-2 py-1",children:[p.jsxs("div",{className:"flex justify-between text-[9px]",children:[p.jsx("span",{className:"text-cyan-400",children:o.type}),p.jsxs("span",{className:"text-slate-500",children:["t=",o.t,"s"]})]}),p.jsxs("div",{className:"text-slate-300",children:[o.from," → ",o.to,": ",o.summary]})]},l)),t.comms_log.length===0&&p.jsx("div",{className:"text-[11px] text-slate-500",children:"No coordination messages yet."})]})]})]})}const Qi={IDLE:"#64748b",ASSIGNED:"#38bdf8",NAVIGATING:"#00d8ff",PICKING:"#a855f7",TRANSPORTING:"#3b82f6",DELIVERING:"#10b981",COMPLETED:"#22c55e",CHARGING:"#f59e0b",WAITING:"#eab308",EMERGENCY_STOP:"#ef4444",OBSTACLE_AVOIDANCE:"#f97316",ERROR:"#dc2626"};function V_(){const s=Ce(l=>l.state),e=Ce(l=>l.selectedRobotId),t=Ce(l=>l.selectRobot),r=Ce(l=>l.showToast);if(!s)return null;const o=s.robots.find(l=>l.robot_id===e)??null;return p.jsxs("div",{className:"space-y-3",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsxs("span",{className:"text-xs text-slate-400",children:["Fleet Size: ",p.jsx("strong",{className:"font-mono text-cyan-300",children:s.robots.length})," / 30"]}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsxs("button",{type:"button",onClick:()=>nt.addRobot().then(l=>r(`Added ${l.robot_id}`)),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/25",children:[p.jsx(wc,{className:"h-3 w-3"})," Add AMR"]}),p.jsxs("button",{type:"button",onClick:()=>nt.removeRobot().then(()=>r("Removed AMR")).catch(l=>r(l.message)),className:"flex items-center gap-1 rounded border border-slate-700 bg-slate-800/60 px-2 py-1 text-[11px] text-slate-300 hover:border-rose-500/40 hover:text-rose-300",children:[p.jsx(yo,{className:"h-3 w-3"})," Remove"]})]})]}),o&&p.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3 text-xs",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsx("div",{className:"font-mono text-sm font-bold text-cyan-200",children:o.robot_id}),p.jsx("span",{className:"rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",style:{backgroundColor:`${Qi[o.status]}22`,color:Qi[o.status],border:`1px solid ${Qi[o.status]}66`},children:o.status})]}),p.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[11px]",children:[p.jsxs("span",{className:"text-slate-400",children:["Node: ",p.jsx("span",{className:"text-slate-100",children:o.at_node})]}),p.jsxs("span",{className:"text-slate-400",children:["Dest: ",p.jsx("span",{className:"text-slate-100",children:o.destination||"—"})]}),p.jsxs("span",{className:"text-slate-400",children:["Speed: ",p.jsxs("span",{className:"text-cyan-300",children:[o.speed_mps," m/s"]})]}),p.jsxs("span",{className:"text-slate-400",children:["Load: ",p.jsxs("span",{className:"text-slate-100",children:[o.load_kg,"/",o.load_capacity_kg," kg"]})]}),p.jsxs("span",{className:"text-slate-400",children:["Dist: ",p.jsxs("span",{className:"text-slate-100",children:[o.distance_traveled_m," m"]})]}),p.jsxs("span",{className:"text-slate-400",children:["Energy: ",p.jsxs("span",{className:"text-amber-300",children:[o.energy_consumed_wh," Wh"]})]}),p.jsxs("span",{className:"text-slate-400",children:["SKU: ",p.jsx("span",{className:"text-slate-100",children:o.carried_sku||"—"})]}),p.jsxs("span",{className:"text-slate-400",children:["ETA: ",p.jsx("span",{className:"text-emerald-300",children:o.eta_seconds!==null?`${o.eta_seconds}s`:"—"})]})]}),p.jsxs("div",{className:"mt-2.5 flex gap-1.5",children:[p.jsxs("button",{type:"button",onClick:()=>t(o.robot_id,!0),className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/20 py-1 text-[11px] text-cyan-200 hover:bg-cyan-500/30",children:[p.jsx(g_,{className:"h-3 w-3"})," Follow Cam"]}),p.jsxs("button",{type:"button",onClick:()=>nt.setRobotEstop(o.robot_id,!o.estop).then(()=>r(`${o.robot_id} ${o.estop?"resumed":"e-stopped"}`)),className:`flex flex-1 items-center justify-center gap-1 rounded py-1 text-[11px] ${o.estop?"bg-emerald-500/20 text-emerald-300":"bg-rose-500/20 text-rose-300"}`,children:[p.jsx(Gh,{className:"h-3 w-3"})," ",o.estop?"Clear E-Stop":"E-Stop"]})]}),o.task_history.length>0&&p.jsxs("div",{className:"mt-2.5 border-t border-slate-800 pt-2",children:[p.jsx("div",{className:"mb-1 text-[10px] uppercase tracking-wider text-slate-400",children:"Task History"}),p.jsx("div",{className:"space-y-1",children:o.task_history.slice(0,4).map(l=>p.jsxs("div",{className:"flex justify-between font-mono text-[10px] text-slate-300",children:[p.jsxs("span",{children:[l.order_id," (",l.pickup_node,"→",l.dropoff_node,")"]}),p.jsxs("span",{className:"text-emerald-400",children:[l.duration_s,"s"]})]},l.order_id))})]})]}),p.jsx("div",{className:"scrollbar-thin max-h-[420px] space-y-1.5 overflow-y-auto pr-1",children:s.robots.map(l=>{const u=e===l.robot_id,d=Qi[l.status]??"#64748b",h=l.battery_pct<25?"bg-rose-500":l.battery_pct<45?"bg-amber-400":"bg-emerald-400";return p.jsxs("div",{onClick:()=>t(l.robot_id),className:`cursor-pointer rounded-lg border p-2 transition ${u?"border-cyan-400/70 bg-cyan-500/10":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsxs("div",{className:"flex items-center gap-2",children:[p.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:d,boxShadow:`0 0 6px ${d}`}}),p.jsx("span",{className:"font-mono text-xs font-semibold text-slate-100",children:l.robot_id}),p.jsxs("span",{className:"font-mono text-[10px] text-slate-500",children:["@",l.at_node]})]}),p.jsx("span",{className:"font-mono text-[9px] uppercase tracking-wider",style:{color:d},children:l.status.replace("_"," ")})]}),p.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[p.jsx(c_,{className:"h-3 w-3 text-slate-500"}),p.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:p.jsx("div",{className:`h-full transition-all ${h}`,style:{width:`${l.battery_pct}%`}})}),p.jsxs("span",{className:"w-10 text-right font-mono text-[10px] text-slate-300",children:[l.battery_pct,"%"]})]}),l.current_order_id&&p.jsxs("div",{className:"mt-1 flex justify-between font-mono text-[10px] text-slate-400",children:[p.jsxs("span",{children:[l.current_order_id," ",l.carried_sku?`· ${l.carried_sku}`:""]}),p.jsxs("span",{className:"text-cyan-300",children:["→ ",l.destination]})]})]},l.robot_id)})})]})}function G_(){const s=Ce(b=>b.state),e=Ce(b=>b.inventoryItems),t=Ce(b=>b.inventoryAlerts),r=Ce(b=>b.inventoryMovements),o=Ce(b=>b.setInventory),l=Ce(b=>b.showToast),[u,d]=Ue.useState(""),[h,g]=Ue.useState(!1),[x,v]=Ue.useState("catalog"),[S,E]=Ue.useState(!1),[y,T]=Ue.useState(""),[M,m]=Ue.useState(""),[C,L]=Ue.useState("pick_1"),[w,B]=Ue.useState(25),I=Ue.useCallback(async()=>{try{const b=await nt.getInventory({search:u,low_stock:h});o(b.items,b.alerts,b.movements)}catch{}},[u,h,o]);Ue.useEffect(()=>{I();const b=window.setInterval(I,3e3);return()=>window.clearInterval(b)},[I]);const D=async b=>{await nt.replenishItem(b,20),l(`Replenished ${b} (+20 units)`),I()},F=async b=>{if(b.preventDefault(),!(!y.trim()||!M.trim()))try{await nt.addInventoryItem({sku:y.trim(),name:M.trim(),category:"General",location_node:C,shelf_code:`Rack ${C.toUpperCase()}`,quantity:w,min_threshold:8,max_capacity:100,unit_weight_kg:3}),l(`Registered ${y.trim().toUpperCase()}`),T(""),m(""),E(!1),I()}catch(k){l(`Error: ${k instanceof Error?k.message:String(k)}`)}},R=(s==null?void 0:s.facility.nodes.map(b=>b.id))??["pick_1"];return p.jsxs("div",{className:"space-y-3",children:[t.length>0&&p.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-2 text-[11px] text-rose-200",children:[p.jsx(yg,{className:"h-4 w-4 shrink-0 text-rose-400"}),p.jsxs("span",{children:[p.jsx("strong",{children:t.length})," low-stock alert(s): ",t.map(b=>b.sku).slice(0,4).join(", ")]})]}),p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsxs("div",{className:"relative flex-1",children:[p.jsx(A_,{className:"absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),p.jsx("input",{value:u,onChange:b=>d(b.target.value),placeholder:"Search SKU, name, barcode, shelf…",className:"w-full rounded border border-slate-700 bg-slate-900 py-1.5 pl-7 pr-2 text-xs text-slate-100 placeholder:text-slate-500"})]}),p.jsx("button",{type:"button",onClick:()=>E(b=>!b),className:"rounded border border-cyan-500/40 bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25",title:"Register new SKU",children:p.jsx(wc,{className:"h-3.5 w-3.5"})}),p.jsx("button",{type:"button",onClick:I,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-500/40",title:"Refresh inventory",children:p.jsx(Wh,{className:"h-3.5 w-3.5"})})]}),S&&p.jsxs("form",{onSubmit:F,className:"space-y-1.5 rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-2.5 text-[11px]",children:[p.jsx("div",{className:"font-semibold text-cyan-200",children:"Register New SKU"}),p.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[p.jsx("input",{value:y,onChange:b=>T(b.target.value),placeholder:"SKU-113",required:!0,className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"}),p.jsx("input",{value:w,type:"number",min:1,max:100,onChange:b=>B(Number(b.target.value)),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]"})]}),p.jsx("input",{value:M,onChange:b=>m(b.target.value),placeholder:"Item description",required:!0,className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-[11px]"}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsx("select",{value:C,onChange:b=>L(b.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:R.map(b=>p.jsx("option",{value:b,children:b},b))}),p.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Save"})]})]}),p.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[p.jsxs("div",{className:"flex gap-1",children:[p.jsxs("button",{type:"button",onClick:()=>v("catalog"),className:`rounded px-2 py-1 ${x==="catalog"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Catalog (",e.length,")"]}),p.jsxs("button",{type:"button",onClick:()=>v("ledger"),className:`rounded px-2 py-1 ${x==="ledger"?"bg-cyan-500/20 text-cyan-200":"text-slate-400 hover:bg-slate-800"}`,children:["Movements (",r.length,")"]})]}),x==="catalog"&&p.jsxs("label",{className:"flex cursor-pointer items-center gap-1.5 text-[10px] text-slate-400",children:[p.jsx("input",{type:"checkbox",checked:h,onChange:b=>g(b.target.checked),className:"accent-rose-500"}),"Low stock only"]})]}),x==="catalog"?p.jsx("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:e.map(b=>p.jsxs("div",{className:`rounded-lg border p-2 text-xs ${b.low_stock?"border-rose-500/45 bg-rose-950/15":"border-slate-800/90 bg-[#080d16]"}`,children:[p.jsxs("div",{className:"flex items-start justify-between gap-2",children:[p.jsxs("div",{children:[p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsx("span",{className:"font-mono font-semibold text-cyan-300",children:b.sku}),p.jsx("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-slate-400",children:b.shelf_code}),b.low_stock&&p.jsx("span",{className:"rounded bg-rose-500/25 px-1 py-0.5 text-[9px] font-semibold text-rose-300",children:"LOW"})]}),p.jsx("div",{className:"mt-0.5 text-[11px] text-slate-200",children:b.name}),p.jsxs("div",{className:"font-mono text-[9px] text-slate-500",children:[b.barcode," · ",b.location_node," · ",b.unit_weight_kg,"kg"]})]}),p.jsxs("button",{type:"button",onClick:()=>D(b.sku),className:"flex shrink-0 items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/15 px-1.5 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",title:"Replenish +20 units",children:[p.jsx(E_,{className:"h-3 w-3"})," +20"]})]}),p.jsxs("div",{className:"mt-1.5 flex items-center gap-2",children:[p.jsx("div",{className:"h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800",children:p.jsx("div",{className:`h-full ${b.low_stock?"bg-rose-500":"bg-cyan-400"}`,style:{width:`${b.utilization_pct}%`}})}),p.jsxs("span",{className:"font-mono text-[10px] text-slate-300",children:[b.quantity,"/",b.max_capacity]})]})]},b.sku))}):p.jsxs("div",{className:"scrollbar-thin max-h-[430px] space-y-1.5 overflow-y-auto pr-1",children:[r.map(b=>p.jsxs("div",{className:"rounded border border-slate-800/80 bg-[#080d16] px-2.5 py-1.5 text-[10px]",children:[p.jsxs("div",{className:"flex items-center justify-between font-mono",children:[p.jsxs("span",{className:"font-semibold text-cyan-300",children:[b.movement_type," · ",b.sku]}),p.jsxs("span",{className:b.delta<0?"text-rose-400":b.delta>0?"text-emerald-400":"text-slate-400",children:[b.delta>0?`+${b.delta}`:b.delta," (bal ",b.quantity_after,")"]})]}),p.jsx("div",{className:"mt-0.5 text-slate-400",children:b.note}),p.jsxs("div",{className:"mt-0.5 flex justify-between font-mono text-[9px] text-slate-500",children:[p.jsxs("span",{children:[b.robot_id||"operator"," · ",b.barcode_scanned]}),p.jsxs("span",{children:["t=",b.timestamp.toFixed(1),"s"]})]})]},b.movement_id)),r.length===0&&p.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No stock movements recorded yet. Dispatch tasks to trigger barcode pick/delivery verification."})]})]})}function W_(){const s=Ce(x=>x.showToast),[e,t]=Ue.useState(null),[r,o]=Ue.useState("motor_overtemp"),l=Ue.useCallback(async()=>{try{t(await nt.getMaintenance())}catch{}},[]);Ue.useEffect(()=>{l();const x=window.setInterval(l,2500);return()=>window.clearInterval(x)},[l]);const u=async x=>{try{await nt.simulateFault(x,r),s(`Injected ${r} on ${x}`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},d=async x=>{try{await nt.startMaintenance(x),s(`${x} in maintenance`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}},h=async x=>{try{await nt.completeMaintenance(x),s(`${x} restored`),l()}catch(v){s(`Error: ${v instanceof Error?v.message:String(v)}`),l()}};if(!e)return p.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Loading health telemetry…"});const g=x=>x==="HEALTHY"?"bg-emerald-500/20 text-emerald-300":x==="MONITOR"?"bg-amber-500/20 text-amber-300":x==="IN_MAINTENANCE"?"bg-blue-500/20 text-blue-300":"bg-rose-500/20 text-rose-300";return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsx("div",{className:"rounded border border-amber-500/30 bg-amber-500/5 px-2.5 py-1.5 text-[10px] text-amber-200/90",children:e.disclaimer}),p.jsxs("div",{className:"grid grid-cols-3 gap-1.5 font-mono text-center",children:[p.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[p.jsx("div",{className:"text-[9px] text-slate-400",children:"AVG HEALTH"}),p.jsxs("div",{className:"text-sm font-bold text-emerald-300",children:[e.summary.avg_health_score,"%"]})]}),p.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[p.jsx("div",{className:"text-[9px] text-slate-400",children:"SERVICE DUE"}),p.jsx("div",{className:"text-sm font-bold text-rose-300",children:e.summary.service_due_count})]}),p.jsxs("div",{className:"rounded border border-slate-800 bg-[#080d16] p-2",children:[p.jsx("div",{className:"text-[9px] text-slate-400",children:"DOWNTIME"}),p.jsxs("div",{className:"text-sm font-bold text-amber-300",children:[e.summary.total_downtime_s,"s"]})]})]}),p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"Simulate Fault:"}),p.jsxs("select",{value:r,onChange:x=>o(x.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]",children:[p.jsx("option",{value:"motor_overtemp",children:"motor_overtemp"}),p.jsx("option",{value:"battery_cell_drift",children:"battery_cell_drift"}),p.jsx("option",{value:"lidar_degradation",children:"lidar_degradation"}),p.jsx("option",{value:"wheel_slip",children:"wheel_slip"})]})]}),p.jsx("div",{className:"scrollbar-thin max-h-[300px] space-y-1.5 overflow-y-auto pr-1",children:e.profiles.map(x=>p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsx("span",{className:"font-mono font-bold text-slate-100",children:x.robot_id}),p.jsx("span",{className:`rounded px-1.5 py-0.5 font-mono text-[9px] ${g(x.maintenance_status)}`,children:x.maintenance_status})]}),p.jsxs("div",{className:"mt-1.5 grid grid-cols-2 gap-x-2 gap-y-0.5 font-mono text-[10px] text-slate-400",children:[p.jsxs("span",{children:["Health: ",p.jsxs("strong",{className:"text-cyan-300",children:[x.health_score,"%"]})]}),p.jsxs("span",{children:["SoH: ",p.jsxs("strong",{className:"text-emerald-300",children:[x.battery_soh.toFixed(1),"%"]})]}),p.jsxs("span",{children:["Motor: ",p.jsxs("strong",{className:"text-slate-200",children:[x.motor_health.toFixed(1),"%"]})]}),p.jsxs("span",{children:["Temp: ",p.jsxs("strong",{className:x.motor_temp_c>55?"text-rose-400":"text-amber-300",children:[x.motor_temp_c.toFixed(1),"°C"]})]}),p.jsxs("span",{children:["Wear: ",p.jsxs("strong",{className:"text-slate-200",children:[x.wheel_wear_pct.toFixed(1),"%"]})]}),p.jsxs("span",{children:["RUL (est): ",p.jsxs("strong",{className:"text-blue-300",children:[x.predicted_rul_hours,"h"]})]})]}),x.active_faults.length>0&&p.jsxs("div",{className:"mt-1 flex items-center gap-1 text-[10px] text-rose-300",children:[p.jsx(yg,{className:"h-3 w-3"})," ",x.active_faults.join(", ")]}),p.jsxs("div",{className:"mt-2 flex gap-1.5",children:[p.jsx("button",{type:"button",onClick:()=>u(x.robot_id),className:"flex-1 rounded border border-rose-500/35 bg-rose-500/15 py-1 text-[10px] text-rose-200 hover:bg-rose-500/25",children:"Fault"}),x.in_maintenance?p.jsxs("button",{type:"button",onClick:()=>h(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-emerald-500/25 py-1 text-[10px] text-emerald-200",children:[p.jsx(xc,{className:"h-3 w-3"})," Complete"]}):p.jsxs("button",{type:"button",onClick:()=>d(x.robot_id),className:"flex flex-1 items-center justify-center gap-1 rounded bg-blue-500/20 py-1 text-[10px] text-blue-200",children:[p.jsx(Sg,{className:"h-3 w-3"})," Service"]})]})]},x.robot_id))}),e.history.length>0&&p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[p.jsx("div",{className:"mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400",children:"Maintenance History"}),p.jsx("div",{className:"scrollbar-thin max-h-28 space-y-1 overflow-y-auto text-[10px]",children:e.history.slice(0,8).map(x=>p.jsxs("div",{className:"font-mono text-slate-300",children:[p.jsx("span",{className:"text-cyan-400",children:x.robot_id})," · ",x.detail]},x.event_id))})]})]})}function X_(){const s=Ce(l=>l.showToast),[e,t]=Ue.useState(null),r=Ue.useCallback(async()=>{try{t(await nt.getOptimization())}catch{}},[]);if(Ue.useEffect(()=>{r()},[r]),!e)return p.jsx("div",{className:"p-3 text-xs text-slate-400",children:"Calculating warehouse optimization…"});const o=async()=>{const l=await nt.applyPriorityOpt();s(`Optimized ${l.optimized_pending} pending task(s) with ${l.algorithm}`),r()};return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"rounded-lg border border-cyan-500/35 bg-cyan-950/20 p-3",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsxs("div",{children:[p.jsx("div",{className:"text-[10px] uppercase tracking-wider text-cyan-300",children:"Warehouse Efficiency Score"}),p.jsx("div",{className:"font-mono text-2xl font-bold text-cyan-100",children:Ur(e.efficiency_score)})]}),p.jsx("button",{type:"button",onClick:r,className:"rounded border border-slate-700 p-1.5 text-slate-300 hover:border-cyan-400",title:"Recalculate",children:p.jsx(Wh,{className:"h-3.5 w-3.5"})})]}),p.jsxs("div",{className:"mt-2 grid grid-cols-2 gap-1 font-mono text-[10px] text-slate-300",children:[p.jsxs("span",{children:["Route Eff: ",Ur(e.breakdown.route_efficiency_pct)]}),p.jsxs("span",{children:["Traffic Flow: ",e.breakdown.traffic_flow_score,"%"]}),p.jsxs("span",{children:["Fleet Health: ",e.breakdown.fleet_health_score,"%"]}),p.jsxs("span",{children:["Fulfillment: ",Ur(e.breakdown.fulfillment_rate_pct)]})]})]}),p.jsxs("button",{type:"button",onClick:o,className:"flex w-full items-center justify-center gap-1.5 rounded bg-cyan-500/25 py-2 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:[p.jsx(Yh,{className:"h-3.5 w-3.5"})," Apply Priority & Congestion Optimization"]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300",children:[p.jsx(L_,{className:"h-3.5 w-3.5"})," Optimal Shelf Placement"]}),p.jsxs("div",{className:"space-y-1.5",children:[e.shelf_placement_recommendations.map(l=>p.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/50 p-2 text-[10px]",children:[p.jsxs("div",{className:"flex justify-between font-mono font-semibold text-cyan-300",children:[p.jsx("span",{children:l.sku}),p.jsxs("span",{className:"text-emerald-300",children:["Save ",l.distance_saving_per_trip_m,"m/trip"]})]}),p.jsxs("div",{className:"mt-0.5 text-slate-300",children:["Move ",p.jsx("strong",{children:l.current_node})," → ",p.jsx("strong",{children:l.recommended_node})," (",l.demand_score," picks)"]})]},l.sku)),e.shelf_placement_recommendations.length===0&&p.jsx("div",{className:"text-[11px] text-slate-500",children:"Current SKU placement is already near-optimal for observed demand."})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-blue-300",children:[p.jsx("span",{children:"Order Batching Candidates"}),p.jsxs("span",{className:"font-mono text-[10px] text-emerald-300",children:["~",e.estimated_batch_distance_saving_m,"m saved"]})]}),p.jsxs("div",{className:"space-y-1.5",children:[e.order_batches.map(l=>p.jsxs("div",{className:"rounded border border-blue-500/30 bg-blue-950/15 p-2 font-mono text-[10px]",children:[p.jsxs("div",{className:"flex justify-between text-blue-200",children:[p.jsxs("span",{children:[l.batch_id," (",l.size," orders)"]}),p.jsxs("span",{children:["-",l.estimated_saving_m,"m"]})]}),p.jsx("div",{className:"text-slate-400",children:l.order_ids.join(", ")})]},l.batch_id)),e.order_batches.length===0&&p.jsx("div",{className:"text-[11px] text-slate-500",children:"No pending orders share pickup nodes right now."})]})]}),p.jsx("div",{className:"text-[9px] text-slate-500",children:e.data_source})]})}function Y_(){const s=Ce(T=>T.state),e=Ce(T=>T.showToast),[t,r]=Ue.useState([]),[o,l]=Ue.useState("Acme Robotics"),[u,d]=Ue.useState("HIGH"),[h,g]=Ue.useState("drop_1"),[x,v]=Ue.useState([{sku:"SKU-102",quantity:2},{sku:"SKU-104",quantity:1}]),S=Ue.useCallback(async()=>{try{const T=await nt.getOmsOrders();r(T.orders)}catch{}},[]);Ue.useEffect(()=>{S();const T=window.setInterval(S,2e3);return()=>window.clearInterval(T)},[S]);const E=async T=>{T.preventDefault();try{await nt.createOmsOrder({customer_name:o,priority:u,dropoff_node:h,items:x.filter(M=>M.sku.trim())}),e(`Created multi-item order for ${o}`),S()}catch(M){e(`Error: ${M instanceof Error?M.message:String(M)}`)}},y=(s==null?void 0:s.facility.nodes.map(T=>T.id).filter(T=>T.startsWith("drop")))??["drop_1","drop_2"];return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("form",{onSubmit:E,className:"space-y-2 rounded-lg border border-slate-800 bg-[#080d16] p-3",children:[p.jsx("div",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"New Customer Order (Multi-Item)"}),p.jsx("input",{value:o,onChange:T=>l(T.target.value),placeholder:"Customer name",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),p.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[p.jsxs("select",{value:u,onChange:T=>d(T.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[p.jsx("option",{value:"LOW",children:"LOW"}),p.jsx("option",{value:"NORMAL",children:"NORMAL"}),p.jsx("option",{value:"HIGH",children:"HIGH"}),p.jsx("option",{value:"URGENT",children:"URGENT"})]}),p.jsx("select",{value:h,onChange:T=>g(T.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:y.map(T=>p.jsx("option",{value:T,children:T},T))})]}),p.jsxs("div",{className:"space-y-1",children:[x.map((T,M)=>p.jsxs("div",{className:"flex gap-1",children:[p.jsx("input",{value:T.sku,onChange:m=>v(C=>C.map((L,w)=>w===M?{...L,sku:m.target.value}:L)),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10px]"}),p.jsx("input",{type:"number",min:1,max:20,value:T.quantity,onChange:m=>v(C=>C.map((L,w)=>w===M?{...L,quantity:Number(m.target.value)}:L)),className:"w-14 rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[10px]"})]},M)),p.jsxs("button",{type:"button",onClick:()=>v(T=>[...T,{sku:"SKU-101",quantity:1}]),className:"flex items-center gap-1 text-[10px] text-cyan-300 hover:underline",children:[p.jsx(wc,{className:"h-3 w-3"})," Add line item"]})]}),p.jsx("button",{type:"submit",className:"w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-100 hover:bg-cyan-500/35",children:"Create & Dispatch Order"})]}),p.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-2 overflow-y-auto pr-1",children:[t.map(T=>p.jsxs("div",{className:"rounded-lg border border-slate-800 bg-[#080d16] p-2.5",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsxs("div",{children:[p.jsx("span",{className:"font-mono font-bold text-cyan-200",children:T.customer_order_id}),p.jsx("span",{className:"ml-1.5 text-slate-300",children:T.customer_name})]}),p.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300",children:T.status})]}),p.jsx("div",{className:"mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-800",children:p.jsx("div",{className:"h-full bg-cyan-400 transition-all",style:{width:`${T.progress_pct}%`}})}),p.jsx("div",{className:"mt-1.5 space-y-0.5 font-mono text-[10px] text-slate-400",children:T.items.map((M,m)=>p.jsxs("div",{className:"flex justify-between",children:[p.jsxs("span",{children:[M.quantity,"× ",M.sku," (",M.pickup_node,"→",M.dropoff_node,")"]}),p.jsx("span",{className:M.status==="COMPLETED"?"text-emerald-400":"text-amber-300",children:M.status})]},m))}),p.jsxs("div",{className:"mt-2 flex gap-1.5",children:[T.status!=="FULFILLED"&&T.status!=="CANCELLED"&&p.jsxs("button",{type:"button",onClick:()=>nt.cancelOmsOrder(T.customer_order_id).then(S),className:"flex flex-1 items-center justify-center gap-1 rounded bg-rose-500/15 py-1 text-[10px] text-rose-300",children:[p.jsx(p_,{className:"h-3 w-3"})," Cancel"]}),(T.status==="FAILED"||T.status==="PARTIAL"||T.status==="CANCELLED")&&p.jsxs("button",{type:"button",onClick:()=>nt.retryOmsOrder(T.customer_order_id).then(()=>{e(`Retried ${T.customer_order_id}`),S()}),className:"flex flex-1 items-center justify-center gap-1 rounded bg-amber-500/20 py-1 text-[10px] text-amber-200",children:[p.jsx(Xh,{className:"h-3 w-3"})," Recover"]}),T.status==="FULFILLED"&&p.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-emerald-300",children:[p.jsx(gg,{className:"h-3 w-3"})," Fulfilled (",T.completed_items,"/",T.item_count,")"]})]})]},T.customer_order_id)),t.length===0&&p.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No customer orders yet. Create a multi-item order above."})]})]})}function $_(){const s=Ce(l=>l.state),e=Ce(l=>l.showToast);if(!s)return p.jsx("div",{className:"p-4 text-xs text-slate-400",children:"Loading simulation telemetry…"});const t=s.overview,r=s.analytics,o=[{label:"Total Robots",value:t.total_robots,icon:Vh,color:"text-cyan-300"},{label:"Active",value:t.active_robots,icon:Kd,color:"text-blue-300"},{label:"Idle",value:t.idle_robots,icon:jm,color:"text-slate-300"},{label:"Charging",value:t.charging_robots,icon:l_,color:"text-amber-300"},{label:"Pending Tasks",value:t.pending_tasks,icon:jm,color:"text-yellow-300"},{label:"Completed",value:t.completed_tasks,icon:xc,color:"text-emerald-300"},{label:"Packages Moved",value:t.total_packages_transported,icon:gg,color:"text-cyan-200"},{label:"Efficiency",value:Ur(t.warehouse_efficiency_pct),icon:Kd,color:"text-emerald-300"}];return p.jsxs("div",{className:"space-y-4",children:[p.jsx("div",{className:"grid grid-cols-2 gap-2",children:o.map(l=>{const u=l.icon;return p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:[p.jsxs("div",{className:"flex items-center justify-between text-[10px] uppercase tracking-wider text-slate-400",children:[p.jsx("span",{children:l.label}),p.jsx(u,{className:`h-3.5 w-3.5 ${l.color}`})]}),p.jsx("div",{className:`mt-1 font-mono text-lg font-bold ${l.color}`,children:l.value})]},l.label)})}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[p.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Auto-Dispatch & Planner"}),p.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300",children:s.algorithm})]}),p.jsxs("div",{className:"flex items-center justify-between gap-2 text-xs",children:[p.jsxs("label",{className:"flex cursor-pointer items-center gap-2 text-slate-300",children:[p.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:l=>{nt.setAutoAssign(l.target.checked).then(()=>e(`Auto-assign ${l.target.checked?"enabled":"disabled"}`))},className:"accent-cyan-400"}),p.jsx("span",{children:"Automatic task assignment"})]}),p.jsx("button",{type:"button",onClick:()=>nt.generateTasks(6).then(()=>e("Generated 6 SKU delivery tasks")),className:"rounded border border-cyan-500/35 bg-cyan-500/15 px-2 py-1 text-[11px] font-medium text-cyan-200 hover:bg-cyan-500/25",children:"+ Generate Tasks"})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[p.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Energy & Safety Snapshot"}),p.jsxs("div",{className:"space-y-1.5 font-mono text-[11px]",children:[p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Traction Energy"}),p.jsxs("span",{className:"text-amber-300",children:[r.traction_energy_wh.toFixed(1)," Wh"]})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Standby Energy"}),p.jsxs("span",{className:"text-amber-200",children:[r.idle_energy_wh.toFixed(1)," Wh"]})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Total Distance"}),p.jsxs("span",{className:"text-cyan-300",children:[r.total_distance_m.toFixed(1)," m"]})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Near-Miss / Collision Alerts"}),p.jsx("span",{className:r.collision_events_count>0?"text-rose-400":"text-emerald-400",children:r.collision_events_count})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Deadlocks Detected"}),p.jsx("span",{className:r.deadlock_events_count>0?"text-amber-300":"text-emerald-400",children:r.deadlock_events_count})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Charging Queue"}),p.jsx("span",{className:"text-slate-200",children:r.charging_queue_size})]}),p.jsxs("div",{className:"flex justify-between",children:[p.jsx("span",{className:"text-slate-400",children:"Low-Stock SKUs"}),p.jsx("span",{className:s.inventory_summary.low_stock_count>0?"text-rose-400":"text-emerald-400",children:s.inventory_summary.low_stock_count})]})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:"Event Log"}),p.jsx("div",{className:"scrollbar-thin max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px]",children:s.events.activity.map((l,u)=>p.jsxs("div",{className:"rounded border border-slate-800/70 bg-slate-900/50 px-2 py-1",children:[p.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px] text-slate-500",children:[p.jsx("span",{className:"uppercase text-cyan-400/90",children:l.kind}),p.jsxs("span",{children:["t=",l.t.toFixed(1),"s"]})]}),p.jsx("div",{className:"mt-0.5 text-slate-300",children:l.message})]},u))})]}),p.jsx("div",{className:"rounded border border-amber-500/25 bg-amber-500/5 px-2.5 py-2 text-[10px] leading-relaxed text-amber-200/80",children:s.disclaimer})]})}const q_=[{id:"astar",label:"A* Search",desc:"Euclidean/max-speed heuristic shortest-time route."},{id:"dijkstra",label:"Dijkstra",desc:"Exhaustive minimum-time baseline graph search."},{id:"congestion_astar",label:"Congestion-Aware A*",desc:"Penalizes busy lanes, reservations & bottlenecks."}];function K_(){const s=Ce(y=>y.state),e=Ce(y=>y.compareResult),t=Ce(y=>y.setCompareResult),r=Ce(y=>y.showToast),o=(s==null?void 0:s.facility.nodes.map(y=>y.id))??[],l=(s==null?void 0:s.facility.edges.map(y=>y.id))??[],[u,d]=Ue.useState(o.includes("pick_1")?"pick_1":o[0]??"pick_1"),[h,g]=Ue.useState(o.includes("drop_4")?"drop_4":o[o.length-1]??"drop_1"),[x,v]=Ue.useState("");if(!s)return null;const S=async()=>{try{const y=await nt.compareRoutes(u,h);t(y),r("Algorithm comparison completed")}catch(y){r(`Error: ${y instanceof Error?y.message:String(y)}`)}},E=async()=>{try{await nt.addObstacle({label:x?`Blocked Lane ${x}`:"Dynamic Pallet Spill",edge_ids:x?[x]:void 0}),r("Dynamic obstacle injected")}catch(y){r(`Error: ${y instanceof Error?y.message:String(y)}`)}};return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsx("div",{className:"mb-2 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Active Planner"}),p.jsx("div",{className:"space-y-1.5",children:q_.map(y=>p.jsxs("button",{type:"button",onClick:()=>nt.setAlgorithm(y.id).then(()=>r(`Planner set to ${y.label}`)),className:`w-full rounded-md border p-2 text-left transition ${s.algorithm===y.id?"border-cyan-400/70 bg-cyan-500/15 text-cyan-100":"border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"}`,children:[p.jsx("div",{className:"font-semibold",children:y.label}),p.jsx("div",{className:"text-[10px] text-slate-400",children:y.desc})]},y.id))}),p.jsx("div",{className:"mt-2 text-[9px] text-amber-300/80",children:"Deterministic graph-search algorithms — not ML/AI-trained models."})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[p.jsx(y_,{className:"h-3.5 w-3.5 text-cyan-400"})," Compare Algorithms"]}),p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsx("select",{value:u,onChange:y=>d(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(y=>p.jsx("option",{value:y,children:y},y))}),p.jsx("select",{value:h,onChange:y=>g(y.target.value),className:"rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:o.map(y=>p.jsx("option",{value:y,children:y},y))})]}),p.jsx("button",{type:"button",onClick:S,className:"mt-2 w-full rounded bg-cyan-500/25 py-1.5 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Run Benchmark"}),e&&p.jsxs("div",{className:"mt-2.5 space-y-1.5",children:[["dijkstra","astar","congestion_astar"].map(y=>{const T=e.results[y];return p.jsxs("div",{className:"rounded border border-slate-800 bg-slate-900/60 p-2 font-mono text-[10px]",children:[p.jsxs("div",{className:"flex justify-between font-semibold text-cyan-200",children:[p.jsx("span",{children:y}),p.jsx("span",{children:T.found?`${T.distance_m}m · ${T.estimated_time_s}s`:"BLOCKED"})]}),p.jsxs("div",{className:"mt-0.5 flex justify-between text-slate-400",children:[p.jsxs("span",{children:["Expanded: ",T.nodes_expanded]}),p.jsxs("span",{children:["Eff: ",T.efficiency_pct,"%"]}),p.jsxs("span",{children:[T.compute_time_ms,"ms"]})]})]},y)}),p.jsxs("div",{className:"text-[10px] text-emerald-300",children:["A* node reduction: ",e.summary.astar_node_reduction_pct,"% · Rerouted:"," ",e.summary.congestion_rerouted?"Yes":"No"]})]})]}),p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-orange-300",children:[p.jsx(Gh,{className:"h-3.5 w-3.5"})," Dynamic Obstacles"]}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsxs("select",{value:x,onChange:y=>v(y.target.value),className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px]",children:[p.jsx("option",{value:"",children:"Default central lane"}),l.map(y=>p.jsx("option",{value:y,children:y},y))]}),p.jsx("button",{type:"button",onClick:E,className:"rounded border border-orange-500/40 bg-orange-500/20 px-2.5 py-1 font-semibold text-orange-200 hover:bg-orange-500/30",children:"Inject"})]}),p.jsxs("div",{className:"mt-2 space-y-1",children:[s.obstacles.map(y=>p.jsxs("div",{className:"flex items-center justify-between rounded border border-orange-500/30 bg-orange-950/20 px-2 py-1 text-[10px]",children:[p.jsxs("div",{children:[p.jsx("div",{className:"font-semibold text-orange-200",children:y.label}),p.jsx("div",{className:"font-mono text-[9px] text-slate-400",children:y.edge_ids.join(", ")})]}),p.jsx("button",{type:"button",onClick:()=>nt.deleteObstacle(y.obstacle_id).then(()=>r("Obstacle removed")),className:"text-slate-400 hover:text-rose-400",children:p.jsx(yo,{className:"h-3.5 w-3.5"})})]},y.obstacle_id)),s.obstacles.length===0&&p.jsx("div",{className:"text-[10px] text-slate-500",children:"No active runtime obstacles."})]})]}),s.events.deadlocks.length>0&&p.jsxs("div",{className:"rounded-lg border border-amber-500/30 bg-amber-950/15 p-2.5 text-[10px]",children:[p.jsx("div",{className:"mb-1 font-semibold uppercase tracking-wider text-amber-300",children:"Recent Deadlock Recoveries"}),s.events.deadlocks.slice(0,4).map((y,T)=>p.jsxs("div",{className:"font-mono text-slate-300",children:["t=",y.t,"s · ",y.cycle.join(" → ")," (",y.action,")"]},T))]})]})}function Z_(){const s=Ce(r=>r.state),e=Ce(r=>r.showToast);if(!s)return null;const t=async(r,o)=>{try{await nt.runScenario(r),e(`Scenario launched: ${o}`)}catch(l){e(`Error: ${l instanceof Error?l.message:String(l)}`)}};return p.jsxs("div",{className:"space-y-2.5 text-xs",children:[p.jsx("p",{className:"text-[11px] text-slate-400",children:"Select a predefined scenario to reconfigure the fleet, tasks, routing algorithm, battery levels, and obstacles."}),p.jsx("div",{className:"scrollbar-thin max-h-[500px] space-y-2 overflow-y-auto pr-1",children:s.scenarios.map(r=>{const o=s.active_scenario===r.id;return p.jsxs("div",{className:`rounded-lg border p-3 transition ${o?"border-cyan-400/70 bg-cyan-950/25":"border-slate-800/90 bg-[#080d16] hover:border-slate-700"}`,children:[p.jsxs("div",{className:"flex items-start justify-between gap-2",children:[p.jsxs("div",{children:[p.jsx("div",{className:"font-semibold text-slate-100",children:r.name}),p.jsx("div",{className:"mt-0.5 text-[10px] leading-relaxed text-slate-400",children:r.description})]}),p.jsxs("button",{type:"button",onClick:()=>t(r.id,r.name),className:"flex shrink-0 items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/30",children:[p.jsx(f_,{className:"h-3.5 w-3.5"})," Run"]})]}),p.jsxs("div",{className:"mt-2 flex flex-wrap gap-1.5 font-mono text-[9px]",children:[p.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-cyan-300",children:[r.robot_count," AMRs"]}),p.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-blue-300",children:[r.task_count," tasks"]}),p.jsx("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300",children:r.algorithm}),p.jsxs("span",{className:"rounded bg-slate-800 px-1.5 py-0.5 text-amber-300",children:[r.sim_speed,"x"]})]})]},r.id)})})]})}function J_(){const s=Ce(C=>C.replayMode),e=Ce(C=>{var L,w;return(w=(L=C.state)==null?void 0:L.sim)==null?void 0:w.enabled}),t=Ce(C=>C.setReplay),r=Ce(C=>C.showToast),[o,l]=Ue.useState(""),[u,d]=Ue.useState([]),[h,g]=Ue.useState([]),[x,v]=Ue.useState(0),[S,E]=Ue.useState(!1),y=Ue.useCallback(async()=>{try{const[C,L]=await Promise.all([nt.getSnapshots(),nt.getReplayFrames(180)]);d(C.snapshots),g(L.frames),!s&&L.frames.length>0&&v(L.frames.length-1)}catch{}},[s]);Ue.useEffect(()=>{y();const C=window.setInterval(y,2500);return()=>window.clearInterval(C)},[y]),Ue.useEffect(()=>{if(!S||!s||h.length===0)return;const C=window.setInterval(()=>{v(L=>{const w=L+1;return w>=h.length?(E(!1),h.length-1):(t(!0,h[w]),w)})},300);return()=>window.clearInterval(C)},[S,s,h,t]);const T=async C=>{C.preventDefault();const L=await nt.saveSnapshot(o);l(""),r(`Saved snapshot '${L.snapshot.name}'`),y()},M=async C=>{E(!1),t(!1,null),await nt.restoreSnapshot(C),r("Restored warehouse snapshot"),y()},m=C=>{v(C),h[C]&&t(!0,h[C])};return p.jsxs("div",{className:"space-y-3 text-xs",children:[p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[p.jsxs("span",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:[p.jsx(mg,{className:"h-3.5 w-3.5"})," Historical Replay"]}),p.jsx("button",{type:"button",onClick:()=>{E(!1),t(!1,null)},className:`rounded px-2 py-0.5 font-mono text-[10px] ${s?"bg-amber-500/20 text-amber-300":"bg-emerald-500/20 text-emerald-300"}`,children:s?`REPLAY → ${Wm(e)}`:Wm(e)})]}),h.length>0?p.jsxs(p.Fragment,{children:[p.jsx("input",{type:"range",min:0,max:Math.max(0,h.length-1),value:Math.min(x,Math.max(0,h.length-1)),onChange:C=>m(Number(C.target.value)),className:"w-full accent-cyan-400"}),p.jsxs("div",{className:"mt-1.5 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[p.jsx("span",{children:h[x]?`t=${h[x].sim_time}s`:"—"}),p.jsx("div",{className:"flex gap-1.5",children:p.jsxs("button",{type:"button",onClick:()=>{!s&&h.length>0&&t(!0,h[0]),s||v(0),E(C=>!C)},className:"flex items-center gap-1 rounded bg-cyan-500/20 px-2 py-0.5 text-cyan-200",children:[S?p.jsx(xg,{className:"h-3 w-3"}):p.jsx(Ec,{className:"h-3 w-3"}),S?"Pause":"Play"]})}),p.jsxs("span",{children:[h.length," frames"]})]})]}):p.jsx("div",{className:"text-[11px] text-slate-500",children:"Recording frames as simulation runs…"})]}),p.jsxs("form",{onSubmit:T,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3",children:[p.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300",children:[p.jsx(hg,{className:"h-3.5 w-3.5 text-cyan-400"})," Save Simulation Snapshot"]}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsx("input",{value:o,onChange:C=>l(C.target.value),placeholder:"Peak Shift Checkpoint",className:"flex-1 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"}),p.jsx("button",{type:"submit",className:"rounded bg-cyan-500/25 px-3 py-1 font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Save"})]})]}),p.jsxs("div",{className:"scrollbar-thin max-h-[340px] space-y-1.5 overflow-y-auto pr-1",children:[u.map(C=>p.jsx("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2.5",children:p.jsxs("div",{className:"flex items-center justify-between gap-2",children:[p.jsxs("div",{children:[p.jsx("div",{className:"font-semibold text-slate-100",children:C.name}),p.jsxs("div",{className:"font-mono text-[10px] text-slate-400",children:["t=",C.sim_time,"s · ",C.robot_count," AMRs · ",C.order_count," orders · ",C.algorithm]})]}),p.jsxs("div",{className:"flex gap-1",children:[p.jsxs("button",{type:"button",onClick:()=>M(C.snapshot_id),className:"flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-1 text-[10px] text-emerald-300 hover:bg-emerald-500/25",children:[p.jsx(Xh,{className:"h-3 w-3"})," Restore"]}),p.jsx("button",{type:"button",onClick:()=>nt.deleteSnapshot(C.snapshot_id).then(y),className:"rounded p-1 text-slate-500 hover:text-rose-400",children:p.jsx(yo,{className:"h-3.5 w-3.5"})})]})]})},C.snapshot_id)),u.length===0&&p.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-[11px] text-slate-500",children:"No snapshots saved yet. Capture a checkpoint to test restoration."})]})]})}function Q_(){const s=Ce(m=>m.state),e=Ce(m=>m.showToast),t=(s==null?void 0:s.facility.nodes.map(m=>m.id))??[],r=t.includes("pick_1")?"pick_1":t[0]??"",o=t.includes("drop_1")?"drop_1":t[t.length-1]??"",[l,u]=Ue.useState(r),[d,h]=Ue.useState(o),[g,x]=Ue.useState(1),[v,S]=Ue.useState(""),[E,y]=Ue.useState("");if(!s)return null;const T=async m=>{m.preventDefault();try{await nt.createTask({pickup_node:l||r,dropoff_node:d||o,priority:g,robot_id:v||void 0,sku:E||void 0}),e("Task created and queued"),y("")}catch(C){e(`Error: ${C instanceof Error?C.message:String(C)}`)}},M=m=>m==="COMPLETED"?"bg-emerald-500/20 text-emerald-300 border-emerald-500/40":m==="IN_PROGRESS"?"bg-cyan-500/20 text-cyan-300 border-cyan-500/40":m==="PENDING"?"bg-amber-500/20 text-amber-300 border-amber-500/40":"bg-slate-700/40 text-slate-300 border-slate-600/40";return p.jsxs("div",{className:"space-y-3",children:[p.jsxs("form",{onSubmit:T,className:"space-y-2 rounded-lg border border-slate-800/90 bg-[#080d16] p-3 text-xs",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-cyan-300",children:"Create Task"}),p.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-400",children:[p.jsx("input",{type:"checkbox",checked:s.auto_assign,onChange:m=>nt.setAutoAssign(m.target.checked),className:"accent-cyan-400"}),"Auto-assign"]})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsxs("label",{className:"space-y-1",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"Pickup"}),p.jsx("select",{value:l||r,onChange:m=>u(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>p.jsx("option",{value:m,children:m},m))})]}),p.jsxs("label",{className:"space-y-1",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"Delivery"}),p.jsx("select",{value:d||o,onChange:m=>h(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100",children:t.map(m=>p.jsx("option",{value:m,children:m},m))})]})]}),p.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[p.jsxs("label",{className:"space-y-1",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"Priority"}),p.jsxs("select",{value:g,onChange:m=>x(Number(m.target.value)),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[p.jsx("option",{value:0,children:"P0 Low"}),p.jsx("option",{value:1,children:"P1 Normal"}),p.jsx("option",{value:2,children:"P2 High"}),p.jsx("option",{value:3,children:"P3 Urgent"})]})]}),p.jsxs("label",{className:"space-y-1",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"Assign Robot"}),p.jsxs("select",{value:v,onChange:m=>S(m.target.value),className:"w-full rounded border border-slate-700 bg-slate-900 px-1.5 py-1 font-mono text-[11px]",children:[p.jsx("option",{value:"",children:"Auto"}),s.robots.map(m=>p.jsx("option",{value:m.robot_id,children:m.robot_id},m.robot_id))]})]}),p.jsxs("label",{className:"space-y-1",children:[p.jsx("span",{className:"text-[10px] text-slate-400",children:"SKU (opt)"}),p.jsx("input",{value:E,onChange:m=>y(m.target.value),placeholder:"SKU-102",className:"w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[11px] text-slate-100 placeholder:text-slate-600"})]})]}),p.jsxs("div",{className:"flex gap-1.5 pt-1",children:[p.jsxs("button",{type:"submit",className:"flex flex-1 items-center justify-center gap-1 rounded bg-cyan-500/25 py-1.5 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/35",children:[p.jsx(Ec,{className:"h-3 w-3"})," Dispatch Task"]}),p.jsxs("button",{type:"button",onClick:()=>nt.generateTasks(6).then(()=>e("Generated 6 tasks")),className:"flex items-center gap-1 rounded border border-blue-500/40 bg-blue-500/15 px-2 py-1.5 text-[11px] text-blue-300 hover:bg-blue-500/25",children:[p.jsx(Kd,{className:"h-3 w-3"})," +6"]}),p.jsx("button",{type:"button",onClick:()=>nt.clearTasks().then(()=>e("Cleared pending tasks")),className:"rounded border border-slate-700 px-2 py-1.5 text-slate-400 hover:border-rose-500/40 hover:text-rose-300",title:"Clear pending",children:p.jsx(yo,{className:"h-3.5 w-3.5"})})]})]}),p.jsxs("div",{className:"scrollbar-thin max-h-[380px] space-y-1.5 overflow-y-auto pr-1",children:[s.orders.length===0&&p.jsx("div",{className:"rounded border border-dashed border-slate-800 p-4 text-center text-xs text-slate-500",children:"No tasks yet — create one or click +6 to generate workload."}),s.orders.map(m=>{var C,L;return p.jsxs("div",{className:"rounded-lg border border-slate-800/90 bg-[#080d16] p-2 text-[11px]",children:[p.jsxs("div",{className:"flex items-center justify-between gap-2",children:[p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsx("span",{className:"font-mono font-semibold text-slate-100",children:m.order_id}),p.jsxs("span",{className:"rounded bg-slate-800 px-1 py-0.5 font-mono text-[9px] text-amber-300",children:["P",m.priority]}),m.sku&&p.jsx("span",{className:"font-mono text-[9px] text-cyan-400",children:m.sku})]}),p.jsx("span",{className:`rounded border px-1.5 py-0.5 font-mono text-[9px] ${M(m.state)}`,children:m.state})]}),p.jsxs("div",{className:"mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400",children:[p.jsxs("span",{children:[m.pickup_node," → ",m.dropoff_node]}),p.jsx("span",{className:"text-slate-200",children:m.robot_id??"unassigned"})]}),p.jsxs("div",{className:"mt-1 flex items-center justify-between text-[9px] text-slate-500",children:[p.jsxs("div",{className:"flex gap-2",children:[((C=m.verification)==null?void 0:C.pickup_verified)&&p.jsxs("span",{className:"flex items-center gap-0.5 text-purple-300",children:[p.jsx(xc,{className:"h-2.5 w-2.5"})," Pick Verified"]}),((L=m.verification)==null?void 0:L.delivery_verified)&&p.jsxs("span",{className:"flex items-center gap-0.5 text-emerald-300",children:[p.jsx(xc,{className:"h-2.5 w-2.5"})," Delivery Verified"]})]}),m.duration!==null&&p.jsxs("span",{className:"font-mono text-emerald-400",children:[m.duration.toFixed(1),"s"]})]})]},m.order_id)})]})]})}const ey=[1,2,5,10];function ty(){const s=Ce(C=>C.state),e=Ce(C=>C.connected),t=Ce(C=>C.cameraMode),r=Ce(C=>C.showRoutes),o=Ce(C=>C.showLabels),l=Ce(C=>C.showCollisions),u=Ce(C=>C.showHeatmap),d=Ce(C=>C.setCameraMode),h=Ce(C=>C.toggleRoutes),g=Ce(C=>C.toggleLabels),x=Ce(C=>C.toggleCollisions),v=Ce(C=>C.toggleHeatmap),S=Ce(C=>C.triggerResetCamera),E=Ce(C=>C.showToast),y=(s==null?void 0:s.sim.running)??!1,T=(s==null?void 0:s.sim.speed)??1,M=(s==null?void 0:s.global_estop)??!1,m=async(C,L)=>{try{await C(),E(L)}catch(w){E(`Error: ${w instanceof Error?w.message:String(w)}`)}};return p.jsxs("header",{className:"glass-panel z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-cyan-500/20 px-3",children:[p.jsxs("div",{className:"flex items-center gap-2.5",children:[p.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 font-mono text-sm font-bold text-cyan-300 shadow-[0_0_16px_rgba(0,216,255,0.2)]",children:"WR"}),p.jsxs("div",{className:"leading-tight",children:[p.jsxs("div",{className:"flex items-center gap-1.5 text-sm font-bold tracking-wide text-slate-100",children:["FLEET ",p.jsx("span",{className:"text-cyan-400",children:"3D VIEW"})]}),p.jsxs("div",{className:"flex items-center gap-1.5 font-mono text-[10px] text-slate-400",children:[p.jsx("span",{className:`inline-block h-1.5 w-1.5 rounded-full ${e?"bg-emerald-400 shadow-[0_0_6px_#34d399]":"bg-rose-500"}`}),p.jsx("span",{children:s?`${s.facility.name} · t=${s.sim.sim_time.toFixed(1)}s`:"CONNECTING…"})]})]})]}),p.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-[#070b12]/80 px-2 py-1",children:[p.jsxs("button",{type:"button",onClick:()=>m(()=>nt.simControl({action:y?"pause":"resume"}),y?"Simulation paused":"Simulation resumed"),className:`flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition ${y?"bg-amber-500/15 text-amber-300 hover:bg-amber-500/25":"bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/30"}`,title:y?"Pause simulation":"Start / Resume simulation",children:[y?p.jsx(xg,{className:"h-3.5 w-3.5"}):p.jsx(Ec,{className:"h-3.5 w-3.5"}),p.jsx("span",{className:"hidden xl:inline",children:y?"Pause":"Start"})]}),p.jsx("button",{type:"button",onClick:()=>m(()=>nt.resetSim((s==null?void 0:s.overview.total_robots)??6),"Simulation reset"),className:"rounded p-1 text-slate-300 hover:bg-slate-800 hover:text-cyan-300",title:"Reset simulation",children:p.jsx(Xh,{className:"h-3.5 w-3.5"})}),p.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),ey.map(C=>p.jsxs("button",{type:"button",onClick:()=>m(()=>nt.simControl({action:"set_speed",speed:C}),`Speed set to ${C}x`),className:`rounded px-1.5 py-0.5 font-mono text-[11px] transition ${Math.abs(T-C)<.1?"bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`,children:[C,"x"]},C)),p.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),p.jsxs("button",{type:"button",onClick:()=>m(()=>nt.addRobot(),"Added new AMR"),className:"flex items-center gap-1 rounded px-1.5 py-1 text-[11px] text-emerald-300 hover:bg-emerald-500/15",title:"Add robot to fleet",children:[p.jsx(wc,{className:"h-3.5 w-3.5"}),p.jsx(Vh,{className:"h-3.5 w-3.5"})]}),p.jsxs("button",{type:"button",onClick:()=>m(()=>nt.generateTasks(5),"Generated 5 tasks"),className:"hidden items-center gap-1 rounded px-1.5 py-1 text-[11px] text-blue-300 hover:bg-blue-500/15 lg:flex",title:"Generate 5 random SKU delivery tasks",children:[p.jsx(a_,{className:"h-3.5 w-3.5"}),p.jsx("span",{children:"+5 Tasks"})]}),p.jsx("button",{type:"button",onClick:()=>m(()=>nt.clearTasks(),"Cleared pending tasks"),className:"hidden rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-rose-300 xl:block",title:"Clear pending tasks",children:p.jsx(yo,{className:"h-3.5 w-3.5"})})]}),p.jsxs("div",{className:"hidden items-center gap-1 md:flex",children:[p.jsx("button",{type:"button",onClick:h,title:"Toggle planned routes",className:`rounded p-1.5 text-xs ${r?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:p.jsx(vg,{className:"h-3.5 w-3.5"})}),p.jsx("button",{type:"button",onClick:g,title:"Toggle robot labels",className:`rounded p-1.5 text-xs ${o?"bg-cyan-500/20 text-cyan-300":"text-slate-500 hover:bg-slate-800"}`,children:p.jsx(P_,{className:"h-3.5 w-3.5"})}),p.jsx("button",{type:"button",onClick:x,title:"Toggle collision markers",className:`rounded p-1.5 text-xs ${l?"bg-amber-500/20 text-amber-300":"text-slate-500 hover:bg-slate-800"}`,children:p.jsx(_g,{className:"h-3.5 w-3.5"})}),p.jsx("button",{type:"button",onClick:v,title:"Toggle congestion heatmap",className:`rounded p-1.5 text-xs ${u?"bg-rose-500/20 text-rose-300":"text-slate-500 hover:bg-slate-800"}`,children:p.jsx(v_,{className:"h-3.5 w-3.5"})}),p.jsx("div",{className:"mx-1 h-4 w-px bg-slate-700/70"}),["perspective","top","follow"].map(C=>p.jsxs("button",{type:"button",onClick:()=>C==="perspective"?S():d(C),className:`flex items-center gap-1 rounded px-2 py-1 text-[11px] capitalize ${t===C?"bg-blue-500/25 text-blue-200 ring-1 ring-blue-400/40":"text-slate-400 hover:bg-slate-800"}`,children:[C==="perspective"?p.jsx(hg,{className:"h-3 w-3"}):p.jsx(x_,{className:"h-3 w-3"}),p.jsx("span",{className:"hidden lg:inline",children:C})]},C))]}),p.jsxs("div",{className:"flex items-center gap-2",children:[p.jsxs("button",{type:"button",onClick:()=>m(()=>M?nt.releaseEstop():nt.triggerEstop("Operator Header E-Stop"),M?"Emergency stop released":"EMERGENCY STOP ENGAGED"),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${M?"animate-pulse border-rose-400 bg-rose-600 text-white shadow-[0_0_16px_rgba(244,63,94,0.6)]":"border-rose-500/40 bg-rose-500/15 text-rose-300 hover:bg-rose-500/25"}`,children:[p.jsx(Gh,{className:"h-3.5 w-3.5"}),p.jsx("span",{children:M?"RELEASE":"E-STOP"})]}),p.jsx("a",{href:"/",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"2D Graph"}),p.jsx("a",{href:"/wms",className:"hidden rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200 xl:inline",children:"WMS"})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $h="170",co={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ny=0,Xm=1,iy=2,Eg=1,wg=2,Ji=3,Fr=0,Gn=1,Zn=2,Or=0,uo=1,Ym=2,$m=3,qm=4,ry=5,ls=100,sy=101,oy=102,ay=103,ly=104,cy=200,uy=201,dy=202,hy=203,Zd=204,Jd=205,fy=206,py=207,my=208,gy=209,xy=210,vy=211,_y=212,yy=213,Sy=214,Qd=0,eh=1,th=2,po=3,nh=4,ih=5,rh=6,sh=7,bg=0,My=1,Ey=2,kr=0,wy=1,by=2,Ty=3,Tg=4,Ay=5,Cy=6,Ry=7,Ag=300,mo=301,go=302,oh=303,ah=304,bc=306,lh=1e3,us=1001,ch=1002,Ei=1003,Ny=1004,Ll=1005,Di=1006,pd=1007,ds=1008,sr=1009,Cg=1010,Rg=1011,va=1012,qh=1013,hs=1014,er=1015,wa=1016,Kh=1017,Zh=1018,xo=1020,Ng=35902,Pg=1021,Lg=1022,Mi=1023,Dg=1024,Ig=1025,ho=1026,vo=1027,Ug=1028,Jh=1029,Og=1030,Qh=1031,ef=1033,lc=33776,cc=33777,uc=33778,dc=33779,uh=35840,dh=35841,hh=35842,fh=35843,ph=36196,mh=37492,gh=37496,xh=37808,vh=37809,_h=37810,yh=37811,Sh=37812,Mh=37813,Eh=37814,wh=37815,bh=37816,Th=37817,Ah=37818,Ch=37819,Rh=37820,Nh=37821,hc=36492,Ph=36494,Lh=36495,kg=36283,Dh=36284,Ih=36285,Uh=36286,Py=3200,Ly=3201,Fg=0,Dy=1,Ir="",ai="srgb",So="srgb-linear",Tc="linear",Ut="srgb",js=7680,Km=519,Iy=512,Uy=513,Oy=514,zg=515,ky=516,Fy=517,zy=518,By=519,Oh=35044,Zm="300 es",tr=2e3,vc=2001;class gs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fc=Math.PI/180,kh=180/Math.PI;function ir(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function vn(s,e,t){return Math.max(e,Math.min(t,s))}function Hy(s,e){return(s%e+e)%e}function md(s,e,t){return(1-t)*s+t*e}function Li(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const jy={DEG2RAD:fc};class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,r,o,l,u,d,h,g){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,g)}set(e,t,r,o,l,u,d,h,g){const x=this.elements;return x[0]=e,x[1]=o,x[2]=d,x[3]=t,x[4]=l,x[5]=h,x[6]=r,x[7]=u,x[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],g=r[1],x=r[4],v=r[7],S=r[2],E=r[5],y=r[8],T=o[0],M=o[3],m=o[6],C=o[1],L=o[4],w=o[7],B=o[2],I=o[5],D=o[8];return l[0]=u*T+d*C+h*B,l[3]=u*M+d*L+h*I,l[6]=u*m+d*w+h*D,l[1]=g*T+x*C+v*B,l[4]=g*M+x*L+v*I,l[7]=g*m+x*w+v*D,l[2]=S*T+E*C+y*B,l[5]=S*M+E*L+y*I,l[8]=S*m+E*w+y*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],x=e[8];return t*u*x-t*d*g-r*l*x+r*d*h+o*l*g-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],x=e[8],v=x*u-d*g,S=d*h-x*l,E=g*l-u*h,y=t*v+r*S+o*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/y;return e[0]=v*T,e[1]=(o*g-x*r)*T,e[2]=(d*r-o*u)*T,e[3]=S*T,e[4]=(x*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=E*T,e[7]=(r*h-g*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,d){const h=Math.cos(l),g=Math.sin(l);return this.set(r*h,r*g,-r*(h*u+g*d)+u+e,-o*g,o*h,-o*(-g*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(gd.makeScale(e,t)),this}rotate(e){return this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new ft;function Bg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _c(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vy(){const s=_c("canvas");return s.style.display="block",s}const Jm={};function ca(s){s in Jm||(Jm[s]=!0,console.warn(s))}function Gy(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Wy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const At={enabled:!0,workingColorSpace:So,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=fo(s.r),s.g=fo(s.g),s.b=fo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ir?Tc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Qm=[.64,.33,.3,.6,.15,.06],e0=[.2126,.7152,.0722],t0=[.3127,.329],n0=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),i0=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At.define({[So]:{primaries:Qm,whitePoint:t0,transfer:Tc,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:Qm,whitePoint:t0,transfer:Ut,toXYZ:n0,fromXYZ:i0,luminanceCoefficients:e0,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}});let Vs;class Yy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=_c("canvas")),Vs.width=e.width,Vs.height=e.height;const r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=rr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(rr(t[r]/255)*255):t[r]=rr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $y=0;class Hg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(xd(o[u].image)):l.push(xd(o[u]))}else l=xd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function xd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qy=0;class In extends gs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,r=us,o=us,l=Di,u=ds,d=Mi,h=sr,g=In.DEFAULT_ANISOTROPY,x=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=ir(),this.name="",this.source=new Hg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ag)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lh:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lh:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Ag;In.DEFAULT_ANISOTROPY=1;class Jt{constructor(e=0,t=0,r=0,o=1){Jt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,g=h[0],x=h[4],v=h[8],S=h[1],E=h[5],y=h[9],T=h[2],M=h[6],m=h[10];if(Math.abs(x-S)<.01&&Math.abs(v-T)<.01&&Math.abs(y-M)<.01){if(Math.abs(x+S)<.1&&Math.abs(v+T)<.1&&Math.abs(y+M)<.1&&Math.abs(g+E+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(g+1)/2,w=(E+1)/2,B=(m+1)/2,I=(x+S)/4,D=(v+T)/4,F=(y+M)/4;return L>w&&L>B?L<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(L),o=I/r,l=D/r):w>B?w<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(w),r=I/o,l=F/o):B<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(B),r=D/l,o=F/l),this.set(r,o,l,t),this}let C=Math.sqrt((M-y)*(M-y)+(v-T)*(v-T)+(S-x)*(S-x));return Math.abs(C)<.001&&(C=1),this.x=(M-y)/C,this.y=(v-T)/C,this.z=(S-x)/C,this.w=Math.acos((g+E+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ky extends gs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new In(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends Ky{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class jg extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zy extends In{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,d){let h=r[o+0],g=r[o+1],x=r[o+2],v=r[o+3];const S=l[u+0],E=l[u+1],y=l[u+2],T=l[u+3];if(d===0){e[t+0]=h,e[t+1]=g,e[t+2]=x,e[t+3]=v;return}if(d===1){e[t+0]=S,e[t+1]=E,e[t+2]=y,e[t+3]=T;return}if(v!==T||h!==S||g!==E||x!==y){let M=1-d;const m=h*S+g*E+x*y+v*T,C=m>=0?1:-1,L=1-m*m;if(L>Number.EPSILON){const B=Math.sqrt(L),I=Math.atan2(B,m*C);M=Math.sin(M*I)/B,d=Math.sin(d*I)/B}const w=d*C;if(h=h*M+S*w,g=g*M+E*w,x=x*M+y*w,v=v*M+T*w,M===1-d){const B=1/Math.sqrt(h*h+g*g+x*x+v*v);h*=B,g*=B,x*=B,v*=B}}e[t]=h,e[t+1]=g,e[t+2]=x,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,l,u){const d=r[o],h=r[o+1],g=r[o+2],x=r[o+3],v=l[u],S=l[u+1],E=l[u+2],y=l[u+3];return e[t]=d*y+x*v+h*E-g*S,e[t+1]=h*y+x*S+g*v-d*E,e[t+2]=g*y+x*E+d*S-h*v,e[t+3]=x*y-d*v-h*S-g*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,g=d(r/2),x=d(o/2),v=d(l/2),S=h(r/2),E=h(o/2),y=h(l/2);switch(u){case"XYZ":this._x=S*x*v+g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v-S*E*y;break;case"YXZ":this._x=S*x*v+g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v+S*E*y;break;case"ZXY":this._x=S*x*v-g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v-S*E*y;break;case"ZYX":this._x=S*x*v-g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v+S*E*y;break;case"YZX":this._x=S*x*v+g*E*y,this._y=g*E*v+S*x*y,this._z=g*x*y-S*E*v,this._w=g*x*v-S*E*y;break;case"XZY":this._x=S*x*v-g*E*y,this._y=g*E*v-S*x*y,this._z=g*x*y+S*E*v,this._w=g*x*v+S*E*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],g=t[2],x=t[6],v=t[10],S=r+d+v;if(S>0){const E=.5/Math.sqrt(S+1);this._w=.25/E,this._x=(x-h)*E,this._y=(l-g)*E,this._z=(u-o)*E}else if(r>d&&r>v){const E=2*Math.sqrt(1+r-d-v);this._w=(x-h)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+g)/E}else if(d>v){const E=2*Math.sqrt(1+d-r-v);this._w=(l-g)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(h+x)/E}else{const E=2*Math.sqrt(1+v-r-d);this._w=(u-o)/E,this._x=(l+g)/E,this._y=(h+x)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,g=t._z,x=t._w;return this._x=r*x+u*d+o*g-l*h,this._y=o*x+u*h+l*d-r*g,this._z=l*x+u*g+r*h-o*d,this._w=u*x-r*d-o*h-l*g,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+o*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=o,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const E=1-t;return this._w=E*u+t*this._w,this._x=E*r+t*this._x,this._y=E*o+t*this._y,this._z=E*l+t*this._z,this.normalize(),this}const g=Math.sqrt(h),x=Math.atan2(g,d),v=Math.sin((1-t)*x)/g,S=Math.sin(t*x)/g;return this._w=u*v+this._w*S,this._x=r*v+this._x*S,this._y=o*v+this._y*S,this._z=l*v+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,t=0,r=0){V.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,g=2*(u*o-d*r),x=2*(d*t-l*o),v=2*(l*r-u*t);return this.x=t+h*g+u*v-d*x,this.y=r+h*x+d*g-l*v,this.z=o+h*v+l*x-u*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-r*h,this.z=r*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(vn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vd=new V,r0=new ps;class ba{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,_i):_i.fromBufferAttribute(l,u),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Dl.copy(r.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),Il.subVectors(this.max,ta),Gs.subVectors(e.a,ta),Ws.subVectors(e.b,ta),Xs.subVectors(e.c,ta),Ar.subVectors(Ws,Gs),Cr.subVectors(Xs,Ws),ts.subVectors(Gs,Xs);let t=[0,-Ar.z,Ar.y,0,-Cr.z,Cr.y,0,-ts.z,ts.y,Ar.z,0,-Ar.x,Cr.z,0,-Cr.x,ts.z,0,-ts.x,-Ar.y,Ar.x,0,-Cr.y,Cr.x,0,-ts.y,ts.x,0];return!_d(t,Gs,Ws,Xs,Il)||(t=[1,0,0,0,1,0,0,0,1],!_d(t,Gs,Ws,Xs,Il))?!1:(Ul.crossVectors(Ar,Cr),t=[Ul.x,Ul.y,Ul.z],_d(t,Gs,Ws,Xs,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yi=[new V,new V,new V,new V,new V,new V,new V,new V],_i=new V,Dl=new ba,Gs=new V,Ws=new V,Xs=new V,Ar=new V,Cr=new V,ts=new V,ta=new V,Il=new V,Ul=new V,ns=new V;function _d(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ns.fromArray(s,l);const d=o.x*Math.abs(ns.x)+o.y*Math.abs(ns.y)+o.z*Math.abs(ns.z),h=e.dot(ns),g=t.dot(ns),x=r.dot(ns);if(Math.max(-Math.max(h,g,x),Math.min(h,g,x))>d)return!1}return!0}const Jy=new ba,na=new V,yd=new V;class Ac{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Jy.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);const t=na.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(na,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(yd)),this.expandByPoint(na.copy(e.center).sub(yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new V,Sd=new V,Ol=new V,Rr=new V,Md=new V,kl=new V,Ed=new V;class Cc{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Sd.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Rr.copy(this.origin).sub(Sd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Ol),d=Rr.dot(this.direction),h=-Rr.dot(Ol),g=Rr.lengthSq(),x=Math.abs(1-u*u);let v,S,E,y;if(x>0)if(v=u*h-d,S=u*d-h,y=l*x,v>=0)if(S>=-y)if(S<=y){const T=1/x;v*=T,S*=T,E=v*(v+u*S+2*d)+S*(u*v+S+2*h)+g}else S=l,v=Math.max(0,-(u*S+d)),E=-v*v+S*(S+2*h)+g;else S=-l,v=Math.max(0,-(u*S+d)),E=-v*v+S*(S+2*h)+g;else S<=-y?(v=Math.max(0,-(-u*l+d)),S=v>0?-l:Math.min(Math.max(-l,-h),l),E=-v*v+S*(S+2*h)+g):S<=y?(v=0,S=Math.min(Math.max(-l,-h),l),E=S*(S+2*h)+g):(v=Math.max(0,-(u*l+d)),S=v>0?l:Math.min(Math.max(-l,-h),l),E=-v*v+S*(S+2*h)+g);else S=u>0?-l:l,v=Math.max(0,-(u*S+d)),E=-v*v+S*(S+2*h)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(Sd).addScaledVector(Ol,S),E}intersectSphere(e,t){$i.subVectors(e.center,this.origin);const r=$i.dot(this.direction),o=$i.dot($i)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,d,h;const g=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),x>=0?(l=(e.min.y-S.y)*x,u=(e.max.y-S.y)*x):(l=(e.max.y-S.y)*x,u=(e.min.y-S.y)*x),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),v>=0?(d=(e.min.z-S.z)*v,h=(e.max.z-S.z)*v):(d=(e.max.z-S.z)*v,h=(e.min.z-S.z)*v),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,r,o,l){Md.subVectors(t,e),kl.subVectors(r,e),Ed.crossVectors(Md,kl);let u=this.direction.dot(Ed),d;if(u>0){if(o)return null;d=1}else if(u<0)d=-1,u=-u;else return null;Rr.subVectors(this.origin,e);const h=d*this.direction.dot(kl.crossVectors(Rr,kl));if(h<0)return null;const g=d*this.direction.dot(Md.cross(Rr));if(g<0||h+g>u)return null;const x=-d*Rr.dot(Ed);return x<0?null:this.at(x/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,r,o,l,u,d,h,g,x,v,S,E,y,T,M){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,d,h,g,x,v,S,E,y,T,M)}set(e,t,r,o,l,u,d,h,g,x,v,S,E,y,T,M){const m=this.elements;return m[0]=e,m[4]=t,m[8]=r,m[12]=o,m[1]=l,m[5]=u,m[9]=d,m[13]=h,m[2]=g,m[6]=x,m[10]=v,m[14]=S,m[3]=E,m[7]=y,m[11]=T,m[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),l=1/Ys.setFromMatrixColumn(e,1).length(),u=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(o),g=Math.sin(o),x=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const S=u*x,E=u*v,y=d*x,T=d*v;t[0]=h*x,t[4]=-h*v,t[8]=g,t[1]=E+y*g,t[5]=S-T*g,t[9]=-d*h,t[2]=T-S*g,t[6]=y+E*g,t[10]=u*h}else if(e.order==="YXZ"){const S=h*x,E=h*v,y=g*x,T=g*v;t[0]=S+T*d,t[4]=y*d-E,t[8]=u*g,t[1]=u*v,t[5]=u*x,t[9]=-d,t[2]=E*d-y,t[6]=T+S*d,t[10]=u*h}else if(e.order==="ZXY"){const S=h*x,E=h*v,y=g*x,T=g*v;t[0]=S-T*d,t[4]=-u*v,t[8]=y+E*d,t[1]=E+y*d,t[5]=u*x,t[9]=T-S*d,t[2]=-u*g,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const S=u*x,E=u*v,y=d*x,T=d*v;t[0]=h*x,t[4]=y*g-E,t[8]=S*g+T,t[1]=h*v,t[5]=T*g+S,t[9]=E*g-y,t[2]=-g,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const S=u*h,E=u*g,y=d*h,T=d*g;t[0]=h*x,t[4]=T-S*v,t[8]=y*v+E,t[1]=v,t[5]=u*x,t[9]=-d*x,t[2]=-g*x,t[6]=E*v+y,t[10]=S-T*v}else if(e.order==="XZY"){const S=u*h,E=u*g,y=d*h,T=d*g;t[0]=h*x,t[4]=-v,t[8]=g*x,t[1]=S*v+T,t[5]=u*x,t[9]=E*v-y,t[2]=y*v-E,t[6]=d*x,t[10]=T*v+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qy,e,e1)}lookAt(e,t,r){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Nr.crossVectors(r,qn),Nr.lengthSq()===0&&(Math.abs(r.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Nr.crossVectors(r,qn)),Nr.normalize(),Fl.crossVectors(qn,Nr),o[0]=Nr.x,o[4]=Fl.x,o[8]=qn.x,o[1]=Nr.y,o[5]=Fl.y,o[9]=qn.y,o[2]=Nr.z,o[6]=Fl.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],g=r[12],x=r[1],v=r[5],S=r[9],E=r[13],y=r[2],T=r[6],M=r[10],m=r[14],C=r[3],L=r[7],w=r[11],B=r[15],I=o[0],D=o[4],F=o[8],R=o[12],b=o[1],k=o[5],J=o[9],$=o[13],oe=o[2],ae=o[6],ie=o[10],de=o[14],j=o[3],he=o[7],le=o[11],z=o[15];return l[0]=u*I+d*b+h*oe+g*j,l[4]=u*D+d*k+h*ae+g*he,l[8]=u*F+d*J+h*ie+g*le,l[12]=u*R+d*$+h*de+g*z,l[1]=x*I+v*b+S*oe+E*j,l[5]=x*D+v*k+S*ae+E*he,l[9]=x*F+v*J+S*ie+E*le,l[13]=x*R+v*$+S*de+E*z,l[2]=y*I+T*b+M*oe+m*j,l[6]=y*D+T*k+M*ae+m*he,l[10]=y*F+T*J+M*ie+m*le,l[14]=y*R+T*$+M*de+m*z,l[3]=C*I+L*b+w*oe+B*j,l[7]=C*D+L*k+w*ae+B*he,l[11]=C*F+L*J+w*ie+B*le,l[15]=C*R+L*$+w*de+B*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],g=e[13],x=e[2],v=e[6],S=e[10],E=e[14],y=e[3],T=e[7],M=e[11],m=e[15];return y*(+l*h*v-o*g*v-l*d*S+r*g*S+o*d*E-r*h*E)+T*(+t*h*E-t*g*S+l*u*S-o*u*E+o*g*x-l*h*x)+M*(+t*g*v-t*d*E-l*u*v+r*u*E+l*d*x-r*g*x)+m*(-o*d*x-t*h*v+t*d*S+o*u*v-r*u*S+r*h*x)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],g=e[7],x=e[8],v=e[9],S=e[10],E=e[11],y=e[12],T=e[13],M=e[14],m=e[15],C=v*M*g-T*S*g+T*h*E-d*M*E-v*h*m+d*S*m,L=y*S*g-x*M*g-y*h*E+u*M*E+x*h*m-u*S*m,w=x*T*g-y*v*g+y*d*E-u*T*E-x*d*m+u*v*m,B=y*v*h-x*T*h-y*d*S+u*T*S+x*d*M-u*v*M,I=t*C+r*L+o*w+l*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return e[0]=C*D,e[1]=(T*S*l-v*M*l-T*o*E+r*M*E+v*o*m-r*S*m)*D,e[2]=(d*M*l-T*h*l+T*o*g-r*M*g-d*o*m+r*h*m)*D,e[3]=(v*h*l-d*S*l-v*o*g+r*S*g+d*o*E-r*h*E)*D,e[4]=L*D,e[5]=(x*M*l-y*S*l+y*o*E-t*M*E-x*o*m+t*S*m)*D,e[6]=(y*h*l-u*M*l-y*o*g+t*M*g+u*o*m-t*h*m)*D,e[7]=(u*S*l-x*h*l+x*o*g-t*S*g-u*o*E+t*h*E)*D,e[8]=w*D,e[9]=(y*v*l-x*T*l-y*r*E+t*T*E+x*r*m-t*v*m)*D,e[10]=(u*T*l-y*d*l+y*r*g-t*T*g-u*r*m+t*d*m)*D,e[11]=(x*d*l-u*v*l-x*r*g+t*v*g+u*r*E-t*d*E)*D,e[12]=B*D,e[13]=(x*T*o-y*v*o+y*r*S-t*T*S-x*r*M+t*v*M)*D,e[14]=(y*d*o-u*T*o-y*r*h+t*T*h+u*r*M-t*d*M)*D,e[15]=(u*v*o-x*d*o+x*r*h-t*v*h-u*r*S+t*d*S)*D,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,g=l*u,x=l*d;return this.set(g*u+r,g*d-o*h,g*h+o*d,0,g*d+o*h,x*d+r,x*h-o*u,0,g*h-o*d,x*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,g=l+l,x=u+u,v=d+d,S=l*g,E=l*x,y=l*v,T=u*x,M=u*v,m=d*v,C=h*g,L=h*x,w=h*v,B=r.x,I=r.y,D=r.z;return o[0]=(1-(T+m))*B,o[1]=(E+w)*B,o[2]=(y-L)*B,o[3]=0,o[4]=(E-w)*I,o[5]=(1-(S+m))*I,o[6]=(M+C)*I,o[7]=0,o[8]=(y+L)*D,o[9]=(M-C)*D,o[10]=(1-(S+T))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=Ys.set(o[0],o[1],o[2]).length();const u=Ys.set(o[4],o[5],o[6]).length(),d=Ys.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],yi.copy(this);const g=1/l,x=1/u,v=1/d;return yi.elements[0]*=g,yi.elements[1]*=g,yi.elements[2]*=g,yi.elements[4]*=x,yi.elements[5]*=x,yi.elements[6]*=x,yi.elements[8]*=v,yi.elements[9]*=v,yi.elements[10]*=v,t.setFromRotationMatrix(yi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,o,l,u,d=tr){const h=this.elements,g=2*l/(t-e),x=2*l/(r-o),v=(t+e)/(t-e),S=(r+o)/(r-o);let E,y;if(d===tr)E=-(u+l)/(u-l),y=-2*u*l/(u-l);else if(d===vc)E=-u/(u-l),y=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=g,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=x,h[9]=S,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,d=tr){const h=this.elements,g=1/(t-e),x=1/(r-o),v=1/(u-l),S=(t+e)*g,E=(r+o)*x;let y,T;if(d===tr)y=(u+l)*v,T=-2*v;else if(d===vc)y=l*v,T=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*g,h[4]=0,h[8]=0,h[12]=-S,h[1]=0,h[5]=2*x,h[9]=0,h[13]=-E,h[2]=0,h[6]=0,h[10]=T,h[14]=-y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ys=new V,yi=new Bt,Qy=new V(0,0,0),e1=new V(1,1,1),Nr=new V,Fl=new V,qn=new V,s0=new Bt,o0=new ps;class Ii{constructor(e=0,t=0,r=0,o=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],g=o[5],x=o[9],v=o[2],S=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-x,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(d,E),this._z=Math.atan2(h,g)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(vn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-v,E),this._z=Math.atan2(-u,g)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-vn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(S,E),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,g));break;case"YZX":this._z=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,g),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,E));break;case"XZY":this._z=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-x,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return s0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let t1=0;const a0=new V,$s=new ps,qi=new Bt,zl=new V,ia=new V,n1=new V,i1=new ps,l0=new V(1,0,0),c0=new V(0,1,0),u0=new V(0,0,1),d0={type:"added"},r1={type:"removed"},qs={type:"childadded",child:null},wd={type:"childremoved",child:null};class cn extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const e=new V,t=new Ii,r=new ps,o=new V(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new ft}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,t){return a0.copy(e).applyQuaternion(this.quaternion),this.position.add(a0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?zl.copy(e):zl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ia,zl,this.up):qi.lookAt(zl,ia,this.up),this.quaternion.setFromRotationMatrix(qi),o&&(qi.extractRotation(o.matrixWorld),$s.setFromRotationMatrix(qi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r1),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,n1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,i1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let g=0,x=h.length;g<x;g++){const v=h[g];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,g=this.material.length;h<g;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),g=u(e.textures),x=u(e.images),v=u(e.shapes),S=u(e.skeletons),E=u(e.animations),y=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),g.length>0&&(r.textures=g),x.length>0&&(r.images=x),v.length>0&&(r.shapes=v),S.length>0&&(r.skeletons=S),E.length>0&&(r.animations=E),y.length>0&&(r.nodes=y)}return r.object=o,r;function u(d){const h=[];for(const g in d){const x=d[g];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}cn.DEFAULT_UP=new V(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Si=new V,Ki=new V,bd=new V,Zi=new V,Ks=new V,Zs=new V,h0=new V,Td=new V,Ad=new V,Cd=new V,Rd=new Jt,Nd=new Jt,Pd=new Jt;class ci{constructor(e=new V,t=new V,r=new V){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Si.subVectors(e,t),o.cross(Si);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Si.subVectors(o,t),Ki.subVectors(r,t),bd.subVectors(e,t);const u=Si.dot(Si),d=Si.dot(Ki),h=Si.dot(bd),g=Ki.dot(Ki),x=Ki.dot(bd),v=u*g-d*d;if(v===0)return l.set(0,0,0),null;const S=1/v,E=(g*h-d*x)*S,y=(u*x-d*h)*S;return l.set(1-E-y,y,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,u,d,h){return this.getBarycoord(e,t,r,o,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Zi.x),h.addScaledVector(u,Zi.y),h.addScaledVector(d,Zi.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Rd.setScalar(0),Nd.setScalar(0),Pd.setScalar(0),Rd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,r),Pd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Rd,l.x),u.addScaledVector(Nd,l.y),u.addScaledVector(Pd,l.z),u}static isFrontFacing(e,t,r,o){return Si.subVectors(r,t),Ki.subVectors(e,t),Si.cross(Ki).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Si.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return ci.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,d;Ks.subVectors(o,r),Zs.subVectors(l,r),Td.subVectors(e,r);const h=Ks.dot(Td),g=Zs.dot(Td);if(h<=0&&g<=0)return t.copy(r);Ad.subVectors(e,o);const x=Ks.dot(Ad),v=Zs.dot(Ad);if(x>=0&&v<=x)return t.copy(o);const S=h*v-x*g;if(S<=0&&h>=0&&x<=0)return u=h/(h-x),t.copy(r).addScaledVector(Ks,u);Cd.subVectors(e,l);const E=Ks.dot(Cd),y=Zs.dot(Cd);if(y>=0&&E<=y)return t.copy(l);const T=E*g-h*y;if(T<=0&&g>=0&&y<=0)return d=g/(g-y),t.copy(r).addScaledVector(Zs,d);const M=x*y-E*v;if(M<=0&&v-x>=0&&E-y>=0)return h0.subVectors(l,o),d=(v-x)/(v-x+(E-y)),t.copy(o).addScaledVector(h0,d);const m=1/(M+T+S);return u=T*m,d=S*m,t.copy(r).addScaledVector(Ks,u).addScaledVector(Zs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function Ld(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class _t{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=r,At.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=At.workingColorSpace){if(e=Hy(e,1),t=vn(t,0,1),r=vn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Ld(u,l,e+1/3),this.g=Ld(u,l,e),this.b=Ld(u,l,e-1/3)}return At.toWorkingColorSpace(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=Vg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=fo(e.r),this.g=fo(e.g),this.b=fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return At.fromWorkingColorSpace(Tn.copy(this),e),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(Tn.copy(this),t);const r=Tn.r,o=Tn.g,l=Tn.b,u=Math.max(r,o,l),d=Math.min(r,o,l);let h,g;const x=(d+u)/2;if(d===u)h=0,g=0;else{const v=u-d;switch(g=x<=.5?v/(u+d):v/(2-u-d),u){case r:h=(o-l)/v+(o<l?6:0);break;case o:h=(l-r)/v+2;break;case l:h=(r-o)/v+4;break}h/=6}return e.h=h,e.s=g,e.l=x,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=ai){At.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,r=Tn.g,o=Tn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Bl);const r=md(Pr.h,Bl.h,t),o=md(Pr.s,Bl.s,t),l=md(Pr.l,Bl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new _t;_t.NAMES=Vg;let s1=0;class xs extends gs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ir(),this.name="",this.blending=uo,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zd,this.blendDst=Jd,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(r.blending=this.blending),this.side!==Fr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Zd&&(r.blendSrc=this.blendSrc),this.blendDst!==Jd&&(r.blendDst=this.blendDst),this.blendEquation!==ls&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Km&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(r.stencilFail=this.stencilFail),this.stencilZFail!==js&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nr extends xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=bg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tn=new V,Hl=new Re;class wi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Oh,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array),l=Ot(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}}class Gg extends wi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Wg extends wi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class nn extends wi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let o1=0;const oi=new Bt,Dd=new cn,Js=new V,Kn=new ba,ra=new ba,mn=new V;class An extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bg(e)?Wg:Gg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ft().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,r){return oi.makeTranslation(e,t,r),this.applyMatrix4(oi),this}scale(e,t,r){return oi.makeScale(e,t,r),this.applyMatrix4(oi),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new nn(r,3))}else{for(let r=0,o=t.count;r<o;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ac);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];ra.setFromBufferAttribute(d),this.morphTargetsRelative?(mn.addVectors(Kn.min,ra.min),Kn.expandByPoint(mn),mn.addVectors(Kn.max,ra.max),Kn.expandByPoint(mn)):(Kn.expandByPoint(ra.min),Kn.expandByPoint(ra.max))}Kn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)mn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(mn));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let g=0,x=d.count;g<x;g++)mn.fromBufferAttribute(d,g),h&&(Js.fromBufferAttribute(e,g),mn.add(Js)),o=Math.max(o,r.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let F=0;F<r.count;F++)d[F]=new V,h[F]=new V;const g=new V,x=new V,v=new V,S=new Re,E=new Re,y=new Re,T=new V,M=new V;function m(F,R,b){g.fromBufferAttribute(r,F),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,b),S.fromBufferAttribute(l,F),E.fromBufferAttribute(l,R),y.fromBufferAttribute(l,b),x.sub(g),v.sub(g),E.sub(S),y.sub(S);const k=1/(E.x*y.y-y.x*E.y);isFinite(k)&&(T.copy(x).multiplyScalar(y.y).addScaledVector(v,-E.y).multiplyScalar(k),M.copy(v).multiplyScalar(E.x).addScaledVector(x,-y.x).multiplyScalar(k),d[F].add(T),d[R].add(T),d[b].add(T),h[F].add(M),h[R].add(M),h[b].add(M))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,R=C.length;F<R;++F){const b=C[F],k=b.start,J=b.count;for(let $=k,oe=k+J;$<oe;$+=3)m(e.getX($+0),e.getX($+1),e.getX($+2))}const L=new V,w=new V,B=new V,I=new V;function D(F){B.fromBufferAttribute(o,F),I.copy(B);const R=d[F];L.copy(R),L.sub(B.multiplyScalar(B.dot(R))).normalize(),w.crossVectors(I,R);const k=w.dot(h[F])<0?-1:1;u.setXYZW(F,L.x,L.y,L.z,k)}for(let F=0,R=C.length;F<R;++F){const b=C[F],k=b.start,J=b.count;for(let $=k,oe=k+J;$<oe;$+=3)D(e.getX($+0)),D(e.getX($+1)),D(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new wi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let S=0,E=r.count;S<E;S++)r.setXYZ(S,0,0,0);const o=new V,l=new V,u=new V,d=new V,h=new V,g=new V,x=new V,v=new V;if(e)for(let S=0,E=e.count;S<E;S+=3){const y=e.getX(S+0),T=e.getX(S+1),M=e.getX(S+2);o.fromBufferAttribute(t,y),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,M),x.subVectors(u,l),v.subVectors(o,l),x.cross(v),d.fromBufferAttribute(r,y),h.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),d.add(x),h.add(x),g.add(x),r.setXYZ(y,d.x,d.y,d.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(M,g.x,g.y,g.z)}else for(let S=0,E=t.count;S<E;S+=3)o.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),u.fromBufferAttribute(t,S+2),x.subVectors(u,l),v.subVectors(o,l),x.cross(v),r.setXYZ(S+0,x.x,x.y,x.z),r.setXYZ(S+1,x.x,x.y,x.z),r.setXYZ(S+2,x.x,x.y,x.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(d,h){const g=d.array,x=d.itemSize,v=d.normalized,S=new g.constructor(h.length*x);let E=0,y=0;for(let T=0,M=h.length;T<M;T++){d.isInterleavedBufferAttribute?E=h[T]*d.data.stride+d.offset:E=h[T]*x;for(let m=0;m<x;m++)S[y++]=g[E++]}return new wi(S,x,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],g=e(h,r);t.setAttribute(d,g)}const l=this.morphAttributes;for(const d in l){const h=[],g=l[d];for(let x=0,v=g.length;x<v;x++){const S=g[x],E=e(S,r);h.push(E)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const g=u[d];t.addGroup(g.start,g.count,g.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const g in h)h[g]!==void 0&&(e[g]=h[g]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const g=r[h];e.data.attributes[h]=g.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const g=this.morphAttributes[h],x=[];for(let v=0,S=g.length;v<S;v++){const E=g[v];x.push(E.toJSON(e.data))}x.length>0&&(o[h]=x,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const g in o){const x=o[g];this.setAttribute(g,x.clone(t))}const l=e.morphAttributes;for(const g in l){const x=[],v=l[g];for(let S=0,E=v.length;S<E;S++)x.push(v[S].clone(t));this.morphAttributes[g]=x}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let g=0,x=u.length;g<x;g++){const v=u[g];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const f0=new Bt,is=new Cc,jl=new Ac,p0=new V,Vl=new V,Gl=new V,Wl=new V,Id=new V,Xl=new V,m0=new V,Yl=new V;class gt extends cn{constructor(e=new An,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const d=this.morphTargetInfluences;if(l&&d){Xl.set(0,0,0);for(let h=0,g=l.length;h<g;h++){const x=d[h],v=l[h];x!==0&&(Id.fromBufferAttribute(v,e),u?Xl.addScaledVector(Id,x):Xl.addScaledVector(Id.sub(t),x))}t.add(Xl)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),jl.copy(r.boundingSphere),jl.applyMatrix4(l),is.copy(e.ray).recast(e.near),!(jl.containsPoint(is.origin)===!1&&(is.intersectSphere(jl,p0)===null||is.origin.distanceToSquared(p0)>(e.far-e.near)**2))&&(f0.copy(l).invert(),is.copy(e.ray).applyMatrix4(f0),!(r.boundingBox!==null&&is.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,g=l.attributes.uv,x=l.attributes.uv1,v=l.attributes.normal,S=l.groups,E=l.drawRange;if(d!==null)if(Array.isArray(u))for(let y=0,T=S.length;y<T;y++){const M=S[y],m=u[M.materialIndex],C=Math.max(M.start,E.start),L=Math.min(d.count,Math.min(M.start+M.count,E.start+E.count));for(let w=C,B=L;w<B;w+=3){const I=d.getX(w),D=d.getX(w+1),F=d.getX(w+2);o=$l(this,m,e,r,g,x,v,I,D,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const y=Math.max(0,E.start),T=Math.min(d.count,E.start+E.count);for(let M=y,m=T;M<m;M+=3){const C=d.getX(M),L=d.getX(M+1),w=d.getX(M+2);o=$l(this,u,e,r,g,x,v,C,L,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let y=0,T=S.length;y<T;y++){const M=S[y],m=u[M.materialIndex],C=Math.max(M.start,E.start),L=Math.min(h.count,Math.min(M.start+M.count,E.start+E.count));for(let w=C,B=L;w<B;w+=3){const I=w,D=w+1,F=w+2;o=$l(this,m,e,r,g,x,v,I,D,F),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,t.push(o))}}else{const y=Math.max(0,E.start),T=Math.min(h.count,E.start+E.count);for(let M=y,m=T;M<m;M+=3){const C=M,L=M+1,w=M+2;o=$l(this,u,e,r,g,x,v,C,L,w),o&&(o.faceIndex=Math.floor(M/3),t.push(o))}}}}function a1(s,e,t,r,o,l,u,d){let h;if(e.side===Gn?h=r.intersectTriangle(u,l,o,!0,d):h=r.intersectTriangle(o,l,u,e.side===Fr,d),h===null)return null;Yl.copy(d),Yl.applyMatrix4(s.matrixWorld);const g=t.ray.origin.distanceTo(Yl);return g<t.near||g>t.far?null:{distance:g,point:Yl.clone(),object:s}}function $l(s,e,t,r,o,l,u,d,h,g){s.getVertexPosition(d,Vl),s.getVertexPosition(h,Gl),s.getVertexPosition(g,Wl);const x=a1(s,e,t,r,Vl,Gl,Wl,m0);if(x){const v=new V;ci.getBarycoord(m0,Vl,Gl,Wl,v),o&&(x.uv=ci.getInterpolatedAttribute(o,d,h,g,v,new Re)),l&&(x.uv1=ci.getInterpolatedAttribute(l,d,h,g,v,new Re)),u&&(x.normal=ci.getInterpolatedAttribute(u,d,h,g,v,new V),x.normal.dot(r.direction)>0&&x.normal.multiplyScalar(-1));const S={a:d,b:h,c:g,normal:new V,materialIndex:0};ci.getNormal(Vl,Gl,Wl,S.normal),x.face=S,x.barycoord=v}return x}class Gt extends An{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],g=[],x=[],v=[];let S=0,E=0;y("z","y","x",-1,-1,r,t,e,u,l,0),y("z","y","x",1,-1,r,t,-e,u,l,1),y("x","z","y",1,1,e,r,t,o,u,2),y("x","z","y",1,-1,e,r,-t,o,u,3),y("x","y","z",1,-1,e,t,r,o,l,4),y("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(v,2));function y(T,M,m,C,L,w,B,I,D,F,R){const b=w/D,k=B/F,J=w/2,$=B/2,oe=I/2,ae=D+1,ie=F+1;let de=0,j=0;const he=new V;for(let le=0;le<ie;le++){const z=le*k-$;for(let se=0;se<ae;se++){const Ne=se*b-J;he[T]=Ne*C,he[M]=z*L,he[m]=oe,g.push(he.x,he.y,he.z),he[T]=0,he[M]=0,he[m]=I>0?1:-1,x.push(he.x,he.y,he.z),v.push(se/D),v.push(1-le/F),de+=1}}for(let le=0;le<F;le++)for(let z=0;z<D;z++){const se=S+z+ae*le,Ne=S+z+ae*(le+1),Z=S+(z+1)+ae*(le+1),ue=S+(z+1)+ae*le;h.push(se,Ne,ue),h.push(Ne,Z,ue),j+=6}d.addGroup(E,j,R),E+=j,S+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Dn(s){const e={};for(let t=0;t<s.length;t++){const r=_o(s[t]);for(const o in r)e[o]=r[o]}return e}function l1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Xg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const c1={clone:_o,merge:Dn};var u1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zr extends xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u1,this.fragmentShader=d1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=l1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Yg extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Lr=new V,g0=new Re,x0=new Re;class li extends Yg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kh*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z),Lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Lr.x,Lr.y).multiplyScalar(-e/Lr.z)}getViewSize(e,t){return this.getViewBounds(e,g0,x0),t.subVectors(x0,g0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fc*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,g=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/g,o*=u.width/h,r*=u.height/g}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qs=-90,eo=1;class h1 extends cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new li(Qs,eo,e,t);o.layers=this.layers,this.add(o);const l=new li(Qs,eo,e,t);l.layers=this.layers,this.add(l);const u=new li(Qs,eo,e,t);u.layers=this.layers,this.add(u);const d=new li(Qs,eo,e,t);d.layers=this.layers,this.add(d);const h=new li(Qs,eo,e,t);h.layers=this.layers,this.add(h);const g=new li(Qs,eo,e,t);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,d,h]=t;for(const g of t)this.remove(g);if(e===tr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===vc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of t)this.add(g),g.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,g,x]=this.children,v=e.getRenderTarget(),S=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,u),e.setRenderTarget(r,2,o),e.render(t,d),e.setRenderTarget(r,3,o),e.render(t,h),e.setRenderTarget(r,4,o),e.render(t,g),r.texture.generateMipmaps=T,e.setRenderTarget(r,5,o),e.render(t,x),e.setRenderTarget(v,S,E),e.xr.enabled=y,r.texture.needsPMREMUpdate=!0}}class $g extends In{constructor(e,t,r,o,l,u,d,h,g,x){e=e!==void 0?e:[],t=t!==void 0?t:mo,super(e,t,r,o,l,u,d,h,g,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class f1 extends fs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new $g(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Gt(5,5,5),l=new zr({name:"CubemapFromEquirect",uniforms:_o(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Gn,blending:Or});l.uniforms.tEquirect.value=t;const u=new gt(o,l),d=t.minFilter;return t.minFilter===ds&&(t.minFilter=Di),new h1(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Ud=new V,p1=new V,m1=new ft;class Dr{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Ud.subVectors(r,t).cross(p1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Ud),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||m1.getNormalMatrix(e),o=this.coplanarPoint(Ud).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Ac,ql=new V;class nf{constructor(e=new Dr,t=new Dr,r=new Dr,o=new Dr,l=new Dr,u=new Dr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=tr){const r=this.planes,o=e.elements,l=o[0],u=o[1],d=o[2],h=o[3],g=o[4],x=o[5],v=o[6],S=o[7],E=o[8],y=o[9],T=o[10],M=o[11],m=o[12],C=o[13],L=o[14],w=o[15];if(r[0].setComponents(h-l,S-g,M-E,w-m).normalize(),r[1].setComponents(h+l,S+g,M+E,w+m).normalize(),r[2].setComponents(h+u,S+x,M+y,w+C).normalize(),r[3].setComponents(h-u,S-x,M-y,w-C).normalize(),r[4].setComponents(h-d,S-v,M-T,w-L).normalize(),t===tr)r[5].setComponents(h+d,S+v,M+T,w+L).normalize();else if(t===vc)r[5].setComponents(d,v,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(ql.x=o.normal.x>0?e.max.x:e.min.x,ql.y=o.normal.y>0?e.max.y:e.min.y,ql.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qg(){let s=null,e=!1,t=null,r=null;function o(l,u){t(l,u),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function g1(s){const e=new WeakMap;function t(d,h){const g=d.array,x=d.usage,v=g.byteLength,S=s.createBuffer();s.bindBuffer(h,S),s.bufferData(h,g,x),d.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?E=s.HALF_FLOAT:E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,h,g){const x=h.array,v=h.updateRanges;if(s.bindBuffer(g,d),v.length===0)s.bufferSubData(g,0,x);else{v.sort((E,y)=>E.start-y.start);let S=0;for(let E=1;E<v.length;E++){const y=v[S],T=v[E];T.start<=y.start+y.count+1?y.count=Math.max(y.count,T.start+T.count-y.start):(++S,v[S]=T)}v.length=S+1;for(let E=0,y=v.length;E<y;E++){const T=v[E];s.bufferSubData(g,T.start*x.BYTES_PER_ELEMENT,x,T.start,T.count)}h.clearUpdateRanges()}h.onUploadCallback()}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,t(d,h));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,h),g.version=d.version}}return{get:o,remove:l,update:u}}class Br extends An{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(o),g=d+1,x=h+1,v=e/d,S=t/h,E=[],y=[],T=[],M=[];for(let m=0;m<x;m++){const C=m*S-u;for(let L=0;L<g;L++){const w=L*v-l;y.push(w,-C,0),T.push(0,0,1),M.push(L/d),M.push(1-m/h)}}for(let m=0;m<h;m++)for(let C=0;C<d;C++){const L=C+g*m,w=C+g*(m+1),B=C+1+g*(m+1),I=C+1+g*m;E.push(L,w,I),E.push(w,B,I)}this.setIndex(E),this.setAttribute("position",new nn(y,3)),this.setAttribute("normal",new nn(T,3)),this.setAttribute("uv",new nn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.widthSegments,e.heightSegments)}}var x1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v1=`#ifdef USE_ALPHAHASH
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
#endif`,_1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E1=`#ifdef USE_AOMAP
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
#endif`,w1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b1=`#ifdef USE_BATCHING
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
#endif`,T1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B1=`#define PI 3.141592653589793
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
} // validated`,H1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",$1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q1=`#ifdef USE_ENVMAP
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
#endif`,K1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rS=`#ifdef USE_GRADIENTMAP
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
}`,sS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,aS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lS=`uniform bool receiveShadow;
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
#endif`,cS=`#ifdef USE_ENVMAP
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
#endif`,uS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pS=`PhysicalMaterial material;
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
#endif`,mS=`struct PhysicalMaterial {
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
}`,gS=`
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
#endif`,xS=`#if defined( RE_IndirectDiffuse )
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
#endif`,vS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_S=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ES=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TS=`#if defined( USE_POINTS_UV )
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
#endif`,AS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,CS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,PS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LS=`#ifdef USE_MORPHTARGETS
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
#endif`,DS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,US=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,OS=`#ifndef FLAT_SHADED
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
#endif`,FS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zS=`#ifdef USE_NORMALMAP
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
#endif`,BS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HS=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,VS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,YS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$S=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ZS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tM=`float getShadowMask() {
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
}`,nM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iM=`#ifdef USE_SKINNING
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
#endif`,rM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,oM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,hM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xM=`uniform sampler2D t2D;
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
}`,vM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_M=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`#include <common>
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
}`,EM=`#if DEPTH_PACKING == 3200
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
}`,wM=`#define DISTANCE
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
}`,bM=`#define DISTANCE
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CM=`uniform float scale;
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
}`,RM=`uniform vec3 diffuse;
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
}`,NM=`#include <common>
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#define LAMBERT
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
}`,DM=`#define LAMBERT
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
}`,IM=`#define MATCAP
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
}`,UM=`#define MATCAP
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
}`,OM=`#define NORMAL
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
}`,FM=`#define PHONG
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
}`,zM=`#define PHONG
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
}`,BM=`#define STANDARD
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
}`,HM=`#define STANDARD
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
}`,VM=`#define TOON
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
}`,GM=`uniform float size;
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
}`,WM=`uniform vec3 diffuse;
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
}`,XM=`#include <common>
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
}`,YM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,qM=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:x1,alphahash_pars_fragment:v1,alphamap_fragment:_1,alphamap_pars_fragment:y1,alphatest_fragment:S1,alphatest_pars_fragment:M1,aomap_fragment:E1,aomap_pars_fragment:w1,batching_pars_vertex:b1,batching_vertex:T1,begin_vertex:A1,beginnormal_vertex:C1,bsdfs:R1,iridescence_fragment:N1,bumpmap_pars_fragment:P1,clipping_planes_fragment:L1,clipping_planes_pars_fragment:D1,clipping_planes_pars_vertex:I1,clipping_planes_vertex:U1,color_fragment:O1,color_pars_fragment:k1,color_pars_vertex:F1,color_vertex:z1,common:B1,cube_uv_reflection_fragment:H1,defaultnormal_vertex:j1,displacementmap_pars_vertex:V1,displacementmap_vertex:G1,emissivemap_fragment:W1,emissivemap_pars_fragment:X1,colorspace_fragment:Y1,colorspace_pars_fragment:$1,envmap_fragment:q1,envmap_common_pars_fragment:K1,envmap_pars_fragment:Z1,envmap_pars_vertex:J1,envmap_physical_pars_fragment:cS,envmap_vertex:Q1,fog_vertex:eS,fog_pars_vertex:tS,fog_fragment:nS,fog_pars_fragment:iS,gradientmap_pars_fragment:rS,lightmap_pars_fragment:sS,lights_lambert_fragment:oS,lights_lambert_pars_fragment:aS,lights_pars_begin:lS,lights_toon_fragment:uS,lights_toon_pars_fragment:dS,lights_phong_fragment:hS,lights_phong_pars_fragment:fS,lights_physical_fragment:pS,lights_physical_pars_fragment:mS,lights_fragment_begin:gS,lights_fragment_maps:xS,lights_fragment_end:vS,logdepthbuf_fragment:_S,logdepthbuf_pars_fragment:yS,logdepthbuf_pars_vertex:SS,logdepthbuf_vertex:MS,map_fragment:ES,map_pars_fragment:wS,map_particle_fragment:bS,map_particle_pars_fragment:TS,metalnessmap_fragment:AS,metalnessmap_pars_fragment:CS,morphinstance_vertex:RS,morphcolor_vertex:NS,morphnormal_vertex:PS,morphtarget_pars_vertex:LS,morphtarget_vertex:DS,normal_fragment_begin:IS,normal_fragment_maps:US,normal_pars_fragment:OS,normal_pars_vertex:kS,normal_vertex:FS,normalmap_pars_fragment:zS,clearcoat_normal_fragment_begin:BS,clearcoat_normal_fragment_maps:HS,clearcoat_pars_fragment:jS,iridescence_pars_fragment:VS,opaque_fragment:GS,packing:WS,premultiplied_alpha_fragment:XS,project_vertex:YS,dithering_fragment:$S,dithering_pars_fragment:qS,roughnessmap_fragment:KS,roughnessmap_pars_fragment:ZS,shadowmap_pars_fragment:JS,shadowmap_pars_vertex:QS,shadowmap_vertex:eM,shadowmask_pars_fragment:tM,skinbase_vertex:nM,skinning_pars_vertex:iM,skinning_vertex:rM,skinnormal_vertex:sM,specularmap_fragment:oM,specularmap_pars_fragment:aM,tonemapping_fragment:lM,tonemapping_pars_fragment:cM,transmission_fragment:uM,transmission_pars_fragment:dM,uv_pars_fragment:hM,uv_pars_vertex:fM,uv_vertex:pM,worldpos_vertex:mM,background_vert:gM,background_frag:xM,backgroundCube_vert:vM,backgroundCube_frag:_M,cube_vert:yM,cube_frag:SM,depth_vert:MM,depth_frag:EM,distanceRGBA_vert:wM,distanceRGBA_frag:bM,equirect_vert:TM,equirect_frag:AM,linedashed_vert:CM,linedashed_frag:RM,meshbasic_vert:NM,meshbasic_frag:PM,meshlambert_vert:LM,meshlambert_frag:DM,meshmatcap_vert:IM,meshmatcap_frag:UM,meshnormal_vert:OM,meshnormal_frag:kM,meshphong_vert:FM,meshphong_frag:zM,meshphysical_vert:BM,meshphysical_frag:HM,meshtoon_vert:jM,meshtoon_frag:VM,points_vert:GM,points_frag:WM,shadow_vert:XM,shadow_frag:YM,sprite_vert:$M,sprite_frag:qM},De={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Pi={basic:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Dn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Dn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Dn([De.points,De.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Dn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Dn([De.common,De.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Dn([De.sprite,De.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:Dn([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:Dn([De.lights,De.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Pi.physical={uniforms:Dn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};const Kl={r:0,b:0,g:0},ss=new Ii,KM=new Bt;function ZM(s,e,t,r,o,l,u){const d=new _t(0);let h=l===!0?0:1,g,x,v=null,S=0,E=null;function y(C){let L=C.isScene===!0?C.background:null;return L&&L.isTexture&&(L=(C.backgroundBlurriness>0?t:e).get(L)),L}function T(C){let L=!1;const w=y(C);w===null?m(d,h):w&&w.isColor&&(m(w,1),L=!0);const B=s.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,u):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(C,L){const w=y(L);w&&(w.isCubeTexture||w.mapping===bc)?(x===void 0&&(x=new gt(new Gt(1,1,1),new zr({name:"BackgroundCubeMaterial",uniforms:_o(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(B,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(x)),ss.copy(L.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),x.material.uniforms.envMap.value=w,x.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(KM.makeRotationFromEuler(ss)),x.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,(v!==w||S!==w.version||E!==s.toneMapping)&&(x.material.needsUpdate=!0,v=w,S=w.version,E=s.toneMapping),x.layers.enableAll(),C.unshift(x,x.geometry,x.material,0,0,null)):w&&w.isTexture&&(g===void 0&&(g=new gt(new Br(2,2),new zr({name:"BackgroundMaterial",uniforms:_o(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=w,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.toneMapped=At.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),g.material.uniforms.uvTransform.value.copy(w.matrix),(v!==w||S!==w.version||E!==s.toneMapping)&&(g.material.needsUpdate=!0,v=w,S=w.version,E=s.toneMapping),g.layers.enableAll(),C.unshift(g,g.geometry,g.material,0,0,null))}function m(C,L){C.getRGB(Kl,Xg(s)),r.buffers.color.setClear(Kl.r,Kl.g,Kl.b,L,u)}return{getClearColor:function(){return d},setClearColor:function(C,L=1){d.set(C),h=L,m(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,m(d,h)},render:T,addToRenderList:M}}function JM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=S(null);let l=o,u=!1;function d(b,k,J,$,oe){let ae=!1;const ie=v($,J,k);l!==ie&&(l=ie,g(l.object)),ae=E(b,$,J,oe),ae&&y(b,$,J,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(ae||u)&&(u=!1,w(b,k,J,$),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function h(){return s.createVertexArray()}function g(b){return s.bindVertexArray(b)}function x(b){return s.deleteVertexArray(b)}function v(b,k,J){const $=J.wireframe===!0;let oe=r[b.id];oe===void 0&&(oe={},r[b.id]=oe);let ae=oe[k.id];ae===void 0&&(ae={},oe[k.id]=ae);let ie=ae[$];return ie===void 0&&(ie=S(h()),ae[$]=ie),ie}function S(b){const k=[],J=[],$=[];for(let oe=0;oe<t;oe++)k[oe]=0,J[oe]=0,$[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:J,attributeDivisors:$,object:b,attributes:{},index:null}}function E(b,k,J,$){const oe=l.attributes,ae=k.attributes;let ie=0;const de=J.getAttributes();for(const j in de)if(de[j].location>=0){const le=oe[j];let z=ae[j];if(z===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),le===void 0||le.attribute!==z||z&&le.data!==z.data)return!0;ie++}return l.attributesNum!==ie||l.index!==$}function y(b,k,J,$){const oe={},ae=k.attributes;let ie=0;const de=J.getAttributes();for(const j in de)if(de[j].location>=0){let le=ae[j];le===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(le=b.instanceColor));const z={};z.attribute=le,le&&le.data&&(z.data=le.data),oe[j]=z,ie++}l.attributes=oe,l.attributesNum=ie,l.index=$}function T(){const b=l.newAttributes;for(let k=0,J=b.length;k<J;k++)b[k]=0}function M(b){m(b,0)}function m(b,k){const J=l.newAttributes,$=l.enabledAttributes,oe=l.attributeDivisors;J[b]=1,$[b]===0&&(s.enableVertexAttribArray(b),$[b]=1),oe[b]!==k&&(s.vertexAttribDivisor(b,k),oe[b]=k)}function C(){const b=l.newAttributes,k=l.enabledAttributes;for(let J=0,$=k.length;J<$;J++)k[J]!==b[J]&&(s.disableVertexAttribArray(J),k[J]=0)}function L(b,k,J,$,oe,ae,ie){ie===!0?s.vertexAttribIPointer(b,k,J,oe,ae):s.vertexAttribPointer(b,k,J,$,oe,ae)}function w(b,k,J,$){T();const oe=$.attributes,ae=J.getAttributes(),ie=k.defaultAttributeValues;for(const de in ae){const j=ae[de];if(j.location>=0){let he=oe[de];if(he===void 0&&(de==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),de==="instanceColor"&&b.instanceColor&&(he=b.instanceColor)),he!==void 0){const le=he.normalized,z=he.itemSize,se=e.get(he);if(se===void 0)continue;const Ne=se.buffer,Z=se.type,ue=se.bytesPerElement,ge=Z===s.INT||Z===s.UNSIGNED_INT||he.gpuType===qh;if(he.isInterleavedBufferAttribute){const fe=he.data,Ae=fe.stride,be=he.offset;if(fe.isInstancedInterleavedBuffer){for(let We=0;We<j.locationSize;We++)m(j.location+We,fe.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let We=0;We<j.locationSize;We++)M(j.location+We);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let We=0;We<j.locationSize;We++)L(j.location+We,z/j.locationSize,Z,le,Ae*ue,(be+z/j.locationSize*We)*ue,ge)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<j.locationSize;fe++)m(j.location+fe,he.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<j.locationSize;fe++)M(j.location+fe);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let fe=0;fe<j.locationSize;fe++)L(j.location+fe,z/j.locationSize,Z,le,z*ue,z/j.locationSize*fe*ue,ge)}}else if(ie!==void 0){const le=ie[de];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(j.location,le);break;case 3:s.vertexAttrib3fv(j.location,le);break;case 4:s.vertexAttrib4fv(j.location,le);break;default:s.vertexAttrib1fv(j.location,le)}}}}C()}function B(){F();for(const b in r){const k=r[b];for(const J in k){const $=k[J];for(const oe in $)x($[oe].object),delete $[oe];delete k[J]}delete r[b]}}function I(b){if(r[b.id]===void 0)return;const k=r[b.id];for(const J in k){const $=k[J];for(const oe in $)x($[oe].object),delete $[oe];delete k[J]}delete r[b.id]}function D(b){for(const k in r){const J=r[k];if(J[b.id]===void 0)continue;const $=J[b.id];for(const oe in $)x($[oe].object),delete $[oe];delete J[b.id]}}function F(){R(),u=!0,l!==o&&(l=o,g(l.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:F,resetDefaultState:R,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:T,enableAttribute:M,disableUnusedAttributes:C}}function QM(s,e,t){let r;function o(g){r=g}function l(g,x){s.drawArrays(r,g,x),t.update(x,r,1)}function u(g,x,v){v!==0&&(s.drawArraysInstanced(r,g,x,v),t.update(x,r,v))}function d(g,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,x,0,v);let E=0;for(let y=0;y<v;y++)E+=x[y];t.update(E,r,1)}function h(g,x,v,S){if(v===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let y=0;y<g.length;y++)u(g[y],x[y],S[y]);else{E.multiDrawArraysInstancedWEBGL(r,g,0,x,0,S,0,v);let y=0;for(let T=0;T<v;T++)y+=x[T]*S[T];t.update(y,r,1)}}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function eE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(D){return!(D!==Mi&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(D){const F=D===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==sr&&r.convert(D)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==er&&!F)}function h(D){if(D==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=t.precision!==void 0?t.precision:"highp";const x=h(g);x!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",x,"instead."),g=x);const v=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),B=y>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:v,reverseDepthBuffer:S,maxTextures:E,maxVertexTextures:y,maxTextureSize:T,maxCubemapSize:M,maxAttributes:m,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:B,maxSamples:I}}function tE(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Dr,d=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,S){const E=v.length!==0||S||r!==0||o;return o=S,r=v.length,E},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,S){t=x(v,S,0)},this.setState=function(v,S,E){const y=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,m=s.get(v);if(!o||y===null||y.length===0||l&&!M)l?x(null):g();else{const C=l?0:r,L=C*4;let w=m.clippingState||null;h.value=w,w=x(y,S,L,E);for(let B=0;B!==L;++B)w[B]=t[B];m.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=C}};function g(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function x(v,S,E,y){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=h.value,y!==!0||M===null){const m=E+T*4,C=S.matrixWorldInverse;d.getNormalMatrix(C),(M===null||M.length<m)&&(M=new Float32Array(m));for(let L=0,w=E;L!==T;++L,w+=4)u.copy(v[L]).applyMatrix4(C,d),u.normal.toArray(M,w),M[w+3]=u.constant}h.value=M,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function nE(s){let e=new WeakMap;function t(u,d){return d===oh?u.mapping=mo:d===ah&&(u.mapping=go),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===oh||d===ah)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const g=new f1(h.height);return g.fromEquirectangularTexture(s,u),e.set(u,g),u.addEventListener("dispose",o),t(g.texture,u.mapping)}else return null}}return u}function o(u){const d=u.target;d.removeEventListener("dispose",o);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Kg extends Yg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=g*this.view.offsetX,u=l+g*this.view.width,d-=x*this.view.offsetY,h=d-x*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ao=4,v0=[.125,.215,.35,.446,.526,.582],cs=20,Od=new Kg,_0=new _t;let kd=null,Fd=0,zd=0,Bd=!1;const as=(1+Math.sqrt(5))/2,to=1/as,y0=[new V(-as,to,0),new V(as,to,0),new V(-to,0,as),new V(to,0,as),new V(0,as,-to),new V(0,as,to),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class S0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){kd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Fd,zd),this._renderer.xr.enabled=Bd,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mo||e.mapping===go?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Fd=this._renderer.getActiveCubeFace(),zd=this._renderer.getActiveMipmapLevel(),Bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:wa,format:Mi,colorSpace:So,depthBuffer:!1},o=M0(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=M0(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iE(l)),this._blurMaterial=rE(l,e,t)}return o}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Od)}_sceneToCubeUV(e,t,r,o){const d=new li(90,1,t,r),h=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],x=this._renderer,v=x.autoClear,S=x.toneMapping;x.getClearColor(_0),x.toneMapping=kr,x.autoClear=!1;const E=new nr({name:"PMREM.Background",side:Gn,depthWrite:!1,depthTest:!1}),y=new gt(new Gt,E);let T=!1;const M=e.background;M?M.isColor&&(E.color.copy(M),e.background=null,T=!0):(E.color.copy(_0),T=!0);for(let m=0;m<6;m++){const C=m%3;C===0?(d.up.set(0,h[m],0),d.lookAt(g[m],0,0)):C===1?(d.up.set(0,0,h[m]),d.lookAt(0,g[m],0)):(d.up.set(0,h[m],0),d.lookAt(0,0,g[m]));const L=this._cubeSize;Zl(o,C*L,m>2?L:0,L,L),x.setRenderTarget(o),T&&x.render(y,d),x.render(e,d)}y.geometry.dispose(),y.material.dispose(),x.toneMapping=S,x.autoClear=v,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===mo||e.mapping===go;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());const l=o?this._cubemapMaterial:this._equirectMaterial,u=new gt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;Zl(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,Od)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=y0[(o-l-1)%y0.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,o,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,o,"latitudinal",l),this._halfBlur(u,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,u,d){const h=this._renderer,g=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const x=3,v=new gt(this._lodPlanes[o],g),S=g.uniforms,E=this._sizeLods[r]-1,y=isFinite(l)?Math.PI/(2*E):2*Math.PI/(2*cs-1),T=l/y,M=isFinite(l)?1+Math.floor(x*T):cs;M>cs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${cs}`);const m=[];let C=0;for(let D=0;D<cs;++D){const F=D/T,R=Math.exp(-F*F/2);m.push(R),D===0?C+=R:D<M&&(C+=2*R)}for(let D=0;D<m.length;D++)m[D]=m[D]/C;S.envMap.value=e.texture,S.samples.value=M,S.weights.value=m,S.latitudinal.value=u==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:L}=this;S.dTheta.value=y,S.mipInt.value=L-r;const w=this._sizeLods[o],B=3*w*(o>L-ao?o-L+ao:0),I=4*(this._cubeSize-w);Zl(t,B,I,3*w,2*w),h.setRenderTarget(t),h.render(v,Od)}}function iE(s){const e=[],t=[],r=[];let o=s;const l=s-ao+1+v0.length;for(let u=0;u<l;u++){const d=Math.pow(2,o);t.push(d);let h=1/d;u>s-ao?h=v0[u-s+ao-1]:u===0&&(h=0),r.push(h);const g=1/(d-2),x=-g,v=1+g,S=[x,x,v,x,v,v,x,x,v,v,x,v],E=6,y=6,T=3,M=2,m=1,C=new Float32Array(T*y*E),L=new Float32Array(M*y*E),w=new Float32Array(m*y*E);for(let I=0;I<E;I++){const D=I%3*2/3-1,F=I>2?0:-1,R=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];C.set(R,T*y*I),L.set(S,M*y*I);const b=[I,I,I,I,I,I];w.set(b,m*y*I)}const B=new An;B.setAttribute("position",new wi(C,T)),B.setAttribute("uv",new wi(L,M)),B.setAttribute("faceIndex",new wi(w,m)),e.push(B),o>ao&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function M0(s,e,t){const r=new fs(s,e,t);return r.texture.mapping=bc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Zl(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function rE(s,e,t){const r=new Float32Array(cs),o=new V(0,1,0);return new zr({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function E0(){return new zr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rf(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function w0(){return new zr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function rf(){return`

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
	`}function sE(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,g=h===oh||h===ah,x=h===mo||h===go;if(g||x){let v=e.get(d);const S=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return t===null&&(t=new S0(s)),v=g?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const E=d.image;return g&&E&&E.height>0||x&&E&&o(E)?(t===null&&(t=new S0(s)),v=g?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function o(d){let h=0;const g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function l(d){const h=d.target;h.removeEventListener("dispose",l);const g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function oE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ca("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function aE(s,e,t,r){const o={},l=new WeakMap;function u(v){const S=v.target;S.index!==null&&e.remove(S.index);for(const y in S.attributes)e.remove(S.attributes[y]);for(const y in S.morphAttributes){const T=S.morphAttributes[y];for(let M=0,m=T.length;M<m;M++)e.remove(T[M])}S.removeEventListener("dispose",u),delete o[S.id];const E=l.get(S);E&&(e.remove(E),l.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function d(v,S){return o[S.id]===!0||(S.addEventListener("dispose",u),o[S.id]=!0,t.memory.geometries++),S}function h(v){const S=v.attributes;for(const y in S)e.update(S[y],s.ARRAY_BUFFER);const E=v.morphAttributes;for(const y in E){const T=E[y];for(let M=0,m=T.length;M<m;M++)e.update(T[M],s.ARRAY_BUFFER)}}function g(v){const S=[],E=v.index,y=v.attributes.position;let T=0;if(E!==null){const C=E.array;T=E.version;for(let L=0,w=C.length;L<w;L+=3){const B=C[L+0],I=C[L+1],D=C[L+2];S.push(B,I,I,D,D,B)}}else if(y!==void 0){const C=y.array;T=y.version;for(let L=0,w=C.length/3-1;L<w;L+=3){const B=L+0,I=L+1,D=L+2;S.push(B,I,I,D,D,B)}}else return;const M=new(Bg(S)?Wg:Gg)(S,1);M.version=T;const m=l.get(v);m&&e.remove(m),l.set(v,M)}function x(v){const S=l.get(v);if(S){const E=v.index;E!==null&&S.version<E.version&&g(v)}else g(v);return l.get(v)}return{get:d,update:h,getWireframeAttribute:x}}function lE(s,e,t){let r;function o(S){r=S}let l,u;function d(S){l=S.type,u=S.bytesPerElement}function h(S,E){s.drawElements(r,E,l,S*u),t.update(E,r,1)}function g(S,E,y){y!==0&&(s.drawElementsInstanced(r,E,l,S*u,y),t.update(E,r,y))}function x(S,E,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,l,S,0,y);let M=0;for(let m=0;m<y;m++)M+=E[m];t.update(M,r,1)}function v(S,E,y,T){if(y===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let m=0;m<S.length;m++)g(S[m]/u,E[m],T[m]);else{M.multiDrawElementsInstancedWEBGL(r,E,0,l,S,0,T,0,y);let m=0;for(let C=0;C<y;C++)m+=E[C]*T[C];t.update(m,r,1)}}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=g,this.renderMultiDraw=x,this.renderMultiDrawInstances=v}function cE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function uE(s,e,t){const r=new WeakMap,o=new Jt;function l(u,d,h){const g=u.morphTargetInfluences,x=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=x!==void 0?x.length:0;let S=r.get(d);if(S===void 0||S.count!==v){let b=function(){F.dispose(),r.delete(d),d.removeEventListener("dispose",b)};var E=b;S!==void 0&&S.texture.dispose();const y=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,m=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;y===!0&&(w=1),T===!0&&(w=2),M===!0&&(w=3);let B=d.attributes.position.count*w,I=1;B>e.maxTextureSize&&(I=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const D=new Float32Array(B*I*4*v),F=new jg(D,B,I,v);F.type=er,F.needsUpdate=!0;const R=w*4;for(let k=0;k<v;k++){const J=m[k],$=C[k],oe=L[k],ae=B*I*4*k;for(let ie=0;ie<J.count;ie++){const de=ie*R;y===!0&&(o.fromBufferAttribute(J,ie),D[ae+de+0]=o.x,D[ae+de+1]=o.y,D[ae+de+2]=o.z,D[ae+de+3]=0),T===!0&&(o.fromBufferAttribute($,ie),D[ae+de+4]=o.x,D[ae+de+5]=o.y,D[ae+de+6]=o.z,D[ae+de+7]=0),M===!0&&(o.fromBufferAttribute(oe,ie),D[ae+de+8]=o.x,D[ae+de+9]=o.y,D[ae+de+10]=o.z,D[ae+de+11]=oe.itemSize===4?o.w:1)}}S={count:v,texture:F,size:new Re(B,I)},r.set(d,S),d.addEventListener("dispose",b)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let y=0;for(let M=0;M<g.length;M++)y+=g[M];const T=d.morphTargetsRelative?1:1-y;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",g)}h.getUniforms().setValue(s,"morphTargetsTexture",S.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:l}}function dE(s,e,t,r){let o=new WeakMap;function l(h){const g=r.render.frame,x=h.geometry,v=e.get(h,x);if(o.get(v)!==g&&(e.update(v),o.set(v,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==g&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),o.set(h,g))),h.isSkinnedMesh){const S=h.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return v}function u(){o=new WeakMap}function d(h){const g=h.target;g.removeEventListener("dispose",d),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:l,dispose:u}}class Zg extends In{constructor(e,t,r,o,l,u,d,h,g,x=ho){if(x!==ho&&x!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&x===ho&&(r=hs),r===void 0&&x===vo&&(r=xo),super(null,o,l,u,d,h,x,r,g),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:Ei,this.minFilter=h!==void 0?h:Ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Jg=new In,b0=new Zg(1,1),Qg=new jg,ex=new Zy,tx=new $g,T0=[],A0=[],C0=new Float32Array(16),R0=new Float32Array(9),N0=new Float32Array(4);function Mo(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=T0[o];if(l===void 0&&(l=new Float32Array(o),T0[o]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function dn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Rc(s,e){let t=A0[e];t===void 0&&(t=new Int32Array(e),A0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function hE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function fE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),dn(t,e)}}function pE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),dn(t,e)}}function mE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),dn(t,e)}}function gE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;N0.set(r),s.uniformMatrix2fv(this.addr,!1,N0),dn(t,r)}}function xE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;R0.set(r),s.uniformMatrix3fv(this.addr,!1,R0),dn(t,r)}}function vE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,r))return;C0.set(r),s.uniformMatrix4fv(this.addr,!1,C0),dn(t,r)}}function _E(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function yE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),dn(t,e)}}function SE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),dn(t,e)}}function ME(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),dn(t,e)}}function EE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function wE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),dn(t,e)}}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),dn(t,e)}}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),dn(t,e)}}function AE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(b0.compareFunction=zg,l=b0):l=Jg,t.setTexture2D(e||l,o)}function CE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||ex,o)}function RE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||tx,o)}function NE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Qg,o)}function PE(s){switch(s){case 5126:return hE;case 35664:return fE;case 35665:return pE;case 35666:return mE;case 35674:return gE;case 35675:return xE;case 35676:return vE;case 5124:case 35670:return _E;case 35667:case 35671:return yE;case 35668:case 35672:return SE;case 35669:case 35673:return ME;case 5125:return EE;case 36294:return wE;case 36295:return bE;case 36296:return TE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return CE;case 35680:case 36300:case 36308:case 36293:return RE;case 36289:case 36303:case 36311:case 36292:return NE}}function LE(s,e){s.uniform1fv(this.addr,e)}function DE(s,e){const t=Mo(e,this.size,2);s.uniform2fv(this.addr,t)}function IE(s,e){const t=Mo(e,this.size,3);s.uniform3fv(this.addr,t)}function UE(s,e){const t=Mo(e,this.size,4);s.uniform4fv(this.addr,t)}function OE(s,e){const t=Mo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kE(s,e){const t=Mo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function FE(s,e){const t=Mo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function zE(s,e){s.uniform1iv(this.addr,e)}function BE(s,e){s.uniform2iv(this.addr,e)}function HE(s,e){s.uniform3iv(this.addr,e)}function jE(s,e){s.uniform4iv(this.addr,e)}function VE(s,e){s.uniform1uiv(this.addr,e)}function GE(s,e){s.uniform2uiv(this.addr,e)}function WE(s,e){s.uniform3uiv(this.addr,e)}function XE(s,e){s.uniform4uiv(this.addr,e)}function YE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let u=0;u!==o;++u)t.setTexture2D(e[u]||Jg,l[u])}function $E(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||ex,l[u])}function qE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let u=0;u!==o;++u)t.setTextureCube(e[u]||tx,l[u])}function KE(s,e,t){const r=this.cache,o=e.length,l=Rc(t,o);un(r,l)||(s.uniform1iv(this.addr,l),dn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Qg,l[u])}function ZE(s){switch(s){case 5126:return LE;case 35664:return DE;case 35665:return IE;case 35666:return UE;case 35674:return OE;case 35675:return kE;case 35676:return FE;case 5124:case 35670:return zE;case 35667:case 35671:return BE;case 35668:case 35672:return HE;case 35669:case 35673:return jE;case 5125:return VE;case 36294:return GE;case 36295:return WE;case 36296:return XE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return qE;case 36289:case 36303:case 36311:case 36292:return KE}}class JE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=PE(t.type)}}class QE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ZE(t.type)}}class ew{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Hd=/(\w+)(\])?(\[|\.)?/g;function P0(s,e){s.seq.push(e),s.map[e.id]=e}function tw(s,e,t){const r=s.name,o=r.length;for(Hd.lastIndex=0;;){const l=Hd.exec(r),u=Hd.lastIndex;let d=l[1];const h=l[2]==="]",g=l[3];if(h&&(d=d|0),g===void 0||g==="["&&u+2===o){P0(t,g===void 0?new JE(d,s,e):new QE(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new ew(d),P0(t,v)),t=v}}}class pc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);tw(l,u,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function L0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const nw=37297;let iw=0;function rw(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const D0=new ft;function sw(s){At._getMatrix(D0,At.workingColorSpace,s);const e=`mat3( ${D0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Tc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function I0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+rw(s.getShaderSource(e),u)}else return o}function ow(s,e){const t=sw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function aw(s,e){let t;switch(e){case wy:t="Linear";break;case by:t="Reinhard";break;case Ty:t="Cineon";break;case Tg:t="ACESFilmic";break;case Cy:t="AgX";break;case Ry:t="Neutral";break;case Ay:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jl=new V;function lw(){At.getLuminanceCoefficients(Jl);const s=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function uw(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function dw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function ua(s){return s!==""}function U0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function O0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(s){return s.replace(hw,pw)}const fw=new Map;function pw(s,e){let t=mt[e];if(t===void 0){const r=fw.get(e);if(r!==void 0)t=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}const mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function k0(s){return s.replace(mw,gw)}function gw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function F0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function xw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Eg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===wg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ji&&(e="SHADOWMAP_TYPE_VSM"),e}function vw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mo:case go:e="ENVMAP_TYPE_CUBE";break;case bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _w(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case go:e="ENVMAP_MODE_REFRACTION";break}return e}function yw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case bg:e="ENVMAP_BLENDING_MULTIPLY";break;case My:e="ENVMAP_BLENDING_MIX";break;case Ey:e="ENVMAP_BLENDING_ADD";break}return e}function Sw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function Mw(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=xw(t),g=vw(t),x=_w(t),v=yw(t),S=Sw(t),E=cw(t),y=uw(l),T=o.createProgram();let M,m,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ua).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(M=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMap?"#define "+v:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?mt.tonemapping_pars_fragment:"",t.toneMapping!==kr?aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,ow("linearToOutputTexel",t.outputColorSpace),lw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),u=Fh(u),u=U0(u,t),u=O0(u,t),d=Fh(d),d=U0(d,t),d=O0(d,t),u=k0(u),d=k0(d),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,M=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const L=C+M+u,w=C+m+d,B=L0(o,o.VERTEX_SHADER,L),I=L0(o,o.FRAGMENT_SHADER,w);o.attachShader(T,B),o.attachShader(T,I),t.index0AttributeName!==void 0?o.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function D(k){if(s.debug.checkShaderErrors){const J=o.getProgramInfoLog(T).trim(),$=o.getShaderInfoLog(B).trim(),oe=o.getShaderInfoLog(I).trim();let ae=!0,ie=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(ae=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,T,B,I);else{const de=I0(o,B,"vertex"),j=I0(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+J+`
`+de+`
`+j)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||oe==="")&&(ie=!1);ie&&(k.diagnostics={runnable:ae,programLog:J,vertexShader:{log:$,prefix:M},fragmentShader:{log:oe,prefix:m}})}o.deleteShader(B),o.deleteShader(I),F=new pc(o,T),R=dw(o,T)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let R;this.getAttributes=function(){return R===void 0&&D(this),R};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=o.getProgramParameter(T,nw)),b},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=B,this.fragmentShader=I,this}let Ew=0;class ww{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new bw(e),t.set(e,r)),r}}class bw{constructor(e){this.id=Ew++,this.code=e,this.usedTimes=0}}function Tw(s,e,t,r,o,l,u){const d=new tf,h=new ww,g=new Set,x=[],v=o.logarithmicDepthBuffer,S=o.vertexTextures;let E=o.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(R){return g.add(R),R===0?"uv":`uv${R}`}function M(R,b,k,J,$){const oe=J.fog,ae=$.geometry,ie=R.isMeshStandardMaterial?J.environment:null,de=(R.isMeshStandardMaterial?t:e).get(R.envMap||ie),j=de&&de.mapping===bc?de.image.height:null,he=y[R.type];R.precision!==null&&(E=o.getMaxPrecision(R.precision),E!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",E,"instead."));const le=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,z=le!==void 0?le.length:0;let se=0;ae.morphAttributes.position!==void 0&&(se=1),ae.morphAttributes.normal!==void 0&&(se=2),ae.morphAttributes.color!==void 0&&(se=3);let Ne,Z,ue,ge;if(he){const bt=Pi[he];Ne=bt.vertexShader,Z=bt.fragmentShader}else Ne=R.vertexShader,Z=R.fragmentShader,h.update(R),ue=h.getVertexShaderID(R),ge=h.getFragmentShaderID(R);const fe=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),be=$.isInstancedMesh===!0,We=$.isBatchedMesh===!0,wt=!!R.map,xt=!!R.matcap,Lt=!!de,X=!!R.aoMap,qt=!!R.lightMap,pt=!!R.bumpMap,ht=!!R.normalMap,Je=!!R.displacementMap,Dt=!!R.emissiveMap,Ze=!!R.metalnessMap,U=!!R.roughnessMap,N=R.anisotropy>0,ee=R.clearcoat>0,xe=R.dispersion>0,_e=R.iridescence>0,pe=R.sheen>0,Xe=R.transmission>0,Pe=N&&!!R.anisotropyMap,Fe=ee&&!!R.clearcoatMap,vt=ee&&!!R.clearcoatNormalMap,Me=ee&&!!R.clearcoatRoughnessMap,Be=_e&&!!R.iridescenceMap,tt=_e&&!!R.iridescenceThicknessMap,it=pe&&!!R.sheenColorMap,He=pe&&!!R.sheenRoughnessMap,yt=!!R.specularMap,ct=!!R.specularColorMap,Pt=!!R.specularIntensityMap,W=Xe&&!!R.transmissionMap,Le=Xe&&!!R.thicknessMap,ce=!!R.gradientMap,me=!!R.alphaMap,Oe=R.alphaTest>0,Ie=!!R.alphaHash,ut=!!R.extensions;let Ht=kr;R.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ht=s.toneMapping);const rn={shaderID:he,shaderType:R.type,shaderName:R.name,vertexShader:Ne,fragmentShader:Z,defines:R.defines,customVertexShaderID:ue,customFragmentShaderID:ge,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:E,batching:We,batchingColor:We&&$._colorsTexture!==null,instancing:be,instancingColor:be&&$.instanceColor!==null,instancingMorph:be&&$.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:fe===null?s.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:So,alphaToCoverage:!!R.alphaToCoverage,map:wt,matcap:xt,envMap:Lt,envMapMode:Lt&&de.mapping,envMapCubeUVHeight:j,aoMap:X,lightMap:qt,bumpMap:pt,normalMap:ht,displacementMap:S&&Je,emissiveMap:Dt,normalMapObjectSpace:ht&&R.normalMapType===Dy,normalMapTangentSpace:ht&&R.normalMapType===Fg,metalnessMap:Ze,roughnessMap:U,anisotropy:N,anisotropyMap:Pe,clearcoat:ee,clearcoatMap:Fe,clearcoatNormalMap:vt,clearcoatRoughnessMap:Me,dispersion:xe,iridescence:_e,iridescenceMap:Be,iridescenceThicknessMap:tt,sheen:pe,sheenColorMap:it,sheenRoughnessMap:He,specularMap:yt,specularColorMap:ct,specularIntensityMap:Pt,transmission:Xe,transmissionMap:W,thicknessMap:Le,gradientMap:ce,opaque:R.transparent===!1&&R.blending===uo&&R.alphaToCoverage===!1,alphaMap:me,alphaTest:Oe,alphaHash:Ie,combine:R.combine,mapUv:wt&&T(R.map.channel),aoMapUv:X&&T(R.aoMap.channel),lightMapUv:qt&&T(R.lightMap.channel),bumpMapUv:pt&&T(R.bumpMap.channel),normalMapUv:ht&&T(R.normalMap.channel),displacementMapUv:Je&&T(R.displacementMap.channel),emissiveMapUv:Dt&&T(R.emissiveMap.channel),metalnessMapUv:Ze&&T(R.metalnessMap.channel),roughnessMapUv:U&&T(R.roughnessMap.channel),anisotropyMapUv:Pe&&T(R.anisotropyMap.channel),clearcoatMapUv:Fe&&T(R.clearcoatMap.channel),clearcoatNormalMapUv:vt&&T(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&T(R.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&T(R.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&T(R.iridescenceThicknessMap.channel),sheenColorMapUv:it&&T(R.sheenColorMap.channel),sheenRoughnessMapUv:He&&T(R.sheenRoughnessMap.channel),specularMapUv:yt&&T(R.specularMap.channel),specularColorMapUv:ct&&T(R.specularColorMap.channel),specularIntensityMapUv:Pt&&T(R.specularIntensityMap.channel),transmissionMapUv:W&&T(R.transmissionMap.channel),thicknessMapUv:Le&&T(R.thicknessMap.channel),alphaMapUv:me&&T(R.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(ht||N),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ae.attributes.uv&&(wt||me),fog:!!oe,useFog:R.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ae,skinning:$.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:se,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ht,decodeVideoTexture:wt&&R.map.isVideoTexture===!0&&At.getTransfer(R.map.colorSpace)===Ut,decodeVideoTextureEmissive:Dt&&R.emissiveMap.isVideoTexture===!0&&At.getTransfer(R.emissiveMap.colorSpace)===Ut,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Zn,flipSided:R.side===Gn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ut&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&R.extensions.multiDraw===!0||We)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return rn.vertexUv1s=g.has(1),rn.vertexUv2s=g.has(2),rn.vertexUv3s=g.has(3),g.clear(),rn}function m(R){const b=[];if(R.shaderID?b.push(R.shaderID):(b.push(R.customVertexShaderID),b.push(R.customFragmentShaderID)),R.defines!==void 0)for(const k in R.defines)b.push(k),b.push(R.defines[k]);return R.isRawShaderMaterial===!1&&(C(b,R),L(b,R),b.push(s.outputColorSpace)),b.push(R.customProgramCacheKey),b.join()}function C(R,b){R.push(b.precision),R.push(b.outputColorSpace),R.push(b.envMapMode),R.push(b.envMapCubeUVHeight),R.push(b.mapUv),R.push(b.alphaMapUv),R.push(b.lightMapUv),R.push(b.aoMapUv),R.push(b.bumpMapUv),R.push(b.normalMapUv),R.push(b.displacementMapUv),R.push(b.emissiveMapUv),R.push(b.metalnessMapUv),R.push(b.roughnessMapUv),R.push(b.anisotropyMapUv),R.push(b.clearcoatMapUv),R.push(b.clearcoatNormalMapUv),R.push(b.clearcoatRoughnessMapUv),R.push(b.iridescenceMapUv),R.push(b.iridescenceThicknessMapUv),R.push(b.sheenColorMapUv),R.push(b.sheenRoughnessMapUv),R.push(b.specularMapUv),R.push(b.specularColorMapUv),R.push(b.specularIntensityMapUv),R.push(b.transmissionMapUv),R.push(b.thicknessMapUv),R.push(b.combine),R.push(b.fogExp2),R.push(b.sizeAttenuation),R.push(b.morphTargetsCount),R.push(b.morphAttributeCount),R.push(b.numDirLights),R.push(b.numPointLights),R.push(b.numSpotLights),R.push(b.numSpotLightMaps),R.push(b.numHemiLights),R.push(b.numRectAreaLights),R.push(b.numDirLightShadows),R.push(b.numPointLightShadows),R.push(b.numSpotLightShadows),R.push(b.numSpotLightShadowsWithMaps),R.push(b.numLightProbes),R.push(b.shadowMapType),R.push(b.toneMapping),R.push(b.numClippingPlanes),R.push(b.numClipIntersection),R.push(b.depthPacking)}function L(R,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),R.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),R.push(d.mask)}function w(R){const b=y[R.type];let k;if(b){const J=Pi[b];k=c1.clone(J.uniforms)}else k=R.uniforms;return k}function B(R,b){let k;for(let J=0,$=x.length;J<$;J++){const oe=x[J];if(oe.cacheKey===b){k=oe,++k.usedTimes;break}}return k===void 0&&(k=new Mw(s,b,R,l),x.push(k)),k}function I(R){if(--R.usedTimes===0){const b=x.indexOf(R);x[b]=x[x.length-1],x.pop(),R.destroy()}}function D(R){h.remove(R)}function F(){h.dispose()}return{getParameters:M,getProgramCacheKey:m,getUniforms:w,acquireProgram:B,releaseProgram:I,releaseShaderCache:D,programs:x,dispose:F}}function Aw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function o(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Cw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function z0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function B0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v,S,E,y,T,M){let m=s[e];return m===void 0?(m={id:v.id,object:v,geometry:S,material:E,groupOrder:y,renderOrder:v.renderOrder,z:T,group:M},s[e]=m):(m.id=v.id,m.object=v,m.geometry=S,m.material=E,m.groupOrder=y,m.renderOrder=v.renderOrder,m.z=T,m.group=M),e++,m}function d(v,S,E,y,T,M){const m=u(v,S,E,y,T,M);E.transmission>0?r.push(m):E.transparent===!0?o.push(m):t.push(m)}function h(v,S,E,y,T,M){const m=u(v,S,E,y,T,M);E.transmission>0?r.unshift(m):E.transparent===!0?o.unshift(m):t.unshift(m)}function g(v,S){t.length>1&&t.sort(v||Cw),r.length>1&&r.sort(S||z0),o.length>1&&o.sort(S||z0)}function x(){for(let v=e,S=s.length;v<S;v++){const E=s[v];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:d,unshift:h,finish:x,sort:g}}function Rw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new B0,s.set(r,[u])):o>=l.length?(u=new B0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Nw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new _t};break;case"SpotLight":t={position:new V,direction:new V,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new V,halfWidth:new V,halfHeight:new V};break}return s[e.id]=t,t}}}function Pw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Lw=0;function Dw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Iw(s){const e=new Nw,t=Pw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new V);const o=new V,l=new Bt,u=new Bt;function d(g){let x=0,v=0,S=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let E=0,y=0,T=0,M=0,m=0,C=0,L=0,w=0,B=0,I=0,D=0;g.sort(Dw);for(let R=0,b=g.length;R<b;R++){const k=g[R],J=k.color,$=k.intensity,oe=k.distance,ae=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)x+=J.r*$,v+=J.g*$,S+=J.b*$;else if(k.isLightProbe){for(let ie=0;ie<9;ie++)r.probe[ie].addScaledVector(k.sh.coefficients[ie],$);D++}else if(k.isDirectionalLight){const ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const de=k.shadow,j=t.get(k);j.shadowIntensity=de.intensity,j.shadowBias=de.bias,j.shadowNormalBias=de.normalBias,j.shadowRadius=de.radius,j.shadowMapSize=de.mapSize,r.directionalShadow[E]=j,r.directionalShadowMap[E]=ae,r.directionalShadowMatrix[E]=k.shadow.matrix,C++}r.directional[E]=ie,E++}else if(k.isSpotLight){const ie=e.get(k);ie.position.setFromMatrixPosition(k.matrixWorld),ie.color.copy(J).multiplyScalar($),ie.distance=oe,ie.coneCos=Math.cos(k.angle),ie.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ie.decay=k.decay,r.spot[T]=ie;const de=k.shadow;if(k.map&&(r.spotLightMap[B]=k.map,B++,de.updateMatrices(k),k.castShadow&&I++),r.spotLightMatrix[T]=de.matrix,k.castShadow){const j=t.get(k);j.shadowIntensity=de.intensity,j.shadowBias=de.bias,j.shadowNormalBias=de.normalBias,j.shadowRadius=de.radius,j.shadowMapSize=de.mapSize,r.spotShadow[T]=j,r.spotShadowMap[T]=ae,w++}T++}else if(k.isRectAreaLight){const ie=e.get(k);ie.color.copy(J).multiplyScalar($),ie.halfWidth.set(k.width*.5,0,0),ie.halfHeight.set(0,k.height*.5,0),r.rectArea[M]=ie,M++}else if(k.isPointLight){const ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),ie.distance=k.distance,ie.decay=k.decay,k.castShadow){const de=k.shadow,j=t.get(k);j.shadowIntensity=de.intensity,j.shadowBias=de.bias,j.shadowNormalBias=de.normalBias,j.shadowRadius=de.radius,j.shadowMapSize=de.mapSize,j.shadowCameraNear=de.camera.near,j.shadowCameraFar=de.camera.far,r.pointShadow[y]=j,r.pointShadowMap[y]=ae,r.pointShadowMatrix[y]=k.shadow.matrix,L++}r.point[y]=ie,y++}else if(k.isHemisphereLight){const ie=e.get(k);ie.skyColor.copy(k.color).multiplyScalar($),ie.groundColor.copy(k.groundColor).multiplyScalar($),r.hemi[m]=ie,m++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=De.LTC_FLOAT_1,r.rectAreaLTC2=De.LTC_FLOAT_2):(r.rectAreaLTC1=De.LTC_HALF_1,r.rectAreaLTC2=De.LTC_HALF_2)),r.ambient[0]=x,r.ambient[1]=v,r.ambient[2]=S;const F=r.hash;(F.directionalLength!==E||F.pointLength!==y||F.spotLength!==T||F.rectAreaLength!==M||F.hemiLength!==m||F.numDirectionalShadows!==C||F.numPointShadows!==L||F.numSpotShadows!==w||F.numSpotMaps!==B||F.numLightProbes!==D)&&(r.directional.length=E,r.spot.length=T,r.rectArea.length=M,r.point.length=y,r.hemi.length=m,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=w+B-I,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=D,F.directionalLength=E,F.pointLength=y,F.spotLength=T,F.rectAreaLength=M,F.hemiLength=m,F.numDirectionalShadows=C,F.numPointShadows=L,F.numSpotShadows=w,F.numSpotMaps=B,F.numLightProbes=D,r.version=Lw++)}function h(g,x){let v=0,S=0,E=0,y=0,T=0;const M=x.matrixWorldInverse;for(let m=0,C=g.length;m<C;m++){const L=g[m];if(L.isDirectionalLight){const w=r.directional[v];w.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),v++}else if(L.isSpotLight){const w=r.spot[E];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),E++}else if(L.isRectAreaLight){const w=r.rectArea[y];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),u.identity(),l.copy(L.matrixWorld),l.premultiply(M),u.extractRotation(l),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),y++}else if(L.isPointLight){const w=r.point[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),S++}else if(L.isHemisphereLight){const w=r.hemi[T];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),T++}}}return{setup:d,setupView:h,state:r}}function H0(s){const e=new Iw(s),t=[],r=[];function o(x){g.camera=x,t.length=0,r.length=0}function l(x){t.push(x)}function u(x){r.push(x)}function d(){e.setup(t)}function h(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function Uw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new H0(s),e.set(o,[d])):l>=u.length?(d=new H0(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class Ow extends xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kw extends xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zw=`uniform sampler2D shadow_pass;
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
}`;function Bw(s,e,t){let r=new nf;const o=new Re,l=new Re,u=new Jt,d=new Ow({depthPacking:Ly}),h=new kw,g={},x=t.maxTextureSize,v={[Fr]:Gn,[Gn]:Fr,[Zn]:Zn},S=new zr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Fw,fragmentShader:zw}),E=S.clone();E.defines.HORIZONTAL_PASS=1;const y=new An;y.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new gt(y,S),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eg;let m=this.type;this.render=function(I,D,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const R=s.getRenderTarget(),b=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),J=s.state;J.setBlending(Or),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const $=m!==Ji&&this.type===Ji,oe=m===Ji&&this.type!==Ji;for(let ae=0,ie=I.length;ae<ie;ae++){const de=I[ae],j=de.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const he=j.getFrameExtents();if(o.multiply(he),l.copy(j.mapSize),(o.x>x||o.y>x)&&(o.x>x&&(l.x=Math.floor(x/he.x),o.x=l.x*he.x,j.mapSize.x=l.x),o.y>x&&(l.y=Math.floor(x/he.y),o.y=l.y*he.y,j.mapSize.y=l.y)),j.map===null||$===!0||oe===!0){const z=this.type!==Ji?{minFilter:Ei,magFilter:Ei}:{};j.map!==null&&j.map.dispose(),j.map=new fs(o.x,o.y,z),j.map.texture.name=de.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const le=j.getViewportCount();for(let z=0;z<le;z++){const se=j.getViewport(z);u.set(l.x*se.x,l.y*se.y,l.x*se.z,l.y*se.w),J.viewport(u),j.updateMatrices(de,z),r=j.getFrustum(),w(D,F,j.camera,de,this.type)}j.isPointLightShadow!==!0&&this.type===Ji&&C(j,F),j.needsUpdate=!1}m=this.type,M.needsUpdate=!1,s.setRenderTarget(R,b,k)};function C(I,D){const F=e.update(T);S.defines.VSM_SAMPLES!==I.blurSamples&&(S.defines.VSM_SAMPLES=I.blurSamples,E.defines.VSM_SAMPLES=I.blurSamples,S.needsUpdate=!0,E.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new fs(o.x,o.y)),S.uniforms.shadow_pass.value=I.map.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(D,null,F,S,T,null),E.uniforms.shadow_pass.value=I.mapPass.texture,E.uniforms.resolution.value=I.mapSize,E.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(D,null,F,E,T,null)}function L(I,D,F,R){let b=null;const k=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(k!==void 0)b=k;else if(b=F.isPointLight===!0?h:d,s.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const J=b.uuid,$=D.uuid;let oe=g[J];oe===void 0&&(oe={},g[J]=oe);let ae=oe[$];ae===void 0&&(ae=b.clone(),oe[$]=ae,D.addEventListener("dispose",B)),b=ae}if(b.visible=D.visible,b.wireframe=D.wireframe,R===Ji?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:v[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,F.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const J=s.properties.get(b);J.light=F}return b}function w(I,D,F,R,b){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===Ji)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);const $=e.update(I),oe=I.material;if(Array.isArray(oe)){const ae=$.groups;for(let ie=0,de=ae.length;ie<de;ie++){const j=ae[ie],he=oe[j.materialIndex];if(he&&he.visible){const le=L(I,he,R,b);I.onBeforeShadow(s,I,D,F,$,le,j),s.renderBufferDirect(F,null,$,le,I,j),I.onAfterShadow(s,I,D,F,$,le,j)}}}else if(oe.visible){const ae=L(I,oe,R,b);I.onBeforeShadow(s,I,D,F,$,ae,null),s.renderBufferDirect(F,null,$,ae,I,null),I.onAfterShadow(s,I,D,F,$,ae,null)}}const J=I.children;for(let $=0,oe=J.length;$<oe;$++)w(J[$],D,F,R,b)}function B(I){I.target.removeEventListener("dispose",B);for(const F in g){const R=g[F],b=I.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}const Hw={[Qd]:eh,[th]:rh,[nh]:sh,[po]:ih,[eh]:Qd,[rh]:th,[sh]:nh,[ih]:po};function jw(s,e){function t(){let W=!1;const Le=new Jt;let ce=null;const me=new Jt(0,0,0,0);return{setMask:function(Oe){ce!==Oe&&!W&&(s.colorMask(Oe,Oe,Oe,Oe),ce=Oe)},setLocked:function(Oe){W=Oe},setClear:function(Oe,Ie,ut,Ht,rn){rn===!0&&(Oe*=Ht,Ie*=Ht,ut*=Ht),Le.set(Oe,Ie,ut,Ht),me.equals(Le)===!1&&(s.clearColor(Oe,Ie,ut,Ht),me.copy(Le))},reset:function(){W=!1,ce=null,me.set(-1,0,0,0)}}}function r(){let W=!1,Le=!1,ce=null,me=null,Oe=null;return{setReversed:function(Ie){if(Le!==Ie){const ut=e.get("EXT_clip_control");Le?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const Ht=Oe;Oe=null,this.setClear(Ht)}Le=Ie},getReversed:function(){return Le},setTest:function(Ie){Ie?fe(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(Ie){ce!==Ie&&!W&&(s.depthMask(Ie),ce=Ie)},setFunc:function(Ie){if(Le&&(Ie=Hw[Ie]),me!==Ie){switch(Ie){case Qd:s.depthFunc(s.NEVER);break;case eh:s.depthFunc(s.ALWAYS);break;case th:s.depthFunc(s.LESS);break;case po:s.depthFunc(s.LEQUAL);break;case nh:s.depthFunc(s.EQUAL);break;case ih:s.depthFunc(s.GEQUAL);break;case rh:s.depthFunc(s.GREATER);break;case sh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Ie}},setLocked:function(Ie){W=Ie},setClear:function(Ie){Oe!==Ie&&(Le&&(Ie=1-Ie),s.clearDepth(Ie),Oe=Ie)},reset:function(){W=!1,ce=null,me=null,Oe=null,Le=!1}}}function o(){let W=!1,Le=null,ce=null,me=null,Oe=null,Ie=null,ut=null,Ht=null,rn=null;return{setTest:function(bt){W||(bt?fe(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(bt){Le!==bt&&!W&&(s.stencilMask(bt),Le=bt)},setFunc:function(bt,Un,Cn){(ce!==bt||me!==Un||Oe!==Cn)&&(s.stencilFunc(bt,Un,Cn),ce=bt,me=Un,Oe=Cn)},setOp:function(bt,Un,Cn){(Ie!==bt||ut!==Un||Ht!==Cn)&&(s.stencilOp(bt,Un,Cn),Ie=bt,ut=Un,Ht=Cn)},setLocked:function(bt){W=bt},setClear:function(bt){rn!==bt&&(s.clearStencil(bt),rn=bt)},reset:function(){W=!1,Le=null,ce=null,me=null,Oe=null,Ie=null,ut=null,Ht=null,rn=null}}}const l=new t,u=new r,d=new o,h=new WeakMap,g=new WeakMap;let x={},v={},S=new WeakMap,E=[],y=null,T=!1,M=null,m=null,C=null,L=null,w=null,B=null,I=null,D=new _t(0,0,0),F=0,R=!1,b=null,k=null,J=null,$=null,oe=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ie=!1,de=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(j)[1]),ie=de>=1):j.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ie=de>=2);let he=null,le={};const z=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),Ne=new Jt().fromArray(z),Z=new Jt().fromArray(se);function ue(W,Le,ce,me){const Oe=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(W,Ie),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<ce;ut++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(Le,0,s.RGBA,1,1,me,0,s.RGBA,s.UNSIGNED_BYTE,Oe):s.texImage2D(Le+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Oe);return Ie}const ge={};ge[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),fe(s.DEPTH_TEST),u.setFunc(po),pt(!1),ht(Xm),fe(s.CULL_FACE),X(Or);function fe(W){x[W]!==!0&&(s.enable(W),x[W]=!0)}function Ae(W){x[W]!==!1&&(s.disable(W),x[W]=!1)}function be(W,Le){return v[W]!==Le?(s.bindFramebuffer(W,Le),v[W]=Le,W===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Le),W===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Le),!0):!1}function We(W,Le){let ce=E,me=!1;if(W){ce=S.get(Le),ce===void 0&&(ce=[],S.set(Le,ce));const Oe=W.textures;if(ce.length!==Oe.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,ut=Oe.length;Ie<ut;Ie++)ce[Ie]=s.COLOR_ATTACHMENT0+Ie;ce.length=Oe.length,me=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,me=!0);me&&s.drawBuffers(ce)}function wt(W){return y!==W?(s.useProgram(W),y=W,!0):!1}const xt={[ls]:s.FUNC_ADD,[sy]:s.FUNC_SUBTRACT,[oy]:s.FUNC_REVERSE_SUBTRACT};xt[ay]=s.MIN,xt[ly]=s.MAX;const Lt={[cy]:s.ZERO,[uy]:s.ONE,[dy]:s.SRC_COLOR,[Zd]:s.SRC_ALPHA,[xy]:s.SRC_ALPHA_SATURATE,[my]:s.DST_COLOR,[fy]:s.DST_ALPHA,[hy]:s.ONE_MINUS_SRC_COLOR,[Jd]:s.ONE_MINUS_SRC_ALPHA,[gy]:s.ONE_MINUS_DST_COLOR,[py]:s.ONE_MINUS_DST_ALPHA,[vy]:s.CONSTANT_COLOR,[_y]:s.ONE_MINUS_CONSTANT_COLOR,[yy]:s.CONSTANT_ALPHA,[Sy]:s.ONE_MINUS_CONSTANT_ALPHA};function X(W,Le,ce,me,Oe,Ie,ut,Ht,rn,bt){if(W===Or){T===!0&&(Ae(s.BLEND),T=!1);return}if(T===!1&&(fe(s.BLEND),T=!0),W!==ry){if(W!==M||bt!==R){if((m!==ls||w!==ls)&&(s.blendEquation(s.FUNC_ADD),m=ls,w=ls),bt)switch(W){case uo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.ONE,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case uo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ym:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $m:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}C=null,L=null,B=null,I=null,D.set(0,0,0),F=0,M=W,R=bt}return}Oe=Oe||Le,Ie=Ie||ce,ut=ut||me,(Le!==m||Oe!==w)&&(s.blendEquationSeparate(xt[Le],xt[Oe]),m=Le,w=Oe),(ce!==C||me!==L||Ie!==B||ut!==I)&&(s.blendFuncSeparate(Lt[ce],Lt[me],Lt[Ie],Lt[ut]),C=ce,L=me,B=Ie,I=ut),(Ht.equals(D)===!1||rn!==F)&&(s.blendColor(Ht.r,Ht.g,Ht.b,rn),D.copy(Ht),F=rn),M=W,R=!1}function qt(W,Le){W.side===Zn?Ae(s.CULL_FACE):fe(s.CULL_FACE);let ce=W.side===Gn;Le&&(ce=!ce),pt(ce),W.blending===uo&&W.transparent===!1?X(Or):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const me=W.stencilWrite;d.setTest(me),me&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Dt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(W){b!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),b=W)}function ht(W){W!==ny?(fe(s.CULL_FACE),W!==k&&(W===Xm?s.cullFace(s.BACK):W===iy?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),k=W}function Je(W){W!==J&&(ie&&s.lineWidth(W),J=W)}function Dt(W,Le,ce){W?(fe(s.POLYGON_OFFSET_FILL),($!==Le||oe!==ce)&&(s.polygonOffset(Le,ce),$=Le,oe=ce)):Ae(s.POLYGON_OFFSET_FILL)}function Ze(W){W?fe(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function U(W){W===void 0&&(W=s.TEXTURE0+ae-1),he!==W&&(s.activeTexture(W),he=W)}function N(W,Le,ce){ce===void 0&&(he===null?ce=s.TEXTURE0+ae-1:ce=he);let me=le[ce];me===void 0&&(me={type:void 0,texture:void 0},le[ce]=me),(me.type!==W||me.texture!==Le)&&(he!==ce&&(s.activeTexture(ce),he=ce),s.bindTexture(W,Le||ge[W]),me.type=W,me.texture=Le)}function ee(){const W=le[he];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function xe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Xe(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function it(W){Ne.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Ne.copy(W))}function He(W){Z.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function yt(W,Le){let ce=g.get(Le);ce===void 0&&(ce=new WeakMap,g.set(Le,ce));let me=ce.get(W);me===void 0&&(me=s.getUniformBlockIndex(Le,W.name),ce.set(W,me))}function ct(W,Le){const me=g.get(Le).get(W);h.get(Le)!==me&&(s.uniformBlockBinding(Le,me,W.__bindingPointIndex),h.set(Le,me))}function Pt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),x={},he=null,le={},v={},S=new WeakMap,E=[],y=null,T=!1,M=null,m=null,C=null,L=null,w=null,B=null,I=null,D=new _t(0,0,0),F=0,R=!1,b=null,k=null,J=null,$=null,oe=null,Ne.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:fe,disable:Ae,bindFramebuffer:be,drawBuffers:We,useProgram:wt,setBlending:X,setMaterial:qt,setFlipSided:pt,setCullFace:ht,setLineWidth:Je,setPolygonOffset:Dt,setScissorTest:Ze,activeTexture:U,bindTexture:N,unbindTexture:ee,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:Be,texImage3D:tt,updateUBOMapping:yt,uniformBlockBinding:ct,texStorage2D:vt,texStorage3D:Me,texSubImage2D:pe,texSubImage3D:Xe,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:it,viewport:He,reset:Pt}}function j0(s,e,t,r){const o=Vw(r);switch(t){case Pg:return s*e;case Dg:return s*e;case Ig:return s*e*2;case Ug:return s*e/o.components*o.byteLength;case Jh:return s*e/o.components*o.byteLength;case Og:return s*e*2/o.components*o.byteLength;case Qh:return s*e*2/o.components*o.byteLength;case Lg:return s*e*3/o.components*o.byteLength;case Mi:return s*e*4/o.components*o.byteLength;case ef:return s*e*4/o.components*o.byteLength;case lc:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case uc:case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dh:case fh:return Math.max(s,16)*Math.max(e,8)/4;case uh:case hh:return Math.max(s,8)*Math.max(e,8)/2;case ph:case mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Nh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hc:case Ph:case Lh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case kg:case Dh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ih:case Uh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vw(s){switch(s){case sr:case Cg:return{byteLength:1,components:1};case va:case Rg:case wa:return{byteLength:2,components:1};case Kh:case Zh:return{byteLength:2,components:4};case hs:case qh:case er:return{byteLength:4,components:1};case Ng:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Gw(s,e,t,r,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Re,x=new WeakMap;let v;const S=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,N){return E?new OffscreenCanvas(U,N):_c("canvas")}function T(U,N,ee){let xe=1;const _e=Ze(U);if((_e.width>ee||_e.height>ee)&&(xe=ee/Math.max(_e.width,_e.height)),xe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pe=Math.floor(xe*_e.width),Xe=Math.floor(xe*_e.height);v===void 0&&(v=y(pe,Xe));const Pe=N?y(pe,Xe):v;return Pe.width=pe,Pe.height=Xe,Pe.getContext("2d").drawImage(U,0,0,pe,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+pe+"x"+Xe+")."),Pe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),U;return U}function M(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function C(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(U,N,ee,xe,_e=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pe=N;if(N===s.RED&&(ee===s.FLOAT&&(pe=s.R32F),ee===s.HALF_FLOAT&&(pe=s.R16F),ee===s.UNSIGNED_BYTE&&(pe=s.R8)),N===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.R8UI),ee===s.UNSIGNED_SHORT&&(pe=s.R16UI),ee===s.UNSIGNED_INT&&(pe=s.R32UI),ee===s.BYTE&&(pe=s.R8I),ee===s.SHORT&&(pe=s.R16I),ee===s.INT&&(pe=s.R32I)),N===s.RG&&(ee===s.FLOAT&&(pe=s.RG32F),ee===s.HALF_FLOAT&&(pe=s.RG16F),ee===s.UNSIGNED_BYTE&&(pe=s.RG8)),N===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ee===s.UNSIGNED_INT&&(pe=s.RG32UI),ee===s.BYTE&&(pe=s.RG8I),ee===s.SHORT&&(pe=s.RG16I),ee===s.INT&&(pe=s.RG32I)),N===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ee===s.UNSIGNED_INT&&(pe=s.RGB32UI),ee===s.BYTE&&(pe=s.RGB8I),ee===s.SHORT&&(pe=s.RGB16I),ee===s.INT&&(pe=s.RGB32I)),N===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ee===s.BYTE&&(pe=s.RGBA8I),ee===s.SHORT&&(pe=s.RGBA16I),ee===s.INT&&(pe=s.RGBA32I)),N===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),N===s.RGBA){const Xe=_e?Tc:At.getTransfer(xe);ee===s.FLOAT&&(pe=s.RGBA32F),ee===s.HALF_FLOAT&&(pe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(pe=Xe===Ut?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function w(U,N){let ee;return U?N===null||N===hs||N===xo?ee=s.DEPTH24_STENCIL8:N===er?ee=s.DEPTH32F_STENCIL8:N===va&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===hs||N===xo?ee=s.DEPTH_COMPONENT24:N===er?ee=s.DEPTH_COMPONENT32F:N===va&&(ee=s.DEPTH_COMPONENT16),ee}function B(U,N){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ei&&U.minFilter!==Di?Math.log2(Math.max(N.width,N.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?N.mipmaps.length:1}function I(U){const N=U.target;N.removeEventListener("dispose",I),F(N),N.isVideoTexture&&x.delete(N)}function D(U){const N=U.target;N.removeEventListener("dispose",D),b(N)}function F(U){const N=r.get(U);if(N.__webglInit===void 0)return;const ee=U.source,xe=S.get(ee);if(xe){const _e=xe[N.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&R(U),Object.keys(xe).length===0&&S.delete(ee)}r.remove(U)}function R(U){const N=r.get(U);s.deleteTexture(N.__webglTexture);const ee=U.source,xe=S.get(ee);delete xe[N.__cacheKey],u.memory.textures--}function b(U){const N=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(N.__webglFramebuffer[xe]))for(let _e=0;_e<N.__webglFramebuffer[xe].length;_e++)s.deleteFramebuffer(N.__webglFramebuffer[xe][_e]);else s.deleteFramebuffer(N.__webglFramebuffer[xe]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[xe])}else{if(Array.isArray(N.__webglFramebuffer))for(let xe=0;xe<N.__webglFramebuffer.length;xe++)s.deleteFramebuffer(N.__webglFramebuffer[xe]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let xe=0;xe<N.__webglColorRenderbuffer.length;xe++)N.__webglColorRenderbuffer[xe]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[xe]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}const ee=U.textures;for(let xe=0,_e=ee.length;xe<_e;xe++){const pe=r.get(ee[xe]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),u.memory.textures--),r.remove(ee[xe])}r.remove(U)}let k=0;function J(){k=0}function $(){const U=k;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),k+=1,U}function oe(U){const N=[];return N.push(U.wrapS),N.push(U.wrapT),N.push(U.wrapR||0),N.push(U.magFilter),N.push(U.minFilter),N.push(U.anisotropy),N.push(U.internalFormat),N.push(U.format),N.push(U.type),N.push(U.generateMipmaps),N.push(U.premultiplyAlpha),N.push(U.flipY),N.push(U.unpackAlignment),N.push(U.colorSpace),N.join()}function ae(U,N){const ee=r.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){const xe=U.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ee,U,N);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+N)}function ie(U,N){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){Z(ee,U,N);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+N)}function de(U,N){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){Z(ee,U,N);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+N)}function j(U,N){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){ue(ee,U,N);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+N)}const he={[lh]:s.REPEAT,[us]:s.CLAMP_TO_EDGE,[ch]:s.MIRRORED_REPEAT},le={[Ei]:s.NEAREST,[Ny]:s.NEAREST_MIPMAP_NEAREST,[Ll]:s.NEAREST_MIPMAP_LINEAR,[Di]:s.LINEAR,[pd]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},z={[Iy]:s.NEVER,[By]:s.ALWAYS,[Uy]:s.LESS,[zg]:s.LEQUAL,[Oy]:s.EQUAL,[zy]:s.GEQUAL,[ky]:s.GREATER,[Fy]:s.NOTEQUAL};function se(U,N){if(N.type===er&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Di||N.magFilter===pd||N.magFilter===Ll||N.magFilter===ds||N.minFilter===Di||N.minFilter===pd||N.minFilter===Ll||N.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,he[N.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,he[N.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,he[N.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,le[N.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,le[N.minFilter]),N.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,z[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Ei||N.minFilter!==Ll&&N.minFilter!==ds||N.type===er&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||r.get(N).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,o.getMaxAnisotropy())),r.get(N).__currentAnisotropy=N.anisotropy}}}function Ne(U,N){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,N.addEventListener("dispose",I));const xe=N.source;let _e=S.get(xe);_e===void 0&&(_e={},S.set(xe,_e));const pe=oe(N);if(pe!==U.__cacheKey){_e[pe]===void 0&&(_e[pe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),_e[pe].usedTimes++;const Xe=_e[U.__cacheKey];Xe!==void 0&&(_e[U.__cacheKey].usedTimes--,Xe.usedTimes===0&&R(N)),U.__cacheKey=pe,U.__webglTexture=_e[pe].texture}return ee}function Z(U,N,ee){let xe=s.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(xe=s.TEXTURE_2D_ARRAY),N.isData3DTexture&&(xe=s.TEXTURE_3D);const _e=Ne(U,N),pe=N.source;t.bindTexture(xe,U.__webglTexture,s.TEXTURE0+ee);const Xe=r.get(pe);if(pe.version!==Xe.__version||_e===!0){t.activeTexture(s.TEXTURE0+ee);const Pe=At.getPrimaries(At.workingColorSpace),Fe=N.colorSpace===Ir?null:At.getPrimaries(N.colorSpace),vt=N.colorSpace===Ir||Pe===Fe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Me=T(N.image,!1,o.maxTextureSize);Me=Dt(N,Me);const Be=l.convert(N.format,N.colorSpace),tt=l.convert(N.type);let it=L(N.internalFormat,Be,tt,N.colorSpace,N.isVideoTexture);se(xe,N);let He;const yt=N.mipmaps,ct=N.isVideoTexture!==!0,Pt=Xe.__version===void 0||_e===!0,W=pe.dataReady,Le=B(N,Me);if(N.isDepthTexture)it=w(N.format===vo,N.type),Pt&&(ct?t.texStorage2D(s.TEXTURE_2D,1,it,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,Be,tt,null));else if(N.isDataTexture)if(yt.length>0){ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,Le,it,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)He=yt[ce],ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,He.width,He.height,Be,tt,He.data):t.texImage2D(s.TEXTURE_2D,ce,it,He.width,He.height,0,Be,tt,He.data);N.generateMipmaps=!1}else ct?(Pt&&t.texStorage2D(s.TEXTURE_2D,Le,it,Me.width,Me.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,Be,tt,Me.data)):t.texImage2D(s.TEXTURE_2D,0,it,Me.width,Me.height,0,Be,tt,Me.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ct&&Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,it,yt[0].width,yt[0].height,Me.depth);for(let ce=0,me=yt.length;ce<me;ce++)if(He=yt[ce],N.format!==Mi)if(Be!==null)if(ct){if(W)if(N.layerUpdates.size>0){const Oe=j0(He.width,He.height,N.format,N.type);for(const Ie of N.layerUpdates){const ut=He.data.subarray(Ie*Oe/He.data.BYTES_PER_ELEMENT,(Ie+1)*Oe/He.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Ie,He.width,He.height,1,Be,ut)}N.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,He.width,He.height,Me.depth,Be,He.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,it,He.width,He.height,Me.depth,0,He.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,He.width,He.height,Me.depth,Be,tt,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,it,He.width,He.height,Me.depth,0,Be,tt,He.data)}else{ct&&Pt&&t.texStorage2D(s.TEXTURE_2D,Le,it,yt[0].width,yt[0].height);for(let ce=0,me=yt.length;ce<me;ce++)He=yt[ce],N.format!==Mi?Be!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,He.width,He.height,Be,He.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,it,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,He.width,He.height,Be,tt,He.data):t.texImage2D(s.TEXTURE_2D,ce,it,He.width,He.height,0,Be,tt,He.data)}else if(N.isDataArrayTexture)if(ct){if(Pt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Le,it,Me.width,Me.height,Me.depth),W)if(N.layerUpdates.size>0){const ce=j0(Me.width,Me.height,N.format,N.type);for(const me of N.layerUpdates){const Oe=Me.data.subarray(me*ce/Me.data.BYTES_PER_ELEMENT,(me+1)*ce/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,me,Me.width,Me.height,1,Be,tt,Oe)}N.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Be,tt,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,it,Me.width,Me.height,Me.depth,0,Be,tt,Me.data);else if(N.isData3DTexture)ct?(Pt&&t.texStorage3D(s.TEXTURE_3D,Le,it,Me.width,Me.height,Me.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Be,tt,Me.data)):t.texImage3D(s.TEXTURE_3D,0,it,Me.width,Me.height,Me.depth,0,Be,tt,Me.data);else if(N.isFramebufferTexture){if(Pt)if(ct)t.texStorage2D(s.TEXTURE_2D,Le,it,Me.width,Me.height);else{let ce=Me.width,me=Me.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,it,ce,me,0,Be,tt,null),ce>>=1,me>>=1}}else if(yt.length>0){if(ct&&Pt){const ce=Ze(yt[0]);t.texStorage2D(s.TEXTURE_2D,Le,it,ce.width,ce.height)}for(let ce=0,me=yt.length;ce<me;ce++)He=yt[ce],ct?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Be,tt,He):t.texImage2D(s.TEXTURE_2D,ce,it,Be,tt,He);N.generateMipmaps=!1}else if(ct){if(Pt){const ce=Ze(Me);t.texStorage2D(s.TEXTURE_2D,Le,it,ce.width,ce.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Be,tt,Me)}else t.texImage2D(s.TEXTURE_2D,0,it,Be,tt,Me);M(N)&&m(xe),Xe.__version=pe.version,N.onUpdate&&N.onUpdate(N)}U.__version=N.version}function ue(U,N,ee){if(N.image.length!==6)return;const xe=Ne(U,N),_e=N.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+ee);const pe=r.get(_e);if(_e.version!==pe.__version||xe===!0){t.activeTexture(s.TEXTURE0+ee);const Xe=At.getPrimaries(At.workingColorSpace),Pe=N.colorSpace===Ir?null:At.getPrimaries(N.colorSpace),Fe=N.colorSpace===Ir||Xe===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,N.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,N.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const vt=N.isCompressedTexture||N.image[0].isCompressedTexture,Me=N.image[0]&&N.image[0].isDataTexture,Be=[];for(let me=0;me<6;me++)!vt&&!Me?Be[me]=T(N.image[me],!0,o.maxCubemapSize):Be[me]=Me?N.image[me].image:N.image[me],Be[me]=Dt(N,Be[me]);const tt=Be[0],it=l.convert(N.format,N.colorSpace),He=l.convert(N.type),yt=L(N.internalFormat,it,He,N.colorSpace),ct=N.isVideoTexture!==!0,Pt=pe.__version===void 0||xe===!0,W=_e.dataReady;let Le=B(N,tt);se(s.TEXTURE_CUBE_MAP,N);let ce;if(vt){ct&&Pt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,yt,tt.width,tt.height);for(let me=0;me<6;me++){ce=Be[me].mipmaps;for(let Oe=0;Oe<ce.length;Oe++){const Ie=ce[Oe];N.format!==Mi?it!==null?ct?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,Ie.width,Ie.height,it,Ie.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,yt,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,0,0,Ie.width,Ie.height,it,He,Ie.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe,yt,Ie.width,Ie.height,0,it,He,Ie.data)}}}else{if(ce=N.mipmaps,ct&&Pt){ce.length>0&&Le++;const me=Ze(Be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Le,yt,me.width,me.height)}for(let me=0;me<6;me++)if(Me){ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Be[me].width,Be[me].height,it,He,Be[me].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,Be[me].width,Be[me].height,0,it,He,Be[me].data);for(let Oe=0;Oe<ce.length;Oe++){const ut=ce[Oe].image[me].image;ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,ut.width,ut.height,it,He,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,yt,ut.width,ut.height,0,it,He,ut.data)}}else{ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,it,He,Be[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,yt,it,He,Be[me]);for(let Oe=0;Oe<ce.length;Oe++){const Ie=ce[Oe];ct?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,0,0,it,He,Ie.image[me]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe+1,yt,it,He,Ie.image[me])}}}M(N)&&m(s.TEXTURE_CUBE_MAP),pe.__version=_e.version,N.onUpdate&&N.onUpdate(N)}U.__version=N.version}function ge(U,N,ee,xe,_e,pe){const Xe=l.convert(ee.format,ee.colorSpace),Pe=l.convert(ee.type),Fe=L(ee.internalFormat,Xe,Pe,ee.colorSpace),vt=r.get(N),Me=r.get(ee);if(Me.__renderTarget=N,!vt.__hasExternalTextures){const Be=Math.max(1,N.width>>pe),tt=Math.max(1,N.height>>pe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,pe,Fe,Be,tt,N.depth,0,Xe,Pe,null):t.texImage2D(_e,pe,Fe,Be,tt,0,Xe,Pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),ht(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,0,pt(N)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xe,_e,Me.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(U,N,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,U),N.depthBuffer){const xe=N.depthTexture,_e=xe&&xe.isDepthTexture?xe.type:null,pe=w(N.stencilBuffer,_e),Xe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=pt(N);ht(N)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,pe,N.width,N.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,pe,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,pe,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,U)}else{const xe=N.textures;for(let _e=0;_e<xe.length;_e++){const pe=xe[_e],Xe=l.convert(pe.format,pe.colorSpace),Pe=l.convert(pe.type),Fe=L(pe.internalFormat,Xe,Pe,pe.colorSpace),vt=pt(N);ee&&ht(N)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,Fe,N.width,N.height):ht(N)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,Fe,N.width,N.height):s.renderbufferStorage(s.RENDERBUFFER,Fe,N.width,N.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(U,N){if(N&&N.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=r.get(N.depthTexture);xe.__renderTarget=N,(!xe.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),ae(N.depthTexture,0);const _e=xe.__webglTexture,pe=pt(N);if(N.depthTexture.format===ho)ht(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(N.depthTexture.format===vo)ht(N)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function be(U){const N=r.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==U.depthTexture){const xe=U.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),xe){const _e=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,xe.removeEventListener("dispose",_e)};xe.addEventListener("dispose",_e),N.__depthDisposeCallback=_e}N.__boundDepthTexture=xe}if(U.depthTexture&&!N.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Ae(N.__webglFramebuffer,U)}else if(ee){N.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer[xe]),N.__webglDepthbuffer[xe]===void 0)N.__webglDepthbuffer[xe]=s.createRenderbuffer(),fe(N.__webglDepthbuffer[xe],U,!1);else{const _e=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=N.__webglDepthbuffer[xe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=s.createRenderbuffer(),fe(N.__webglDepthbuffer,U,!1);else{const xe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function We(U,N,ee){const xe=r.get(U);N!==void 0&&ge(xe.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&be(U)}function wt(U){const N=U.texture,ee=r.get(U),xe=r.get(N);U.addEventListener("dispose",D);const _e=U.textures,pe=U.isWebGLCubeRenderTarget===!0,Xe=_e.length>1;if(Xe||(xe.__webglTexture===void 0&&(xe.__webglTexture=s.createTexture()),xe.__version=N.version,u.memory.textures++),pe){ee.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(N.mipmaps&&N.mipmaps.length>0){ee.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<N.mipmaps.length;Fe++)ee.__webglFramebuffer[Pe][Fe]=s.createFramebuffer()}else ee.__webglFramebuffer[Pe]=s.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Pe=0;Pe<N.mipmaps.length;Pe++)ee.__webglFramebuffer[Pe]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const vt=r.get(_e[Pe]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),u.memory.textures++)}if(U.samples>0&&ht(U)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Pe=0;Pe<_e.length;Pe++){const Fe=_e[Pe];ee.__webglColorRenderbuffer[Pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Pe]);const vt=l.convert(Fe.format,Fe.colorSpace),Me=l.convert(Fe.type),Be=L(Fe.internalFormat,vt,Me,Fe.colorSpace,U.isXRRenderTarget===!0),tt=pt(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Be,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,xe.__webglTexture),se(s.TEXTURE_CUBE_MAP,N);for(let Pe=0;Pe<6;Pe++)if(N.mipmaps&&N.mipmaps.length>0)for(let Fe=0;Fe<N.mipmaps.length;Fe++)ge(ee.__webglFramebuffer[Pe][Fe],U,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else ge(ee.__webglFramebuffer[Pe],U,N,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);M(N)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Xe){for(let Pe=0,Fe=_e.length;Pe<Fe;Pe++){const vt=_e[Pe],Me=r.get(vt);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),se(s.TEXTURE_2D,vt),ge(ee.__webglFramebuffer,U,vt,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,0),M(vt)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Pe=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Pe,xe.__webglTexture),se(Pe,N),N.mipmaps&&N.mipmaps.length>0)for(let Fe=0;Fe<N.mipmaps.length;Fe++)ge(ee.__webglFramebuffer[Fe],U,N,s.COLOR_ATTACHMENT0,Pe,Fe);else ge(ee.__webglFramebuffer,U,N,s.COLOR_ATTACHMENT0,Pe,0);M(N)&&m(Pe),t.unbindTexture()}U.depthBuffer&&be(U)}function xt(U){const N=U.textures;for(let ee=0,xe=N.length;ee<xe;ee++){const _e=N[ee];if(M(_e)){const pe=C(U),Xe=r.get(_e).__webglTexture;t.bindTexture(pe,Xe),m(pe),t.unbindTexture()}}}const Lt=[],X=[];function qt(U){if(U.samples>0){if(ht(U)===!1){const N=U.textures,ee=U.width,xe=U.height;let _e=s.COLOR_BUFFER_BIT;const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=r.get(U),Pe=N.length>1;if(Pe)for(let Fe=0;Fe<N.length;Fe++)t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Fe=0;Fe<N.length;Fe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const vt=r.get(N[Fe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,vt,0)}s.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,_e,s.NEAREST),h===!0&&(Lt.length=0,X.length=0,Lt.push(s.COLOR_ATTACHMENT0+Fe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Lt.push(pe),X.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<N.length;Fe++){t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Fe]);const vt=r.get(N[Fe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Fe,s.TEXTURE_2D,vt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&h){const N=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[N])}}}function pt(U){return Math.min(o.maxSamples,U.samples)}function ht(U){const N=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function Je(U){const N=u.render.frame;x.get(U)!==N&&(x.set(U,N),U.update())}function Dt(U,N){const ee=U.colorSpace,xe=U.format,_e=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==So&&ee!==Ir&&(At.getTransfer(ee)===Ut?(xe!==Mi||_e!==sr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),N}function Ze(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(g.width=U.naturalWidth||U.width,g.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(g.width=U.displayWidth,g.height=U.displayHeight):(g.width=U.width,g.height=U.height),g}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.setTexture2D=ae,this.setTexture2DArray=ie,this.setTexture3D=de,this.setTextureCube=j,this.rebindTextures=We,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ht}function Ww(s,e){function t(r,o=Ir){let l;const u=At.getTransfer(o);if(r===sr)return s.UNSIGNED_BYTE;if(r===Kh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Zh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ng)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Cg)return s.BYTE;if(r===Rg)return s.SHORT;if(r===va)return s.UNSIGNED_SHORT;if(r===qh)return s.INT;if(r===hs)return s.UNSIGNED_INT;if(r===er)return s.FLOAT;if(r===wa)return s.HALF_FLOAT;if(r===Pg)return s.ALPHA;if(r===Lg)return s.RGB;if(r===Mi)return s.RGBA;if(r===Dg)return s.LUMINANCE;if(r===Ig)return s.LUMINANCE_ALPHA;if(r===ho)return s.DEPTH_COMPONENT;if(r===vo)return s.DEPTH_STENCIL;if(r===Ug)return s.RED;if(r===Jh)return s.RED_INTEGER;if(r===Og)return s.RG;if(r===Qh)return s.RG_INTEGER;if(r===ef)return s.RGBA_INTEGER;if(r===lc||r===cc||r===uc||r===dc)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===lc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===lc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uh||r===dh||r===hh||r===fh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===uh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===dh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ph||r===mh||r===gh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===ph||r===mh)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===gh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xh||r===vh||r===_h||r===yh||r===Sh||r===Mh||r===Eh||r===wh||r===bh||r===Th||r===Ah||r===Ch||r===Rh||r===Nh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===xh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===_h)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Sh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Mh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Eh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Th)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ah)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ch)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Rh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nh)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hc||r===Ph||r===Lh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===hc)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ph)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===kg||r===Dh||r===Ih||r===Uh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===hc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Dh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ih)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Uh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===xo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Xw extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ui extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yw={type:"move"};class jd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,g=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(g&&e.hand){u=!0;for(const T of e.hand.values()){const M=t.getJointPose(T,r),m=this._getHandJoint(g,T);M!==null&&(m.matrix.fromArray(M.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=M.radius),m.visible=M!==null}const x=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],S=x.position.distanceTo(v.position),E=.02,y=.005;g.inputState.pinching&&S>E+y?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=E-y&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Yw)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),g!==null&&(g.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ui;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const $w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qw=`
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

}`;class Kw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new In,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new zr({vertexShader:$w,fragmentShader:qw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Br(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zw extends gs{constructor(e,t){super();const r=this;let o=null,l=1,u=null,d="local-floor",h=1,g=null,x=null,v=null,S=null,E=null,y=null;const T=new Kw,M=t.getContextAttributes();let m=null,C=null;const L=[],w=[],B=new Re;let I=null;const D=new li;D.viewport=new Jt;const F=new li;F.viewport=new Jt;const R=[D,F],b=new Xw;let k=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ue=L[Z];return ue===void 0&&(ue=new jd,L[Z]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Z){let ue=L[Z];return ue===void 0&&(ue=new jd,L[Z]=ue),ue.getGripSpace()},this.getHand=function(Z){let ue=L[Z];return ue===void 0&&(ue=new jd,L[Z]=ue),ue.getHandSpace()};function $(Z){const ue=w.indexOf(Z.inputSource);if(ue===-1)return;const ge=L[ue];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,g||u),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function oe(){o.removeEventListener("select",$),o.removeEventListener("selectstart",$),o.removeEventListener("selectend",$),o.removeEventListener("squeeze",$),o.removeEventListener("squeezestart",$),o.removeEventListener("squeezeend",$),o.removeEventListener("end",oe),o.removeEventListener("inputsourceschange",ae);for(let Z=0;Z<L.length;Z++){const ue=w[Z];ue!==null&&(w[Z]=null,L[Z].disconnect(ue))}k=null,J=null,T.reset(),e.setRenderTarget(m),E=null,S=null,v=null,o=null,C=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){l=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){d=Z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||u},this.setReferenceSpace=function(Z){g=Z},this.getBaseLayer=function(){return S!==null?S:E},this.getBinding=function(){return v},this.getFrame=function(){return y},this.getSession=function(){return o},this.setSession=async function(Z){if(o=Z,o!==null){if(m=e.getRenderTarget(),o.addEventListener("select",$),o.addEventListener("selectstart",$),o.addEventListener("selectend",$),o.addEventListener("squeeze",$),o.addEventListener("squeezestart",$),o.addEventListener("squeezeend",$),o.addEventListener("end",oe),o.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),o.renderState.layers===void 0){const ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,ue),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),C=new fs(E.framebufferWidth,E.framebufferHeight,{format:Mi,type:sr,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let ue=null,ge=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=M.stencil?vo:ho,ge=M.stencil?xo:hs);const Ae={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:l};v=new XRWebGLBinding(o,t),S=v.createProjectionLayer(Ae),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),C=new fs(S.textureWidth,S.textureHeight,{format:Mi,type:sr,depthTexture:new Zg(S.textureWidth,S.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),g=null,u=await o.requestReferenceSpace(d),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ae(Z){for(let ue=0;ue<Z.removed.length;ue++){const ge=Z.removed[ue],fe=w.indexOf(ge);fe>=0&&(w[fe]=null,L[fe].disconnect(ge))}for(let ue=0;ue<Z.added.length;ue++){const ge=Z.added[ue];let fe=w.indexOf(ge);if(fe===-1){for(let be=0;be<L.length;be++)if(be>=w.length){w.push(ge),fe=be;break}else if(w[be]===null){w[be]=ge,fe=be;break}if(fe===-1)break}const Ae=L[fe];Ae&&Ae.connect(ge)}}const ie=new V,de=new V;function j(Z,ue,ge){ie.setFromMatrixPosition(ue.matrixWorld),de.setFromMatrixPosition(ge.matrixWorld);const fe=ie.distanceTo(de),Ae=ue.projectionMatrix.elements,be=ge.projectionMatrix.elements,We=Ae[14]/(Ae[10]-1),wt=Ae[14]/(Ae[10]+1),xt=(Ae[9]+1)/Ae[5],Lt=(Ae[9]-1)/Ae[5],X=(Ae[8]-1)/Ae[0],qt=(be[8]+1)/be[0],pt=We*X,ht=We*qt,Je=fe/(-X+qt),Dt=Je*-X;if(ue.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Dt),Z.translateZ(Je),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ae[10]===-1)Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Ze=We+Je,U=wt+Je,N=pt-Dt,ee=ht+(fe-Dt),xe=xt*wt/U*Ze,_e=Lt*wt/U*Ze;Z.projectionMatrix.makePerspective(N,ee,xe,_e,Ze,U),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function he(Z,ue){ue===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ue.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(o===null)return;let ue=Z.near,ge=Z.far;T.texture!==null&&(T.depthNear>0&&(ue=T.depthNear),T.depthFar>0&&(ge=T.depthFar)),b.near=F.near=D.near=ue,b.far=F.far=D.far=ge,(k!==b.near||J!==b.far)&&(o.updateRenderState({depthNear:b.near,depthFar:b.far}),k=b.near,J=b.far),D.layers.mask=Z.layers.mask|2,F.layers.mask=Z.layers.mask|4,b.layers.mask=D.layers.mask|F.layers.mask;const fe=Z.parent,Ae=b.cameras;he(b,fe);for(let be=0;be<Ae.length;be++)he(Ae[be],fe);Ae.length===2?j(b,D,F):b.projectionMatrix.copy(D.projectionMatrix),le(Z,b,fe)};function le(Z,ue,ge){ge===null?Z.matrix.copy(ue.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ue.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ue.projectionMatrix),Z.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=kh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(S===null&&E===null))return h},this.setFoveation=function(Z){h=Z,S!==null&&(S.fixedFoveation=Z),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=Z)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(b)};let z=null;function se(Z,ue){if(x=ue.getViewerPose(g||u),y=ue,x!==null){const ge=x.views;E!==null&&(e.setRenderTargetFramebuffer(C,E.framebuffer),e.setRenderTarget(C));let fe=!1;ge.length!==b.cameras.length&&(b.cameras.length=0,fe=!0);for(let be=0;be<ge.length;be++){const We=ge[be];let wt=null;if(E!==null)wt=E.getViewport(We);else{const Lt=v.getViewSubImage(S,We);wt=Lt.viewport,be===0&&(e.setRenderTargetTextures(C,Lt.colorTexture,S.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(C))}let xt=R[be];xt===void 0&&(xt=new li,xt.layers.enable(be),xt.viewport=new Jt,R[be]=xt),xt.matrix.fromArray(We.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(We.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(wt.x,wt.y,wt.width,wt.height),be===0&&(b.matrix.copy(xt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),fe===!0&&b.cameras.push(xt)}const Ae=o.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const be=v.getDepthInformation(ge[0]);be&&be.isValid&&be.texture&&T.init(e,be,o.renderState)}}for(let ge=0;ge<L.length;ge++){const fe=w[ge],Ae=L[ge];fe!==null&&Ae!==void 0&&Ae.update(fe,ue,g||u)}z&&z(Z,ue),ue.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ue}),y=null}const Ne=new qg;Ne.setAnimationLoop(se),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}const os=new Ii,Jw=new Bt;function Qw(s,e){function t(M,m){M.matrixAutoUpdate===!0&&M.updateMatrix(),m.value.copy(M.matrix)}function r(M,m){m.color.getRGB(M.fogColor.value,Xg(s)),m.isFog?(M.fogNear.value=m.near,M.fogFar.value=m.far):m.isFogExp2&&(M.fogDensity.value=m.density)}function o(M,m,C,L,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?l(M,m):m.isMeshToonMaterial?(l(M,m),v(M,m)):m.isMeshPhongMaterial?(l(M,m),x(M,m)):m.isMeshStandardMaterial?(l(M,m),S(M,m),m.isMeshPhysicalMaterial&&E(M,m,w)):m.isMeshMatcapMaterial?(l(M,m),y(M,m)):m.isMeshDepthMaterial?l(M,m):m.isMeshDistanceMaterial?(l(M,m),T(M,m)):m.isMeshNormalMaterial?l(M,m):m.isLineBasicMaterial?(u(M,m),m.isLineDashedMaterial&&d(M,m)):m.isPointsMaterial?h(M,m,C,L):m.isSpriteMaterial?g(M,m):m.isShadowMaterial?(M.color.value.copy(m.color),M.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function l(M,m){M.opacity.value=m.opacity,m.color&&M.diffuse.value.copy(m.color),m.emissive&&M.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(M.map.value=m.map,t(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.bumpMap&&(M.bumpMap.value=m.bumpMap,t(m.bumpMap,M.bumpMapTransform),M.bumpScale.value=m.bumpScale,m.side===Gn&&(M.bumpScale.value*=-1)),m.normalMap&&(M.normalMap.value=m.normalMap,t(m.normalMap,M.normalMapTransform),M.normalScale.value.copy(m.normalScale),m.side===Gn&&M.normalScale.value.negate()),m.displacementMap&&(M.displacementMap.value=m.displacementMap,t(m.displacementMap,M.displacementMapTransform),M.displacementScale.value=m.displacementScale,M.displacementBias.value=m.displacementBias),m.emissiveMap&&(M.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,M.emissiveMapTransform)),m.specularMap&&(M.specularMap.value=m.specularMap,t(m.specularMap,M.specularMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest);const C=e.get(m),L=C.envMap,w=C.envMapRotation;L&&(M.envMap.value=L,os.copy(w),os.x*=-1,os.y*=-1,os.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),M.envMapRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(os)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=m.reflectivity,M.ior.value=m.ior,M.refractionRatio.value=m.refractionRatio),m.lightMap&&(M.lightMap.value=m.lightMap,M.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,M.lightMapTransform)),m.aoMap&&(M.aoMap.value=m.aoMap,M.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,M.aoMapTransform))}function u(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,m.map&&(M.map.value=m.map,t(m.map,M.mapTransform))}function d(M,m){M.dashSize.value=m.dashSize,M.totalSize.value=m.dashSize+m.gapSize,M.scale.value=m.scale}function h(M,m,C,L){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.size.value=m.size*C,M.scale.value=L*.5,m.map&&(M.map.value=m.map,t(m.map,M.uvTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function g(M,m){M.diffuse.value.copy(m.color),M.opacity.value=m.opacity,M.rotation.value=m.rotation,m.map&&(M.map.value=m.map,t(m.map,M.mapTransform)),m.alphaMap&&(M.alphaMap.value=m.alphaMap,t(m.alphaMap,M.alphaMapTransform)),m.alphaTest>0&&(M.alphaTest.value=m.alphaTest)}function x(M,m){M.specular.value.copy(m.specular),M.shininess.value=Math.max(m.shininess,1e-4)}function v(M,m){m.gradientMap&&(M.gradientMap.value=m.gradientMap)}function S(M,m){M.metalness.value=m.metalness,m.metalnessMap&&(M.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,M.metalnessMapTransform)),M.roughness.value=m.roughness,m.roughnessMap&&(M.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,M.roughnessMapTransform)),m.envMap&&(M.envMapIntensity.value=m.envMapIntensity)}function E(M,m,C){M.ior.value=m.ior,m.sheen>0&&(M.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),M.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(M.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,M.sheenColorMapTransform)),m.sheenRoughnessMap&&(M.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,M.sheenRoughnessMapTransform))),m.clearcoat>0&&(M.clearcoat.value=m.clearcoat,M.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(M.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,M.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(M.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&M.clearcoatNormalScale.value.negate())),m.dispersion>0&&(M.dispersion.value=m.dispersion),m.iridescence>0&&(M.iridescence.value=m.iridescence,M.iridescenceIOR.value=m.iridescenceIOR,M.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(M.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,M.iridescenceMapTransform)),m.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),m.transmission>0&&(M.transmission.value=m.transmission,M.transmissionSamplerMap.value=C.texture,M.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(M.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,M.transmissionMapTransform)),M.thickness.value=m.thickness,m.thicknessMap&&(M.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=m.attenuationDistance,M.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(M.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(M.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=m.specularIntensity,M.specularColor.value.copy(m.specularColor),m.specularColorMap&&(M.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,M.specularColorMapTransform)),m.specularIntensityMap&&(M.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,m){m.matcap&&(M.matcap.value=m.matcap)}function T(M,m){const C=e.get(m).light;M.referencePosition.value.setFromMatrixPosition(C.matrixWorld),M.nearDistance.value=C.shadow.camera.near,M.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function eb(s,e,t,r){let o={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,L){const w=L.program;r.uniformBlockBinding(C,w)}function g(C,L){let w=o[C.id];w===void 0&&(y(C),w=x(C),o[C.id]=w,C.addEventListener("dispose",M));const B=L.program;r.updateUBOMapping(C,B);const I=e.render.frame;l[C.id]!==I&&(S(C),l[C.id]=I)}function x(C){const L=v();C.__bindingPointIndex=L;const w=s.createBuffer(),B=C.__size,I=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,B,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,w),w}function v(){for(let C=0;C<d;C++)if(u.indexOf(C)===-1)return u.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(C){const L=o[C.id],w=C.uniforms,B=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let I=0,D=w.length;I<D;I++){const F=Array.isArray(w[I])?w[I]:[w[I]];for(let R=0,b=F.length;R<b;R++){const k=F[R];if(E(k,I,R,B)===!0){const J=k.__offset,$=Array.isArray(k.value)?k.value:[k.value];let oe=0;for(let ae=0;ae<$.length;ae++){const ie=$[ae],de=T(ie);typeof ie=="number"||typeof ie=="boolean"?(k.__data[0]=ie,s.bufferSubData(s.UNIFORM_BUFFER,J+oe,k.__data)):ie.isMatrix3?(k.__data[0]=ie.elements[0],k.__data[1]=ie.elements[1],k.__data[2]=ie.elements[2],k.__data[3]=0,k.__data[4]=ie.elements[3],k.__data[5]=ie.elements[4],k.__data[6]=ie.elements[5],k.__data[7]=0,k.__data[8]=ie.elements[6],k.__data[9]=ie.elements[7],k.__data[10]=ie.elements[8],k.__data[11]=0):(ie.toArray(k.__data,oe),oe+=de.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function E(C,L,w,B){const I=C.value,D=L+"_"+w;if(B[D]===void 0)return typeof I=="number"||typeof I=="boolean"?B[D]=I:B[D]=I.clone(),!0;{const F=B[D];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return B[D]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function y(C){const L=C.uniforms;let w=0;const B=16;for(let D=0,F=L.length;D<F;D++){const R=Array.isArray(L[D])?L[D]:[L[D]];for(let b=0,k=R.length;b<k;b++){const J=R[b],$=Array.isArray(J.value)?J.value:[J.value];for(let oe=0,ae=$.length;oe<ae;oe++){const ie=$[oe],de=T(ie),j=w%B,he=j%de.boundary,le=j+he;w+=he,le!==0&&B-le<de.storage&&(w+=B-le),J.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=de.storage}}}const I=w%B;return I>0&&(w+=B-I),C.__size=w,C.__cache={},this}function T(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),L}function M(C){const L=C.target;L.removeEventListener("dispose",M);const w=u.indexOf(L.__bindingPointIndex);u.splice(w,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete l[L.id]}function m(){for(const C in o)s.deleteBuffer(o[C]);u=[],o={},l={}}return{bind:h,update:g,dispose:m}}class tb{constructor(e={}){const{canvas:t=Vy(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const y=new Uint32Array(4),T=new Int32Array(4);let M=null,m=null;const C=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ai,this.toneMapping=kr,this.toneMappingExposure=1;const w=this;let B=!1,I=0,D=0,F=null,R=-1,b=null;const k=new Jt,J=new Jt;let $=null;const oe=new _t(0);let ae=0,ie=t.width,de=t.height,j=1,he=null,le=null;const z=new Jt(0,0,ie,de),se=new Jt(0,0,ie,de);let Ne=!1;const Z=new nf;let ue=!1,ge=!1;const fe=new Bt,Ae=new Bt,be=new V,We=new Jt,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Lt(){return F===null?j:1}let X=r;function qt(P,Y){return t.getContext(P,Y)}try{const P={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$h}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),X===null){const Y="webgl2";if(X=qt(Y,P),X===null)throw qt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let pt,ht,Je,Dt,Ze,U,N,ee,xe,_e,pe,Xe,Pe,Fe,vt,Me,Be,tt,it,He,yt,ct,Pt,W;function Le(){pt=new oE(X),pt.init(),ct=new Ww(X,pt),ht=new eE(X,pt,e,ct),Je=new jw(X,pt),ht.reverseDepthBuffer&&S&&Je.buffers.depth.setReversed(!0),Dt=new cE(X),Ze=new Aw,U=new Gw(X,pt,Je,Ze,ht,ct,Dt),N=new nE(w),ee=new sE(w),xe=new g1(X),Pt=new JM(X,xe),_e=new aE(X,xe,Dt,Pt),pe=new dE(X,_e,xe,Dt),it=new uE(X,ht,U),Me=new tE(Ze),Xe=new Tw(w,N,ee,pt,ht,Pt,Me),Pe=new Qw(w,Ze),Fe=new Rw,vt=new Uw(pt),tt=new ZM(w,N,ee,Je,pe,E,h),Be=new Bw(w,pe,ht),W=new eb(X,Dt,ht,Je),He=new QM(X,pt,Dt),yt=new lE(X,pt,Dt),Dt.programs=Xe.programs,w.capabilities=ht,w.extensions=pt,w.properties=Ze,w.renderLists=Fe,w.shadowMap=Be,w.state=Je,w.info=Dt}Le();const ce=new Zw(w,X);this.xr=ce,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(ie,de,!1))},this.getSize=function(P){return P.set(ie,de)},this.setSize=function(P,Y,ne=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=P,de=Y,t.width=Math.floor(P*j),t.height=Math.floor(Y*j),ne===!0&&(t.style.width=P+"px",t.style.height=Y+"px"),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(ie*j,de*j).floor()},this.setDrawingBufferSize=function(P,Y,ne){ie=P,de=Y,j=ne,t.width=Math.floor(P*ne),t.height=Math.floor(Y*ne),this.setViewport(0,0,P,Y)},this.getCurrentViewport=function(P){return P.copy(k)},this.getViewport=function(P){return P.copy(z)},this.setViewport=function(P,Y,ne,re){P.isVector4?z.set(P.x,P.y,P.z,P.w):z.set(P,Y,ne,re),Je.viewport(k.copy(z).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(se)},this.setScissor=function(P,Y,ne,re){P.isVector4?se.set(P.x,P.y,P.z,P.w):se.set(P,Y,ne,re),Je.scissor(J.copy(se).multiplyScalar(j).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(P){Je.setScissorTest(Ne=P)},this.setOpaqueSort=function(P){he=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(P=!0,Y=!0,ne=!0){let re=0;if(P){let q=!1;if(F!==null){const Te=F.texture.format;q=Te===ef||Te===Qh||Te===Jh}if(q){const Te=F.texture.type,Ee=Te===sr||Te===hs||Te===va||Te===xo||Te===Kh||Te===Zh,Ye=tt.getClearColor(),Ve=tt.getClearAlpha(),rt=Ye.r,at=Ye.g,$e=Ye.b;Ee?(y[0]=rt,y[1]=at,y[2]=$e,y[3]=Ve,X.clearBufferuiv(X.COLOR,0,y)):(T[0]=rt,T[1]=at,T[2]=$e,T[3]=Ve,X.clearBufferiv(X.COLOR,0,T))}else re|=X.COLOR_BUFFER_BIT}Y&&(re|=X.DEPTH_BUFFER_BIT),ne&&(re|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Fe.dispose(),vt.dispose(),Ze.dispose(),N.dispose(),ee.dispose(),pe.dispose(),Pt.dispose(),W.dispose(),Xe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",vs),ce.removeEventListener("sessionend",or),Oi.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const P=Dt.autoReset,Y=Be.enabled,ne=Be.autoUpdate,re=Be.needsUpdate,q=Be.type;Le(),Dt.autoReset=P,Be.enabled=Y,Be.autoUpdate=ne,Be.needsUpdate=re,Be.type=q}function Ie(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ut(P){const Y=P.target;Y.removeEventListener("dispose",ut),Ht(Y)}function Ht(P){rn(P),Ze.remove(P)}function rn(P){const Y=Ze.get(P).programs;Y!==void 0&&(Y.forEach(function(ne){Xe.releaseProgram(ne)}),P.isShaderMaterial&&Xe.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,ne,re,q,Te){Y===null&&(Y=wt);const Ee=q.isMesh&&q.matrixWorld.determinant()<0,Ye=Ca(P,Y,ne,re,q);Je.setMaterial(re,Ee);let Ve=ne.index,rt=1;if(re.wireframe===!0){if(Ve=_e.getWireframeAttribute(ne),Ve===void 0)return;rt=2}const at=ne.drawRange,$e=ne.attributes.position;let Et=at.start*rt,Nt=(at.start+at.count)*rt;Te!==null&&(Et=Math.max(Et,Te.start*rt),Nt=Math.min(Nt,(Te.start+Te.count)*rt)),Ve!==null?(Et=Math.max(Et,0),Nt=Math.min(Nt,Ve.count)):$e!=null&&(Et=Math.max(Et,0),Nt=Math.min(Nt,$e.count));const Mt=Nt-Et;if(Mt<0||Mt===1/0)return;Pt.setup(q,re,Ye,ne,Ve);let _n,dt=He;if(Ve!==null&&(_n=xe.get(Ve),dt=yt,dt.setIndex(_n)),q.isMesh)re.wireframe===!0?(Je.setLineWidth(re.wireframeLinewidth*Lt()),dt.setMode(X.LINES)):dt.setMode(X.TRIANGLES);else if(q.isLine){let Ke=re.linewidth;Ke===void 0&&(Ke=1),Je.setLineWidth(Ke*Lt()),q.isLineSegments?dt.setMode(X.LINES):q.isLineLoop?dt.setMode(X.LINE_LOOP):dt.setMode(X.LINE_STRIP)}else q.isPoints?dt.setMode(X.POINTS):q.isSprite&&dt.setMode(X.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Ke=q._multiDrawStarts,di=q._multiDrawCounts,Ct=q._multiDrawCount,yn=Ve?xe.get(Ve).bytesPerElement:1,hi=Ze.get(re).currentProgram.getUniforms();for(let sn=0;sn<Ct;sn++)hi.setValue(X,"_gl_DrawID",sn),dt.render(Ke[sn]/yn,di[sn])}else if(q.isInstancedMesh)dt.renderInstances(Et,Mt,q.count);else if(ne.isInstancedBufferGeometry){const Ke=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,di=Math.min(ne.instanceCount,Ke);dt.renderInstances(Et,Mt,di)}else dt.render(Et,Mt)};function bt(P,Y,ne){P.transparent===!0&&P.side===Zn&&P.forceSinglePass===!1?(P.side=Gn,P.needsUpdate=!0,_s(P,Y,ne),P.side=Fr,P.needsUpdate=!0,_s(P,Y,ne),P.side=Zn):_s(P,Y,ne)}this.compile=function(P,Y,ne=null){ne===null&&(ne=P),m=vt.get(ne),m.init(Y),L.push(m),ne.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),P!==ne&&P.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();const re=new Set;return P.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Te=q.material;if(Te)if(Array.isArray(Te))for(let Ee=0;Ee<Te.length;Ee++){const Ye=Te[Ee];bt(Ye,ne,q),re.add(Ye)}else bt(Te,ne,q),re.add(Te)}),L.pop(),m=null,re},this.compileAsync=function(P,Y,ne=null){const re=this.compile(P,Y,ne);return new Promise(q=>{function Te(){if(re.forEach(function(Ee){Ze.get(Ee).currentProgram.isReady()&&re.delete(Ee)}),re.size===0){q(P);return}setTimeout(Te,10)}pt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Un=null;function Cn(P){Un&&Un(P)}function vs(){Oi.stop()}function or(){Oi.start()}const Oi=new qg;Oi.setAnimationLoop(Cn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){Un=P,ce.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},ce.addEventListener("sessionstart",vs),ce.addEventListener("sessionend",or),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Y),Y=ce.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,Y,F),m=vt.get(P,L.length),m.init(Y),L.push(m),Ae.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Z.setFromProjectionMatrix(Ae),ge=this.localClippingEnabled,ue=Me.init(this.clippingPlanes,ge),M=Fe.get(P,C.length),M.init(),C.push(M),ce.enabled===!0&&ce.isPresenting===!0){const Te=w.xr.getDepthSensingMesh();Te!==null&&ki(Te,Y,-1/0,w.sortObjects)}ki(P,Y,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(he,le),xt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,xt&&tt.addToRenderList(M,P),this.info.render.frame++,ue===!0&&Me.beginShadows();const ne=m.state.shadowsArray;Be.render(ne,P,Y),ue===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=M.opaque,q=M.transmissive;if(m.setupLights(),Y.isArrayCamera){const Te=Y.cameras;if(q.length>0)for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];jr(re,q,P,Ve)}xt&&tt.render(P);for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++){const Ve=Te[Ee];Hr(M,P,Ve,Ve.viewport)}}else q.length>0&&jr(re,q,P,Y),xt&&tt.render(P),Hr(M,P,Y);F!==null&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),P.isScene===!0&&P.onAfterRender(w,P,Y),Pt.resetDefaultState(),R=-1,b=null,L.pop(),L.length>0?(m=L[L.length-1],ue===!0&&Me.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,C.pop(),C.length>0?M=C[C.length-1]:M=null};function ki(P,Y,ne,re){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){re&&We.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ae);const Ee=pe.update(P),Ye=P.material;Ye.visible&&M.push(P,Ee,Ye,ne,We.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const Ee=pe.update(P),Ye=P.material;if(re&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),We.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),We.copy(Ee.boundingSphere.center)),We.applyMatrix4(P.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ye)){const Ve=Ee.groups;for(let rt=0,at=Ve.length;rt<at;rt++){const $e=Ve[rt],Et=Ye[$e.materialIndex];Et&&Et.visible&&M.push(P,Ee,Et,ne,We.z,$e)}}else Ye.visible&&M.push(P,Ee,Ye,ne,We.z,null)}}const Te=P.children;for(let Ee=0,Ye=Te.length;Ee<Ye;Ee++)ki(Te[Ee],Y,ne,re)}function Hr(P,Y,ne,re){const q=P.opaque,Te=P.transmissive,Ee=P.transparent;m.setupLightsView(ne),ue===!0&&Me.setGlobalState(w.clippingPlanes,ne),re&&Je.viewport(k.copy(re)),q.length>0&&ar(q,Y,ne),Te.length>0&&ar(Te,Y,ne),Ee.length>0&&ar(Ee,Y,ne),Je.buffers.depth.setTest(!0),Je.buffers.depth.setMask(!0),Je.buffers.color.setMask(!0),Je.setPolygonOffset(!1)}function jr(P,Y,ne,re){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new fs(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?wa:sr,minFilter:ds,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const Te=m.state.transmissionRenderTarget[re.id],Ee=re.viewport||k;Te.setSize(Ee.z,Ee.w);const Ye=w.getRenderTarget();w.setRenderTarget(Te),w.getClearColor(oe),ae=w.getClearAlpha(),ae<1&&w.setClearColor(16777215,.5),w.clear(),xt&&tt.render(ne);const Ve=w.toneMapping;w.toneMapping=kr;const rt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),ue===!0&&Me.setGlobalState(w.clippingPlanes,re),ar(P,ne,re),U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te),pt.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let $e=0,Et=Y.length;$e<Et;$e++){const Nt=Y[$e],Mt=Nt.object,_n=Nt.geometry,dt=Nt.material,Ke=Nt.group;if(dt.side===Zn&&Mt.layers.test(re.layers)){const di=dt.side;dt.side=Gn,dt.needsUpdate=!0,Ta(Mt,ne,re,_n,dt,Ke),dt.side=di,dt.needsUpdate=!0,at=!0}}at===!0&&(U.updateMultisampleRenderTarget(Te),U.updateRenderTargetMipmap(Te))}w.setRenderTarget(Ye),w.setClearColor(oe,ae),rt!==void 0&&(re.viewport=rt),w.toneMapping=Ve}function ar(P,Y,ne){const re=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,Te=P.length;q<Te;q++){const Ee=P[q],Ye=Ee.object,Ve=Ee.geometry,rt=re===null?Ee.material:re,at=Ee.group;Ye.layers.test(ne.layers)&&Ta(Ye,Y,ne,Ve,rt,at)}}function Ta(P,Y,ne,re,q,Te){P.onBeforeRender(w,Y,ne,re,q,Te),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),q.onBeforeRender(w,Y,ne,re,P,Te),q.transparent===!0&&q.side===Zn&&q.forceSinglePass===!1?(q.side=Gn,q.needsUpdate=!0,w.renderBufferDirect(ne,Y,re,q,P,Te),q.side=Fr,q.needsUpdate=!0,w.renderBufferDirect(ne,Y,re,q,P,Te),q.side=Zn):w.renderBufferDirect(ne,Y,re,q,P,Te),P.onAfterRender(w,Y,ne,re,q,Te)}function _s(P,Y,ne){Y.isScene!==!0&&(Y=wt);const re=Ze.get(P),q=m.state.lights,Te=m.state.shadowsArray,Ee=q.state.version,Ye=Xe.getParameters(P,q.state,Te,Y,ne),Ve=Xe.getProgramCacheKey(Ye);let rt=re.programs;re.environment=P.isMeshStandardMaterial?Y.environment:null,re.fog=Y.fog,re.envMap=(P.isMeshStandardMaterial?ee:N).get(P.envMap||re.environment),re.envMapRotation=re.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,rt===void 0&&(P.addEventListener("dispose",ut),rt=new Map,re.programs=rt);let at=rt.get(Ve);if(at!==void 0){if(re.currentProgram===at&&re.lightsStateVersion===Ee)return bi(P,Ye),at}else Ye.uniforms=Xe.getUniforms(P),P.onBeforeCompile(Ye,w),at=Xe.acquireProgram(Ye,Ve),rt.set(Ve,at),re.uniforms=Ye.uniforms;const $e=re.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Me.uniform),bi(P,Ye),re.needsLights=Pc(P),re.lightsStateVersion=Ee,re.needsLights&&($e.ambientLightColor.value=q.state.ambient,$e.lightProbe.value=q.state.probe,$e.directionalLights.value=q.state.directional,$e.directionalLightShadows.value=q.state.directionalShadow,$e.spotLights.value=q.state.spot,$e.spotLightShadows.value=q.state.spotShadow,$e.rectAreaLights.value=q.state.rectArea,$e.ltc_1.value=q.state.rectAreaLTC1,$e.ltc_2.value=q.state.rectAreaLTC2,$e.pointLights.value=q.state.point,$e.pointLightShadows.value=q.state.pointShadow,$e.hemisphereLights.value=q.state.hemi,$e.directionalShadowMap.value=q.state.directionalShadowMap,$e.directionalShadowMatrix.value=q.state.directionalShadowMatrix,$e.spotShadowMap.value=q.state.spotShadowMap,$e.spotLightMatrix.value=q.state.spotLightMatrix,$e.spotLightMap.value=q.state.spotLightMap,$e.pointShadowMap.value=q.state.pointShadowMap,$e.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=at,re.uniformsList=null,at}function Aa(P){if(P.uniformsList===null){const Y=P.currentProgram.getUniforms();P.uniformsList=pc.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function bi(P,Y){const ne=Ze.get(P);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.batchingColor=Y.batchingColor,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.instancingMorph=Y.instancingMorph,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}function Ca(P,Y,ne,re,q){Y.isScene!==!0&&(Y=wt),U.resetTextureUnits();const Te=Y.fog,Ee=re.isMeshStandardMaterial?Y.environment:null,Ye=F===null?w.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:So,Ve=(re.isMeshStandardMaterial?ee:N).get(re.envMap||Ee),rt=re.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,at=!!ne.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),$e=!!ne.morphAttributes.position,Et=!!ne.morphAttributes.normal,Nt=!!ne.morphAttributes.color;let Mt=kr;re.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Mt=w.toneMapping);const _n=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,dt=_n!==void 0?_n.length:0,Ke=Ze.get(re),di=m.state.lights;if(ue===!0&&(ge===!0||P!==b)){const Rn=P===b&&re.id===R;Me.setState(re,P,Rn)}let Ct=!1;re.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==di.state.version||Ke.outputColorSpace!==Ye||q.isBatchedMesh&&Ke.batching===!1||!q.isBatchedMesh&&Ke.batching===!0||q.isBatchedMesh&&Ke.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ke.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ke.instancing===!1||!q.isInstancedMesh&&Ke.instancing===!0||q.isSkinnedMesh&&Ke.skinning===!1||!q.isSkinnedMesh&&Ke.skinning===!0||q.isInstancedMesh&&Ke.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ke.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ke.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ke.instancingMorph===!1&&q.morphTexture!==null||Ke.envMap!==Ve||re.fog===!0&&Ke.fog!==Te||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Me.numPlanes||Ke.numIntersection!==Me.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==at||Ke.morphTargets!==$e||Ke.morphNormals!==Et||Ke.morphColors!==Nt||Ke.toneMapping!==Mt||Ke.morphTargetsCount!==dt)&&(Ct=!0):(Ct=!0,Ke.__version=re.version);let yn=Ke.currentProgram;Ct===!0&&(yn=_s(re,Y,q));let hi=!1,sn=!1,Ti=!1;const Ft=yn.getUniforms(),Jn=Ke.uniforms;if(Je.useProgram(yn.program)&&(hi=!0,sn=!0,Ti=!0),re.id!==R&&(R=re.id,sn=!0),hi||b!==P){Je.buffers.depth.getReversed()?(fe.copy(P.projectionMatrix),Wy(fe),Xy(fe),Ft.setValue(X,"projectionMatrix",fe)):Ft.setValue(X,"projectionMatrix",P.projectionMatrix),Ft.setValue(X,"viewMatrix",P.matrixWorldInverse);const Qn=Ft.map.cameraPosition;Qn!==void 0&&Qn.setValue(X,be.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&Ft.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Ft.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,sn=!0,Ti=!0)}if(q.isSkinnedMesh){Ft.setOptional(X,q,"bindMatrix"),Ft.setOptional(X,q,"bindMatrixInverse");const Rn=q.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ft.setValue(X,"boneTexture",Rn.boneTexture,U))}q.isBatchedMesh&&(Ft.setOptional(X,q,"batchingTexture"),Ft.setValue(X,"batchingTexture",q._matricesTexture,U),Ft.setOptional(X,q,"batchingIdTexture"),Ft.setValue(X,"batchingIdTexture",q._indirectTexture,U),Ft.setOptional(X,q,"batchingColorTexture"),q._colorsTexture!==null&&Ft.setValue(X,"batchingColorTexture",q._colorsTexture,U));const Fi=ne.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&it.update(q,ne,yn),(sn||Ke.receiveShadow!==q.receiveShadow)&&(Ke.receiveShadow=q.receiveShadow,Ft.setValue(X,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Jn.envMap.value=Ve,Jn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Y.environment!==null&&(Jn.envMapIntensity.value=Y.environmentIntensity),sn&&(Ft.setValue(X,"toneMappingExposure",w.toneMappingExposure),Ke.needsLights&&Ra(Jn,Ti),Te&&re.fog===!0&&Pe.refreshFogUniforms(Jn,Te),Pe.refreshMaterialUniforms(Jn,re,j,de,m.state.transmissionRenderTarget[P.id]),pc.upload(X,Aa(Ke),Jn,U)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(pc.upload(X,Aa(Ke),Jn,U),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Ft.setValue(X,"center",q.center),Ft.setValue(X,"modelViewMatrix",q.modelViewMatrix),Ft.setValue(X,"normalMatrix",q.normalMatrix),Ft.setValue(X,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Rn=re.uniformsGroups;for(let Qn=0,On=Rn.length;Qn<On;Qn++){const Na=Rn[Qn];W.update(Na,yn),W.bind(Na,yn)}}return yn}function Ra(P,Y){P.ambientLightColor.needsUpdate=Y,P.lightProbe.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Pc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(P,Y,ne){Ze.get(P.texture).__webglTexture=Y,Ze.get(P.depthTexture).__webglTexture=ne;const re=Ze.get(P);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ne===void 0,re.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Y){const ne=Ze.get(P);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,ne=0){F=P,I=Y,D=ne;let re=!0,q=null,Te=!1,Ee=!1;if(P){const Ve=Ze.get(P);if(Ve.__useDefaultFramebuffer!==void 0)Je.bindFramebuffer(X.FRAMEBUFFER,null),re=!1;else if(Ve.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Ve.__hasExternalTextures)U.rebindTextures(P,Ze.get(P.texture).__webglTexture,Ze.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const $e=P.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&Ze.has($e)&&(P.width!==$e.image.width||P.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const rt=P.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ee=!0);const at=Ze.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(at[Y])?q=at[Y][ne]:q=at[Y],Te=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?q=Ze.get(P).__webglMultisampledFramebuffer:Array.isArray(at)?q=at[ne]:q=at,k.copy(P.viewport),J.copy(P.scissor),$=P.scissorTest}else k.copy(z).multiplyScalar(j).floor(),J.copy(se).multiplyScalar(j).floor(),$=Ne;if(Je.bindFramebuffer(X.FRAMEBUFFER,q)&&re&&Je.drawBuffers(P,q),Je.viewport(k),Je.scissor(J),Je.setScissorTest($),Te){const Ve=Ze.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ve.__webglTexture,ne)}else if(Ee){const Ve=Ze.get(P.texture),rt=Y||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ve.__webglTexture,ne||0,rt)}R=-1},this.readRenderTargetPixels=function(P,Y,ne,re,q,Te,Ee){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){Je.bindFramebuffer(X.FRAMEBUFFER,Ye);try{const Ve=P.texture,rt=Ve.format,at=Ve.type;if(!ht.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-re&&ne>=0&&ne<=P.height-q&&X.readPixels(Y,ne,re,q,ct.convert(rt),ct.convert(at),Te)}finally{const Ve=F!==null?Ze.get(F).__webglFramebuffer:null;Je.bindFramebuffer(X.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,Y,ne,re,q,Te,Ee){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ze.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ye=Ye[Ee]),Ye){const Ve=P.texture,rt=Ve.format,at=Ve.type;if(!ht.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=P.width-re&&ne>=0&&ne<=P.height-q){Je.bindFramebuffer(X.FRAMEBUFFER,Ye);const $e=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.bufferData(X.PIXEL_PACK_BUFFER,Te.byteLength,X.STREAM_READ),X.readPixels(Y,ne,re,q,ct.convert(rt),ct.convert(at),0);const Et=F!==null?Ze.get(F).__webglFramebuffer:null;Je.bindFramebuffer(X.FRAMEBUFFER,Et);const Nt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Gy(X,Nt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,$e),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Te),X.deleteBuffer($e),X.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Y=null,ne=0){P.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1]);const re=Math.pow(2,-ne),q=Math.floor(P.image.width*re),Te=Math.floor(P.image.height*re),Ee=Y!==null?Y.x:0,Ye=Y!==null?Y.y:0;U.setTexture2D(P,0),X.copyTexSubImage2D(X.TEXTURE_2D,ne,0,0,Ee,Ye,q,Te),Je.unbindTexture()},this.copyTextureToTexture=function(P,Y,ne=null,re=null,q=0){P.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,P=arguments[1],Y=arguments[2],q=arguments[3]||0,ne=null);let Te,Ee,Ye,Ve,rt,at,$e,Et,Nt;const Mt=P.isCompressedTexture?P.mipmaps[q]:P.image;ne!==null?(Te=ne.max.x-ne.min.x,Ee=ne.max.y-ne.min.y,Ye=ne.isBox3?ne.max.z-ne.min.z:1,Ve=ne.min.x,rt=ne.min.y,at=ne.isBox3?ne.min.z:0):(Te=Mt.width,Ee=Mt.height,Ye=Mt.depth||1,Ve=0,rt=0,at=0),re!==null?($e=re.x,Et=re.y,Nt=re.z):($e=0,Et=0,Nt=0);const _n=ct.convert(Y.format),dt=ct.convert(Y.type);let Ke;Y.isData3DTexture?(U.setTexture3D(Y,0),Ke=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(U.setTexture2DArray(Y,0),Ke=X.TEXTURE_2D_ARRAY):(U.setTexture2D(Y,0),Ke=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);const di=X.getParameter(X.UNPACK_ROW_LENGTH),Ct=X.getParameter(X.UNPACK_IMAGE_HEIGHT),yn=X.getParameter(X.UNPACK_SKIP_PIXELS),hi=X.getParameter(X.UNPACK_SKIP_ROWS),sn=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Mt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Ve),X.pixelStorei(X.UNPACK_SKIP_ROWS,rt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,at);const Ti=P.isDataArrayTexture||P.isData3DTexture,Ft=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Jn=Ze.get(P),Fi=Ze.get(Y),Rn=Ze.get(Jn.__renderTarget),Qn=Ze.get(Fi.__renderTarget);Je.bindFramebuffer(X.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Je.bindFramebuffer(X.DRAW_FRAMEBUFFER,Qn.__webglFramebuffer);for(let On=0;On<Ye;On++)Ti&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(P).__webglTexture,q,at+On),P.isDepthTexture?(Ft&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ze.get(Y).__webglTexture,q,Nt+On),X.blitFramebuffer(Ve,rt,Te,Ee,$e,Et,Te,Ee,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ft?X.copyTexSubImage3D(Ke,q,$e,Et,Nt+On,Ve,rt,Te,Ee):X.copyTexSubImage2D(Ke,q,$e,Et,Nt+On,Ve,rt,Te,Ee);Je.bindFramebuffer(X.READ_FRAMEBUFFER,null),Je.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ft?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,Mt.data):X.texSubImage3D(Ke,q,$e,Et,Nt,Te,Ee,Ye,_n,dt,Mt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,q,$e,Et,Mt.width,Mt.height,_n,Mt.data):X.texSubImage2D(X.TEXTURE_2D,q,$e,Et,Te,Ee,_n,dt,Mt);X.pixelStorei(X.UNPACK_ROW_LENGTH,di),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ct),X.pixelStorei(X.UNPACK_SKIP_PIXELS,yn),X.pixelStorei(X.UNPACK_SKIP_ROWS,hi),X.pixelStorei(X.UNPACK_SKIP_IMAGES,sn),q===0&&Y.generateMipmaps&&X.generateMipmap(Ke),Je.unbindTexture()},this.copyTextureToTexture3D=function(P,Y,ne=null,re=null,q=0){return P.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,re=arguments[1]||null,P=arguments[2],Y=arguments[3],q=arguments[4]||0),ca('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Y,ne,re,q)},this.initRenderTarget=function(P){Ze.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),Je.unbindTexture()},this.resetState=function(){I=0,D=0,F=null,Je.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}class sf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(e),this.density=t}clone(){return new sf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class nb extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ib{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=ir()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ir()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new V;class yc{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),o=Ot(o,this.array),l=Ot(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new wi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nx extends xs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const sa=new V,io=new V,ro=new V,so=new Re,oa=new Re,ix=new Bt,Ql=new V,aa=new V,ec=new V,V0=new Re,Vd=new Re,G0=new Re;class rb extends cn{constructor(e=new nx){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new An;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new ib(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new yc(r,3,0,!1)),no.setAttribute("uv",new yc(r,2,3,!1))}this.geometry=no,this.material=e,this.center=new Re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),ix.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ro.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const u=this.center;tc(Ql.set(-.5,-.5,0),ro,u,io,o,l),tc(aa.set(.5,-.5,0),ro,u,io,o,l),tc(ec.set(.5,.5,0),ro,u,io,o,l),V0.set(0,0),Vd.set(1,0),G0.set(1,1);let d=e.ray.intersectTriangle(Ql,aa,ec,!1,sa);if(d===null&&(tc(aa.set(-.5,.5,0),ro,u,io,o,l),Vd.set(0,1),d=e.ray.intersectTriangle(Ql,ec,aa,!1,sa),d===null))return;const h=e.ray.origin.distanceTo(sa);h<e.near||h>e.far||t.push({distance:h,point:sa.clone(),uv:ci.getInterpolation(sa,Ql,aa,ec,V0,Vd,G0,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function tc(s,e,t,r,o,l){so.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(oa.x=l*so.x-o*so.y,oa.y=o*so.x+l*so.y):oa.copy(so),s.copy(e),s.x+=oa.x,s.y+=oa.y,s.applyMatrix4(ix)}class pa extends xs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sc=new V,Mc=new V,W0=new Bt,la=new Cc,nc=new Ac,Gd=new V,X0=new V;class mc extends cn{constructor(e=new An,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Sc.fromBufferAttribute(t,o-1),Mc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Sc.distanceTo(Mc);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),nc.copy(r.boundingSphere),nc.applyMatrix4(o),nc.radius+=l,e.ray.intersectsSphere(nc)===!1)return;W0.copy(o).invert(),la.copy(e.ray).applyMatrix4(W0);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,g=this.isLineSegments?2:1,x=r.index,S=r.attributes.position;if(x!==null){const E=Math.max(0,u.start),y=Math.min(x.count,u.start+u.count);for(let T=E,M=y-1;T<M;T+=g){const m=x.getX(T),C=x.getX(T+1),L=ic(this,e,la,h,m,C);L&&t.push(L)}if(this.isLineLoop){const T=x.getX(y-1),M=x.getX(E),m=ic(this,e,la,h,T,M);m&&t.push(m)}}else{const E=Math.max(0,u.start),y=Math.min(S.count,u.start+u.count);for(let T=E,M=y-1;T<M;T+=g){const m=ic(this,e,la,h,T,T+1);m&&t.push(m)}if(this.isLineLoop){const T=ic(this,e,la,h,y-1,E);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function ic(s,e,t,r,o,l){const u=s.geometry.attributes.position;if(Sc.fromBufferAttribute(u,o),Mc.fromBufferAttribute(u,l),t.distanceSqToSegment(Sc,Mc,Gd,X0)>r)return;Gd.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Gd);if(!(h<e.near||h>e.far))return{distance:h,point:X0.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Y0=new V,$0=new V;class sb extends mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)Y0.fromBufferAttribute(t,o),$0.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+Y0.distanceTo($0);e.setAttribute("lineDistance",new nn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ob extends In{constructor(e,t,r,o,l,u,d,h,g){super(e,t,r,o,l,u,d,h,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,h=l-1,g;for(;d<=h;)if(o=Math.floor(d+(h-d)/2),g=r[o]-u,g<0)d=o+1;else if(g>0)h=o-1;else{h=o;break}if(o=h,r[o]===u)return o/(l-1);const x=r[o],S=r[o+1]-x,E=(u-x)/S;return(o+E)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const u=this.getPoint(o),d=this.getPoint(l),h=t||(u.isVector2?new Re:new V);return h.copy(d).sub(u).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new V,o=[],l=[],u=[],d=new V,h=new Bt;for(let E=0;E<=e;E++){const y=E/e;o[E]=this.getTangentAt(y,new V)}l[0]=new V,u[0]=new V;let g=Number.MAX_VALUE;const x=Math.abs(o[0].x),v=Math.abs(o[0].y),S=Math.abs(o[0].z);x<=g&&(g=x,r.set(1,0,0)),v<=g&&(g=v,r.set(0,1,0)),S<=g&&r.set(0,0,1),d.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],d),u[0].crossVectors(o[0],l[0]);for(let E=1;E<=e;E++){if(l[E]=l[E-1].clone(),u[E]=u[E-1].clone(),d.crossVectors(o[E-1],o[E]),d.length()>Number.EPSILON){d.normalize();const y=Math.acos(vn(o[E-1].dot(o[E]),-1,1));l[E].applyMatrix4(h.makeRotationAxis(d,y))}u[E].crossVectors(o[E],l[E])}if(t===!0){let E=Math.acos(vn(l[0].dot(l[e]),-1,1));E/=e,o[0].dot(d.crossVectors(l[0],l[e]))>0&&(E=-E);for(let y=1;y<=e;y++)l[y].applyMatrix4(h.makeRotationAxis(o[y],E*y)),u[y].crossVectors(o[y],l[y])}return{tangents:o,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class of extends Ui{constructor(e=0,t=0,r=1,o=1,l=0,u=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new Re){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(u?l=0:l=o),this.aClockwise===!0&&!u&&(l===o?l=-o:l=l-o);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),g=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const x=Math.cos(this.aRotation),v=Math.sin(this.aRotation),S=h-this.aX,E=g-this.aY;h=S*x-E*v+this.aX,g=S*v+E*x+this.aY}return r.set(h,g)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ab extends of{constructor(e,t,r,o,l,u){super(e,t,r,r,o,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function af(){let s=0,e=0,t=0,r=0;function o(l,u,d,h){s=l,e=d,t=-3*l+3*u-2*d-h,r=2*l-2*u+d+h}return{initCatmullRom:function(l,u,d,h,g){o(u,d,g*(d-l),g*(h-u))},initNonuniformCatmullRom:function(l,u,d,h,g,x,v){let S=(u-l)/g-(d-l)/(g+x)+(d-u)/x,E=(d-u)/x-(h-u)/(x+v)+(h-d)/v;S*=x,E*=x,o(u,d,S,E)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const rc=new V,Wd=new af,Xd=new af,Yd=new af;class lb extends Ui{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new V){const r=t,o=this.points,l=o.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),h=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let g,x;this.closed||d>0?g=o[(d-1)%l]:(rc.subVectors(o[0],o[1]).add(o[0]),g=rc);const v=o[d%l],S=o[(d+1)%l];if(this.closed||d+2<l?x=o[(d+2)%l]:(rc.subVectors(o[l-1],o[l-2]).add(o[l-1]),x=rc),this.curveType==="centripetal"||this.curveType==="chordal"){const E=this.curveType==="chordal"?.5:.25;let y=Math.pow(g.distanceToSquared(v),E),T=Math.pow(v.distanceToSquared(S),E),M=Math.pow(S.distanceToSquared(x),E);T<1e-4&&(T=1),y<1e-4&&(y=T),M<1e-4&&(M=T),Wd.initNonuniformCatmullRom(g.x,v.x,S.x,x.x,y,T,M),Xd.initNonuniformCatmullRom(g.y,v.y,S.y,x.y,y,T,M),Yd.initNonuniformCatmullRom(g.z,v.z,S.z,x.z,y,T,M)}else this.curveType==="catmullrom"&&(Wd.initCatmullRom(g.x,v.x,S.x,x.x,this.tension),Xd.initCatmullRom(g.y,v.y,S.y,x.y,this.tension),Yd.initCatmullRom(g.z,v.z,S.z,x.z,this.tension));return r.set(Wd.calc(h),Xd.calc(h),Yd.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new V().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function q0(s,e,t,r,o){const l=(r-e)*.5,u=(o-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+u)*h+(-3*t+3*r-2*l-u)*d+l*s+t}function cb(s,e){const t=1-s;return t*t*e}function ub(s,e){return 2*(1-s)*s*e}function db(s,e){return s*s*e}function ma(s,e,t,r){return cb(s,e)+ub(s,t)+db(s,r)}function hb(s,e){const t=1-s;return t*t*t*e}function fb(s,e){const t=1-s;return 3*t*t*s*e}function pb(s,e){return 3*(1-s)*s*s*e}function mb(s,e){return s*s*s*e}function ga(s,e,t,r,o){return hb(s,e)+fb(s,t)+pb(s,r)+mb(s,o)}class rx extends Ui{constructor(e=new Re,t=new Re,r=new Re,o=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Re){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ga(e,o.x,l.x,u.x,d.x),ga(e,o.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gb extends Ui{constructor(e=new V,t=new V,r=new V,o=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new V){const r=t,o=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(ga(e,o.x,l.x,u.x,d.x),ga(e,o.y,l.y,u.y,d.y),ga(e,o.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sx extends Ui{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xb extends Ui{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends Ui{constructor(e=new Re,t=new Re,r=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Re){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ma(e,o.x,l.x,u.x),ma(e,o.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vb extends Ui{constructor(e=new V,t=new V,r=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new V){const r=t,o=this.v0,l=this.v1,u=this.v2;return r.set(ma(e,o.x,l.x,u.x),ma(e,o.y,l.y,u.y),ma(e,o.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ax extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const r=t,o=this.points,l=(o.length-1)*e,u=Math.floor(l),d=l-u,h=o[u===0?u:u-1],g=o[u],x=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return r.set(q0(d,h.x,g.x,x.x,v.x),q0(d,h.y,g.y,x.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Re().fromArray(o))}return this}}var K0=Object.freeze({__proto__:null,ArcCurve:ab,CatmullRomCurve3:lb,CubicBezierCurve:rx,CubicBezierCurve3:gb,EllipseCurve:of,LineCurve:sx,LineCurve3:xb,QuadraticBezierCurve:ox,QuadraticBezierCurve3:vb,SplineCurve:ax});class _b extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new K0[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const u=o[l]-r,d=this.curves[l],h=d.getLength(),g=h===0?0:1-u/h;return d.getPointAt(g,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const u=l[o],d=u.isEllipseCurve?e*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?e*u.points.length:e,h=u.getPoints(d);for(let g=0;g<h.length;g++){const x=h[g];r&&r.equals(x)||(t.push(x),r=x)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new K0[o.type]().fromJSON(o))}return this}}class Z0 extends _b{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new sx(this.currentPoint.clone(),new Re(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new ox(this.currentPoint.clone(),new Re(e,t),new Re(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,u){const d=new rx(this.currentPoint.clone(),new Re(e,t),new Re(r,o),new Re(l,u));return this.curves.push(d),this.currentPoint.set(l,u),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new ax(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,u){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,r,o,l,u),this}absarc(e,t,r,o,l,u){return this.absellipse(e,t,r,r,o,l,u),this}ellipse(e,t,r,o,l,u,d,h){const g=this.currentPoint.x,x=this.currentPoint.y;return this.absellipse(e+g,t+x,r,o,l,u,d,h),this}absellipse(e,t,r,o,l,u,d,h){const g=new of(e,t,r,o,l,u,d,h);if(this.curves.length>0){const v=g.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(g);const x=g.getPoint(1);return this.currentPoint.copy(x),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _a extends An{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const g=this;o=Math.floor(o),l=Math.floor(l);const x=[],v=[],S=[],E=[];let y=0;const T=[],M=r/2;let m=0;C(),u===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(x),this.setAttribute("position",new nn(v,3)),this.setAttribute("normal",new nn(S,3)),this.setAttribute("uv",new nn(E,2));function C(){const w=new V,B=new V;let I=0;const D=(t-e)/r;for(let F=0;F<=l;F++){const R=[],b=F/l,k=b*(t-e)+e;for(let J=0;J<=o;J++){const $=J/o,oe=$*h+d,ae=Math.sin(oe),ie=Math.cos(oe);B.x=k*ae,B.y=-b*r+M,B.z=k*ie,v.push(B.x,B.y,B.z),w.set(ae,D,ie).normalize(),S.push(w.x,w.y,w.z),E.push($,1-b),R.push(y++)}T.push(R)}for(let F=0;F<o;F++)for(let R=0;R<l;R++){const b=T[R][F],k=T[R+1][F],J=T[R+1][F+1],$=T[R][F+1];(e>0||R!==0)&&(x.push(b,k,$),I+=3),(t>0||R!==l-1)&&(x.push(k,J,$),I+=3)}g.addGroup(m,I,0),m+=I}function L(w){const B=y,I=new Re,D=new V;let F=0;const R=w===!0?e:t,b=w===!0?1:-1;for(let J=1;J<=o;J++)v.push(0,M*b,0),S.push(0,b,0),E.push(.5,.5),y++;const k=y;for(let J=0;J<=o;J++){const oe=J/o*h+d,ae=Math.cos(oe),ie=Math.sin(oe);D.x=R*ie,D.y=M*b,D.z=R*ae,v.push(D.x,D.y,D.z),S.push(0,b,0),I.x=ae*.5+.5,I.y=ie*.5*b+.5,E.push(I.x,I.y),y++}for(let J=0;J<o;J++){const $=B+J,oe=k+J;w===!0?x.push(oe,oe+1,$):x.push(oe+1,oe,$),F+=3}g.addGroup(m,F,w===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lx extends Z0{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Z0().fromJSON(o))}return this}}const yb={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=cx(s,0,o,t,!0);const u=[];if(!l||l.next===l.prev)return u;let d,h,g,x,v,S,E;if(r&&(l=bb(s,e,l,t)),s.length>80*t){d=g=s[0],h=x=s[1];for(let y=t;y<o;y+=t)v=s[y],S=s[y+1],v<d&&(d=v),S<h&&(h=S),v>g&&(g=v),S>x&&(x=S);E=Math.max(g-d,x-h),E=E!==0?32767/E:0}return ya(l,u,t,d,h,E,0),u}};function cx(s,e,t,r,o){let l,u;if(o===Ob(s,e,t,r)>0)for(l=e;l<t;l+=r)u=J0(l,s[l],s[l+1],u);else for(l=t-r;l>=e;l-=r)u=J0(l,s[l],s[l+1],u);return u&&Nc(u,u.next)&&(Ma(u),u=u.next),u}function ms(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(Nc(t,t.next)||$t(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function ya(s,e,t,r,o,l,u){if(!s)return;!u&&l&&Nb(s,r,o,l);let d=s,h,g;for(;s.prev!==s.next;){if(h=s.prev,g=s.next,l?Mb(s,r,o,l):Sb(s)){e.push(h.i/t|0),e.push(s.i/t|0),e.push(g.i/t|0),Ma(s),s=g.next,d=g.next;continue}if(s=g,s===d){u?u===1?(s=Eb(ms(s),e,t),ya(s,e,t,r,o,l,2)):u===2&&wb(s,e,t,r,o,l):ya(ms(s),e,t,r,o,l,1);break}}}function Sb(s){const e=s.prev,t=s,r=s.next;if($t(e,t,r)>=0)return!1;const o=e.x,l=t.x,u=r.x,d=e.y,h=t.y,g=r.y,x=o<l?o<u?o:u:l<u?l:u,v=d<h?d<g?d:g:h<g?h:g,S=o>l?o>u?o:u:l>u?l:u,E=d>h?d>g?d:g:h>g?h:g;let y=r.next;for(;y!==e;){if(y.x>=x&&y.x<=S&&y.y>=v&&y.y<=E&&lo(o,d,l,h,u,g,y.x,y.y)&&$t(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Mb(s,e,t,r){const o=s.prev,l=s,u=s.next;if($t(o,l,u)>=0)return!1;const d=o.x,h=l.x,g=u.x,x=o.y,v=l.y,S=u.y,E=d<h?d<g?d:g:h<g?h:g,y=x<v?x<S?x:S:v<S?v:S,T=d>h?d>g?d:g:h>g?h:g,M=x>v?x>S?x:S:v>S?v:S,m=zh(E,y,e,t,r),C=zh(T,M,e,t,r);let L=s.prevZ,w=s.nextZ;for(;L&&L.z>=m&&w&&w.z<=C;){if(L.x>=E&&L.x<=T&&L.y>=y&&L.y<=M&&L!==o&&L!==u&&lo(d,x,h,v,g,S,L.x,L.y)&&$t(L.prev,L,L.next)>=0||(L=L.prevZ,w.x>=E&&w.x<=T&&w.y>=y&&w.y<=M&&w!==o&&w!==u&&lo(d,x,h,v,g,S,w.x,w.y)&&$t(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;L&&L.z>=m;){if(L.x>=E&&L.x<=T&&L.y>=y&&L.y<=M&&L!==o&&L!==u&&lo(d,x,h,v,g,S,L.x,L.y)&&$t(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;w&&w.z<=C;){if(w.x>=E&&w.x<=T&&w.y>=y&&w.y<=M&&w!==o&&w!==u&&lo(d,x,h,v,g,S,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Eb(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!Nc(o,l)&&ux(o,r,r.next,l)&&Sa(o,l)&&Sa(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ma(r),Ma(r.next),r=s=l),r=r.next}while(r!==s);return ms(r)}function wb(s,e,t,r,o,l){let u=s;do{let d=u.next.next;for(;d!==u.prev;){if(u.i!==d.i&&Db(u,d)){let h=dx(u,d);u=ms(u,u.next),h=ms(h,h.next),ya(u,e,t,r,o,l,0),ya(h,e,t,r,o,l,0);return}d=d.next}u=u.next}while(u!==s)}function bb(s,e,t,r){const o=[];let l,u,d,h,g;for(l=0,u=e.length;l<u;l++)d=e[l]*r,h=l<u-1?e[l+1]*r:s.length,g=cx(s,d,h,r,!1),g===g.next&&(g.steiner=!0),o.push(Lb(g));for(o.sort(Tb),l=0;l<o.length;l++)t=Ab(o[l],t);return t}function Tb(s,e){return s.x-e.x}function Ab(s,e){const t=Cb(s,e);if(!t)return e;const r=dx(t,s);return ms(r,r.next),ms(t,t.next)}function Cb(s,e){let t=e,r=-1/0,o;const l=s.x,u=s.y;do{if(u<=t.y&&u>=t.next.y&&t.next.y!==t.y){const S=t.x+(u-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(S<=l&&S>r&&(r=S,o=t.x<t.next.x?t:t.next,S===l))return o}t=t.next}while(t!==e);if(!o)return null;const d=o,h=o.x,g=o.y;let x=1/0,v;t=o;do l>=t.x&&t.x>=h&&l!==t.x&&lo(u<g?l:r,u,h,g,u<g?r:l,u,t.x,t.y)&&(v=Math.abs(u-t.y)/(l-t.x),Sa(t,s)&&(v<x||v===x&&(t.x>o.x||t.x===o.x&&Rb(o,t)))&&(o=t,x=v)),t=t.next;while(t!==d);return o}function Rb(s,e){return $t(s.prev,s,e.prev)<0&&$t(e.next,s,s.next)<0}function Nb(s,e,t,r){let o=s;do o.z===0&&(o.z=zh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,Pb(o)}function Pb(s){let e,t,r,o,l,u,d,h,g=1;do{for(t=s,s=null,l=null,u=0;t;){for(u++,r=t,d=0,e=0;e<g&&(d++,r=r.nextZ,!!r);e++);for(h=g;d>0||h>0&&r;)d!==0&&(h===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,d--):(o=r,r=r.nextZ,h--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,g*=2}while(u>1);return s}function zh(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Lb(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function lo(s,e,t,r,o,l,u,d){return(o-u)*(e-d)>=(s-u)*(l-d)&&(s-u)*(r-d)>=(t-u)*(e-d)&&(t-u)*(l-d)>=(o-u)*(r-d)}function Db(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ib(s,e)&&(Sa(s,e)&&Sa(e,s)&&Ub(s,e)&&($t(s.prev,s,e.prev)||$t(s,e.prev,e))||Nc(s,e)&&$t(s.prev,s,s.next)>0&&$t(e.prev,e,e.next)>0)}function $t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Nc(s,e){return s.x===e.x&&s.y===e.y}function ux(s,e,t,r){const o=oc($t(s,e,t)),l=oc($t(s,e,r)),u=oc($t(t,r,s)),d=oc($t(t,r,e));return!!(o!==l&&u!==d||o===0&&sc(s,t,e)||l===0&&sc(s,r,e)||u===0&&sc(t,s,r)||d===0&&sc(t,e,r))}function sc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oc(s){return s>0?1:s<0?-1:0}function Ib(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ux(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Sa(s,e){return $t(s.prev,s,s.next)<0?$t(s,e,s.next)>=0&&$t(s,s.prev,e)>=0:$t(s,e,s.prev)<0||$t(s,s.next,e)<0}function Ub(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function dx(s,e){const t=new Bh(s.i,s.x,s.y),r=new Bh(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function J0(s,e,t,r){const o=new Bh(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Ma(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ob(s,e,t,r){let o=0;for(let l=e,u=t-r;l<t;l+=r)o+=(s[u]-s[l])*(s[l+1]+s[u+1]),u=l;return o}class xa{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return xa.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Q0(e),eg(r,e);let u=e.length;t.forEach(Q0);for(let h=0;h<t.length;h++)o.push(u),u+=t[h].length,eg(r,t[h]);const d=yb.triangulate(r,o);for(let h=0;h<d.length;h+=3)l.push(d.slice(h,h+3));return l}}function Q0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function eg(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ea extends An{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const d=[],h=[],g=[],x=[];let v=e;const S=(t-e)/o,E=new V,y=new Re;for(let T=0;T<=o;T++){for(let M=0;M<=r;M++){const m=l+M/r*u;E.x=v*Math.cos(m),E.y=v*Math.sin(m),h.push(E.x,E.y,E.z),g.push(0,0,1),y.x=(E.x/t+1)/2,y.y=(E.y/t+1)/2,x.push(y.x,y.y)}v+=S}for(let T=0;T<o;T++){const M=T*(r+1);for(let m=0;m<r;m++){const C=m+M,L=C,w=C+r+1,B=C+r+2,I=C+1;d.push(L,w,I),d.push(w,B,I)}}this.setIndex(d),this.setAttribute("position",new nn(h,3)),this.setAttribute("normal",new nn(g,3)),this.setAttribute("uv",new nn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lf extends An{constructor(e=new lx([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],l=[],u=[];let d=0,h=0;if(Array.isArray(e)===!1)g(e);else for(let x=0;x<e.length;x++)g(e[x]),this.addGroup(d,h,x),d+=h,h=0;this.setIndex(r),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(l,3)),this.setAttribute("uv",new nn(u,2));function g(x){const v=o.length/3,S=x.extractPoints(t);let E=S.shape;const y=S.holes;xa.isClockWise(E)===!1&&(E=E.reverse());for(let M=0,m=y.length;M<m;M++){const C=y[M];xa.isClockWise(C)===!0&&(y[M]=C.reverse())}const T=xa.triangulateShape(E,y);for(let M=0,m=y.length;M<m;M++){const C=y[M];E=E.concat(C)}for(let M=0,m=E.length;M<m;M++){const C=E[M];o.push(C.x,C.y,0),l.push(0,0,1),u.push(C.x,C.y)}for(let M=0,m=T.length;M<m;M++){const C=T[M],L=C[0]+v,w=C[1]+v,B=C[2]+v;r.push(L,w,B),h+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kb(t,e)}static fromJSON(e,t){const r=[];for(let o=0,l=e.shapes.length;o<l;o++){const u=t[e.shapes[o]];r.push(u)}return new lf(r,e.curveSegments)}}function kb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,r=s.length;t<r;t++){const o=s[t];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e}class Zt extends xs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fg,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hx extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fb extends hx{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $d=new Bt,tg=new V,ng=new V;class zb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nf,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(tg),ng.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ng),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Bb extends zb{constructor(){super(new Kg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ig extends hx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Bb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rg=new Bt;class Hb{constructor(e,t,r=0,o=1/0){this.ray=new Cc(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rg),this}intersectObject(e,t=!0,r=[]){return Hh(e,this,r,t),r.sort(sg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,l=e.length;o<l;o++)Hh(e[o],this,r,t);return r.sort(sg),r}}function sg(s,e){return s.distance-e.distance}function Hh(s,e,t,r){let o=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)Hh(l[u],e,t,!0)}}class og{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(vn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class jb extends sb{constructor(e=10,t=10,r=4473924,o=8947848){r=new _t(r),o=new _t(o);const l=t/2,u=e/t,d=e/2,h=[],g=[];for(let S=0,E=0,y=-d;S<=t;S++,y+=u){h.push(-d,0,y,d,0,y),h.push(y,0,-d,y,0,d);const T=S===l?r:o;T.toArray(g,E),E+=3,T.toArray(g,E),E+=3,T.toArray(g,E),E+=3,T.toArray(g,E),E+=3}const x=new An;x.setAttribute("position",new nn(h,3)),x.setAttribute("color",new nn(g,3));const v=new pa({vertexColors:!0,toneMapped:!1});super(x,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Vb extends gs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);const ag={type:"change"},cf={type:"start"},fx={type:"end"},ac=new Cc,lg=new Dr,Gb=Math.cos(70*jy.DEG2RAD),ln=new V,Vn=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6;class Wb extends Vb{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:co.ROTATE,MIDDLE:co.DOLLY,RIGHT:co.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new ps,this._lastTargetPosition=new V,this._quat=new ps().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new og,this._sphericalDelta=new og,this._scale=1,this._panOffset=new V,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new V,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yb.bind(this),this._onPointerDown=Xb.bind(this),this._onPointerUp=$b.bind(this),this._onContextMenu=tT.bind(this),this._onMouseWheel=Zb.bind(this),this._onKeyDown=Jb.bind(this),this._onTouchStart=Qb.bind(this),this._onTouchMove=eT.bind(this),this._onMouseDown=qb.bind(this),this._onMouseMove=Kb.bind(this),this._interceptControlDown=nT.bind(this),this._interceptControlUp=iT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ag),this.update(),this.state=kt.NONE}update(e=null){const t=this.object.position;ln.copy(t).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=Vn:r>Math.PI&&(r-=Vn),o<-Math.PI?o+=Vn:o>Math.PI&&(o-=Vn),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),t.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=ln.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new V(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const g=new V(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),u=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(ac.origin.copy(this.object.position),ac.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ac.direction))<Gb?this.object.lookAt(this.target):(lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),ac.intersectPlane(lg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Vn/60*this.autoRotateSpeed*e:Vn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ln.setFromMatrixColumn(t,0),ln.multiplyScalar(-e),this._panOffset.add(ln)}_panUp(e,t){this.screenSpacePanning===!0?ln.setFromMatrixColumn(t,1):(ln.setFromMatrixColumn(t,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(e),this._panOffset.add(ln)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;ln.copy(o).sub(this.target);let l=ln.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Vn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Vn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Vn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Xb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Yb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function $b(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fx),this.state=kt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function qb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case co.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=kt.DOLLY;break;case co.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}break;case co.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(cf)}function Kb(s){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Zb(s){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(s.preventDefault(),this.dispatchEvent(cf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fx))}function Jb(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Qb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=kt.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=kt.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(cf)}function eT(s){switch(this._trackPointer(s),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=kt.NONE}}function tT(s){this.enabled!==!1&&s.preventDefault()}function nT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const da=(s,e,t=0)=>[s,t,-e];function ha(s,e="#38bdf8",t="rgba(5,8,13,0.78)"){const r=document.createElement("canvas");r.width=256,r.height=64;const o=r.getContext("2d");o.fillStyle=t,o.beginPath(),o.roundRect(6,8,244,48,10),o.fill(),o.strokeStyle=e,o.lineWidth=3,o.stroke(),o.font="bold 26px Inter, sans-serif",o.fillStyle=e,o.textAlign="center",o.textBaseline="middle",o.fillText(s,128,33);const l=new ob(r);l.needsUpdate=!0;const u=new nx({map:l,transparent:!0,depthTest:!1}),d=new rb(u);return d.scale.set(2.4,.6,1),d}function rT(s){const e=new ui;e.userData={robotId:s};const t=new Zt({color:1450030,metalness:.65,roughness:.35}),r=new gt(new Gt(.95,.24,.68),t);r.position.y=.2,r.castShadow=!0,r.receiveShadow=!0,e.add(r);const o=new Zt({color:2241095,metalness:.5,roughness:.4}),l=new gt(new Gt(.84,.08,.58),o);l.position.y=.35,l.castShadow=!0,e.add(l);const u=new Zt({color:55551,emissive:55551,emissiveIntensity:1.5,roughness:.2}),d=new gt(new Gt(.98,.045,.71),u);d.position.y=.26,d.name="ledStrip",e.add(d);const h=new gt(new Gt(.06,.08,.42),new Zt({color:14742270,emissive:3718648,emissiveIntensity:1.8}));h.position.set(.47,.29,0),e.add(h);const g=new _a(.11,.11,.09,14);g.rotateX(Math.PI/2);const x=new Zt({color:988970,roughness:.85,metalness:.1}),v=[[.28,.36],[.28,-.36],[-.28,.36],[-.28,-.36]];for(const[m,C]of v){const L=new gt(g,x);L.position.set(m,.11,C),L.castShadow=!0,e.add(L)}const S=new gt(new _a(.09,.11,.11,16),new Zt({color:959977,emissive:165063,emissiveIntensity:.9,metalness:.8,roughness:.15}));S.position.set(.26,.44,0),e.add(S);const E=new Zt({color:14261074,roughness:.72,metalness:.05}),y=new gt(new Gt(.54,.38,.46),E);y.position.set(-.08,.58,0),y.castShadow=!0,y.visible=!1,y.name="cargoBox";const T=new gt(new Gt(.55,.05,.12),new Zt({color:3718648,roughness:.4}));T.position.set(0,.18,0),y.add(T),e.add(y);const M=new gt(new Ea(.62,.72,32),new nr({color:55551,side:Zn,transparent:!0,opacity:.22}));return M.rotation.x=-Math.PI/2,M.position.y=.02,M.name="selectRing",e.add(M),e}function gc(s,e,t=3.2,r=1.1){const o=new ui;o.position.set(s,0,e);const l=new Zt({color:2504009,metalness:.72,roughness:.35}),u=new Zt({color:959977,metalness:.45,roughness:.45}),d=[11828292,9265976,3900150,4674921,165063,14251782],h=2.8;for(const x of[-t/2,t/2])for(const v of[-r/2,r/2]){const S=new gt(new Gt(.09,h,.09),l);S.position.set(x,h/2,v),S.castShadow=!0,S.receiveShadow=!0,o.add(S)}return[.22,1.12,2.02].forEach((x,v)=>{const S=new gt(new Gt(t+.06,.07,r+.06),u);S.position.y=x,S.castShadow=!0,S.receiveShadow=!0,o.add(S);for(let E=0;E<2;E++){const y=-t/4+E*(t/2),T=new gt(new Gt(1.15,.08,.9),new Zt({color:7031855,roughness:.9}));T.position.set(y,x+.08,0),o.add(T);const M=Math.abs(Math.floor(s*7+e*13+v*3+E*5));if(M%5!==0){const m=.42+M%3*.1,C=new gt(new Gt(.95,m,.72),new Zt({color:d[M%d.length],roughness:.65,metalness:.1}));C.position.set(y,x+.12+m/2,0),C.castShadow=!0,C.receiveShadow=!0,o.add(C)}}}),o}function sT(s){const e=new ui,t=s.nodes.map(w=>w.pose.x),r=s.nodes.map(w=>w.pose.y),o=Math.min(...t)-3.5,l=Math.max(...t)+3.5,u=Math.min(...r)-3.2,d=Math.max(...r)+3.2,h=l-o,g=d-u,x=(o+l)/2,v=-(u+d)/2,S=new gt(new Br(h,g),new Zt({color:725532,roughness:.88,metalness:.12}));S.rotation.x=-Math.PI/2,S.position.set(x,0,v),S.receiveShadow=!0,e.add(S);const E=new jb(Math.max(h,g)+2,Math.round(Math.max(h,g)+2),1454412,991027);E.position.set(x,.006,v),e.add(E);const y=new Zt({color:923430,roughness:.65,metalness:.45,transparent:!0,opacity:.55}),T=new gt(new Gt(h,3.2,.2),y);T.position.set(x,1.6,v-g/2),e.add(T);const M=new gt(new Gt(.2,3.2,g),y);M.position.set(x-h/2,1.6,v),e.add(M);const m=new gt(new Gt(.2,3.2,g),y);m.position.set(x+h/2,1.6,v),e.add(m);const C=new Map(s.nodes.map(w=>[w.id,w])),L=new nr({color:1981023});for(const w of s.edges){const B=C.get(w.start_node),I=C.get(w.end_node);if(!B||!I)continue;const D=I.pose.x-B.pose.x,F=I.pose.y-B.pose.y,R=Math.hypot(D,F),b=new gt(new Br(R,.62),L);b.rotation.x=-Math.PI/2,b.rotation.z=Math.atan2(F,D),b.position.set((B.pose.x+I.pose.x)/2,.012,-(B.pose.y+I.pose.y)/2),e.add(b)}for(const w of s.zones){if(!w.polygon||w.polygon.length<3)continue;const B=new lx;w.polygon.forEach(([R,b],k)=>{k===0?B.moveTo(R,b):B.lineTo(R,b)}),B.closePath();const I=new lf(B);I.rotateX(-Math.PI/2);const D=w.zone_type==="speed_limit"?16096779:w.zone_type==="keep_out"?15680580:10033947,F=new gt(I,new nr({color:D,transparent:!0,opacity:w.active?.14:.04,side:Zn}));F.position.y=.018,e.add(F)}for(const w of s.assets){const[B,,I]=da(w.pose.x,w.pose.y);if(w.asset_type==="pick_station"){const D=new gt(new Gt(1.7,.06,1.5),new Zt({color:805486,emissive:165063,emissiveIntensity:.45}));D.position.set(B,.03,I),e.add(D);const F=new gt(new Gt(.18,1.6,.18),new Zt({color:55551,emissive:55551,emissiveIntensity:.6}));F.position.set(B-.72,.8,I-.62),e.add(F);const R=ha(w.parent_node.toUpperCase(),"#38bdf8");R.position.set(B,1.9,I),e.add(R)}else if(w.asset_type==="drop_station"){const D=new gt(new Gt(1.8,.07,1.6),new Zt({color:413243,emissive:1096065,emissiveIntensity:.5}));D.position.set(B,.035,I),e.add(D);const F=new gt(new Gt(.22,2.2,1.7),new Zt({color:1976635,metalness:.6,roughness:.35}));F.position.set(B+.95,1.1,I),e.add(F);const R=ha(w.parent_node.toUpperCase(),"#34d399");R.position.set(B,2.1,I),e.add(R)}else if(w.asset_type==="charging_station"){const D=new gt(new _a(.75,.82,.08,24),new Zt({color:7877903,emissive:16096779,emissiveIntensity:.65}));D.position.set(B,.04,I),e.add(D);const F=new gt(new Gt(.35,1.35,.35),new Zt({color:1976635,metalness:.7,roughness:.3}));F.position.set(B,.68,I+(I<0?-.9:.9)),F.castShadow=!0,e.add(F);const R=new gt(new Gt(.18,.35,.4),new Zt({color:16498468,emissive:16096779,emissiveIntensity:1.4}));R.position.set(B,1,I+(I<0?-.9:.9)),e.add(R);const b=ha("CHG","#fbbf24");b.scale.set(1.5,.42,1),b.position.set(B,1.75,I+(I<0?-.9:.9)),e.add(b)}}if(s.name==="warehouse-ai-2"){const w=[4,0,-4],B=[-7.5,-2.5,2.5,7.5];for(const D of w)for(const F of B)D===4&&F===-2.5||e.add(gc(F,-D,3,1.05));const I=[["AISLE A",-10,-7.2],["AISLE B",-10,-3.2],["AISLE C",-10,.8],["AISLE D",-10,4.8]];for(const[D,F,R]of I){const b=ha(D,"#94a3b8","rgba(10,16,25,0.65)");b.scale.set(2,.48,1),b.position.set(F,.45,R),e.add(b)}}else for(const w of[-2.5,2.5])e.add(gc(w,-1.5,2.6,.85)),e.add(gc(w,1.5,2.6,.85));return e}function oT(){const s=Ue.useRef(null),[e,t]=Ue.useState([]),r=Ce(m=>m.state),o=Ce(m=>m.selectedRobotId),l=Ce(m=>m.cameraMode),u=Ce(m=>m.showRoutes),d=Ce(m=>m.showLabels),h=Ce(m=>m.showCollisions),g=Ce(m=>m.showHeatmap),x=Ce(m=>m.resetCameraSignal),v=Ce(m=>m.compareResult),S=Ce(m=>m.replayMode),E=Ce(m=>m.replayFrame),y=Ce(m=>m.selectRobot);Ue.useEffect(()=>{d||t([])},[d]);const T=S&&E&&r?{...r,robots:r.robots.map(m=>{const C=E.robots.find(L=>L.robot_id===m.robot_id);return C?{...m,pose:C.pose,status:C.status,at_node:C.at_node,battery_pct:C.battery_pct,carried_sku:C.carried_sku,destination:C.destination}:m})}:r,M=Ue.useRef(null);return Ue.useEffect(()=>{M.current&&(M.current.latestState=T,M.current.latestFlags={showRoutes:u,showLabels:d,showCollisions:h,showHeatmap:g,selectedRobotId:o,cameraMode:l})},[T,u,d,h,g,o,l]),Ue.useEffect(()=>{const m=M.current;m&&(l==="top"?(m.camera.position.set(0,32,.01),m.controls.target.set(0,0,0),m.controls.update()):l==="perspective"&&(m.camera.position.set(0,17.5,22.5),m.controls.target.set(0,0,0),m.controls.update()))},[l,x]),Ue.useEffect(()=>{const m=s.current;if(!m)return;const C=new nb;C.background=new _t(329741),C.fog=new sf(329741,.014);const L=new li(46,m.clientWidth/Math.max(1,m.clientHeight),.2,160);L.position.set(0,17.5,22.5);const w=new tb({antialias:!0,powerPreference:"high-performance"});w.setPixelRatio(Math.min(window.devicePixelRatio,2)),w.setSize(m.clientWidth,m.clientHeight),w.shadowMap.enabled=!0,w.shadowMap.type=wg,w.toneMapping=Tg,w.toneMappingExposure=1.15,m.appendChild(w.domElement);const B=new Wb(L,w.domElement);B.enableDamping=!0,B.dampingFactor=.07,B.maxPolarAngle=Math.PI/2-.05,B.minDistance=4,B.maxDistance=58;const I=new Fb(9684477,988970,.9);C.add(I);const D=new ig(15792639,1.4);D.position.set(16,26,18),D.castShadow=!0,D.shadow.mapSize.set(2048,2048),D.shadow.camera.left=-22,D.shadow.camera.right=22,D.shadow.camera.top=18,D.shadow.camera.bottom=-18,D.shadow.bias=-5e-4,C.add(D);const F=new ig(55551,.45);F.position.set(-18,12,-16),C.add(F);const R=new ui,b=new ui,k=new ui,J=new ui;C.add(k,R,b,J);const $={scene:C,camera:L,renderer:w,controls:B,facilityGroup:null,facilityName:"",robots:new Map,routeGroup:R,obstacleGroup:b,heatGroup:k,collisionGroup:J,latestState:Ce.getState().state,latestFlags:{showRoutes:Ce.getState().showRoutes,showLabels:Ce.getState().showLabels,showCollisions:Ce.getState().showCollisions,showHeatmap:Ce.getState().showHeatmap,selectedRobotId:Ce.getState().selectedRobotId,cameraMode:Ce.getState().cameraMode}};M.current=$;const oe=new Hb,ae=new Re,ie=Ne=>{var fe,Ae;const Z=w.domElement.getBoundingClientRect();ae.x=(Ne.clientX-Z.left)/Z.width*2-1,ae.y=-((Ne.clientY-Z.top)/Z.height)*2+1,oe.setFromCamera(ae,L);const ue=[];$.robots.forEach(be=>ue.push(be.group));const ge=oe.intersectObjects(ue,!0);if(ge.length>0){let be=ge[0].object;for(;be&&!((fe=be.userData)!=null&&fe.robotId);)be=be.parent;(Ae=be==null?void 0:be.userData)!=null&&Ae.robotId&&y(be.userData.robotId)}};w.domElement.addEventListener("pointerdown",ie);const de=()=>{if(!m)return;const Ne=m.clientWidth,Z=Math.max(1,m.clientHeight);L.aspect=Ne/Z,L.updateProjectionMatrix(),w.setSize(Ne,Z)},j=new ResizeObserver(de);j.observe(m);let he=0,le=0;const z=new V,se=Ne=>{he=requestAnimationFrame(se);const Z=$.latestState,ue=$.latestFlags;if(Z){for(const ge of Z.robots){const fe=$.robots.get(ge.robot_id);if(!fe)continue;const[Ae,,be]=da(ge.pose.x,ge.pose.y);fe.target.set(Ae,0,be),fe.group.position.lerp(fe.target,.22);let We=ge.pose.theta-fe.curYaw;for(;We>Math.PI;)We-=Math.PI*2;for(;We<-Math.PI;)We+=Math.PI*2;fe.curYaw+=We*.22,fe.group.rotation.y=fe.curYaw;const wt=Qi[ge.status]??"#00d8ff",xt=fe.group.getObjectByName("ledStrip");if(xt){const qt=xt.material;qt.color.set(wt),qt.emissive.set(wt)}const Lt=fe.group.getObjectByName("cargoBox");Lt&&(Lt.visible=ge.status==="TRANSPORTING"||ge.status==="DELIVERING"||ge.load_kg>0);const X=fe.group.getObjectByName("selectRing");if(X){const qt=ue.selectedRobotId===ge.robot_id,pt=X.material;pt.color.set(qt?55551:wt),pt.opacity=qt?.85:ge.status==="EMERGENCY_STOP"?.75:.2;const ht=qt?1.15+Math.sin(Ne*.006)*.1:1;X.scale.set(ht,ht,1)}}if(ue.cameraMode==="follow"&&ue.selectedRobotId){const ge=$.robots.get(ue.selectedRobotId);if(ge){const fe=ge.group.position;B.target.lerp(new V(fe.x,.5,fe.z),.12)}}}if(B.update(),w.render(C,L),Z&&ue.showLabels&&Ne-le>66){le=Ne;const ge=m.clientWidth,fe=m.clientHeight,Ae=[];for(const be of Z.robots){const We=$.robots.get(be.robot_id);if(!We)continue;z.set(We.group.position.x,1.15,We.group.position.z),z.project(L);const wt=z.z<1&&z.x>=-1.05&&z.x<=1.05&&z.y>=-1.05&&z.y<=1.05;Ae.push({id:be.robot_id,x:(z.x*.5+.5)*ge,y:(-z.y*.5+.5)*fe,status:be.status,battery:Math.round(be.battery_pct),selected:ue.selectedRobotId===be.robot_id,visible:wt,carried:be.carried_sku})}t(Ae)}else ue.showLabels};return he=requestAnimationFrame(se),()=>{cancelAnimationFrame(he),j.disconnect(),w.domElement.removeEventListener("pointerdown",ie),B.dispose(),w.dispose(),w.domElement.parentNode===m&&m.removeChild(w.domElement),M.current=null}},[y]),Ue.useEffect(()=>{const m=M.current;if(!m||!(r!=null&&r.facility)||m.facilityName===r.facility.name&&m.facilityGroup)return;m.facilityGroup&&m.scene.remove(m.facilityGroup);const C=sT(r.facility);m.scene.add(C),m.facilityGroup=C,m.facilityName=r.facility.name},[r==null?void 0:r.facility]),Ue.useEffect(()=>{var L;const m=M.current;if(!m||!r)return;const C=new Set(r.robots.map(w=>w.robot_id));for(const[w,B]of m.robots)C.has(w)||(m.scene.remove(B.group),m.robots.delete(w));for(const w of r.robots)if(!m.robots.has(w.robot_id)){const B=rT(w.robot_id),[I,,D]=da(w.pose.x,w.pose.y);B.position.set(I,0,D),B.rotation.y=w.pose.theta,m.scene.add(B),m.robots.set(w.robot_id,{group:B,target:new V(I,0,D),targetYaw:w.pose.theta,curYaw:w.pose.theta})}if(m.routeGroup.clear(),u)for(const w of r.robots){const B=new _t(Qi[w.status]??"#00d8ff");if(w.planned_points.length>=2){const I=w.planned_points.map(([R,b])=>new V(R,.08,-b)),D=new An().setFromPoints(I),F=new mc(D,new pa({color:B,transparent:!0,opacity:o===w.robot_id?1:.65}));m.routeGroup.add(F)}if(w.actual_trail.length>=2){const I=w.actual_trail.map(([R,b])=>new V(R,.04,-b)),D=new An().setFromPoints(I),F=new mc(D,new pa({color:3718648,transparent:!0,opacity:.25}));m.routeGroup.add(F)}}m.obstacleGroup.clear();for(const w of r.obstacles){if(!w.active)continue;const B=new ui,[I,,D]=da(w.x,w.y);B.position.set(I,0,D);const F=new gt(new Gt(w.radius*1.1,.65,w.radius*.7),new Zt({color:16347926,emissive:15357964,emissiveIntensity:.45,roughness:.4}));F.position.y=.32,F.castShadow=!0,B.add(F);const R=new gt(new Ea(w.radius*.85,w.radius,28),new nr({color:15680580,side:Zn,transparent:!0,opacity:.55}));R.rotation.x=-Math.PI/2,R.position.y=.03,B.add(R);const b=ha("OBSTACLE","#fb923c");b.scale.set(1.7,.42,1),b.position.y=1.15,B.add(b),m.obstacleGroup.add(B)}if(m.heatGroup.clear(),g&&r.analytics.edge_heat){const w=new Map(r.facility.nodes.map(F=>[F.id,F])),B=new Map(r.facility.edges.map(F=>[F.id,F])),I=Object.values(r.analytics.edge_heat),D=Math.max(1,...I);for(const[F,R]of Object.entries(r.analytics.edge_heat)){const b=B.get(F);if(!b)continue;const k=w.get(b.start_node),J=w.get(b.end_node);if(!k||!J)continue;const $=Math.min(1,R/D),oe=J.pose.x-k.pose.x,ae=J.pose.y-k.pose.y,ie=Math.hypot(oe,ae),de=$>.65?15680580:$>.35?16096779:440020,j=new gt(new Br(ie,.72),new nr({color:de,transparent:!0,opacity:.1+$*.28}));j.rotation.x=-Math.PI/2,j.rotation.z=Math.atan2(ae,oe),j.position.set((k.pose.x+J.pose.x)/2,.02,-(k.pose.y+J.pose.y)/2),m.heatGroup.add(j)}}if(g&&((L=r.intelligence)!=null&&L.congestion.hot_edges.length)){const w=new Map(r.facility.nodes.map(I=>[I.id,I])),B=new Map(r.facility.edges.map(I=>[I.id,I]));for(const I of r.intelligence.congestion.hot_edges){const D=B.get(I.edge_id);if(!D)continue;const F=w.get(D.start_node),R=w.get(D.end_node);if(!F||!R)continue;const b=I.score>=4.5?15680580:I.score>=2.5?16096779:3718648,k=R.pose.x-F.pose.x,J=R.pose.y-F.pose.y,$=new gt(new Br(Math.hypot(k,J),.9),new nr({color:b,transparent:!0,opacity:.14}));$.rotation.x=-Math.PI/2,$.rotation.z=Math.atan2(J,k),$.position.set((F.pose.x+R.pose.x)/2,.024,-(F.pose.y+R.pose.y)/2),m.heatGroup.add($)}}if(m.collisionGroup.clear(),h)for(const w of r.events.collisions.slice(0,8)){const[B,,I]=da(w.x,w.y),D=new gt(new Ea(.45,.7,24),new nr({color:w.severity==="collision_alert"?15680580:16436245,side:Zn,transparent:!0,opacity:.65}));D.rotation.x=-Math.PI/2,D.position.set(B,.05,I),m.collisionGroup.add(D)}if(v){const w=new Map(r.facility.nodes.map(I=>[I.id,I])),B=[["dijkstra",9741240,.14],["astar",55551,.19],["congestion_astar",1096065,.24]];for(const[I,D,F]of B){const R=v.results[I];if(!(R!=null&&R.found)||R.node_ids.length<2)continue;const b=R.node_ids.map(k=>w.get(k)).filter(k=>!!k).map(k=>new V(k.pose.x,F,-k.pose.y));if(b.length>=2){const k=new mc(new An().setFromPoints(b),new pa({color:D,transparent:!0,opacity:.9}));m.routeGroup.add(k)}}}if(r.custom_shelves&&r.custom_shelves.length>0)for(const w of r.custom_shelves)m.obstacleGroup.add(gc(w.x,-w.y,1.8,1))},[r,u,h,g,o,v]),p.jsx("div",{ref:s,className:"relative h-full w-full overflow-hidden bg-[#05080d]",children:d&&e.map(m=>m.visible&&p.jsxs("div",{className:"robot-label-chip absolute",style:{left:`${m.x}px`,top:`${m.y}px`,borderColor:m.selected?"#00d8ff":Qi[m.status]??"#38bdf8"},children:[p.jsx("span",{className:"font-semibold text-cyan-200",children:m.id}),p.jsxs("span",{className:"ml-1.5 text-[9px] text-slate-300",children:[m.battery,"%"]}),p.jsx("div",{className:"text-[8px] uppercase tracking-wider",style:{color:Qi[m.status]??"#94a3b8"},children:m.status.replace("_"," ")})]},m.id))})}const cg=[{id:"overview",label:"Overview",icon:S_},{id:"fleet",label:"Fleet",icon:Vh},{id:"tasks",label:"Tasks",icon:m_},{id:"oms",label:"OMS",icon:R_},{id:"inventory",label:"Stock",icon:w_},{id:"routing",label:"Routing",icon:vg},{id:"coordination",label:"Coord",icon:pg},{id:"maintenance",label:"Health",icon:Sg},{id:"optimize",label:"Optim",icon:Yh},{id:"analytics",label:"Stats",icon:u_},{id:"twin",label:"Replay",icon:mg},{id:"assistant",label:"Assist",icon:M_},{id:"scenarios",label:"Scen",icon:__},{id:"builder",label:"Build",icon:N_}];function aT(){var x;const s=Ce(v=>v.activeTab),e=Ce(v=>v.drawerOpen),t=Ce(v=>v.state),r=Ce(v=>v.replayMode),o=Ce(v=>v.replayFrame),l=Ce(v=>v.toast),u=Ce(v=>v.setActiveTab),d=Ce(v=>v.setDrawerOpen),h=Ce(v=>v.setState),g=Ce(v=>v.setConnected);return Ue.useEffect(()=>{let v=!0,S=0;const E=async()=>{try{const y=await nt.getState();v&&h(y)}catch(y){v&&g(!1,y instanceof Error?y.message:"Disconnected")}finally{v&&(S=window.setTimeout(E,350))}};return E(),()=>{v=!1,window.clearTimeout(S)}},[h,g]),p.jsxs("div",{className:"flex h-[calc(100vh-1.5rem)] w-screen flex-col overflow-hidden bg-[#05080d] text-slate-100",children:[p.jsx(ty,{}),p.jsxs("div",{className:"relative flex flex-1 overflow-hidden",children:[p.jsx("nav",{className:"glass-panel scrollbar-thin z-20 flex w-14 shrink-0 flex-col items-center gap-0.5 overflow-y-auto border-r border-cyan-500/15 py-1.5",children:cg.map(v=>{const S=v.icon,E=s===v.id&&e;return p.jsxs("button",{type:"button",onClick:()=>u(v.id),title:v.label,className:`flex w-11 shrink-0 flex-col items-center gap-0.5 rounded-lg py-1 text-[8px] transition ${E?"bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50":"text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"}`,children:[p.jsx(S,{className:"h-3.5 w-3.5"}),p.jsx("span",{className:"truncate",children:v.label})]},v.id)})}),p.jsxs("main",{className:"relative flex-1 overflow-hidden",children:[p.jsx(oT,{}),r&&o&&p.jsxs("div",{className:"glass-panel absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full border border-amber-400/60 bg-amber-950/70 px-4 py-1 font-mono text-[11px] font-semibold text-amber-200",children:["REPLAY MODE · t=",o.sim_time,"s"]}),p.jsx("div",{className:"glass-panel pointer-events-none absolute bottom-3 left-3 hidden flex-wrap items-center gap-2 rounded-lg px-3 py-1.5 text-[10px] md:flex",children:["NAVIGATING","TRANSPORTING","PICKING","DELIVERING","CHARGING","IDLE","EMERGENCY_STOP"].map(v=>p.jsxs("span",{className:"flex items-center gap-1 font-mono text-slate-300",children:[p.jsx("span",{className:"h-2 w-2 rounded-full",style:{backgroundColor:Qi[v]}}),v.replace("_"," ")]},v))}),t&&p.jsxs("div",{className:"glass-panel pointer-events-none absolute bottom-3 right-3 flex items-center gap-3 rounded-lg px-3 py-1.5 font-mono text-[11px]",children:[p.jsxs("span",{className:"text-slate-400",children:["AMRs ",p.jsxs("strong",{className:"text-cyan-300",children:[t.overview.active_robots,"/",t.overview.total_robots]})]}),p.jsxs("span",{className:"text-slate-400",children:["Done ",p.jsx("strong",{className:"text-emerald-300",children:t.overview.completed_tasks})]}),p.jsxs("span",{className:"text-slate-400",children:["Eff ",p.jsx("strong",{className:"text-cyan-200",children:Ur(t.overview.warehouse_efficiency_pct)})]}),p.jsx("span",{className:"rounded bg-cyan-500/15 px-1.5 py-0.5 text-[10px] text-cyan-300",children:t.algorithm})]}),l&&p.jsx("div",{className:"glass-panel absolute left-1/2 top-12 z-30 -translate-x-1/2 rounded-full border border-cyan-400/50 px-4 py-1.5 text-xs font-medium text-cyan-100 shadow-lg",children:l})]}),p.jsxs("aside",{className:`glass-panel z-20 flex shrink-0 flex-col border-l border-cyan-500/20 transition-all duration-200 ${e?"w-[345px] xl:w-[375px]":"w-0 overflow-hidden border-l-0"}`,children:[p.jsxs("div",{className:"flex h-10 shrink-0 items-center justify-between border-b border-slate-800/90 px-3",children:[p.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-300",children:(x=cg.find(v=>v.id===s))==null?void 0:x.label}),p.jsx("button",{type:"button",onClick:()=>d(!1),className:"rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-cyan-200",title:"Collapse drawer",children:p.jsx(h_,{className:"h-4 w-4"})})]}),p.jsxs("div",{className:"scrollbar-thin flex-1 overflow-y-auto p-3",children:[s==="overview"&&p.jsx($_,{}),s==="fleet"&&p.jsx(V_,{}),s==="tasks"&&p.jsx(Q_,{}),s==="oms"&&p.jsx(Y_,{}),s==="inventory"&&p.jsx(G_,{}),s==="routing"&&p.jsx(K_,{}),s==="coordination"&&p.jsx(j_,{}),s==="maintenance"&&p.jsx(W_,{}),s==="optimize"&&p.jsx(X_,{}),s==="analytics"&&p.jsx(k_,{}),s==="twin"&&p.jsx(J_,{}),s==="assistant"&&p.jsx(B_,{}),s==="scenarios"&&p.jsx(Z_,{}),s==="builder"&&p.jsx(H_,{})]})]}),!e&&p.jsxs("button",{type:"button",onClick:()=>d(!0),className:"glass-panel absolute right-3 top-3 z-20 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs text-cyan-200 hover:border-cyan-400/60",children:[p.jsx(d_,{className:"h-3.5 w-3.5"})," Panel"]})]})]})}class lT extends fa.Component{constructor(){super(...arguments);Lm(this,"state",{hasError:!1,message:""})}static getDerivedStateFromError(t){return{hasError:!0,message:t.message}}componentDidCatch(t){console.error("Digital Twin UI error boundary caught:",t)}render(){return this.state.hasError?p.jsx("div",{className:"flex h-screen w-screen items-center justify-center bg-[#05080d] p-6 text-center text-slate-200",children:p.jsxs("div",{className:"max-w-md rounded-xl border border-rose-500/40 bg-[#0b111a] p-6",children:[p.jsx("h1",{className:"text-lg font-bold text-rose-300",children:"Digital Twin Interface Recovery"}),p.jsx("p",{className:"mt-2 font-mono text-xs text-slate-400",children:this.state.message}),p.jsx("button",{type:"button",onClick:()=>this.setState({hasError:!1,message:""}),className:"mt-4 rounded bg-cyan-500/25 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/35",children:"Reload View"})]})}):this.props.children}}i_.createRoot(document.getElementById("root")).render(p.jsx(fa.StrictMode,{children:p.jsx(lT,{children:p.jsx(aT,{})})}));
