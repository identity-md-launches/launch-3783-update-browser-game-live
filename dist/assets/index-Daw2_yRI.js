(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var vg={exports:{}},Wc={},_g={exports:{}},ot={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uo=Symbol.for("react.element"),yx=Symbol.for("react.portal"),Mx=Symbol.for("react.fragment"),Sx=Symbol.for("react.strict_mode"),wx=Symbol.for("react.profiler"),Ex=Symbol.for("react.provider"),Tx=Symbol.for("react.context"),Ax=Symbol.for("react.forward_ref"),bx=Symbol.for("react.suspense"),Rx=Symbol.for("react.memo"),Cx=Symbol.for("react.lazy"),Vp=Symbol.iterator;function Px(t){return t===null||typeof t!="object"?null:(t=Vp&&t[Vp]||t["@@iterator"],typeof t=="function"?t:null)}var xg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yg=Object.assign,Mg={};function da(t,e,n){this.props=t,this.context=e,this.refs=Mg,this.updater=n||xg}da.prototype.isReactComponent={};da.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};da.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Sg(){}Sg.prototype=da.prototype;function pd(t,e,n){this.props=t,this.context=e,this.refs=Mg,this.updater=n||xg}var md=pd.prototype=new Sg;md.constructor=pd;yg(md,da.prototype);md.isPureReactComponent=!0;var Wp=Array.isArray,wg=Object.prototype.hasOwnProperty,gd={current:null},Eg={key:!0,ref:!0,__self:!0,__source:!0};function Tg(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)wg.call(e,i)&&!Eg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];r.children=c}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Uo,type:t,key:s,ref:a,props:r,_owner:gd.current}}function Lx(t,e){return{$$typeof:Uo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function vd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Uo}function Dx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xp=/\/+/g;function pu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Dx(""+t.key):e.toString(36)}function Hl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Uo:case yx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+pu(a,0):i,Wp(r)?(n="",t!=null&&(n=t.replace(Xp,"$&/")+"/"),Hl(r,e,n,"",function(l){return l})):r!=null&&(vd(r)&&(r=Lx(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Xp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Wp(t))for(var o=0;o<t.length;o++){s=t[o];var c=i+pu(s,o);a+=Hl(s,e,n,c,r)}else if(c=Px(t),typeof c=="function")for(t=c.call(t),o=0;!(s=t.next()).done;)s=s.value,c=i+pu(s,o++),a+=Hl(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Wo(t,e,n){if(t==null)return t;var i=[],r=0;return Hl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ix(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Dn={current:null},Gl={transition:null},Nx={ReactCurrentDispatcher:Dn,ReactCurrentBatchConfig:Gl,ReactCurrentOwner:gd};function Ag(){throw Error("act(...) is not supported in production builds of React.")}ot.Children={map:Wo,forEach:function(t,e,n){Wo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Wo(t,function(){e++}),e},toArray:function(t){return Wo(t,function(e){return e})||[]},only:function(t){if(!vd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ot.Component=da;ot.Fragment=Mx;ot.Profiler=wx;ot.PureComponent=pd;ot.StrictMode=Sx;ot.Suspense=bx;ot.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Nx;ot.act=Ag;ot.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=yg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=gd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(c in e)wg.call(e,c)&&!Eg.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:Uo,type:t.type,key:r,ref:s,props:i,_owner:a}};ot.createContext=function(t){return t={$$typeof:Tx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ex,_context:t},t.Consumer=t};ot.createElement=Tg;ot.createFactory=function(t){var e=Tg.bind(null,t);return e.type=t,e};ot.createRef=function(){return{current:null}};ot.forwardRef=function(t){return{$$typeof:Ax,render:t}};ot.isValidElement=vd;ot.lazy=function(t){return{$$typeof:Cx,_payload:{_status:-1,_result:t},_init:Ix}};ot.memo=function(t,e){return{$$typeof:Rx,type:t,compare:e===void 0?null:e}};ot.startTransition=function(t){var e=Gl.transition;Gl.transition={};try{t()}finally{Gl.transition=e}};ot.unstable_act=Ag;ot.useCallback=function(t,e){return Dn.current.useCallback(t,e)};ot.useContext=function(t){return Dn.current.useContext(t)};ot.useDebugValue=function(){};ot.useDeferredValue=function(t){return Dn.current.useDeferredValue(t)};ot.useEffect=function(t,e){return Dn.current.useEffect(t,e)};ot.useId=function(){return Dn.current.useId()};ot.useImperativeHandle=function(t,e,n){return Dn.current.useImperativeHandle(t,e,n)};ot.useInsertionEffect=function(t,e){return Dn.current.useInsertionEffect(t,e)};ot.useLayoutEffect=function(t,e){return Dn.current.useLayoutEffect(t,e)};ot.useMemo=function(t,e){return Dn.current.useMemo(t,e)};ot.useReducer=function(t,e,n){return Dn.current.useReducer(t,e,n)};ot.useRef=function(t){return Dn.current.useRef(t)};ot.useState=function(t){return Dn.current.useState(t)};ot.useSyncExternalStore=function(t,e,n){return Dn.current.useSyncExternalStore(t,e,n)};ot.useTransition=function(){return Dn.current.useTransition()};ot.version="18.3.1";_g.exports=ot;var Ya=_g.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ux=Ya,Fx=Symbol.for("react.element"),Ox=Symbol.for("react.fragment"),zx=Object.prototype.hasOwnProperty,kx=Ux.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Bx={key:!0,ref:!0,__self:!0,__source:!0};function bg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)zx.call(e,i)&&!Bx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Fx,type:t,key:s,ref:a,props:r,_owner:kx.current}}Wc.Fragment=Ox;Wc.jsx=bg;Wc.jsxs=bg;vg.exports=Wc;var Rg=vg.exports;const Hx="arcade-sdk",Gx="arcade-host",Cg=2,bf=/^[a-z][a-z0-9-]{1,23}$/,Pg=4096;let Vl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},qp=!1,Rf=new Set,Cf="",Pf=null,$a=!1,Lf=null,ka=!1,Wl="",Ba=null;function $r(t){window.parent!==window&&window.parent.postMessage({ns:Hx,v:Cg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Gx||e.v!==Cg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Rf=new Set(e.owned.filter(n=>typeof n=="string"&&bf.test(n))),typeof e.saved=="string"&&e.saved.length<=Pg&&(Cf=e.saved),ka=e.store===!0,Wl=typeof e.coin=="string"&&bf.test(e.coin)?e.coin:"",Ba==null||Ba(),Ba=null):e.type==="continue"&&$a&&Pf?($a=!1,Pf()):e.type==="pause"&&Lf&&Lf())});function Vx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Ba=()=>{window.clearTimeout(n),e()},$r({type:"hello"})})}const mn={ready(){qp||(qp=!0,$r({type:"ready"}))},gameplayStart(){$a=!1,$r({type:"gameplayStart"})},gameOver(t,e){$a=!e,$r({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Vl=t},owns(t){return Rf.has(t)},setOwnedForPreview(t){Rf=new Set(t.filter(e=>bf.test(e)))},onContinue(t){Pf=t},onPause(t){Lf=t},hasStore(){return ka},hasContinue(){return ka&&Wl!==""},openStore(){ka&&$r({type:"store"})},offerContinue(){ka&&Wl&&$a&&$r({type:"store",item:Wl})},loadSaved(){return Cf},save(t){t.length>Pg||(Cf=t,$r({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Vl,stats:{...Vl.stats},camera:[...Vl.camera]}),writable:!1,configurable:!1});var Lg={exports:{}},ti={},Dg={exports:{}},Ig={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(W,B){var X=W.length;W.push(B);e:for(;0<X;){var j=X-1>>>1,he=W[j];if(0<r(he,B))W[j]=B,W[X]=he,X=j;else break e}}function n(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var B=W[0],X=W.pop();if(X!==B){W[0]=X;e:for(var j=0,he=W.length,Ae=he>>>1;j<Ae;){var se=2*(j+1)-1,xe=W[se],de=se+1,k=W[de];if(0>r(xe,X))de<he&&0>r(k,xe)?(W[j]=k,W[de]=X,j=de):(W[j]=xe,W[se]=X,j=se);else if(de<he&&0>r(k,X))W[j]=k,W[de]=X,j=de;else break e}}return B}function r(W,B){var X=W.sortIndex-B.sortIndex;return X!==0?X:W.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],u=1,p=null,h=3,g=!1,_=!1,x=!1,d=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(W){for(var B=n(l);B!==null;){if(B.callback===null)i(l);else if(B.startTime<=W)i(l),B.sortIndex=B.expirationTime,e(c,B);else break;B=n(l)}}function S(W){if(x=!1,y(W),!_)if(n(c)!==null)_=!0,re(b);else{var B=n(l);B!==null&&H(S,B.startTime-W)}}function b(W,B){_=!1,x&&(x=!1,f(w),w=-1),g=!0;var X=h;try{for(y(B),p=n(c);p!==null&&(!(p.expirationTime>B)||W&&!C());){var j=p.callback;if(typeof j=="function"){p.callback=null,h=p.priorityLevel;var he=j(p.expirationTime<=B);B=t.unstable_now(),typeof he=="function"?p.callback=he:p===n(c)&&i(c),y(B)}else i(c);p=n(c)}if(p!==null)var Ae=!0;else{var se=n(l);se!==null&&H(S,se.startTime-B),Ae=!1}return Ae}finally{p=null,h=X,g=!1}}var A=!1,v=null,w=-1,P=5,R=-1;function C(){return!(t.unstable_now()-R<P)}function N(){if(v!==null){var W=t.unstable_now();R=W;var B=!0;try{B=v(!0,W)}finally{B?z():(A=!1,v=null)}}else A=!1}var z;if(typeof m=="function")z=function(){m(N)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,Y=D.port2;D.port1.onmessage=N,z=function(){Y.postMessage(null)}}else z=function(){d(N,0)};function re(W){v=W,A||(A=!0,z())}function H(W,B){w=d(function(){W(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(W){W.callback=null},t.unstable_continueExecution=function(){_||g||(_=!0,re(b))},t.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<W?Math.floor(1e3/W):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(W){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var X=h;h=B;try{return W()}finally{h=X}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(W,B){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var X=h;h=W;try{return B()}finally{h=X}},t.unstable_scheduleCallback=function(W,B,X){var j=t.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?j+X:j):X=j,W){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=X+he,W={id:u++,callback:B,priorityLevel:W,startTime:X,expirationTime:he,sortIndex:-1},X>j?(W.sortIndex=X,e(l,W),n(c)===null&&W===n(l)&&(x?(f(w),w=-1):x=!0,H(S,X-j))):(W.sortIndex=he,e(c,W),_||g||(_=!0,re(b))),W},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(W){var B=h;return function(){var X=h;h=B;try{return W.apply(this,arguments)}finally{h=X}}}})(Ig);Dg.exports=Ig;var Wx=Dg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xx=Ya,ei=Wx;function Te(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ng=new Set,ao={};function fs(t,e){ta(t,e),ta(t+"Capture",e)}function ta(t,e){for(ao[t]=e,t=0;t<e.length;t++)Ng.add(e[t])}var nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Df=Object.prototype.hasOwnProperty,qx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Yp={},$p={};function Yx(t){return Df.call($p,t)?!0:Df.call(Yp,t)?!1:qx.test(t)?$p[t]=!0:(Yp[t]=!0,!1)}function $x(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Kx(t,e,n,i){if(e===null||typeof e>"u"||$x(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function In(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var hn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){hn[t]=new In(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];hn[e]=new In(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){hn[t]=new In(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){hn[t]=new In(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){hn[t]=new In(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){hn[t]=new In(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){hn[t]=new In(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){hn[t]=new In(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){hn[t]=new In(t,5,!1,t.toLowerCase(),null,!1,!1)});var _d=/[\-:]([a-z])/g;function xd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_d,xd);hn[e]=new In(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_d,xd);hn[e]=new In(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_d,xd);hn[e]=new In(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){hn[t]=new In(t,1,!1,t.toLowerCase(),null,!1,!1)});hn.xlinkHref=new In("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){hn[t]=new In(t,1,!1,t.toLowerCase(),null,!0,!0)});function yd(t,e,n,i){var r=hn.hasOwnProperty(e)?hn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Kx(e,n,r,i)&&(n=null),i||r===null?Yx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var ar=Xx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Xo=Symbol.for("react.element"),Us=Symbol.for("react.portal"),Fs=Symbol.for("react.fragment"),Md=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),Ug=Symbol.for("react.provider"),Fg=Symbol.for("react.context"),Sd=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Uf=Symbol.for("react.suspense_list"),wd=Symbol.for("react.memo"),gr=Symbol.for("react.lazy"),Og=Symbol.for("react.offscreen"),Kp=Symbol.iterator;function Sa(t){return t===null||typeof t!="object"?null:(t=Kp&&t[Kp]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,mu;function Ha(t){if(mu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);mu=e&&e[1]||""}return`
`+mu+t}var gu=!1;function vu(t,e){if(!t||gu)return"";gu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(t,[],e)}else{try{e.call()}catch(l){i=l}t.call(e.prototype)}else{try{throw Error()}catch(l){i=l}t()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=o);break}}}finally{gu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ha(t):""}function Zx(t){switch(t.tag){case 5:return Ha(t.type);case 16:return Ha("Lazy");case 13:return Ha("Suspense");case 19:return Ha("SuspenseList");case 0:case 2:case 15:return t=vu(t.type,!1),t;case 11:return t=vu(t.type.render,!1),t;case 1:return t=vu(t.type,!0),t;default:return""}}function Ff(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Fs:return"Fragment";case Us:return"Portal";case If:return"Profiler";case Md:return"StrictMode";case Nf:return"Suspense";case Uf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Fg:return(t.displayName||"Context")+".Consumer";case Ug:return(t._context.displayName||"Context")+".Provider";case Sd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case wd:return e=t.displayName||null,e!==null?e:Ff(t.type)||"Memo";case gr:e=t._payload,t=t._init;try{return Ff(t(e))}catch{}}return null}function Qx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ff(e);case 8:return e===Md?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Nr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jx(t){var e=zg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function qo(t){t._valueTracker||(t._valueTracker=Jx(t))}function kg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=zg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function cc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Of(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Zp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Nr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Bg(t,e){e=e.checked,e!=null&&yd(t,"checked",e,!1)}function zf(t,e){Bg(t,e);var n=Nr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?kf(t,e.type,n):e.hasOwnProperty("defaultValue")&&kf(t,e.type,Nr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Qp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function kf(t,e,n){(e!=="number"||cc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ga=Array.isArray;function $s(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Nr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Bf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Jp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Te(92));if(Ga(n)){if(1<n.length)throw Error(Te(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Nr(n)}}function Hg(t,e){var n=Nr(e.value),i=Nr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function jp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Gg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Hf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Gg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Yo,Vg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Yo=Yo||document.createElement("div"),Yo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Yo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function oo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ka={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jx=["Webkit","ms","Moz","O"];Object.keys(Ka).forEach(function(t){jx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ka[e]=Ka[t]})});function Wg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ka.hasOwnProperty(t)&&Ka[t]?(""+e).trim():e+"px"}function Xg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Wg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var ey=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gf(t,e){if(e){if(ey[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function Vf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wf=null;function Ed(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Xf=null,Ks=null,Zs=null;function em(t){if(t=zo(t)){if(typeof Xf!="function")throw Error(Te(280));var e=t.stateNode;e&&(e=Kc(e),Xf(t.stateNode,t.type,e))}}function qg(t){Ks?Zs?Zs.push(t):Zs=[t]:Ks=t}function Yg(){if(Ks){var t=Ks,e=Zs;if(Zs=Ks=null,em(t),e)for(t=0;t<e.length;t++)em(e[t])}}function $g(t,e){return t(e)}function Kg(){}var _u=!1;function Zg(t,e,n){if(_u)return t(e,n);_u=!0;try{return $g(t,e,n)}finally{_u=!1,(Ks!==null||Zs!==null)&&(Kg(),Yg())}}function lo(t,e){var n=t.stateNode;if(n===null)return null;var i=Kc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Te(231,e,typeof n));return n}var qf=!1;if(nr)try{var wa={};Object.defineProperty(wa,"passive",{get:function(){qf=!0}}),window.addEventListener("test",wa,wa),window.removeEventListener("test",wa,wa)}catch{qf=!1}function ty(t,e,n,i,r,s,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(n,l)}catch(u){this.onError(u)}}var Za=!1,uc=null,fc=!1,Yf=null,ny={onError:function(t){Za=!0,uc=t}};function iy(t,e,n,i,r,s,a,o,c){Za=!1,uc=null,ty.apply(ny,arguments)}function ry(t,e,n,i,r,s,a,o,c){if(iy.apply(this,arguments),Za){if(Za){var l=uc;Za=!1,uc=null}else throw Error(Te(198));fc||(fc=!0,Yf=l)}}function hs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Qg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function tm(t){if(hs(t)!==t)throw Error(Te(188))}function sy(t){var e=t.alternate;if(!e){if(e=hs(t),e===null)throw Error(Te(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return tm(r),t;if(s===i)return tm(r),e;s=s.sibling}throw Error(Te(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Te(189))}}if(n.alternate!==i)throw Error(Te(190))}if(n.tag!==3)throw Error(Te(188));return n.stateNode.current===n?t:e}function Jg(t){return t=sy(t),t!==null?jg(t):null}function jg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=jg(t);if(e!==null)return e;t=t.sibling}return null}var ev=ei.unstable_scheduleCallback,nm=ei.unstable_cancelCallback,ay=ei.unstable_shouldYield,oy=ei.unstable_requestPaint,Vt=ei.unstable_now,ly=ei.unstable_getCurrentPriorityLevel,Td=ei.unstable_ImmediatePriority,tv=ei.unstable_UserBlockingPriority,hc=ei.unstable_NormalPriority,cy=ei.unstable_LowPriority,nv=ei.unstable_IdlePriority,Xc=null,Ui=null;function uy(t){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(Xc,t,void 0,(t.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:dy,fy=Math.log,hy=Math.LN2;function dy(t){return t>>>=0,t===0?32:31-(fy(t)/hy|0)|0}var $o=64,Ko=4194304;function Va(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function dc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Va(o):(s&=a,s!==0&&(i=Va(s)))}else a=n&~r,a!==0?i=Va(a):s!==0&&(i=Va(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ti(e),r=1<<n,i|=t[n],e&=~r;return i}function py(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function my(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Ti(s),o=1<<a,c=r[a];c===-1?(!(o&n)||o&i)&&(r[a]=py(o,e)):c<=e&&(t.expiredLanes|=o),s&=~o}}function $f(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function iv(){var t=$o;return $o<<=1,!($o&4194240)&&($o=64),t}function xu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Fo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ti(e),t[e]=n}function gy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ti(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Ad(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ti(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Et=0;function rv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var sv,bd,av,ov,lv,Kf=!1,Zo=[],Ar=null,br=null,Rr=null,co=new Map,uo=new Map,xr=[],vy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function im(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":br=null;break;case"mouseover":case"mouseout":Rr=null;break;case"pointerover":case"pointerout":co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(e.pointerId)}}function Ea(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=zo(e),e!==null&&bd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function _y(t,e,n,i,r){switch(e){case"focusin":return Ar=Ea(Ar,t,e,n,i,r),!0;case"dragenter":return br=Ea(br,t,e,n,i,r),!0;case"mouseover":return Rr=Ea(Rr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return co.set(s,Ea(co.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,uo.set(s,Ea(uo.get(s)||null,t,e,n,i,r)),!0}return!1}function cv(t){var e=Qr(t.target);if(e!==null){var n=hs(e);if(n!==null){if(e=n.tag,e===13){if(e=Qg(n),e!==null){t.blockedOn=e,lv(t.priority,function(){av(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Zf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Wf=i,n.target.dispatchEvent(i),Wf=null}else return e=zo(n),e!==null&&bd(e),t.blockedOn=n,!1;e.shift()}return!0}function rm(t,e,n){Xl(t)&&n.delete(e)}function xy(){Kf=!1,Ar!==null&&Xl(Ar)&&(Ar=null),br!==null&&Xl(br)&&(br=null),Rr!==null&&Xl(Rr)&&(Rr=null),co.forEach(rm),uo.forEach(rm)}function Ta(t,e){t.blockedOn===e&&(t.blockedOn=null,Kf||(Kf=!0,ei.unstable_scheduleCallback(ei.unstable_NormalPriority,xy)))}function fo(t){function e(r){return Ta(r,t)}if(0<Zo.length){Ta(Zo[0],t);for(var n=1;n<Zo.length;n++){var i=Zo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ar!==null&&Ta(Ar,t),br!==null&&Ta(br,t),Rr!==null&&Ta(Rr,t),co.forEach(e),uo.forEach(e),n=0;n<xr.length;n++)i=xr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<xr.length&&(n=xr[0],n.blockedOn===null);)cv(n),n.blockedOn===null&&xr.shift()}var Qs=ar.ReactCurrentBatchConfig,pc=!0;function yy(t,e,n,i){var r=Et,s=Qs.transition;Qs.transition=null;try{Et=1,Rd(t,e,n,i)}finally{Et=r,Qs.transition=s}}function My(t,e,n,i){var r=Et,s=Qs.transition;Qs.transition=null;try{Et=4,Rd(t,e,n,i)}finally{Et=r,Qs.transition=s}}function Rd(t,e,n,i){if(pc){var r=Zf(t,e,n,i);if(r===null)Cu(t,e,i,mc,n),im(t,i);else if(_y(r,t,e,n,i))i.stopPropagation();else if(im(t,i),e&4&&-1<vy.indexOf(t)){for(;r!==null;){var s=zo(r);if(s!==null&&sv(s),s=Zf(t,e,n,i),s===null&&Cu(t,e,i,mc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Cu(t,e,i,null,n)}}var mc=null;function Zf(t,e,n,i){if(mc=null,t=Ed(i),t=Qr(t),t!==null)if(e=hs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Qg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return mc=t,null}function uv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ly()){case Td:return 1;case tv:return 4;case hc:case cy:return 16;case nv:return 536870912;default:return 16}default:return 16}}var Sr=null,Cd=null,ql=null;function fv(){if(ql)return ql;var t,e=Cd,n=e.length,i,r="value"in Sr?Sr.value:Sr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return ql=r.slice(t,1<i?1-i:void 0)}function Yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qo(){return!0}function sm(){return!1}function ni(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Qo:sm,this.isPropagationStopped=sm,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),e}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pd=ni(pa),Oo=zt({},pa,{view:0,detail:0}),Sy=ni(Oo),yu,Mu,Aa,qc=zt({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ld,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Aa&&(Aa&&t.type==="mousemove"?(yu=t.screenX-Aa.screenX,Mu=t.screenY-Aa.screenY):Mu=yu=0,Aa=t),yu)},movementY:function(t){return"movementY"in t?t.movementY:Mu}}),am=ni(qc),wy=zt({},qc,{dataTransfer:0}),Ey=ni(wy),Ty=zt({},Oo,{relatedTarget:0}),Su=ni(Ty),Ay=zt({},pa,{animationName:0,elapsedTime:0,pseudoElement:0}),by=ni(Ay),Ry=zt({},pa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Cy=ni(Ry),Py=zt({},pa,{data:0}),om=ni(Py),Ly={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Dy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Iy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ny(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Iy[t])?!!e[t]:!1}function Ld(){return Ny}var Uy=zt({},Oo,{key:function(t){if(t.key){var e=Ly[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Dy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ld,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Fy=ni(Uy),Oy=zt({},qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=ni(Oy),zy=zt({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ld}),ky=ni(zy),By=zt({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hy=ni(By),Gy=zt({},qc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Vy=ni(Gy),Wy=[9,13,27,32],Dd=nr&&"CompositionEvent"in window,Qa=null;nr&&"documentMode"in document&&(Qa=document.documentMode);var Xy=nr&&"TextEvent"in window&&!Qa,hv=nr&&(!Dd||Qa&&8<Qa&&11>=Qa),cm=" ",um=!1;function dv(t,e){switch(t){case"keyup":return Wy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Os=!1;function qy(t,e){switch(t){case"compositionend":return pv(e);case"keypress":return e.which!==32?null:(um=!0,cm);case"textInput":return t=e.data,t===cm&&um?null:t;default:return null}}function Yy(t,e){if(Os)return t==="compositionend"||!Dd&&dv(t,e)?(t=fv(),ql=Cd=Sr=null,Os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return hv&&e.locale!=="ko"?null:e.data;default:return null}}var $y={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!$y[t.type]:e==="textarea"}function mv(t,e,n,i){qg(i),e=gc(e,"onChange"),0<e.length&&(n=new Pd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Ja=null,ho=null;function Ky(t){Av(t,0)}function Yc(t){var e=Bs(t);if(kg(e))return t}function Zy(t,e){if(t==="change")return e}var gv=!1;if(nr){var wu;if(nr){var Eu="oninput"in document;if(!Eu){var hm=document.createElement("div");hm.setAttribute("oninput","return;"),Eu=typeof hm.oninput=="function"}wu=Eu}else wu=!1;gv=wu&&(!document.documentMode||9<document.documentMode)}function dm(){Ja&&(Ja.detachEvent("onpropertychange",vv),ho=Ja=null)}function vv(t){if(t.propertyName==="value"&&Yc(ho)){var e=[];mv(e,ho,t,Ed(t)),Zg(Ky,e)}}function Qy(t,e,n){t==="focusin"?(dm(),Ja=e,ho=n,Ja.attachEvent("onpropertychange",vv)):t==="focusout"&&dm()}function Jy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Yc(ho)}function jy(t,e){if(t==="click")return Yc(e)}function eM(t,e){if(t==="input"||t==="change")return Yc(e)}function tM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var bi=typeof Object.is=="function"?Object.is:tM;function po(t,e){if(bi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Df.call(e,r)||!bi(t[r],e[r]))return!1}return!0}function pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mm(t,e){var n=pm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=pm(n)}}function _v(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?_v(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function xv(){for(var t=window,e=cc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=cc(t.document)}return e}function Id(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function nM(t){var e=xv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&_v(n.ownerDocument.documentElement,n)){if(i!==null&&Id(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=mm(n,s);var a=mm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var iM=nr&&"documentMode"in document&&11>=document.documentMode,zs=null,Qf=null,ja=null,Jf=!1;function gm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jf||zs==null||zs!==cc(i)||(i=zs,"selectionStart"in i&&Id(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ja&&po(ja,i)||(ja=i,i=gc(Qf,"onSelect"),0<i.length&&(e=new Pd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=zs)))}function Jo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ks={animationend:Jo("Animation","AnimationEnd"),animationiteration:Jo("Animation","AnimationIteration"),animationstart:Jo("Animation","AnimationStart"),transitionend:Jo("Transition","TransitionEnd")},Tu={},yv={};nr&&(yv=document.createElement("div").style,"AnimationEvent"in window||(delete ks.animationend.animation,delete ks.animationiteration.animation,delete ks.animationstart.animation),"TransitionEvent"in window||delete ks.transitionend.transition);function $c(t){if(Tu[t])return Tu[t];if(!ks[t])return t;var e=ks[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in yv)return Tu[t]=e[n];return t}var Mv=$c("animationend"),Sv=$c("animationiteration"),wv=$c("animationstart"),Ev=$c("transitionend"),Tv=new Map,vm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Or(t,e){Tv.set(t,e),fs(e,[t])}for(var Au=0;Au<vm.length;Au++){var bu=vm[Au],rM=bu.toLowerCase(),sM=bu[0].toUpperCase()+bu.slice(1);Or(rM,"on"+sM)}Or(Mv,"onAnimationEnd");Or(Sv,"onAnimationIteration");Or(wv,"onAnimationStart");Or("dblclick","onDoubleClick");Or("focusin","onFocus");Or("focusout","onBlur");Or(Ev,"onTransitionEnd");ta("onMouseEnter",["mouseout","mouseover"]);ta("onMouseLeave",["mouseout","mouseover"]);ta("onPointerEnter",["pointerout","pointerover"]);ta("onPointerLeave",["pointerout","pointerover"]);fs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fs("onBeforeInput",["compositionend","keypress","textInput","paste"]);fs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));fs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Wa));function _m(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,ry(i,e,void 0,t),t.currentTarget=null}function Av(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==s&&r.isPropagationStopped())break e;_m(r,o,l),s=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==s&&r.isPropagationStopped())break e;_m(r,o,l),s=c}}}if(fc)throw t=Yf,fc=!1,Yf=null,t}function Rt(t,e){var n=e[ih];n===void 0&&(n=e[ih]=new Set);var i=t+"__bubble";n.has(i)||(bv(e,t,2,!1),n.add(i))}function Ru(t,e,n){var i=0;e&&(i|=4),bv(n,t,i,e)}var jo="_reactListening"+Math.random().toString(36).slice(2);function mo(t){if(!t[jo]){t[jo]=!0,Ng.forEach(function(n){n!=="selectionchange"&&(aM.has(n)||Ru(n,!1,t),Ru(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[jo]||(e[jo]=!0,Ru("selectionchange",!1,e))}}function bv(t,e,n,i){switch(uv(e)){case 1:var r=yy;break;case 4:r=My;break;default:r=Rd}n=r.bind(null,e,n,t),r=void 0,!qf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Cu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Qr(o),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Zg(function(){var l=s,u=Ed(n),p=[];e:{var h=Tv.get(t);if(h!==void 0){var g=Pd,_=t;switch(t){case"keypress":if(Yl(n)===0)break e;case"keydown":case"keyup":g=Fy;break;case"focusin":_="focus",g=Su;break;case"focusout":_="blur",g=Su;break;case"beforeblur":case"afterblur":g=Su;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=ky;break;case Mv:case Sv:case wv:g=by;break;case Ev:g=Hy;break;case"scroll":g=Sy;break;case"wheel":g=Vy;break;case"copy":case"cut":case"paste":g=Cy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=lm}var x=(e&4)!==0,d=!x&&t==="scroll",f=x?h!==null?h+"Capture":null:h;x=[];for(var m=l,y;m!==null;){y=m;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,f!==null&&(S=lo(m,f),S!=null&&x.push(go(m,S,y)))),d)break;m=m.return}0<x.length&&(h=new g(h,_,null,n,u),p.push({event:h,listeners:x}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&n!==Wf&&(_=n.relatedTarget||n.fromElement)&&(Qr(_)||_[ir]))break e;if((g||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,g?(_=n.relatedTarget||n.toElement,g=l,_=_?Qr(_):null,_!==null&&(d=hs(_),_!==d||_.tag!==5&&_.tag!==6)&&(_=null)):(g=null,_=l),g!==_)){if(x=am,S="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=lm,S="onPointerLeave",f="onPointerEnter",m="pointer"),d=g==null?h:Bs(g),y=_==null?h:Bs(_),h=new x(S,m+"leave",g,n,u),h.target=d,h.relatedTarget=y,S=null,Qr(u)===l&&(x=new x(f,m+"enter",_,n,u),x.target=y,x.relatedTarget=d,S=x),d=S,g&&_)t:{for(x=g,f=_,m=0,y=x;y;y=vs(y))m++;for(y=0,S=f;S;S=vs(S))y++;for(;0<m-y;)x=vs(x),m--;for(;0<y-m;)f=vs(f),y--;for(;m--;){if(x===f||f!==null&&x===f.alternate)break t;x=vs(x),f=vs(f)}x=null}else x=null;g!==null&&xm(p,h,g,x,!1),_!==null&&d!==null&&xm(p,d,_,x,!0)}}e:{if(h=l?Bs(l):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var b=Zy;else if(fm(h))if(gv)b=eM;else{b=Jy;var A=Qy}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(b=jy);if(b&&(b=b(t,l))){mv(p,b,n,u);break e}A&&A(t,h,l),t==="focusout"&&(A=h._wrapperState)&&A.controlled&&h.type==="number"&&kf(h,"number",h.value)}switch(A=l?Bs(l):window,t){case"focusin":(fm(A)||A.contentEditable==="true")&&(zs=A,Qf=l,ja=null);break;case"focusout":ja=Qf=zs=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,gm(p,n,u);break;case"selectionchange":if(iM)break;case"keydown":case"keyup":gm(p,n,u)}var v;if(Dd)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Os?dv(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(hv&&n.locale!=="ko"&&(Os||w!=="onCompositionStart"?w==="onCompositionEnd"&&Os&&(v=fv()):(Sr=u,Cd="value"in Sr?Sr.value:Sr.textContent,Os=!0)),A=gc(l,w),0<A.length&&(w=new om(w,t,null,n,u),p.push({event:w,listeners:A}),v?w.data=v:(v=pv(n),v!==null&&(w.data=v)))),(v=Xy?qy(t,n):Yy(t,n))&&(l=gc(l,"onBeforeInput"),0<l.length&&(u=new om("onBeforeInput","beforeinput",null,n,u),p.push({event:u,listeners:l}),u.data=v))}Av(p,e)})}function go(t,e,n){return{instance:t,listener:e,currentTarget:n}}function gc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=lo(t,n),s!=null&&i.unshift(go(t,s,r)),s=lo(t,e),s!=null&&i.push(go(t,s,r))),t=t.return}return i}function vs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function xm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,r?(c=lo(n,s),c!=null&&a.unshift(go(n,c,o))):r||(c=lo(n,s),c!=null&&a.push(go(n,c,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var oM=/\r\n?/g,lM=/\u0000|\uFFFD/g;function ym(t){return(typeof t=="string"?t:""+t).replace(oM,`
`).replace(lM,"")}function el(t,e,n){if(e=ym(e),ym(t)!==e&&n)throw Error(Te(425))}function vc(){}var jf=null,eh=null;function th(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var nh=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,Mm=typeof Promise=="function"?Promise:void 0,uM=typeof queueMicrotask=="function"?queueMicrotask:typeof Mm<"u"?function(t){return Mm.resolve(null).then(t).catch(fM)}:nh;function fM(t){setTimeout(function(){throw t})}function Pu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),fo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);fo(e)}function Cr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Sm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ma=Math.random().toString(36).slice(2),Ii="__reactFiber$"+ma,vo="__reactProps$"+ma,ir="__reactContainer$"+ma,ih="__reactEvents$"+ma,hM="__reactListeners$"+ma,dM="__reactHandles$"+ma;function Qr(t){var e=t[Ii];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ir]||n[Ii]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Sm(t);t!==null;){if(n=t[Ii])return n;t=Sm(t)}return e}t=n,n=t.parentNode}return null}function zo(t){return t=t[Ii]||t[ir],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Te(33))}function Kc(t){return t[vo]||null}var rh=[],Hs=-1;function zr(t){return{current:t}}function Ct(t){0>Hs||(t.current=rh[Hs],rh[Hs]=null,Hs--)}function Tt(t,e){Hs++,rh[Hs]=t.current,t.current=e}var Ur={},wn=zr(Ur),Hn=zr(!1),rs=Ur;function na(t,e){var n=t.type.contextTypes;if(!n)return Ur;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(t){return t=t.childContextTypes,t!=null}function _c(){Ct(Hn),Ct(wn)}function wm(t,e,n){if(wn.current!==Ur)throw Error(Te(168));Tt(wn,e),Tt(Hn,n)}function Rv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,Qx(t)||"Unknown",r));return zt({},n,i)}function xc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ur,rs=wn.current,Tt(wn,t),Tt(Hn,Hn.current),!0}function Em(t,e,n){var i=t.stateNode;if(!i)throw Error(Te(169));n?(t=Rv(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,Ct(Hn),Ct(wn),Tt(wn,t)):Ct(Hn),Tt(Hn,n)}var Ki=null,Zc=!1,Lu=!1;function Cv(t){Ki===null?Ki=[t]:Ki.push(t)}function pM(t){Zc=!0,Cv(t)}function kr(){if(!Lu&&Ki!==null){Lu=!0;var t=0,e=Et;try{var n=Ki;for(Et=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ki=null,Zc=!1}catch(r){throw Ki!==null&&(Ki=Ki.slice(t+1)),ev(Td,kr),r}finally{Et=e,Lu=!1}}return null}var Gs=[],Vs=0,yc=null,Mc=0,ri=[],si=0,ss=null,Zi=1,Qi="";function Kr(t,e){Gs[Vs++]=Mc,Gs[Vs++]=yc,yc=t,Mc=e}function Pv(t,e,n){ri[si++]=Zi,ri[si++]=Qi,ri[si++]=ss,ss=t;var i=Zi;t=Qi;var r=32-Ti(i)-1;i&=~(1<<r),n+=1;var s=32-Ti(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Zi=1<<32-Ti(e)+r|n<<r|i,Qi=s+t}else Zi=1<<s|n<<r|i,Qi=t}function Nd(t){t.return!==null&&(Kr(t,1),Pv(t,1,0))}function Ud(t){for(;t===yc;)yc=Gs[--Vs],Gs[Vs]=null,Mc=Gs[--Vs],Gs[Vs]=null;for(;t===ss;)ss=ri[--si],ri[si]=null,Qi=ri[--si],ri[si]=null,Zi=ri[--si],ri[si]=null}var jn=null,Jn=null,Dt=!1,Mi=null;function Lv(t,e){var n=oi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Tm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,jn=t,Jn=Cr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,jn=t,Jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:Zi,overflow:Qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=oi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,jn=t,Jn=null,!0):!1;default:return!1}}function sh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ah(t){if(Dt){var e=Jn;if(e){var n=e;if(!Tm(t,e)){if(sh(t))throw Error(Te(418));e=Cr(n.nextSibling);var i=jn;e&&Tm(t,e)?Lv(i,n):(t.flags=t.flags&-4097|2,Dt=!1,jn=t)}}else{if(sh(t))throw Error(Te(418));t.flags=t.flags&-4097|2,Dt=!1,jn=t}}}function Am(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function tl(t){if(t!==jn)return!1;if(!Dt)return Am(t),Dt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!th(t.type,t.memoizedProps)),e&&(e=Jn)){if(sh(t))throw Dv(),Error(Te(418));for(;e;)Lv(t,e),e=Cr(e.nextSibling)}if(Am(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Jn=Cr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Jn=null}}else Jn=jn?Cr(t.stateNode.nextSibling):null;return!0}function Dv(){for(var t=Jn;t;)t=Cr(t.nextSibling)}function ia(){Jn=jn=null,Dt=!1}function Fd(t){Mi===null?Mi=[t]:Mi.push(t)}var mM=ar.ReactCurrentBatchConfig;function ba(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Te(309));var i=n.stateNode}if(!i)throw Error(Te(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Te(284));if(!n._owner)throw Error(Te(290,t))}return t}function nl(t,e){throw t=Object.prototype.toString.call(e),Error(Te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function bm(t){var e=t._init;return e(t._payload)}function Iv(t){function e(f,m){if(t){var y=f.deletions;y===null?(f.deletions=[m],f.flags|=16):y.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Ir(f,m),f.index=0,f.sibling=null,f}function s(f,m,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<m?(f.flags|=2,m):y):(f.flags|=2,m)):(f.flags|=1048576,m)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,m,y,S){return m===null||m.tag!==6?(m=zu(y,f.mode,S),m.return=f,m):(m=r(m,y),m.return=f,m)}function c(f,m,y,S){var b=y.type;return b===Fs?u(f,m,y.props.children,S,y.key):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===gr&&bm(b)===m.type)?(S=r(m,y.props),S.ref=ba(f,m,y),S.return=f,S):(S=ec(y.type,y.key,y.props,null,f.mode,S),S.ref=ba(f,m,y),S.return=f,S)}function l(f,m,y,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=ku(y,f.mode,S),m.return=f,m):(m=r(m,y.children||[]),m.return=f,m)}function u(f,m,y,S,b){return m===null||m.tag!==7?(m=ts(y,f.mode,S,b),m.return=f,m):(m=r(m,y),m.return=f,m)}function p(f,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=zu(""+m,f.mode,y),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Xo:return y=ec(m.type,m.key,m.props,null,f.mode,y),y.ref=ba(f,null,m),y.return=f,y;case Us:return m=ku(m,f.mode,y),m.return=f,m;case gr:var S=m._init;return p(f,S(m._payload),y)}if(Ga(m)||Sa(m))return m=ts(m,f.mode,y,null),m.return=f,m;nl(f,m)}return null}function h(f,m,y,S){var b=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return b!==null?null:o(f,m,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Xo:return y.key===b?c(f,m,y,S):null;case Us:return y.key===b?l(f,m,y,S):null;case gr:return b=y._init,h(f,m,b(y._payload),S)}if(Ga(y)||Sa(y))return b!==null?null:u(f,m,y,S,null);nl(f,y)}return null}function g(f,m,y,S,b){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(y)||null,o(m,f,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Xo:return f=f.get(S.key===null?y:S.key)||null,c(m,f,S,b);case Us:return f=f.get(S.key===null?y:S.key)||null,l(m,f,S,b);case gr:var A=S._init;return g(f,m,y,A(S._payload),b)}if(Ga(S)||Sa(S))return f=f.get(y)||null,u(m,f,S,b,null);nl(m,S)}return null}function _(f,m,y,S){for(var b=null,A=null,v=m,w=m=0,P=null;v!==null&&w<y.length;w++){v.index>w?(P=v,v=null):P=v.sibling;var R=h(f,v,y[w],S);if(R===null){v===null&&(v=P);break}t&&v&&R.alternate===null&&e(f,v),m=s(R,m,w),A===null?b=R:A.sibling=R,A=R,v=P}if(w===y.length)return n(f,v),Dt&&Kr(f,w),b;if(v===null){for(;w<y.length;w++)v=p(f,y[w],S),v!==null&&(m=s(v,m,w),A===null?b=v:A.sibling=v,A=v);return Dt&&Kr(f,w),b}for(v=i(f,v);w<y.length;w++)P=g(v,f,w,y[w],S),P!==null&&(t&&P.alternate!==null&&v.delete(P.key===null?w:P.key),m=s(P,m,w),A===null?b=P:A.sibling=P,A=P);return t&&v.forEach(function(C){return e(f,C)}),Dt&&Kr(f,w),b}function x(f,m,y,S){var b=Sa(y);if(typeof b!="function")throw Error(Te(150));if(y=b.call(y),y==null)throw Error(Te(151));for(var A=b=null,v=m,w=m=0,P=null,R=y.next();v!==null&&!R.done;w++,R=y.next()){v.index>w?(P=v,v=null):P=v.sibling;var C=h(f,v,R.value,S);if(C===null){v===null&&(v=P);break}t&&v&&C.alternate===null&&e(f,v),m=s(C,m,w),A===null?b=C:A.sibling=C,A=C,v=P}if(R.done)return n(f,v),Dt&&Kr(f,w),b;if(v===null){for(;!R.done;w++,R=y.next())R=p(f,R.value,S),R!==null&&(m=s(R,m,w),A===null?b=R:A.sibling=R,A=R);return Dt&&Kr(f,w),b}for(v=i(f,v);!R.done;w++,R=y.next())R=g(v,f,w,R.value,S),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?w:R.key),m=s(R,m,w),A===null?b=R:A.sibling=R,A=R);return t&&v.forEach(function(N){return e(f,N)}),Dt&&Kr(f,w),b}function d(f,m,y,S){if(typeof y=="object"&&y!==null&&y.type===Fs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Xo:e:{for(var b=y.key,A=m;A!==null;){if(A.key===b){if(b=y.type,b===Fs){if(A.tag===7){n(f,A.sibling),m=r(A,y.props.children),m.return=f,f=m;break e}}else if(A.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===gr&&bm(b)===A.type){n(f,A.sibling),m=r(A,y.props),m.ref=ba(f,A,y),m.return=f,f=m;break e}n(f,A);break}else e(f,A);A=A.sibling}y.type===Fs?(m=ts(y.props.children,f.mode,S,y.key),m.return=f,f=m):(S=ec(y.type,y.key,y.props,null,f.mode,S),S.ref=ba(f,m,y),S.return=f,f=S)}return a(f);case Us:e:{for(A=y.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(f,m.sibling),m=r(m,y.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=ku(y,f.mode,S),m.return=f,f=m}return a(f);case gr:return A=y._init,d(f,m,A(y._payload),S)}if(Ga(y))return _(f,m,y,S);if(Sa(y))return x(f,m,y,S);nl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,y),m.return=f,f=m):(n(f,m),m=zu(y,f.mode,S),m.return=f,f=m),a(f)):n(f,m)}return d}var ra=Iv(!0),Nv=Iv(!1),Sc=zr(null),wc=null,Ws=null,Od=null;function zd(){Od=Ws=wc=null}function kd(t){var e=Sc.current;Ct(Sc),t._currentValue=e}function oh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Js(t,e){wc=t,Od=Ws=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(kn=!0),t.firstContext=null)}function ci(t){var e=t._currentValue;if(Od!==t)if(t={context:t,memoizedValue:e,next:null},Ws===null){if(wc===null)throw Error(Te(308));Ws=t,wc.dependencies={lanes:0,firstContext:t}}else Ws=Ws.next=t;return e}var Jr=null;function Bd(t){Jr===null?Jr=[t]:Jr.push(t)}function Uv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Bd(e)):(n.next=r.next,r.next=n),e.interleaved=n,rr(t,i)}function rr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var vr=!1;function Hd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ji(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,rr(t,n)}return r=i.interleaved,r===null?(e.next=e,Bd(i)):(e.next=r.next,r.next=e),i.interleaved=e,rr(t,n)}function $l(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}function Rm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ec(t,e,n,i){var r=t.updateQueue;vr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?s=l:a.next=l,a=c;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=l:o.next=l,u.lastBaseUpdate=c))}if(s!==null){var p=r.baseState;a=0,u=l=c=null,o=s;do{var h=o.lane,g=o.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,x=o;switch(h=e,g=n,x.tag){case 1:if(_=x.payload,typeof _=="function"){p=_.call(g,p,h);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,h=typeof _=="function"?_.call(g,p,h):_,h==null)break e;p=zt({},p,h);break e;case 2:vr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else g={eventTime:g,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(l=u=g,c=p):u=u.next=g,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(c=p),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);os|=a,t.lanes=a,t.memoizedState=p}}function Cm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var ko={},Fi=zr(ko),_o=zr(ko),xo=zr(ko);function jr(t){if(t===ko)throw Error(Te(174));return t}function Gd(t,e){switch(Tt(xo,e),Tt(_o,t),Tt(Fi,ko),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Hf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Hf(e,t)}Ct(Fi),Tt(Fi,e)}function sa(){Ct(Fi),Ct(_o),Ct(xo)}function Ov(t){jr(xo.current);var e=jr(Fi.current),n=Hf(e,t.type);e!==n&&(Tt(_o,t),Tt(Fi,n))}function Vd(t){_o.current===t&&(Ct(Fi),Ct(_o))}var Ut=zr(0);function Tc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Du=[];function Wd(){for(var t=0;t<Du.length;t++)Du[t]._workInProgressVersionPrimary=null;Du.length=0}var Kl=ar.ReactCurrentDispatcher,Iu=ar.ReactCurrentBatchConfig,as=0,Ot=null,Kt=null,nn=null,Ac=!1,eo=!1,yo=0,gM=0;function gn(){throw Error(Te(321))}function Xd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!bi(t[n],e[n]))return!1;return!0}function qd(t,e,n,i,r,s){if(as=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Kl.current=t===null||t.memoizedState===null?yM:MM,t=n(i,r),eo){s=0;do{if(eo=!1,yo=0,25<=s)throw Error(Te(301));s+=1,nn=Kt=null,e.updateQueue=null,Kl.current=SM,t=n(i,r)}while(eo)}if(Kl.current=bc,e=Kt!==null&&Kt.next!==null,as=0,nn=Kt=Ot=null,Ac=!1,e)throw Error(Te(300));return t}function Yd(){var t=yo!==0;return yo=0,t}function Li(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ot.memoizedState=nn=t:nn=nn.next=t,nn}function ui(){if(Kt===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=nn===null?Ot.memoizedState:nn.next;if(e!==null)nn=e,Kt=t;else{if(t===null)throw Error(Te(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},nn===null?Ot.memoizedState=nn=t:nn=nn.next=t}return nn}function Mo(t,e){return typeof e=="function"?e(t):e}function Nu(t){var e=ui(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,c=null,l=s;do{var u=l.lane;if((as&u)===u)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:t(i,l.action);else{var p={lane:u,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=p,a=i):c=c.next=p,Ot.lanes|=u,os|=u}l=l.next}while(l!==null&&l!==s);c===null?a=i:c.next=o,bi(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,os|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Uu(t){var e=ui(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);bi(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function zv(){}function kv(t,e){var n=Ot,i=ui(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,$d(Gv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,So(9,Hv.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(Te(349));as&30||Bv(n,e,r)}return r}function Bv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Hv(t,e,n,i){e.value=n,e.getSnapshot=i,Vv(e)&&Wv(t)}function Gv(t,e,n){return n(function(){Vv(e)&&Wv(t)})}function Vv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!bi(t,n)}catch{return!0}}function Wv(t){var e=rr(t,1);e!==null&&Ai(e,t,1,-1)}function Pm(t){var e=Li();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:t},e.queue=t,t=t.dispatch=xM.bind(null,Ot,t),[e.memoizedState,t]}function So(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Xv(){return ui().memoizedState}function Zl(t,e,n,i){var r=Li();Ot.flags|=t,r.memoizedState=So(1|e,n,void 0,i===void 0?null:i)}function Qc(t,e,n,i){var r=ui();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var a=Kt.memoizedState;if(s=a.destroy,i!==null&&Xd(i,a.deps)){r.memoizedState=So(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=So(1|e,n,s,i)}function Lm(t,e){return Zl(8390656,8,t,e)}function $d(t,e){return Qc(2048,8,t,e)}function qv(t,e){return Qc(4,2,t,e)}function Yv(t,e){return Qc(4,4,t,e)}function $v(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Kv(t,e,n){return n=n!=null?n.concat([t]):null,Qc(4,4,$v.bind(null,e,t),n)}function Kd(){}function Zv(t,e){var n=ui();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Qv(t,e){var n=ui();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Jv(t,e,n){return as&21?(bi(n,e)||(n=iv(),Ot.lanes|=n,os|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,kn=!0),t.memoizedState=n)}function vM(t,e){var n=Et;Et=n!==0&&4>n?n:4,t(!0);var i=Iu.transition;Iu.transition={};try{t(!1),e()}finally{Et=n,Iu.transition=i}}function jv(){return ui().memoizedState}function _M(t,e,n){var i=Dr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},e_(t))t_(e,n);else if(n=Uv(t,e,n,i),n!==null){var r=Cn();Ai(n,t,i,r),n_(n,e,i)}}function xM(t,e,n){var i=Dr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(e_(t))t_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,bi(o,a)){var c=e.interleaved;c===null?(r.next=r,Bd(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Uv(t,e,r,i),n!==null&&(r=Cn(),Ai(n,t,i,r),n_(n,e,i))}}function e_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function t_(t,e){eo=Ac=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function n_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}var bc={readContext:ci,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},yM={readContext:ci,useCallback:function(t,e){return Li().memoizedState=[t,e===void 0?null:e],t},useContext:ci,useEffect:Lm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Zl(4194308,4,$v.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Zl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Zl(4,2,t,e)},useMemo:function(t,e){var n=Li();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Li();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=_M.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=Li();return t={current:t},e.memoizedState=t},useState:Pm,useDebugValue:Kd,useDeferredValue:function(t){return Li().memoizedState=t},useTransition:function(){var t=Pm(!1),e=t[0];return t=vM.bind(null,t[1]),Li().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=Li();if(Dt){if(n===void 0)throw Error(Te(407));n=n()}else{if(n=e(),sn===null)throw Error(Te(349));as&30||Bv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Lm(Gv.bind(null,i,s,t),[t]),i.flags|=2048,So(9,Hv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Li(),e=sn.identifierPrefix;if(Dt){var n=Qi,i=Zi;n=(i&~(1<<32-Ti(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=yo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=gM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},MM={readContext:ci,useCallback:Zv,useContext:ci,useEffect:$d,useImperativeHandle:Kv,useInsertionEffect:qv,useLayoutEffect:Yv,useMemo:Qv,useReducer:Nu,useRef:Xv,useState:function(){return Nu(Mo)},useDebugValue:Kd,useDeferredValue:function(t){var e=ui();return Jv(e,Kt.memoizedState,t)},useTransition:function(){var t=Nu(Mo)[0],e=ui().memoizedState;return[t,e]},useMutableSource:zv,useSyncExternalStore:kv,useId:jv,unstable_isNewReconciler:!1},SM={readContext:ci,useCallback:Zv,useContext:ci,useEffect:$d,useImperativeHandle:Kv,useInsertionEffect:qv,useLayoutEffect:Yv,useMemo:Qv,useReducer:Uu,useRef:Xv,useState:function(){return Uu(Mo)},useDebugValue:Kd,useDeferredValue:function(t){var e=ui();return Kt===null?e.memoizedState=t:Jv(e,Kt.memoizedState,t)},useTransition:function(){var t=Uu(Mo)[0],e=ui().memoizedState;return[t,e]},useMutableSource:zv,useSyncExternalStore:kv,useId:jv,unstable_isNewReconciler:!1};function xi(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function lh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Jc={isMounted:function(t){return(t=t._reactInternals)?hs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Dr(t),s=ji(i,r);s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(Ai(e,t,r,i),$l(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Dr(t),s=ji(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(Ai(e,t,r,i),$l(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Dr(t),r=ji(n,i);r.tag=2,e!=null&&(r.callback=e),e=Pr(t,r,i),e!==null&&(Ai(e,t,i,n),$l(e,t,i))}};function Dm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!po(n,i)||!po(r,s):!0}function i_(t,e,n){var i=!1,r=Ur,s=e.contextType;return typeof s=="object"&&s!==null?s=ci(s):(r=Gn(e)?rs:wn.current,i=e.contextTypes,s=(i=i!=null)?na(t,r):Ur),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Jc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Im(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Jc.enqueueReplaceState(e,e.state,null)}function ch(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Hd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ci(s):(s=Gn(e)?rs:wn.current,r.context=na(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(lh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Jc.enqueueReplaceState(r,r.state,null),Ec(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function aa(t,e){try{var n="",i=e;do n+=Zx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Fu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function uh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var wM=typeof WeakMap=="function"?WeakMap:Map;function r_(t,e,n){n=ji(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Cc||(Cc=!0,yh=i),uh(t,e)},n}function s_(t,e,n){n=ji(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){uh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){uh(t,e),typeof i!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Nm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new wM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=OM.bind(null,t,e,n),e.then(t,t))}function Um(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Fm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ji(-1,1),e.tag=2,Pr(n,e,1))),n.lanes|=1),t)}var EM=ar.ReactCurrentOwner,kn=!1;function Rn(t,e,n,i){e.child=t===null?Nv(e,null,n,i):ra(e,t.child,n,i)}function Om(t,e,n,i,r){n=n.render;var s=e.ref;return Js(e,r),i=qd(t,e,n,i,s,r),n=Yd(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,sr(t,e,r)):(Dt&&n&&Nd(e),e.flags|=1,Rn(t,e,i,r),e.child)}function zm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,a_(t,e,s,i,r)):(t=ec(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:po,n(a,i)&&t.ref===e.ref)return sr(t,e,r)}return e.flags|=1,t=Ir(s,i),t.ref=e.ref,t.return=e,e.child=t}function a_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(po(s,i)&&t.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(kn=!0);else return e.lanes=t.lanes,sr(t,e,r)}return fh(t,e,n,i,r)}function o_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(qs,$n),$n|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Tt(qs,$n),$n|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Tt(qs,$n),$n|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Tt(qs,$n),$n|=i;return Rn(t,e,r,n),e.child}function l_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function fh(t,e,n,i,r){var s=Gn(n)?rs:wn.current;return s=na(e,s),Js(e,r),n=qd(t,e,n,i,s,r),i=Yd(),t!==null&&!kn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,sr(t,e,r)):(Dt&&i&&Nd(e),e.flags|=1,Rn(t,e,n,r),e.child)}function km(t,e,n,i,r){if(Gn(n)){var s=!0;xc(e)}else s=!1;if(Js(e,r),e.stateNode===null)Ql(t,e),i_(e,n,i),ch(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=ci(l):(l=Gn(n)?rs:wn.current,l=na(e,l));var u=n.getDerivedStateFromProps,p=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&Im(e,a,i,l),vr=!1;var h=e.memoizedState;a.state=h,Ec(e,i,a,r),c=e.memoizedState,o!==i||h!==c||Hn.current||vr?(typeof u=="function"&&(lh(e,n,u,i),c=e.memoizedState),(o=vr||Dm(e,n,o,i,h,c,l))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Fv(t,e),o=e.memoizedProps,l=e.type===e.elementType?o:xi(e.type,o),a.props=l,p=e.pendingProps,h=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=ci(c):(c=Gn(n)?rs:wn.current,c=na(e,c));var g=n.getDerivedStateFromProps;(u=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||h!==c)&&Im(e,a,i,c),vr=!1,h=e.memoizedState,a.state=h,Ec(e,i,a,r);var _=e.memoizedState;o!==p||h!==_||Hn.current||vr?(typeof g=="function"&&(lh(e,n,g,i),_=e.memoizedState),(l=vr||Dm(e,n,l,i,h,_,c)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return hh(t,e,n,i,s,r)}function hh(t,e,n,i,r,s){l_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Em(e,n,!1),sr(t,e,s);i=e.stateNode,EM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ra(e,t.child,null,s),e.child=ra(e,null,o,s)):Rn(t,e,o,s),e.memoizedState=i.state,r&&Em(e,n,!0),e.child}function c_(t){var e=t.stateNode;e.pendingContext?wm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&wm(t,e.context,!1),Gd(t,e.containerInfo)}function Bm(t,e,n,i,r){return ia(),Fd(r),e.flags|=256,Rn(t,e,n,i),e.child}var dh={dehydrated:null,treeContext:null,retryLane:0};function ph(t){return{baseLanes:t,cachePool:null,transitions:null}}function u_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Tt(Ut,r&1),t===null)return ah(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=tu(a,i,0,null),t=ts(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=ph(n),e.memoizedState=dh,t):Zd(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return TM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Ir(r,c),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Ir(o,s):(s=ts(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?ph(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=dh,i}return s=t.child,t=s.sibling,i=Ir(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Zd(t,e){return e=tu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function il(t,e,n,i){return i!==null&&Fd(i),ra(e,t.child,null,n),t=Zd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function TM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Fu(Error(Te(422))),il(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=tu({mode:"visible",children:i.children},r,0,null),s=ts(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ra(e,t.child,null,a),e.child.memoizedState=ph(a),e.memoizedState=dh,s);if(!(e.mode&1))return il(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Te(419)),i=Fu(s,i,void 0),il(t,e,a,i)}if(o=(a&t.childLanes)!==0,kn||o){if(i=sn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,rr(t,r),Ai(i,t,r,-1))}return np(),i=Fu(Error(Te(421))),il(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=zM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Jn=Cr(r.nextSibling),jn=e,Dt=!0,Mi=null,t!==null&&(ri[si++]=Zi,ri[si++]=Qi,ri[si++]=ss,Zi=t.id,Qi=t.overflow,ss=e),e=Zd(e,i.children),e.flags|=4096,e)}function Hm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),oh(t.return,e,n)}function Ou(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function f_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hm(t,n,e);else if(t.tag===19)Hm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Tt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Tc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ou(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Tc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ou(e,!0,n,null,s);break;case"together":Ou(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ql(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function sr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),os|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Te(153));if(e.child!==null){for(t=e.child,n=Ir(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ir(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function AM(t,e,n){switch(e.tag){case 3:c_(e),ia();break;case 5:Ov(e);break;case 1:Gn(e.type)&&xc(e);break;case 4:Gd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Sc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?u_(t,e,n):(Tt(Ut,Ut.current&1),t=sr(t,e,n),t!==null?t.sibling:null);Tt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return f_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,o_(t,e,n)}return sr(t,e,n)}var h_,mh,d_,p_;h_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};mh=function(){};d_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,jr(Fi.current);var s=null;switch(n){case"input":r=Of(t,r),i=Of(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Bf(t,r),i=Bf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=vc)}Gf(n,i);var a;n=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var o=r[l];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(ao.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(o=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(ao.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Rt("scroll",t),s||o===c||(s=[])):(s=s||[]).push(l,c))}n&&(s=s||[]).push("style",n);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};p_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ra(t,e){if(!Dt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function vn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function bM(t,e,n){var i=e.pendingProps;switch(Ud(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return vn(e),null;case 1:return Gn(e.type)&&_c(),vn(e),null;case 3:return i=e.stateNode,sa(),Ct(Hn),Ct(wn),Wd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(tl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Mi!==null&&(wh(Mi),Mi=null))),mh(t,e),vn(e),null;case 5:Vd(e);var r=jr(xo.current);if(n=e.type,t!==null&&e.stateNode!=null)d_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return vn(e),null}if(t=jr(Fi.current),tl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ii]=e,i[vo]=s,t=(e.mode&1)!==0,n){case"dialog":Rt("cancel",i),Rt("close",i);break;case"iframe":case"object":case"embed":Rt("load",i);break;case"video":case"audio":for(r=0;r<Wa.length;r++)Rt(Wa[r],i);break;case"source":Rt("error",i);break;case"img":case"image":case"link":Rt("error",i),Rt("load",i);break;case"details":Rt("toggle",i);break;case"input":Zp(i,s),Rt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Rt("invalid",i);break;case"textarea":Jp(i,s),Rt("invalid",i)}Gf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&el(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&el(i.textContent,o,t),r=["children",""+o]):ao.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Rt("scroll",i)}switch(n){case"input":qo(i),Qp(i,s,!0);break;case"textarea":qo(i),jp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=vc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Gg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ii]=e,t[vo]=i,h_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Vf(n,i),n){case"dialog":Rt("cancel",t),Rt("close",t),r=i;break;case"iframe":case"object":case"embed":Rt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Wa.length;r++)Rt(Wa[r],t);r=i;break;case"source":Rt("error",t),r=i;break;case"img":case"image":case"link":Rt("error",t),Rt("load",t),r=i;break;case"details":Rt("toggle",t),r=i;break;case"input":Zp(t,i),r=Of(t,i),Rt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Rt("invalid",t);break;case"textarea":Jp(t,i),r=Bf(t,i),Rt("invalid",t);break;default:r=i}Gf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="style"?Xg(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Vg(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&oo(t,c):typeof c=="number"&&oo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ao.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Rt("scroll",t):c!=null&&yd(t,s,c,a))}switch(n){case"input":qo(t),Qp(t,i,!1);break;case"textarea":qo(t),jp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Nr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?$s(t,!!i.multiple,s,!1):i.defaultValue!=null&&$s(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=vc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return vn(e),null;case 6:if(t&&e.stateNode!=null)p_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(n=jr(xo.current),jr(Fi.current),tl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ii]=e,(s=i.nodeValue!==n)&&(t=jn,t!==null))switch(t.tag){case 3:el(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&el(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ii]=e,e.stateNode=i}return vn(e),null;case 13:if(Ct(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Dt&&Jn!==null&&e.mode&1&&!(e.flags&128))Dv(),ia(),e.flags|=98560,s=!1;else if(s=tl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[Ii]=e}else ia(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;vn(e),s=!1}else Mi!==null&&(wh(Mi),Mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Zt===0&&(Zt=3):np())),e.updateQueue!==null&&(e.flags|=4),vn(e),null);case 4:return sa(),mh(t,e),t===null&&mo(e.stateNode.containerInfo),vn(e),null;case 10:return kd(e.type._context),vn(e),null;case 17:return Gn(e.type)&&_c(),vn(e),null;case 19:if(Ct(Ut),s=e.memoizedState,s===null)return vn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ra(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Tc(t),a!==null){for(e.flags|=128,Ra(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Tt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Vt()>oa&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304)}else{if(!i)if(t=Tc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ra(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Dt)return vn(e),null}else 2*Vt()-s.renderingStartTime>oa&&n!==1073741824&&(e.flags|=128,i=!0,Ra(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,n=Ut.current,Tt(Ut,i?n&1|2:n&1),e):(vn(e),null);case 22:case 23:return tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?$n&1073741824&&(vn(e),e.subtreeFlags&6&&(e.flags|=8192)):vn(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function RM(t,e){switch(Ud(e),e.tag){case 1:return Gn(e.type)&&_c(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return sa(),Ct(Hn),Ct(wn),Wd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vd(e),null;case 13:if(Ct(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));ia()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ct(Ut),null;case 4:return sa(),null;case 10:return kd(e.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var rl=!1,yn=!1,CM=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Xs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){kt(t,e,i)}else n.current=null}function gh(t,e,n){try{n()}catch(i){kt(t,e,i)}}var Gm=!1;function PM(t,e){if(jf=pc,t=xv(),Id(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,l=0,u=0,p=t,h=null;t:for(;;){for(var g;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(c=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(g=p.firstChild)!==null;)h=p,p=g;for(;;){if(p===t)break t;if(h===n&&++l===r&&(o=a),h===s&&++u===i&&(c=a),(g=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=g}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(eh={focusedElem:t,selectionRange:n},pc=!1,ke=e;ke!==null;)if(e=ke,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ke=t;else for(;ke!==null;){e=ke;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var x=_.memoizedProps,d=_.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?x:xi(e.type,x),d);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(S){kt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ke=t;break}ke=e.return}return _=Gm,Gm=!1,_}function to(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&gh(e,n,s)}r=r.next}while(r!==i)}}function jc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function vh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function m_(t){var e=t.alternate;e!==null&&(t.alternate=null,m_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ii],delete e[vo],delete e[ih],delete e[hM],delete e[dM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function g_(t){return t.tag===5||t.tag===3||t.tag===4}function Vm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||g_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _h(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=vc));else if(i!==4&&(t=t.child,t!==null))for(_h(t,e,n),t=t.sibling;t!==null;)_h(t,e,n),t=t.sibling}function xh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(xh(t,e,n),t=t.sibling;t!==null;)xh(t,e,n),t=t.sibling}var ln=null,yi=!1;function cr(t,e,n){for(n=n.child;n!==null;)v_(t,e,n),n=n.sibling}function v_(t,e,n){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(Xc,n)}catch{}switch(n.tag){case 5:yn||Xs(n,e);case 6:var i=ln,r=yi;ln=null,cr(t,e,n),ln=i,yi=r,ln!==null&&(yi?(t=ln,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ln.removeChild(n.stateNode));break;case 18:ln!==null&&(yi?(t=ln,n=n.stateNode,t.nodeType===8?Pu(t.parentNode,n):t.nodeType===1&&Pu(t,n),fo(t)):Pu(ln,n.stateNode));break;case 4:i=ln,r=yi,ln=n.stateNode.containerInfo,yi=!0,cr(t,e,n),ln=i,yi=r;break;case 0:case 11:case 14:case 15:if(!yn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&gh(n,e,a),r=r.next}while(r!==i)}cr(t,e,n);break;case 1:if(!yn&&(Xs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){kt(n,e,o)}cr(t,e,n);break;case 21:cr(t,e,n);break;case 22:n.mode&1?(yn=(i=yn)||n.memoizedState!==null,cr(t,e,n),yn=i):cr(t,e,n);break;default:cr(t,e,n)}}function Wm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new CM),e.forEach(function(i){var r=kM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function di(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:ln=o.stateNode,yi=!1;break e;case 3:ln=o.stateNode.containerInfo,yi=!0;break e;case 4:ln=o.stateNode.containerInfo,yi=!0;break e}o=o.return}if(ln===null)throw Error(Te(160));v_(s,a,r),ln=null,yi=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){kt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)__(e,t),e=e.sibling}function __(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(di(e,t),Ri(t),i&4){try{to(3,t,t.return),jc(3,t)}catch(x){kt(t,t.return,x)}try{to(5,t,t.return)}catch(x){kt(t,t.return,x)}}break;case 1:di(e,t),Ri(t),i&512&&n!==null&&Xs(n,n.return);break;case 5:if(di(e,t),Ri(t),i&512&&n!==null&&Xs(n,n.return),t.flags&32){var r=t.stateNode;try{oo(r,"")}catch(x){kt(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Bg(r,s),Vf(o,a);var l=Vf(o,s);for(a=0;a<c.length;a+=2){var u=c[a],p=c[a+1];u==="style"?Xg(r,p):u==="dangerouslySetInnerHTML"?Vg(r,p):u==="children"?oo(r,p):yd(r,u,p,l)}switch(o){case"input":zf(r,s);break;case"textarea":Hg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?$s(r,!!s.multiple,g,!1):h!==!!s.multiple&&(s.defaultValue!=null?$s(r,!!s.multiple,s.defaultValue,!0):$s(r,!!s.multiple,s.multiple?[]:"",!1))}r[vo]=s}catch(x){kt(t,t.return,x)}}break;case 6:if(di(e,t),Ri(t),i&4){if(t.stateNode===null)throw Error(Te(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){kt(t,t.return,x)}}break;case 3:if(di(e,t),Ri(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{fo(e.containerInfo)}catch(x){kt(t,t.return,x)}break;case 4:di(e,t),Ri(t);break;case 13:di(e,t),Ri(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jd=Vt())),i&4&&Wm(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(yn=(l=yn)||u,di(e,t),yn=l):di(e,t),Ri(t),i&8192){if(l=t.memoizedState!==null,(t.stateNode.isHidden=l)&&!u&&t.mode&1)for(ke=t,u=t.child;u!==null;){for(p=ke=u;ke!==null;){switch(h=ke,g=h.child,h.tag){case 0:case 11:case 14:case 15:to(4,h,h.return);break;case 1:Xs(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(x){kt(i,n,x)}}break;case 5:Xs(h,h.return);break;case 22:if(h.memoizedState!==null){qm(p);continue}}g!==null?(g.return=h,ke=g):qm(p)}u=u.sibling}e:for(u=null,p=t;;){if(p.tag===5){if(u===null){u=p;try{r=p.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,c=p.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=Wg("display",a))}catch(x){kt(t,t.return,x)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=l?"":p.memoizedProps}catch(x){kt(t,t.return,x)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:di(e,t),Ri(t),i&4&&Wm(t);break;case 21:break;default:di(e,t),Ri(t)}}function Ri(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(g_(n)){var i=n;break e}n=n.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(oo(r,""),i.flags&=-33);var s=Vm(t);xh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Vm(t);_h(t,o,a);break;default:throw Error(Te(161))}}catch(c){kt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function LM(t,e,n){ke=t,x_(t)}function x_(t,e,n){for(var i=(t.mode&1)!==0;ke!==null;){var r=ke,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||rl;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||yn;o=rl;var l=yn;if(rl=a,(yn=c)&&!l)for(ke=r;ke!==null;)a=ke,c=a.child,a.tag===22&&a.memoizedState!==null?Ym(r):c!==null?(c.return=a,ke=c):Ym(r);for(;s!==null;)ke=s,x_(s),s=s.sibling;ke=r,rl=o,yn=l}Xm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,ke=s):Xm(t)}}function Xm(t){for(;ke!==null;){var e=ke;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:yn||jc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:xi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Cm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Cm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var u=l.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&fo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}yn||e.flags&512&&vh(e)}catch(h){kt(e,e.return,h)}}if(e===t){ke=null;break}if(n=e.sibling,n!==null){n.return=e.return,ke=n;break}ke=e.return}}function qm(t){for(;ke!==null;){var e=ke;if(e===t){ke=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ke=n;break}ke=e.return}}function Ym(t){for(;ke!==null;){var e=ke;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{jc(4,e)}catch(c){kt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){kt(e,r,c)}}var s=e.return;try{vh(e)}catch(c){kt(e,s,c)}break;case 5:var a=e.return;try{vh(e)}catch(c){kt(e,a,c)}}}catch(c){kt(e,e.return,c)}if(e===t){ke=null;break}var o=e.sibling;if(o!==null){o.return=e.return,ke=o;break}ke=e.return}}var DM=Math.ceil,Rc=ar.ReactCurrentDispatcher,Qd=ar.ReactCurrentOwner,li=ar.ReactCurrentBatchConfig,ht=0,sn=null,qt=null,un=0,$n=0,qs=zr(0),Zt=0,wo=null,os=0,eu=0,Jd=0,no=null,On=null,jd=0,oa=1/0,$i=null,Cc=!1,yh=null,Lr=null,sl=!1,wr=null,Pc=0,io=0,Mh=null,Jl=-1,jl=0;function Cn(){return ht&6?Vt():Jl!==-1?Jl:Jl=Vt()}function Dr(t){return t.mode&1?ht&2&&un!==0?un&-un:mM.transition!==null?(jl===0&&(jl=iv()),jl):(t=Et,t!==0||(t=window.event,t=t===void 0?16:uv(t.type)),t):1}function Ai(t,e,n,i){if(50<io)throw io=0,Mh=null,Error(Te(185));Fo(t,n,i),(!(ht&2)||t!==sn)&&(t===sn&&(!(ht&2)&&(eu|=n),Zt===4&&yr(t,un)),Vn(t,i),n===1&&ht===0&&!(e.mode&1)&&(oa=Vt()+500,Zc&&kr()))}function Vn(t,e){var n=t.callbackNode;my(t,e);var i=dc(t,t===sn?un:0);if(i===0)n!==null&&nm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&nm(n),e===1)t.tag===0?pM($m.bind(null,t)):Cv($m.bind(null,t)),uM(function(){!(ht&6)&&kr()}),n=null;else{switch(rv(i)){case 1:n=Td;break;case 4:n=tv;break;case 16:n=hc;break;case 536870912:n=nv;break;default:n=hc}n=b_(n,y_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function y_(t,e){if(Jl=-1,jl=0,ht&6)throw Error(Te(327));var n=t.callbackNode;if(js()&&t.callbackNode!==n)return null;var i=dc(t,t===sn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Lc(t,i);else{e=i;var r=ht;ht|=2;var s=S_();(sn!==t||un!==e)&&($i=null,oa=Vt()+500,es(t,e));do try{UM();break}catch(o){M_(t,o)}while(!0);zd(),Rc.current=s,ht=r,qt!==null?e=0:(sn=null,un=0,e=Zt)}if(e!==0){if(e===2&&(r=$f(t),r!==0&&(i=r,e=Sh(t,r))),e===1)throw n=wo,es(t,0),yr(t,i),Vn(t,Vt()),n;if(e===6)yr(t,i);else{if(r=t.current.alternate,!(i&30)&&!IM(r)&&(e=Lc(t,i),e===2&&(s=$f(t),s!==0&&(i=s,e=Sh(t,s))),e===1))throw n=wo,es(t,0),yr(t,i),Vn(t,Vt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:Zr(t,On,$i);break;case 3:if(yr(t,i),(i&130023424)===i&&(e=jd+500-Vt(),10<e)){if(dc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=nh(Zr.bind(null,t,On,$i),e);break}Zr(t,On,$i);break;case 4:if(yr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Ti(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*DM(i/1960))-i,10<i){t.timeoutHandle=nh(Zr.bind(null,t,On,$i),i);break}Zr(t,On,$i);break;case 5:Zr(t,On,$i);break;default:throw Error(Te(329))}}}return Vn(t,Vt()),t.callbackNode===n?y_.bind(null,t):null}function Sh(t,e){var n=no;return t.current.memoizedState.isDehydrated&&(es(t,e).flags|=256),t=Lc(t,e),t!==2&&(e=On,On=n,e!==null&&wh(e)),t}function wh(t){On===null?On=t:On.push.apply(On,t)}function IM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function yr(t,e){for(e&=~Jd,e&=~eu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ti(e),i=1<<n;t[n]=-1,e&=~i}}function $m(t){if(ht&6)throw Error(Te(327));js();var e=dc(t,0);if(!(e&1))return Vn(t,Vt()),null;var n=Lc(t,e);if(t.tag!==0&&n===2){var i=$f(t);i!==0&&(e=i,n=Sh(t,i))}if(n===1)throw n=wo,es(t,0),yr(t,e),Vn(t,Vt()),n;if(n===6)throw Error(Te(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Zr(t,On,$i),Vn(t,Vt()),null}function ep(t,e){var n=ht;ht|=1;try{return t(e)}finally{ht=n,ht===0&&(oa=Vt()+500,Zc&&kr())}}function ls(t){wr!==null&&wr.tag===0&&!(ht&6)&&js();var e=ht;ht|=1;var n=li.transition,i=Et;try{if(li.transition=null,Et=1,t)return t()}finally{Et=i,li.transition=n,ht=e,!(ht&6)&&kr()}}function tp(){$n=qs.current,Ct(qs)}function es(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cM(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(Ud(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&_c();break;case 3:sa(),Ct(Hn),Ct(wn),Wd();break;case 5:Vd(i);break;case 4:sa();break;case 13:Ct(Ut);break;case 19:Ct(Ut);break;case 10:kd(i.type._context);break;case 22:case 23:tp()}n=n.return}if(sn=t,qt=t=Ir(t.current,null),un=$n=e,Zt=0,wo=null,Jd=eu=os=0,On=no=null,Jr!==null){for(e=0;e<Jr.length;e++)if(n=Jr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Jr=null}return t}function M_(t,e){do{var n=qt;try{if(zd(),Kl.current=bc,Ac){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Ac=!1}if(as=0,nn=Kt=Ot=null,eo=!1,yo=0,Qd.current=null,n===null||n.return===null){Zt=1,wo=e,qt=null;break}e:{var s=t,a=n.return,o=n,c=e;if(e=un,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,u=o,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var g=Um(a);if(g!==null){g.flags&=-257,Fm(g,a,o,s,e),g.mode&1&&Nm(s,l,e),e=g,c=l;var _=e.updateQueue;if(_===null){var x=new Set;x.add(c),e.updateQueue=x}else _.add(c);break e}else{if(!(e&1)){Nm(s,l,e),np();break e}c=Error(Te(426))}}else if(Dt&&o.mode&1){var d=Um(a);if(d!==null){!(d.flags&65536)&&(d.flags|=256),Fm(d,a,o,s,e),Fd(aa(c,o));break e}}s=c=aa(c,o),Zt!==4&&(Zt=2),no===null?no=[s]:no.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=r_(s,c,e);Rm(s,f);break e;case 1:o=c;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Lr===null||!Lr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=s_(s,o,e);Rm(s,S);break e}}s=s.return}while(s!==null)}E_(n)}catch(b){e=b,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function S_(){var t=Rc.current;return Rc.current=bc,t===null?bc:t}function np(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(os&268435455)&&!(eu&268435455)||yr(sn,un)}function Lc(t,e){var n=ht;ht|=2;var i=S_();(sn!==t||un!==e)&&($i=null,es(t,e));do try{NM();break}catch(r){M_(t,r)}while(!0);if(zd(),ht=n,Rc.current=i,qt!==null)throw Error(Te(261));return sn=null,un=0,Zt}function NM(){for(;qt!==null;)w_(qt)}function UM(){for(;qt!==null&&!ay();)w_(qt)}function w_(t){var e=A_(t.alternate,t,$n);t.memoizedProps=t.pendingProps,e===null?E_(t):qt=e,Qd.current=null}function E_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=RM(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,qt=null;return}}else if(n=bM(n,e,$n),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Zt===0&&(Zt=5)}function Zr(t,e,n){var i=Et,r=li.transition;try{li.transition=null,Et=1,FM(t,e,n,i)}finally{li.transition=r,Et=i}return null}function FM(t,e,n,i){do js();while(wr!==null);if(ht&6)throw Error(Te(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Te(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(gy(t,s),t===sn&&(qt=sn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||sl||(sl=!0,b_(hc,function(){return js(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=li.transition,li.transition=null;var a=Et;Et=1;var o=ht;ht|=4,Qd.current=null,PM(t,n),__(n,t),nM(eh),pc=!!jf,eh=jf=null,t.current=n,LM(n),oy(),ht=o,Et=a,li.transition=s}else t.current=n;if(sl&&(sl=!1,wr=t,Pc=r),s=t.pendingLanes,s===0&&(Lr=null),uy(n.stateNode),Vn(t,Vt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Cc)throw Cc=!1,t=yh,yh=null,t;return Pc&1&&t.tag!==0&&js(),s=t.pendingLanes,s&1?t===Mh?io++:(io=0,Mh=t):io=0,kr(),null}function js(){if(wr!==null){var t=rv(Pc),e=li.transition,n=Et;try{if(li.transition=null,Et=16>t?16:t,wr===null)var i=!1;else{if(t=wr,wr=null,Pc=0,ht&6)throw Error(Te(331));var r=ht;for(ht|=4,ke=t.current;ke!==null;){var s=ke,a=s.child;if(ke.flags&16){var o=s.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(ke=l;ke!==null;){var u=ke;switch(u.tag){case 0:case 11:case 15:to(8,u,s)}var p=u.child;if(p!==null)p.return=u,ke=p;else for(;ke!==null;){u=ke;var h=u.sibling,g=u.return;if(m_(u),u===l){ke=null;break}if(h!==null){h.return=g,ke=h;break}ke=g}}}var _=s.alternate;if(_!==null){var x=_.child;if(x!==null){_.child=null;do{var d=x.sibling;x.sibling=null,x=d}while(x!==null)}}ke=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,ke=a;else e:for(;ke!==null;){if(s=ke,s.flags&2048)switch(s.tag){case 0:case 11:case 15:to(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,ke=f;break e}ke=s.return}}var m=t.current;for(ke=m;ke!==null;){a=ke;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,ke=y;else e:for(a=m;ke!==null;){if(o=ke,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:jc(9,o)}}catch(b){kt(o,o.return,b)}if(o===a){ke=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,ke=S;break e}ke=o.return}}if(ht=r,kr(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(Xc,t)}catch{}i=!0}return i}finally{Et=n,li.transition=e}}return!1}function Km(t,e,n){e=aa(n,e),e=r_(t,e,1),t=Pr(t,e,1),e=Cn(),t!==null&&(Fo(t,1,e),Vn(t,e))}function kt(t,e,n){if(t.tag===3)Km(t,t,n);else for(;e!==null;){if(e.tag===3){Km(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Lr===null||!Lr.has(i))){t=aa(n,t),t=s_(e,t,1),e=Pr(e,t,1),t=Cn(),e!==null&&(Fo(e,1,t),Vn(e,t));break}}e=e.return}}function OM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(un&n)===n&&(Zt===4||Zt===3&&(un&130023424)===un&&500>Vt()-jd?es(t,0):Jd|=n),Vn(t,e)}function T_(t,e){e===0&&(t.mode&1?(e=Ko,Ko<<=1,!(Ko&130023424)&&(Ko=4194304)):e=1);var n=Cn();t=rr(t,e),t!==null&&(Fo(t,e,n),Vn(t,n))}function zM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),T_(t,n)}function kM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),T_(t,n)}var A_;A_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Hn.current)kn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return kn=!1,AM(t,e,n);kn=!!(t.flags&131072)}else kn=!1,Dt&&e.flags&1048576&&Pv(e,Mc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ql(t,e),t=e.pendingProps;var r=na(e,wn.current);Js(e,n),r=qd(null,e,i,t,r,n);var s=Yd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,xc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Hd(e),r.updater=Jc,e.stateNode=r,r._reactInternals=e,ch(e,i,t,n),e=hh(null,e,i,!0,s,n)):(e.tag=0,Dt&&s&&Nd(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ql(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=HM(i),t=xi(i,t),r){case 0:e=fh(null,e,i,t,n);break e;case 1:e=km(null,e,i,t,n);break e;case 11:e=Om(null,e,i,t,n);break e;case 14:e=zm(null,e,i,xi(i.type,t),n);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),fh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),km(t,e,i,r,n);case 3:e:{if(c_(e),t===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Fv(t,e),Ec(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=aa(Error(Te(423)),e),e=Bm(t,e,i,n,r);break e}else if(i!==r){r=aa(Error(Te(424)),e),e=Bm(t,e,i,n,r);break e}else for(Jn=Cr(e.stateNode.containerInfo.firstChild),jn=e,Dt=!0,Mi=null,n=Nv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ia(),i===r){e=sr(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return Ov(e),t===null&&ah(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,th(i,r)?a=null:s!==null&&th(i,s)&&(e.flags|=32),l_(t,e),Rn(t,e,a,n),e.child;case 6:return t===null&&ah(e),null;case 13:return u_(t,e,n);case 4:return Gd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ra(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),Om(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Tt(Sc,i._currentValue),i._currentValue=a,s!==null)if(bi(s.value,a)){if(s.children===r.children&&!Hn.current){e=sr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=ji(-1,n&-n),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var u=l.pending;u===null?c.next=c:(c.next=u.next,u.next=c),l.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),oh(s.return,n,e),o.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Te(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),oh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Js(e,n),r=ci(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=xi(i,e.pendingProps),r=xi(i.type,r),zm(t,e,i,r,n);case 15:return a_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:xi(i,r),Ql(t,e),e.tag=1,Gn(i)?(t=!0,xc(e)):t=!1,Js(e,n),i_(e,i,r),ch(e,i,r,n),hh(null,e,i,!0,t,n);case 19:return f_(t,e,n);case 22:return o_(t,e,n)}throw Error(Te(156,e.tag))};function b_(t,e){return ev(t,e)}function BM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oi(t,e,n,i){return new BM(t,e,n,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function HM(t){if(typeof t=="function")return ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sd)return 11;if(t===wd)return 14}return 2}function Ir(t,e){var n=t.alternate;return n===null?(n=oi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function ec(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")ip(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Fs:return ts(n.children,r,s,e);case Md:a=8,r|=8;break;case If:return t=oi(12,n,e,r|2),t.elementType=If,t.lanes=s,t;case Nf:return t=oi(13,n,e,r),t.elementType=Nf,t.lanes=s,t;case Uf:return t=oi(19,n,e,r),t.elementType=Uf,t.lanes=s,t;case Og:return tu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ug:a=10;break e;case Fg:a=9;break e;case Sd:a=11;break e;case wd:a=14;break e;case gr:a=16,i=null;break e}throw Error(Te(130,t==null?t:typeof t,""))}return e=oi(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ts(t,e,n,i){return t=oi(7,t,i,e),t.lanes=n,t}function tu(t,e,n,i){return t=oi(22,t,i,e),t.elementType=Og,t.lanes=n,t.stateNode={isHidden:!1},t}function zu(t,e,n){return t=oi(6,t,null,e),t.lanes=n,t}function ku(t,e,n){return e=oi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function GM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xu(0),this.expirationTimes=xu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rp(t,e,n,i,r,s,a,o,c){return t=new GM(t,e,n,o,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=oi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hd(s),t}function VM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Us,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function R_(t){if(!t)return Ur;t=t._reactInternals;e:{if(hs(t)!==t||t.tag!==1)throw Error(Te(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(t.tag===1){var n=t.type;if(Gn(n))return Rv(t,n,e)}return e}function C_(t,e,n,i,r,s,a,o,c){return t=rp(n,i,!0,t,r,s,a,o,c),t.context=R_(null),n=t.current,i=Cn(),r=Dr(n),s=ji(i,r),s.callback=e??null,Pr(n,s,r),t.current.lanes=r,Fo(t,r,i),Vn(t,i),t}function nu(t,e,n,i){var r=e.current,s=Cn(),a=Dr(r);return n=R_(n),e.context===null?e.context=n:e.pendingContext=n,e=ji(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Pr(r,e,a),t!==null&&(Ai(t,r,a,s),$l(t,r,a)),a}function Dc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Zm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sp(t,e){Zm(t,e),(t=t.alternate)&&Zm(t,e)}function WM(){return null}var P_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ap(t){this._internalRoot=t}iu.prototype.render=ap.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Te(409));nu(t,e,null,null)};iu.prototype.unmount=ap.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){nu(null,t,null,null)}),e[ir]=null}};function iu(t){this._internalRoot=t}iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=ov();t={blockedOn:null,target:t,priority:e};for(var n=0;n<xr.length&&e!==0&&e<xr[n].priority;n++);xr.splice(n,0,t),n===0&&cv(t)}};function op(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ru(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Qm(){}function XM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=Dc(a);s.call(l)}}var a=C_(e,i,t,0,null,!1,!1,"",Qm);return t._reactRootContainer=a,t[ir]=a.current,mo(t.nodeType===8?t.parentNode:t),ls(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var l=Dc(c);o.call(l)}}var c=rp(t,0,!1,null,null,!1,!1,"",Qm);return t._reactRootContainer=c,t[ir]=c.current,mo(t.nodeType===8?t.parentNode:t),ls(function(){nu(e,c,n,i)}),c}function su(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var c=Dc(a);o.call(c)}}nu(e,a,t,r)}else a=XM(n,e,t,r,i);return Dc(a)}sv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Va(e.pendingLanes);n!==0&&(Ad(e,n|1),Vn(e,Vt()),!(ht&6)&&(oa=Vt()+500,kr()))}break;case 13:ls(function(){var i=rr(t,1);if(i!==null){var r=Cn();Ai(i,t,1,r)}}),sp(t,1)}};bd=function(t){if(t.tag===13){var e=rr(t,134217728);if(e!==null){var n=Cn();Ai(e,t,134217728,n)}sp(t,134217728)}};av=function(t){if(t.tag===13){var e=Dr(t),n=rr(t,e);if(n!==null){var i=Cn();Ai(n,t,e,i)}sp(t,e)}};ov=function(){return Et};lv=function(t,e){var n=Et;try{return Et=t,e()}finally{Et=n}};Xf=function(t,e,n){switch(e){case"input":if(zf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Kc(i);if(!r)throw Error(Te(90));kg(i),zf(i,r)}}}break;case"textarea":Hg(t,n);break;case"select":e=n.value,e!=null&&$s(t,!!n.multiple,e,!1)}};$g=ep;Kg=ls;var qM={usingClientEntryPoint:!1,Events:[zo,Bs,Kc,qg,Yg,ep]},Ca={findFiberByHostInstance:Qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},YM={bundleType:Ca.bundleType,version:Ca.version,rendererPackageName:Ca.rendererPackageName,rendererConfig:Ca.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ar.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Jg(t),t===null?null:t.stateNode},findFiberByHostInstance:Ca.findFiberByHostInstance||WM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Xc=al.inject(YM),Ui=al}catch{}}ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qM;ti.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!op(e))throw Error(Te(200));return VM(t,e,null,n)};ti.createRoot=function(t,e){if(!op(t))throw Error(Te(299));var n=!1,i="",r=P_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rp(t,1,!1,null,null,n,!1,i,r),t[ir]=e.current,mo(t.nodeType===8?t.parentNode:t),new ap(e)};ti.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Te(188)):(t=Object.keys(t).join(","),Error(Te(268,t)));return t=Jg(e),t=t===null?null:t.stateNode,t};ti.flushSync=function(t){return ls(t)};ti.hydrate=function(t,e,n){if(!ru(e))throw Error(Te(200));return su(null,t,e,!0,n)};ti.hydrateRoot=function(t,e,n){if(!op(t))throw Error(Te(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=P_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=C_(e,null,t,1,n??null,r,!1,s,a),t[ir]=e.current,mo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new iu(e)};ti.render=function(t,e,n){if(!ru(e))throw Error(Te(200));return su(null,t,e,!1,n)};ti.unmountComponentAtNode=function(t){if(!ru(t))throw Error(Te(40));return t._reactRootContainer?(ls(function(){su(null,null,t,!1,function(){t._reactRootContainer=null,t[ir]=null})}),!0):!1};ti.unstable_batchedUpdates=ep;ti.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!ru(n))throw Error(Te(200));if(t==null||t._reactInternals===void 0)throw Error(Te(38));return su(t,e,n,!1,i)};ti.version="18.3.1-next-f1338f8080-20240426";function L_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(L_)}catch(t){console.error(t)}}L_(),Lg.exports=ti;var $M=Lg.exports,D_,Jm=$M;D_=Jm.createRoot,Jm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="187",KM=0,jm=1,ZM=2,ro=1,I_=2,Xa=3,cs=0,fn=1,Zn=2,ns=0,so=1,Oi=2,e0=3,t0=4,QM=5,Ns=100,JM=101,jM=102,eS=103,tS=104,nS=200,iS=201,rS=202,sS=203,N_=204,U_=205,aS=206,oS=207,lS=208,cS=209,uS=210,fS=211,hS=212,dS=213,pS=214,Eh=0,Th=1,Ah=2,Eo=3,bh=4,Rh=5,Ch=6,Ph=7,cp=0,mS=1,gS=2,er=0,up=1,fp=2,hp=3,au=4,dp=5,pp=6,mp=7,F_=300,la=301,To=302,Bu=303,Hu=304,Ao=1e3,Ji=1001,Lh=1002,cn=1003,vS=1004,ol=1005,Bn=1006,Gu=1007,Er=1008,Qn=1009,O_=1010,z_=1011,bo=1012,gp=1013,zi=1014,wi=1015,Pn=1016,vp=1017,_p=1018,ca=1020,k_=35902,B_=35899,H_=1021,G_=1022,Ni=1023,Fr=1026,Tr=1027,xp=1028,yp=1029,us=1030,Mp=1031,Sp=1033,tc=33776,nc=33777,ic=33778,rc=33779,Dh=35840,Ih=35841,Nh=35842,Uh=35843,Fh=36196,Oh=37492,zh=37496,kh=37488,Bh=37489,Ic=37490,Hh=37491,Gh=37808,Vh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,$h=37814,Kh=37815,Zh=37816,Qh=37817,Jh=37818,jh=37819,ed=37820,td=37821,nd=36492,id=36494,rd=36495,sd=36283,ad=36284,Nc=36285,od=36286,_S=3200,Uc=0,xS=1,Mr="",Kn="srgb",Fc="srgb-linear",Oc="linear",Mt="srgb",Vu=7680,yS=519,MS=512,SS=513,wS=514,V_=515,ES=516,TS=517,W_=518,X_=519,AS=35044,Wu=35048,n0="300 es",Ei=2e3,Ro=2001;function bS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function zc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function RS(){const t=zc("canvas");return t.style.display="block",t}const i0={};function r0(...t){const e="THREE."+t.shift();console.log(e,...t)}function q_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function vt(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function sc(...t){const e=t.join(" ");e in i0||(i0[e]=!0,Je(...t))}function CS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const PS={[Eh]:Eh,[Ah]:Ch,[bh]:bh,[Eo]:Rh,[Th]:Th,[Ch]:Ah,[Ph]:Ph,[Rh]:Eo};class ds{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,kc=180/Math.PI;function Bo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[t&255]+_n[t>>8&255]+_n[t>>16&255]+_n[t>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[n&63|128]+_n[n>>8&255]+"-"+_n[n>>16&255]+_n[n>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function ut(t,e,n){return Math.max(e,Math.min(n,t))}function LS(t,e){return(t%e+e)%e}function qu(t,e,n){return(1-n)*t+n*e}function DS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function wp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function IS(t,e){if(e.constructor===Float32Array)return t;const n=wp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function NS(t,e){if(e.constructor===Float32Array)return t;const n=wp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const zp=class zp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zp.prototype.isVector2=!0;let qe=zp;class ps{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[a+0],g=s[a+1],_=s[a+2],x=s[a+3];if(p!==x||c!==h||l!==g||u!==_){let d=c*h+l*g+u*_+p*x;d<0&&(h=-h,g=-g,_=-_,x=-x,d=-d);let f=1-o;if(d<.9995){const m=Math.acos(d),y=Math.sin(m);f=Math.sin(f*m)/y,o=Math.sin(o*m)/y,c=c*f+h*o,l=l*f+g*o,u=u*f+_*o,p=p*f+x*o}else{c=c*f+h*o,l=l*f+g*o,u=u*f+_*o,p=p*f+x*o;const m=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=m,l*=m,u*=m,p*=m}}e[n]=c,e[n+1]=l,e[n+2]=u,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[a],h=s[a+1],g=s[a+2],_=s[a+3];return e[n]=o*_+u*p+c*g-l*h,e[n+1]=c*_+u*h+l*p-o*g,e[n+2]=l*_+u*g+o*h-c*p,e[n+3]=u*_-o*p-c*h-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),p=o(s/2),h=c(i/2),g=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=h*u*p+l*g*_,this._y=l*g*p-h*u*_,this._z=l*u*_+h*g*p,this._w=l*u*p-h*g*_;break;case"YXZ":this._x=h*u*p+l*g*_,this._y=l*g*p-h*u*_,this._z=l*u*_-h*g*p,this._w=l*u*p+h*g*_;break;case"ZXY":this._x=h*u*p-l*g*_,this._y=l*g*p+h*u*_,this._z=l*u*_+h*g*p,this._w=l*u*p-h*g*_;break;case"ZYX":this._x=h*u*p-l*g*_,this._y=l*g*p+h*u*_,this._z=l*u*_-h*g*p,this._w=l*u*p+h*g*_;break;case"YZX":this._x=h*u*p+l*g*_,this._y=l*g*p+h*u*_,this._z=l*u*_-h*g*p,this._w=l*u*p-h*g*_;break;case"XZY":this._x=h*u*p-l*g*_,this._y=l*g*p-h*u*_,this._z=l*u*_+h*g*p,this._w=l*u*p+h*g*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],u=n[6],p=n[10],h=i+o+p;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(i>o&&i>p){const g=2*Math.sqrt(1+i-o-p);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>p){const g=2*Math.sqrt(1+o-i-p);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+p-i-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,n=Math.sin(n*l)/u,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const kp=class kp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(s0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+c*l+a*p-o*u,this.y=i+c*u+o*l-s*p,this.z=r+c*p+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kp.prototype.isVector3=!0;let G=kp;const Yu=new G,s0=new ps,Bp=class Bp{constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],g=i[5],_=i[8],x=r[0],d=r[3],f=r[6],m=r[1],y=r[4],S=r[7],b=r[2],A=r[5],v=r[8];return s[0]=a*x+o*m+c*b,s[3]=a*d+o*y+c*A,s[6]=a*f+o*S+c*v,s[1]=l*x+u*m+p*b,s[4]=l*d+u*y+p*A,s[7]=l*f+u*S+p*v,s[2]=h*x+g*m+_*b,s[5]=h*d+g*y+_*A,s[8]=h*f+g*S+_*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return n*a*u-n*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=u*a-o*l,h=o*c-u*s,g=l*s-a*c,_=n*p+i*h+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=p*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*n-r*c)*x,e[5]=(r*s-o*n)*x,e[6]=g*x,e[7]=(i*c-l*n)*x,e[8]=(a*n-i*s)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return sc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(e,n)),this}rotate(e){return sc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-e)),this}translate(e,n){return sc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bp.prototype.isMatrix3=!0;let et=Bp;const $u=new et,a0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function US(){const t={enabled:!0,workingColorSpace:Fc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Mt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(r.r=ea(r.r),r.g=ea(r.g),r.b=ea(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?Oc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Fc]:{primaries:e,whitePoint:i,transfer:Oc,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:a0,fromXYZ:o0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),t}const lt=US();function tr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ea(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let _s;class FS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=zc("canvas")),_s.width=e.width,_s.height=e.height;const r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=zc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=tr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(tr(n[i]/255)*255):n[i]=tr(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let OS=0;class Ep{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ku(r[a].image)):s.push(Ku(r[a]))}else s=Ku(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ku(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?FS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let zS=0;const Zu=new G;class Sn extends ds{constructor(e=Sn.DEFAULT_IMAGE,n=Sn.DEFAULT_MAPPING,i=Ji,r=Ji,s=Bn,a=Er,o=Ni,c=Qn,l=Sn.DEFAULT_ANISOTROPY,u=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=Bo(),this.name="",this.source=new Ep(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case Lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case Lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=F_;Sn.DEFAULT_ANISOTROPY=1;const Hp=class Hp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],g=c[5],_=c[9],x=c[2],d=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(_+d)<.1&&Math.abs(l+g+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,S=(g+1)/2,b=(f+1)/2,A=(u+h)/4,v=(p+x)/4,w=(_+d)/4;return y>S&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=A/i,s=v/i):S>b?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=w/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=v/s,r=w/s),this.set(i,r,s,n),this}let m=Math.sqrt((d-_)*(d-_)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(d-_)/m,this.y=(p-x)/m,this.z=(h-u)/m,this.w=Math.acos((l+g+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hp.prototype.isVector4=!0;let Ft=Hp;class kS extends ds{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Sn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ep(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends kS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Y_ extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class BS extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vc=class Vc{constructor(e,n,i,r,s,a,o,c,l,u,p,h,g,_,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,u,p,h,g,_,x,d)}set(e,n,i,r,s,a,o,c,l,u,p,h,g,_,x,d){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=p,f[14]=h,f[3]=g,f[7]=_,f[11]=x,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*u,g=a*p,_=o*u,x=o*p;n[0]=c*u,n[4]=-c*p,n[8]=l,n[1]=g+_*l,n[5]=h-x*l,n[9]=-o*c,n[2]=x-h*l,n[6]=_+g*l,n[10]=a*c}else if(e.order==="YXZ"){const h=c*u,g=c*p,_=l*u,x=l*p;n[0]=h+x*o,n[4]=_*o-g,n[8]=a*l,n[1]=a*p,n[5]=a*u,n[9]=-o,n[2]=g*o-_,n[6]=x+h*o,n[10]=a*c}else if(e.order==="ZXY"){const h=c*u,g=c*p,_=l*u,x=l*p;n[0]=h-x*o,n[4]=-a*p,n[8]=_+g*o,n[1]=g+_*o,n[5]=a*u,n[9]=x-h*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const h=a*u,g=a*p,_=o*u,x=o*p;n[0]=c*u,n[4]=_*l-g,n[8]=h*l+x,n[1]=c*p,n[5]=x*l+h,n[9]=g*l-_,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const h=a*c,g=a*l,_=o*c,x=o*l;n[0]=c*u,n[4]=x-h*p,n[8]=_*p+g,n[1]=p,n[5]=a*u,n[9]=-o*u,n[2]=-l*u,n[6]=g*p+_,n[10]=h-x*p}else if(e.order==="XZY"){const h=a*c,g=a*l,_=o*c,x=o*l;n[0]=c*u,n[4]=-p,n[8]=l*u,n[1]=h*p+x,n[5]=a*u,n[9]=g*p-_,n[2]=_*p-g,n[6]=o*u,n[10]=x*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HS,e,GS)}lookAt(e,n,i){const r=this.elements;return qn.subVectors(e,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ur.crossVectors(i,qn),ur.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ur.crossVectors(i,qn)),ur.normalize(),ll.crossVectors(qn,ur),r[0]=ur.x,r[4]=ll.x,r[8]=qn.x,r[1]=ur.y,r[5]=ll.y,r[9]=qn.y,r[2]=ur.z,r[6]=ll.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],g=i[13],_=i[2],x=i[6],d=i[10],f=i[14],m=i[3],y=i[7],S=i[11],b=i[15],A=r[0],v=r[4],w=r[8],P=r[12],R=r[1],C=r[5],N=r[9],z=r[13],D=r[2],Y=r[6],re=r[10],H=r[14],W=r[3],B=r[7],X=r[11],j=r[15];return s[0]=a*A+o*R+c*D+l*W,s[4]=a*v+o*C+c*Y+l*B,s[8]=a*w+o*N+c*re+l*X,s[12]=a*P+o*z+c*H+l*j,s[1]=u*A+p*R+h*D+g*W,s[5]=u*v+p*C+h*Y+g*B,s[9]=u*w+p*N+h*re+g*X,s[13]=u*P+p*z+h*H+g*j,s[2]=_*A+x*R+d*D+f*W,s[6]=_*v+x*C+d*Y+f*B,s[10]=_*w+x*N+d*re+f*X,s[14]=_*P+x*z+d*H+f*j,s[3]=m*A+y*R+S*D+b*W,s[7]=m*v+y*C+S*Y+b*B,s[11]=m*w+y*N+S*re+b*X,s[15]=m*P+y*z+S*H+b*j,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],g=e[14],_=e[3],x=e[7],d=e[11],f=e[15],m=c*g-l*h,y=o*g-l*p,S=o*h-c*p,b=a*g-l*u,A=a*h-c*u,v=a*p-o*u;return n*(x*m-d*y+f*S)-i*(_*m-d*b+f*A)+r*(_*y-x*b+f*v)-s*(_*S-x*A+d*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return n*(a*u-o*l)-i*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],g=e[11],_=e[12],x=e[13],d=e[14],f=e[15],m=n*o-i*a,y=n*c-r*a,S=n*l-s*a,b=i*c-r*o,A=i*l-s*o,v=r*l-s*c,w=u*x-p*_,P=u*d-h*_,R=u*f-g*_,C=p*d-h*x,N=p*f-g*x,z=h*f-g*d,D=m*z-y*N+S*C+b*R-A*P+v*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/D;return e[0]=(o*z-c*N+l*C)*Y,e[1]=(r*N-i*z-s*C)*Y,e[2]=(x*v-d*A+f*b)*Y,e[3]=(h*A-p*v-g*b)*Y,e[4]=(c*R-a*z-l*P)*Y,e[5]=(n*z-r*R+s*P)*Y,e[6]=(d*S-_*v-f*y)*Y,e[7]=(u*v-h*S+g*y)*Y,e[8]=(a*N-o*R+l*w)*Y,e[9]=(i*R-n*N-s*w)*Y,e[10]=(_*A-x*S+f*m)*Y,e[11]=(p*S-u*A-g*m)*Y,e[12]=(o*P-a*C-c*w)*Y,e[13]=(n*C-i*P+r*w)*Y,e[14]=(x*y-_*b-d*m)*Y,e[15]=(u*b-p*y+h*m)*Y,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,u=a+a,p=o+o,h=s*l,g=s*u,_=s*p,x=a*u,d=a*p,f=o*p,m=c*l,y=c*u,S=c*p,b=i.x,A=i.y,v=i.z;return r[0]=(1-(x+f))*b,r[1]=(g+S)*b,r[2]=(_-y)*b,r[3]=0,r[4]=(g-S)*A,r[5]=(1-(h+f))*A,r[6]=(d+m)*A,r[7]=0,r[8]=(_+y)*v,r[9]=(d-m)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=xs.set(r[0],r[1],r[2]).length();const o=xs.set(r[4],r[5],r[6]).length(),c=xs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),pi.copy(this);const l=1/a,u=1/o,p=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=p,pi.elements[9]*=p,pi.elements[10]*=p,n.setFromRotationMatrix(pi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=Ei,c=!1){const l=this.elements,u=2*s/(n-e),p=2*s/(i-r),h=(n+e)/(n-e),g=(i+r)/(i-r);let _,x;if(c)_=s/(a-s),x=a*s/(a-s);else if(o===Ei)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ro)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ei,c=!1){const l=this.elements,u=2/(n-e),p=2/(i-r),h=-(n+e)/(n-e),g=-(i+r)/(i-r);let _,x;if(c)_=1/(a-s),x=a/(a-s);else if(o===Ei)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ro)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Vc.prototype.isMatrix4=!0;let St=Vc;const xs=new G,pi=new St,HS=new G(0,0,0),GS=new G(1,1,1),ur=new G,ll=new G,qn=new G,l0=new St,c0=new ps;class ki{constructor(e=0,n=0,i=0,r=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return l0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return c0.setFromEuler(this),this.setFromQuaternion(c0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class $_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let VS=0;const u0=new G,ys=new ps,Vi=new St,cl=new G,Pa=new G,WS=new G,XS=new ps,f0=new G(1,0,0),h0=new G(0,1,0),d0=new G(0,0,1),p0={type:"added"},qS={type:"removed"},Ms={type:"childadded",child:null},Qu={type:"childremoved",child:null};class Bt extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VS++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new G,n=new ki,i=new ps,r=new G(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new et}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ys.setFromAxisAngle(e,n),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,n){return ys.setFromAxisAngle(e,n),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(f0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,n){return u0.copy(e).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(f0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cl.copy(e):cl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Pa,cl,this.up):Vi.lookAt(cl,Pa,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),ys.setFromRotationMatrix(Vi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p0),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qS),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p0),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,WS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,XS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new G(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yt extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const YS={type:"move"};class Ju{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const d=n.getJointPose(x,i),f=this._getHandJoint(l,x);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),g=.02,_=.005;l.inputState.pinching&&h>g+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=g-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(YS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const K_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function ju(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=lt.workingColorSpace){return this.r=e,this.g=n,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=lt.workingColorSpace){if(e=LS(e,1),n=ut(n,0,1),i=ut(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=ju(a,s,e+1/3),this.g=ju(a,s,e),this.b=ju(a,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,n=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kn){const i=K_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return lt.workingToColorSpace(xn.copy(this),e),Math.round(ut(xn.r*255,0,255))*65536+Math.round(ut(xn.g*255,0,255))*256+Math.round(ut(xn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.workingToColorSpace(xn.copy(this),n);const i=xn.r,r=xn.g,s=xn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=u<=.5?p/(a+o):p/(2-a-o),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,n=lt.workingColorSpace){return lt.workingToColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Kn){lt.workingToColorSpace(xn.copy(this),e);const n=xn.r,i=xn.g,r=xn.b;return e!==Kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+n,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fr),e.getHSL(ul);const i=qu(fr.h,ul.h,n),r=qu(fr.s,ul.s,n),s=qu(fr.l,ul.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Ke;Ke.NAMES=K_;class Tp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=n}clone(){return new Tp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ap extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const mi=new G,Wi=new G,ef=new G,Xi=new G,Ss=new G,ws=new G,m0=new G,tf=new G,nf=new G,rf=new G,sf=new Ft,af=new Ft,of=new Ft;class Si{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),mi.subVectors(e,n),r.cross(mi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){mi.subVectors(r,n),Wi.subVectors(i,n),ef.subVectors(e,n);const a=mi.dot(mi),o=mi.dot(Wi),c=mi.dot(ef),l=Wi.dot(Wi),u=Wi.dot(ef),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const h=1/p,g=(l*c-o*u)*h,_=(a*u-o*c)*h;return s.set(1-g-_,_,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return sf.setScalar(0),af.setScalar(0),of.setScalar(0),sf.fromBufferAttribute(e,n),af.fromBufferAttribute(e,i),of.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sf,s.x),a.addScaledVector(af,s.y),a.addScaledVector(of,s.z),a}static isFrontFacing(e,n,i,r){return mi.subVectors(i,n),Wi.subVectors(e,n),mi.cross(Wi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),mi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Si.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Si.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ss.subVectors(r,i),ws.subVectors(s,i),tf.subVectors(e,i);const c=Ss.dot(tf),l=ws.dot(tf);if(c<=0&&l<=0)return n.copy(i);nf.subVectors(e,r);const u=Ss.dot(nf),p=ws.dot(nf);if(u>=0&&p<=u)return n.copy(r);const h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),n.copy(i).addScaledVector(Ss,a);rf.subVectors(e,s);const g=Ss.dot(rf),_=ws.dot(rf);if(_>=0&&g<=_)return n.copy(s);const x=g*l-c*_;if(x<=0&&l>=0&&_<=0)return o=l/(l-_),n.copy(i).addScaledVector(ws,o);const d=u*_-g*p;if(d<=0&&p-u>=0&&g-_>=0)return m0.subVectors(s,r),o=(p-u)/(p-u+(g-_)),n.copy(r).addScaledVector(m0,o);const f=1/(d+x+h);return a=x*f,o=h*f,n.copy(i).addScaledVector(Ss,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Br{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(gi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(gi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=gi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(s,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fl.copy(i.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),hl.subVectors(this.max,La),Es.subVectors(e.a,La),Ts.subVectors(e.b,La),As.subVectors(e.c,La),hr.subVectors(Ts,Es),dr.subVectors(As,Ts),Wr.subVectors(Es,As);let n=[0,-hr.z,hr.y,0,-dr.z,dr.y,0,-Wr.z,Wr.y,hr.z,0,-hr.x,dr.z,0,-dr.x,Wr.z,0,-Wr.x,-hr.y,hr.x,0,-dr.y,dr.x,0,-Wr.y,Wr.x,0];return!lf(n,Es,Ts,As,hl)||(n=[1,0,0,0,1,0,0,0,1],!lf(n,Es,Ts,As,hl))?!1:(dl.crossVectors(hr,dr),n=[dl.x,dl.y,dl.z],lf(n,Es,Ts,As,hl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qi=[new G,new G,new G,new G,new G,new G,new G,new G],gi=new G,fl=new Br,Es=new G,Ts=new G,As=new G,hr=new G,dr=new G,Wr=new G,La=new G,hl=new G,dl=new G,Xr=new G;function lf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Xr.fromArray(t,s);const o=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),c=e.dot(Xr),l=n.dot(Xr),u=i.dot(Xr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Wt=new G,pl=new qe;let $S=0;class Wn extends ds{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$S++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=AS,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?wp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)pl.fromBufferAttribute(this,n),pl.applyMatrix3(e),this.setXY(n,pl.x,pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):IS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):NS(e,this.array)}}class Z_ extends Wn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Q_ extends Wn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class _t extends Wn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const KS=new Br,Da=new G,cf=new G;class ms{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):KS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Da.subVectors(e,this.center);const n=Da.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Da,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Da.copy(e.center).add(cf)),this.expandByPoint(Da.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ZS=0;const ii=new St,uf=new Bt,bs=new G,Yn=new Br,Ia=new Br,tn=new G;class $t extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bS(e)?Q_:Z_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,n,i){return ii.makeTranslation(e,n,i),this.applyMatrix4(ii),this}scale(e,n,i){return ii.makeScale(e,n,i),this.applyMatrix4(ii),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Br);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Yn.min,Ia.min),Yn.expandByPoint(tn),tn.addVectors(Yn.max,Ia.max),Yn.expandByPoint(tn)):(Yn.expandByPoint(Ia.min),Yn.expandByPoint(Ia.max))}Yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)tn.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(e,l),tn.add(bs)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new G,c[P]=new G;const u=new G,p=new G,h=new G,g=new qe,_=new qe,x=new qe,d=new G,f=new G;function m(P,R,C){l[P]=l[R]=l[C]=1,u.fromBufferAttribute(i,P),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,C),g.fromBufferAttribute(s,P),_.fromBufferAttribute(s,R),x.fromBufferAttribute(s,C),p.sub(u),h.sub(u),_.sub(g),x.sub(g);const N=1/(_.x*x.y-x.x*_.y);isFinite(N)&&(d.copy(p).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(N),f.copy(h).multiplyScalar(_.x).addScaledVector(p,-x.x).multiplyScalar(N),o[P].add(d),o[R].add(d),o[C].add(d),c[P].add(f),c[R].add(f),c[C].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){const C=y[P],N=C.start,z=C.count;for(let D=N,Y=N+z;D<Y;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new G,b=new G,A=new G,v=new G;function w(P){A.fromBufferAttribute(r,P),v.copy(A);const R=o[P];S.copy(R),S.sub(A.multiplyScalar(A.dot(R))).normalize(),b.crossVectors(v,R);const N=b.dot(c[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,N)}for(let P=0,R=i.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new G,s=new G,a=new G,o=new G,c=new G,l=new G,u=new G,p=new G;if(e)for(let h=0,g=e.count;h<g;h+=3){const _=e.getX(h+0),x=e.getX(h+1),d=e.getX(h+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,d),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,d),o.add(u),c.add(u),l.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(d,l.x,l.y,l.z)}else for(let h=0,g=n.count;h<g;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,p=o.normalized,h=new l.constructor(c.length*u);let g=0,_=0;for(let x=0,d=c.length;x<d;x++){o.isInterleavedBufferAttribute?g=c[x]*o.data.stride+o.offset:g=c[x]*u;for(let f=0;f<u;f++)h[_++]=l[g++]}return new Wn(h,u,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $t,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);n.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,p=l.length;u<p;u++){const h=l[u],g=e(h,i);c.push(g)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){const g=l[p];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(n))}const s=e.morphAttributes;for(const l in s){const u=[],p=s[l];for(let h=0,g=p.length;h<g;h++)u.push(p[h].clone(n));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ff=new G,QS=new G,JS=new et;class _r{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ff.subVectors(i,n).cross(QS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(ff),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||JS.getNormalMatrix(e),r=this.coplanarPoint(ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let jS=0;class Hr extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=so,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=N_,this.blendDst=U_,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vu,this.stencilZFail=Vu,this.stencilZPass=Vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _r().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Yi=new G,hf=new G,ml=new G,gl=new G;class bp{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,n),Yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){hf.copy(e).add(n).multiplyScalar(.5),ml.copy(n).sub(e).normalize(),gl.copy(this.origin).sub(hf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),c=-gl.dot(ml),l=gl.lengthSq(),u=Math.abs(1-a*a);let p,h,g,_;if(u>0)if(p=a*c-o,h=a*o-c,_=s*u,p>=0)if(h>=-_)if(h<=_){const x=1/u;p*=x,h*=x,g=p*(p+a*h+2*o)+h*(a*p+h+2*c)+l}else h=s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*c)+l;else h<=-_?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-c),s),g=-p*p+h*(h+2*c)+l):h<=_?(p=0,h=Math.min(Math.max(-s,-c),s),g=h*(h+2*c)+l):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-c),s),g=-p*p+h*(h+2*c)+l);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),g=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(hf).addScaledVector(ml,h),g}intersectSphere(e,n){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);const i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,g=e.z-a.z,_=n.x-a.x,x=n.y-a.y,d=n.z-a.z,f=i.x-a.x,m=i.y-a.y,y=i.z-a.z,S=Math.abs(c),b=Math.abs(l),A=Math.abs(u);let v,w,P,R,C,N,z,D,Y,re,H,W;if(S>=b&&S>=A?(P=c,N=p,Y=_,W=f,c>=0?(v=l,w=u,R=h,C=g,z=x,D=d,re=m,H=y):(v=u,w=l,R=g,C=h,z=d,D=x,re=y,H=m)):b>=A?(P=l,N=h,Y=x,W=m,l>=0?(v=u,w=c,R=g,C=p,z=d,D=_,re=y,H=f):(v=c,w=u,R=p,C=g,z=_,D=d,re=f,H=y)):(P=u,N=g,Y=d,W=y,u>=0?(v=c,w=l,R=p,C=h,z=_,D=x,re=f,H=m):(v=l,w=c,R=h,C=p,z=x,D=_,re=m,H=f)),P===0)return null;const B=v/P,X=w/P,j=1/P,he=R-B*N,Ae=C-X*N,se=z-B*Y,xe=D-X*Y,de=re-B*W,k=H-X*W,te=de*xe-k*se,Se=he*k-Ae*de,$e=se*Ae-xe*he;if(r){if(te<0||Se<0||$e<0)return null}else if((te<0||Se<0||$e<0)&&(te>0||Se>0||$e>0))return null;const Ce=te+Se+$e;if(Ce===0)return null;const Ve=j*(te*N+Se*Y+$e*W);return(Ce>0?Ve<0:Ve>0)?null:this.at(Ve/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt extends Hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=cp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const g0=new St,qr=new bp,vl=new ms,v0=new G,_l=new G,xl=new G,yl=new G,df=new G,Ml=new G,_0=new G,Sl=new G;class ze extends Bt{constructor(e=new $t,n=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ml.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],p=s[c];u!==0&&(df.fromBufferAttribute(p,e),a?Ml.addScaledVector(df,u):Ml.addScaledVector(df.sub(n),u))}n.add(Ml)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vl.copy(i.boundingSphere),vl.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(vl.containsPoint(qr.origin)===!1&&(qr.intersectSphere(vl,v0)===null||qr.origin.distanceToSquared(v0)>(e.far-e.near)**2))&&(g0.copy(s).invert(),qr.copy(e.ray).applyMatrix4(g0),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,qr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const d=h[_],f=a[d.materialIndex],m=Math.max(d.start,g.start),y=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let S=m,b=y;S<b;S+=3){const A=o.getX(S),v=o.getX(S+1),w=o.getX(S+2);r=wl(this,f,e,i,l,u,p,A,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let d=_,f=x;d<f;d+=3){const m=o.getX(d),y=o.getX(d+1),S=o.getX(d+2);r=wl(this,a,e,i,l,u,p,m,y,S),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){const d=h[_],f=a[d.materialIndex],m=Math.max(d.start,g.start),y=Math.min(c.count,Math.min(d.start+d.count,g.start+g.count));for(let S=m,b=y;S<b;S+=3){const A=S,v=S+1,w=S+2;r=wl(this,f,e,i,l,u,p,A,v,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let d=_,f=x;d<f;d+=3){const m=d,y=d+1,S=d+2;r=wl(this,a,e,i,l,u,p,m,y,S),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}}function e1(t,e,n,i,r,s,a,o){let c;if(e.side===fn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===cs,o),c===null)return null;Sl.copy(o),Sl.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Sl);return l<n.near||l>n.far?null:{distance:l,point:Sl.clone(),object:t}}function wl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,_l),t.getVertexPosition(c,xl),t.getVertexPosition(l,yl);const u=e1(t,e,n,i,_l,xl,yl,_0);if(u){const p=new G;Si.getBarycoord(_0,_l,xl,yl,p),r&&(u.uv=Si.getInterpolatedAttribute(r,o,c,l,p,new qe)),s&&(u.uv1=Si.getInterpolatedAttribute(s,o,c,l,p,new qe)),a&&(u.normal=Si.getInterpolatedAttribute(a,o,c,l,p,new G),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new G,materialIndex:0};Si.getNormal(_l,xl,yl,h.normal),u.face=h,u.barycoord=p}return u}class J_ extends Sn{constructor(e=null,n=1,i=1,r,s,a,o,c,l=cn,u=cn,p,h){super(null,a,o,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class x0 extends Wn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new St,y0=new St,El=[],M0=new Br,t1=new St,Na=new ze,Ua=new ms;class ac extends ze{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new x0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,t1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Br),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rs),M0.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(M0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rs),Ua.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Ua)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),y0.multiplyMatrices(i,Rs),Na.matrixWorld=y0,Na.raycast(e,El);for(let a=0,o=El.length;a<o;a++){const c=El[a];c.instanceId=s,c.object=this,n.push(c)}El.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new x0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new J_(new Float32Array(r*this.count),r,this.count,xp,wi));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yr=new ms,n1=new qe(.5,.5),Tl=new G;class Co{constructor(e=new _r,n=new _r,i=new _r,r=new _r,s=new _r,a=new _r){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ei,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],g=s[7],_=s[8],x=s[9],d=s[10],f=s[11],m=s[12],y=s[13],S=s[14],b=s[15];if(r[0].setComponents(l-a,g-u,f-_,b-m).normalize(),r[1].setComponents(l+a,g+u,f+_,b+m).normalize(),r[2].setComponents(l+o,g+p,f+x,b+y).normalize(),r[3].setComponents(l-o,g-p,f-x,b-y).normalize(),i)r[4].setComponents(c,h,d,S).normalize(),r[5].setComponents(l-c,g-h,f-d,b-S).normalize();else if(r[4].setComponents(l-c,g-h,f-d,b-S).normalize(),n===Ei)r[5].setComponents(l+c,g+h,f+d,b+S).normalize();else if(n===Ro)r[5].setComponents(c,h,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);const n=n1.distanceTo(e.center);return Yr.radius=.7071067811865476+n,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const S0=new St;class Rp{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];S0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Co),i[r].setFromProjectionMatrix(S0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Co),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Rp().copy(this)}}class Cp extends Hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bc=new G,Hc=new G,w0=new St,Fa=new bp,Al=new ms,pf=new G,E0=new G;class Pp extends Bt{constructor(e=new $t,n=new Cp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Bc.fromBufferAttribute(n,r-1),Hc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Bc.distanceTo(Hc);e.setAttribute("lineDistance",new _t(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;w0.copy(r).invert(),Fa.copy(e.ray).applyMatrix4(w0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const g=Math.max(0,a.start),_=Math.min(u.count,a.start+a.count);for(let x=g,d=_-1;x<d;x+=l){const f=u.getX(x),m=u.getX(x+1),y=bl(this,e,Fa,c,f,m,x);y&&n.push(y)}if(this.isLineLoop){const x=u.getX(_-1),d=u.getX(g),f=bl(this,e,Fa,c,x,d,_-1);f&&n.push(f)}}else{const g=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let x=g,d=_-1;x<d;x+=l){const f=bl(this,e,Fa,c,x,x+1,x);f&&n.push(f)}if(this.isLineLoop){const x=bl(this,e,Fa,c,_-1,g,_-1);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function bl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(Bc.fromBufferAttribute(o,r),Hc.fromBufferAttribute(o,s),n.distanceSqToSegment(Bc,Hc,pf,E0)>i)return;pf.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(pf);if(!(l<e.near||l>e.far))return{distance:l,point:E0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const T0=new G,A0=new G;class i1 extends Pp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)T0.fromBufferAttribute(n,r),A0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+T0.distanceTo(A0);e.setAttribute("lineDistance",new _t(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class r1 extends Hr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const b0=new St,ld=new bp,Rl=new ms,Cl=new G;class s1 extends Bt{constructor(e=new $t,n=new r1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(r),Rl.radius+=s,e.ray.intersectsSphere(Rl)===!1)return;b0.copy(r).invert(),ld.copy(e.ray).applyMatrix4(b0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,p=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let _=h,x=g;_<x;_++){const d=l.getX(_);Cl.fromBufferAttribute(p,d),R0(Cl,d,c,r,e,n,this)}}else{const h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=h,x=g;_<x;_++)Cl.fromBufferAttribute(p,_),R0(Cl,_,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function R0(t,e,n,i,r,s,a){const o=ld.distanceSqToPoint(t);if(o<n){const c=new G;ld.closestPointToPoint(t,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class j_ extends Sn{constructor(e=[],n=la,i,r,s,a,o,c,l,u){super(e,n,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class a1 extends Sn{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ua extends Sn{constructor(e,n,i=zi,r,s,a,o=cn,c=cn,l,u=Fr,p=1){if(u!==Fr&&u!==Tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:p};super(h,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ep(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ex extends ua{constructor(e,n=zi,i=la,r,s,a=cn,o=cn,c,l=Fr){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,n,i,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tx extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xt extends $t{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],p=[];let h=0,g=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2));function _(x,d,f,m,y,S,b,A,v,w,P){const R=S/v,C=b/w,N=S/2,z=b/2,D=A/2,Y=v+1,re=w+1;let H=0,W=0;const B=new G;for(let X=0;X<re;X++){const j=X*C-z;for(let he=0;he<Y;he++){const Ae=he*R-N;B[x]=Ae*m,B[d]=j*y,B[f]=D,l.push(B.x,B.y,B.z),B[x]=0,B[d]=0,B[f]=A>0?1:-1,u.push(B.x,B.y,B.z),p.push(he/v),p.push(1-X/w),H+=1}}for(let X=0;X<w;X++)for(let j=0;j<v;j++){const he=h+j+Y*X,Ae=h+j+Y*(X+1),se=h+(j+1)+Y*(X+1),xe=h+(j+1)+Y*X;c.push(he,Ae,xe),c.push(Ae,se,xe),W+=6}o.addGroup(g,W,P),g+=W,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Po extends $t{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],u=n/2,p=Math.PI/2*e,h=n,g=2*p+h,_=i*2+s,x=r+1,d=new G,f=new G;for(let m=0;m<=_;m++){let y=0,S=0,b=0,A=0;if(m<=i){const P=m/i,R=P*Math.PI/2;S=-u-e*Math.cos(R),b=e*Math.sin(R),A=-e*Math.cos(R),y=P*p}else if(m<=i+s){const P=(m-i)/s;S=-u+P*n,b=e,A=0,y=p+P*h}else{const P=(m-i-s)/i,R=P*Math.PI/2;S=u+e*Math.sin(R),b=e*Math.cos(R),A=e*Math.sin(R),y=p+h+P*p}const v=Math.max(0,Math.min(1,y/g));let w=0;m===0?w=.5/r:m===_&&(w=-.5/r);for(let P=0;P<=r;P++){const R=P/r,C=R*Math.PI*2,N=Math.sin(C),z=Math.cos(C);f.x=-b*z,f.y=S,f.z=b*N,o.push(f.x,f.y,f.z),d.set(-b*z,A,b*N),d.normalize(),c.push(d.x,d.y,d.z),l.push(R+w,v)}if(m>0){const P=(m-1)*x;for(let R=0;R<r;R++){const C=P+R,N=P+R+1,z=m*x+R,D=m*x+R+1;a.push(C,N,z),a.push(N,D,z)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Lo extends $t{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],c=[],l=new G,u=new qe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){const g=i+p/n*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rn extends $t{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],p=[],h=[],g=[];let _=0;const x=[],d=i/2;let f=0;m(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(g,2));function m(){const S=new G,b=new G;let A=0;const v=(n-e)/i;for(let w=0;w<=s;w++){const P=[],R=w/s,C=R*(n-e)+e;for(let N=0;N<=r;N++){const z=N/r,D=z*c+o,Y=Math.sin(D),re=Math.cos(D);b.x=C*Y,b.y=-R*i+d,b.z=C*re,p.push(b.x,b.y,b.z),S.set(Y,v,re).normalize(),h.push(S.x,S.y,S.z),g.push(z,1-R),P.push(_++)}x.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const R=x[P][w],C=x[P+1][w],N=x[P+1][w+1],z=x[P][w+1];(e>0||P!==0)&&(u.push(R,C,z),A+=3),(n>0||P!==s-1)&&(u.push(C,N,z),A+=3)}l.addGroup(f,A,0),f+=A}function y(S){const b=_,A=new qe,v=new G;let w=0;const P=S===!0?e:n,R=S===!0?1:-1;for(let N=1;N<=r;N++)p.push(0,d*R,0),h.push(0,R,0),g.push(.5,.5),_++;const C=_;for(let N=0;N<=r;N++){const D=N/r*c+o,Y=Math.cos(D),re=Math.sin(D);v.x=P*re,v.y=d*R,v.z=P*Y,p.push(v.x,v.y,v.z),h.push(0,R,0),A.x=Y*.5+.5,A.y=re*.5*R+.5,g.push(A.x,A.y),_++}for(let N=0;N<r;N++){const z=b+N,D=C+N;S===!0?u.push(D,D+1,z):u.push(D+1,D,z),w+=3}l.addGroup(f,w,S===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lp extends rn{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Lp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class is extends $t{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,p=e/o,h=n/c,g=[],_=[],x=[],d=[];for(let f=0;f<u;f++){const m=f*h-a;for(let y=0;y<l;y++){const S=y*p-s;_.push(S,-m,0),x.push(0,0,1),d.push(y/o),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let m=0;m<o;m++){const y=m+l*f,S=m+l*(f+1),b=m+1+l*(f+1),A=m+1+l*f;g.push(y,S,A),g.push(S,b,A)}this.setIndex(g),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.widthSegments,e.heightSegments)}}class Do extends $t{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let p=e;const h=(n-e)/r,g=new G,_=new qe;for(let x=0;x<=r;x++){for(let d=0;d<=i;d++){const f=s+d/i*a;g.x=p*Math.cos(f),g.y=p*Math.sin(f),c.push(g.x,g.y,g.z),l.push(0,0,1),_.x=(g.x/n+1)/2,_.y=(g.y/n+1)/2,u.push(_.x,_.y)}p+=h}for(let x=0;x<r;x++){const d=x*(i+1);for(let f=0;f<i;f++){const m=f+d,y=m,S=m+i+1,b=m+i+2,A=m+1;o.push(y,S,A),o.push(S,b,A)}}this.setIndex(o),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ai extends $t{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const u=[],p=new G,h=new G,g=[],_=[],x=[],d=[];for(let f=0;f<=i;f++){const m=[],y=f/i,S=a+y*o,b=e*Math.cos(S),A=Math.sqrt(e*e-b*b);let v=0;f===0&&a===0?v=.5/n:f===i&&c===Math.PI&&(v=-.5/n);for(let w=0;w<=n;w++){const P=w/n,R=r+P*s;p.x=-A*Math.cos(R),p.y=b,p.z=A*Math.sin(R),_.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),d.push(P+v,1-y),m.push(l++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const y=u[f][m+1],S=u[f][m],b=u[f+1][m],A=u[f+1][m+1];(f!==0||a>0)&&g.push(y,S,A),(f!==i-1||c<Math.PI)&&g.push(S,b,A)}this.setIndex(g),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dp extends $t{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],u=[],p=[],h=new G,g=new G,_=new G;for(let x=0;x<=i;x++){const d=a+x/i*o;for(let f=0;f<=r;f++){const m=f/r*s;g.x=(e+n*Math.cos(d))*Math.cos(m),g.y=(e+n*Math.cos(d))*Math.sin(m),g.z=n*Math.sin(d),l.push(g.x,g.y,g.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),_.subVectors(g,h).normalize(),u.push(_.x,_.y,_.z),p.push(f/r),p.push(x/i)}}for(let x=1;x<=i;x++)for(let d=1;d<=r;d++){const f=(r+1)*x+d-1,m=(r+1)*(x-1)+d-1,y=(r+1)*(x-1)+d,S=(r+1)*x+d;c.push(f,m,S),c.push(m,y,S)}this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function fa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(C0(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(C0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function bn(t){const e={};for(let n=0;n<t.length;n++){const i=fa(t[n]);for(const r in i)e[r]=i[r]}return e}function C0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function o1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function nx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Io={clone:fa,merge:bn};var l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends Hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=c1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=o1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ix extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wt extends Hr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class u1 extends Hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=cp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class f1 extends Hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class h1 extends Hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ou extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class rx extends ou{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const mf=new St,P0=new G,L0=new G;class Ip{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;P0.setFromMatrixPosition(e.matrixWorld),n.position.copy(P0),L0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(L0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ro||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pl=new G,Ll=new ps,Ci=new G;class sx extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Pl,Ll,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pr=new G,D0=new qe,I0=new qe;class zn extends sx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=kc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kc*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,n){return this.getViewBounds(e,D0,I0),n.subVectors(I0,D0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class d1 extends Ip{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=kc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class p1 extends ou{constructor(e,n,i=0,r=Math.PI/3,s=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new d1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class m1 extends Ip{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class ga extends ou{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new m1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Np extends sx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class g1 extends Ip{constructor(){super(new Np(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cd extends ou{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new g1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cs=-90,Ps=1;class ud extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(Cs,Ps,e,n);r.layers=this.layers,this.add(r);const s=new zn(Cs,Ps,e,n);s.layers=this.layers,this.add(s);const a=new zn(Cs,Ps,e,n);a.layers=this.layers,this.add(a);const o=new zn(Cs,Ps,e,n);o.layers=this.layers,this.add(o);const c=new zn(Cs,Ps,e,n);c.layers=this.layers,this.add(c);const l=new zn(Cs,Ps,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(const l of n)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(p,h,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class v1 extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class _1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=x1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function x1(){this._document.hidden===!1&&this.reset()}function N0(t,e,n,i){const r=y1(i);switch(n){case H_:return t*e;case xp:return t*e/r.components*r.byteLength;case yp:return t*e/r.components*r.byteLength;case us:return t*e*2/r.components*r.byteLength;case Mp:return t*e*2/r.components*r.byteLength;case G_:return t*e*3/r.components*r.byteLength;case Ni:return t*e*4/r.components*r.byteLength;case Sp:return t*e*4/r.components*r.byteLength;case tc:case nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ic:case rc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Uh:return Math.max(t,16)*Math.max(e,8)/4;case Dh:case Nh:return Math.max(t,8)*Math.max(e,8)/2;case Fh:case Oh:case kh:case Bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zh:case Ic:case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ed:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case td:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case nd:case id:case rd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case sd:case ad:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Nc:case od:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function y1(t){switch(t){case Qn:case O_:return{byteLength:1,components:1};case bo:case z_:case Pn:return{byteLength:2,components:1};case vp:case _p:return{byteLength:2,components:4};case zi:case gp:case wi:return{byteLength:4,components:1};case k_:case B_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ax(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function M1(t){const e=new WeakMap;function n(o,c){const l=o.array,u=o.usage,p=l.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,l,u),o.onUploadCallback();let g;if(l instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=t.SHORT;else if(l instanceof Uint32Array)g=t.UNSIGNED_INT;else if(l instanceof Int32Array)g=t.INT;else if(l instanceof Int8Array)g=t.BYTE;else if(l instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){const u=c.array,p=c.updateRanges;if(t.bindBuffer(l,o),p.length===0)t.bufferSubData(l,0,u);else{p.sort((g,_)=>g.start-_.start);let h=0;for(let g=1;g<p.length;g++){const _=p[h],x=p[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,p[h]=x)}p.length=h+1;for(let g=0,_=p.length;g<_;g++){const x=p[g];t.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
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
#endif`,P1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U1=`#ifdef USE_IRIDESCENCE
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
#endif`,F1=`#ifdef USE_BUMPMAP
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,X1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,q1=`vec3 transformedNormal = objectNormal;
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
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",J1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ew=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tw=`#ifdef USE_ENVMAP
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
#endif`,nw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ow=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lw=`#ifdef USE_GRADIENTMAP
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
}`,cw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hw=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,dw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_w=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,xw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ww=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Aw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lw=`#if defined( USE_POINTS_UV )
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
#endif`,Dw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ow=`#ifdef USE_MORPHTARGETS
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
#endif`,zw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ww=`#ifdef USE_NORMALMAP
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
#endif`,Xw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$w=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Qw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,sE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,aE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,oE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lE=`#ifdef USE_SKINNING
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
#endif`,cE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uE=`#ifdef USE_SKINNING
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
#endif`,fE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gE=`#ifdef USE_TRANSMISSION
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
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,yE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ME=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SE=`uniform sampler2D t2D;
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
}`,wE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bE=`#include <common>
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
}`,RE=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CE=`#define DISTANCE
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
}`,PE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,LE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IE=`uniform float scale;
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
}`,NE=`uniform vec3 diffuse;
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
}`,UE=`#include <common>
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
}`,FE=`uniform vec3 diffuse;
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
}`,OE=`#define LAMBERT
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
}`,zE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,kE=`#define MATCAP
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
}`,BE=`#define MATCAP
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
}`,HE=`#define NORMAL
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
}`,GE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VE=`#define PHONG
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
}`,WE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,XE=`#define STANDARD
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
}`,qE=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,YE=`#define TOON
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
}`,$E=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,KE=`uniform float size;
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
}`,ZE=`uniform vec3 diffuse;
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
}`,QE=`#include <common>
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
}`,JE=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,jE=`uniform float rotation;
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
}`,eT=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:S1,alphahash_pars_fragment:w1,alphamap_fragment:E1,alphamap_pars_fragment:T1,alphatest_fragment:A1,alphatest_pars_fragment:b1,aomap_fragment:R1,aomap_pars_fragment:C1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:D1,beginnormal_vertex:I1,bsdfs:N1,iridescence_fragment:U1,bumpmap_pars_fragment:F1,clipping_planes_fragment:O1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:k1,clipping_planes_vertex:B1,color_fragment:H1,color_pars_fragment:G1,color_pars_vertex:V1,color_vertex:W1,common:X1,defaultnormal_vertex:q1,displacementmap_pars_vertex:Y1,displacementmap_vertex:$1,emissivemap_fragment:K1,emissivemap_pars_fragment:Z1,colorspace_fragment:Q1,colorspace_pars_fragment:J1,envmap_fragment:j1,envmap_common_pars_fragment:ew,envmap_pars_fragment:tw,envmap_pars_vertex:nw,envmap_physical_pars_fragment:dw,envmap_vertex:iw,fog_vertex:rw,fog_pars_vertex:sw,fog_fragment:aw,fog_pars_fragment:ow,gradientmap_pars_fragment:lw,lightmap_pars_fragment:cw,lights_lambert_fragment:uw,lights_lambert_pars_fragment:fw,lights_pars_begin:hw,lights_toon_fragment:pw,lights_toon_pars_fragment:mw,lights_phong_fragment:gw,lights_phong_pars_fragment:vw,lights_physical_fragment:_w,lights_physical_pars_fragment:xw,lights_fragment_begin:yw,lights_fragment_maps:Mw,lights_fragment_end:Sw,lightprobes_pars_fragment:ww,logdepthbuf_fragment:Ew,logdepthbuf_pars_fragment:Tw,logdepthbuf_pars_vertex:Aw,logdepthbuf_vertex:bw,map_fragment:Rw,map_pars_fragment:Cw,map_particle_fragment:Pw,map_particle_pars_fragment:Lw,metalnessmap_fragment:Dw,metalnessmap_pars_fragment:Iw,morphinstance_vertex:Nw,morphcolor_vertex:Uw,morphnormal_vertex:Fw,morphtarget_pars_vertex:Ow,morphtarget_vertex:zw,normal_fragment_begin:kw,normal_fragment_maps:Bw,normal_pars_fragment:Hw,normal_pars_vertex:Gw,normal_vertex:Vw,normalmap_pars_fragment:Ww,clearcoat_normal_fragment_begin:Xw,clearcoat_normal_fragment_maps:qw,clearcoat_pars_fragment:Yw,iridescence_pars_fragment:$w,opaque_fragment:Kw,packing:Zw,premultiplied_alpha_fragment:Qw,project_vertex:Jw,dithering_fragment:jw,dithering_pars_fragment:eE,roughnessmap_fragment:tE,roughnessmap_pars_fragment:nE,shadowmap_pars_fragment:iE,shadowmap_pars_vertex:rE,shadowmap_vertex:sE,shadowmask_pars_fragment:aE,skinbase_vertex:oE,skinning_pars_vertex:lE,skinning_vertex:cE,skinnormal_vertex:uE,specularmap_fragment:fE,specularmap_pars_fragment:hE,tonemapping_fragment:dE,tonemapping_pars_fragment:pE,transmission_fragment:mE,transmission_pars_fragment:gE,uv_pars_fragment:vE,uv_pars_vertex:_E,uv_vertex:xE,worldpos_vertex:yE,background_vert:ME,background_frag:SE,backgroundCube_vert:wE,backgroundCube_frag:EE,cube_vert:TE,cube_frag:AE,depth_vert:bE,depth_frag:RE,distance_vert:CE,distance_frag:PE,equirect_vert:LE,equirect_frag:DE,linedashed_vert:IE,linedashed_frag:NE,meshbasic_vert:UE,meshbasic_frag:FE,meshlambert_vert:OE,meshlambert_frag:zE,meshmatcap_vert:kE,meshmatcap_frag:BE,meshnormal_vert:HE,meshnormal_frag:GE,meshphong_vert:VE,meshphong_frag:WE,meshphysical_vert:XE,meshphysical_frag:qE,meshtoon_vert:YE,meshtoon_frag:$E,points_vert:KE,points_frag:ZE,shadow_vert:QE,shadow_frag:JE,sprite_vert:jE,sprite_frag:eT},Ie={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Di={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ke(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Di.physical={uniforms:bn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Dl={r:0,b:0,g:0},tT=new St,ox=new et;ox.set(-1,0,0,0,1,0,0,0,1);function nT(t,e,n,i,r,s){const a=new Ke(0);let o=r===!0?0:1,c,l,u=null,p=0,h=null;function g(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const S=m.backgroundBlurriness>0;y=e.get(y,S)}return y}function _(m){let y=!1;const S=g(m);S===null?d(a,o):S&&S.isColor&&(d(S,1),y=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(m,y){const S=g(y);S&&S.isCubeTexture?(l===void 0&&(l=new ze(new Xt(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:fa(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tT.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ox),l.material.toneMapped=lt.getTransfer(S.colorSpace)!==Mt,(u!==S||p!==S.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=S,p=S.version,h=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ze(new is(2,2),new Mn({name:"BackgroundMaterial",uniforms:fa(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=lt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||p!==S.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=S,p=S.version,h=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function d(m,y){m.getRGB(Dl,nx(t)),n.buffers.color.setClear(Dl.r,Dl.g,Dl.b,y,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),o=y,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,d(a,o)},render:_,addToRenderList:x,dispose:f}}function iT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(C,N,z,D,Y){let re=!1;const H=p(C,D,z,N);s!==H&&(s=H,l(s.object)),re=g(C,D,z,Y),re&&_(C,D,z,Y),Y!==null&&e.update(Y,t.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,S(C,N,z,D),Y!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return t.createVertexArray()}function l(C){return t.bindVertexArray(C)}function u(C){return t.deleteVertexArray(C)}function p(C,N,z,D){const Y=D.wireframe===!0;let re=i[N.id];re===void 0&&(re={},i[N.id]=re);const H=C.isInstancedMesh===!0?C.id:0;let W=re[H];W===void 0&&(W={},re[H]=W);let B=W[z.id];B===void 0&&(B={},W[z.id]=B);let X=B[Y];return X===void 0&&(X=h(c()),B[Y]=X),X}function h(C){const N=[],z=[],D=[];for(let Y=0;Y<n;Y++)N[Y]=0,z[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:D,object:C,attributes:{},index:null}}function g(C,N,z,D){const Y=s.attributes,re=N.attributes;let H=0;const W=z.getAttributes();for(const B in W)if(W[B].location>=0){const j=Y[B];let he=re[B];if(he===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;H++}return s.attributesNum!==H||s.index!==D}function _(C,N,z,D){const Y={},re=N.attributes;let H=0;const W=z.getAttributes();for(const B in W)if(W[B].location>=0){let j=re[B];j===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));const he={};he.attribute=j,j&&j.data&&(he.data=j.data),Y[B]=he,H++}s.attributes=Y,s.attributesNum=H,s.index=D}function x(){const C=s.newAttributes;for(let N=0,z=C.length;N<z;N++)C[N]=0}function d(C){f(C,0)}function f(C,N){const z=s.newAttributes,D=s.enabledAttributes,Y=s.attributeDivisors;z[C]=1,D[C]===0&&(t.enableVertexAttribArray(C),D[C]=1),Y[C]!==N&&(t.vertexAttribDivisor(C,N),Y[C]=N)}function m(){const C=s.newAttributes,N=s.enabledAttributes;for(let z=0,D=N.length;z<D;z++)N[z]!==C[z]&&(t.disableVertexAttribArray(z),N[z]=0)}function y(C,N,z,D,Y,re,H){H===!0?t.vertexAttribIPointer(C,N,z,Y,re):t.vertexAttribPointer(C,N,z,D,Y,re)}function S(C,N,z,D){x();const Y=D.attributes,re=z.getAttributes(),H=N.defaultAttributeValues;for(const W in re){const B=re[W];if(B.location>=0){let X=Y[W];if(X===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const j=X.normalized,he=X.itemSize,Ae=e.get(X);if(Ae===void 0)continue;const se=Ae.buffer,xe=Ae.type,de=Ae.bytesPerElement,k=xe===t.INT||xe===t.UNSIGNED_INT||X.gpuType===gp;if(X.isInterleavedBufferAttribute){const te=X.data,Se=te.isInterleavedBuffer===!0?te.stride:te.itemSize,$e=X.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Ce=0;Ce<B.locationSize;Ce++)f(B.location+Ce,te.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ce=0;Ce<B.locationSize;Ce++)d(B.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,se);for(let Ce=0;Ce<B.locationSize;Ce++)y(B.location+Ce,he/B.locationSize,xe,j,Se*de,($e+he/B.locationSize*Ce)*de,k)}else{if(X.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)f(B.location+te,X.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let te=0;te<B.locationSize;te++)d(B.location+te);t.bindBuffer(t.ARRAY_BUFFER,se);for(let te=0;te<B.locationSize;te++)y(B.location+te,he/B.locationSize,xe,j,he*de,he/B.locationSize*te*de,k)}}else if(H!==void 0){const j=H[W];if(j!==void 0)switch(j.length){case 2:t.vertexAttrib2fv(B.location,j);break;case 3:t.vertexAttrib3fv(B.location,j);break;case 4:t.vertexAttrib4fv(B.location,j);break;default:t.vertexAttrib1fv(B.location,j)}}}}m()}function b(){P();for(const C in i){const N=i[C];for(const z in N){const D=N[z];for(const Y in D){const re=D[Y];for(const H in re)u(re[H].object),delete re[H];delete D[Y]}}delete i[C]}}function A(C){if(i[C.id]===void 0)return;const N=i[C.id];for(const z in N){const D=N[z];for(const Y in D){const re=D[Y];for(const H in re)u(re[H].object),delete re[H];delete D[Y]}}delete i[C.id]}function v(C){for(const N in i){const z=i[N];for(const D in z){const Y=z[D];if(Y[C.id]===void 0)continue;const re=Y[C.id];for(const H in re)u(re[H].object),delete re[H];delete Y[C.id]}}}function w(C){for(const N in i){const z=i[N],D=C.isInstancedMesh===!0?C.id:0,Y=z[D];if(Y!==void 0){for(const re in Y){const H=Y[re];for(const W in H)u(H[W].object),delete H[W];delete Y[re]}delete z[D],Object.keys(z).length===0&&delete i[N]}}}function P(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:m}}function rT(t,e,n){let i;function r(c){i=c}function s(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){u!==0&&(t.drawArraysInstanced(i,c,l,u),n.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let g=0;g<u;g++)h+=l[g];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ni&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Qn&&v!==wi&&!w&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:S,maxSamples:b,samples:A}}function aT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new _r,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const g=p.length!==0||h||i!==0||r;return r=h,i=p.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=u(p,h,0)},this.setState=function(p,h,g){const _=p.clippingPlanes,x=p.clipIntersection,d=p.clipShadows,f=t.get(p);if(!r||_===null||_.length===0||s&&!d)s?u(null):l();else{const m=s?0:i,y=m*4;let S=f.clippingState||null;c.value=S,S=u(_,h,y,g);for(let b=0;b!==y;++b)S[b]=n[b];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,g,_){const x=p!==null?p.length:0;let d=null;if(x!==0){if(d=c.value,_!==!0||d===null){const f=g+x*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(d===null||d.length<f)&&(d=new Float32Array(f));for(let y=0,S=g;y!==x;++y,S+=4)a.copy(p[y]).applyMatrix4(m,o),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}class Up extends Ln{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new j_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xt(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ns});s.uniforms.tEquirect.value=n;const a=new ze(r,s),o=n.minFilter;return n.minFilter===Er&&(n.minFilter=Bn),new ud(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const U0=256,oT=3,lT=20,lx=256,cx=16,cT=3,uT=new G,fT=new Ke;class No{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ud(1,10,null),this._boxMesh=new ze(new Xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=uT}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,h=c.autoClearColor,g=c.autoClearDepth,_=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(fT));const d=new ud(i,r,u);return d.position.copy(o),d.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=g,c.autoClearStencil=_,e.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=z0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(U0,DS(e))}_fromTexture(e,n){e.mapping===la||e.mapping===To?this._setSize(e.image.length===0?U0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=F0(e,!1,!1),i=Math.log2(e)-oT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=F0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===la||e.mapping===To?(this._cubemapMaterial===null&&(this._cubemapMaterial=z0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=O0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hT(),this._integrationMaterial=dT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/cx);for(let a=0;a<=i;a++){const o=No.lodToRoughness(a,i);if(a>i-cT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(lx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=pT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function F0(t,e,n){return new Up(t,{minFilter:Er,generateMipmaps:e,type:Pn,colorSpace:Fc,depthBuffer:n})}function Ho(t,e,n){return new Mn({name:t,uniforms:e,vertexShader:it.cube_vert,fragmentShader:n,side:fn,blending:ns,depthTest:!1,depthWrite:!1})}function hT(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dT(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pT(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function O0(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function z0(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,g=!1){return h==null?null:g?a(h):s(h)}function s(h){if(h&&h.isTexture){const g=h.mapping;if(g===Bu||g===Hu)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const x=new Up(_.height);return x.fromEquirectangularTexture(t,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,_=g===Bu||g===Hu,x=g===la||g===To;if(_||x){let d=n.get(h);const f=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new No(t)),d=_?i.fromEquirectangular(h,d):i.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),d.texture;if(d!==void 0)return d.texture;{const m=h.image;return _&&m&&m.height>0||x&&m&&c(m)?(i===null&&(i=new No(t)),d=_?i.fromEquirectangular(h):i.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,n.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function o(h,g){return g===Bu?h.mapping=la:g===Hu&&(h.mapping=To),h}function c(h){let g=0;const _=6;for(let x=0;x<_;x++)h[x]!==void 0&&g++;return g===_}function l(h){const g=h.target;g.removeEventListener("dispose",l);const _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function u(h){const g=h.target;g.removeEventListener("dispose",u);const _=n.get(g);_!==void 0&&(n.delete(g),_.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function gT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&sc("WebGLRenderer: "+i+" extension not supported."),r}}}function vT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const x=s.get(_);x&&(e.remove(x),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function l(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function u(_){const x=_.attributes;for(const d in x)e.update(x[d],t.ARRAY_BUFFER)}function p(_){const x=_.index,d=_.attributes.position;let f=0;if(d===void 0)return;const m=x!==null?x.array.length:d.array.length/3-1,y=d.count>=65535?Q_:Z_,S=new y(Math.ceil(m/3)*6,1),b=S.array;if(x!==null){const v=x.array;f=x.version;for(let w=0,P=0;w<m;w+=3){const R=v[w+0],C=v[w+1],N=v[w+2];b[P++]=R,b[P++]=C,b[P++]=C,b[P++]=N,b[P++]=N,b[P++]=R}}else{f=d.version;for(let v=0,w=0;v<m;v+=3){const P=v+0,R=v+1,C=v+2;b[w++]=P,b[w++]=R,b[w++]=R,b[w++]=C,b[w++]=C,b[w++]=P}}S.version=f;const A=s.get(_);A&&e.remove(A),s.set(_,S)}function h(_){const x=s.get(_);if(x){const d=_.index;d!==null&&x.version<d.version&&p(_)}else p(_);return s.get(_)}function g(){for(const _ in r){const x=r[_].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:g}}function _T(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,h){t.drawElements(i,h,s,p*a),n.update(h,i,1)}function l(p,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,p*a,g),n.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,g);let x=0;for(let d=0;d<g;d++)x+=h[d];n.update(x,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:vt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function yT(t,e,n){const i=new WeakMap,r=new Ft;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let R=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var g=R;h!==void 0&&h.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),d===!0&&(S=3);let b=o.attributes.position.count*S,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const v=new Float32Array(b*A*4*p),w=new Y_(v,b,A,p);w.type=wi,w.needsUpdate=!0;const P=S*4;for(let C=0;C<p;C++){const N=f[C],z=m[C],D=y[C],Y=b*A*4*C;for(let re=0;re<N.count;re++){const H=re*P;_===!0&&(r.fromBufferAttribute(N,re),v[Y+H+0]=r.x,v[Y+H+1]=r.y,v[Y+H+2]=r.z,v[Y+H+3]=0),x===!0&&(r.fromBufferAttribute(z,re),v[Y+H+4]=r.x,v[Y+H+5]=r.y,v[Y+H+6]=r.z,v[Y+H+7]=0),d===!0&&(r.fromBufferAttribute(D,re),v[Y+H+8]=r.x,v[Y+H+9]=r.y,v[Y+H+10]=r.z,v[Y+H+11]=D.itemSize===4?r.w:1)}}h={count:p,texture:w,size:new qe(b,A)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let d=0;d<l.length;d++)_+=l[d];const x=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(t,"morphTargetBaseInfluence",x),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function MT(t,e,n,i,r){let s=new WeakMap;function a(l){const u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return h}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}const ST={[up]:"LINEAR_TONE_MAPPING",[fp]:"REINHARD_TONE_MAPPING",[hp]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[pp]:"AGX_TONE_MAPPING",[mp]:"NEUTRAL_TONE_MAPPING",[dp]:"CUSTOM_TONE_MAPPING"};function wT(t,e,n,i,r,s){const a=new Ln(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const u=new $t;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const p=new ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,p),g=new Np(-1,1,1,-1,0,1);let _=null,x=null,d=!1,f,m=null,y=[],S=!1;this.setSize=function(b,A){a.setSize(b,A),o!==null&&o.setSize(b,A),c!==null&&c.setSize(b,A);for(let v=0;v<y.length;v++){const w=y[v];w.setSize&&w.setSize(b,A)}},this.setEffects=function(b){y=b,S=y.length>0&&y[0].isRenderPass===!0;const A=a.width,v=a.height;y.length>0&&o===null&&(o=new Ln(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(A,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new ua(A,v),s===!0&&(l.format=Tr,l.type=ca)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<y.length;P++){const R=y[P];R.setSize&&R.setSize(A,v),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,A){if(d||b.toneMapping===er&&y.length===0)return!1;if(m=A,A!==null){const v=A.width,w=A.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return S===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=er,!0},this.hasRenderPass=function(){return S},this.end=function(b,A){b.toneMapping=f,d=!0;let v=a,w=o;for(let P=0;P<y.length;P++){const R=y[P];R.enabled!==!1&&(R.render(b,w,v,A),R.needsSwap!==!1&&(v=w,w=w===o?c:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,p.defines={},lt.getTransfer(_)===Mt&&(p.defines.SRGB_TRANSFER="");const P=ST[x];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(m),b.render(h,g),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}const ux=new Sn,fx=new ua(1,1),hx=new ex(1),dx=new Y_,px=new BS,mx=new j_,k0=[],B0=[],H0=new Float32Array(16),G0=new Float32Array(9),V0=new Float32Array(4);function va(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=k0[r];if(s===void 0&&(s=new Float32Array(r),k0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function lu(t,e){let n=B0[e];n===void 0&&(n=new Int32Array(e),B0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function ET(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),Jt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),Jt(n,e)}}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),Jt(n,e)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;V0.set(i),t.uniformMatrix2fv(this.addr,!1,V0),Jt(n,i)}}function CT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;G0.set(i),t.uniformMatrix3fv(this.addr,!1,G0),Jt(n,i)}}function PT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Jt(n,e)}else{if(Qt(n,i))return;H0.set(i),t.uniformMatrix4fv(this.addr,!1,H0),Jt(n,i)}}function LT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),Jt(n,e)}}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),Jt(n,e)}}function NT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),Jt(n,e)}}function UT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),Jt(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),Jt(n,e)}}function zT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),Jt(n,e)}}function cu(t){return t.version===0&&(t.compareFunction=X_,t.needsUpdate=!0),t}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=cu(fx):s=ux,n.setTexture2D(e||s,r)}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||px,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=cu(hx):s=mx,n.setTextureCube(e||s,r)}function GT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||dx,r)}function VT(t){switch(t){case 5126:return ET;case 35664:return TT;case 35665:return AT;case 35666:return bT;case 35674:return RT;case 35675:return CT;case 35676:return PT;case 5124:case 35670:return LT;case 35667:case 35671:return DT;case 35668:case 35672:return IT;case 35669:case 35673:return NT;case 5125:return UT;case 36294:return FT;case 36295:return OT;case 36296:return zT;case 35678:case 36198:case 36298:case 36306:case 35682:return kT;case 35679:case 36299:case 36307:return BT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return GT}}function WT(t,e){t.uniform1fv(this.addr,e)}function XT(t,e){const n=va(e,this.size,2);t.uniform2fv(this.addr,n)}function qT(t,e){const n=va(e,this.size,3);t.uniform3fv(this.addr,n)}function YT(t,e){const n=va(e,this.size,4);t.uniform4fv(this.addr,n)}function $T(t,e){const n=va(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function KT(t,e){const n=va(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ZT(t,e){const n=va(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function QT(t,e){t.uniform1iv(this.addr,e)}function JT(t,e){t.uniform2iv(this.addr,e)}function jT(t,e){t.uniform3iv(this.addr,e)}function eA(t,e){t.uniform4iv(this.addr,e)}function tA(t,e){t.uniform1uiv(this.addr,e)}function nA(t,e){t.uniform2uiv(this.addr,e)}function iA(t,e){t.uniform3uiv(this.addr,e)}function rA(t,e){t.uniform4uiv(this.addr,e)}function sA(t,e,n){const i=this.cache,r=e.length,s=lu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=cu(fx):a=ux;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function aA(t,e,n){const i=this.cache,r=e.length,s=lu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||px,s[a])}function oA(t,e,n){const i=this.cache,r=e.length,s=lu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=cu(hx):a=mx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function lA(t,e,n){const i=this.cache,r=e.length,s=lu(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),Jt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||dx,s[a])}function cA(t){switch(t){case 5126:return WT;case 35664:return XT;case 35665:return qT;case 35666:return YT;case 35674:return $T;case 35675:return KT;case 35676:return ZT;case 5124:case 35670:return QT;case 35667:case 35671:return JT;case 35668:case 35672:return jT;case 35669:case 35673:return eA;case 5125:return tA;case 36294:return nA;case 36295:return iA;case 36296:return rA;case 35678:case 36198:case 36298:case 36306:case 35682:return sA;case 35679:case 36299:case 36307:return aA;case 35680:case 36300:case 36308:case 36293:return oA;case 36289:case 36303:case 36311:case 36292:return lA}}class uA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VT(n.type)}}class fA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cA(n.type)}}class hA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const gf=/(\w+)(\])?(\[|\.)?/g;function W0(t,e){t.seq.push(e),t.map[e.id]=e}function dA(t,e,n){const i=t.name,r=i.length;for(gf.lastIndex=0;;){const s=gf.exec(i),a=gf.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){W0(n,l===void 0?new uA(o,t,e):new fA(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new hA(o),W0(n,p)),n=p}}}class oc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);dA(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function X0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const pA=37297;let mA=0;function gA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const q0=new et;function vA(t){lt._getMatrix(q0,lt.workingColorSpace,t);const e=`mat3( ${q0.elements.map(n=>n.toFixed(4))} )`;switch(lt.getTransfer(t)){case Oc:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Y0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+gA(t.getShaderSource(e),o)}else return s}function _A(t,e){const n=vA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const xA={[up]:"Linear",[fp]:"Reinhard",[hp]:"Cineon",[au]:"ACESFilmic",[pp]:"AgX",[mp]:"Neutral",[dp]:"Custom"};function yA(t,e){const n=xA[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Il=new G;function MA(){lt.getLuminanceCoefficients(Il);const t=Il.x.toFixed(4),e=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function wA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function EA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function qa(t){return t!==""}function $0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function K0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const TA=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(t){return t.replace(TA,AA)}function AA(t,e){const n=it[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(n)}const bA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(t){return t.replace(bA,RA)}function RA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Q0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const CA={[ro]:"SHADOWMAP_TYPE_PCF",[Xa]:"SHADOWMAP_TYPE_VSM"};function PA(t){return CA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const LA={[To]:"ENVMAP_MODE_REFRACTION"};function DA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":LA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const IA={[cp]:"ENVMAP_BLENDING_MULTIPLY",[mS]:"ENVMAP_BLENDING_MIX",[gS]:"ENVMAP_BLENDING_ADD"};function NA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":IA[t.combine]||"ENVMAP_BLENDING_NONE"}function UA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=PA(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=DA(n),p=NA(n),h=SA(n),g=wA(s),_=r.createProgram();let x,d,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qa).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(qa).join(`
`),d.length>0&&(d+=`
`)):(x=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),d=[Q0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==er?"#define TONE_MAPPING":"",n.toneMapping!==er?it.tonemapping_pars_fragment:"",n.toneMapping!==er?yA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,_A("linearToOutputTexel",n.outputColorSpace),MA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qa).join(`
`)),a=fd(a),a=$0(a,n),a=K0(a,n),o=fd(o),o=$0(o,n),o=K0(o,n),a=Z0(a),o=Z0(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",n.glslVersion===n0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===n0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const m=f+x+a,y=f+d+o,S=X0(r,r.VERTEX_SHADER,m),b=X0(r,r.FRAGMENT_SHADER,y);r.attachShader(_,S),r.attachShader(_,b),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(R){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(b)||"",D=C.trim(),Y=N.trim(),re=z.trim();let H=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,S,b);else{const B=Y0(r,S,"vertex"),X=Y0(r,b,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+B+`
`+X)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(Y===""||re==="")&&(W=!1);W&&(R.diagnostics={runnable:H,programLog:D,vertexShader:{log:Y,prefix:x},fragmentShader:{log:re,prefix:d}})}r.deleteShader(S),r.deleteShader(b),v=new oc(r,_),w=EA(r,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(_,pA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=b,this}let FA=0;class OA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new zA(e),n.set(e,i)),i}}class zA{constructor(e){this.id=FA++,this.code=e,this.usedTimes=0}}function kA(t){return t===us||t===Ic||t===Nc}function BA(t,e,n,i,r,s){const a=new $_,o=new OA,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function _(v,w,P,R,C,N){const z=R.fog,D=C.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,re=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||Y,re),W=h[v.type];let B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const X=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=X!==void 0?X.length:0;let he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let Ae,se,xe,de;if(W){const we=Di[W];Ae=we.vertexShader,se=we.fragmentShader}else{Ae=v.vertexShader,se=v.fragmentShader;const we=o.getVertexShaderStage(v),Xe=o.getFragmentShaderStage(v);o.update(v,we,Xe),xe=we.id,de=Xe.id}const k=t.getRenderTarget(),te=t.state.buffers.depth.getReversed(),Se=C.isInstancedMesh===!0,$e=C.isBatchedMesh===!0,Ce=!!v.map,Ve=!!v.matcap,Be=!!H,Oe=Be&&H.isPMREMTexture===!0,je=!!v.aoMap,dt=!!v.lightMap,Ge=!!v.bumpMap&&v.wireframe===!1,at=!!v.normalMap,It=!!v.displacementMap,pt=!!v.emissiveMap,At=!!v.metalnessMap,bt=!!v.roughnessMap,rt=v.anisotropy>0,F=v.clearcoat>0,tt=v.diffuseRoughness>0,Ye=v.dispersion>0,$=v.retroreflectivity>0,ee=v.iridescence>0,ge=v.sheen>0,ue=v.transmission>0,me=rt&&!!v.anisotropyMap,T=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,O=F&&!!v.clearcoatRoughnessMap,ce=tt&&!!v.diffuseRoughnessMap,ae=ee&&!!v.iridescenceMap,_e=ee&&!!v.iridescenceThicknessMap,pe=ge&&!!v.sheenColorMap,ne=ge&&!!v.sheenRoughnessMap,oe=!!v.specularMap,ye=!!v.specularColorMap,L=!!v.specularIntensityMap,J=ue&&!!v.transmissionMap,ie=ue&&!!v.thicknessMap,U=!!v.gradientMap,V=!!v.alphaMap,Z=v.alphaTest>0,fe=!!v.alphaHash,Me=!!v.extensions;let le=er;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(le=t.toneMapping);const Re=Oe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:Ae,fragmentShader:se,defines:v.defines,customVertexShaderID:xe,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:$e,batchingColor:$e&&C._colorsTexture!==null,instancing:Se,instancingColor:Se&&C.instanceColor!==null,instancingMorph:Se&&C.morphTexture!==null,outputColorSpace:k===null?t.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:Ve,envMap:Be,envMapMode:Be&&H.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Re.length-1:null,envMapSize:Oe?Re[0].width:null,aoMap:je,lightMap:dt,bumpMap:Ge,normalMap:at,displacementMap:It,emissiveMap:pt,normalMapObjectSpace:at&&v.normalMapType===xS,normalMapTangentSpace:at&&v.normalMapType===Uc,packedNormalMap:at&&v.normalMapType===Uc&&kA(v.normalMap.format),metalnessMap:At,roughnessMap:bt,anisotropy:rt,anisotropyMap:me,clearcoat:F,clearcoatMap:T,clearcoatNormalMap:M,clearcoatRoughnessMap:O,diffuseRoughness:tt,diffuseRoughnessMap:ce,dispersion:Ye,retroreflection:$,iridescence:ee,iridescenceMap:ae,iridescenceThicknessMap:_e,sheen:ge,sheenColorMap:pe,sheenRoughnessMap:ne,specularMap:oe,specularColorMap:ye,specularIntensityMap:L,transmission:ue,transmissionMap:J,thicknessMap:ie,gradientMap:U,opaque:v.transparent===!1&&v.blending===so&&v.alphaToCoverage===!1,alphaMap:V,alphaTest:Z,alphaHash:fe,combine:v.combine,mapUv:Ce&&g(v.map.channel),aoMapUv:je&&g(v.aoMap.channel),lightMapUv:dt&&g(v.lightMap.channel),bumpMapUv:Ge&&g(v.bumpMap.channel),normalMapUv:at&&g(v.normalMap.channel),displacementMapUv:It&&g(v.displacementMap.channel),emissiveMapUv:pt&&g(v.emissiveMap.channel),metalnessMapUv:At&&g(v.metalnessMap.channel),roughnessMapUv:bt&&g(v.roughnessMap.channel),anisotropyMapUv:me&&g(v.anisotropyMap.channel),clearcoatMapUv:T&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(v.sheenRoughnessMap.channel),specularMapUv:oe&&g(v.specularMap.channel),specularColorMapUv:ye&&g(v.specularColorMap.channel),specularIntensityMapUv:L&&g(v.specularIntensityMap.channel),transmissionMapUv:J&&g(v.transmissionMap.channel),thicknessMapUv:ie&&g(v.thicknessMap.channel),alphaMapUv:V&&g(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(at||rt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Ce||V),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&at===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:le,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:pt&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zn,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||$e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function x(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(d(w,v),f(w,v),w.push(t.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function d(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function f(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function m(v){const w=h[v.type];let P;if(w){const R=Di[w];P=Io.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new UA(t,w,v,r),l.push(P),u.set(w,P)),P}function S(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:m,acquireProgram:y,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:A}}function HA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function GA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function J0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function j0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,_,x,d,f){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:g,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:d,group:f},t[e]=m):(m.id=h.id,m.object=h,m.geometry=g,m.material=_,m.materialVariant=a(h),m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=d,m.group=f),e++,m}function c(h,g,_,x,d,f,m){m.reversedDepth===!0&&(d=-d);const y=o(h,g,_,x,d,f);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):n.push(y)}function l(h,g,_,x,d,f){const m=o(h,g,_,x,d,f);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function u(h,g){n.length>1&&n.sort(h||GA),i.length>1&&i.sort(g||J0),r.length>1&&r.sort(g||J0)}function p(){for(let h=e,g=t.length;h<g;h++){const _=t[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function VA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new j0,t.set(i,[a])):r>=s.length?(a=new j0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function WA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Ke};break;case"SpotLight":n={position:new G,direction:new G,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function XA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let qA=0;function YA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function $A(t){const e=new WA,n=XA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);const r=new G,s=new St,a=new St;function o(l){let u=0,p=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let g=0,_=0,x=0,d=0,f=0,m=0,y=0,S=0,b=0,A=0,v=0,w=0,P=0,R=0;l.sort(YA);for(let N=0,z=l.length;N<z;N++){const D=l[N],Y=D.color,re=D.intensity,H=D.distance;let W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===us?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=Y.r*re,p+=Y.g*re,h+=Y.b*re;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],re);R++}else if(D.isSunLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,j=n.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=W;const he=X.getViewportCount();for(let Ae=0;Ae<he;Ae++)i.sunShadowMatrix[x+Ae]=X.getMatrix(Ae),i.sunShadowCascade[x+Ae]=X._cascadeData[Ae];x+=he,_++}i.sun[g]=B,g++}else if(D.isDirectionalLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const X=D.shadow,j=n.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.directionalShadow[d]=j,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=D.shadow.matrix,b++}i.directional[d]=B,d++}else if(D.isSpotLight){const B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(Y).multiplyScalar(re),B.distance=H,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[m]=B;const X=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[m]=X.matrix,D.castShadow){const j=n.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,i.spotShadow[m]=j,i.spotShadowMap[m]=W,v++}m++}else if(D.isRectAreaLight){const B=e.get(D);B.color.copy(Y).multiplyScalar(re),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=B,y++}else if(D.isPointLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const X=D.shadow,j=n.get(D);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=W,i.pointShadowMatrix[f]=D.shadow.matrix,A++}i.point[f]=B,f++}else if(D.isHemisphereLight){const B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(re),B.groundColor.copy(D.groundColor).multiplyScalar(re),i.hemi[S]=B,S++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;const C=i.hash;(C.sunLength!==g||C.directionalLength!==d||C.pointLength!==f||C.spotLength!==m||C.rectAreaLength!==y||C.hemiLength!==S||C.numSunShadows!==_||C.numDirectionalShadows!==b||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==R)&&(i.sun.length=g,i.directional.length=d,i.spot.length=m,i.rectArea.length=y,i.point.length=f,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,C.sunLength=g,C.directionalLength=d,C.pointLength=f,C.spotLength=m,C.rectAreaLength=y,C.hemiLength=S,C.numSunShadows=_,C.numDirectionalShadows=b,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=R,i.version=qA++)}function c(l,u){let p=0,h=0,g=0,_=0,x=0,d=0;const f=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const S=l[m];if(S.isSunLight){const b=i.sun[p];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),p++}else if(S.isDirectionalLight){const b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),h++}else if(S.isSpotLight){const b=i.spot[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),_++}else if(S.isRectAreaLight){const b=i.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const b=i.point[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(f),g++}else if(S.isHemisphereLight){const b=i.hemi[d];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(f),d++}}}return{setup:o,setupView:c,state:i}}function eg(t){const e=new $A(t),n=[],i=[],r=[];function s(p){u.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function c(){e.setup(n),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(n,p)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function KA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new eg(t),e.set(r,[o])):s>=a.length?(o=new eg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const ZA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,JA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],jA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],tg=new St,Oa=new G,vf=new G;function e2(t,e,n){let i=new Co;const r=new qe,s=new qe,a=new Ft,o=new f1,c=new h1,l={},u=n.maxTextureSize,p={[cs]:fn,[fn]:cs,[Zn]:Zn},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:ZA,fragmentShader:QA}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const _=new $t;_.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ze(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let f=this.type;this.render=function(A,v,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;this.type===I_&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);const P=t.getRenderTarget(),R=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),N=t.state;N.setBlending(ns),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=f!==this.type;z&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=A.length;D<Y;D++){const re=A[D],H=re.shadow;if(H===void 0){Je("WebGLShadowMap:",re,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const W=H.getFrameExtents();r.multiply(W),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,H.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Xa){if(re.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ln(r.x,r.y,{format:us,type:Pn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),H.map.texture.name=re.name+".shadowMap",H.map.depthTexture=new ua(r.x,r.y,wi),H.map.depthTexture.name=re.name+".shadowMapDepth",H.map.depthTexture.format=Fr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn}else re.isPointLight?(H.map=new Up(r.x),H.map.depthTexture=new ex(r.x,zi)):(H.map=new Ln(r.x,r.y),H.map.depthTexture=new ua(r.x,r.y,zi)),H.map.depthTexture.name=re.name+".shadowMap",H.map.depthTexture.format=Fr,this.type===ro?(H.map.depthTexture.compareFunction=B?W_:V_,H.map.depthTexture.minFilter=Bn,H.map.depthTexture.magFilter=Bn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=cn,H.map.depthTexture.magFilter=cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();re.isPointLight!==!0&&H.updateMatrices(re,w);const j=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let he=0;he<X;he++){const Ae=H.getCamera(he);if(re.isPointLight){const se=H.camera,xe=H.matrix,de=re.distance||se.far;de!==se.far&&(se.far=de,se.updateProjectionMatrix()),Oa.setFromMatrixPosition(re.matrixWorld),se.position.copy(Oa),vf.copy(se.position),vf.add(JA[he]),se.up.copy(jA[he]),se.lookAt(vf),se.updateMatrixWorld(),xe.makeTranslation(-Oa.x,-Oa.y,-Oa.z),tg.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),H._frustum.setFromProjectionMatrix(tg,se.coordinateSystem,se.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,he),t.clear();else{he===0&&(t.setRenderTarget(H.map),t.clear());const se=H.getViewport(he);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),N.viewport(a)}i=H.getFrustum(he),S(v,w,Ae,re,j,this.type)}H.isPointLightShadow!==!0&&this.type===Xa&&m(H,w),H.needsUpdate=!1}f=this.type,d.needsUpdate=!1,t.setRenderTarget(P,R,C)};function m(A,v){const w=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ln(r.x,r.y,{format:us,type:Pn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(v,null,w,h,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(v,null,w,g,x,null)}function y(A,v,w,P){let R=null;const C=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?c:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=R.uuid,z=v.uuid;let D=l[N];D===void 0&&(D={},l[N]=D);let Y=D[z];Y===void 0&&(Y=R.clone(),D[z]=Y,v.addEventListener("dispose",b)),R=Y}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Xa?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=t.properties.get(R);N.light=w}return R}function S(A,v,w,P,R,C){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&C===Xa)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);const D=e.update(A),Y=A.material;if(Array.isArray(Y)){const re=D.groups;for(let H=0,W=re.length;H<W;H++){const B=re[H],X=Y[B.materialIndex];if(X&&X.visible){const j=y(A,X,P,C);A.onBeforeShadow(t,A,v,w,D,j,B),t.renderBufferDirect(w,null,D,j,A,B),A.onAfterShadow(t,A,v,w,D,j,B)}}}else if(Y.visible){const re=y(A,Y,P,C);A.onBeforeShadow(t,A,v,w,D,re,null),t.renderBufferDirect(w,null,D,re,A,null),A.onAfterShadow(t,A,v,w,D,re,null)}}const z=A.children;for(let D=0,Y=z.length;D<Y;D++)S(z[D],v,w,P,R,C)}function b(A){A.target.removeEventListener("dispose",b);for(const w in l){const P=l[w],R=A.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function t2(t,e){function n(){let L=!1;const J=new Ft;let ie=null;const U=new Ft(0,0,0,0);return{setMask:function(V){ie!==V&&!L&&(t.colorMask(V,V,V,V),ie=V)},setLocked:function(V){L=V},setClear:function(V,Z,fe,Me,le){le===!0&&(V*=Me,Z*=Me,fe*=Me),J.set(V,Z,fe,Me),U.equals(J)===!1&&(t.clearColor(V,Z,fe,Me),U.copy(J))},reset:function(){L=!1,ie=null,U.set(-1,0,0,0)}}}function i(){let L=!1,J=!1,ie=null,U=null,V=null;return{setReversed:function(Z){if(J!==Z){const fe=e.get("EXT_clip_control");Z?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),J=Z;const Me=V;V=null,this.setClear(Me)}},getReversed:function(){return J},setTest:function(Z){Z?te(t.DEPTH_TEST):Se(t.DEPTH_TEST)},setMask:function(Z){ie!==Z&&!L&&(t.depthMask(Z),ie=Z)},setFunc:function(Z){if(J&&(Z=PS[Z]),U!==Z){switch(Z){case Eh:t.depthFunc(t.NEVER);break;case Th:t.depthFunc(t.ALWAYS);break;case Ah:t.depthFunc(t.LESS);break;case Eo:t.depthFunc(t.LEQUAL);break;case bh:t.depthFunc(t.EQUAL);break;case Rh:t.depthFunc(t.GEQUAL);break;case Ch:t.depthFunc(t.GREATER);break;case Ph:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=Z}},setLocked:function(Z){L=Z},setClear:function(Z){V!==Z&&(V=Z,J&&(Z=1-Z),t.clearDepth(Z))},reset:function(){L=!1,ie=null,U=null,V=null,J=!1}}}function r(){let L=!1,J=null,ie=null,U=null,V=null,Z=null,fe=null,Me=null,le=null;return{setTest:function(Re){L||(Re?te(t.STENCIL_TEST):Se(t.STENCIL_TEST))},setMask:function(Re){J!==Re&&!L&&(t.stencilMask(Re),J=Re)},setFunc:function(Re,Ue,we){(ie!==Re||U!==Ue||V!==we)&&(t.stencilFunc(Re,Ue,we),ie=Re,U=Ue,V=we)},setOp:function(Re,Ue,we){(Z!==Re||fe!==Ue||Me!==we)&&(t.stencilOp(Re,Ue,we),Z=Re,fe=Ue,Me=we)},setLocked:function(Re){L=Re},setClear:function(Re){le!==Re&&(t.clearStencil(Re),le=Re)},reset:function(){L=!1,J=null,ie=null,U=null,V=null,Z=null,fe=null,Me=null,le=null}}}const s=new n,a=new i,o=new r;let c={};const l=new WeakMap;let u={},p={},h={},g=new WeakMap,_=[],x=null,d=!1,f=null,m=null,y=null,S=null,b=null,A=null,v=null,w=new Ke(0,0,0),P=0,R=!1,C=null,N=null,z=null,D=null,Y=null;const re=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,W=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=W>=2);let X=null,j={};const he=t.getParameter(t.SCISSOR_BOX),Ae=t.getParameter(t.VIEWPORT),se=new Ft().fromArray(he),xe=new Ft().fromArray(Ae);function de(L,J,ie,U){const V=new Uint8Array(4),Z=t.createTexture();t.bindTexture(L,Z),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let fe=0;fe<ie;fe++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(J,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,V):t.texImage2D(J+fe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,V);return Z}const k={};k[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),k[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),k[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(t.DEPTH_TEST),a.setFunc(Eo),Ge(!1),at(jm),te(t.CULL_FACE),je(ns);function te(L){u[L]!==!0&&(t.enable(L),u[L]=!0)}function Se(L){u[L]!==!1&&(t.disable(L),u[L]=!1)}function $e(L,J){return h[L]!==J?(t.bindFramebuffer(L,J),h[L]=J,L===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=J),L===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(L,J){let ie=_,U=!1;if(L){ie=g.get(J),ie===void 0&&(ie=[],g.set(J,ie));const V=L.textures;if(ie.length!==V.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let Z=0,fe=V.length;Z<fe;Z++)ie[Z]=t.COLOR_ATTACHMENT0+Z;ie.length=V.length,U=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,U=!0);U&&t.drawBuffers(ie)}function Ve(L){return x!==L?(t.useProgram(L),x=L,!0):!1}const Be={[Ns]:t.FUNC_ADD,[JM]:t.FUNC_SUBTRACT,[jM]:t.FUNC_REVERSE_SUBTRACT};Be[eS]=t.MIN,Be[tS]=t.MAX;const Oe={[nS]:t.ZERO,[iS]:t.ONE,[rS]:t.SRC_COLOR,[N_]:t.SRC_ALPHA,[uS]:t.SRC_ALPHA_SATURATE,[lS]:t.DST_COLOR,[aS]:t.DST_ALPHA,[sS]:t.ONE_MINUS_SRC_COLOR,[U_]:t.ONE_MINUS_SRC_ALPHA,[cS]:t.ONE_MINUS_DST_COLOR,[oS]:t.ONE_MINUS_DST_ALPHA,[fS]:t.CONSTANT_COLOR,[hS]:t.ONE_MINUS_CONSTANT_COLOR,[dS]:t.CONSTANT_ALPHA,[pS]:t.ONE_MINUS_CONSTANT_ALPHA};function je(L,J,ie,U,V,Z,fe,Me,le,Re){if(L===ns){d===!0&&(Se(t.BLEND),d=!1);return}if(d===!1&&(te(t.BLEND),d=!0),L!==QM){if(L!==f||Re!==R){if((m!==Ns||b!==Ns)&&(t.blendEquation(t.FUNC_ADD),m=Ns,b=Ns),Re)switch(L){case so:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Oi:t.blendFunc(t.ONE,t.ONE);break;case e0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case t0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:vt("WebGLState: Invalid blending: ",L);break}else switch(L){case so:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Oi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case e0:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t0:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",L);break}y=null,S=null,A=null,v=null,w.set(0,0,0),P=0,f=L,R=Re}return}V=V||J,Z=Z||ie,fe=fe||U,(J!==m||V!==b)&&(t.blendEquationSeparate(Be[J],Be[V]),m=J,b=V),(ie!==y||U!==S||Z!==A||fe!==v)&&(t.blendFuncSeparate(Oe[ie],Oe[U],Oe[Z],Oe[fe]),y=ie,S=U,A=Z,v=fe),(Me.equals(w)===!1||le!==P)&&(t.blendColor(Me.r,Me.g,Me.b,le),w.copy(Me),P=le),f=L,R=!1}function dt(L,J){L.side===Zn?Se(t.CULL_FACE):te(t.CULL_FACE);let ie=L.side===fn;J&&(ie=!ie),Ge(ie),L.blending===so&&L.transparent===!1?je(ns):je(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const U=L.stencilWrite;o.setTest(U),U&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),pt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(t.SAMPLE_ALPHA_TO_COVERAGE):Se(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(L){C!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),C=L)}function at(L){L!==KM?(te(t.CULL_FACE),L!==N&&(L===jm?t.cullFace(t.BACK):L===ZM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Se(t.CULL_FACE),N=L}function It(L){L!==z&&(H&&t.lineWidth(L),z=L)}function pt(L,J,ie){L?(te(t.POLYGON_OFFSET_FILL),(D!==J||Y!==ie)&&(D=J,Y=ie,a.getReversed()&&(J=-J,ie=-ie),t.polygonOffset(J,ie))):Se(t.POLYGON_OFFSET_FILL)}function At(L){L?te(t.SCISSOR_TEST):Se(t.SCISSOR_TEST)}function bt(L){L===void 0&&(L=t.TEXTURE0+re-1),X!==L&&(t.activeTexture(L),X=L)}function rt(L,J,ie){ie===void 0&&(X===null?ie=t.TEXTURE0+re-1:ie=X);let U=j[ie];U===void 0&&(U={type:void 0,texture:void 0},j[ie]=U),(U.type!==L||U.texture!==J)&&(X!==ie&&(t.activeTexture(ie),X=ie),t.bindTexture(L,J||k[L]),U.type=L,U.texture=J)}function F(){const L=j[X];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function tt(){try{t.compressedTexImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function Ye(){try{t.compressedTexImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function $(){try{t.texSubImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function ee(){try{t.texSubImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function ge(){try{t.compressedTexSubImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function ue(){try{t.compressedTexSubImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function me(){try{t.texStorage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function T(){try{t.texStorage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function M(){try{t.texImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function O(){try{t.texImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function ce(L){return p[L]!==void 0?p[L]:t.getParameter(L)}function ae(L,J){p[L]!==J&&(t.pixelStorei(L,J),p[L]=J)}function _e(L){se.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),se.copy(L))}function pe(L){xe.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function ne(L,J){let ie=l.get(J);ie===void 0&&(ie=new WeakMap,l.set(J,ie));let U=ie.get(L);U===void 0&&(U=t.getUniformBlockIndex(J,L.name),t.uniformBlockBinding(J,U,U),ie.set(L,U))}function oe(L,J,ie){const V=l.get(J).get(L);c[V]!==ie&&(t.bindBufferBase(t.UNIFORM_BUFFER,V,ie),c[V]=ie)}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},p={},X=null,j={},h={},c={},g=new WeakMap,_=[],x=null,d=!1,f=null,m=null,y=null,S=null,b=null,A=null,v=null,w=new Ke(0,0,0),P=0,R=!1,C=null,N=null,z=null,D=null,Y=null,se.set(0,0,t.canvas.width,t.canvas.height),xe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:te,disable:Se,bindFramebuffer:$e,drawBuffers:Ce,useProgram:Ve,setBlending:je,setMaterial:dt,setFlipSided:Ge,setCullFace:at,setLineWidth:It,setPolygonOffset:pt,setScissorTest:At,activeTexture:bt,bindTexture:rt,unbindTexture:F,compressedTexImage2D:tt,compressedTexImage3D:Ye,texImage2D:M,texImage3D:O,pixelStorei:ae,getParameter:ce,updateUBOMapping:ne,uniformBlockBinding:oe,texStorage2D:me,texStorage3D:T,texSubImage2D:$,texSubImage3D:ee,compressedTexSubImage2D:ge,compressedTexSubImage3D:ue,scissor:_e,viewport:pe,reset:ye}}function n2(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,u=new WeakMap,p=new Set;let h;const g=new WeakMap,_=new Set,x=new FinalizationRegistry(T=>_.delete(T));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,M){return d?new OffscreenCanvas(T,M):zc("canvas")}function m(T,M,O){let ce=1;const ae=me(T);if((ae.width>O||ae.height>O)&&(ce=O/Math.max(ae.width,ae.height)),ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const _e=Math.floor(ce*ae.width),pe=Math.floor(ce*ae.height);h===void 0&&(h=f(_e,pe));const ne=M?f(_e,pe):h;return ne.width=_e,ne.height=pe,ne.getContext("2d").drawImage(T,0,0,_e,pe),Je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+_e+"x"+pe+")."),ne}else return"data"in T&&Je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),T;return T}function y(T){return T.generateMipmaps}function S(T){t.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(T,M,O,ce,ae,_e=!1){if(T!==null){if(t[T]!==void 0)return t[T];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pe;ce&&(pe=e.get("EXT_texture_norm16"),pe||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=M;if(M===t.RED&&(O===t.FLOAT&&(ne=t.R32F),O===t.HALF_FLOAT&&(ne=t.R16F),O===t.UNSIGNED_BYTE&&(ne=t.R8),O===t.UNSIGNED_SHORT&&pe&&(ne=pe.R16_EXT),O===t.SHORT&&pe&&(ne=pe.R16_SNORM_EXT)),M===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.R8UI),O===t.UNSIGNED_SHORT&&(ne=t.R16UI),O===t.UNSIGNED_INT&&(ne=t.R32UI),O===t.BYTE&&(ne=t.R8I),O===t.SHORT&&(ne=t.R16I),O===t.INT&&(ne=t.R32I)),M===t.RG&&(O===t.FLOAT&&(ne=t.RG32F),O===t.HALF_FLOAT&&(ne=t.RG16F),O===t.UNSIGNED_BYTE&&(ne=t.RG8),O===t.UNSIGNED_SHORT&&pe&&(ne=pe.RG16_EXT),O===t.SHORT&&pe&&(ne=pe.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RG8UI),O===t.UNSIGNED_SHORT&&(ne=t.RG16UI),O===t.UNSIGNED_INT&&(ne=t.RG32UI),O===t.BYTE&&(ne=t.RG8I),O===t.SHORT&&(ne=t.RG16I),O===t.INT&&(ne=t.RG32I)),M===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),O===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),O===t.UNSIGNED_INT&&(ne=t.RGB32UI),O===t.BYTE&&(ne=t.RGB8I),O===t.SHORT&&(ne=t.RGB16I),O===t.INT&&(ne=t.RGB32I)),M===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),O===t.UNSIGNED_INT&&(ne=t.RGBA32UI),O===t.BYTE&&(ne=t.RGBA8I),O===t.SHORT&&(ne=t.RGBA16I),O===t.INT&&(ne=t.RGBA32I)),M===t.RGB&&(O===t.UNSIGNED_SHORT&&pe&&(ne=pe.RGB16_EXT),O===t.SHORT&&pe&&(ne=pe.RGB16_SNORM_EXT),O===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),M===t.RGBA){const oe=_e?Oc:lt.getTransfer(ae);O===t.FLOAT&&(ne=t.RGBA32F),O===t.HALF_FLOAT&&(ne=t.RGBA16F),O===t.UNSIGNED_BYTE&&(ne=oe===Mt?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT&&pe&&(ne=pe.RGBA16_EXT),O===t.SHORT&&pe&&(ne=pe.RGBA16_SNORM_EXT),O===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(T,M){let O;return T?M===null||M===zi||M===ca?O=t.DEPTH24_STENCIL8:M===wi?O=t.DEPTH32F_STENCIL8:M===bo&&(O=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===zi||M===ca?O=t.DEPTH_COMPONENT24:M===wi?O=t.DEPTH_COMPONENT32F:M===bo&&(O=t.DEPTH_COMPONENT16),O}function w(T,M){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==Bn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function P(T){const M=new WeakRef(T);i.get(T).__ref=M,_.add(M),x.register(T,M,M)}function R(T){const M=i.get(T).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function C(T){z(T.target)}function N(T){D(T.target)}function z(T){T.removeEventListener("dispose",C),R(T),re(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&p.delete(T)}function D(T){T.removeEventListener("dispose",N),R(T),W(T)}function Y(){for(const T of _){const M=T.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):z(M))}_.clear(),p.clear()}function re(T){const M=i.get(T);if(M.__webglInit===void 0)return;const O=T.source,ce=g.get(O);if(ce){const ae=ce[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&H(T),Object.keys(ce).length===0&&g.delete(O)}i.remove(T)}function H(T){const M=i.get(T);t.deleteTexture(M.__webglTexture);const O=T.source,ce=g.get(O);delete ce[M.__cacheKey],a.memory.textures--}function W(T){const M=i.get(T);M.__depthDisposeCallback&&M.__depthDisposeCallback();const O=T.depthTexture;if(O&&O.renderTarget===T&&z(O),T.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let _e=0;_e<M.__webglFramebuffer[ae].length;_e++)t.deleteFramebuffer(M.__webglFramebuffer[ae][_e]);else t.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)t.deleteFramebuffer(M.__webglFramebuffer[ae]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ce=T.textures;for(let ae=0,_e=ce.length;ae<_e;ae++){const pe=i.get(ce[ae]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(ce[ae])}i.remove(T)}let B=0;function X(){B=0}function j(){return B}function he(T){B=T}function Ae(){const T=B;return T>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,T}function se(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.mipmapsAutoUpdate),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function xe(T,M){const O=i.get(T);if(T.isVideoTexture&&ge(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const ce=T.image;if(ce===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(O,T,M);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+M)}function de(T,M){const O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){dt(O,T,M);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+M)}function k(T,M){const O=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){dt(O,T,M);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+M)}function te(T,M){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Ge(O,T,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+M)}const Se={[Ao]:t.REPEAT,[Ji]:t.CLAMP_TO_EDGE,[Lh]:t.MIRRORED_REPEAT},$e={[cn]:t.NEAREST,[vS]:t.NEAREST_MIPMAP_NEAREST,[ol]:t.NEAREST_MIPMAP_LINEAR,[Bn]:t.LINEAR,[Gu]:t.LINEAR_MIPMAP_NEAREST,[Er]:t.LINEAR_MIPMAP_LINEAR},Ce={[MS]:t.NEVER,[X_]:t.ALWAYS,[SS]:t.LESS,[V_]:t.LEQUAL,[wS]:t.EQUAL,[W_]:t.GEQUAL,[ES]:t.GREATER,[TS]:t.NOTEQUAL};function Ve(T,M){if(M.type===wi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Bn||M.magFilter===Gu||M.magFilter===ol||M.magFilter===Er||M.minFilter===Bn||M.minFilter===Gu||M.minFilter===ol||M.minFilter===Er)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(T,t.TEXTURE_WRAP_S,Se[M.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Se[M.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,Se[M.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,$e[M.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,$e[M.minFilter]),M.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===cn||M.minFilter!==ol&&M.minFilter!==Er||M.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Be(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",C),P(M));const ce=M.source;let ae=g.get(ce);ae===void 0&&(ae={},g.set(ce,ae));const _e=se(M);if(_e!==T.__cacheKey){ae[_e]===void 0&&(ae[_e]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ae[_e].usedTimes++;const pe=ae[T.__cacheKey];pe!==void 0&&(ae[T.__cacheKey].usedTimes--,pe.usedTimes===0&&H(M)),T.__cacheKey=_e,T.__webglTexture=ae[_e].texture}return O}function Oe(T,M,O){return Math.floor(Math.floor(T/O)/M)}function je(T,M,O,ce){const _e=T.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,O,ce,M.data);else{_e.sort((L,J)=>L.start-J.start);let pe=0;for(let L=1;L<_e.length;L++){const J=_e[pe],ie=_e[L],U=J.start+J.count,V=Oe(ie.start,M.width,4),Z=Oe(J.start,M.width,4);ie.start<=U+1&&V===Z&&Oe(ie.start+ie.count-1,M.width,4)===V?J.count=Math.max(J.count,ie.start+ie.count-J.start):(++pe,_e[pe]=ie)}_e.length=pe+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),oe=n.getParameter(t.UNPACK_SKIP_PIXELS),ye=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let L=0,J=_e.length;L<J;L++){const ie=_e[L],U=Math.floor(ie.start/4),V=Math.ceil(ie.count/4),Z=U%M.width,fe=Math.floor(U/M.width),Me=V,le=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe),n.texSubImage2D(t.TEXTURE_2D,0,Z,fe,Me,le,O,ce,M.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye)}}function dt(T,M,O){let ce=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=t.TEXTURE_3D);const ae=Be(T,M),_e=M.source;n.bindTexture(ce,T.__webglTexture,t.TEXTURE0+O);const pe=i.get(_e);if(_e.version!==pe.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const le=lt.getPrimaries(lt.workingColorSpace),Re=M.colorSpace===Mr?null:lt.getPrimaries(M.colorSpace),Ue=M.colorSpace===Mr||le===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let oe=m(M.image,!1,r.maxTextureSize);oe=ue(M,oe);const ye=s.convert(M.format,M.colorSpace),L=s.convert(M.type);let J=A(M.internalFormat,ye,L,M.normalized,M.colorSpace,M.isVideoTexture);Ve(ce,M);let ie;const U=M.mipmaps,V=M.isVideoTexture!==!0,Z=pe.__version===void 0||ae===!0,fe=_e.dataReady,Me=w(M,oe);if(M.isDepthTexture)J=v(M.format===Tr,M.type),Z&&(V?n.texStorage2D(t.TEXTURE_2D,1,J,oe.width,oe.height):n.texImage2D(t.TEXTURE_2D,0,J,oe.width,oe.height,0,ye,L,null));else if(M.isDataTexture)if(U.length>0){V&&Z&&n.texStorage2D(t.TEXTURE_2D,Me,J,U[0].width,U[0].height);for(let le=0,Re=U.length;le<Re;le++)ie=U[le],V?fe&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ie.width,ie.height,ye,L,ie.data):n.texImage2D(t.TEXTURE_2D,le,J,ie.width,ie.height,0,ye,L,ie.data);M.generateMipmaps=!1}else V?(Z&&n.texStorage2D(t.TEXTURE_2D,Me,J,oe.width,oe.height),fe&&je(M,oe,ye,L)):n.texImage2D(t.TEXTURE_2D,0,J,oe.width,oe.height,0,ye,L,oe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){V&&Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Me,J,U[0].width,U[0].height,oe.depth);for(let le=0,Re=U.length;le<Re;le++)if(ie=U[le],M.format!==Ni)if(ye!==null)if(V){if(fe)if(M.layerUpdates.size>0){const Ue=N0(ie.width,ie.height,M.format,M.type);for(const we of M.layerUpdates){const Xe=ie.data.subarray(we*Ue/ie.data.BYTES_PER_ELEMENT,(we+1)*Ue/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,we,ie.width,ie.height,1,ye,Xe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ie.width,ie.height,oe.depth,ye,ie.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,le,J,ie.width,ie.height,oe.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?fe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,le,0,0,0,ie.width,ie.height,oe.depth,ye,L,ie.data):n.texImage3D(t.TEXTURE_2D_ARRAY,le,J,ie.width,ie.height,oe.depth,0,ye,L,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{V&&Z&&n.texStorage2D(t.TEXTURE_2D,Me,J,U[0].width,U[0].height);for(let le=0,Re=U.length;le<Re;le++)ie=U[le],M.format!==Ni?ye!==null?V?fe&&n.compressedTexSubImage2D(t.TEXTURE_2D,le,0,0,ie.width,ie.height,ye,ie.data):n.compressedTexImage2D(t.TEXTURE_2D,le,J,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?fe&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ie.width,ie.height,ye,L,ie.data):n.texImage2D(t.TEXTURE_2D,le,J,ie.width,ie.height,0,ye,L,ie.data)}else if(M.isDataArrayTexture)if(V){if(Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Me,J,oe.width,oe.height,oe.depth),fe)if(M.layerUpdates.size>0){const le=N0(oe.width,oe.height,M.format,M.type);for(const Re of M.layerUpdates){const Ue=oe.data.subarray(Re*le/oe.data.BYTES_PER_ELEMENT,(Re+1)*le/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,oe.width,oe.height,1,ye,L,Ue)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,L,oe.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,J,oe.width,oe.height,oe.depth,0,ye,L,oe.data);else if(M.isData3DTexture)V?(Z&&n.texStorage3D(t.TEXTURE_3D,Me,J,oe.width,oe.height,oe.depth),fe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,L,oe.data)):n.texImage3D(t.TEXTURE_3D,0,J,oe.width,oe.height,oe.depth,0,ye,L,oe.data);else if(M.isFramebufferTexture){if(Z)if(V)n.texStorage2D(t.TEXTURE_2D,Me,J,oe.width,oe.height);else{let le=oe.width,Re=oe.height;for(let Ue=0;Ue<Me;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,J,le,Re,0,ye,L,null),le>>=1,Re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){const le=t.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),oe.parentNode!==le){le.appendChild(oe),p.add(M),le.onpaint=Re=>{const Ue=Re.changedElements;for(const we of p)Ue.includes(we.image)&&(we.needsUpdate=!0)},le.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,oe);else{const Ue=t.RGBA,we=t.RGBA,Xe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ue,we,Xe,oe)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(U.length>0){if(V&&Z){const le=me(U[0]);n.texStorage2D(t.TEXTURE_2D,Me,J,le.width,le.height)}for(let le=0,Re=U.length;le<Re;le++)ie=U[le],V?fe&&n.texSubImage2D(t.TEXTURE_2D,le,0,0,ye,L,ie):n.texImage2D(t.TEXTURE_2D,le,J,ye,L,ie);M.generateMipmaps=!1}else if(V){if(Z){const le=me(oe);n.texStorage2D(t.TEXTURE_2D,Me,J,le.width,le.height)}fe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,L,oe)}else n.texImage2D(t.TEXTURE_2D,0,J,ye,L,oe);y(M)&&M.mipmapsAutoUpdate===!0&&S(ce),pe.__version=_e.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ge(T,M,O){if(M.image.length!==6)return;const ce=Be(T,M),ae=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+O);const _e=i.get(ae);if(ae.version!==_e.__version||ce===!0){n.activeTexture(t.TEXTURE0+O);const pe=lt.getPrimaries(lt.workingColorSpace),ne=M.colorSpace===Mr?null:lt.getPrimaries(M.colorSpace),oe=M.colorSpace===Mr||pe===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const ye=M.isCompressedTexture||M.image[0].isCompressedTexture,L=M.image[0]&&M.image[0].isDataTexture,J=[];for(let we=0;we<6;we++)!ye&&!L?J[we]=m(M.image[we],!0,r.maxCubemapSize):J[we]=L?M.image[we].image:M.image[we],J[we]=ue(M,J[we]);const ie=J[0],U=s.convert(M.format,M.colorSpace),V=s.convert(M.type);let Z=A(M.internalFormat,U,V,M.normalized,M.colorSpace);const fe=M.isVideoTexture!==!0,Me=_e.__version===void 0||ce===!0,le=ae.dataReady;let Re=w(M,ie);Ve(t.TEXTURE_CUBE_MAP,M);let Ue;if(M.isDepthTexture){if(Z=v(M.format===Tr,M.type),Me)if(fe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Z,ie.width,ie.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,ie.width,ie.height,0,U,V,null)}else if(ye){fe&&Me&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Z,ie.width,ie.height);for(let we=0;we<6;we++){Ue=J[we].mipmaps;for(let Xe=0;Xe<Ue.length;Xe++){const nt=Ue[Xe];M.format!==Ni?U!==null?fe?le&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe,0,0,nt.width,nt.height,U,nt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe,Z,nt.width,nt.height,0,nt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe,0,0,nt.width,nt.height,U,V,nt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe,Z,nt.width,nt.height,0,U,V,nt.data)}}}else{if(Ue=M.mipmaps,fe&&Me){Ue.length>0&&Re++;const we=me(J[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,Z,we.width,we.height)}for(let we=0;we<6;we++)if(L){fe?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,J[we].width,J[we].height,U,V,J[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,J[we].width,J[we].height,0,U,V,J[we].data);for(let Xe=0;Xe<Ue.length;Xe++){const Pt=Ue[Xe].image[we].image;fe?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe+1,0,0,Pt.width,Pt.height,U,V,Pt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe+1,Z,Pt.width,Pt.height,0,U,V,Pt.data)}}else{fe?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,U,V,J[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,U,V,J[we]);for(let Xe=0;Xe<Ue.length;Xe++){const nt=Ue[Xe];fe?le&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe+1,0,0,U,V,nt.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,Xe+1,Z,U,V,nt.image[we])}}}y(M)&&M.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),_e.__version=ae.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function at(T,M,O,ce,ae,_e){const pe=s.convert(O.format,O.colorSpace),ne=s.convert(O.type),oe=A(O.internalFormat,pe,ne,O.normalized,O.colorSpace),ye=i.get(M),L=i.get(O);if(L.__renderTarget=M,!ye.__hasExternalTextures){const J=Math.max(1,M.width>>_e),ie=Math.max(1,M.height>>_e);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,_e,oe,J,ie,M.depth,0,pe,ne,null):n.texImage2D(ae,_e,oe,J,ie,0,pe,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,T),ee(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,ae,L.__webglTexture,0,$(M)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,ae,L.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function It(T,M,O){if(t.bindRenderbuffer(t.RENDERBUFFER,T),M.depthBuffer){const ce=M.depthTexture,ae=ce&&ce.isDepthTexture?ce.type:null,_e=v(M.stencilBuffer,ae),pe=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ee(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$(M),_e,M.width,M.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,$(M),_e,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,_e,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,T)}else{const ce=M.textures;for(let ae=0;ae<ce.length;ae++){const _e=ce[ae],pe=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),oe=A(_e.internalFormat,pe,ne,_e.normalized,_e.colorSpace);ee(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$(M),oe,M.width,M.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,$(M),oe,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,oe,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function pt(T,M,O){const ce=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(M.depthTexture);ae.__renderTarget=M;const _e=ce?M.depthTexture.image[0]:M.depthTexture.image;(!ae.__webglTexture||_e.width!==M.width||_e.height!==M.height)&&(_e.width=M.width,_e.height=M.height,M.depthTexture.needsUpdate=!0),ce?te(M.depthTexture,0):xe(M.depthTexture,0);const pe=ae.__webglTexture,ne=$(M),oe=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,ye=M.depthTexture.format===Tr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fr)ee(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,oe,pe,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ye,oe,pe,0);else if(M.depthTexture.format===Tr)ee(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,oe,pe,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ye,oe,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(T){const M=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const ce=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){const ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",ae)};ce.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ce}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let ce=0;ce<6;ce++)pt(M.__webglFramebuffer[ce],T,ce);else T.texture.mipmaps.length>0?pt(M.__webglFramebuffer[0],T,0):pt(M.__webglFramebuffer,T,0);else if(O){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=t.createRenderbuffer(),It(M.__webglDepthbuffer[ce],T,!1);else{const ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}}else if(T.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),It(M.__webglDepthbuffer,T,!1);else{const ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function bt(T,M,O){const ce=i.get(T);M!==void 0&&at(ce.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&At(T)}function rt(T){const M=T.texture,O=i.get(T),ce=i.get(M);T.addEventListener("dispose",N),P(T);const ae=T.textures,_e=T.isWebGLCubeRenderTarget===!0,pe=ae.length>1;if(pe||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=M.version,a.memory.textures++),_e){O.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0){O.__webglFramebuffer[ne]=[];for(let oe=0;oe<M.mipmaps.length;oe++)O.__webglFramebuffer[ne][oe]=t.createFramebuffer()}else O.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ne=0;ne<M.mipmaps.length;ne++)O.__webglFramebuffer[ne]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(pe)for(let ne=0,oe=ae.length;ne<oe;ne++){const ye=i.get(ae[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),a.memory.textures++)}if(T.samples>0&&ee(T)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const oe=ae[ne];O.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[ne]);const ye=s.convert(oe.format,oe.colorSpace),L=s.convert(oe.type),J=A(oe.internalFormat,ye,L,oe.normalized,oe.colorSpace,T.isXRRenderTarget===!0),ie=$(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,J,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,O.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),It(O.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,M);for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)at(O.__webglFramebuffer[ne][oe],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,oe);else at(O.__webglFramebuffer[ne],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);y(M)?S(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let ne=0,oe=ae.length;ne<oe;ne++){const ye=ae[ne],L=i.get(ye);let J=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,L.__webglTexture),Ve(J,ye),at(O.__webglFramebuffer,T,ye,t.COLOR_ATTACHMENT0+ne,J,0),y(ye)&&S(J)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ne=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,ce.__webglTexture),Ve(ne,M),M.mipmaps.length>0)for(let oe=0;oe<M.mipmaps.length;oe++)at(O.__webglFramebuffer[oe],T,M,t.COLOR_ATTACHMENT0,ne,oe);else at(O.__webglFramebuffer,T,M,t.COLOR_ATTACHMENT0,ne,0);y(M)?S(ne):M.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}T.depthBuffer&&At(T)}function F(T){const M=T.textures;for(let O=0,ce=M.length;O<ce;O++){const ae=M[O];if(y(ae)&&ae.mipmapsAutoUpdate===!0){const _e=b(T),pe=i.get(ae).__webglTexture;n.bindTexture(_e,pe),S(_e),n.unbindTexture()}}}const tt=[];function Ye(T){if(T.samples>0){if(ee(T)===!1){const M=T.textures,O=T.width,ce=T.height;let ae=t.COLOR_BUFFER_BIT;const _e=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(T),ne=M.length>1;if(ne)for(let ye=0;ye<M.length;ye++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ye=0;ye<M.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);const L=i.get(M[ye]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,L,0)}t.blitFramebuffer(0,0,O,ce,0,0,O,ce,ae,t.NEAREST),c===!0&&(tt.length=0,tt.push(t.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&tt.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<M.length;ye++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,pe.__webglColorRenderbuffer[ye]);const L=i.get(M[ye]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,L,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){const M=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function $(T){return Math.min(r.maxSamples,T.samples)}function ee(T){const M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(T){const M=a.render.frame;u.get(T)!==M&&(u.set(T,M),T.update())}function ue(T,M){const O=T.colorSpace,ce=T.format,ae=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Fc&&O!==Mr&&(lt.getTransfer(O)===Mt?(ce!==Ni||ae!==Qn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",O)),M}function me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Ae,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=xe,this.setTexture2DArray=de,this.setTexture3D=k,this.setTextureCube=te,this.rebindTextures=bt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ee,this.dispose=Y}function i2(t,e){function n(i,r=Mr){let s;const a=lt.getTransfer(r);if(i===Qn)return t.UNSIGNED_BYTE;if(i===vp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_p)return t.UNSIGNED_SHORT_5_5_5_1;if(i===k_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===B_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===O_)return t.BYTE;if(i===z_)return t.SHORT;if(i===bo)return t.UNSIGNED_SHORT;if(i===gp)return t.INT;if(i===zi)return t.UNSIGNED_INT;if(i===wi)return t.FLOAT;if(i===Pn)return t.HALF_FLOAT;if(i===H_)return t.ALPHA;if(i===G_)return t.RGB;if(i===Ni)return t.RGBA;if(i===Fr)return t.DEPTH_COMPONENT;if(i===Tr)return t.DEPTH_STENCIL;if(i===xp)return t.RED;if(i===yp)return t.RED_INTEGER;if(i===us)return t.RG;if(i===Mp)return t.RG_INTEGER;if(i===Sp)return t.RGBA_INTEGER;if(i===tc||i===nc||i===ic||i===rc)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Ih||i===Nh||i===Uh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===Oh||i===zh||i===kh||i===Bh||i===Ic||i===Hh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fh||i===Oh)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return s.COMPRESSED_R11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ic)return s.COMPRESSED_RG11_EAC;if(i===Hh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ed||i===td)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ed)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===td)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nd||i===id||i===rd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nd)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===id)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sd||i===ad||i===Nc||i===od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const r2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`;class a2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new tx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Mn({vertexShader:r2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ze(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o2 extends ds{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,p=null,h=null,g=null,_=null;const x=typeof XRWebGLBinding<"u",d=new a2,f={},m=n.getContextAttributes();let y=null,S=null;const b=[],A=[],v=new qe;let w=null,P=null;const R=new zn;R.viewport=new Ft;const C=new zn;C.viewport=new Ft;const N=[R,C],z=new v1;let D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let xe=b[se];return xe===void 0&&(xe=new Ju,b[se]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(se){let xe=b[se];return xe===void 0&&(xe=new Ju,b[se]=xe),xe.getGripSpace()},this.getHand=function(se){let xe=b[se];return xe===void 0&&(xe=new Ju,b[se]=xe),xe.getHandSpace()};function re(se){const xe=A.indexOf(se.inputSource);if(xe===-1)return;const de=b[xe];de!==void 0&&(de.update(se.inputSource,se.frame,l||a),de.dispatchEvent({type:se.type,data:se.inputSource}))}function H(){r.removeEventListener("select",re),r.removeEventListener("selectstart",re),r.removeEventListener("selectend",re),r.removeEventListener("squeeze",re),r.removeEventListener("squeezestart",re),r.removeEventListener("squeezeend",re),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",W);for(let se=0;se<b.length;se++){const xe=A[se];xe!==null&&(A[se]=null,b[se].disconnect(xe))}D=null,Y=null,d.reset();for(const se in f)delete f[se];if(e.setRenderTarget(y),g=null,h=null,p=null,r=null,S=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),P!==null){const se=P.camera;se.fov=P.fov,se.zoom=P.zoom,se.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",re),r.addEventListener("selectstart",re),r.addEventListener("selectend",re),r.addEventListener("squeeze",re),r.addEventListener("squeezestart",re),r.addEventListener("squeezeend",re),r.addEventListener("end",H),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,k=null,te=null;m.depth&&(te=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=m.stencil?Tr:Fr,k=m.stencil?ca:zi);const Se={colorFormat:n.RGBA8,depthFormat:te,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Se),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Ln(h.textureWidth,h.textureHeight,{format:Ni,type:Qn,depthTexture:new ua(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Ln(g.framebufferWidth,g.framebufferHeight,{format:Ni,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function W(se){for(let xe=0;xe<se.removed.length;xe++){const de=se.removed[xe],k=A.indexOf(de);k>=0&&(A[k]=null,b[k].disconnect(de))}for(let xe=0;xe<se.added.length;xe++){const de=se.added[xe];let k=A.indexOf(de);if(k===-1){for(let Se=0;Se<b.length;Se++)if(Se>=A.length){A.push(de),k=Se;break}else if(A[Se]===null){A[Se]=de,k=Se;break}if(k===-1)break}const te=b[k];te&&te.connect(de)}}function B(se,xe){xe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(xe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let xe=se.near,de=se.far;d.texture!==null&&(d.depthNear>0&&(xe=d.depthNear),d.depthFar>0&&(de=d.depthFar)),z.near=C.near=R.near=xe,z.far=C.far=R.far=de,(D!==z.near||Y!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),D=z.near,Y=z.far),z.layers.mask=se.layers.mask|6,R.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;const k=se.parent,te=z.cameras;B(z,k);for(let Se=0;Se<te.length;Se++)B(te[Se],k);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&se.isPerspectiveCamera&&(P={camera:se,fov:se.fov,zoom:se.zoom}),X(se,z,k)};function X(se,xe,de){de===null?se.matrix.copy(xe.matrixWorld):(se.matrix.copy(de.matrixWorld),se.matrix.invert(),se.matrix.multiply(xe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(xe.projectionMatrix),se.projectionMatrixInverse.copy(xe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=kc*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&g===null))return c},this.setFoveation=function(se){c=se,h!==null&&(h.fixedFoveation=se),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=se)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(z)},this.getCameraTexture=function(se){return f[se]};let j=null;function he(se,xe){if(u=xe.getViewerPose(l||a),_=xe,u!==null){const de=u.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let k=!1;de.length!==z.cameras.length&&(z.cameras.length=0,k=!0);for(let Ce=0;Ce<de.length;Ce++){const Ve=de[Ce];let Be=null;if(g!==null)Be=g.getViewport(Ve);else{const je=p.getViewSubImage(h,Ve);Be=je.viewport,Ce===0&&(e.setRenderTargetTextures(S,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(S))}let Oe=N[Ce];Oe===void 0&&(Oe=new zn,Oe.layers.enable(Ce),Oe.viewport=new Ft,N[Ce]=Oe),Oe.matrix.fromArray(Ve.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ve.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Be.x,Be.y,Be.width,Be.height),Ce===0&&(z.matrix.copy(Oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),k===!0&&z.cameras.push(Oe)}const te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=i.getBinding();const Ce=p.getDepthInformation(de[0]);Ce&&Ce.isValid&&Ce.texture&&d.init(Ce,r.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<de.length;Ce++){const Ve=de[Ce].camera;if(Ve){let Be=f[Ve];Be||(Be=new tx,f[Ve]=Be);const Oe=p.getCameraImage(Ve);Be.sourceTexture=Oe}}}}for(let de=0;de<b.length;de++){const k=A[de],te=b[de];k!==null&&te!==void 0&&te.update(k,xe,l||a)}j&&j(se,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),_=null}const Ae=new ax;Ae.setAnimationLoop(he),this.setAnimationLoop=function(se){j=se},this.dispose=function(){}}}const l2=new St,gx=new et;gx.set(-1,0,0,0,1,0,0,0,1);function c2(t,e){function n(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function i(d,f){f.color.getRGB(d.fogColor.value,nx(t)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function r(d,f,m,y,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(d,f):f.isMeshLambertMaterial?(s(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(d,f),p(d,f)):f.isMeshPhongMaterial?(s(d,f),u(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(d,f),h(d,f),f.isMeshPhysicalMaterial&&g(d,f,S)):f.isMeshMatcapMaterial?(s(d,f),_(d,f)):f.isMeshDepthMaterial?s(d,f):f.isMeshDistanceMaterial?(s(d,f),x(d,f)):f.isMeshNormalMaterial?s(d,f):f.isLineBasicMaterial?(a(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?c(d,f,m,y):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,n(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,n(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,n(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===fn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,n(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===fn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,n(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,n(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const m=e.get(f),y=m.envMap,S=m.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(gx),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,d.aoMapTransform))}function a(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,n(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,m,y){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*m,d.scale.value=y*.5,f.map&&(d.map.value=f.map,n(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,n(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,n(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,n(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function g(d,f,m){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===fn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,f){f.matcap&&(d.matcap.value=f.matcap)}function x(d,f){const m=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function u2(t,e,n,i){let r={},s={};function a(m,y){const S=y.program;i.uniformBlockBinding(m,S,r[m.id])}function o(m,y){let S=r[m.id];S===void 0&&(_(m),S=c(m),r[m.id]=S,m.addEventListener("dispose",d));const b=y.program;i.updateUBOMapping(m,b);const A=e.render.frame;s[m.id]!==A&&(l(m),s[m.id]=A)}function c(m){const y=t.createBuffer(),S=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,S,b),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function l(m){const y=r[m.id],S=m.uniforms,b=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let A=0,v=S.length;A<v;A++){const w=S[A];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)u(w[P],A,P,b);else u(w,A,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(m,y,S,b){if(h(m,y,S,b)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){const R=v[P],C=x(R,!0);p(R,m.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,y,S){typeof m=="number"||typeof m=="boolean"?y[S]=m:m.isMatrix3?(y[S]=m.elements[0],y[S+1]=m.elements[1],y[S+2]=m.elements[2],y[S+3]=0,y[S+4]=m.elements[3],y[S+5]=m.elements[4],y[S+6]=m.elements[5],y[S+7]=0,y[S+8]=m.elements[6],y[S+9]=m.elements[7],y[S+10]=m.elements[8],y[S+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-S),S):m.toArray(y,S)}function h(m,y,S,b){const A=m.value,v=y+"_"+S;if(Array.isArray(A)){b[v]===void 0&&(b[v]=[]);const w=b[v];let P=!1;for(let R=0;R<A.length;R++)g(A[R],w,R)===!0&&(P=!0);return P}return g(A,b,v)}function g(m,y,S){if(y[S]===void 0)return typeof m=="number"||typeof m=="boolean"?y[S]=m:ArrayBuffer.isView(m)?y[S]=m.slice():y[S]=m.clone(),!0;{const b=y[S];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return y[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function _(m){const y=m.uniforms;let S=0;const b=16;for(let v=0,w=y.length;v<w;v++){const P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,C=P.length;R<C;R++){const N=P[R],z=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(y[v])||Array.isArray(N.value);let Y=S;for(let H=0,W=z.length;H<W;H++){const B=z[H],X=x(B,D),j=S%b,he=j%X.boundary,Ae=j+he;S+=he,Ae!==0&&b-Ae<X.storage&&(S+=b-Ae),H===0&&(Y=S),S+=X.storage}const re=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new re((S-Y)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Y}}const A=S%b;return A>0&&(S+=b-A),m.__size=S,m.__cache={},this}function x(m,y){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(m){const y=m.target;y.removeEventListener("dispose",d),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:f}}const f2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function h2(){return Pi===null&&(Pi=new J_(f2,16,16,us,Pn),Pi.name="DFG_LUT",Pi.minFilter=Bn,Pi.magFilter=Bn,Pi.wrapS=Ji,Pi.wrapT=Ji,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class d2{constructor(e={}){const{canvas:n=RS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Qn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const x=g,d=new Set([Sp,Mp,yp]),f=new Set([Qn,zi,bo,ca,vp,_p]),m=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,A=null;const v=[],w=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let C=!1,N=null,z=null,D=null,Y=null;this._outputColorSpace=Kn;let re=0,H=0,W=null,B=-1,X=null;const j=new Ft,he=new Ft;let Ae=null;const se=new Ke(0);let xe=0,de=n.width,k=n.height,te=1,Se=null,$e=null;const Ce=new Ft(0,0,de,k),Ve=new Ft(0,0,de,k);let Be=!1;const Oe=new Co,je=new Rp;let dt=!1,Ge=!1;const at=new St,It=new G,pt=new Ft,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function rt(){return W===null?te:1}let F=i;function tt(E,I){return n.getContext(E,I)}let Ye,$,ee,ge,ue,me,T,M,O,ce,ae,_e,pe,ne,oe,ye,L,J,ie,U,V,Z,fe;try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lp}`),n.addEventListener("webglcontextlost",Re,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",we,!1),F===null){const I="webgl2";if(F=tt(I,E),F===null)throw tt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(E){throw n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",we,!1),vt("WebGLRenderer: "+E.message),E}function Me(){Ye=new gT(F),Ye.init(),V=new i2(F,Ye),$=new sT(F,Ye,e,V),ee=new t2(F,Ye),$.reversedDepthBuffer&&h&&ee.buffers.depth.setReversed(!0),z=F.createFramebuffer(),D=F.createFramebuffer(),Y=F.createFramebuffer(),ge=new xT(F),ue=new HA,me=new n2(F,Ye,ee,ue,$,V,ge),T=new mT(R),M=new M1(F),Z=new iT(F,M),O=new vT(F,M,ge,Z),ce=new MT(F,O,M,Z,ge),J=new yT(F,$,me),oe=new aT(ue),ae=new BA(R,T,Ye,$,Z,oe),_e=new c2(R,ue),pe=new VA,ne=new KA(Ye),L=new nT(R,T,ee,ce,_,c),ye=new e2(R,ce,$),fe=new u2(F,ge,$,ee),ie=new rT(F,Ye,ge),U=new _T(F,Ye,ge),ge.programs=ae.programs,R.capabilities=$,R.extensions=Ye,R.properties=ue,R.renderLists=pe,R.shadowMap=ye,R.state=ee,R.info=ge}x!==Qn&&(P=new wT(x,n.width,n.height,o,r,s));const le=new o2(R,F);this.xr=le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(E){E!==void 0&&(te=E,this.setSize(de,k,!1))},this.getSize=function(E){return E.set(de,k)},this.setSize=function(E,I,K=!0){if(le.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,k=I,n.width=Math.floor(E*te),n.height=Math.floor(I*te),K===!0&&(n.style.width=E+"px",n.style.height=I+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(de*te,k*te).floor()},this.setDrawingBufferSize=function(E,I,K){de=E,k=I,te=K,n.width=Math.floor(E*K),n.height=Math.floor(I*K),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(x===Qn){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Ce)},this.setViewport=function(E,I,K,q){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,I,K,q),ee.viewport(j.copy(Ce).multiplyScalar(rt()).round())},this.getScissor=function(E){return E.copy(Ve)},this.setScissor=function(E,I,K,q){E.isVector4?Ve.set(E.x,E.y,E.z,E.w):Ve.set(E,I,K,q),ee.scissor(he.copy(Ve).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){ee.setScissorTest(Be=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){$e=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,K=!0){let q=0;if(E){let Q=!1;if(W!==null){const Ee=W.texture.format;Q=d.has(Ee)}if(Q){const Ee=W.texture.type,Pe=f.has(Ee),be=L.getClearColor(),Le=L.getClearAlpha(),He=be.r,Ze=be.g,Qe=be.b;Pe?(m[0]=He,m[1]=Ze,m[2]=Qe,m[3]=Le,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=He,y[1]=Ze,y[2]=Qe,y[3]=Le,F.clearBufferiv(F.COLOR,0,y))}else q|=F.COLOR_BUFFER_BIT}I&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){n.removeEventListener("webglcontextlost",Re,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",we,!1),L.dispose(),pe.dispose(),ne.dispose(),me.dispose(),ue.dispose(),T.dispose(),ce.dispose(),O.dispose(),Z.dispose(),fe.dispose(),ae.dispose(),le.dispose(),le.removeEventListener("sessionstart",an),le.removeEventListener("sessionend",Tn),jt.stop()};function Re(E){E.preventDefault(),r0("WebGLRenderer: Context Lost."),C=!0}function Ue(){r0("WebGLRenderer: Context Restored."),C=!1;const E=ge.autoReset,I=ye.enabled,K=ye.autoUpdate,q=ye.needsUpdate,Q=ye.type;Me(),ge.autoReset=E,ye.enabled=I,ye.autoUpdate=K,ye.needsUpdate=q,ye.type=Q}function we(E){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){const I=E.target;I.removeEventListener("dispose",Xe),nt(I)}function nt(E){Pt(E),ue.remove(E)}function Pt(E){const I=ue.get(E).programs;I!==void 0&&(I.forEach(function(K){ae.releaseProgram(K)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,K,q,Q,Ee){I===null&&(I=At);const Pe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=hu(E,I,K,q,Q);ee.setMaterial(q,Pe);let Le=K.index,He=1;if(q.wireframe===!0){if(Le=O.getWireframeAttribute(K),Le===void 0)return;He=2}const Ze=K.drawRange,Qe=K.attributes.position;let Fe=Ze.start*He,st=(Ze.start+Ze.count)*He;Ee!==null&&(Fe=Math.max(Fe,Ee.start*He),st=Math.min(st,(Ee.start+Ee.count)*He)),Le!==null?(Fe=Math.max(Fe,0),st=Math.min(st,Le.count)):Qe!=null&&(Fe=Math.max(Fe,0),st=Math.min(st,Qe.count));const We=st-Fe;if(We<0||We===1/0)return;Z.setup(Q,q,be,K,Le);let ct,xt=ie;if(Le!==null&&(ct=M.get(Le),xt=U,xt.setIndex(ct)),Q.isMesh)q.wireframe===!0?(ee.setLineWidth(q.wireframeLinewidth*rt()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(Q.isLine){let mt=q.linewidth;mt===void 0&&(mt=1),ee.setLineWidth(mt*rt()),Q.isLineSegments?xt.setMode(F.LINES):Q.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else Q.isPoints?xt.setMode(F.POINTS):Q.isSprite&&xt.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))xt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const mt=Q._multiDrawStarts,Ne=Q._multiDrawCounts,yt=Q._multiDrawCount,gt=Le?M.get(Le).bytesPerElement:1,Gr=ue.get(q).currentProgram.getUniforms();for(let pn=0;pn<yt;pn++)Gr.setValue(F,"_gl_DrawID",pn),xt.render(mt[pn]/gt,Ne[pn])}else if(Q.isInstancedMesh)xt.renderInstances(Fe,We,Q.count);else if(K.isInstancedBufferGeometry){const mt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ne=Math.min(K.instanceCount,mt);xt.renderInstances(Fe,We,Ne)}else xt.render(Fe,We)};function Lt(E,I,K,q){N!==null&&E.isNodeMaterial&&N.setObject(q,E),dt===!0&&oe.setState(E,K,!1),E.transparent===!0&&E.side===Zn&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,or(E,I,q),E.side=cs,E.needsUpdate=!0,or(E,I,q),E.side=Zn):or(E,I,q)}this.compile=function(E,I,K=null){K===null&&(K=E),N!==null&&N.renderStart(E,I,K),A=ne.get(K),A.init(I),w.push(A),K.traverseVisible(function(Q){Q.isLight&&Q.layers.test(I.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),E!==K&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(I.layers)&&(A.pushLight(Q),Q.castShadow&&A.pushShadow(Q))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),Ge=this.localClippingEnabled,dt=oe.init(this.clippingPlanes,Ge),dt===!0&&oe.setGlobalState(this.clippingPlanes,I),N!==null&&ye.render(A.state.shadowsArray,K,I);const q=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){const be=Ee[Pe];Lt(be,K,I,Q),q.add(be)}else Lt(Ee,K,I,Q),q.add(Ee)}),A=w.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(E,I,K=null){const q=this.compile(E,I,K);return new Promise(Q=>{function Ee(){if(q.forEach(function(Pe){const Le=ue.get(Pe).currentProgram;(Le===void 0||Le.isReady())&&q.delete(Pe)}),q.size===0){Q(E);return}setTimeout(Ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Nn=null;function En(E){Nn&&Nn(E)}function an(){jt.stop()}function Tn(){jt.start()}const jt=new ax;jt.setAnimationLoop(En),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(E){Nn=E,le.setAnimationLoop(E),E===null?jt.stop():jt.start()},le.addEventListener("sessionstart",an),le.addEventListener("sessionend",Tn),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(E,I);const K=le.enabled===!0&&le.isPresenting===!0,q=P!==null&&(W===null||K)&&P.begin(R,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(I),I=le.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,I,W),A=ne.get(E,w.length),A.init(I),A.state.textureUnits=me.getTextureUnits(),w.push(A),at.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?je.setFromArrayCamera(I):Oe.setFromProjectionMatrix(at,Ei,I.reversedDepth),Ge=this.localClippingEnabled,dt=oe.init(this.clippingPlanes,Ge),b=pe.get(E,v.length),b.init(),v.push(b),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Pe=R.xr.getDepthSensingMesh();Pe!==null&&dn(Pe,I,-1/0,R.sortObjects)}dn(E,I,0,R.sortObjects),b.finish(),N!==null&&N.updateLights(A.state.lightsArray),R.sortObjects===!0&&b.sort(Se,$e),bt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,bt&&L.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&oe.beginShadows();const Q=A.state.shadowsArray;if(ye.render(Q,E,I),dt===!0&&oe.endShadows(),(q&&P.hasRenderPass())===!1){const Pe=b.opaque,be=b.transmissive;if(A.setupLights(),I.isArrayCamera){const Le=I.cameras;if(be.length>0)for(let He=0,Ze=Le.length;He<Ze;He++){const Qe=Le[He];xa(Pe,be,E,Qe)}bt&&L.render(E);for(let He=0,Ze=Le.length;He<Ze;He++){const Qe=Le[He];fi(b,E,Qe,Qe.viewport)}}else be.length>0&&xa(Pe,be,E,I),bt&&L.render(E),fi(b,E,I)}W!==null&&H===0&&(me.updateMultisampleRenderTarget(W),me.updateRenderTargetMipmap(W)),q&&P.end(R),E.isScene===!0&&E.onAfterRender(R,E,I),Z.resetDefaultState(),B=-1,X=null,w.pop(),w.length>0?(A=w[w.length-1],me.setTextureUnits(A.state.textureUnits),dt===!0&&oe.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,N!==null&&N.renderEnd()};function dn(E,I,K,q){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Pe=I.isArrayCamera?je:Oe;if(!E.frustumCulled||E.intersectsFrustum(Pe)){q&&pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(at);const be=ce.update(E),Le=E.material;Le.visible&&b.push(E,be,Le,K,pt.z,null,I)}}else if(E.isMesh||E.isLine||E.isPoints){const Pe=I.isArrayCamera?je:Oe;if(!E.frustumCulled||E.intersectsFrustum(Pe)){const be=ce.update(E),Le=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),pt.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),pt.copy(be.boundingSphere.center)),pt.applyMatrix4(E.matrixWorld).applyMatrix4(at)),Array.isArray(Le)){const He=be.groups;for(let Ze=0,Qe=He.length;Ze<Qe;Ze++){const Fe=He[Ze],st=Le[Fe.materialIndex];st&&st.visible&&b.push(E,be,st,K,pt.z,Fe,I)}}else Le.visible&&b.push(E,be,Le,K,pt.z,null,I)}}}const Ee=E.children;for(let Pe=0,be=Ee.length;Pe<be;Pe++)dn(Ee[Pe],I,K,q)}function fi(E,I,K,q){const{opaque:Q,transmissive:Ee,transparent:Pe}=E;A.setupLightsView(K),dt===!0&&oe.setGlobalState(R.clippingPlanes,K),q&&ee.viewport(j.copy(q)),Q.length>0&&Xn(Q,I,K),Ee.length>0&&Xn(Ee,I,K),Pe.length>0&&Xn(Pe,I,K),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function xa(E,I,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){const Fe=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:Fe?Pn:Qn,minFilter:Er,samples:Math.max(4,$.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ee=A.state.transmissionRenderTarget[q.id],Pe=q.viewport||j;Ee.setSize(Pe.z*R.transmissionResolutionScale,Pe.w*R.transmissionResolutionScale);const be=R.getRenderTarget(),Le=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(se),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),bt&&L.render(K);const Ze=R.toneMapping;R.toneMapping=er;const Qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),dt===!0&&oe.setGlobalState(R.clippingPlanes,q),Xn(E,K,q),me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let st=0,We=I.length;st<We;st++){const ct=I[st],{object:xt,geometry:mt,material:Ne,group:yt}=ct;if(Ne.side===Zn&&xt.layers.test(q.layers)){const gt=Ne.side;Ne.side=fn,Ne.needsUpdate=!0,Un(xt,K,q,mt,Ne,yt),Ne.side=gt,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(me.updateMultisampleRenderTarget(Ee),me.updateRenderTargetMipmap(Ee))}R.setRenderTarget(be,Le,He),R.setClearColor(se,xe),Qe!==void 0&&(q.viewport=Qe),R.toneMapping=Ze}function Xn(E,I,K){const q=I.isScene===!0?I.overrideMaterial:null;for(let Q=0,Ee=E.length;Q<Ee;Q++){const Pe=E[Q],{object:be,geometry:Le,group:He}=Pe;let Ze=Pe.material;Ze.allowOverride===!0&&q!==null&&(Ze=q),be.layers.test(K.layers)&&Un(be,I,K,Le,Ze,He)}}function Un(E,I,K,q,Q,Ee){N!==null&&Q.isNodeMaterial&&N.setObject(E,Q),E.onBeforeRender(R,I,K,q,Q,Ee),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(R,I,K,q,E,Ee),Q.transparent===!0&&Q.side===Zn&&Q.forceSinglePass===!1?(Q.side=fn,Q.needsUpdate=!0,R.renderBufferDirect(K,I,q,Q,E,Ee),Q.side=cs,Q.needsUpdate=!0,R.renderBufferDirect(K,I,q,Q,E,Ee),Q.side=Zn):R.renderBufferDirect(K,I,q,Q,E,Ee),E.onAfterRender(R,I,K,q,Q,Ee)}function ya(E){let I=0;for(const K of E)K.texture!==null&&I++;return I}function or(E,I,K){I.isScene!==!0&&(I=At);const q=ue.get(E),Q=A.state.lights,Ee=A.state.shadowsArray,Pe=Q.state.version,be=ae.getParameters(E,Q.state,Ee,I,K,A.state.lightProbeGridArray),Le=ae.getProgramCacheKey(be);let He=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,q.fog=I.fog;const Ze=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=T.get(E.envMap||q.environment,Ze),q.envMapRotation=q.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Xe),He=new Map,q.programs=He,q.programVariants=new Map);let Qe=He.get(Le);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===Pe)return Go(E,be),Qe}else be.uniforms=ae.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,K,be),E.onBeforeCompile(be,R),Qe=ae.acquireProgram(be,Le),He.set(Le,Qe),q.uniforms=be.uniforms;const Fe=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),Go(E,be),q.needsLights=gs(E),q.lightsStateVersion=Pe,q.needsLights&&(Fe.ambientLightColor.value=Q.state.ambient,Fe.lightProbe.value=Q.state.probe,Fe.sunLights.value=Q.state.sun,Fe.sunLightShadows.value=Q.state.sunShadow,Fe.directionalLights.value=Q.state.directional,Fe.directionalLightShadows.value=Q.state.directionalShadow,Fe.spotLights.value=Q.state.spot,Fe.spotLightShadows.value=Q.state.spotShadow,Fe.rectAreaLights.value=Q.state.rectArea,Fe.ltc_1.value=Q.state.rectAreaLTC1,Fe.ltc_2.value=Q.state.rectAreaLTC2,Fe.pointLights.value=Q.state.point,Fe.pointLightShadows.value=Q.state.pointShadow,Fe.hemisphereLights.value=Q.state.hemi,Fe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Fe.sunShadowCascade.value=Q.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Q.state.spotLightMatrix,Fe.spotLightMap.value=Q.state.spotLightMap,Fe.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.numLightProbeGrids=ya(A.state.lightProbeGridArray),q.currentProgram=Qe,q.uniformsList=null,Qe}function fu(E,I,K,q,Q){const Ee=ue.get(E),Pe=Ee.currentProgram.id+","+q+","+Q;let be=Ee.programVariants.get(Pe);return be===void 0?(be=or(E,I,K),Ee.programVariants.set(Pe,be)):(Ee.currentProgram=be,Ee.uniformsList=null,Ee.outputColorSpace=q,Ee.toneMapping=Q),be}function Ma(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=oc.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Go(E,I){const K=ue.get(E);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function hu(E,I,K,q,Q){I.isScene!==!0&&(I=At),me.resetTextureUnits();const Ee=I.fog,Pe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?I.environment:null,be=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:lt.workingColorSpace,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,He=T.get(q.envMap||Pe,Le),Ze=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Fe=!!K.morphAttributes.position,st=!!K.morphAttributes.normal,We=!!K.morphAttributes.color;let ct=er;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ct=R.toneMapping);const xt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mt=xt!==void 0?xt.length:0,Ne=ue.get(q),yt=A.state.lights;if(dt===!0&&(Ge===!0||E!==X)){const Nt=E===X&&q.id===B;oe.setState(q,E,Nt)}let gt=!1,Gr=!1;q.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==yt.state.version||Q.isBatchedMesh&&Ne.batching===!1||!Q.isBatchedMesh&&Ne.batching===!0||Q.isBatchedMesh&&Ne.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ne.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ne.instancing===!1||!Q.isInstancedMesh&&Ne.instancing===!0||Q.isSkinnedMesh&&Ne.skinning===!1||!Q.isSkinnedMesh&&Ne.skinning===!0||Q.isInstancedMesh&&Ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ne.instancingMorph===!1&&Q.morphTexture!==null||Ne.envMap!==He||q.fog===!0&&Ne.fog!==Ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Ze||Ne.vertexTangents!==Qe||Ne.morphTargets!==Fe||Ne.morphNormals!==st||Ne.morphColors!==We||Ne.morphTargetsCount!==mt||Ne.numLightProbeGrids!==ya(A.state.lightProbeGridArray)?gt=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==ct)&&(Gr=!0):(gt=!0,Ne.__version=q.version);let pn=Ne.currentProgram;(gt===!0||Gr===!0)&&(pn=Gr===!0?fu(q,I,Q,be,ct):or(q,I,Q),N&&q.isNodeMaterial&&N.onUpdateProgram(q,pn,Ne));let Vo=!1,lr=!1,Vr=!1;const ft=pn.getUniforms(),on=Ne.uniforms;if(ee.useProgram(pn.program)&&(Vo=!0,lr=!0,Vr=!0),q.id!==B&&(B=q.id,lr=!0),Vo||X!==E){ee.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ft.setValue(F,"projectionMatrix",E.projectionMatrix),ft.setValue(F,"viewMatrix",E.matrixWorldInverse);const en=ft.map.cameraPosition;en!==void 0&&en.setValue(F,It.setFromMatrixPosition(E.matrixWorld)),$.logarithmicDepthBuffer&&ft.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ft.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,lr=!0,Vr=!0)}if(Ne.needsLights&&(yt.state.sunShadowMap.length>0&&ft.setValue(F,"sunShadowMap",yt.state.sunShadowMap,me),yt.state.directionalShadowMap.length>0&&ft.setValue(F,"directionalShadowMap",yt.state.directionalShadowMap,me),yt.state.spotShadowMap.length>0&&ft.setValue(F,"spotShadowMap",yt.state.spotShadowMap,me),yt.state.pointShadowMap.length>0&&ft.setValue(F,"pointShadowMap",yt.state.pointShadowMap,me)),Q.isSkinnedMesh){ft.setOptional(F,Q,"bindMatrix"),ft.setOptional(F,Q,"bindMatrixInverse");const Nt=Q.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),ft.setValue(F,"boneTexture",Nt.boneTexture,me))}Q.isBatchedMesh&&(ft.setOptional(F,Q,"batchingTexture"),ft.setValue(F,"batchingTexture",Q._matricesTexture,me),ft.setOptional(F,Q,"batchingIdTexture"),ft.setValue(F,"batchingIdTexture",Q._indirectTexture,me),ft.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ft.setValue(F,"batchingColorTexture",Q._colorsTexture,me));const hi=K.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&J.update(Q,K,pn),(lr||Ne.receiveShadow!==Q.receiveShadow)&&(Ne.receiveShadow=Q.receiveShadow,ft.setValue(F,"receiveShadow",Q.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&I.environment!==null&&(on.envMapIntensity.value=I.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=h2()),lr){if(ft.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&du(on,Vr),Ee&&q.fog===!0&&_e.refreshFogUniforms(on,Ee),_e.refreshMaterialUniforms(on,q,te,k,A.state.transmissionRenderTarget[E.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const Nt=S;let en=0;for(const Gi of A.state.lightProbeGridArray)Gi.texture!==null&&(Nt.textures[en]=Gi.texture,Nt.min[en]=Gi.boundingBox.min,Nt.max[en]=Gi.boundingBox.max,Nt.resolution[en]=Gi.resolution,en++);for(const Gi in Nt)Nt[Gi].length=en;on.probesSH.value=Nt.textures,on.probesMin.value=Nt.min,on.probesMax.value=Nt.max,on.probesResolution.value=Nt.resolution}oc.upload(F,Ma(Ne),on,me)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(oc.upload(F,Ma(Ne),on,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ft.setValue(F,"center",Q.center),ft.setValue(F,"modelViewMatrix",Q.modelViewMatrix),ft.setValue(F,"normalMatrix",Q.normalMatrix),ft.setValue(F,"modelMatrix",Q.matrixWorld),q.uniformsGroups!==void 0){const Nt=q.uniformsGroups;for(let en=0,Gi=Nt.length;en<Gi;en++){const Gp=Nt[en];fe.update(Gp,pn),fe.bind(Gp,pn)}}return pn}function du(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.sunLights.needsUpdate=I,E.sunLightShadows.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function gs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,I,K){const q=ue.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ue.get(E.texture).__webglTexture=I,ue.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const K=ue.get(E);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(E,I=0,K=0){W=E,re=I,H=K;let q=null,Q=!1,Ee=!1;if(E){const be=ue.get(E);if(be.__useDefaultFramebuffer!==void 0){ee.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),j.copy(E.viewport),he.copy(E.scissor),Ae=E.scissorTest,ee.viewport(j),ee.scissor(he),ee.setScissorTest(Ae),B=-1;return}else if(be.__webglFramebuffer===void 0)me.setupRenderTarget(E);else if(be.__hasExternalTextures)me.rebindTextures(E,ue.get(E.texture).__webglTexture,ue.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ze=E.depthTexture;if(be.__boundDepthTexture!==Ze){if(Ze!==null&&ue.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(E)}}const Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);const He=ue.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[I])?q=He[I][K]:q=He[I],Q=!0):E.samples>0&&me.useMultisampledRTT(E)===!1?q=ue.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?q=He[K]:q=He,j.copy(E.viewport),he.copy(E.scissor),Ae=E.scissorTest}else j.copy(Ce).multiplyScalar(te).floor(),he.copy(Ve).multiplyScalar(te).floor(),Ae=Be;if(K!==0&&(q=z),ee.bindFramebuffer(F.FRAMEBUFFER,q)&&ee.drawBuffers(E,q),ee.viewport(j),ee.scissor(he),ee.setScissorTest(Ae),Q){const be=ue.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,be.__webglTexture,K)}else if(Ee){const be=I;for(let Le=0;Le<E.textures.length;Le++){const He=ue.get(E.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,He.__webglTexture,K,be)}}else if(E!==null&&K!==0){const be=ue.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,K)}B=-1};function ve(E){const I=ue.get(E);return(I.__readFormat!==E.format||I.__readType!==E.type)&&(I.__readFormat=E.format,I.__readType=E.type,I.__formatReadable=$.textureFormatReadable(E.format),I.__typeReadable=$.textureTypeReadable(E.type)),I}this.readRenderTargetPixels=function(E,I,K,q,Q,Ee,Pe,be=0){if(!(E&&E.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe],Array.isArray(Le)&&(Le=Le[0])),Le){ee.bindFramebuffer(F.FRAMEBUFFER,Le);try{const He=E.textures[be],Ze=He.format,Qe=He.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Fe=ve(He);if(Fe.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-q&&K>=0&&K<=E.height-Q&&F.readPixels(I,K,q,Q,V.convert(Ze),V.convert(Qe),Ee)}finally{const He=W!==null?ue.get(W).__webglFramebuffer:null;ee.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,I,K,q,Q,Ee,Pe,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ue.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(Le=Le[Pe],Array.isArray(Le)&&(Le=Le[0])),Le)if(I>=0&&I<=E.width-q&&K>=0&&K<=E.height-Q){ee.bindFramebuffer(F.FRAMEBUFFER,Le);const He=E.textures[be],Ze=He.format,Qe=He.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Fe=ve(He);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(I,K,q,Q,V.convert(Ze),V.convert(Qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const We=W!==null?ue.get(W).__webglFramebuffer:null;ee.bindFramebuffer(F.FRAMEBUFFER,We);const ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await CS(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(st),F.deleteSync(ct),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,K=0){const q=Math.pow(2,-K),Q=Math.floor(E.image.width*q),Ee=Math.floor(E.image.height*q),Pe=I!==null?I.x:0,be=I!==null?I.y:0;me.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Pe,be,Q,Ee),ee.unbindTexture()},this.copyTextureToTexture=function(E,I,K=null,q=null,Q=0,Ee=0){let Pe,be,Le,He,Ze,Qe,Fe,st,We;const ct=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(K!==null)Pe=K.max.x-K.min.x,be=K.max.y-K.min.y,Le=K.isBox3?K.max.z-K.min.z:1,He=K.min.x,Ze=K.min.y,Qe=K.isBox3?K.min.z:0;else{const ft=Math.pow(2,-Q);Pe=Math.floor(ct.width*ft),be=Math.floor(ct.height*ft),E.isDataArrayTexture?Le=ct.depth:E.isData3DTexture?Le=Math.floor(ct.depth*ft):Le=1,He=0,Ze=0,Qe=0}q!==null?(Fe=q.x,st=q.y,We=q.z):(Fe=0,st=0,We=0);const xt=V.convert(I.format),mt=V.convert(I.type);let Ne;I.isData3DTexture?(me.setTexture3D(I,0),Ne=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(me.setTexture2DArray(I,0),Ne=F.TEXTURE_2D_ARRAY):(me.setTexture2D(I,0),Ne=F.TEXTURE_2D),ee.activeTexture(F.TEXTURE0),ee.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),ee.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ee.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const yt=ee.getParameter(F.UNPACK_ROW_LENGTH),gt=ee.getParameter(F.UNPACK_IMAGE_HEIGHT),Gr=ee.getParameter(F.UNPACK_SKIP_PIXELS),pn=ee.getParameter(F.UNPACK_SKIP_ROWS),Vo=ee.getParameter(F.UNPACK_SKIP_IMAGES);ee.pixelStorei(F.UNPACK_ROW_LENGTH,ct.width),ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct.height),ee.pixelStorei(F.UNPACK_SKIP_PIXELS,He),ee.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),ee.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);const lr=E.isDataArrayTexture||E.isData3DTexture,Vr=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const ft=ue.get(E),on=ue.get(I),hi=ue.get(ft.__renderTarget),Nt=ue.get(on.__renderTarget);ee.bindFramebuffer(F.READ_FRAMEBUFFER,hi.__webglFramebuffer),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let en=0;en<Le;en++)lr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(E).__webglTexture,Q,Qe+en),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ue.get(I).__webglTexture,Ee,We+en)),F.blitFramebuffer(He,Ze,He+Pe,Ze+be,Fe,st,Fe+Pe,st+be,F.DEPTH_BUFFER_BIT,F.NEAREST);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||ue.has(E)){const ft=ue.get(E),on=ue.get(I);ee.bindFramebuffer(F.READ_FRAMEBUFFER,D),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let hi=0;hi<Le;hi++)lr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ft.__webglTexture,Q,Qe+hi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,Q),Vr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,on.__webglTexture,Ee,We+hi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,on.__webglTexture,Ee),Q!==0?F.blitFramebuffer(He,Ze,He+Pe,Ze+be,Fe,st,Fe+Pe,st+be,F.COLOR_BUFFER_BIT,F.NEAREST):Vr?F.copyTexSubImage3D(Ne,Ee,Fe,st,We+hi,He,Ze,Pe,be):F.copyTexSubImage2D(Ne,Ee,Fe,st,He,Ze,Pe,be);ee.bindFramebuffer(F.READ_FRAMEBUFFER,null),ee.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vr?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ne,Ee,Fe,st,We,Pe,be,Le,xt,mt,ct.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,Ee,Fe,st,We,Pe,be,Le,xt,ct.data):F.texSubImage3D(Ne,Ee,Fe,st,We,Pe,be,Le,xt,mt,ct):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Fe,st,Pe,be,xt,mt,ct.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Fe,st,ct.width,ct.height,xt,ct.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Fe,st,Pe,be,xt,mt,ct);ee.pixelStorei(F.UNPACK_ROW_LENGTH,yt),ee.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),ee.pixelStorei(F.UNPACK_SKIP_PIXELS,Gr),ee.pixelStorei(F.UNPACK_SKIP_ROWS,pn),ee.pixelStorei(F.UNPACK_SKIP_IMAGES,Vo),Ee===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&F.generateMipmap(Ne),ee.unbindTexture()},this.initRenderTarget=function(E){ue.get(E).__webglFramebuffer===void 0&&me.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?me.setTextureCube(E,0):E.isData3DTexture?me.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?me.setTexture2DArray(E,0):me.setTexture2D(E,0),ee.unbindTexture()},this.resetState=function(){re=0,H=0,W=null,ee.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=lt._getUnpackColorSpace()}}const lc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class _a{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const p2=new Np(-1,1,1,-1,0,1);class m2 extends $t{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const g2=new m2;class Fp{constructor(e){this._mesh=new ze(g2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,p2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vx extends _a{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Io.clone(e.uniforms),this.material=new Mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ng extends _a{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class v2 extends _a{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _2{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new qe);this._width=i.width,this._height=i.height,n=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vx(lc),this.copyPass.material.blending=ns,this.timer=new _1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ng!==void 0&&(a instanceof ng?i=!0:a instanceof v2&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new qe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class x2 extends _a{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ke}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const y2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ha extends _a{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new qe(e.x,e.y):new qe(256,256),this.clearColor=new Ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,a,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new Ln(s,a,{type:Pn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const h=new Ln(s,a,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=y2;this.highPassUniforms=Io.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new qe(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Io.clone(lc.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:lc.vertexShader,fragmentShader:lc.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ke,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new Fp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new qe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ha.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ha.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],c=a+1<e?n[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new Mn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new qe(.5,.5)},direction:{value:new qe(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Mn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ha.BlurDirectionX=new qe(1,0);ha.BlurDirectionY=new qe(0,1);const Nl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class M2 extends _a{constructor(){super(),this.isOutputPass=!0,this.uniforms=Io.clone(Nl.uniforms),this.material=new ix({name:Nl.name,uniforms:this.uniforms,vertexShader:Nl.vertexShader,fragmentShader:Nl.fragmentShader}),this._fsQuad=new Fp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===up?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===au?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const S2=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,w2=`
uniform sampler2D tDiffuse;
uniform vec2 uRes;
uniform float uTime;
uniform float uGrain;
uniform float uHurt;
uniform float uFringe;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 c = vUv - 0.5;
  vec2 a = c * vec2(uRes.x / uRes.y, 1.0);
  float r2 = dot(a, a);
  float shift = (uFringe + uHurt * 0.004) * r2 * 3.0;
  vec3 col;
  col.r = texture2D(tDiffuse, vUv + c * shift).r;
  col.g = texture2D(tDiffuse, vUv).g;
  col.b = texture2D(tDiffuse, vUv - c * shift).b;
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  // Split tone: teal in the shadows, sodium amber in the highlights.
  col += vec3(-0.012, 0.006, 0.03) * (1.0 - l) + vec3(0.035, 0.012, -0.025) * smoothstep(0.35, 1.0, l);
  col = mix(vec3(l), col, 1.1 - uHurt * 0.6);
  // Lens vignette.
  col *= mix(0.62, 1.0, smoothstep(0.95, 0.12, r2));
  col += (hash(vUv * uRes + uTime) - 0.5) * uGrain;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}`;function E2(){const e={tDiffuse:{value:null},uRes:{value:new qe(1280,720)},uTime:{value:0},uGrain:{value:.035},uHurt:{value:0},uFringe:{value:.0012}};return{pass:new vx(new Mn({uniforms:e,vertexShader:S2,fragmentShader:w2})),update(i,r,s,a,o){e.uRes.value.set(i,r),e.uTime.value=o?0:s*60%1e3,e.uHurt.value=o?0:Math.min(1,a)}}}const T2=[[0,3,7,12],[-4,0,3,8],[-2,2,5,10],[-5,-2,2,7]],A2=[0,-4,-2,-5],b2=110,Fn=t=>b2*Math.pow(2,t/12);function R2(t){const e=t.audio.ctx,n=t.audio.out,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=r.getChannelData(0);for(let de=0;de<s.length;de+=1)s[de]=Math.random()*2-1;const a=()=>{const de=e.createBufferSource();return de.buffer=r,de.loop=!0,de.start(),de},o=a(),c=e.createBiquadFilter();c.type="highpass",c.frequency.value=900;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=6e3;const u=e.createGain();u.gain.value=.16,o.connect(c).connect(l).connect(u).connect(i);const p=a(),h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=220;const g=e.createGain();g.gain.value=.22,p.connect(h).connect(g).connect(i);const _=a(),x=e.createBiquadFilter();x.type="bandpass",x.frequency.value=500,x.Q.value=.7;const d=e.createGain();d.gain.value=0,_.connect(x).connect(d).connect(i);const f=e.createOscillator();f.type="sawtooth",f.frequency.value=96;const m=e.createOscillator();m.type="sawtooth",m.frequency.value=97.5;const y=e.createBiquadFilter();y.type="lowpass",y.frequency.value=700;const S=e.createGain();S.gain.value=0,f.connect(y),m.connect(y),y.connect(S).connect(i),f.start(),m.start();const b=e.createOscillator();b.type="square",b.frequency.value=880;const A=e.createGain();A.gain.value=0;const v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=2400,b.connect(v).connect(A).connect(i),b.start();const w=a(),P=e.createBiquadFilter();P.type="bandpass",P.frequency.value=1800,P.Q.value=6;const R=e.createOscillator();R.type="triangle",R.frequency.value=600;const C=e.createGain();C.gain.value=0,w.connect(P).connect(C);const N=e.createGain();N.gain.value=.15,R.connect(N).connect(C),C.connect(i),R.start();const z=e.createGain();z.gain.value=.5;const D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=1400,z.connect(D).connect(i);const Y=e.createDelay(1);Y.delayTime.value=.45;const re=e.createGain();re.gain.value=.32,Y.connect(re).connect(Y),Y.connect(D);const H=e.createGain();H.gain.value=.35,H.connect(Y);let W=0;const B=60/96/4;let X=e.currentTime+.1,j=0;const he=(de,k,te,Se,$e,Ce,Ve=.01)=>{const Be=e.createOscillator();Be.type=Se,Be.frequency.value=de;const Oe=e.createGain();Oe.gain.setValueAtTime(0,k),Oe.gain.linearRampToValueAtTime($e,k+Ve),Oe.gain.exponentialRampToValueAtTime(1e-4,k+te),Be.connect(Oe).connect(Ce),Be.start(k),Be.stop(k+te+.05)},Ae=(de,k,te,Se,$e,Ce,Ve=1)=>{const Be=e.createBufferSource();Be.buffer=r;const Oe=e.createBiquadFilter();Oe.type=te,Oe.frequency.value=Se,Oe.Q.value=Ve;const je=e.createGain();je.gain.setValueAtTime($e,de),je.gain.exponentialRampToValueAtTime(1e-4,de+k),Be.connect(Oe).connect(je).connect(Ce),Be.start(de,Math.random()*1.5),Be.stop(de+k+.05)},se=()=>{for(;X<e.currentTime+.2;){const de=X,k=j%16,te=Math.floor(j/16)%4,Se=T2[te];if(k===0)for(const $e of Se)he(Fn($e+12),de,B*16,"sawtooth",.018,z,.8),he(Fn($e+12)*1.004,de,B*16,"sawtooth",.014,H,.8);(k%2===0||W>.5&&k%4===3)&&he(Fn(A2[te]-12),de,B*1.6,"triangle",k%8===0?.22:.13,z),(k===0||k===8||W>.35&&k===11)&&Ae(de,.16,"lowpass",140,.5,z),W>.2&&k%2===1&&Ae(de,.04,"highpass",7e3,.05+W*.06,z),(k===6||k===14)&&Ae(de,.12,"bandpass",1800,.08+W*.08,H,2),k%3===0&&he(Fn(Se[j/3%4|0]+24),de,.3,"square",.012+W*.012,H),X+=B,j+=1}};return{play:de=>{const k=e.currentTime+.005;switch(de){case"jump":Ae(k,.15,"bandpass",900,.25,i,1.5),he(220,k,.12,"sine",.08,i);break;case"land":Ae(k,.18,"lowpass",500,.5,i),Ae(k,.08,"highpass",3e3,.1,i);break;case"step":Ae(k,.06,"bandpass",1200+Math.random()*600,.09,i,2);break;case"glassstep":Ae(k,.05,"bandpass",1500+Math.random()*500,.07,i,2),he(3100+Math.random()*900,k,.09,"sine",.025,i);break;case"vault":Ae(k,.2,"bandpass",600,.35,i,1),he(330,k,.15,"triangle",.08,i);break;case"sprint":Ae(k,.3,"bandpass",1400,.12,i,.8);break;case"zip":he(1400,k,.15,"square",.05,i),Ae(k,.25,"highpass",4e3,.2,i);break;case"crack":for(let te=0;te<3;te+=1)Ae(k+te*.03,.05,"highpass",5e3+Math.random()*3e3,.25,i,3);break;case"shatter":for(let te=0;te<12;te+=1)he(2500+Math.random()*4e3,k+Math.random()*.3,.2+Math.random()*.3,"sine",.05,i);Ae(k,.6,"highpass",2500,.6,i),Ae(k,.4,"lowpass",300,.4,i);break;case"pickup":[0,4,7,12].forEach((te,Se)=>he(Fn(te+24),k+Se*.06,.4,"triangle",.12,i));break;case"deliver":[0,7,12,16,19].forEach((te,Se)=>he(Fn(te+24),k+Se*.08,.9,"triangle",.13,i)),[0,7,12].forEach(te=>he(Fn(te+12),k,1.4,"sawtooth",.04,H,.05));break;case"steal":[12,8,3,-1].forEach((te,Se)=>he(Fn(te+12),k+Se*.09,.3,"sawtooth",.08,i));break;case"spotted":he(1320,k,.12,"square",.08,i),he(1760,k+.14,.2,"square",.08,i);break;case"lost":he(880,k,.15,"sine",.07,i),he(660,k+.15,.25,"sine",.06,i);break;case"zap":{const te=e.createOscillator();te.type="sawtooth",te.frequency.setValueAtTime(2400,k),te.frequency.exponentialRampToValueAtTime(80,k+.35);const Se=e.createGain();Se.gain.setValueAtTime(.25,k),Se.gain.exponentialRampToValueAtTime(.001,k+.4),te.connect(Se).connect(i),te.start(k),te.stop(k+.45),Ae(k,.3,"highpass",3e3,.4,i);break}case"fall":{const te=e.createOscillator();te.type="sine",te.frequency.setValueAtTime(700,k),te.frequency.exponentialRampToValueAtTime(90,k+.8);const Se=e.createGain();Se.gain.setValueAtTime(.18,k),Se.gain.exponentialRampToValueAtTime(.001,k+.9),te.connect(Se).connect(i),te.start(k),te.stop(k+1),Ae(k+.75,.4,"lowpass",200,.7,i);break}case"siren":{const te=e.createOscillator();te.type="sawtooth";const Se=e.createGain(),$e=e.createBiquadFilter();$e.type="lowpass",$e.frequency.value=1600;for(let Ce=0;Ce<4;Ce+=1)te.frequency.setValueAtTime(420,k+Ce*1.2),te.frequency.linearRampToValueAtTime(760,k+Ce*1.2+.6),te.frequency.linearRampToValueAtTime(420,k+Ce*1.2+1.2);Se.gain.setValueAtTime(0,k),Se.gain.linearRampToValueAtTime(.12,k+.3),Se.gain.setValueAtTime(.12,k+4.2),Se.gain.linearRampToValueAtTime(0,k+4.8),te.connect($e).connect(Se).connect(i),te.start(k),te.stop(k+5);break}case"tick":he(2e3,k,.05,"square",.04,i);break;case"flare":Ae(k,.35,"bandpass",2400,.25,i,1.2),he(600,k,.2,"sine",.05,i);break;case"ignite":Ae(k,.9,"highpass",2500,.35,i),Ae(k,.25,"lowpass",300,.5,i);break;case"lure":[0,-3,-7].forEach((te,Se)=>he(Fn(te+36),k+Se*.07,.25,"square",.035,i));break;case"dazzle":he(1760,k,.4,"sawtooth",.04,i),he(1244,k+.05,.5,"sawtooth",.04,i),Ae(k,.3,"highpass",5e3,.2,i);break;case"flow":he(Fn(24+[0,3,7,10,12][Math.floor(Math.random()*5)]),k,.35,"triangle",.08,i),he(Fn(36),k+.05,.25,"sine",.04,i);break;case"cache":[0,7,12].forEach((te,Se)=>he(Fn(te+19),k+Se*.05,.3,"triangle",.1,i));break;case"hunt":he(440,k,.5,"sawtooth",.07,i),he(415,k+.25,.6,"sawtooth",.07,i),Ae(k,.4,"lowpass",200,.4,i);break;case"shove":Ae(k,.18,"lowpass",400,.6,i),he(160,k,.15,"triangle",.12,i);break;case"empty":he(300,k,.08,"square",.04,i),he(220,k+.09,.1,"square",.04,i);break;case"thunder":Ae(k+.2,3,"lowpass",160,.9,i),Ae(k+.1,1.2,"lowpass",600,.25,i);break;case"win":[0,4,7,11,12,16].forEach((te,Se)=>he(Fn(te+12),k+Se*.12,1.6,"triangle",.12,i));break;case"lose":[7,3,0,-5].forEach((te,Se)=>he(Fn(te),k+Se*.25,1.2,"sawtooth",.07,i));break}},update(de,k){W+=(k.tension-W)*Math.min(1,de),se();const te=e.currentTime;S.gain.setTargetAtTime(k.drone*.07,te,.1),f.frequency.setTargetAtTime(96+k.threat*40,te,.2),m.frequency.setTargetAtTime(97.5+k.threat*42,te,.2);const Se=k.threat>.55&&Math.sin(te*(8+k.threat*18))>.6?.03:0;A.gain.setTargetAtTime(Se,te,.01),C.gain.setTargetAtTime(k.zip*.25,te,.05),P.frequency.setTargetAtTime(1200+k.zip*2400,te,.1),R.frequency.setTargetAtTime(400+k.zip*900,te,.1),d.gain.setTargetAtTime(k.speed*.1+k.zip*.12,te,.2),x.frequency.setTargetAtTime(400+k.speed*500,te,.2),D.frequency.setTargetAtTime(1e3+W*2600,te,.5)}}}function Ul(t,e,n){const i=new Yt,r=new ze(new Po(e,t*.5-e,4,8),n);r.position.y=-t*.25,r.castShadow=!0,i.add(r);const s=new Yt;s.position.y=-t*.5;const a=new ze(new Po(e*.9,t*.5-e,4,8),n);return a.position.y=-t*.25,a.castShadow=!0,s.add(a),i.add(s),{pivot:i,lower:s}}function _x(t,e,n){const i=new Yt,r=new Yt;i.add(r);const s=new wt({color:t,roughness:.35,metalness:.1,envMapIntensity:2}),a=new wt({color:e,emissive:e,emissiveIntensity:1.6,roughness:.4}),o=new wt({color:1382172,roughness:.7}),c=new wt({color:0,emissive:n,emissiveIntensity:2.2}),l=new wt({color:2763312,emissive:0,emissiveIntensity:1,roughness:.6}),u=new Yt;u.position.y=.95,r.add(u);const p=new ze(new Po(.22,.42,4,10),s);p.position.y=.33,p.castShadow=!0,u.add(p);const h=new ze(new Xt(.46,.05,.3),a);h.position.y=.2,u.add(h);const g=new Yt;g.position.y=.78,u.add(g);const _=new ze(new ai(.17,14,10),o);_.castShadow=!0,g.add(_);const x=new ze(new Xt(.26,.05,.08),c);x.position.set(0,0,.14),g.add(x);const d=new ze(new Xt(.42,.32,.18),l);d.position.set(0,.28,-.26),d.castShadow=!0,u.add(d);const f=new ze(new Dp(.25,.025,6,16),o);f.position.set(0,.35,0),f.rotation.set(0,Math.PI/2,.7),u.add(f);const m=Ul(.62,.065,s),y=Ul(.62,.065,s);m.pivot.position.set(.28,.55,0),y.pivot.position.set(-.28,.55,0),u.add(m.pivot,y.pivot);const S=Ul(.9,.085,o),b=Ul(.9,.085,o);S.pivot.position.set(.12,0,0),b.pivot.position.set(-.12,0,0),u.add(S.pivot,b.pivot);for(const w of[S,b]){const P=new ze(new Xt(.13,.08,.26),a);P.position.set(0,-.47,.05),w.lower.add(P)}let A=0,v=0;return{group:i,bag:l,update(w,P){const R=Math.min(1.4,P.speed);A+=w*(4+R*8);const C=Math.sin(A),N=Math.cos(A);if(v+=((P.hang?0:R*.22)-v)*Math.min(1,w*8),r.rotation.x=v,P.hang)m.pivot.rotation.set(Math.PI,0,-.15),y.pivot.rotation.set(Math.PI,0,.15),m.lower.rotation.x=0,y.lower.rotation.x=0,S.pivot.rotation.x=.5+C*.1,b.pivot.rotation.x=.3-C*.1,S.lower.rotation.x=.6,b.lower.rotation.x=.5,u.position.y=.95;else if(P.vault>0){const z=P.vault;m.pivot.rotation.set(-2.4+z*1.6,0,0),y.pivot.rotation.set(-2.4+z*1.6,0,0),m.lower.rotation.x=-.3,y.lower.rotation.x=-.3,S.pivot.rotation.x=-1.2*(1-z),b.pivot.rotation.x=-.6*(1-z),S.lower.rotation.x=1.4*(1-z),b.lower.rotation.x=1,u.position.y=.85}else if(P.air)m.pivot.rotation.set(-1,0,.3),y.pivot.rotation.set(.6,0,-.3),m.lower.rotation.x=-.6,y.lower.rotation.x=-.4,S.pivot.rotation.x=-.9,b.pivot.rotation.x=.4,S.lower.rotation.x=1.3,b.lower.rotation.x=.6,u.position.y=.95;else{const z=.15+R*.75;m.pivot.rotation.set(C*z,0,.12),y.pivot.rotation.set(-C*z,0,-.12),m.lower.rotation.x=-.4-R*.8,y.lower.rotation.x=-.4-R*.8,S.pivot.rotation.x=-C*z,b.pivot.rotation.x=C*z,S.lower.rotation.x=Math.max(0,N)*R*1.4+.05,b.lower.rotation.x=Math.max(0,-N)*R*1.4+.05,u.position.y=.95-R*.06+Math.abs(N)*R*.07+(R<.05?Math.sin(P.time*2)*.01:0)}g.rotation.x=-v*.6,P.carrying?(l.emissive.setRGB(1,.55,.12),l.emissiveIntensity=1.2+Math.sin(P.time*5)*.4):l.emissive.setRGB(0,0,0),s.emissive.setRGB(P.hurt*.8,0,0)}}}function uu(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Gc(t,e,n,i){const r=new Float32Array(t*t),s=uu(i);let a=.5,o=0,c=e;for(let l=0;l<n;l+=1){const u=new Float32Array(c*c);for(let h=0;h<u.length;h+=1)u[h]=s();const p=t/c;for(let h=0;h<t;h+=1){const g=h/p,_=Math.floor(g)%c,x=(_+1)%c;let d=g-Math.floor(g);d=d*d*(3-2*d);for(let f=0;f<t;f+=1){const m=f/p,y=Math.floor(m)%c,S=(y+1)%c;let b=m-Math.floor(m);b=b*b*(3-2*b);const A=u[_*c+y],v=u[_*c+S],w=u[x*c+y],P=u[x*c+S];r[h*t+f]+=a*(A+(v-A)*b+(w-A)*d+(A-v-w+P)*b*d)}}o+=a,a*=.5,c*=2}for(let l=0;l<r.length;l+=1)r[l]/=o;return r}function Bi(t){const e=t.getContext("2d");if(!e)throw new Error("2d context unavailable");return e}function Hi(t,e){const n=new a1(t);return n.wrapS=Ao,n.wrapT=Ao,n.anisotropy=4,e&&(n.colorSpace=Kn),n.needsUpdate=!0,n}function Fl(t,e,n,i){const a=uu(e),o=t.canvas2d(256,512),c=t.canvas2d(256,512),l=Bi(o),u=Bi(c),p=Gc(128,32,4,e),h=l.createImageData(256,512);for(let x=0;x<512;x+=1)for(let d=0;d<256;d+=1){const f=p[(x>>2)%128*128+(d>>1)%128],m=.85+.15*Math.sin(d*.7+f*6),y=(x*256+d)*4;h.data[y]=n[0]*(.7+f*.5)*m,h.data[y+1]=n[1]*(.7+f*.5)*m,h.data[y+2]=n[2]*(.7+f*.5)*m,h.data[y+3]=255}l.putImageData(h,0,0),u.fillStyle="#000",u.fillRect(0,0,256,512);const g=8,_=4;for(let x=0;x<g;x+=1){for(let d=0;d<_;d+=1){const f=d*64+10,m=x*64+14,y=44,S=36;if(l.fillStyle="#07090e",l.fillRect(f-2,m-2,y+4,S+4),a()<.36){const A=i[Math.floor(a()*i.length)];if(l.fillStyle=A,l.fillRect(f,m,y,S),u.fillStyle=A,u.globalAlpha=.55+a()*.45,u.fillRect(f,m,y,S),u.globalAlpha=1,a()<.4){l.fillStyle="rgba(0,0,0,0.45)",u.fillStyle="rgba(0,0,0,0.6)";const v=S*(.3+a()*.5);l.fillRect(f,m,y,v),u.fillRect(f,m,y,v)}}else l.fillStyle=a()<.5?"#10151f":"#0b0f17",l.fillRect(f,m,y,S),l.fillStyle="rgba(120,150,200,0.08)",l.fillRect(f,m,y,S*.35)}l.fillStyle="rgba(0,0,0,0.35)",l.fillRect(0,x*64+56,256,4)}return{map:Hi(o,!0),glow:Hi(c,!0)}}function C2(t,e){const i=t.canvas2d(256,256),r=t.canvas2d(256,256),s=Bi(i),a=Bi(r),o=Gc(256,64,5,e),c=Gc(256,96,3,e+7),l=s.createImageData(256,256),u=a.createImageData(256,256);for(let p=0;p<256*256;p+=1){const h=o[p],g=Math.max(0,Math.min(1,(c[p]-.56)*7)),_=p%256%64<2||Math.floor(p/256)%96<2?.6:1,x=(28+h*34)*_*(1-g*.45);l.data[p*4]=x*.92,l.data[p*4+1]=x*.95,l.data[p*4+2]=x*1.08,l.data[p*4+3]=255;const d=(.62+h*.3)*(1-g*.85);u.data[p*4]=d*255,u.data[p*4+1]=d*255,u.data[p*4+2]=d*255,u.data[p*4+3]=255}return s.putImageData(l,0,0),a.putImageData(u,0,0),{map:Hi(i,!0),rough:Hi(r,!1)}}function P2(t,e){const i=t.canvas2d(256,256),r=t.canvas2d(256,256),s=Bi(i),a=Bi(r),o=Gc(256,32,4,e),c=s.createImageData(256,256),l=a.createImageData(256,256);for(let u=0;u<256*256;u+=1){const p=14+o[u]*22;c.data[u*4]=p,c.data[u*4+1]=p,c.data[u*4+2]=p*1.15,c.data[u*4+3]=255;const h=.25+o[u]*.4;l.data[u*4]=h*255,l.data[u*4+1]=h*255,l.data[u*4+2]=h*255,l.data[u*4+3]=255}s.putImageData(c,0,0),a.putImageData(l,0,0),s.fillStyle="rgba(220,200,120,0.55)";for(let u=0;u<256;u+=32)s.fillRect(256/2-2,u,4,18);return{map:Hi(i,!0),rough:Hi(r,!1)}}const ig=["NOODLE","HOTEL","KARAOKE","BAR 24","PHARMACY","RAMEN","ARCADE","TAILOR","DINER","PAWN","DUMPLING","LAUNDRY"];function L2(t,e,n){const s=t.canvas2d(256,64),a=Bi(s);a.fillStyle="#050507",a.fillRect(0,0,256,64);const o=ig[e%ig.length];return a.font="700 40px system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=n,a.shadowBlur=14,a.fillStyle=n,a.fillText(o,256/2,64/2+2),a.shadowBlur=0,a.fillStyle="rgba(255,255,255,0.7)",a.fillText(o,256/2,64/2+2),a.strokeStyle=n,a.lineWidth=3,a.strokeRect(4,4,248,56),Hi(s,!0)}function D2(t,e){const i=t.canvas2d(256,256),r=Bi(i),s=uu(e);r.fillStyle="rgba(150,190,230,0.55)",r.fillRect(0,0,256,256),r.strokeStyle="rgba(20,26,34,1)",r.lineWidth=6;for(let a=0;a<=4;a+=1)r.beginPath(),r.moveTo(a*64,0),r.lineTo(a*64,256),r.stroke(),r.beginPath(),r.moveTo(0,a*64),r.lineTo(256,a*64),r.stroke();r.strokeStyle="rgba(230,240,255,0.35)",r.lineWidth=1;for(let a=0;a<70;a+=1){const o=s()*256,c=s()*256;r.beginPath(),r.moveTo(o,c),r.lineTo(o+(s()-.5)*4,c+6+s()*18),r.stroke()}return Hi(i,!0)}function I2(t){const n=t.canvas2d(128,128),i=Bi(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.65)"),r.addColorStop(.85,"rgba(255,255,255,0.25)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Hi(n,!1)}function N2(t){const e=t.canvas2d(8,128),n=Bi(e),i=n.createLinearGradient(0,0,0,128);return i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.7,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0.9)"),n.fillStyle=i,n.fillRect(0,0,8,128),Hi(e,!1)}const rg=10,sg=10;class U2{constructor(e,n,i){this.list=[],this.threat=0,this.nearest=99,this.locked=0,this.lights=[],this.boltAge=1,this.city=i;const r=N2(e),s=I2(e),a=new wt({color:2830652,metalness:.8,roughness:.3}),o=new wt({color:1382430,metalness:.6,roughness:.5}),c=new Gt({color:10135224,transparent:!0,opacity:.35,depthWrite:!1});for(let p=0;p<rg;p+=1){const h=new Yt,g=new ze(new ai(.55,16,10),a);g.scale.set(1,.42,1.25),g.castShadow=!0,h.add(g);const _=[];for(let A=0;A<4;A+=1){const v=A*Math.PI/2+Math.PI/4,w=new ze(new Xt(1.1,.06,.1),o);w.position.set(Math.cos(v)*.55,.05,Math.sin(v)*.55),w.rotation.y=-v,h.add(w);const P=new ze(new Lo(.42,18).rotateX(-Math.PI/2),c);P.position.set(Math.cos(v)*1.05,.12,Math.sin(v)*1.05),h.add(P),_.push(P)}const x=new Gt({color:16773572,toneMapped:!1}),d=new ze(new rn(.18,.24,.2,12),x);d.position.y=-.28,h.add(d);const f=new ze(new ai(.07,8,6),new Gt({color:16719920,toneMapped:!1}));f.position.set(0,.1,-.7),h.add(f);const m=new Gt({map:r,color:16773572,transparent:!0,opacity:.32,blending:Oi,depthWrite:!1,side:Zn,fog:!1}),y=new ze(new rn(.2,1,1,24,1,!0),m);n.add(y);const S=new Gt({map:s,color:16773572,transparent:!0,opacity:.55,blending:Oi,depthWrite:!1}),b=new ze(new Lo(1,32).rotateX(-Math.PI/2),S);n.add(b),n.add(h),this.list.push({group:h,rotors:_,eye:x,beam:y,beamMat:m,pool:b,poolMat:S,x:0,y:30,z:0,tx:0,tz:0,sx:0,sz:0,sy:0,sweep:p*1.3,mode:"patrol",charge:0,aim:0,lost:0,cool:0,active:!1,bolt:0,lure:0,lx:0,lz:0,hunt:0,peak:0,rivalCool:0})}const l=e.quality==="low"?2:3;for(let p=0;p<l;p+=1){const h=new p1(16773572,900,40,.3,.5,2);n.add(h),n.add(h.target),this.lights.push(h)}this.boltPos=new Float32Array(3*12);const u=new $t;u.setAttribute("position",new Wn(this.boltPos,3)),this.boltMat=new Cp({color:9431295,transparent:!0,opacity:0,toneMapped:!1}),this.bolt=new Pp(u,this.boltMat),this.bolt.frustumCulled=!1,n.add(this.bolt),this.clear()}clear(){for(const e of this.list)e.active=!1,e.group.visible=!1,e.beam.visible=!1,e.pool.visible=!1;this.threat=0,this.locked=0}ensure(e,n,i){let r=this.list.filter(s=>s.active).length;for(const s of this.list){if(r>=Math.min(e,rg))break;if(s.active)continue;const a=this.city.roofs;let o=a[Math.floor(Math.random()*a.length)];for(let c=0;c<10&&Math.hypot(o.x-n,o.z-i)<30;c+=1)o=a[Math.floor(Math.random()*a.length)];s.active=!0,s.x=o.x,s.z=o.z,s.y=o.top+sg+6,s.tx=s.x,s.tz=s.z,s.sx=s.x,s.sz=s.z,s.sy=o.top,s.mode="patrol",s.charge=0,s.aim=0,s.lost=0,s.cool=0,s.lure=0,s.hunt=0,s.peak=0,s.rivalCool=0,s.group.visible=!0,s.beam.visible=!0,s.pool.visible=!0,r+=1}}decoy(e,n,i,r){let s=0;for(const a of this.list)a.active&&(Math.min(Math.hypot(a.x-e,a.z-n),Math.hypot(a.sx-e,a.sz-n))>r||(a.lure=i,a.lx=e,a.lz=n,a.mode="patrol",a.aim=0,a.charge=0,a.hunt=0,a.peak=0,s+=1));return s}hunt(e,n,i){let r=null,s=1/0;for(const a of this.list){if(!a.active||a.mode==="track"||a.lure>0)continue;const o=Math.hypot(a.x-e,a.z-n);o<s&&(s=o,r=a)}return r?(r.mode="track",r.hunt=i,r.aim=0,r.lost=0,r.charge=1,r.peak=0,!0):!1}get hunting(){let e=0;for(const n of this.list)n.active&&n.hunt>0&&(e+=1);return e}retarget(e,n,i){const r=this.city.roofs;for(let s=0;s<12;s+=1){const a=r[Math.floor(Math.random()*r.length)];if(Math.hypot(a.x-n,a.z-i)<42||s===11){e.tx=a.x+(Math.random()-.5)*6,e.tz=a.z+(Math.random()-.5)*6;return}}}update(e,n,i,r,s,a,o=null){this.threat=0,this.nearest=99,this.locked=0,this.boltAge=Math.min(1,this.boltAge+e*4),this.boltMat.opacity=(1-this.boltAge)*1;const c=[];for(const l of this.list){if(!l.active)continue;l.cool=Math.max(0,l.cool-e),l.rivalCool=Math.max(0,l.rivalCool-e);const u=Math.hypot(l.sx-i.x,l.sz-i.z),p=a!==null&&!s&&u<r.radius&&i.y>l.sy-2.5&&i.y<l.sy+4;let h=l.tx,g=l.tz,_=r.speed;if(l.lure>0)l.lure-=e,l.sweep+=e*2.2,h=l.lx+Math.cos(l.sweep)*2.5,g=l.lz+Math.sin(l.sweep)*2.5,_=r.speed*1.7,l.sx+=(l.lx+Math.cos(l.sweep*1.7)*1.4-l.sx)*Math.min(1,e*4),l.sz+=(l.lz+Math.sin(l.sweep*1.3)*1.4-l.sz)*Math.min(1,e*4),p?(l.charge+=e/(r.detect*1.6),l.charge>=1&&a&&(l.lure=0,l.mode="track",l.lost=0,l.aim=0,a.spotted())):l.charge=Math.max(0,l.charge-e*.6),l.lure<=0&&l.mode==="patrol"&&(l.lure=0,this.retarget(l,i.x,i.z));else if(l.mode==="patrol"){l.sweep+=e*.9;const C=3.2;l.sx+=(l.x+Math.cos(l.sweep)*C-l.sx)*Math.min(1,e*3),l.sz+=(l.z+Math.sin(l.sweep*1.3)*C-l.sz)*Math.min(1,e*3),Math.hypot(l.tx-l.x,l.tz-l.z)<2&&this.retarget(l,i.x,i.z),p?(l.charge+=e/r.detect,l.peak=Math.max(l.peak,l.charge),l.charge>=1&&a&&(l.mode="track",l.lost=0,l.aim=0,l.peak=0,a.spotted())):(l.charge=Math.max(0,l.charge-e*.6),l.charge<.05&&l.peak>.55&&a&&(l.peak=0,a.slipped()),l.charge<=0&&(l.peak=0))}else{const C=i.x-l.sx,N=i.z-l.sz,z=Math.hypot(C,N);if(z>.01){const D=Math.min(z,r.chase*e);l.sx+=C/z*D,l.sz+=N/z*D}h=l.sx,g=l.sz,_=r.chase*1.1,l.hunt>0&&(l.hunt=Math.max(0,l.hunt-e),l.lost=0),p?(l.lost=0,l.cool<=0&&(l.aim+=e/r.aim),l.aim>=1&&a&&(l.aim=0,l.cool=2.4,l.bolt=1,this.fire(l,i),a.zap(l.x,l.y,l.z))):(l.aim=Math.max(0,l.aim-e),l.lost+=e,(l.lost>2.6||a===null)&&(l.mode="patrol",l.charge=.3,this.retarget(l,i.x,i.z),a&&a.lost())),this.locked+=1}const x=h-l.x,d=g-l.z,f=Math.hypot(x,d);if(f>.05){const C=Math.min(f,_*e);l.x+=x/f*C,l.z+=d/f*C;let z=Math.atan2(x,d)-l.group.rotation.y;for(;z>Math.PI;)z-=Math.PI*2;for(;z<-Math.PI;)z+=Math.PI*2;l.group.rotation.y+=z*Math.min(1,e*3),l.group.rotation.x=Math.min(.3,C/Math.max(e,1e-4)/40)}const m=this.city.ground(l.x,l.z,1,999,0);l.y+=(m+sg-l.y)*Math.min(1,e*1.2),l.sy=this.city.ground(l.sx,l.sz,.1,999,0);const y=Math.sin(n*2+l.sweep)*.15;l.group.position.set(l.x,l.y+y,l.z);for(let C=0;C<4;C+=1)l.rotors[C].rotation.y+=e*40;const S=r.radius,b=new G(l.x,l.y-.35+y,l.z),A=new G(l.sx,l.sy+.04,l.sz),v=b.distanceTo(A);l.beam.position.copy(b).lerp(A,.5),l.beam.scale.set(S,v,S),l.beam.quaternion.setFromUnitVectors(new G(0,-1,0),A.clone().sub(b).normalize()),l.pool.position.copy(A),l.pool.scale.setScalar(S),o&&a&&l.lure>0&&l.rivalCool<=0&&Math.hypot(l.sx-o.x,l.sz-o.z)<S+.4&&Math.abs(o.y-l.sy)<3&&(l.rivalCool=3.5,this.fire(l,o),a.zapRival(l.x,l.y,l.z));const w=l.mode==="track",P=w?16730682:l.lure>0?12611839:l.charge>.05?16757575:16773572;l.beamMat.color.setHex(P),l.poolMat.color.setHex(P),l.eye.color.setHex(P),l.poolMat.opacity=.45+(p?.25:0)+(w?Math.sin(n*14)*.1:0);const R=Math.hypot(l.x-i.x,l.z-i.z);this.nearest=Math.min(this.nearest,R),this.threat=Math.max(this.threat,w?.6+l.aim*.4:l.charge*.6),c.push(l)}c.sort((l,u)=>Math.hypot(l.x-i.x,l.z-i.z)-Math.hypot(u.x-i.x,u.z-i.z));for(let l=0;l<this.lights.length;l+=1){const u=this.lights[l],p=c[l];if(!p){u.visible=!1;continue}u.visible=!0,u.position.set(p.x,p.y-.4,p.z),u.target.position.set(p.sx,p.sy,p.sz),u.color.copy(p.beamMat.color);const h=Math.hypot(p.x-p.sx,p.y-p.sy,p.z-p.sz);u.angle=Math.min(.9,Math.atan2(r.radius,h)*1.05),u.distance=h+12}}hover(e){for(const n of this.list)if(n.active){n.group.position.y=n.y+Math.sin(e*2+n.sweep)*.15;for(const i of n.rotors)i.rotation.y+=.6}}fire(e,n){this.boltAge=0;for(let r=0;r<12;r+=1){const s=r/11,a=r===0||r===11?0:.35;this.boltPos[r*3]=e.x+(n.x-e.x)*s+(Math.random()-.5)*a,this.boltPos[r*3+1]=e.y-.3+(n.y+1.1-e.y+.3)*s+(Math.random()-.5)*a,this.boltPos[r*3+2]=e.z+(n.z-e.z)*s+(Math.random()-.5)*a}const i=this.bolt.geometry.getAttribute("position");i.needsUpdate=!0}}const F2=3,O2=5,z2=7,k2=18;class B2{constructor(e,n){this.thrown=[],this.caches=[],this.city=n;const i=new wt({color:3804429,emissive:16722452,emissiveIntensity:2.5,roughness:.5});new wt({color:1710623,roughness:.6});const r=new Gt({color:16734778,toneMapped:!1});for(let c=0;c<F2;c+=1){const l=new Yt,u=new ze(new rn(.06,.06,.4,8),i);u.rotation.z=Math.PI/2,l.add(u);const p=new ze(new ai(.09,8,6),r);p.position.x=.22,l.add(p),l.visible=!1,e.add(l);const h=new ga(16726556,0,16,1.6);e.add(h),this.thrown.push({mesh:l,light:h,x:0,y:0,z:0,vx:0,vy:0,vz:0,flying:!1,burn:0,active:!1})}const s=new wt({color:9049874,roughness:.35,metalness:.3}),a=new wt({color:0,emissive:16730666,emissiveIntensity:2.2}),o=new Gt({color:16734778,transparent:!0,opacity:.55,blending:Oi,depthWrite:!1,toneMapped:!1});for(let c=0;c<O2;c+=1){const l=new Yt,u=new ze(new rn(.22,.22,.6,12),s);u.position.y=.3,u.castShadow=!0,l.add(u);const p=new ze(new rn(.235,.235,.1,12),a);p.position.y=.42,l.add(p);const h=new ze(new Do(.55,.7,32).rotateX(-Math.PI/2),o);h.position.y=.05,l.add(h),l.visible=!1,e.add(l),this.caches.push({group:l,ring:h,x:0,y:0,z:0,active:!1,respawn:0})}}reset(e,n,i){for(const r of this.thrown)r.active=!1,r.mesh.visible=!1,r.light.intensity=0;for(let r=0;r<this.caches.length;r+=1)this.placeCache(this.caches[r],e,n,i,r===0?8:20,r===0?26:90)}placeCache(e,n,i,r,s,a){const o=this.city.roofs;let c=o[0];for(let p=0;p<60;p+=1){c=o[Math.floor(Math.random()*o.length)];const h=Math.hypot(c.x-n,c.z-i);if(!(c===r||h<s||h>a)&&!this.caches.some(g=>g!==e&&g.active&&Math.hypot(g.x-c.x,g.z-c.z)<6))break}const l=c.skylight?c.siteX:c.x-c.hw*.45,u=c.skylight?c.siteZ:c.z+c.hd*.45;e.x=l,e.z=u,e.y=this.city.ground(l,u,.2,999,0),e.active=!0,e.respawn=0,e.group.position.set(l,e.y,u),e.group.visible=!0}cachesNear(e,n,i,r){for(const s of this.caches)s.active&&Math.hypot(s.x-e,s.z-n)<i&&r.push({x:s.x,y:s.y,z:s.z})}collect(e,n,i){for(const r of this.caches)if(!(!r.active||Math.hypot(r.x-e,r.z-i)>1.3||Math.abs(r.y-n)>1.6))return r.active=!1,r.group.visible=!1,r.respawn=35,!0;return!1}throw(e,n,i,r,s,a,o){const c=this.thrown.find(u=>!u.active)??this.thrown.reduce((u,p)=>u.burn<p.burn?u:p),l=Math.hypot(r,s)||1;return c.active=!0,c.flying=!0,c.burn=z2,c.x=e,c.y=n+1.5,c.z=i,c.vx=r/l*13+a*.4,c.vz=s/l*13+o*.4,c.vy=6.5,c.mesh.visible=!0,c.light.intensity=25,!0}update(e,n,i,r,s,a){for(const o of this.thrown){if(!o.active)continue;if(o.flying){o.vy-=k2*e;const l=o.x+o.vx*e,u=o.z+o.vz*e;this.city.ground(l,u,.05,999,0)>o.y+.2?(o.vx*=-.3,o.vz*=-.3):(o.x=l,o.z=u),o.y+=o.vy*e,o.mesh.rotation.z+=e*12,o.mesh.rotation.y+=e*5;const h=this.city.ground(o.x,o.z,.05,o.y+.3,0);if(o.y<=h+.05&&(o.y=h+.05,o.flying=!1,o.mesh.rotation.set(0,Math.random()*6,0),s.burst(o.x,o.y+.1,o.z,40,5,.5,.12,2.6,.6,.3,-3),a&&h>1&&a.landed(o.x,o.y,o.z)),o.y<-2){o.active=!1,o.mesh.visible=!1,o.light.intensity=0;continue}Math.random()<e*50&&s.emit({x:o.x,y:o.y,z:o.z,vx:0,vy:.5,vz:0,life:.4,size:.1,r:2.6,g:.7,b:.3,lift:1})}else if(o.burn-=e,Math.random()<e*30&&s.emit({x:o.x+(Math.random()-.5)*.2,y:o.y+.15,z:o.z+(Math.random()-.5)*.2,vx:(Math.random()-.5)*.6,vy:1.5+Math.random()*1.5,vz:(Math.random()-.5)*.6,life:.6,size:.12,r:2.6,g:.8,b:.4,lift:1}),o.burn<=0){o.active=!1,o.mesh.visible=!1,o.light.intensity=0;continue}o.mesh.position.set(o.x,o.y,o.z),o.light.position.set(o.x,o.y+.6,o.z);const c=Math.min(1,o.burn/1.2);o.light.intensity=(22+Math.sin(n*37)*5+Math.sin(n*13)*4)*c}for(const o of this.caches){if(!o.active){o.respawn-=e,o.respawn<=0&&a&&this.placeCache(o,i,r,null,18,70);continue}o.ring.rotation.y=n,o.ring.scale.setScalar(1+Math.sin(n*3+o.x)*.15),o.group.position.y=o.y+Math.max(0,Math.sin(n*2+o.z))*.08}}}class H2{constructor(){this.value=0,this.peak=0,this.moves=0,this.pops=[],this.fresh=9}reset(){this.value=0,this.peak=0,this.moves=0,this.pops.length=0,this.fresh=9}get mult(){return 1+this.value*2}get speed(){return this.value*.12}add(e,n,i,r,s){this.value=Math.min(1,this.value+e),this.peak=Math.max(this.peak,this.value),this.moves+=1,this.fresh=0,this.pops.length>5&&this.pops.shift(),this.pops.push({text:n,x:i,y:r,z:s,age:0})}lose(e){this.value*=1-e}update(e,n){this.fresh+=e,this.fresh>2.5&&(this.value=Math.max(0,this.value-e*(n?.035:.09)));for(let i=this.pops.length-1;i>=0;i-=1)this.pops[i].age+=e,this.pops[i].age>1.4&&this.pops.splice(i,1)}}function xx(t){const e=new Gt({color:t,transparent:!0,opacity:.22,blending:Oi,depthWrite:!1,side:Zn,fog:!1}),n=new ze(new rn(.55,.9,60,20,1,!0),e);return n.position.y=30,n}function G2(){const t=new Yt,e=new ze(new Xt(.7,.5,.55),new wt({color:9071172,roughness:.8}));e.castShadow=!0;const n=new ze(new Xt(.72,.08,.57),new wt({color:16754240,emissive:16747040,emissiveIntensity:2})),i=new Yt;i.add(e,n),i.position.y=.6,t.add(i),t.add(xx(16754240));const r=new ga(16754240,20,10,2);return r.position.y=1.4,t.add(r),{group:t,light:r,place(s,a,o){t.position.set(s,a,o)},update(s){i.rotation.y=s*1.2,i.position.y=.6+Math.sin(s*2.5)*.1}}}function V2(){const t=new Yt,e=new Gt({color:6160271,transparent:!0,opacity:.8,blending:Oi,depthWrite:!1,side:Zn}),n=new ze(new Do(2.1,2.4,48).rotateX(-Math.PI/2),e);n.position.y=.06,t.add(n);const i=new ze(new Do(.9,1,40).rotateX(-Math.PI/2),e);i.position.y=.07,t.add(i);const r=new ze(new rn(.08,.1,2.2,8),new wt({color:3159100,metalness:.8,roughness:.3}));r.position.y=1.1,r.castShadow=!0,t.add(r);const s=new ze(new ai(.22,12,8),new Gt({color:6160271,toneMapped:!1}));s.position.y=2.3,t.add(s),t.add(xx(6160271));const a=new ga(6160271,18,10,2);return a.position.y=2.2,t.add(a),{group:t,light:a,place(o,c,l){t.position.set(o,c,l)},update(o){const c=1+o*.8%1*.25;i.scale.setScalar(1+o*.9%1*1.8),n.scale.setScalar(c),e.opacity=.6+Math.sin(o*4)*.2}}}function _f(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let ag=null,Ol=null;function W2(t){if(Ol&&t===ag)return Ol;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,a=_f(t.objective,i.left,i.top),o=_f(t.pause,s,i.top),c=_f(t.actions,s,n-i.bottom);let l=s;for(const p of[t.pause,t.counters])p&&p.top+p.bottom<n&&p.left>a.r&&(l=Math.min(l,p.left));const u=t.shape==="upright";return ag=t,Ol={shape:u?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:a,pause:o,buttons:c,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,r.top)},tight:!u&&t.shape==="short"&&r.bottom-r.top<150},Ol}const Ht=new G,xf=new G,og="600 12px system-ui, -apple-system, Segoe UI, sans-serif",mr=[];function X2(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function q2(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=Math.max(0,.55-n.health)/.55,c=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),l=Math.min(.75,o*.4*c+(n.reducedMotion?0:n.hurt*.5));if(l>.01){const C=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);C.addColorStop(0,"rgba(190, 30, 20, 0)"),C.addColorStop(1,`rgba(190, 30, 20, ${l.toFixed(3)})`),i.fillStyle=C,i.fillRect(0,0,r,s)}const u=n.camera;u.getWorldDirection(xf);const p=Math.atan2(xf.x,-xf.z),h=W2(e),g=h.shape!=="wide";let _=Math.min(360,r*.5),x=r/2,d=18,f=0,m=r,y=0,S=s;if(g){const C=h.slot.r-h.slot.l;h.shape==="side"&&C>=150?(_=Math.min(360,C),x=(h.slot.l+h.slot.r)/2,d=h.slot.t+10,y=h.clear.t):(_=Math.min(360,h.clear.r-h.clear.l),x=(h.clear.l+h.clear.r)/2,d=h.clear.t+10,y=d+24),m=h.shape==="side"?h.clear.r:r,S=Math.max(y+60,h.clear.b)}else{const C=Math.max(r/2-_/2,h.slot.l),N=Math.min(C+_,h.slot.r);N-C>=150?(_=N-C,x=(C+N)/2,d=h.slot.t+10,y=Math.max(h.clear.t,d+24)):(_=Math.min(360,h.clear.r-h.clear.l),x=(h.clear.l+h.clear.r)/2,d=h.clear.t+10,y=d+24),f=h.clear.l,m=h.clear.r,S=Math.max(y+60,h.clear.b)}i.font=og,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(x-_/2,d-10,_,20);const b=Math.PI*.6,A=C=>{let N=C-p;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;return Math.abs(N)>b?null:x+N/b*(_/2-8)},v=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[C,N]of v){const z=A(N);z!==null&&(i.fillStyle=C==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(C,z,d))}for(let C=0;C<8;C+=1){const N=A(C/8*Math.PI*2+Math.PI/8);N!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(N-.5,d-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(x,d+15),i.lineTo(x-5,d+21),i.lineTo(x+5,d+21),i.closePath(),i.fill();const w=g?34:46;mr.length=0;const P=Math.tan(u.fov*Math.PI/360);for(const C of n.markers){if(Math.hypot(C.x-n.playerX,C.z-n.playerZ)<6||(Ht.set(C.x,C.y,C.z).applyMatrix4(u.matrixWorldInverse),Ht.z>=-.1))continue;const N=r/2+Ht.x/(-Ht.z*P*u.aspect)*(r/2),z=s/2-Ht.y/(-Ht.z*P)*(s/2);N>f+w&&N<m-w&&z>y+12&&z<S-26&&mr.push(N,z+9,24,16)}const R=(C,N,z,D)=>{for(let Y=0;Y<mr.length;Y+=4)if(Math.abs(mr[Y]-C)<mr[Y+2]+z&&Math.abs(mr[Y+1]-N)<mr[Y+3]+D)return!0;return!1};for(const C of n.markers){const N=Math.hypot(C.x-n.playerX,C.z-n.playerZ),z=Math.atan2(C.x-u.position.x,-(C.z-u.position.z)),D=A(z);i.fillStyle=C.color,D!==null&&(i.beginPath(),i.arc(D,d+6,3,0,Math.PI*2),i.fill()),Ht.set(C.x,C.y,C.z).applyMatrix4(u.matrixWorldInverse);const Y=-Ht.z;let re=0,H=0,W=!1;if(Y>.1&&(re=r/2+Ht.x/(Y*P*u.aspect)*(r/2),H=s/2-Ht.y/(Y*P)*(s/2),W=re>f+w&&re<m-w&&H>y+12&&H<S-26),N<6)continue;const B=C.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(W){const X=6*B;i.globalAlpha=Math.min(1,.35+N/40),i.beginPath(),i.moveTo(re,H-X),i.lineTo(re+X,H),i.lineTo(re,H+X),i.lineTo(re-X,H),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(N)} m`,re,H+X+11),i.globalAlpha=1}else{let X=Ht.x,j=-Ht.y;Y<=.1&&(j=Math.abs(j)+Math.abs(Ht.z)*.5+.001,Math.abs(X)<.001&&(X=.001));const he=Math.atan2(j,X),Ae=Math.max(20,(m-f)/2-w),se=Math.max(20,(S-y)/2-18),xe=1/Math.max(Math.abs(Math.cos(he))/Ae,Math.abs(Math.sin(he))/se),de=(f+m)/2+Math.cos(he)*xe;let k=(y+S)/2+Math.sin(he)*xe;const te=`${Math.round(N)} m`,Se=de-Math.cos(he)*26,$e=-Math.sin(he)*20;let Ce=!0;{const Ve=i.measureText(te).width/2+3;Ce=!1;for(let Be=0;Be<28&&!Ce;Be+=1)for(const Oe of Be===0?[1]:[1,-1]){const je=k+Oe*Be*8;if(!(je<y+10||je>S-10)&&!(R(de,je,13,10)||R(Se,je+$e,Ve,9))){k=je,Ce=!0;break}}Ce&&mr.push(de,k,13,10,Se,k+$e,Ve,9)}i.save(),i.translate(de,k),i.rotate(he),i.beginPath(),i.moveTo(11*B,0),i.lineTo(-6,-7*B),i.lineTo(-2,0),i.lineTo(-6,7*B),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",Ce&&i.fillText(te,Se,k+$e)}}if(n.pops&&n.pops.length>0){i.font="700 15px system-ui, -apple-system, Segoe UI, sans-serif";for(const C of n.pops){Ht.set(C.x,C.y,C.z).applyMatrix4(u.matrixWorldInverse);const N=-Ht.z;if(N<=.1)continue;const z=r/2+Ht.x/(N*P*u.aspect)*(r/2),D=s/2-Ht.y/(N*P)*(s/2)-C.age*(n.reducedMotion?0:36);D<y+20||D>S-20||z<f+40||z>m-40||(i.globalAlpha=Math.max(0,Math.min(1,(1.4-C.age)*2)),i.fillStyle="rgba(6, 10, 18, 0.7)",i.fillText(C.text,z+1,D+1),i.fillStyle="rgba(140, 240, 255, 1)",i.fillText(C.text,z,D))}i.globalAlpha=1,i.font=og}if(n.glow&&!n.reducedMotion){const C=Math.max(0,n.glow.flow-.7)/.3,N=n.glow.hunted*(.5+.5*Math.sin(n.time*6));if(C>.01||N>.01){const z=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.38,r/2,s/2,Math.hypot(r,s)*.56);z.addColorStop(0,"rgba(0, 0, 0, 0)"),z.addColorStop(1,N>C*.5?`rgba(255, 60, 50, ${(N*.28).toFixed(3)})`:`rgba(70, 224, 255, ${(C*.22).toFixed(3)})`),i.fillStyle=z,i.fillRect(0,0,r,s)}}if(n.channel){Ht.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(u.matrixWorldInverse);const C=-Ht.z;if(C>.1){const N=r/2+Ht.x/(C*P*u.aspect)*(r/2),z=s/2-Ht.y/(C*P)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(N,z,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(N,z,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const Y2=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,$2=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ys=class Ys{constructor(e){this.count=0,this.geometry=new $t,this.capacity=e,this.data=new Float32Array(e*Ys.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Wn(this.positions,3).setUsage(Wu)),this.geometry.setAttribute("aColor",new Wn(this.colors,4).setUsage(Wu)),this.geometry.setAttribute("aSize",new Wn(this.sizes,1).setUsage(Wu)),this.material=new Mn({vertexShader:Y2,fragmentShader:$2,uniforms:{uScale:{value:600}},blending:Oi,depthWrite:!1,transparent:!0}),this.points=new s1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*Ys.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,c,l,u,p=0){for(let h=0;h<r;h+=1){const g=Math.random()*Math.PI*2,_=Math.random()*2-1,x=Math.sqrt(1-_*_),d=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(g)*x*d,vy:_*d*.6+s*.2,vz:Math.sin(g)*x*d,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:c,g:l,b:u,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=Ys.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const p=this.count*s;if(p!==o)for(let h=0;h<s;h+=1)r[o+h]=r[p+h];continue}const c=Math.max(0,1-r[o+13]*e);r[o+3]*=c,r[o+4]=r[o+4]*c+r[o+12]*e,r[o+5]*=c,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const l=r[o+6]/r[o+7],u=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*l),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};Ys.STRIDE=14;let hd=Ys;class K2{constructor(e,n){this.pos=new G,this.carrying=!1,this.stagger=0,this.speed=6,this.lastTop=0,this.leap=0,this.leapFrom=0,this.heading=0,this.moving=0,this.climbing=!1,this.time=0,this.city=n,this.figure=_x(8000848,16727972,16739024),e.add(this.figure.group);const i=new ga(16727972,6,6,2);i.position.y=1.4,this.figure.group.add(i)}place(e,n){this.lastTop=this.city.ground(e,n,.3,999,0),this.pos.set(e,this.lastTop,n),this.leap=0,this.climbing=!1,this.stagger=1.5,this.carrying=!1,this.figure.group.position.copy(this.pos)}update(e,n,i,r,s=1){this.time+=e,this.stagger=Math.max(0,this.stagger-e);const a=n-this.pos.x,o=i-this.pos.z,c=Math.hypot(a,o);let l=0;if(r&&this.stagger<=0&&c>.3){l=Math.min(c,this.speed*s*(this.leap>0?1.15:1)*e);const h=this.pos.x+a/c*l,g=this.pos.z+o/c*l,_=this.city.ground(h,g,.3,999,0);this.climbing=_>=2&&_>this.pos.y+.7,this.climbing?(this.leap=0,this.pos.y=Math.min(_,this.pos.y+this.speed*1.6*s*e),this.lastTop=this.pos.y):(this.pos.x=h,this.pos.z=g);let x=Math.atan2(a,o)-this.heading;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;this.heading+=x*Math.min(1,e*10)}this.moving+=((l>0?1.2:0)-this.moving)*Math.min(1,e*8);const u=this.city.ground(this.pos.x,this.pos.z,.3,999,0);this.climbing||(u<2?(this.leap===0&&(this.leapFrom=this.lastTop),this.leap+=l,this.pos.y=this.leapFrom+Math.sin(Math.min(1,this.leap/14)*Math.PI)*2.6):(this.leap>0&&(this.leap=0),this.lastTop=u,this.pos.y+=(u-this.pos.y)*Math.min(1,e*(u>this.pos.y?14:9))));const p=this.figure.group;return p.position.copy(this.pos),p.rotation.y=this.heading,this.figure.update(e,{time:this.time,speed:this.moving,air:this.leap>0,hang:this.climbing,vault:0,carrying:this.carrying,hurt:this.stagger>1?.5:0}),c}}class Z2 extends Ap{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Xt;e.deleteAttribute("uv");const n=new wt({side:fn}),i=new wt,r=new ga(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ze(e,n);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new ac(e,i,6),o=new Bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new ze(e,Ls(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new ze(e,Ls(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const u=new ze(e,Ls(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const p=new ze(e,Ls(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const h=new ze(e,Ls(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const g=new ze(e,Ls(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(const n of e)n.dispose()}}function Ls(t){return new u1({color:0,emissive:16777215,emissiveIntensity:t})}const za=[-56,-42,-28,-14,10,24,38,52],lg=0;function vi(t,e,n,i,r,s,a,o=-1){return{minX:t-n,maxX:t+n,minZ:e-i,maxZ:e+i,bottom:r,top:s,glass:o,roof:a}}function yf(t,e,n,i,r){const s=new Xt(t,e,n),a=s.getAttribute("uv");for(let o=0;o<6;o+=1){let c=1,l=1;o<2?(c=n/i,l=e/i):o<4?(c=t/r,l=n/r):(c=t/i,l=e/i);for(let u=0;u<4;u+=1){const p=o*4+u;a.setXY(p,a.getX(p)*c,a.getY(p)*l)}}return s}function Q2(t,e){const n=uu(20261218),i=t.quality==="high",r=t.quality==="low";e.background=new Ke(725024),e.fog=new Tp(1055276,r?.016:.012);const s=new No(t.renderer),a=new Z2,o=s.fromScene(a,.04).texture;e.environment=o,e.environmentIntensity=.12;const c=new rx(4874122,1182736,.55);e.add(c);const l=new cd(9414358,.7);l.position.set(30,60,20),l.castShadow=!0;const u=r?1024:i?2048:1536;l.shadow.mapSize.set(u,u),l.shadow.camera.left=-30,l.shadow.camera.right=30,l.shadow.camera.top=30,l.shadow.camera.bottom=-30,l.shadow.camera.near=1,l.shadow.camera.far=140,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.shadow.radius=i?2.5:1.5,e.add(l),e.add(l.target);const p=[Fl(t,11,[64,66,74],["#ffcf8a","#ffb066","#fff0c8"]),Fl(t,23,[70,58,56],["#ffd59a","#9fd3ff","#ffe4b0"]),Fl(t,37,[48,56,66],["#8fd8ff","#c9f2ff","#ffc4f0"])],h=C2(t,5),g=new wt({map:h.map,roughnessMap:h.rough,roughness:1,metalness:.15,envMapIntensity:1.4}),_=p.map($=>new wt({map:$.map,emissiveMap:$.glow,emissive:16777215,emissiveIntensity:1.1,roughness:.55,metalness:.2})),x=new Gt({visible:!1}),d=new wt({color:1777447,roughness:.6,metalness:.5}),f=new wt({color:5857387,roughness:.35,metalness:.85}),m=new wt({color:2830136,roughness:.4,metalness:.3}),y=D2(t,3),S=[],b=[],A=[],v=[],w=za.length,P=[];for(let $=0;$<w;$+=1)for(let ee=0;ee<w;ee+=1)P.push(15+n()*15+Math.sin(ee*.9)*3+Math.cos($*.7)*3);const R=$=>$<4?0:1;for(let $=0;$<12;$+=1)for(let ee=0;ee<w;ee+=1)for(let ge=0;ge<w;ge+=1){const ue=ee*w+ge,me=[[ee-1,ge],[ee+1,ge],[ee,ge-1],[ee,ge+1]];for(const[T,M]of me){if(T<0||M<0||T>=w||M>=w||R(T)!==R(ee)||R(M)!==R(ge))continue;const O=T*w+M;P[ue]>P[O]+2.3&&(P[ue]=P[O]+2.3)}}const C=1,N=6;let z=0;const D=new Yt;e.add(D);for(let $=0;$<w;$+=1)for(let ee=0;ee<w;ee+=1){const ge=za[ee]+(n()-.5)*1.2,ue=za[$]+(n()-.5)*1.2,me=5+n()*1.4,T=5+n()*1.4,M=Math.round(P[$*w+ee]*2)/2,O=b.length,ce=ee===C&&$===N;ce&&(z=O);const ae=!ce&&n()<.3,_e=_[Math.floor(n()*_.length)],pe=yf(me*2,M,T*2,4,8),ne=new ze(pe,[_e,_e,ae?x:g,d,_e,_e]);ne.position.set(ge,M/2,ue),ne.castShadow=!0,ne.receiveShadow=!0,D.add(ne);const oe={x:ge,z:ue,top:M,hw:me,hd:T,col:ee,row:$,siteX:ge,siteZ:ue,skylight:ae};if(b.push(oe),ae){const L=me*.48,J=T*.48,ie=[[ge,ue-(T+J)/2,me,(T-J)/2],[ge,ue+(T+J)/2,me,(T-J)/2],[ge-(me+L)/2,ue,(me-L)/2,J],[ge+(me+L)/2,ue,(me-L)/2,J]];for(const[le,Re,Ue,we]of ie){S.push(vi(le,Re,Ue,we,M-.6,M,O));const Xe=new ze(yf(Ue*2,.6,we*2,4,8),g);Xe.position.set(le,M-.3,Re),Xe.receiveShadow=!0,Xe.castShadow=!0,D.add(Xe)}S.push(vi(ge,ue,me,T,0,M-7,O)),S.push(vi(ge,ue-(T+J)/2,me,(T-J)/2,0,M-.6,O)),S.push(vi(ge,ue+(T+J)/2,me,(T-J)/2,0,M-.6,O)),S.push(vi(ge-(me+L)/2,ue,(me-L)/2,J,0,M-.6,O)),S.push(vi(ge+(me+L)/2,ue,(me-L)/2,J,0,M-.6,O));const U=new ze(new is(L*2,J*2).rotateX(-Math.PI/2),new wt({color:3811868,emissive:16754784,emissiveIntensity:.35,roughness:.4}));U.position.set(ge,M-6.98,ue),D.add(U);const V=new ze(new Xt(L*2,7,J*2),new wt({color:2761760,emissive:5913120,emissiveIntensity:.4,side:fn}));V.position.set(ge,M-3.5,ue),D.add(V);const Z=new wt({map:y,color:10470634,transparent:!0,opacity:.6,roughness:.05,metalness:.4,emissive:16777215,emissiveIntensity:0,depthWrite:!1,envMapIntensity:3}),fe=new ze(new Xt(L*2,.12,J*2),Z);fe.position.set(ge,M-.06,ue),D.add(fe);const Me=vi(ge,ue,L,J,M-.2,M,O,A.length);S.push(Me),A.push({solid:Me,mesh:fe,material:Z,crack:0,broken:0,x:ge,z:ue,top:M}),oe.siteX=ge,oe.siteZ=ue+(T+J)/2}else{S.push(vi(ge,ue,me,T,0,M,O));const L=2+Math.floor(n()*3);for(let J=0;J<L;J+=1){const ie=n(),U=n()*Math.PI*2,V=3.4+n()*1.2,Z=Math.max(ge-me+1.7,Math.min(ge+me-1.7,ge+Math.cos(U)*V)),fe=Math.max(ue-T+1.7,Math.min(ue+T-1.7,ue+Math.sin(U)*V));if(ie<.55){const Me=.8+n()*.6,le=.8+n()*.6,Re=.8+n()*.6,Ue=new ze(new Xt(Me*2,le,Re*2),f);Ue.position.set(Z,M+le/2,fe),Ue.castShadow=!0,Ue.receiveShadow=!0,D.add(Ue);const we=new ze(new rn(Math.min(Me,Re)*.6,Math.min(Me,Re)*.6,.06,16),d);we.position.set(Z,M+le+.03,fe),D.add(we),S.push(vi(Z,fe,Me,Re,M,M+le,O))}else if(ie<.8){const Me=new ze(yf(3,2.6,3,4,8),[_[0],_[0],g,d,_[0],_[0]]);Me.position.set(Z,M+1.3,fe),Me.castShadow=!0,Me.receiveShadow=!0,D.add(Me);const le=new ze(new ai(.12,8,6),new Gt({color:16767392}));le.position.set(Z,M+2.2,fe+1.55),D.add(le),S.push(vi(Z,fe,1.5,1.5,M,M+2.6,O))}else{const Me=new Yt,le=new ze(new rn(1.2,1.2,2.2,18),new wt({color:5981750,roughness:.8}));le.position.y=2.6,le.castShadow=!0;const Re=new ze(new Lp(1.3,.8,18),d);Re.position.y=4.1,Me.add(le,Re);for(let Ue=0;Ue<4;Ue+=1){const we=new ze(new rn(.07,.07,1.5,6),f);we.position.set(Math.cos(Ue*1.57+.78)*.9,.75,Math.sin(Ue*1.57+.78)*.9),Me.add(we)}Me.position.set(Z,M,fe),D.add(Me),S.push(vi(Z,fe,1.2,1.2,M+1.4,M+3.8,O))}}}const ye=.25;for(const[L,J,ie,U]of[[ge,ue-T,me,.12],[ge,ue+T,me,.12],[ge-me,ue,.12,T],[ge+me,ue,.12,T]]){const V=new ze(new Xt(ie*2,ye,U*2),m);V.position.set(L,M+ye/2,J),D.add(V)}if(M>24&&n()<.6){const L=new ze(new rn(.05,.08,6,6),f);L.position.set(ge+me-.8,M+3,ue-T+.8),D.add(L);const J=new ze(new ai(.16,8,6),new Gt({color:16722474}));J.position.set(ge+me-.8,M+6.1,ue-T+.8),J.name="blink",D.add(J)}}D.traverse($=>{$.matrixAutoUpdate=!1,$.updateMatrix()});const Y=["#ff3fa4","#3ff0ff","#ffb43f","#9a6bff","#5dff8f"],re=[];let H=0;for(const $ of b){if(n()>.45)continue;const ee=Y[H%Y.length],ge=L2(t,H,ee);H+=1;const ue=new ze(new is(4.2,1.05),new Gt({map:ge,toneMapped:!1,color:14211288})),me=Math.floor(n()*4),T=4+n()*Math.max(2,$.top-8);if(me===0?ue.position.set($.x,T,$.z+$.hd+.05):me===1?(ue.position.set($.x,T,$.z-$.hd-.05),ue.rotation.y=Math.PI):me===2?(ue.position.set($.x+$.hw+.05,T,$.z),ue.rotation.y=Math.PI/2):(ue.position.set($.x-$.hw-.05,T,$.z),ue.rotation.y=-Math.PI/2),ue.name="sign",D.add(ue),re.length<(r?3:i?7:5)&&n()<.7){const M=new ga(new Ke(ee),30,16,2),O=new G(0,0,1.4).applyEuler(ue.rotation);M.position.copy(ue.position).add(O),e.add(M),re.push(M)}}const W=new Cp({color:10134453}),B=($,ee)=>b[ee*w+$],X=($,ee)=>{const ge=Math.max($.top+4.2,ee.top+3.6),ue=$.x+Math.sign(ee.x-$.x)*($.hw-1.4)*(Math.abs(ee.x-$.x)>1?1:0),me=$.z+Math.sign(ee.z-$.z)*($.hd-1.4)*(Math.abs(ee.z-$.z)>1?1:0),T=ee.x-Math.sign(ee.x-$.x)*(ee.hw-2.5)*(Math.abs(ee.x-$.x)>1?1:0),M=ee.z-Math.sign(ee.z-$.z)*(ee.hd-2.5)*(Math.abs(ee.z-$.z)>1?1:0),O=new G(ue,ge,me),ce=new G(T,ee.top+2.2,M),ae=ce.clone().sub(O),_e=ae.length();ae.normalize(),v.push({a:O,b:ce,dir:ae,length:_e,base:$.top});const pe=new ze(new rn(.1,.14,ge-$.top,8),f);pe.position.set(ue,(ge+$.top)/2,me),pe.castShadow=!0;const ne=new ze(new rn(.1,.14,2.4,8),f);ne.position.set(T,ee.top+1.2,M);const oe=new ze(new ai(.2,10,8),new Gt({color:4645119}));oe.position.set(ue,ge+.3,me),oe.name="zipBeacon";const ye=[];for(let J=0;J<=16;J+=1){const ie=J/16;ye.push(new G().lerpVectors(O,ce,ie).add(new G(0,-Math.sin(ie*Math.PI)*_e*.015,0)))}const L=new Pp(new $t().setFromPoints(ye),W);D.add(pe,ne,oe,L)};for(const $ of[1,4,6])X(B(3,$),B(4,$)),X(B(4,$===6?5:$+1),B(3,$===6?5:$+1));for(const $ of[0,2,5,7])X(B($,3),B($,4)),X(B($===7?6:$+1,4),B($===7?6:$+1,3));const j=P2(t,9);j.map.repeat.set(30,30),j.rough.repeat.set(30,30);const he=new ze(new is(400,400).rotateX(-Math.PI/2),new wt({map:j.map,roughnessMap:j.rough,metalness:.3,envMapIntensity:2}));he.position.y=lg,he.receiveShadow=!0,e.add(he);const Ae=r?90:160,se=new Xt(1,1,1),xe=Fl(t,51,[40,44,52],["#ffcf8a","#8fd8ff","#ffe4b0"]);xe.map.repeat.set(3,10),xe.glow.repeat.set(3,10);const de=new ac(se,new wt({map:xe.map,emissiveMap:xe.glow,emissive:16777215,emissiveIntensity:1.2,roughness:.7}),Ae),k=new St;for(let $=0;$<Ae;$+=1){const ee=$/Ae*Math.PI*2+n()*.05,ge=90+n()*110,ue=30+n()*80,me=10+n()*14;k.compose(new G(Math.cos(ee)*ge,ue/2,Math.sin(ee)*ge),new ps().setFromEuler(new ki(0,n()*Math.PI,0)),new G(me,ue,me)),de.setMatrixAt($,k)}e.add(de);for(let $=0;$<5;$+=1){const ee=$*1.3+.4,ge=new ze(new rn(6,8,150,6),new wt({map:xe.map,emissiveMap:xe.glow,emissive:16777215,emissiveIntensity:1,roughness:.6}));ge.position.set(Math.cos(ee)*150,75,Math.sin(ee)*150),e.add(ge);const ue=new ze(new rn(4,6,6,6,1,!0),new Gt({color:new Ke(Y[$%Y.length]),toneMapped:!1,side:Zn}));ue.position.set(ge.position.x,153,ge.position.z),e.add(ue)}const te=r?24:48,Se=new Xt(1.9,.5,.25),$e=new Gt({color:16777215,toneMapped:!1}),Ce=new ac(Se,$e,te),Ve=[];for(let $=0;$<te;$+=1){const ee=$%2,ge=$%4<2?1:-1;Ve.push({lane:(ge>0?2.5:-2.5)+(n()-.5),along:n()*240-120,speed:ge*(9+n()*7),axis:ee}),Ce.setColorAt($,ge>0?new Ke(3,2.8,2.2):new Ke(3,.2,.15))}e.add(Ce);const Be=(za[3]+za[4])/2,Oe=new Gt({color:16763274,toneMapped:!1}),je=new ac(new ai(.35,8,6),Oe,40);for(let $=0;$<40;$+=1){const ee=$%20*12-114,ge=$%2===0?5.2:-5.2;k.makeTranslation($<20?Be+ge:ee,6,$<20?ee:Be+ge),je.setMatrixAt($,k)}e.add(je);const dt=r?2500:i?9e3:5500,Ge=new Float32Array(dt*2*3),at=new Float32Array(dt*2);for(let $=0;$<dt;$+=1){const ee=n()*60,ge=n()*40,ue=n()*60;for(let me=0;me<2;me+=1)Ge[($*2+me)*3]=ee,Ge[($*2+me)*3+1]=ge,Ge[($*2+me)*3+2]=ue,at[$*2+me]=me}const It=new $t;It.setAttribute("position",new Wn(Ge,3)),It.setAttribute("aEnd",new Wn(at,1));const pt={uTime:{value:0},uFocus:{value:new G},uFlash:{value:0}},At=new Mn({uniforms:pt,transparent:!0,depthWrite:!1,blending:Oi,vertexShader:`
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uFocus;
      varying float vA;
      void main() {
        vec3 box = vec3(60.0, 40.0, 60.0);
        vec3 fall = vec3(2.0, -26.0, 1.0) * uTime;
        vec3 p = mod(position + fall - uFocus + box * 0.5, box) - box * 0.5 + uFocus;
        p += vec3(0.05, -0.9, 0.025) * aEnd;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = (1.0 - aEnd * 0.8) * clamp(1.0 - length(mv.xyz) / 34.0, 0.0, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uFlash;
      varying float vA;
      void main() { gl_FragColor = vec4(vec3(0.55, 0.65, 0.8) * (0.4 + uFlash * 2.0), vA * 0.5); }`}),bt=new i1(It,At);bt.frustumCulled=!1,e.add(bt);const rt=new Gt({color:2761792,transparent:!0,opacity:.55,depthWrite:!1,fog:!1,side:fn}),F=new ze(new ai(320,24,12,0,Math.PI*2,0,Math.PI/2),rt);e.add(F);const tt=[];D.traverse($=>{($.name==="blink"||$.name==="zipBeacon")&&tt.push($)});const Ye={solids:S,roofs:b,glass:A,zips:v,startRoof:z,sun:l,flash:0,struck:!1,support:null,ground($,ee,ge,ue,me){let T=lg,M=null;const O=ge*.7;for(const ce of S)ce.glass>=0&&A[ce.glass].broken>0||$+O<ce.minX||$-O>ce.maxX||ee+O<ce.minZ||ee-O>ce.maxZ||ce.top>ue+me||ce.top>T&&(T=ce.top,M=ce);return Ye.support=M,T},push($,ee,ge,ue){let me=null;for(const T of S){if(T.glass>=0&&A[T.glass].broken>0||T.top<=$.y+ue||T.bottom>=$.y+ge)continue;const M=Math.max(T.minX,Math.min(T.maxX,$.x)),O=Math.max(T.minZ,Math.min(T.maxZ,$.z)),ce=$.x-M,ae=$.z-O,_e=ce*ce+ae*ae;if(!(_e>=ee*ee)){if(_e>1e-8){const pe=Math.sqrt(_e);$.x+=ce/pe*(ee-pe),$.z+=ae/pe*(ee-pe)}else{const pe=$.x-T.minX,ne=T.maxX-$.x,oe=$.z-T.minZ,ye=T.maxZ-$.z,L=Math.min(pe,ne,oe,ye);L===pe?$.x=T.minX-ee:L===ne?$.x=T.maxX+ee:L===oe?$.z=T.minZ-ee:$.z=T.maxZ+ee}(!me||T.top>me.top)&&(me=T)}}return me},ray($,ee){let ge=1;const ue=ee.x-$.x,me=ee.y-$.y,T=ee.z-$.z;for(const M of S){if(M.glass>=0)continue;let O=0,ce=ge;const ae=[[$.x,ue,M.minX,M.maxX],[$.y,me,M.bottom,M.top],[$.z,T,M.minZ,M.maxZ]];let _e=!1;for(const[pe,ne,oe,ye]of ae){if(Math.abs(ne)<1e-9){if(pe<oe||pe>ye){_e=!0;break}continue}let L=(oe-pe)/ne,J=(ye-pe)/ne;if(L>J){const ie=L;L=J,J=ie}if(O=Math.max(O,L),ce=Math.min(ce,J),O>ce){_e=!0;break}}!_e&&O<ge&&(ge=O)}return ge},update($,ee,ge,ue){pt.uTime.value=ee,pt.uFocus.value.copy(ge),l.position.set(ge.x+30,ge.y+50,ge.z+20),l.target.position.copy(ge),Ye.struck=!1,Math.random()<$/14&&(Ye.flash=1,Ye.struck=!0),Ye.flash=Math.max(0,Ye.flash-$*2.2);const me=Ye.flash>0?Ye.flash*(.6+.4*Math.sin(ee*60)):0;c.intensity=.55+me*ue*2.5,pt.uFlash.value=me*ue,rt.color.setRGB(.16+me*ue*.5,.14+me*ue*.5,.25+me*ue*.6);for(let T=0;T<tt.length;T+=1)tt[T].visible=Math.sin(ee*2.4+T*1.7)>-.2;for(let T=0;T<Ve.length;T+=1){const M=Ve[T];M.along+=M.speed*$,M.along>130&&(M.along-=260),M.along<-130&&(M.along+=260),M.axis===0?k.makeTranslation(Be+M.lane,.6,M.along):k.makeTranslation(M.along,.6,Be+M.lane),M.axis===0&&k.multiply(new St().makeRotationY(Math.PI/2)),Ce.setMatrixAt(T,k)}Ce.instanceMatrix.needsUpdate=!0;for(const T of A)T.broken>0?(T.broken-=$,T.broken<=0&&(T.broken=0,T.crack=0,T.mesh.visible=!0)):(T.crack=Math.max(0,T.crack-$*.25),T.material.emissiveIntensity=T.crack*.8,T.material.emissive.setRGB(1,.6+(1-T.crack)*.4,.5+(1-T.crack)*.5),T.mesh.position.y=T.top-.06-(T.crack>.3?Math.random()*.03*T.crack:0));for(const T of re)T.intensity=30*(.85+.15*Math.sin(ee*17+T.position.x))},reset(){for(const $ of A)$.broken=0,$.crack=0,$.mesh.visible=!0}};return Ye}function J2(t){t.broken=14,t.crack=1,t.mesh.visible=!1}const _i=6,Ds=.35,j2=1.75,Mf=6.6,Sf=9.6,cg=24,wf=8.4,ug=.45,eb=2.75,fg=17,tb=3.5,Is=3,zl={relaxed:{curfew:110,perDelivery:44,zap:.14,fall:.18,rival:3.6,rivalStep:.18,drones:2,mult:.8,flares:3,hunt:13,rivalDelay:12,slow:1.3},standard:{curfew:105,perDelivery:34,zap:.2,fall:.25,rival:4.2,rivalStep:.24,drones:3,mult:1,flares:2,hunt:9,rivalDelay:8,slow:1},hard:{curfew:90,perDelivery:28,zap:.26,fall:.34,rival:4.7,rivalStep:.3,drones:4,mult:1.4,flares:1,hunt:6.5,rivalDelay:5,slow:.85}},hg={keyboard:{sprint:"Hold Shift",flare:"G or right click",shove:"F or click"},touch:{sprint:"Hold Sprint",flare:"Tap Flare",shove:"Tap Shove"},gamepad:{sprint:"Hold B",flare:"Left trigger",shove:"Right trigger"}},Ef=t=>{const e=Math.max(0,Math.ceil(t));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function nb(t){const e=new Ap,n=new zn(64,16/9,.1,600);t.renderer.toneMappingExposure=1.1,t.renderer.shadowMap.enabled=!0,t.renderer.shadowMap.type=ro;const i=Q2(t,e),r=t.quality==="low"?.5:1,s=()=>t.reducedMotion?0:1,a=()=>t.reducedMotion?.2:1,o=new hd(t.quality==="low"?700:1600);e.add(o.points);const c=new U2(t,e,i),l=new K2(e,i),u=R2(t),p=_x(2046812,4645119,4645119);e.add(p.group);const h=G2();e.add(h.group);const g=V2();e.add(g.group);const _=new B2(e,i),x=new H2,d=new G,f=new G,m=new G,y=new G,S=new G,b=new G,A=new G,v=new qe;let w=zl.standard,P="run",R=!0,C=0,N=0,z=0,D=0,Y=0,re=0,H=null,W=0,B=0,X=0,j=0,he=.32,Ae=64,se=1,xe=!1,de=1,k=0,te=0,Se=0,$e=0,Ce=0,Ve=110,Be=0,Oe=0,je=0,dt=0,Ge=0,at=0,It=0,pt=0,At=0,bt=0,rt="pickup",F=i.roofs[0],tt=i.roofs[0],Ye=null,$=null,ee=0,ge=!1,ue=!1,me=!1,T=0,M=-1,O=null,ce=0,ae=0,_e=.95,pe=2,ne=0,oe=0,ye=0,L=!1,J=0,ie=-1,U=null,V=!1,Z=hg.keyboard;const fe=new Set,Me=[],le={count:3,speed:4,radius:3,detect:.9,chase:6,aim:1.1},Re=()=>{le.count=Math.max(1,w.drones+ae-(ae===0?1:0)),le.speed=4+ae*.55,le.radius=3+ae*.28+(L?.6:0),_e=Math.max(.45,.95-ae*.08)*w.slow,le.detect=_e,le.chase=6+ae*.35,le.aim=Math.max(.7,1.15-ae*.07)*w.slow,l.speed=w.rival+ae*w.rivalStep+(L?.8:0)},Ue=(ve,E,I)=>{fe.has(ve)||(fe.add(ve),t.hud.say(E,I))},we=(ve,E)=>{x.add(ve,E,d.x,d.y+2.1,d.z),u.play("flow");for(let I=0;I<18;I+=1){const K=I/18*Math.PI*2;o.emit({x:d.x,y:d.y+.3,z:d.z,vx:Math.cos(K)*4,vy:.6,vz:Math.sin(K)*4,life:.45,size:.12,r:.5,g:2.2,b:2.6,drag:3})}Ue("flow",`Flow x${x.mult.toFixed(1)}. Vaults, gap jumps, zip-lines and close calls build it: more score, more speed, more time at each drop.`,5)},Xe=()=>[{label:"Time",value:Ef(Be)},{label:"Parcels delivered",value:`${Ge} of ${_i}`},{label:"Lost to the rival",value:ee>0?`${at}, ${ee} taken back`:String(at)},{label:"Stuns and falls",value:`${It} and ${pt}`},{label:"Flares thrown",value:`${ne}, ${oe} drones lured`},{label:"Peak flow",value:`x${(1+x.peak*2).toFixed(1)}`}],nt=ve=>(ve.x>-2?1:0)+(ve.z>-2?2:0),Pt=(ve,E,I)=>Math.hypot(ve.x-E,ve.z-I),Lt=(ve,E,I,K,q)=>{const Q=i.roofs;for(let Ee=0;Ee<60;Ee+=1){const Pe=Q[Math.floor(Math.random()*Q.length)],be=Pt(Pe,ve,E);if(!(Pe===q||be<I||be>K))return Pe}return Q[Math.floor(Math.random()*Q.length)]},Nn=()=>{rt="pickup";const ve=Ge===0&&at===0;F=ve?Lt(d.x,d.z,14,30,i.roofs[Y]):Lt(d.x,d.z,30,70,null);for(let E=0;!ve&&!l.carrying&&E<40;E+=1){const I=Pt(F,d.x,d.z);if(Pt(F,l.pos.x,l.pos.z)>I*.95&&nt(F)===nt(i.roofs[Y]))break;F=Lt(d.x,d.z,30,70,null)}tt=ve?Lt(F.x,F.z,28,55,F):Lt(F.x,F.z,45,100,F);for(let E=0;!ve&&E<30&&nt(tt)===nt(F);E+=1)tt=Lt(F.x,F.z,40,100,F);Ge===_i-1&&(tt=Lt(F.x,F.z,70,160,F)),h.group.visible=!0,h.place(F.siteX,F.top,F.siteZ),g.group.visible=!1},En=(ve,E)=>{y.set(d.x,d.y+1.5,d.z),E?m.copy(y):(m.x+=(y.x-m.x)*Math.min(1,ve*14),m.z+=(y.z-m.z)*Math.min(1,ve*14),m.y+=(y.y-m.y)*Math.min(1,ve*8));const I=P==="zip"?6.6:5.2,K=Math.cos(he)*I;S.set(m.x+Math.sin(j)*K,m.y+Math.sin(he)*I,m.z+Math.cos(j)*K);const q=i.ray(m,S);q<1&&S.sub(m).multiplyScalar(Math.max(.12,q-.06)).add(m),n.position.copy(S),Ce>.001&&(n.position.x+=(Math.random()-.5)*Ce*s(),n.position.y+=(Math.random()-.5)*Ce*s(),Ce*=Math.max(0,1-ve*8)),n.lookAt(m.x,m.y+.35,m.z);const Q=64+((xe?8:0)+(P==="zip"?10:0))*(t.reducedMotion?.25:1);Ae+=(Q-Ae)*Math.min(1,ve*5),Math.abs(n.fov-Ae)>.01&&(n.fov=Ae,n.updateProjectionMatrix())},an=()=>{const ve=i.roofs[Y];d.set(ve.siteX+1.2,ve.top+.05,ve.siteZ+1.2),ve.skylight&&d.set(ve.siteX,ve.top+.05,ve.siteZ),f.set(0,0,0),P="run",H=null,R=!0,D=ve.top,En(0,!0)},Tn=ve=>{de=Math.max(0,de-ve),Se=1,k=1.1,Ce=Math.max(Ce,.4)},jt={spotted(){u.play("spotted"),x.lose(.2),t.hud.say(`Spotted. Break the beam: sprint out, drop off the edge or throw a flare (${Z.flare}).`,2.5)},slipped(){ge||we(.15,"Close call")},zapRival(ve,E,I){ge||(l.stagger=Math.max(l.stagger,3),ye+=1,u.play("dazzle"),o.burst(l.pos.x,l.pos.y+1.1,l.pos.z,40,5,.6,.16,2.4,.5,2.2),o.burst((ve+l.pos.x)/2,(E+l.pos.y)/2,(I+l.pos.z)/2,12,2,.3,.1,.6,1.6,2.4),we(.25,"Drone on her"),t.hud.say("A lured drone stunned the rival.",2.5))},lost(){u.play("lost")},zap(ve,E,I){if(k>0||ge)return;It+=1,Tn(w.zap),x.lose(.5),se=Math.max(0,se-.35);const K=Math.hypot(d.x-ve,d.z-I)||1;f.x+=(d.x-ve)/K*3,f.z+=(d.z-I)/K*3,u.play("zap"),o.burst(d.x,d.y+1.1,d.z,30,5,.5,.18,.6,1.6,2.4)}},dn=ve=>{at+=1,L=!1,Re(),l.carrying=!0,l.stagger=.4,Ye=Lt(l.pos.x,l.pos.z,30,80,null),$=ve?tt:null,u.play("steal"),o.burst(l.pos.x,l.pos.y+1,l.pos.z,30,4,.7,.2,2.4,.4,1.4),t.hud.say(ve?`She snatched your parcel. Catch her and shove (${Z.shove}) to take it back, or take the new job.`:"The rival got there first. A new job is posted.",4),Nn()},fi=()=>{Ge+=1;const ve=Math.round((500+Math.min(60,Ve)*5+de*150)*w.mult*x.mult);je+=ve;const E=Math.round(x.value*12);if(de=Math.min(1,de+.2),pe=Math.min(Is,pe+1),u.play("deliver"),o.burst(tt.siteX,tt.top+1.5,tt.siteZ,80,7,1.4,.2,.6,2.4,1,1.2),Ge>=_i){dt=1,ge=!0,u.play("win"),t.store.set("best",Math.max(je,Number(t.store.get("best"))||0)),t.end({won:!0,title:"All six delivered",reason:`Every parcel reached its door with ${Ef(Ve)} of curfew to spare.`,results:Xe()});return}Ve+=w.perDelivery+E,ae+=1,L=!1,Re(),c.ensure(le.count,d.x,d.z);const I=_i-Ge;t.hud.say(I===1?`Delivered, +${w.perDelivery+E}s and a flare. One parcel left, and the whole patrol is up.`:`Delivered, +${w.perDelivery+E}s and a flare. ${I} to go. The patrols are tightening.`,4),Nn()},xa=(ve,E)=>{ge=!0,u.play("lose"),t.store.set("best",Math.max(je,Number(t.store.get("best"))||0)),t.end({won:!1,title:ve,reason:E,results:Xe()})};let Xn=null;const Un=new qe;let ya="";const or=E2(),fu=ve=>{if(t.quality==="low"){ve.render(e,n);return}if(ve.getDrawingBufferSize(Un),!Xn){const I=new Ln(Un.x,Un.y,{type:Pn,samples:t.quality==="high"?4:0});Xn=new _2(ve,I),Xn.addPass(new x2(e,n)),Xn.addPass(new ha(new qe(Un.x/2,Un.y/2),.65,.6,.82)),Xn.addPass(new M2),Xn.addPass(or.pass)}const E=`${Un.x}x${Un.y}`;E!==ya&&(ya=E,Xn.setSize(Un.x,Un.y)),or.update(Un.x,Un.y,Oe,Math.max(Se,$e),t.reducedMotion),Xn.render()},Ma=ve=>{Oe+=ve,i.update(ve,Oe,m,r*a()),i.struck&&u.play("thunder"),h.update(Oe),g.update(Oe);const E=t.quality==="low"?10:26;for(let I=0;I<E*ve*10;I+=1){const K=d.x+(Math.random()-.5)*18,q=d.z+(Math.random()-.5)*18,Q=i.ground(K,q,.05,999,0);Q<2||o.emit({x:K,y:Q+.05,z:q,vx:(Math.random()-.5)*.8,vy:1+Math.random(),vz:(Math.random()-.5)*.8,life:.25,size:.05,r:.5,g:.6,b:.75,lift:-9})}t.renderer.getDrawingBufferSize(v),o.update(ve,v.y,n.fov)},Go={landed(ve,E,I){u.play("ignite");const K=c.decoy(ve,I,6.5,24);oe+=K,K>0&&u.play("lure");const q=Math.hypot(l.pos.x-ve,l.pos.z-I)<4.5;q&&(l.stagger=Math.max(l.stagger,3.5),ye+=1,u.play("dazzle"),o.burst(l.pos.x,l.pos.y+1.4,l.pos.z,30,4,.5,.14,2.6,2.2,2.6),we(.2,"Dazzled")),q?t.hud.say(K>0?"Flare in her eyes, and the drones are on it.":"Flare in her eyes. The rival is dazzled.",2.5):K>0?t.hud.say(`${K===1?"A drone swings":`${K} drones swing`} onto the flare. Go.`,2.5):t.hud.say("The flare burns, but no drone is close enough to see it.",2.5)}},hu=ve=>ve.device==="touch"?"Tap Zip":ve.device==="gamepad"?"Press X":"Press E",du={scene:e,camera:n,render:fu,start(ve){w=ve.difficulty==="hard"?zl.hard:ve.difficulty==="relaxed"?zl.relaxed:zl.standard,ae=0,L=!1,Re(),i.reset();const E=i.roofs[i.startRoof];Y=i.startRoof,d.set(E.x,E.top,E.z+2),f.set(0,0,0),P="run",H=null,R=!0,C=0,N=0,z=0,D=E.top,j=0,he=.32,X=Math.PI,se=1,xe=!1,de=1,k=0,Se=0,$e=0,Ce=0,Ve=w.curfew,Be=0,je=0,dt=0,Ge=0,at=0,It=0,pt=0,At=0,ge=!1,ue=!0,me=!1,T=0,M=-1,O=null,ce=0,Ye=null,$=null,ee=0,pe=w.flares,ne=0,oe=0,ye=0,J=0,ie=i.startRoof,U=null,V=!1,fe.clear(),x.reset(),_.reset(d.x,d.z,E),c.clear(),c.ensure(le.count,d.x,d.z),o.clear(),Nn();const I=Lt(F.x,F.z,30,60,E);l.place(I.siteX,I.siteZ),l.stagger=w.rivalDelay,En(0,!0);const K=Number(t.store.get("best"))||0;t.hud.say(`Six parcels before the curfew siren. Follow the amber marker to the first pickup.${K>0?` Best: ${K}.`:""}`,5)},update(ve,E){Be+=ve,Z=hg[E.device],Ve-=ve,k=Math.max(0,k-ve),te=Math.max(0,te-ve),Se=Math.max(0,Se-ve*2),$e=Math.max(0,$e-ve*1.6),At=Math.max(0,At-ve),j-=E.look.x,he=Math.max(-.25,Math.min(1.2,he-E.look.y));let I=-Math.sin(j)*E.move.y+Math.cos(j)*E.move.x,K=-Math.cos(j)*E.move.y-Math.sin(j)*E.move.x;const q=Math.min(1,Math.hypot(I,K));if(q>.001){const We=Math.hypot(I,K);I/=We,K/=We}E.pressed("jump")&&(N=.14),N=Math.max(0,N-ve);const Q=xe;xe=P==="run"&&E.held("dash")&&q>.3&&se>.02,xe?se=Math.max(0,se-ve*.24):se=Math.min(1,se+ve*(R?.2:.08)),xe&&!Q&&R&&u.play("sprint"),xe&&(V=!0),!V&&Be>3&&q>.5&&R&&Ue("sprint",`${Z.sprint} to sprint. Stamina refills when you ease off.`,4),le.detect=_e*(1+x.value*.6);let Ee=-1;if(P==="run"){for(let We=0;We<i.zips.length;We+=1){const ct=i.zips[We];if(Math.hypot(ct.a.x-d.x,ct.a.z-d.z)<2.1&&d.y>ct.base-1&&d.y<ct.a.y){Ee=We;break}}Ee>=0&&Ee!==M&&t.hud.say(`${hu(E)} to ride the zip-line`,2.5),M=Ee,Ee>=0&&E.pressed("use")&&(H=i.zips[Ee],P="zip",W=.4,B=Math.max(5,Math.hypot(f.x,f.z)),u.play("zip"),O=null,we(.12,"Zip-line"))}if(P==="zip"&&H){B=Math.min(fg,B+ve*11),W+=B*ve;const We=W/H.length;d.copy(H.a).addScaledVector(H.dir,W),d.y-=1.95+Math.sin(Math.min(1,We)*Math.PI)*H.length*.015,X=Math.atan2(H.dir.x,H.dir.z),Math.random()<ve*40&&o.emit({x:d.x,y:d.y+1.95,z:d.z,vx:(Math.random()-.5)*2,vy:Math.random(),vz:(Math.random()-.5)*2,life:.3,size:.07,r:2.5,g:2,b:1.2,lift:-6}),(W>=H.length-.4||N>0)&&(f.set(H.dir.x*B*.75,N>0?5:1,H.dir.z*B*.75),N=0,P="run",H=null,R=!1,D=Math.max(D,d.y))}else if(P==="vault"){re+=ve/.28;const We=Math.min(1,re),ct=1-Math.pow(1-We,2);d.lerpVectors(b,A,ct),d.y=b.y+(A.y-b.y)*Math.min(1,ct*1.4),We>=1&&(P="run",R=!0,f.y=0,D=d.y)}else{const We=(xe?Sf:Mf)*(1+x.speed),xt=Math.min(1,ve*(R?12:3.2));f.x+=(I*q*We-f.x)*xt,f.z+=(K*q*We-f.z)*xt,R?C=.12:C=Math.max(0,C-ve),N>0&&C>0&&(f.y=wf,R=!1,C=0,N=0,u.play("jump"),o.burst(d.x,d.y+.08,d.z,12,2.2,.3,.07,.55,.68,.85,-7),O=null),f.y-=cg*ve,f.y<-30&&(f.y=-30),d.x+=f.x*ve,d.z+=f.z*ve,d.y+=f.y*ve;const mt=i.push(d,Ds,j2,ug);if(mt&&mt.glass<0&&q>.3){const Ne=mt.top-d.y;mt.minX-Ds-.05<=d.x&&d.x<=mt.maxX+Ds+.05&&mt.minZ-Ds-.05<=d.z&&d.z<=mt.maxZ+Ds+.05&&Ne>0&&Ne<=eb&&(Ne<=1.4||!R)&&(P="vault",re=0,b.copy(d),A.set(d.x+I*.75,mt.top+.02,d.z+K*.75),A.x=Math.max(mt.minX+.1,Math.min(mt.maxX-.1,A.x)),A.z=Math.max(mt.minZ+.1,Math.min(mt.maxZ-.1,A.z)),f.y=0,u.play("vault"),o.burst(mt.top>d.y?A.x:d.x,mt.top+.1,mt.top>d.y?A.z:d.z,14,2.6,.35,.08,.6,.72,.9,-7),je+=Math.round(5*x.mult),we(.08,"Vault"))}if(P==="run"){const Ne=i.ground(d.x,d.z,Ds,d.y,R?ug:.05),yt=i.support;d.y<=Ne+.001&&f.y<=0?(!R&&z>.25&&(u.play("land"),z>.7&&(Ce=Math.max(Ce,.12)),o.burst(d.x,Ne+.1,d.z,10,2.5,.35,.08,.5,.6,.8),z>.4&&yt&&yt.roof>=0&&ie>=0&&yt.roof!==ie&&we(.14,"Gap jump")),d.y=Ne,f.y=0,R=!0):R&&f.y<=0&&d.y-Ne<.4?(d.y=Ne,f.y=0):R=!1,R?(z=0,D=d.y,yt&&yt.roof>=0&&yt.glass<0&&(Y=yt.roof),yt&&yt.roof>=0&&(ie=yt.roof),O=yt&&yt.glass>=0?i.glass[yt.glass]:null):(z+=ve,O=null)}}if(O&&O.broken===0){O.crack+=ve*(xe?1.05:1.35);const We=Math.floor(O.crack*3);We>ce&&(ce=We,u.play("crack")),O.crack>=1&&(J2(O),u.play("shatter"),o.burst(O.x,O.top,O.z,70,5,1,.1,1.2,1.5,1.9,-6),t.hud.say("The skylight gave way!",2),R=!1,O=null)}else ce=0;O&&Ue("glass","Wet glass cracks underfoot. Keep moving or it gives way.",3),U&&U!==O&&U.broken===0&&U.crack>.5&&we(.2,"Off the glass"),U=O,P==="run"&&!R&&(d.y<D-5.5||d.y<2)&&(pt+=1,u.play("fall"),Tn(w.fall),x.lose(1),$e=1,t.hud.say(rt==="carry"?"A long drop. You kept the parcel, but it cost you.":"A long drop. Back to the last solid roof.",3),an());const Pe=Math.hypot(f.x,f.z);if(R&&P==="run"&&Pe>1&&(bt-=ve*Pe,bt<=0)){bt=2.3,u.play(O?"glassstep":"step");const We=t.quality==="low"?3:xe?9:5;o.burst(d.x,d.y+.05,d.z,We,1.2+Pe*.12,.28,.06,.55,.68,.85,-8)}if(P==="run"&&Pe>.3){let We=Math.atan2(f.x,f.z)-X;for(;We>Math.PI;)We-=Math.PI*2;for(;We<-Math.PI;)We+=Math.PI*2;X+=We*Math.min(1,ve*14)}if(rt==="pickup")Math.hypot(d.x-F.siteX,d.z-F.siteZ)<1.5&&Math.abs(d.y-F.top)<1.6&&P!=="zip"&&(rt="carry",te=.9,h.group.visible=!1,g.group.visible=!0,g.place(tt.siteX,tt.top,tt.siteZ),je+=Math.round(100*w.mult*x.mult),u.play("pickup"),o.burst(d.x,d.y+1,d.z,40,4,.8,.15,2.4,1.3,.3,1),Ge===_i-1?(L=!0,J=2.5,Re(),c.ensure(le.count+2,d.x,d.z),i.flash=1,Ce=Math.max(Ce,.25),u.play("siren"),t.hud.say(`The last parcel is hot. Drones will hunt you to the beacon: a flare (${Z.flare}) breaks their lock.`,5)):Ge===0?t.hud.say("Parcel in the bag. Get it to the green beacon, and keep it from the rival.",4):t.hud.say("Parcel in the bag. Green beacon, and watch for the rival.",3));else if(Math.hypot(d.x-tt.siteX,d.z-tt.siteZ)<2.4&&Math.abs(d.y-tt.top)<2&&P!=="zip"&&(fi(),ge))return;let be=F.siteX,Le=F.siteZ;l.carrying&&Ye?(be=Ye.siteX,Le=Ye.siteZ):rt==="carry"&&(be=d.x,Le=d.z);const He=l.update(ve,be,Le,!0,l.carrying?.8:rt==="carry"?.88:1);l.carrying&&He<1?(l.carrying=!1,Ye=null,$=null,l.stagger=1):!l.carrying&&rt==="pickup"&&He<1&&Math.abs(l.pos.y-F.top)<2.5?dn(!1):!l.carrying&&rt==="carry"&&l.stagger<=0&&Math.hypot(l.pos.x-d.x,l.pos.z-d.z)<1&&Math.abs(l.pos.y-d.y)<1.5&&k<=0&&te<=0&&P!=="zip"&&dn(!0);const Ze=Math.hypot(l.pos.x-d.x,l.pos.z-d.z,l.pos.y-d.y);if(E.pressed("primary"))if(At<=0)if(At=tb,o.burst(d.x+Math.sin(X)*.8,d.y+1.1,d.z+Math.cos(X)*.8,16,3,.3,.12,.5,1.8,2.4),Ze<2.6){l.stagger=2.8,je+=Math.round(60*w.mult*x.mult),u.play("shove"),Ce=Math.max(Ce,.15);const We=Ze||1;l.pos.x+=(l.pos.x-d.x)/We*1.2,l.pos.z+=(l.pos.z-d.z)/We*1.2,o.burst(l.pos.x,l.pos.y+1.1,l.pos.z,24,3.5,.4,.14,2.6,.5,1.8),l.carrying&&$&&rt==="pickup"?(tt=$,$=null,l.carrying=!1,Ye=null,l.stagger=3.5,ee+=1,rt="carry",h.group.visible=!1,g.group.visible=!0,g.place(tt.siteX,tt.top,tt.siteZ),u.play("pickup"),o.burst(d.x,d.y+1,d.z,40,4,.8,.15,2.4,1.3,.3,1),we(.3,"Taken back"),t.hud.say("Taken back! Back to the green beacon.",2.5)):(we(.1,"Shove"),t.hud.say("Shoved her off balance.",1.5))}else u.play("jump");else u.play("tick");if(rt==="carry"&&Ze<9&&!l.carrying&&Ue("rival",`The rival is closing in. ${Z.shove} shoves her; a flare at her feet dazzles her.`,4),E.pressed("secondary")&&(pe>0?(pe-=1,ne+=1,_.throw(d.x,d.y,d.z,-Math.sin(j),-Math.cos(j),f.x,f.z),u.play("flare"),o.burst(d.x-Math.sin(j)*.6,d.y+1.5,d.z-Math.cos(j)*.6,14,2.5,.3,.1,2.6,.8,.3)):(u.play("empty"),t.hud.say("Out of flares. Red canisters on the roofs hold more, and every delivery pays one.",2.5))),P!=="zip"&&_.collect(d.x,d.y,d.z)&&(u.play("cache"),o.burst(d.x,d.y+.8,d.z,36,3.5,.6,.14,2.6,.6,.3,1),pe<Is?pe+=1:je+=Math.round(50*x.mult),fe.has("cache")?t.hud.say(pe<Is?"Flare picked up.":"Bag full of flares: bonus points.",1.5):Ue("cache",`A flare. ${Z.flare} throws it where you look: drones chase the light, and it dazzles the rival.`,5)),_.update(ve,Oe,d.x,d.z,o,Go),L&&rt==="carry"&&(J-=ve,J<=0&&(J=w.hunt,c.hunt(d.x,d.z,8)&&(u.play("hunt"),t.hud.say("A drone is hunting you. Break line with a flare or a zip-line.",2.5)))),c.update(ve,Oe,d,le,P==="zip",jt,l.pos),c.threat>.12&&Ue("beam",`Searchlight! Get out of the pool before it turns red, or throw a flare (${Z.flare}).`,4),x.update(ve,Pe>2||P!=="run"),x.value>.55&&Pe>3&&Math.random()<ve*40*x.value&&o.emit({x:d.x+(Math.random()-.5)*.4,y:d.y+.2+Math.random()*1.2,z:d.z+(Math.random()-.5)*.4,vx:-f.x*.15,vy:.2,vz:-f.z*.15,life:.5,size:.09,r:.4,g:2,b:2.6,drag:2}),Ve<=20&&!me&&(me=!0,u.play("siren"),t.hud.say("Twenty seconds to curfew!",3)),Ve<=10&&Math.ceil(Ve)!==T&&(T=Math.ceil(Ve),u.play("tick")),Ve<=0){u.play("siren"),xa("The siren sounded",`Curfew fell with ${_i-Ge} parcel${_i-Ge===1?"":"s"} still out on the roofs.`);return}if(de<=0){xa("Grounded for the night",It>pt?"The patrol drones stunned you one time too many.":"Too many hard falls. You limp home empty-handed.");return}dt=Math.max(dt,Math.min(.99,(Ge+(rt==="carry"?.4:0))/_i)),p.group.position.copy(d),p.group.rotation.y=X,p.update(ve,{time:Oe,speed:R?Pe/Mf:.3,air:!R&&P==="run",hang:P==="zip",vault:P==="vault"?Math.min(1,re):0,carrying:rt==="carry",hurt:Se}),p.group.visible=!(k>0&&!t.reducedMotion&&Math.floor(Oe*16)%2===0),En(ve,!1),Ma(ve),u.update(ve,{drone:Math.max(0,1-c.nearest/22),threat:c.threat,zip:P==="zip"?B/fg:0,tension:L?1:Math.min(1,ae/5*.7+(Ve<30?.3:0)+c.threat*.3),speed:Math.min(1,Pe/Sf)});const Qe=t.hud;Qe.objective(rt==="pickup"?`Pick up parcel ${Ge+1} of ${_i} at the amber marker`:L?"Last parcel: reach the green beacon. You are hunted.":`Deliver parcel ${Ge+1} of ${_i} to the green beacon`),Qe.meter("health","Vitals",de),Qe.meter("stamina","Stamina",se),Qe.meter("flow",`Flow x${x.mult.toFixed(1)}`,x.value),Qe.meter("alert","Detection",c.threat>.02?c.threat:null),Qe.counter("curfew","Curfew",Ef(Ve)),Qe.counter("parcels","Parcels",`${Ge} / ${_i}`),Qe.counter("flares","Flares",`${pe} / ${Is}`),Qe.counter("score","Score",String(je));const Fe=[];rt==="pickup"?Fe.push({x:F.siteX,y:F.top+2.2,z:F.siteZ,color:"rgba(255, 166, 64, 0.95)",urgent:!0}):Fe.push({x:tt.siteX,y:tt.top+2.8,z:tt.siteZ,color:"rgba(93, 255, 143, 0.95)",urgent:!0}),Fe.push({x:l.pos.x,y:l.pos.y+2.2,z:l.pos.z,color:"rgba(255, 63, 164, 0.9)",urgent:$!==null}),Me.length=0,pe<Is&&_.cachesNear(d.x,d.z,34,Me);for(const We of Me)Fe.push({x:We.x,y:We.y+1.4,z:We.z,color:"rgba(255, 96, 70, 0.9)"});Ee>=0&&Fe.push({x:i.zips[Ee].a.x,y:i.zips[Ee].a.y+.6,z:i.zips[Ee].a.z,color:"rgba(70, 224, 255, 0.95)"});const st=O?{x:d.x,y:d.y+2.2,z:d.z,progress:O.crack}:null;q2(Qe.canvas,Qe.layout(),{camera:n,markers:Fe,playerX:d.x,playerZ:d.z,health:Math.min(de,1-$e*.6),hurt:Math.max(Se,$e),channel:st,reducedMotion:t.reducedMotion,time:Oe,pops:x.pops,glow:{flow:x.value,hunted:c.hunting>0?1:0}})},idle(ve){ge||(j+=ve*(ue?.1:.06)),Se=Math.max(0,Se-ve*2),En(ve,!1),p.group.position.copy(d),p.update(ve,{time:Oe,speed:0,air:!1,hang:!1,vault:0,carrying:rt==="carry"&&ue&&!ge,hurt:0}),p.group.visible=!0,c.update(ve,Oe,d,le,!0,null),l.update(ve,l.pos.x,l.pos.z,!1),_.update(ve,Oe,d.x,d.z,o,null),Ma(ve),u.update(ve,{drone:Math.max(0,1-c.nearest/22),threat:0,zip:0,tension:.1,speed:0}),X2(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(je)),progress:dt,health:de,stats:{runSpeed:Mf,sprintSpeed:Sf,jumpHeight:Math.round(wf*wf/(2*cg)*100)/100,stamina:Math.round(se*100)/100,carrying:rt==="carry"?1:0,capacity:1,stunDamage:w.zap,patrolDrones:le.count,patrolLevel:ae,curfewSeconds:Math.max(0,Math.ceil(Ve)),flares:pe,maxFlares:Is,flow:Math.round(x.value*100)/100,scoreMultiplier:Math.round(x.mult*10)/10,dronesLured:oe,rivalDazzled:ye,parcelsRetaken:ee,hunted:L?1:0}}}},gs=i.roofs[i.startRoof];return d.set(gs.x,gs.top,gs.z+2),D=gs.top,X=Math.PI,j=.6,he=.3,Re(),c.ensure(le.count,d.x,d.z),l.place(i.roofs[i.startRoof+1].siteX,i.roofs[i.startRoof+1].siteZ),h.group.visible=!1,g.group.visible=!1,p.group.rotation.y=X,En(0,!0),du}const ib={title:"Rooftop",tagline:"Six parcels. One night. No street level.",briefing:"Run, vault and zip-line across a rain-soaked city to deliver six parcels before the curfew siren. Slip the drone searchlights, keep off the wet glass and beat the rival courier to every pickup. Flares pull the drones away, and a run of clean moves builds flow for more speed, score and time.",theme:{accent:"#46e0ff",ink:"#e8eef8",surface:"#0a0f1c"},actions:{jump:"Jump",dash:"Sprint",use:"Zip",primary:"Shove",secondary:"Flare"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"standard",label:"Normal"},{id:"relaxed",label:"Easy"},{id:"hard",label:"Hard"}]}],setup:nb},rb=["primary","secondary","jump","dash","use"],dg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],pg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},kl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},sb={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Tf=56,ab=.16;class ob{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,c=Math.min(o,Tf);this.stickVector={x:s/o*(c/Tf),y:-a/o*(c/Tf)};const l=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/o*c,dy:a/o*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,g;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const _ of n)kl[_]&&o.add(kl[_]);for(const _ of this.tapped)kl[_]&&o.add(kl[_]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const _ of c){if(!_||!_.connected)continue;const x=b=>Math.abs(_.axes[b]??0)>ab?_.axes[b]:0,d=x(0),f=x(1),m=x(2),y=x(3);let S=d!==0||f!==0||m!==0||y!==0;i+=d,r-=f,s+=m*2.6*e,a-=y*1.8*e;for(const[b,A]of Object.entries(sb))(h=_.buttons[Number(b)])!=null&&h.pressed&&(o.add(A),S=!0);(g=_.buttons[9])!=null&&g.pressed&&(l=!0),S&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:a*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const lb=[],Af={items:lb},mg=Af==null?void 0:Af.items,Op=(Array.isArray(mg)?mg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),cb=new Set(Op.map(t=>t.id)),gg=Op.some(t=>t.kind==="coin"),Bl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ub={low:1,medium:1.5,high:2},fb={low:1e6,medium:16e5,high:16e5},dd=new Set,An=t=>(t&&dd.size<4e3&&dd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...dd],writable:!1,configurable:!1});function De(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function hb(t,e){var ie;await Vx();let n={...Bl},i={},r=0;try{const U=JSON.parse(mn.loadSaved()||"{}");if(U&&typeof U=="object"){const V=U.settings||{};n={volume:typeof V.volume=="number"?Math.min(1,Math.max(0,V.volume)):Bl.volume,sensitivity:typeof V.sensitivity=="number"?Math.min(3,Math.max(.2,V.sensitivity)):Bl.sensitivity,invertY:V.invertY===!0,quality:["low","medium","high"].includes(V.quality)?V.quality:Bl.quality,reducedMotion:typeof V.reducedMotion=="boolean"?V.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>mn.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),c=a.has("still"),l=De("canvas",{id:"toki-view",tabindex:0}),u=De("canvas",{id:"toki-hud-canvas"}),p=De("div",{class:"toki-objective"}),h=De("div",{class:"toki-meters"}),g=De("div",{class:"toki-counters"}),_=De("div",{class:"toki-say",role:"status"}),x=De("div",{class:"toki-crosshair",hidden:!0}),d=De("div",{class:"toki-say-room"},[_]),f=De("div",{id:"toki-hud"},[p,h,g,d,x]),m=De("div",{class:"toki-safe"}),y=De("div",{class:"toki-stick",hidden:!0},[De("div",{class:"toki-knob"})]),S=De("div",{class:"toki-touch-buttons",hidden:!0}),b=De("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>bt()}),A=De("div",{id:"toki-screen",hidden:!0}),v=De("div",{id:"toki-shell"},[l,u,f,y,S,b,A,m]);v.style.setProperty("--accent",t.theme.accent),v.style.setProperty("--ink",t.theme.ink),v.style.setProperty("--surface",t.theme.surface),e.replaceChildren(v),document.title=t.title;const w=new d2({canvas:l,antialias:n.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=n.quality!=="low",w.shadowMap.type=I_,w.toneMapping=au,w.info.autoReset=!1;let P=1,R=0,C=!1;const N=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),V=Math.sqrt(fb[n.quality]/U),Z=Math.min(window.devicePixelRatio||1,ub[n.quality],V)*P;Math.abs(Z-w.getPixelRatio())>.01&&w.setPixelRatio(Z)};N();const z=new AudioContext,D=z.createGain(),Y=z.createAnalyser();Y.fftSize=512,D.gain.value=n.volume,D.connect(Y),Y.connect(z.destination);const re=new Float32Array(Y.fftSize);let H=0;const W=new Map,B=new Map;let X=0,j=null,he=!1;const Ae=[],se=()=>{const U=v.getBoundingClientRect(),V=e.clientWidth||1,Z=e.clientHeight||1,fe=dn=>{const fi=dn.getBoundingClientRect();return fi.width<1||fi.height<1?null:Object.freeze({left:Math.floor(fi.left-U.left),top:Math.floor(fi.top-U.top),right:Math.ceil(fi.right-U.left),bottom:Math.ceil(fi.bottom-U.top)})},Me=window.getComputedStyle(m),le=dn=>Math.max(0,Math.round(parseFloat(dn)||0)),Re=Object.freeze({top:le(Me.paddingTop),right:le(Me.paddingRight),bottom:le(Me.paddingBottom),left:le(Me.paddingLeft)}),Ue=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),we=fe(p),Xe=fe(h),nt=fe(g),Pt=fe(d),Lt=fe(S),Nn=fe(b);let En=Re.left,an=Re.top,Tn=V-Re.right,jt=Z-Re.bottom;for(const dn of[we,Nn,nt,Xe,Pt])dn&&(dn.top+dn.bottom<Z?an=Math.max(an,dn.bottom):jt=Math.min(jt,dn.top));return Lt&&Lt.top<jt&&Lt.bottom>an&&((Lt.left-En)*(jt-an)>=(Tn-En)*(Lt.top-an)?Tn=Math.min(Tn,Lt.left):jt=Lt.top),Tn=Math.max(En,Tn),jt=Math.max(an,jt),Object.freeze({width:V,height:Z,shape:Ue==="upright"||Ue==="short"?Ue:"wide",touch:!b.hidden,inset:Re,objective:we,meters:Xe,counters:nt,say:Pt,actions:Lt,pause:Nn,free:Object.freeze({left:En,top:an,right:Tn,bottom:jt})})},xe={layout(){return j??(j=se())},onLayout(U){typeof U=="function"&&Ae.length<8&&Ae.push(U)},objective(U){p.textContent!==U&&(j=null),p.textContent=An(U),p.hidden=!U},meter(U,V,Z){let fe=W.get(U);if(Z===null){fe==null||fe.row.remove(),W.delete(U),j=null;return}if(!fe){j=null;const Me=De("div",{class:"toki-meter-fill"}),le=De("div",{class:"toki-meter"},[De("span",{text:An(V)}),De("div",{class:"toki-meter-track"},[Me])]);h.append(le),fe={row:le,fill:Me},W.set(U,fe)}fe.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Z))*100)}%`},counter(U,V,Z){let fe=B.get(U);if(Z===null){fe==null||fe.row.remove(),B.delete(U),j=null;return}if(!fe){j=null;const Me=De("strong"),le=De("div",{class:"toki-counter"},[De("span",{text:An(V)}),Me]);g.append(le),fe={row:le,value:Me},B.set(U,fe)}fe.value.textContent!==Z&&((fe.value.textContent||"").length!==Z.length&&(j=null),fe.value.textContent=An(Z))},say(U,V=4){_.textContent=An(U),_.hidden=!U,j=null,window.clearTimeout(X),U&&(X=window.setTimeout(()=>{_.hidden=!0,j=null},V*1e3))},crosshair(U){x.hidden=!U},canvas:u},de=()=>{var U;xe.objective("");for(const V of[...W.keys()])xe.meter(V,"",null);for(const V of[...B.keys()])xe.counter(V,"",null);xe.say(""),xe.crosshair(!1),(U=u.getContext("2d"))==null||U.clearRect(0,0,u.width,u.height)};let k=o?"preview":"title",te=!1,Se={title:"",reason:"",results:[],newBest:!1};const $e=(U,V)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,V):"",Ce={renderer:w,audio:{ctx:z,out:D},hud:xe,owns:U=>cb.has(U)&&mn.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,V){const Z=document.createElement("canvas");return Z.width=Math.max(1,Math.min(4096,Math.floor(U))),Z.height=Math.max(1,Math.min(4096,Math.floor(V))),Z},end(U){if(k!=="playing")return;k="ended",te=!!(U!=null&&U.won),Be.releaseAll(),dt();const V=Math.max(0,Math.floor(Ge.snapshot().score||0)),Z=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Me=>({label:$e(Me==null?void 0:Me.label,24),value:$e(Me==null?void 0:Me.value,24)})).filter(Me=>Me.label&&Me.value),fe=V>r;fe&&(r=V,s()),Se={title:$e(U==null?void 0:U.title,40),reason:$e(U==null?void 0:U.reason,160),results:Z,newBest:fe},mn.gameOver(V,te),ce("ended")},store:{get:U=>i[U],set(U,V){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof V=="string"?V.slice(0,120):V,s())}}};if(o){const U=(a.get("preview")||"").split(",").filter(Boolean);mn.setOwnedForPreview(U),f.hidden=!0;const V=new Ap;V.background=new Ke(1645345),V.add(new rx(14673663,2105898,1.1));const Z=new cd(16777215,2.4);Z.position.set(3,5,4),Z.castShadow=!0,V.add(Z);const fe=new cd(10467327,1.2);fe.position.set(-4,2,-3),V.add(fe);const Me=new ze(new Lo(1.6,48),new wt({color:2369070,roughness:.9}));Me.rotation.x=-Math.PI/2,Me.receiveShadow=!0,V.add(Me);const le=t.preview?t.preview(Ce,U):new Yt,Re=new Br().setFromObject(le),Ue=Re.getSize(new G),we=Re.getCenter(new G),Xe=1.5/Math.max(Ue.x,Ue.y,Ue.z,.001),nt=new Yt;le.position.sub(we),nt.add(le),nt.scale.setScalar(Xe),nt.position.y=Ue.y*Xe/2+.02,V.add(nt);const Pt=new zn(38,1,.1,50);Pt.position.set(2.1,1.5,2.6),Pt.lookAt(0,.7,0);const Lt=()=>{const an=e.clientWidth||1,Tn=e.clientHeight||1;w.setSize(an,Tn,!1),Pt.aspect=an/Tn,Pt.updateProjectionMatrix()};new ResizeObserver(Lt).observe(e),Lt();let Nn=0;const En=an=>{c||(nt.rotation.y=an*6e-4),w.info.reset(),w.render(V,Pt),Nn+=1,mn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Nn,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,audioPeak:0,camera:[Pt.position.x,Pt.position.y,Pt.position.z],yaw:0,pitch:0,device:"keyboard"}),Nn===3&&mn.ready(),window.requestAnimationFrame(En)};window.requestAnimationFrame(En);return}const Ve=rb.filter(U=>typeof t.actions[U]=="string"),Be=new ob({surface:l,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{k==="playing"?bt():k==="paused"&&Ye==="pause"&&rt()},onTouch:()=>{$=!0,ee()},onStick:U=>{y.hidden=!U,U&&(y.style.left=`${U.x}px`,y.style.top=`${U.y}px`,y.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Ve){const V=De("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:An(t.actions[U])}),Z=fe=>Me=>{Me.preventDefault(),Be.setTouchAction(U,fe)};V.addEventListener("pointerdown",Z(!0));for(const fe of["pointerup","pointercancel","pointerleave"])V.addEventListener(fe,Z(!1));S.append(V)}let Oe=!1;const je=()=>{var U;if(Be.device==="keyboard")try{const V=l.requestPointerLock();(U=V==null?void 0:V.catch)==null||U.call(V,()=>{})}catch{}},dt=()=>{document.pointerLockElement&&document.exitPointerLock(),Oe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?Oe=!0:Oe&&k==="playing"&&(Oe=!1,bt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&k==="playing"&&bt()}),l.addEventListener("pointerdown",U=>{window.focus(),k==="playing"&&U.pointerType==="mouse"&&je()});const Ge=t.setup(Ce),at={};for(const U of t.options||[])at[U.id]=((ie=U.choices[0])==null?void 0:ie.id)??"";let It=0,pt=0;const At=()=>{de(),Be.releaseAll(),Ge.start({...at}),It=0,pt=0,H=0,k="playing",ce(null),z.resume(),mn.gameplayStart(),je(),C=!1,R=0},bt=()=>{k==="playing"&&(k="paused",Be.releaseAll(),dt(),z.suspend(),ce("pause"))},rt=()=>{k==="paused"&&(k="playing",ce(null),z.resume(),je())},F=()=>{de(),k="title",z.resume(),ce("title")};mn.onPause(()=>bt()),mn.onContinue(()=>{k!=="ended"||te||!gg||!Ge.resume||(Be.releaseAll(),Ge.resume(),k="playing",ce(null),z.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||Ye!=="title"&&Ye!=="ended"&&Ye!=="pause"||(U.preventDefault(),Ye==="pause"?rt():At())});const tt=U=>{var V;U&&(window.parent===window||(V=navigator.userActivation)!=null&&V.hasBeenActive)&&U.focus({preventScroll:!0})};let Ye=null,$=!1;function ee(){const U=$&&Ye===null;S.hidden===U&&(j=null,he=!0),S.hidden=!U,b.hidden=!U}let ge="title";const ue=(U,V,Z,fe=!1)=>De("button",{id:U,type:"button",class:fe?"toki-button toki-primary":"toki-button",text:V,onclick:Z}),me=(U,V,Z,fe)=>De("div",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),De("div",{class:"toki-segmented",role:"group","aria-label":U},V.map(Me=>De("button",{type:"button",class:"toki-segment","aria-pressed":String(Z()===Me.id),text:Me.label,onclick:()=>{fe(Me.id),ce(Ye)}})))]),T=(U,V,Z,fe,Me,le)=>{const Re=De("input",{type:"range",min:V,max:Z,step:fe,value:Me,"aria-label":U,oninput:()=>{le(Number(Re.value)),s()}});return De("label",{class:"toki-field"},[De("span",{class:"toki-label",text:U}),Re])},M=(U,V,Z)=>{const fe=De("input",{type:"checkbox","aria-label":U,oninput:()=>{Z(fe.checked),s()}});return fe.checked=V,De("label",{class:"toki-field toki-toggle"},[De("span",{class:"toki-label",text:U}),fe])},O=()=>Op.length>0&&mn.hasStore()?ue("toki-store","Store",()=>mn.openStore()):null;function ce(U){if(Ye=U,ee(),A.hidden=U===null,A.dataset.screen=U??"",f.hidden=k!=="playing"&&k!=="paused",j=null,U===null){A.replaceChildren(),tt(l);return}let V;if(U==="title")V=De("div",{class:"toki-panel toki-title"},[De("h1",{text:An(t.title)}),De("p",{class:"toki-tagline",text:An(t.tagline)}),De("p",{class:"toki-briefing",text:An(t.briefing)}),...(t.options||[]).map(Z=>me(An(Z.label),Z.choices.map(fe=>({id:fe.id,label:An(fe.label)})),()=>at[Z.id],fe=>{at[Z.id]=fe})),De("div",{class:"toki-row"},[ue("toki-play","Play",At,!0),O(),ue("toki-settings","Settings",()=>{ge="title",ce("settings")}),ue("toki-controls","Controls",()=>{ge="title",ce("controls")})])]);else if(U==="pause")V=De("div",{class:"toki-panel"},[De("h2",{text:"Paused"}),De("div",{class:"toki-column"},[ue("toki-resume","Resume",rt,!0),O(),ue("toki-settings","Settings",()=>{ge="pause",ce("settings")}),ue("toki-controls","Controls",()=>{ge="pause",ce("controls")}),ue("toki-restart","Restart",At),ue("toki-title","Quit to title",F)])]);else if(U==="ended"){const Z=Math.max(0,Math.floor(Ge.snapshot().score||0)),fe=Me=>Me.toLocaleString("en-US");V=De("div",{class:`toki-panel toki-ended ${te?"toki-won":"toki-lost"}`},[De("p",{class:"toki-tagline",text:te?"Run complete":"Run over"}),De("h2",{text:An(Se.title)||(te?"You made it":"Not this time")}),Se.reason?De("p",{class:"toki-briefing",text:An(Se.reason)}):null,De("div",{class:"toki-scoreline"},[De("div",{class:"toki-score"},[De("span",{class:"toki-label",text:"Score"}),De("strong",{text:fe(Z)})]),De("div",{class:"toki-score toki-best"},[De("span",{class:"toki-label",text:Se.newBest?"New best":"Best"}),De("strong",{text:fe(Math.max(r,Z))})])]),Se.results.length?De("dl",{class:"toki-results"},Se.results.flatMap(Me=>[De("dt",{text:An(Me.label)}),De("dd",{text:An(Me.value)})])):null,De("div",{class:"toki-row"},[ue("toki-again","Play again",At,!0),!te&&gg&&Ge.resume&&mn.hasContinue()?ue("toki-continue","Continue",()=>mn.offerContinue()):null,O(),ue("toki-title","Title",F)])])}else if(U==="settings")V=De("div",{class:"toki-panel"},[De("h2",{text:"Settings"}),T("Volume",0,1,.05,n.volume,Z=>{n.volume=Z,D.gain.value=Z}),T("Look sensitivity",.2,3,.1,n.sensitivity,Z=>{n.sensitivity=Z}),M("Invert look up and down",n.invertY,Z=>{n.invertY=Z}),me("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,Z=>{n.quality=Z,w.shadowMap.enabled=Z!=="low",P=1,C=!1,R=0,N(),s()}),M("Reduce motion",n.reducedMotion,Z=>{n.reducedMotion=Z}),De("div",{class:"toki-row"},[ue("toki-back","Back",()=>ce(ge),!0)])]);else{const Z=[["Move",dg[0][1],"Left stick"],["Look",dg[1][1],"Right stick"],...Ve.map(fe=>[t.actions[fe],pg[fe].keyboard,pg[fe].controller]),["Pause","Esc or P","Start"]];V=De("div",{class:"toki-panel"},[De("h2",{text:"Controls"}),De("table",{class:"toki-table"},[De("thead",{},[De("tr",{},[De("th",{text:""}),De("th",{text:"Keyboard and mouse"}),De("th",{text:"Controller"})])]),De("tbody",{},Z.map(([fe,Me,le])=>De("tr",{},[De("th",{text:fe}),De("td",{text:Me}),De("td",{text:le})])))]),De("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),De("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),De("div",{class:"toki-row"},[ue("toki-back","Back",()=>ce(ge),!0)])])}A.replaceChildren(V),A.scrollTop=0,tt(V.querySelector(".toki-primary"))}const ae=()=>{var Z;const U=e.clientWidth||1,V=e.clientHeight||1;N(),w.setSize(U,V,!1),Ge.camera.aspect=U/V,Ge.camera.updateProjectionMatrix(),u.width=U,u.height=V,j=null,he=!0,(Z=Ge.resize)==null||Z.call(Ge,U,V)};new ResizeObserver(ae).observe(e),ae();const _e=new G,pe=new G,ne=[];let oe=performance.now(),ye=0,L=0;const J=U=>{var we;const V=(U-oe)/1e3;oe=U;const Z=Math.min(Math.max(V,0),1/20);if(L+=1,he){he=!1;const Xe=xe.layout();for(const nt of Ae)nt(Xe)}k==="playing"?(Be.beginFrame(Z),Ge.update(Z,Be),It+=1,pt+=Z):(k==="title"||k==="ended")&&((we=Ge.idle)==null||we.call(Ge,Z)),w.info.reset(),Ge.render?Ge.render(w):w.render(Ge.scene,Ge.camera);const fe=V>.25;k!=="paused"&&!fe&&(ne.push(V),ne.length>90&&ne.shift());const Me=ne.reduce((Xe,nt)=>Xe+nt,0)/Math.max(1,ne.length),le=Me>0?1/Me:0;if(L%6===0&&z.state==="running"){Y.getFloatTimeDomainData(re);let Xe=0;for(let nt=0;nt<re.length;nt+=1)Xe+=re[nt]*re[nt];H=Math.max(H,Math.sqrt(Xe/re.length))}if(fe)ye=0;else if(k!=="paused"&&ne.length>=45&&!C){if(R>0)le<R*1.1&&(C=!0,P=1,N(),ne.length=0),R=0,ye=0;else if(ye=le<50?ye+V:0,ye>1.5&&P>.5){const Xe=P===1;Xe&&(R=le),P=Math.max(.5,P*(Xe?.7:.85)),N(),ye=0,ne.length=0}}const Re=Ge.snapshot();Ge.camera.getWorldPosition(pe),Ge.camera.getWorldDirection(_e);const Ue={phase:k,score:Math.max(0,Math.floor(Re.score||0)),progress:Math.min(1,Math.max(0,Re.progress||0)),health:Math.min(1,Math.max(0,Re.health??1)),stats:Re.stats||{},tick:It,runSeconds:pt,fps:le,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,audioPeak:H,camera:[pe.x,pe.y,pe.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Be.device};mn.report(Ue),L===2&&mn.ready(),window.requestAnimationFrame(J)};ce("title"),window.requestAnimationFrame(J)}function db(){const t=Ya.useRef(null),e=Ya.useRef(!1);return Ya.useEffect(()=>{e.current||!t.current||(e.current=!0,hb(ib,t.current))},[]),Rg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}D_(document.getElementById("root")).render(Rg.jsx(db,{}));
