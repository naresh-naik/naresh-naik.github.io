(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var od={exports:{}},Po={};var V0;function jS(){if(V0)return Po;V0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var p in l)p!=="key"&&(u[p]=l[p])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return Po.Fragment=e,Po.jsx=i,Po.jsxs=i,Po}var k0;function ZS(){return k0||(k0=1,od.exports=jS()),od.exports}var w=ZS(),ld={exports:{}},at={};var X0;function KS(){if(X0)return at;X0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),_=Symbol.iterator;function E(L){return L===null||typeof L!="object"?null:(L=_&&L[_]||L["@@iterator"],typeof L=="function"?L:null)}var T={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,y={};function x(L,Z,Ee){this.props=L,this.context=Z,this.refs=y,this.updater=Ee||T}x.prototype.isReactComponent={},x.prototype.setState=function(L,Z){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Z,"setState")},x.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function B(){}B.prototype=x.prototype;function G(L,Z,Ee){this.props=L,this.context=Z,this.refs=y,this.updater=Ee||T}var D=G.prototype=new B;D.constructor=G,C(D,x.prototype),D.isPureReactComponent=!0;var z=Array.isArray;function O(){}var P={H:null,A:null,T:null,S:null},b=Object.prototype.hasOwnProperty;function N(L,Z,Ee){var we=Ee.ref;return{$$typeof:o,type:L,key:Z,ref:we!==void 0?we:null,props:Ee}}function W(L,Z){return N(L.type,Z,L.props)}function V(L){return typeof L=="object"&&L!==null&&L.$$typeof===o}function Q(L){var Z={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(Ee){return Z[Ee]})}var pe=/\/+/g;function ve(L,Z){return typeof L=="object"&&L!==null&&L.key!=null?Q(""+L.key):Z.toString(36)}function J(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(O,O):(L.status="pending",L.then(function(Z){L.status==="pending"&&(L.status="fulfilled",L.value=Z)},function(Z){L.status==="pending"&&(L.status="rejected",L.reason=Z)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function I(L,Z,Ee,we,Ie){var se=typeof L;(se==="undefined"||se==="boolean")&&(L=null);var Se=!1;if(L===null)Se=!0;else switch(se){case"bigint":case"string":case"number":Se=!0;break;case"object":switch(L.$$typeof){case o:case e:Se=!0;break;case v:return Se=L._init,I(Se(L._payload),Z,Ee,we,Ie)}}if(Se)return Ie=Ie(L),Se=we===""?"."+ve(L,0):we,z(Ie)?(Ee="",Se!=null&&(Ee=Se.replace(pe,"$&/")+"/"),I(Ie,Z,Ee,"",function(nt){return nt})):Ie!=null&&(V(Ie)&&(Ie=W(Ie,Ee+(Ie.key==null||L&&L.key===Ie.key?"":(""+Ie.key).replace(pe,"$&/")+"/")+Se)),Z.push(Ie)),1;Se=0;var ye=we===""?".":we+":";if(z(L))for(var He=0;He<L.length;He++)we=L[He],se=ye+ve(we,He),Se+=I(we,Z,Ee,se,Ie);else if(He=E(L),typeof He=="function")for(L=He.call(L),He=0;!(we=L.next()).done;)we=we.value,se=ye+ve(we,He++),Se+=I(we,Z,Ee,se,Ie);else if(se==="object"){if(typeof L.then=="function")return I(J(L),Z,Ee,we,Ie);throw Z=String(L),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Se}function H(L,Z,Ee){if(L==null)return L;var we=[],Ie=0;return I(L,we,"","",function(se){return Z.call(Ee,se,Ie++)}),we}function ne(L){if(L._status===-1){var Z=L._result;Z=Z(),Z.then(function(Ee){(L._status===0||L._status===-1)&&(L._status=1,L._result=Ee)},function(Ee){(L._status===0||L._status===-1)&&(L._status=2,L._result=Ee)}),L._status===-1&&(L._status=0,L._result=Z)}if(L._status===1)return L._result.default;throw L._result}var ge=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)},be={map:H,forEach:function(L,Z,Ee){H(L,function(){Z.apply(this,arguments)},Ee)},count:function(L){var Z=0;return H(L,function(){Z++}),Z},toArray:function(L){return H(L,function(Z){return Z})||[]},only:function(L){if(!V(L))throw Error("React.Children.only expected to receive a single React element child.");return L}};return at.Activity=S,at.Children=be,at.Component=x,at.Fragment=i,at.Profiler=l,at.PureComponent=G,at.StrictMode=s,at.Suspense=m,at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,at.__COMPILER_RUNTIME={__proto__:null,c:function(L){return P.H.useMemoCache(L)}},at.cache=function(L){return function(){return L.apply(null,arguments)}},at.cacheSignal=function(){return null},at.cloneElement=function(L,Z,Ee){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var we=C({},L.props),Ie=L.key;if(Z!=null)for(se in Z.key!==void 0&&(Ie=""+Z.key),Z)!b.call(Z,se)||se==="key"||se==="__self"||se==="__source"||se==="ref"&&Z.ref===void 0||(we[se]=Z[se]);var se=arguments.length-2;if(se===1)we.children=Ee;else if(1<se){for(var Se=Array(se),ye=0;ye<se;ye++)Se[ye]=arguments[ye+2];we.children=Se}return N(L.type,Ie,we)},at.createContext=function(L){return L={$$typeof:d,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},at.createElement=function(L,Z,Ee){var we,Ie={},se=null;if(Z!=null)for(we in Z.key!==void 0&&(se=""+Z.key),Z)b.call(Z,we)&&we!=="key"&&we!=="__self"&&we!=="__source"&&(Ie[we]=Z[we]);var Se=arguments.length-2;if(Se===1)Ie.children=Ee;else if(1<Se){for(var ye=Array(Se),He=0;He<Se;He++)ye[He]=arguments[He+2];Ie.children=ye}if(L&&L.defaultProps)for(we in Se=L.defaultProps,Se)Ie[we]===void 0&&(Ie[we]=Se[we]);return N(L,se,Ie)},at.createRef=function(){return{current:null}},at.forwardRef=function(L){return{$$typeof:p,render:L}},at.isValidElement=V,at.lazy=function(L){return{$$typeof:v,_payload:{_status:-1,_result:L},_init:ne}},at.memo=function(L,Z){return{$$typeof:h,type:L,compare:Z===void 0?null:Z}},at.startTransition=function(L){var Z=P.T,Ee={};P.T=Ee;try{var we=L(),Ie=P.S;Ie!==null&&Ie(Ee,we),typeof we=="object"&&we!==null&&typeof we.then=="function"&&we.then(O,ge)}catch(se){ge(se)}finally{Z!==null&&Ee.types!==null&&(Z.types=Ee.types),P.T=Z}},at.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},at.use=function(L){return P.H.use(L)},at.useActionState=function(L,Z,Ee){return P.H.useActionState(L,Z,Ee)},at.useCallback=function(L,Z){return P.H.useCallback(L,Z)},at.useContext=function(L){return P.H.useContext(L)},at.useDebugValue=function(){},at.useDeferredValue=function(L,Z){return P.H.useDeferredValue(L,Z)},at.useEffect=function(L,Z){return P.H.useEffect(L,Z)},at.useEffectEvent=function(L){return P.H.useEffectEvent(L)},at.useId=function(){return P.H.useId()},at.useImperativeHandle=function(L,Z,Ee){return P.H.useImperativeHandle(L,Z,Ee)},at.useInsertionEffect=function(L,Z){return P.H.useInsertionEffect(L,Z)},at.useLayoutEffect=function(L,Z){return P.H.useLayoutEffect(L,Z)},at.useMemo=function(L,Z){return P.H.useMemo(L,Z)},at.useOptimistic=function(L,Z){return P.H.useOptimistic(L,Z)},at.useReducer=function(L,Z,Ee){return P.H.useReducer(L,Z,Ee)},at.useRef=function(L){return P.H.useRef(L)},at.useState=function(L){return P.H.useState(L)},at.useSyncExternalStore=function(L,Z,Ee){return P.H.useSyncExternalStore(L,Z,Ee)},at.useTransition=function(){return P.H.useTransition()},at.version="19.2.7",at}var W0;function Vh(){return W0||(W0=1,ld.exports=KS()),ld.exports}var Ma=Vh(),cd={exports:{}},Io={},ud={exports:{}},fd={};var q0;function QS(){return q0||(q0=1,(function(o){function e(I,H){var ne=I.length;I.push(H);e:for(;0<ne;){var ge=ne-1>>>1,be=I[ge];if(0<l(be,H))I[ge]=H,I[ne]=be,ne=ge;else break e}}function i(I){return I.length===0?null:I[0]}function s(I){if(I.length===0)return null;var H=I[0],ne=I.pop();if(ne!==H){I[0]=ne;e:for(var ge=0,be=I.length,L=be>>>1;ge<L;){var Z=2*(ge+1)-1,Ee=I[Z],we=Z+1,Ie=I[we];if(0>l(Ee,ne))we<be&&0>l(Ie,Ee)?(I[ge]=Ie,I[we]=ne,ge=we):(I[ge]=Ee,I[Z]=ne,ge=Z);else if(we<be&&0>l(Ie,ne))I[ge]=Ie,I[we]=ne,ge=we;else break e}}return H}function l(I,H){var ne=I.sortIndex-H.sortIndex;return ne!==0?ne:I.id-H.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var m=[],h=[],v=1,S=null,_=3,E=!1,T=!1,C=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,G=typeof setImmediate<"u"?setImmediate:null;function D(I){for(var H=i(h);H!==null;){if(H.callback===null)s(h);else if(H.startTime<=I)s(h),H.sortIndex=H.expirationTime,e(m,H);else break;H=i(h)}}function z(I){if(C=!1,D(I),!T)if(i(m)!==null)T=!0,O||(O=!0,Q());else{var H=i(h);H!==null&&J(z,H.startTime-I)}}var O=!1,P=-1,b=5,N=-1;function W(){return y?!0:!(o.unstable_now()-N<b)}function V(){if(y=!1,O){var I=o.unstable_now();N=I;var H=!0;try{e:{T=!1,C&&(C=!1,B(P),P=-1),E=!0;var ne=_;try{t:{for(D(I),S=i(m);S!==null&&!(S.expirationTime>I&&W());){var ge=S.callback;if(typeof ge=="function"){S.callback=null,_=S.priorityLevel;var be=ge(S.expirationTime<=I);if(I=o.unstable_now(),typeof be=="function"){S.callback=be,D(I),H=!0;break t}S===i(m)&&s(m),D(I)}else s(m);S=i(m)}if(S!==null)H=!0;else{var L=i(h);L!==null&&J(z,L.startTime-I),H=!1}}break e}finally{S=null,_=ne,E=!1}H=void 0}}finally{H?Q():O=!1}}}var Q;if(typeof G=="function")Q=function(){G(V)};else if(typeof MessageChannel<"u"){var pe=new MessageChannel,ve=pe.port2;pe.port1.onmessage=V,Q=function(){ve.postMessage(null)}}else Q=function(){x(V,0)};function J(I,H){P=x(function(){I(o.unstable_now())},H)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(I){I.callback=null},o.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<I?Math.floor(1e3/I):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(I){switch(_){case 1:case 2:case 3:var H=3;break;default:H=_}var ne=_;_=H;try{return I()}finally{_=ne}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(I,H){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var ne=_;_=I;try{return H()}finally{_=ne}},o.unstable_scheduleCallback=function(I,H,ne){var ge=o.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?ge+ne:ge):ne=ge,I){case 1:var be=-1;break;case 2:be=250;break;case 5:be=1073741823;break;case 4:be=1e4;break;default:be=5e3}return be=ne+be,I={id:v++,callback:H,priorityLevel:I,startTime:ne,expirationTime:be,sortIndex:-1},ne>ge?(I.sortIndex=ne,e(h,I),i(m)===null&&I===i(h)&&(C?(B(P),P=-1):C=!0,J(z,ne-ge))):(I.sortIndex=be,e(m,I),T||E||(T=!0,O||(O=!0,Q()))),I},o.unstable_shouldYield=W,o.unstable_wrapCallback=function(I){var H=_;return function(){var ne=_;_=H;try{return I.apply(this,arguments)}finally{_=ne}}}})(fd)),fd}var Y0;function JS(){return Y0||(Y0=1,ud.exports=QS()),ud.exports}var dd={exports:{}},Un={};var j0;function $S(){if(j0)return Un;j0=1;var o=Vh();function e(m){var h="https://react.dev/errors/"+m;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)h+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,h,v){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:""+S,children:m,containerInfo:h,implementation:v}}var d=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(m,h){if(m==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Un.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Un.createPortal=function(m,h){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(e(299));return u(m,h,null,v)},Un.flushSync=function(m){var h=d.T,v=s.p;try{if(d.T=null,s.p=2,m)return m()}finally{d.T=h,s.p=v,s.d.f()}},Un.preconnect=function(m,h){typeof m=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,s.d.C(m,h))},Un.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Un.preinit=function(m,h){if(typeof m=="string"&&h&&typeof h.as=="string"){var v=h.as,S=p(v,h.crossOrigin),_=typeof h.integrity=="string"?h.integrity:void 0,E=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;v==="style"?s.d.S(m,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:S,integrity:_,fetchPriority:E}):v==="script"&&s.d.X(m,{crossOrigin:S,integrity:_,fetchPriority:E,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Un.preinitModule=function(m,h){if(typeof m=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var v=p(h.as,h.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&s.d.M(m)},Un.preload=function(m,h){if(typeof m=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var v=h.as,S=p(v,h.crossOrigin);s.d.L(m,v,{crossOrigin:S,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Un.preloadModule=function(m,h){if(typeof m=="string")if(h){var v=p(h.as,h.crossOrigin);s.d.m(m,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:v,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else s.d.m(m)},Un.requestFormReset=function(m){s.d.r(m)},Un.unstable_batchedUpdates=function(m,h){return m(h)},Un.useFormState=function(m,h,v){return d.H.useFormState(m,h,v)},Un.useFormStatus=function(){return d.H.useHostTransitionStatus()},Un.version="19.2.7",Un}var Z0;function eM(){if(Z0)return dd.exports;Z0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=$S(),dd.exports}var K0;function tM(){if(K0)return Io;K0=1;var o=JS(),e=Vh(),i=eM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){var n=t,a=t;if(t.alternate)for(;n.return;)n=n.return;else{t=n;do n=t,(n.flags&4098)!==0&&(a=n.return),t=n.return;while(t)}return n.tag===3?a:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function h(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var g=!1,R=c.child;R;){if(R===a){g=!0,a=c,r=f;break}if(R===r){g=!0,r=c,a=f;break}R=R.sibling}if(!g){for(R=f.child;R;){if(R===a){g=!0,a=f,r=c;break}if(R===r){g=!0,r=f,a=c;break}R=R.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}var S=Object.assign,_=Symbol.for("react.element"),E=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),G=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),P=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),N=Symbol.for("react.activity"),W=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var pe=Symbol.for("react.client.reference");function ve(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===pe?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case C:return"Fragment";case x:return"Profiler";case y:return"StrictMode";case z:return"Suspense";case O:return"SuspenseList";case N:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case G:return t.displayName||"Context";case B:return(t._context.displayName||"Context")+".Consumer";case D:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case P:return n=t.displayName||null,n!==null?n:ve(t.type)||"Memo";case b:n=t._payload,t=t._init;try{return ve(t(n))}catch{}}return null}var J=Array.isArray,I=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ne={pending:!1,data:null,method:null,action:null},ge=[],be=-1;function L(t){return{current:t}}function Z(t){0>be||(t.current=ge[be],ge[be]=null,be--)}function Ee(t,n){be++,ge[be]=t.current,t.current=n}var we=L(null),Ie=L(null),se=L(null),Se=L(null);function ye(t,n){switch(Ee(se,n),Ee(Ie,t),Ee(we,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?f0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=f0(n),t=d0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Z(we),Ee(we,t)}function He(){Z(we),Z(Ie),Z(se)}function nt(t){t.memoizedState!==null&&Ee(Se,t);var n=we.current,a=d0(n,t.type);n!==a&&(Ee(Ie,t),Ee(we,a))}function Ke(t){Ie.current===t&&(Z(we),Z(Ie)),Se.current===t&&(Z(Se),Uo._currentValue=ne)}var Wt,ft;function vt(t){if(Wt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Wt=n&&n[1]||"",ft=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Wt+t+ft}var xt=!1;function dt(t,n){if(!t||xt)return"";xt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var xe=function(){throw Error()};if(Object.defineProperty(xe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xe,[])}catch(ce){var le=ce}Reflect.construct(t,[],xe)}else{try{xe.call()}catch(ce){le=ce}t.call(xe.prototype)}}else{try{throw Error()}catch(ce){le=ce}(xe=t())&&typeof xe.catch=="function"&&xe.catch(function(){})}}catch(ce){if(ce&&le&&typeof ce.stack=="string")return[ce.stack,le.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),g=f[0],R=f[1];if(g&&R){var F=g.split(`
`),te=R.split(`
`);for(c=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;c<te.length&&!te[c].includes("DetermineComponentFrameRoot");)c++;if(r===F.length||c===te.length)for(r=F.length-1,c=te.length-1;1<=r&&0<=c&&F[r]!==te[c];)c--;for(;1<=r&&0<=c;r--,c--)if(F[r]!==te[c]){if(r!==1||c!==1)do if(r--,c--,0>c||F[r]!==te[c]){var he=`
`+F[r].replace(" at new "," at ");return t.displayName&&he.includes("<anonymous>")&&(he=he.replace("<anonymous>",t.displayName)),he}while(1<=r&&0<=c);break}}}finally{xt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?vt(a):""}function en(t,n){switch(t.tag){case 26:case 27:case 5:return vt(t.type);case 16:return vt("Lazy");case 13:return t.child!==n&&n!==null?vt("Suspense Fallback"):vt("Suspense");case 19:return vt("SuspenseList");case 0:case 15:return dt(t.type,!1);case 11:return dt(t.type.render,!1);case 1:return dt(t.type,!0);case 31:return vt("Activity");default:return""}}function tn(t){try{var n="",a=null;do n+=en(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var nn=Object.prototype.hasOwnProperty,on=o.unstable_scheduleCallback,Xt=o.unstable_cancelCallback,an=o.unstable_shouldYield,Y=o.unstable_requestPaint,Ft=o.unstable_now,wt=o.unstable_getCurrentPriorityLevel,U=o.unstable_ImmediatePriority,M=o.unstable_UserBlockingPriority,K=o.unstable_NormalPriority,re=o.unstable_LowPriority,fe=o.unstable_IdlePriority,Te=o.log,De=o.unstable_setDisableYieldValue,ue=null,de=null;function Re(t){if(typeof Te=="function"&&De(t),de&&typeof de.setStrictMode=="function")try{de.setStrictMode(ue,t)}catch{}}var Fe=Math.clz32?Math.clz32:Ze,Le=Math.log,Ue=Math.LN2;function Ze(t){return t>>>=0,t===0?32:31-(Le(t)/Ue|0)|0}var Qe=256,it=262144,X=4194304;function Ae(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function me(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?c=Ae(r):(g&=R,g!==0?c=Ae(g):a||(a=R&~t,a!==0&&(c=Ae(a))))):(R=r&~f,R!==0?c=Ae(R):g!==0?c=Ae(g):a||(a=r&~t,a!==0&&(c=Ae(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ce(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ze(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Me(){var t=X;return X<<=1,(X&62914560)===0&&(X=4194304),t}function qe(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ve(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function jt(t,n,a,r,c,f){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var R=t.entanglements,F=t.expirationTimes,te=t.hiddenUpdates;for(a=g&~a;0<a;){var he=31-Fe(a),xe=1<<he;R[he]=0,F[he]=-1;var le=te[he];if(le!==null)for(te[he]=null,he=0;he<le.length;he++){var ce=le[he];ce!==null&&(ce.lane&=-536870913)}a&=~xe}r!==0&&Ut(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(g&~n))}function Ut(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Fe(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function Zn(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Fe(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function Kn(t,n){var a=n&-n;return a=(a&42)!==0?1:Xr(a),(a&(t.suspendedLanes|n))!==0?0:a}function Xr(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Wr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function qr(){var t=H.p;return t!==0?t:(t=window.event,t===void 0?32:P0(t.type))}function Vs(t,n){var a=H.p;try{return H.p=t,n()}finally{H.p=a}}var Ui=Math.random().toString(36).slice(2),un="__reactFiber$"+Ui,bn="__reactProps$"+Ui,Bn="__reactContainer$"+Ui,cs="__reactEvents$"+Ui,el="__reactListeners$"+Ui,tl="__reactHandles$"+Ui,us="__reactResources$"+Ui,Aa="__reactMarker$"+Ui;function Ra(t){delete t[un],delete t[bn],delete t[cs],delete t[el],delete t[tl]}function ji(t){var n=t[un];if(n)return n;for(var a=t.parentNode;a;){if(n=a[Bn]||a[un]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=x0(t);t!==null;){if(a=t[un])return a;t=x0(t)}return n}t=a,a=t.parentNode}return null}function Zi(t){if(t=t[un]||t[Bn]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fs(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function wa(t){var n=t[us];return n||(n=t[us]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function fn(t){t[Aa]=!0}var nl=new Set,A={};function q(t,n){oe(t,n),oe(t+"Capture",n)}function oe(t,n){for(A[t]=n,t=0;t<n.length;t++)nl.add(n[t])}var ie=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ae={},Oe={};function Ge(t){return nn.call(Oe,t)?!0:nn.call(ae,t)?!1:ie.test(t)?Oe[t]=!0:(ae[t]=!0,!1)}function Ne(t,n,a){if(Ge(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,""+a)}}function Xe(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,""+a)}}function ke(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,""+r)}}function Je(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rt(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function je(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(g){a=""+g,f.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Tt(t){if(!t._valueTracker){var n=rt(t)?"checked":"value";t._valueTracker=je(t,n,""+t[n])}}function Zt(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=rt(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}function Vt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Nt=/[\n"\\]/g;function Lt(t){return t.replace(Nt,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Be(t,n,a,r,c,f,g,R){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Je(n)):t.value!==""+Je(n)&&(t.value=""+Je(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?ht(t,g,Je(n)):a!=null?ht(t,g,Je(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+Je(R):t.removeAttribute("name")}function Dn(t,n,a,r,c,f,g,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Tt(t);return}a=a!=null?""+Je(a):"",n=n!=null?""+Je(n):a,R||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=R?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Tt(t)}function ht(t,n,a){n==="number"&&Vt(t.ownerDocument)===t||t.defaultValue===""+a||(t.defaultValue=""+a)}function _n(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+Je(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Qn(t,n,a){if(n!=null&&(n=""+Je(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Je(a):""}function Si(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(J(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Je(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Tt(t)}function Jn(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ot=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Kt(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ot.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Mi(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&Kt(t,c,r)}else for(var f in n)n.hasOwnProperty(f)&&Kt(t,f,n[f])}function Dt(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ni=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ca=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ds(t){return Ca.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ki(){}var iu=null;function au(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ks=null,Xs=null;function up(t){var n=Zi(t);if(n&&(t=n.stateNode)){var a=t[bn]||null;e:switch(t=n.stateNode,n.type){case"input":if(Be(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Lt(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[bn]||null;if(!c)throw Error(s(90));Be(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Zt(r)}break e;case"textarea":Qn(t,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&_n(t,!!a.multiple,n,!1)}}}var su=!1;function fp(t,n,a){if(su)return t(n,a);su=!0;try{var r=t(n);return r}finally{if(su=!1,(ks!==null||Xs!==null)&&(kl(),ks&&(n=ks,t=Xs,Xs=ks=null,up(n),t)))for(n=0;n<t.length;n++)up(t[n])}}function Yr(t,n){var a=t.stateNode;if(a===null)return null;var r=a[bn]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ru=!1;if(Qi)try{var jr={};Object.defineProperty(jr,"passive",{get:function(){ru=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{ru=!1}var Da=null,ou=null,il=null;function dp(){if(il)return il;var t,n=ou,a=n.length,r,c="value"in Da?Da.value:Da.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===c[f-r];r++);return il=c.slice(t,1<r?1-r:void 0)}function al(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function hp(){return!1}function Hn(t){function n(a,r,c,f,g){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=g,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(a=t[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?sl:hp,this.isPropagationStopped=hp,this}return S(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),n}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rl=Hn(hs),Zr=S({},hs,{view:0,detail:0}),qv=Hn(Zr),lu,cu,Kr,ol=S({},Zr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Kr&&(Kr&&t.type==="mousemove"?(lu=t.screenX-Kr.screenX,cu=t.screenY-Kr.screenY):cu=lu=0,Kr=t),lu)},movementY:function(t){return"movementY"in t?t.movementY:cu}}),pp=Hn(ol),Yv=S({},ol,{dataTransfer:0}),jv=Hn(Yv),Zv=S({},Zr,{relatedTarget:0}),uu=Hn(Zv),Kv=S({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),Qv=Hn(Kv),Jv=S({},hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$v=Hn(Jv),ex=S({},hs,{data:0}),mp=Hn(ex),tx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ix={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ax(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ix[t])?!!n[t]:!1}function fu(){return ax}var sx=S({},Zr,{key:function(t){if(t.key){var n=tx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fu,charCode:function(t){return t.type==="keypress"?al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rx=Hn(sx),ox=S({},ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gp=Hn(ox),lx=S({},Zr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fu}),cx=Hn(lx),ux=S({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),fx=Hn(ux),dx=S({},ol,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),hx=Hn(dx),px=S({},hs,{newState:0,oldState:0}),mx=Hn(px),gx=[9,13,27,32],du=Qi&&"CompositionEvent"in window,Qr=null;Qi&&"documentMode"in document&&(Qr=document.documentMode);var _x=Qi&&"TextEvent"in window&&!Qr,_p=Qi&&(!du||Qr&&8<Qr&&11>=Qr),vp=" ",xp=!1;function Sp(t,n){switch(t){case"keyup":return gx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mp(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ws=!1;function vx(t,n){switch(t){case"compositionend":return Mp(n);case"keypress":return n.which!==32?null:(xp=!0,vp);case"textInput":return t=n.data,t===vp&&xp?null:t;default:return null}}function xx(t,n){if(Ws)return t==="compositionend"||!du&&Sp(t,n)?(t=dp(),il=ou=Da=null,Ws=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return _p&&n.locale!=="ko"?null:n.data;default:return null}}var Sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function yp(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Sx[t.type]:n==="textarea"}function Ep(t,n,a,r){ks?Xs?Xs.push(r):Xs=[r]:ks=r,n=Kl(n,"onChange"),0<n.length&&(a=new rl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Jr=null,$r=null;function Mx(t){s0(t,0)}function ll(t){var n=fs(t);if(Zt(n))return t}function bp(t,n){if(t==="change")return n}var Tp=!1;if(Qi){var hu;if(Qi){var pu="oninput"in document;if(!pu){var Ap=document.createElement("div");Ap.setAttribute("oninput","return;"),pu=typeof Ap.oninput=="function"}hu=pu}else hu=!1;Tp=hu&&(!document.documentMode||9<document.documentMode)}function Rp(){Jr&&(Jr.detachEvent("onpropertychange",wp),$r=Jr=null)}function wp(t){if(t.propertyName==="value"&&ll($r)){var n=[];Ep(n,$r,t,au(t)),fp(Mx,n)}}function yx(t,n,a){t==="focusin"?(Rp(),Jr=n,$r=a,Jr.attachEvent("onpropertychange",wp)):t==="focusout"&&Rp()}function Ex(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ll($r)}function bx(t,n){if(t==="click")return ll(n)}function Tx(t,n){if(t==="input"||t==="change")return ll(n)}function Ax(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var $n=typeof Object.is=="function"?Object.is:Ax;function eo(t,n){if($n(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!nn.call(n,c)||!$n(t[c],n[c]))return!1}return!0}function Cp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dp(t,n){var a=Cp(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Cp(a)}}function Up(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Up(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Np(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Vt(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Vt(t.document)}return n}function mu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Rx=Qi&&"documentMode"in document&&11>=document.documentMode,qs=null,gu=null,to=null,_u=!1;function Lp(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_u||qs==null||qs!==Vt(r)||(r=qs,"selectionStart"in r&&mu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),to&&eo(to,r)||(to=r,r=Kl(gu,"onSelect"),0<r.length&&(n=new rl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=qs)))}function ps(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Ys={animationend:ps("Animation","AnimationEnd"),animationiteration:ps("Animation","AnimationIteration"),animationstart:ps("Animation","AnimationStart"),transitionrun:ps("Transition","TransitionRun"),transitionstart:ps("Transition","TransitionStart"),transitioncancel:ps("Transition","TransitionCancel"),transitionend:ps("Transition","TransitionEnd")},vu={},Op={};Qi&&(Op=document.createElement("div").style,"AnimationEvent"in window||(delete Ys.animationend.animation,delete Ys.animationiteration.animation,delete Ys.animationstart.animation),"TransitionEvent"in window||delete Ys.transitionend.transition);function ms(t){if(vu[t])return vu[t];if(!Ys[t])return t;var n=Ys[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Op)return vu[t]=n[a];return t}var Pp=ms("animationend"),Ip=ms("animationiteration"),zp=ms("animationstart"),wx=ms("transitionrun"),Cx=ms("transitionstart"),Dx=ms("transitioncancel"),Fp=ms("transitionend"),Bp=new Map,xu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xu.push("scrollEnd");function yi(t,n){Bp.set(t,n),q(n,[t])}var cl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ui=[],js=0,Su=0;function ul(){for(var t=js,n=Su=js=0;n<t;){var a=ui[n];ui[n++]=null;var r=ui[n];ui[n++]=null;var c=ui[n];ui[n++]=null;var f=ui[n];if(ui[n++]=null,r!==null&&c!==null){var g=r.pending;g===null?c.next=c:(c.next=g.next,g.next=c),r.pending=c}f!==0&&Hp(a,c,f)}}function fl(t,n,a,r){ui[js++]=t,ui[js++]=n,ui[js++]=a,ui[js++]=r,Su|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Mu(t,n,a,r){return fl(t,n,a,r),dl(t)}function gs(t,n){return fl(t,null,null,n),dl(t)}function Hp(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Fe(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function dl(t){if(50<bo)throw bo=0,Uf=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Zs={};function Ux(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,r){return new Ux(t,n,a,r)}function yu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ji(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Gp(t,n){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function hl(t,n,a,r,c,f){var g=0;if(r=t,typeof t=="function")yu(t)&&(g=1);else if(typeof t=="string")g=IS(t,a,we.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case N:return t=ei(31,a,n,c),t.elementType=N,t.lanes=f,t;case C:return _s(a.children,c,f,n);case y:g=8,c|=24;break;case x:return t=ei(12,a,n,c|2),t.elementType=x,t.lanes=f,t;case z:return t=ei(13,a,n,c),t.elementType=z,t.lanes=f,t;case O:return t=ei(19,a,n,c),t.elementType=O,t.lanes=f,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case G:g=10;break e;case B:g=9;break e;case D:g=11;break e;case P:g=14;break e;case b:g=16,r=null;break e}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ei(g,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function _s(t,n,a,r){return t=ei(7,t,r,n),t.lanes=a,t}function Eu(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function Vp(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function bu(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var kp=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var a=kp.get(t);return a!==void 0?a:(n={value:t,source:n,stack:tn(n)},kp.set(t,n),n)}return{value:t,source:n,stack:tn(n)}}var Ks=[],Qs=0,pl=null,no=0,di=[],hi=0,Ua=null,Li=1,Oi="";function $i(t,n){Ks[Qs++]=no,Ks[Qs++]=pl,pl=t,no=n}function Xp(t,n,a){di[hi++]=Li,di[hi++]=Oi,di[hi++]=Ua,Ua=t;var r=Li;t=Oi;var c=32-Fe(r)-1;r&=~(1<<c),a+=1;var f=32-Fe(n)+c;if(30<f){var g=c-c%5;f=(r&(1<<g)-1).toString(32),r>>=g,c-=g,Li=1<<32-Fe(n)+c|a<<c|r,Oi=f+t}else Li=1<<f|a<<c|r,Oi=t}function Tu(t){t.return!==null&&($i(t,1),Xp(t,1,0))}function Au(t){for(;t===pl;)pl=Ks[--Qs],Ks[Qs]=null,no=Ks[--Qs],Ks[Qs]=null;for(;t===Ua;)Ua=di[--hi],di[hi]=null,Oi=di[--hi],di[hi]=null,Li=di[--hi],di[hi]=null}function Wp(t,n){di[hi++]=Li,di[hi++]=Oi,di[hi++]=Ua,Li=n.id,Oi=n.overflow,Ua=t}var Tn=null,qt=null,St=!1,Na=null,pi=!1,Ru=Error(s(519));function La(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw io(fi(n,t)),Ru}function qp(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[un]=t,n[bn]=r,a){case"dialog":mt("cancel",n),mt("close",n);break;case"iframe":case"object":case"embed":mt("load",n);break;case"video":case"audio":for(a=0;a<Ao.length;a++)mt(Ao[a],n);break;case"source":mt("error",n);break;case"img":case"image":case"link":mt("error",n),mt("load",n);break;case"details":mt("toggle",n);break;case"input":mt("invalid",n),Dn(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":mt("invalid",n);break;case"textarea":mt("invalid",n),Si(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||c0(n.textContent,a)?(r.popover!=null&&(mt("beforetoggle",n),mt("toggle",n)),r.onScroll!=null&&mt("scroll",n),r.onScrollEnd!=null&&mt("scrollend",n),r.onClick!=null&&(n.onclick=Ki),n=!0):n=!1,n||La(t,!0)}function Yp(t){for(Tn=t.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:Tn=Tn.return}}function Js(t){if(t!==Tn)return!1;if(!St)return Yp(t),St=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||qf(t.type,t.memoizedProps)),a=!a),a&&qt&&La(t),Yp(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qt=v0(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));qt=v0(t)}else n===27?(n=qt,Ya(t.type)?(t=Qf,Qf=null,qt=t):qt=n):qt=Tn?gi(t.stateNode.nextSibling):null;return!0}function vs(){qt=Tn=null,St=!1}function wu(){var t=Na;return t!==null&&(Xn===null?Xn=t:Xn.push.apply(Xn,t),Na=null),t}function io(t){Na===null?Na=[t]:Na.push(t)}var Cu=L(null),xs=null,ea=null;function Oa(t,n,a){Ee(Cu,n._currentValue),n._currentValue=a}function ta(t){t._currentValue=Cu.current,Z(Cu)}function Du(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Uu(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var g=c.child;f=f.firstContext;e:for(;f!==null;){var R=f;f=c;for(var F=0;F<n.length;F++)if(R.context===n[F]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),Du(f.return,a,t),r||(g=null);break e}f=R.next}}else if(c.tag===18){if(g=c.return,g===null)throw Error(s(341));g.lanes|=a,f=g.alternate,f!==null&&(f.lanes|=a),Du(g,a,t),g=null}else g=c.child;if(g!==null)g.return=c;else for(g=c;g!==null;){if(g===t){g=null;break}if(c=g.sibling,c!==null){c.return=g.return,g=c;break}g=g.return}c=g}}function $s(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var g=c.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var R=c.type;$n(c.pendingProps.value,g.value)||(t!==null?t.push(R):t=[R])}}else if(c===Se.current){if(g=c.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Uo):t=[Uo])}c=c.return}t!==null&&Uu(n,t,a,r),n.flags|=262144}function ml(t){for(t=t.firstContext;t!==null;){if(!$n(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ss(t){xs=t,ea=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return jp(xs,t)}function gl(t,n){return xs===null&&Ss(t),jp(t,n)}function jp(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ea===null){if(t===null)throw Error(s(308));ea=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ea=ea.next=n;return a}var Nx=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},Lx=o.unstable_scheduleCallback,Ox=o.unstable_NormalPriority,dn={$$typeof:G,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Nu(){return{controller:new Nx,data:new Map,refCount:0}}function ao(t){t.refCount--,t.refCount===0&&Lx(Ox,function(){t.controller.abort()})}var so=null,Lu=0,er=0,tr=null;function Px(t,n){if(so===null){var a=so=[];Lu=0,er=zf(),tr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Lu++,n.then(Zp,Zp),n}function Zp(){if(--Lu===0&&so!==null){tr!==null&&(tr.status="fulfilled");var t=so;so=null,er=0,tr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Ix(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Kp=I.S;I.S=function(t,n){Lg=Ft(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Px(t,n),Kp!==null&&Kp(t,n)};var Ms=L(null);function Ou(){var t=Ms.current;return t!==null?t:kt.pooledCache}function _l(t,n){n===null?Ee(Ms,Ms.current):Ee(Ms,n.pool)}function Qp(){var t=Ou();return t===null?null:{parent:dn._currentValue,pool:t}}var nr=Error(s(460)),Pu=Error(s(474)),vl=Error(s(542)),xl={then:function(){}};function Jp(t){return t=t.status,t==="fulfilled"||t==="rejected"}function $p(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ki,Ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,tm(t),t;default:if(typeof n.status=="string")n.then(Ki,Ki);else{if(t=kt,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,tm(t),t}throw Es=n,nr}}function ys(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Es=a,nr):a}}var Es=null;function em(){if(Es===null)throw Error(s(459));var t=Es;return Es=null,t}function tm(t){if(t===nr||t===vl)throw Error(s(483))}var ir=null,ro=0;function Sl(t){var n=ro;return ro+=1,ir===null&&(ir=[]),$p(ir,t,n)}function oo(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ml(t,n){throw n.$$typeof===_?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function nm(t){function n(j,k){if(t){var ee=j.deletions;ee===null?(j.deletions=[k],j.flags|=16):ee.push(k)}}function a(j,k){if(!t)return null;for(;k!==null;)n(j,k),k=k.sibling;return null}function r(j){for(var k=new Map;j!==null;)j.key!==null?k.set(j.key,j):k.set(j.index,j),j=j.sibling;return k}function c(j,k){return j=Ji(j,k),j.index=0,j.sibling=null,j}function f(j,k,ee){return j.index=ee,t?(ee=j.alternate,ee!==null?(ee=ee.index,ee<k?(j.flags|=67108866,k):ee):(j.flags|=67108866,k)):(j.flags|=1048576,k)}function g(j){return t&&j.alternate===null&&(j.flags|=67108866),j}function R(j,k,ee,_e){return k===null||k.tag!==6?(k=Eu(ee,j.mode,_e),k.return=j,k):(k=c(k,ee),k.return=j,k)}function F(j,k,ee,_e){var $e=ee.type;return $e===C?he(j,k,ee.props.children,_e,ee.key):k!==null&&(k.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===b&&ys($e)===k.type)?(k=c(k,ee.props),oo(k,ee),k.return=j,k):(k=hl(ee.type,ee.key,ee.props,null,j.mode,_e),oo(k,ee),k.return=j,k)}function te(j,k,ee,_e){return k===null||k.tag!==4||k.stateNode.containerInfo!==ee.containerInfo||k.stateNode.implementation!==ee.implementation?(k=bu(ee,j.mode,_e),k.return=j,k):(k=c(k,ee.children||[]),k.return=j,k)}function he(j,k,ee,_e,$e){return k===null||k.tag!==7?(k=_s(ee,j.mode,_e,$e),k.return=j,k):(k=c(k,ee),k.return=j,k)}function xe(j,k,ee){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Eu(""+k,j.mode,ee),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case E:return ee=hl(k.type,k.key,k.props,null,j.mode,ee),oo(ee,k),ee.return=j,ee;case T:return k=bu(k,j.mode,ee),k.return=j,k;case b:return k=ys(k),xe(j,k,ee)}if(J(k)||Q(k))return k=_s(k,j.mode,ee,null),k.return=j,k;if(typeof k.then=="function")return xe(j,Sl(k),ee);if(k.$$typeof===G)return xe(j,gl(j,k),ee);Ml(j,k)}return null}function le(j,k,ee,_e){var $e=k!==null?k.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return $e!==null?null:R(j,k,""+ee,_e);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case E:return ee.key===$e?F(j,k,ee,_e):null;case T:return ee.key===$e?te(j,k,ee,_e):null;case b:return ee=ys(ee),le(j,k,ee,_e)}if(J(ee)||Q(ee))return $e!==null?null:he(j,k,ee,_e,null);if(typeof ee.then=="function")return le(j,k,Sl(ee),_e);if(ee.$$typeof===G)return le(j,k,gl(j,ee),_e);Ml(j,ee)}return null}function ce(j,k,ee,_e,$e){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return j=j.get(ee)||null,R(k,j,""+_e,$e);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case E:return j=j.get(_e.key===null?ee:_e.key)||null,F(k,j,_e,$e);case T:return j=j.get(_e.key===null?ee:_e.key)||null,te(k,j,_e,$e);case b:return _e=ys(_e),ce(j,k,ee,_e,$e)}if(J(_e)||Q(_e))return j=j.get(ee)||null,he(k,j,_e,$e,null);if(typeof _e.then=="function")return ce(j,k,ee,Sl(_e),$e);if(_e.$$typeof===G)return ce(j,k,ee,gl(k,_e),$e);Ml(k,_e)}return null}function We(j,k,ee,_e){for(var $e=null,At=null,Ye=k,lt=k=0,_t=null;Ye!==null&&lt<ee.length;lt++){Ye.index>lt?(_t=Ye,Ye=null):_t=Ye.sibling;var Rt=le(j,Ye,ee[lt],_e);if(Rt===null){Ye===null&&(Ye=_t);break}t&&Ye&&Rt.alternate===null&&n(j,Ye),k=f(Rt,k,lt),At===null?$e=Rt:At.sibling=Rt,At=Rt,Ye=_t}if(lt===ee.length)return a(j,Ye),St&&$i(j,lt),$e;if(Ye===null){for(;lt<ee.length;lt++)Ye=xe(j,ee[lt],_e),Ye!==null&&(k=f(Ye,k,lt),At===null?$e=Ye:At.sibling=Ye,At=Ye);return St&&$i(j,lt),$e}for(Ye=r(Ye);lt<ee.length;lt++)_t=ce(Ye,j,lt,ee[lt],_e),_t!==null&&(t&&_t.alternate!==null&&Ye.delete(_t.key===null?lt:_t.key),k=f(_t,k,lt),At===null?$e=_t:At.sibling=_t,At=_t);return t&&Ye.forEach(function(Ja){return n(j,Ja)}),St&&$i(j,lt),$e}function et(j,k,ee,_e){if(ee==null)throw Error(s(151));for(var $e=null,At=null,Ye=k,lt=k=0,_t=null,Rt=ee.next();Ye!==null&&!Rt.done;lt++,Rt=ee.next()){Ye.index>lt?(_t=Ye,Ye=null):_t=Ye.sibling;var Ja=le(j,Ye,Rt.value,_e);if(Ja===null){Ye===null&&(Ye=_t);break}t&&Ye&&Ja.alternate===null&&n(j,Ye),k=f(Ja,k,lt),At===null?$e=Ja:At.sibling=Ja,At=Ja,Ye=_t}if(Rt.done)return a(j,Ye),St&&$i(j,lt),$e;if(Ye===null){for(;!Rt.done;lt++,Rt=ee.next())Rt=xe(j,Rt.value,_e),Rt!==null&&(k=f(Rt,k,lt),At===null?$e=Rt:At.sibling=Rt,At=Rt);return St&&$i(j,lt),$e}for(Ye=r(Ye);!Rt.done;lt++,Rt=ee.next())Rt=ce(Ye,j,lt,Rt.value,_e),Rt!==null&&(t&&Rt.alternate!==null&&Ye.delete(Rt.key===null?lt:Rt.key),k=f(Rt,k,lt),At===null?$e=Rt:At.sibling=Rt,At=Rt);return t&&Ye.forEach(function(YS){return n(j,YS)}),St&&$i(j,lt),$e}function Gt(j,k,ee,_e){if(typeof ee=="object"&&ee!==null&&ee.type===C&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case E:e:{for(var $e=ee.key;k!==null;){if(k.key===$e){if($e=ee.type,$e===C){if(k.tag===7){a(j,k.sibling),_e=c(k,ee.props.children),_e.return=j,j=_e;break e}}else if(k.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===b&&ys($e)===k.type){a(j,k.sibling),_e=c(k,ee.props),oo(_e,ee),_e.return=j,j=_e;break e}a(j,k);break}else n(j,k);k=k.sibling}ee.type===C?(_e=_s(ee.props.children,j.mode,_e,ee.key),_e.return=j,j=_e):(_e=hl(ee.type,ee.key,ee.props,null,j.mode,_e),oo(_e,ee),_e.return=j,j=_e)}return g(j);case T:e:{for($e=ee.key;k!==null;){if(k.key===$e)if(k.tag===4&&k.stateNode.containerInfo===ee.containerInfo&&k.stateNode.implementation===ee.implementation){a(j,k.sibling),_e=c(k,ee.children||[]),_e.return=j,j=_e;break e}else{a(j,k);break}else n(j,k);k=k.sibling}_e=bu(ee,j.mode,_e),_e.return=j,j=_e}return g(j);case b:return ee=ys(ee),Gt(j,k,ee,_e)}if(J(ee))return We(j,k,ee,_e);if(Q(ee)){if($e=Q(ee),typeof $e!="function")throw Error(s(150));return ee=$e.call(ee),et(j,k,ee,_e)}if(typeof ee.then=="function")return Gt(j,k,Sl(ee),_e);if(ee.$$typeof===G)return Gt(j,k,gl(j,ee),_e);Ml(j,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,k!==null&&k.tag===6?(a(j,k.sibling),_e=c(k,ee),_e.return=j,j=_e):(a(j,k),_e=Eu(ee,j.mode,_e),_e.return=j,j=_e),g(j)):a(j,k)}return function(j,k,ee,_e){try{ro=0;var $e=Gt(j,k,ee,_e);return ir=null,$e}catch(Ye){if(Ye===nr||Ye===vl)throw Ye;var At=ei(29,Ye,null,j.mode);return At.lanes=_e,At.return=j,At}}}var bs=nm(!0),im=nm(!1),Pa=!1;function Iu(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zu(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ct&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=dl(t),Hp(t,null,a),n}return fl(t,r,n,a),dl(t)}function lo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Zn(t,a)}}function Fu(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=g:f=f.next=g,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Bu=!1;function co(){if(Bu){var t=tr;if(t!==null)throw t}}function uo(t,n,a,r){Bu=!1;var c=t.updateQueue;Pa=!1;var f=c.firstBaseUpdate,g=c.lastBaseUpdate,R=c.shared.pending;if(R!==null){c.shared.pending=null;var F=R,te=F.next;F.next=null,g===null?f=te:g.next=te,g=F;var he=t.alternate;he!==null&&(he=he.updateQueue,R=he.lastBaseUpdate,R!==g&&(R===null?he.firstBaseUpdate=te:R.next=te,he.lastBaseUpdate=F))}if(f!==null){var xe=c.baseState;g=0,he=te=F=null,R=f;do{var le=R.lane&-536870913,ce=le!==R.lane;if(ce?(gt&le)===le:(r&le)===le){le!==0&&le===er&&(Bu=!0),he!==null&&(he=he.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var We=t,et=R;le=n;var Gt=a;switch(et.tag){case 1:if(We=et.payload,typeof We=="function"){xe=We.call(Gt,xe,le);break e}xe=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=et.payload,le=typeof We=="function"?We.call(Gt,xe,le):We,le==null)break e;xe=S({},xe,le);break e;case 2:Pa=!0}}le=R.callback,le!==null&&(t.flags|=64,ce&&(t.flags|=8192),ce=c.callbacks,ce===null?c.callbacks=[le]:ce.push(le))}else ce={lane:le,tag:R.tag,payload:R.payload,callback:R.callback,next:null},he===null?(te=he=ce,F=xe):he=he.next=ce,g|=le;if(R=R.next,R===null){if(R=c.shared.pending,R===null)break;ce=R,R=ce.next,ce.next=null,c.lastBaseUpdate=ce,c.shared.pending=null}}while(!0);he===null&&(F=xe),c.baseState=F,c.firstBaseUpdate=te,c.lastBaseUpdate=he,f===null&&(c.shared.lanes=0),Va|=g,t.lanes=g,t.memoizedState=xe}}function am(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function sm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)am(a[t],n)}var ar=L(null),yl=L(0);function rm(t,n){t=ua,Ee(yl,t),Ee(ar,n),ua=t|n.baseLanes}function Hu(){Ee(yl,ua),Ee(ar,ar.current)}function Gu(){ua=yl.current,Z(ar),Z(yl)}var ti=L(null),mi=null;function Fa(t){var n=t.alternate;Ee(ln,ln.current&1),Ee(ti,t),mi===null&&(n===null||ar.current!==null||n.memoizedState!==null)&&(mi=t)}function Vu(t){Ee(ln,ln.current),Ee(ti,t),mi===null&&(mi=t)}function om(t){t.tag===22?(Ee(ln,ln.current),Ee(ti,t),mi===null&&(mi=t)):Ba()}function Ba(){Ee(ln,ln.current),Ee(ti,ti.current)}function ni(t){Z(ti),mi===t&&(mi=null),Z(ln)}var ln=L(0);function El(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zf(a)||Kf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var na=0,ot=null,Bt=null,hn=null,bl=!1,sr=!1,Ts=!1,Tl=0,fo=0,rr=null,zx=0;function sn(){throw Error(s(321))}function ku(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!$n(t[a],n[a]))return!1;return!0}function Xu(t,n,a,r,c,f){return na=f,ot=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,I.H=t===null||t.memoizedState===null?Xm:rf,Ts=!1,f=a(r,c),Ts=!1,sr&&(f=cm(n,a,r,c)),lm(t),f}function lm(t){I.H=mo;var n=Bt!==null&&Bt.next!==null;if(na=0,hn=Bt=ot=null,bl=!1,fo=0,rr=null,n)throw Error(s(300));t===null||pn||(t=t.dependencies,t!==null&&ml(t)&&(pn=!0))}function cm(t,n,a,r){ot=t;var c=0;do{if(sr&&(rr=null),fo=0,sr=!1,25<=c)throw Error(s(301));if(c+=1,hn=Bt=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}I.H=Wm,f=n(a,r)}while(sr);return f}function Fx(){var t=I.H,n=t.useState()[0];return n=typeof n.then=="function"?ho(n):n,t=t.useState()[0],(Bt!==null?Bt.memoizedState:null)!==t&&(ot.flags|=1024),n}function Wu(){var t=Tl!==0;return Tl=0,t}function qu(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Yu(t){if(bl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}bl=!1}na=0,hn=Bt=ot=null,sr=!1,fo=Tl=0,rr=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?ot.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(Bt===null){var t=ot.alternate;t=t!==null?t.memoizedState:null}else t=Bt.next;var n=hn===null?ot.memoizedState:hn.next;if(n!==null)hn=n,Bt=t;else{if(t===null)throw ot.alternate===null?Error(s(467)):Error(s(310));Bt=t,t={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},hn===null?ot.memoizedState=hn=t:hn=hn.next=t}return hn}function Al(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ho(t){var n=fo;return fo+=1,rr===null&&(rr=[]),t=$p(rr,t,n),n=ot,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,I.H=n===null||n.memoizedState===null?Xm:rf),t}function Rl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ho(t);if(t.$$typeof===G)return An(t)}throw Error(s(438,String(t)))}function ju(t){var n=null,a=ot.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ot.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Al(),ot.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=W;return n.index++,a}function ia(t,n){return typeof n=="function"?n(t):n}function wl(t){var n=cn();return Zu(n,Bt,t)}function Zu(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var g=c.next;c.next=f.next,f.next=g}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var R=g=null,F=null,te=n,he=!1;do{var xe=te.lane&-536870913;if(xe!==te.lane?(gt&xe)===xe:(na&xe)===xe){var le=te.revertLane;if(le===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),xe===er&&(he=!0);else if((na&le)===le){te=te.next,le===er&&(he=!0);continue}else xe={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},F===null?(R=F=xe,g=f):F=F.next=xe,ot.lanes|=le,Va|=le;xe=te.action,Ts&&a(f,xe),f=te.hasEagerState?te.eagerState:a(f,xe)}else le={lane:xe,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},F===null?(R=F=le,g=f):F=F.next=le,ot.lanes|=xe,Va|=xe;te=te.next}while(te!==null&&te!==n);if(F===null?g=f:F.next=R,!$n(f,t.memoizedState)&&(pn=!0,he&&(a=tr,a!==null)))throw a;t.memoizedState=f,t.baseState=g,t.baseQueue=F,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Ku(t){var n=cn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var g=c=c.next;do f=t(f,g.action),g=g.next;while(g!==c);$n(f,n.memoizedState)||(pn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function um(t,n,a){var r=ot,c=cn(),f=St;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!$n((Bt||c).memoizedState,a);if(g&&(c.memoizedState=a,pn=!0),c=c.queue,$u(hm.bind(null,r,c,t),[t]),c.getSnapshot!==n||g||hn!==null&&hn.memoizedState.tag&1){if(r.flags|=2048,or(9,{destroy:void 0},dm.bind(null,r,c,a,n),null),kt===null)throw Error(s(349));f||(na&127)!==0||fm(r,n,a)}return a}function fm(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ot.updateQueue,n===null?(n=Al(),ot.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function dm(t,n,a,r){n.value=a,n.getSnapshot=r,pm(n)&&mm(t)}function hm(t,n,a){return a(function(){pm(n)&&mm(t)})}function pm(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!$n(t,a)}catch{return!0}}function mm(t){var n=gs(t,2);n!==null&&Wn(n,t,2)}function Qu(t){var n=Pn();if(typeof t=="function"){var a=t;if(t=a(),Ts){Re(!0);try{a()}finally{Re(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},n}function gm(t,n,a,r){return t.baseState=a,Zu(t,Bt,typeof r=="function"?r:ia)}function Bx(t,n,a,r,c){if(Ul(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){f.listeners.push(g)}};I.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,_m(n,f)):(f.next=a.next,n.pending=a.next=f)}}function _m(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=I.T,g={};I.T=g;try{var R=a(c,r),F=I.S;F!==null&&F(g,R),vm(t,n,R)}catch(te){Ju(t,n,te)}finally{f!==null&&g.types!==null&&(f.types=g.types),I.T=f}}else try{f=a(c,r),vm(t,n,f)}catch(te){Ju(t,n,te)}}function vm(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){xm(t,n,r)},function(r){return Ju(t,n,r)}):xm(t,n,a)}function xm(t,n,a){n.status="fulfilled",n.value=a,Sm(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,_m(t,a)))}function Ju(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Sm(n),n=n.next;while(n!==r)}t.action=null}function Sm(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Mm(t,n){return n}function ym(t,n){if(St){var a=kt.formState;if(a!==null){e:{var r=ot;if(St){if(qt){t:{for(var c=qt,f=pi;c.nodeType!==8;){if(!f){c=null;break t}if(c=gi(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){qt=gi(c.nextSibling),r=c.data==="F!";break e}}La(r)}r=!1}r&&(n=a[0])}}return a=Pn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Mm,lastRenderedState:n},a.queue=r,a=Gm.bind(null,ot,r),r.dispatch=a,r=Qu(!1),f=sf.bind(null,ot,!1,r.queue),r=Pn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=Bx.bind(null,ot,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function Em(t){var n=cn();return bm(n,Bt,t)}function bm(t,n,a){if(n=Zu(t,n,Mm)[0],t=wl(ia)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ho(n)}catch(g){throw g===nr?vl:g}else r=n;n=cn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ot.flags|=2048,or(9,{destroy:void 0},Hx.bind(null,c,a),null)),[r,f,t]}function Hx(t,n){t.action=n}function Tm(t){var n=cn(),a=Bt;if(a!==null)return bm(n,a,t);cn(),n=n.memoizedState,a=cn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function or(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ot.updateQueue,n===null&&(n=Al(),ot.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Am(){return cn().memoizedState}function Cl(t,n,a,r){var c=Pn();ot.flags|=t,c.memoizedState=or(1|n,{destroy:void 0},a,r===void 0?null:r)}function Dl(t,n,a,r){var c=cn();r=r===void 0?null:r;var f=c.memoizedState.inst;Bt!==null&&r!==null&&ku(r,Bt.memoizedState.deps)?c.memoizedState=or(n,f,a,r):(ot.flags|=t,c.memoizedState=or(1|n,f,a,r))}function Rm(t,n){Cl(8390656,8,t,n)}function $u(t,n){Dl(2048,8,t,n)}function Gx(t){ot.flags|=4;var n=ot.updateQueue;if(n===null)n=Al(),ot.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function wm(t){var n=cn().memoizedState;return Gx({ref:n,nextImpl:t}),function(){if((Ct&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function Cm(t,n){return Dl(4,2,t,n)}function Dm(t,n){return Dl(4,4,t,n)}function Um(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Nm(t,n,a){a=a!=null?a.concat([t]):null,Dl(4,4,Um.bind(null,n,t),a)}function ef(){}function Lm(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&ku(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Om(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&ku(n,r[1]))return r[0];if(r=t(),Ts){Re(!0);try{t()}finally{Re(!1)}}return a.memoizedState=[r,n],r}function tf(t,n,a){return a===void 0||(na&1073741824)!==0&&(gt&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Pg(),ot.lanes|=t,Va|=t,a)}function Pm(t,n,a,r){return $n(a,n)?a:ar.current!==null?(t=tf(t,a,r),$n(t,n)||(pn=!0),t):(na&42)===0||(na&1073741824)!==0&&(gt&261930)===0?(pn=!0,t.memoizedState=a):(t=Pg(),ot.lanes|=t,Va|=t,n)}function Im(t,n,a,r,c){var f=H.p;H.p=f!==0&&8>f?f:8;var g=I.T,R={};I.T=R,sf(t,!1,n,a);try{var F=c(),te=I.S;if(te!==null&&te(R,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var he=Ix(F,r);po(t,n,he,si(t))}else po(t,n,r,si(t))}catch(xe){po(t,n,{then:function(){},status:"rejected",reason:xe},si())}finally{H.p=f,g!==null&&R.types!==null&&(g.types=R.types),I.T=g}}function Vx(){}function nf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=zm(t).queue;Im(t,c,n,ne,a===null?Vx:function(){return Fm(t),a(r)})}function zm(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ne,baseState:ne,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:ne},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Fm(t){var n=zm(t);n.next===null&&(n=t.alternate.memoizedState),po(t,n.next.queue,{},si())}function af(){return An(Uo)}function Bm(){return cn().memoizedState}function Hm(){return cn().memoizedState}function kx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ia(a);var r=za(n,t,a);r!==null&&(Wn(r,n,a),lo(r,n,a)),n={cache:Nu()},t.payload=n;return}n=n.return}}function Xx(t,n,a){var r=si();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ul(t)?Vm(n,a):(a=Mu(t,n,a,r),a!==null&&(Wn(a,t,r),km(a,n,r)))}function Gm(t,n,a){var r=si();po(t,n,a,r)}function po(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ul(t))Vm(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var g=n.lastRenderedState,R=f(g,a);if(c.hasEagerState=!0,c.eagerState=R,$n(R,g))return fl(t,n,c,0),kt===null&&ul(),!1}catch{}if(a=Mu(t,n,c,r),a!==null)return Wn(a,t,r),km(a,n,r),!0}return!1}function sf(t,n,a,r){if(r={lane:2,revertLane:zf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ul(t)){if(n)throw Error(s(479))}else n=Mu(t,a,r,2),n!==null&&Wn(n,t,2)}function Ul(t){var n=t.alternate;return t===ot||n!==null&&n===ot}function Vm(t,n){sr=bl=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function km(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,Zn(t,a)}}var mo={readContext:An,use:Rl,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn};mo.useEffectEvent=sn;var Xm={readContext:An,use:Rl,useCallback:function(t,n){return Pn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:Rm,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Cl(4194308,4,Um.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Cl(4194308,4,t,n)},useInsertionEffect:function(t,n){Cl(4,2,t,n)},useMemo:function(t,n){var a=Pn();n=n===void 0?null:n;var r=t();if(Ts){Re(!0);try{t()}finally{Re(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Pn();if(a!==void 0){var c=a(n);if(Ts){Re(!0);try{a(n)}finally{Re(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=Xx.bind(null,ot,t),[r.memoizedState,t]},useRef:function(t){var n=Pn();return t={current:t},n.memoizedState=t},useState:function(t){t=Qu(t);var n=t.queue,a=Gm.bind(null,ot,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ef,useDeferredValue:function(t,n){var a=Pn();return tf(a,t,n)},useTransition:function(){var t=Qu(!1);return t=Im.bind(null,ot,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ot,c=Pn();if(St){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),kt===null)throw Error(s(349));(gt&127)!==0||fm(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,Rm(hm.bind(null,r,f,t),[t]),r.flags|=2048,or(9,{destroy:void 0},dm.bind(null,r,f,a,n),null),a},useId:function(){var t=Pn(),n=kt.identifierPrefix;if(St){var a=Oi,r=Li;a=(r&~(1<<32-Fe(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Tl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=zx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:af,useFormState:ym,useActionState:ym,useOptimistic:function(t){var n=Pn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=sf.bind(null,ot,!0,a),a.dispatch=n,[t,n]},useMemoCache:ju,useCacheRefresh:function(){return Pn().memoizedState=kx.bind(null,ot)},useEffectEvent:function(t){var n=Pn(),a={impl:t};return n.memoizedState=a,function(){if((Ct&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},rf={readContext:An,use:Rl,useCallback:Lm,useContext:An,useEffect:$u,useImperativeHandle:Nm,useInsertionEffect:Cm,useLayoutEffect:Dm,useMemo:Om,useReducer:wl,useRef:Am,useState:function(){return wl(ia)},useDebugValue:ef,useDeferredValue:function(t,n){var a=cn();return Pm(a,Bt.memoizedState,t,n)},useTransition:function(){var t=wl(ia)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:ho(t),n]},useSyncExternalStore:um,useId:Bm,useHostTransitionStatus:af,useFormState:Em,useActionState:Em,useOptimistic:function(t,n){var a=cn();return gm(a,Bt,t,n)},useMemoCache:ju,useCacheRefresh:Hm};rf.useEffectEvent=wm;var Wm={readContext:An,use:Rl,useCallback:Lm,useContext:An,useEffect:$u,useImperativeHandle:Nm,useInsertionEffect:Cm,useLayoutEffect:Dm,useMemo:Om,useReducer:Ku,useRef:Am,useState:function(){return Ku(ia)},useDebugValue:ef,useDeferredValue:function(t,n){var a=cn();return Bt===null?tf(a,t,n):Pm(a,Bt.memoizedState,t,n)},useTransition:function(){var t=Ku(ia)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:ho(t),n]},useSyncExternalStore:um,useId:Bm,useHostTransitionStatus:af,useFormState:Tm,useActionState:Tm,useOptimistic:function(t,n){var a=cn();return Bt!==null?gm(a,Bt,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ju,useCacheRefresh:Hm};Wm.useEffectEvent=wm;function of(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:S({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var lf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=si(),c=Ia(r);c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(Wn(n,t,r),lo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=si(),c=Ia(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=za(t,c,r),n!==null&&(Wn(n,t,r),lo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),r=Ia(a);r.tag=2,n!=null&&(r.callback=n),n=za(t,r,a),n!==null&&(Wn(n,t,a),lo(n,t,a))}};function qm(t,n,a,r,c,f,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,g):n.prototype&&n.prototype.isPureReactComponent?!eo(a,r)||!eo(c,f):!0}function Ym(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&lf.enqueueReplaceState(n,n.state,null)}function As(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=S({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function jm(t){cl(t)}function Zm(t){console.error(t)}function Km(t){cl(t)}function Nl(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Qm(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function cf(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){Nl(t,n)},a}function Jm(t){return t=Ia(t),t.tag=3,t}function $m(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Qm(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Qm(n,a,r),typeof c!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function Wx(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&$s(n,a,c,!0),a=ti.current,a!==null){switch(a.tag){case 31:case 13:return mi===null?Xl():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===xl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Of(t,r,c)),!1;case 22:return a.flags|=65536,r===xl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Of(t,r,c)),!1}throw Error(s(435,a.tag))}return Of(t,r,c),Xl(),!1}if(St)return n=ti.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Ru&&(t=Error(s(422),{cause:r}),io(fi(t,a)))):(r!==Ru&&(n=Error(s(423),{cause:r}),io(fi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=fi(r,a),c=cf(t.stateNode,r,c),Fu(t,c),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=fi(f,a),Eo===null?Eo=[f]:Eo.push(f),rn!==4&&(rn=2),n===null)return!0;r=fi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=cf(a.stateNode,r,t),Fu(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ka===null||!ka.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=Jm(c),$m(c,t,a,r),Fu(a,c),!1}a=a.return}while(a!==null);return!1}var uf=Error(s(461)),pn=!1;function Rn(t,n,a,r){n.child=t===null?im(n,null,a,r):bs(n,t.child,a,r)}function eg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var g={};for(var R in r)R!=="ref"&&(g[R]=r[R])}else g=r;return Ss(n),r=Xu(t,n,a,g,f,c),R=Wu(),t!==null&&!pn?(qu(t,n,c),aa(t,n,c)):(St&&R&&Tu(n),n.flags|=1,Rn(t,n,r,c),n.child)}function tg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!yu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,ng(t,n,f,r,c)):(t=hl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!vf(t,c)){var g=f.memoizedProps;if(a=a.compare,a=a!==null?a:eo,a(g,r)&&t.ref===n.ref)return aa(t,n,c)}return n.flags|=1,t=Ji(f,r),t.ref=n.ref,t.return=n,n.child=t}function ng(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(eo(f,r)&&t.ref===n.ref)if(pn=!1,n.pendingProps=r=f,vf(t,c))(t.flags&131072)!==0&&(pn=!0);else return n.lanes=t.lanes,aa(t,n,c)}return ff(t,n,a,r,c)}function ig(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return ag(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&_l(n,f!==null?f.cachePool:null),f!==null?rm(n,f):Hu(),om(n);else return r=n.lanes=536870912,ag(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(_l(n,f.cachePool),rm(n,f),Ba(),n.memoizedState=null):(t!==null&&_l(n,null),Hu(),Ba());return Rn(t,n,c,a),n.child}function go(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ag(t,n,a,r,c){var f=Ou();return f=f===null?null:{parent:dn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&_l(n,null),Hu(),om(n),t!==null&&$s(t,n,r,!0),n.childLanes=c,null}function Ll(t,n){return n=Pl({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function sg(t,n,a){return bs(n,t.child,null,a),t=Ll(n,n.pendingProps),t.flags|=2,ni(n),n.memoizedState=null,t}function qx(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(St){if(r.mode==="hidden")return t=Ll(n,r),n.lanes=536870912,go(null,t);if(Vu(n),(t=qt)?(t=_0(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},a=Vp(t),a.return=n,n.child=a,Tn=n,qt=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return Ll(n,r)}var f=t.memoizedState;if(f!==null){var g=f.dehydrated;if(Vu(n),c)if(n.flags&256)n.flags&=-257,n=sg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(pn||$s(t,n,a,!1),c=(a&t.childLanes)!==0,pn||c){if(r=kt,r!==null&&(g=Kn(r,a),g!==0&&g!==f.retryLane))throw f.retryLane=g,gs(t,g),Wn(r,t,g),uf;Xl(),n=sg(t,n,a)}else t=f.treeContext,qt=gi(g.nextSibling),Tn=n,St=!0,Na=null,pi=!1,t!==null&&Wp(n,t),n=Ll(n,r),n.flags|=4096;return n}return t=Ji(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ol(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function ff(t,n,a,r,c){return Ss(n),a=Xu(t,n,a,r,void 0,c),r=Wu(),t!==null&&!pn?(qu(t,n,c),aa(t,n,c)):(St&&r&&Tu(n),n.flags|=1,Rn(t,n,a,c),n.child)}function rg(t,n,a,r,c,f){return Ss(n),n.updateQueue=null,a=cm(n,r,a,c),lm(t),r=Wu(),t!==null&&!pn?(qu(t,n,f),aa(t,n,f)):(St&&r&&Tu(n),n.flags|=1,Rn(t,n,a,f),n.child)}function og(t,n,a,r,c){if(Ss(n),n.stateNode===null){var f=Zs,g=a.contextType;typeof g=="object"&&g!==null&&(f=An(g)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=lf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Iu(n),g=a.contextType,f.context=typeof g=="object"&&g!==null?An(g):Zs,f.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(of(n,a,g,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(g=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),g!==f.state&&lf.enqueueReplaceState(f,f.state,null),uo(n,r,f,c),co(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var R=n.memoizedProps,F=As(a,R);f.props=F;var te=f.context,he=a.contextType;g=Zs,typeof he=="object"&&he!==null&&(g=An(he));var xe=a.getDerivedStateFromProps;he=typeof xe=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,he||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||te!==g)&&Ym(n,f,r,g),Pa=!1;var le=n.memoizedState;f.state=le,uo(n,r,f,c),co(),te=n.memoizedState,R||le!==te||Pa?(typeof xe=="function"&&(of(n,a,xe,r),te=n.memoizedState),(F=Pa||qm(n,a,F,r,le,te,g))?(he||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=te),f.props=r,f.state=te,f.context=g,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,zu(t,n),g=n.memoizedProps,he=As(a,g),f.props=he,xe=n.pendingProps,le=f.context,te=a.contextType,F=Zs,typeof te=="object"&&te!==null&&(F=An(te)),R=a.getDerivedStateFromProps,(te=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(g!==xe||le!==F)&&Ym(n,f,r,F),Pa=!1,le=n.memoizedState,f.state=le,uo(n,r,f,c),co();var ce=n.memoizedState;g!==xe||le!==ce||Pa||t!==null&&t.dependencies!==null&&ml(t.dependencies)?(typeof R=="function"&&(of(n,a,R,r),ce=n.memoizedState),(he=Pa||qm(n,a,he,r,le,ce,F)||t!==null&&t.dependencies!==null&&ml(t.dependencies))?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,ce,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,ce,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&le===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&le===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=ce),f.props=r,f.state=ce,f.context=F,r=he):(typeof f.componentDidUpdate!="function"||g===t.memoizedProps&&le===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&le===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ol(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=bs(n,t.child,null,c),n.child=bs(n,null,a,c)):Rn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=aa(t,n,c),t}function lg(t,n,a,r){return vs(),n.flags|=256,Rn(t,n,a,r),n.child}var df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hf(t){return{baseLanes:t,cachePool:Qp()}}function pf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ai),t}function cg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,g;if((g=f)||(g=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),g&&(c=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(St){if(c?Fa(n):Ba(),(t=qt)?(t=_0(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Li,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},a=Vp(t),a.return=n,n.child=a,Tn=n,qt=null)):t=null,t===null)throw La(n);return Kf(t)?n.lanes=32:n.lanes=536870912,null}var R=r.children;return r=r.fallback,c?(Ba(),c=n.mode,R=Pl({mode:"hidden",children:R},c),r=_s(r,c,a,null),R.return=n,r.return=n,R.sibling=r,n.child=R,r=n.child,r.memoizedState=hf(a),r.childLanes=pf(t,g,a),n.memoizedState=df,go(null,r)):(Fa(n),mf(n,R))}var F=t.memoizedState;if(F!==null&&(R=F.dehydrated,R!==null)){if(f)n.flags&256?(Fa(n),n.flags&=-257,n=gf(t,n,a)):n.memoizedState!==null?(Ba(),n.child=t.child,n.flags|=128,n=null):(Ba(),R=r.fallback,c=n.mode,r=Pl({mode:"visible",children:r.children},c),R=_s(R,c,a,null),R.flags|=2,r.return=n,R.return=n,r.sibling=R,n.child=r,bs(n,t.child,null,a),r=n.child,r.memoizedState=hf(a),r.childLanes=pf(t,g,a),n.memoizedState=df,n=go(null,r));else if(Fa(n),Kf(R)){if(g=R.nextSibling&&R.nextSibling.dataset,g)var te=g.dgst;g=te,r=Error(s(419)),r.stack="",r.digest=g,io({value:r,source:null,stack:null}),n=gf(t,n,a)}else if(pn||$s(t,n,a,!1),g=(a&t.childLanes)!==0,pn||g){if(g=kt,g!==null&&(r=Kn(g,a),r!==0&&r!==F.retryLane))throw F.retryLane=r,gs(t,r),Wn(g,t,r),uf;Zf(R)||Xl(),n=gf(t,n,a)}else Zf(R)?(n.flags|=192,n.child=t.child,n=null):(t=F.treeContext,qt=gi(R.nextSibling),Tn=n,St=!0,Na=null,pi=!1,t!==null&&Wp(n,t),n=mf(n,r.children),n.flags|=4096);return n}return c?(Ba(),R=r.fallback,c=n.mode,F=t.child,te=F.sibling,r=Ji(F,{mode:"hidden",children:r.children}),r.subtreeFlags=F.subtreeFlags&65011712,te!==null?R=Ji(te,R):(R=_s(R,c,a,null),R.flags|=2),R.return=n,r.return=n,r.sibling=R,n.child=r,go(null,r),r=n.child,R=t.child.memoizedState,R===null?R=hf(a):(c=R.cachePool,c!==null?(F=dn._currentValue,c=c.parent!==F?{parent:F,pool:F}:c):c=Qp(),R={baseLanes:R.baseLanes|a,cachePool:c}),r.memoizedState=R,r.childLanes=pf(t,g,a),n.memoizedState=df,go(t.child,r)):(Fa(n),a=t.child,t=a.sibling,a=Ji(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function mf(t,n){return n=Pl({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Pl(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function gf(t,n,a){return bs(n,t.child,null,a),t=mf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function ug(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Du(t.return,n,a)}function _f(t,n,a,r,c,f){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=c,g.treeForkCount=f)}function fg(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var g=ln.current,R=(g&2)!==0;if(R?(g=g&1|2,n.flags|=128):g&=1,Ee(ln,g),Rn(t,n,r,a),r=St?no:0,!R&&t!==null&&(t.flags&128)!==0)e:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ug(t,a,n);else if(t.tag===19)ug(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break e;for(;t.sibling===null;){if(t.return===null||t.return===n)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)t=a.alternate,t!==null&&El(t)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),_f(n,!1,c,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&El(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}_f(n,!0,a,null,f,r);break;case"together":_f(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function aa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Va|=n.lanes,(a&n.childLanes)===0)if(t!==null){if($s(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ji(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ji(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function vf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ml(t)))}function Yx(t,n,a){switch(n.tag){case 3:ye(n,n.stateNode.containerInfo),Oa(n,dn,t.memoizedState.cache),vs();break;case 27:case 5:nt(n);break;case 4:ye(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Vu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Fa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?cg(t,n,a):(Fa(n),t=aa(t,n,a),t!==null?t.sibling:null);Fa(n);break;case 19:var c=(t.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||($s(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return fg(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Ee(ln,ln.current),r)break;return null;case 22:return n.lanes=0,ig(t,n,a,n.pendingProps);case 24:Oa(n,dn,t.memoizedState.cache)}return aa(t,n,a)}function dg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)pn=!0;else{if(!vf(t,a)&&(n.flags&128)===0)return pn=!1,Yx(t,n,a);pn=(t.flags&131072)!==0}else pn=!1,St&&(n.flags&1048576)!==0&&Xp(n,no,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(t=ys(n.elementType),n.type=t,typeof t=="function")yu(t)?(r=As(t,r),n.tag=1,n=og(null,n,t,r,a)):(n.tag=0,n=ff(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===D){n.tag=11,n=eg(null,n,t,r,a);break e}else if(c===P){n.tag=14,n=tg(null,n,t,r,a);break e}}throw n=ve(t)||t,Error(s(306,n,""))}}return n;case 0:return ff(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=As(r,n.pendingProps),og(t,n,r,c,a);case 3:e:{if(ye(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,zu(t,n),uo(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Oa(n,dn,r),r!==f.cache&&Uu(n,[dn],a,!0),co(),r=g.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=lg(t,n,r,a);break e}else if(r!==c){c=fi(Error(s(424)),n),io(c),n=lg(t,n,r,a);break e}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,qt=gi(t.firstChild),Tn=n,St=!0,Na=null,pi=!0,a=im(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(vs(),r===c){n=aa(t,n,a);break e}Rn(t,n,r,a)}n=n.child}return n;case 26:return Ol(t,n),t===null?(a=E0(n.type,null,n.pendingProps,null))?n.memoizedState=a:St||(a=n.type,t=n.pendingProps,r=Ql(se.current).createElement(a),r[un]=n,r[bn]=t,wn(r,a,t),fn(r),n.stateNode=r):n.memoizedState=E0(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return nt(n),t===null&&St&&(r=n.stateNode=S0(n.type,n.pendingProps,se.current),Tn=n,pi=!0,c=qt,Ya(n.type)?(Qf=c,qt=gi(r.firstChild)):qt=c),Rn(t,n,n.pendingProps.children,a),Ol(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&St&&((c=r=qt)&&(r=ES(r,n.type,n.pendingProps,pi),r!==null?(n.stateNode=r,Tn=n,qt=gi(r.firstChild),pi=!1,c=!0):c=!1),c||La(n)),nt(n),c=n.type,f=n.pendingProps,g=t!==null?t.memoizedProps:null,r=f.children,qf(c,f)?r=null:g!==null&&qf(c,g)&&(n.flags|=32),n.memoizedState!==null&&(c=Xu(t,n,Fx,null,null,a),Uo._currentValue=c),Ol(t,n),Rn(t,n,r,a),n.child;case 6:return t===null&&St&&((t=a=qt)&&(a=bS(a,n.pendingProps,pi),a!==null?(n.stateNode=a,Tn=n,qt=null,t=!0):t=!1),t||La(n)),null;case 13:return cg(t,n,a);case 4:return ye(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=bs(n,null,r,a):Rn(t,n,r,a),n.child;case 11:return eg(t,n,n.type,n.pendingProps,a);case 7:return Rn(t,n,n.pendingProps,a),n.child;case 8:return Rn(t,n,n.pendingProps.children,a),n.child;case 12:return Rn(t,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,Oa(n,n.type,r.value),Rn(t,n,r.children,a),n.child;case 9:return c=n.type._context,r=n.pendingProps.children,Ss(n),c=An(c),r=r(c),n.flags|=1,Rn(t,n,r,a),n.child;case 14:return tg(t,n,n.type,n.pendingProps,a);case 15:return ng(t,n,n.type,n.pendingProps,a);case 19:return fg(t,n,a);case 31:return qx(t,n,a);case 22:return ig(t,n,a,n.pendingProps);case 24:return Ss(n),r=An(dn),t===null?(c=Ou(),c===null&&(c=kt,f=Nu(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Iu(n),Oa(n,dn,c)):((t.lanes&a)!==0&&(zu(t,n),uo(n,null,null,a),co()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Oa(n,dn,r)):(r=f.cache,Oa(n,dn,r),r!==c.cache&&Uu(n,[dn],a,!0))),Rn(t,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function sa(t){t.flags|=4}function xf(t,n,a,r,c){if((n=(t.mode&32)!==0)&&(n=!1),n){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Bg())t.flags|=8192;else throw Es=xl,Pu}else t.flags&=-16777217}function hg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!w0(n))if(Bg())t.flags|=8192;else throw Es=xl,Pu}function Il(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Me():536870912,t.lanes|=n,fr|=n)}function _o(t,n){if(!St)switch(t.tailMode){case"hidden":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Yt(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&65011712,r|=c.flags&65011712,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function jx(t,n,a){var r=n.pendingProps;switch(Au(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Yt(n),null;case 1:return Yt(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ta(dn),He(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Js(n)?sa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,wu())),Yt(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(sa(n),f!==null?(Yt(n),hg(n,f)):(Yt(n),xf(n,c,null,r,a))):f?f!==t.memoizedState?(sa(n),Yt(n),hg(n,f)):(Yt(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&sa(n),Yt(n),xf(n,c,t,r,a)),null;case 27:if(Ke(n),a=se.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Yt(n),null}t=we.current,Js(n)?qp(n):(t=S0(c,r,a),n.stateNode=t,sa(n))}return Yt(n),null;case 5:if(Ke(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&sa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Yt(n),null}if(f=we.current,Js(n))qp(n);else{var g=Ql(se.current);switch(f){case 1:f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=g.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=g.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=g.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?g.createElement(c,{is:r.is}):g.createElement(c)}}f[un]=n,f[bn]=r;e:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)f.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break e;for(;g.sibling===null;){if(g.return===null||g.return===n)break e;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=f;e:switch(wn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&sa(n)}}return Yt(n),xf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&sa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=se.current,Js(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Tn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[un]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||c0(t.nodeValue,a)),t||La(n,!0)}else t=Ql(t).createTextNode(r),t[un]=n,n.stateNode=t}return Yt(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Js(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[un]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),t=!1}else a=wu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ni(n),n):(ni(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Yt(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Js(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[un]=n}else vs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Yt(n),c=!1}else c=wu(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ni(n),n):(ni(n),null)}return ni(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Il(n,n.updateQueue),Yt(n),null);case 4:return He(),t===null&&Gf(n.stateNode.containerInfo),Yt(n),null;case 10:return ta(n.type),Yt(n),null;case 19:if(Z(ln),r=n.memoizedState,r===null)return Yt(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)_o(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=El(t),f!==null){for(n.flags|=128,_o(r,!1),t=f.updateQueue,n.updateQueue=t,Il(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Gp(a,t),a=a.sibling;return Ee(ln,ln.current&1|2),St&&$i(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Ft()>Gl&&(n.flags|=128,c=!0,_o(r,!1),n.lanes=4194304)}else{if(!c)if(t=El(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Il(n,t),_o(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!St)return Yt(n),null}else 2*Ft()-r.renderingStartTime>Gl&&a!==536870912&&(n.flags|=128,c=!0,_o(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Ft(),t.sibling=null,a=ln.current,Ee(ln,c?a&1|2:a&1),St&&$i(n,r.treeForkCount),t):(Yt(n),null);case 22:case 23:return ni(n),Gu(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Yt(n),n.subtreeFlags&6&&(n.flags|=8192)):Yt(n),a=n.updateQueue,a!==null&&Il(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Z(Ms),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ta(dn),Yt(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Zx(t,n){switch(Au(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ta(dn),He(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Ke(n),null;case 31:if(n.memoizedState!==null){if(ni(n),n.alternate===null)throw Error(s(340));vs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ni(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));vs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Z(ln),null;case 4:return He(),null;case 10:return ta(n.type),null;case 22:case 23:return ni(n),Gu(),t!==null&&Z(Ms),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ta(dn),null;case 25:return null;default:return null}}function pg(t,n){switch(Au(n),n.tag){case 3:ta(dn),He();break;case 26:case 27:case 5:Ke(n);break;case 4:He();break;case 31:n.memoizedState!==null&&ni(n);break;case 13:ni(n);break;case 19:Z(ln);break;case 10:ta(n.type);break;case 22:case 23:ni(n),Gu(),t!==null&&Z(Ms);break;case 24:ta(dn)}}function vo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,g=a.inst;r=f(),g.destroy=r}a=a.next}while(a!==c)}}catch(R){It(n,n.return,R)}}function Ha(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var g=r.inst,R=g.destroy;if(R!==void 0){g.destroy=void 0,c=n;var F=a,te=R;try{te()}catch(he){It(c,F,he)}}}r=r.next}while(r!==f)}}catch(he){It(n,n.return,he)}}function mg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{sm(n,a)}catch(r){It(t,t.return,r)}}}function gg(t,n,a){a.props=As(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){It(t,n,r)}}function xo(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(c){It(t,n,c)}}function Pi(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){It(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){It(t,n,c)}else a.current=null}function _g(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){It(t,t.return,c)}}function Sf(t,n,a){try{var r=t.stateNode;_S(r,t.type,a,n),r[bn]=n}catch(c){It(t,t.return,c)}}function vg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ya(t.type)||t.tag===4}function Mf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ya(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function yf(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(t,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(t),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ki));else if(r!==4&&(r===27&&Ya(t.type)&&(a=t.stateNode,n=null),t=t.child,t!==null))for(yf(t,n,a),t=t.sibling;t!==null;)yf(t,n,a),t=t.sibling}function zl(t,n,a){var r=t.tag;if(r===5||r===6)t=t.stateNode,n?a.insertBefore(t,n):a.appendChild(t);else if(r!==4&&(r===27&&Ya(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(zl(t,n,a),t=t.sibling;t!==null;)zl(t,n,a),t=t.sibling}function xg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);wn(n,r,a),n[un]=t,n[bn]=a}catch(f){It(t,t.return,f)}}var ra=!1,mn=!1,Ef=!1,Sg=typeof WeakSet=="function"?WeakSet:Set,Mn=null;function Kx(t,n){if(t=t.containerInfo,Xf=ac,t=Np(t),mu(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var c=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break e}var g=0,R=-1,F=-1,te=0,he=0,xe=t,le=null;t:for(;;){for(var ce;xe!==a||c!==0&&xe.nodeType!==3||(R=g+c),xe!==f||r!==0&&xe.nodeType!==3||(F=g+r),xe.nodeType===3&&(g+=xe.nodeValue.length),(ce=xe.firstChild)!==null;)le=xe,xe=ce;for(;;){if(xe===t)break t;if(le===a&&++te===c&&(R=g),le===f&&++he===r&&(F=g),(ce=xe.nextSibling)!==null)break;xe=le,le=xe.parentNode}xe=ce}a=R===-1||F===-1?null:{start:R,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wf={focusedElem:t,selectionRange:a},ac=!1,Mn=n;Mn!==null;)if(n=Mn,t=n.child,(n.subtreeFlags&1028)!==0&&t!==null)t.return=n,Mn=t;else for(;Mn!==null;){switch(n=Mn,f=n.alternate,t=n.flags,n.tag){case 0:if((t&4)!==0&&(t=n.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)c=t[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&f!==null){t=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var We=As(a.type,c);t=r.getSnapshotBeforeUpdate(We,f),r.__reactInternalSnapshotBeforeUpdate=t}catch(et){It(a,a.return,et)}}break;case 3:if((t&1024)!==0){if(t=n.stateNode.containerInfo,a=t.nodeType,a===9)jf(t);else if(a===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":jf(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=n.sibling,t!==null){t.return=n.return,Mn=t;break}Mn=n.return}}function Mg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:la(t,a),r&4&&vo(5,a);break;case 1:if(la(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){It(a,a.return,g)}else{var c=As(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){It(a,a.return,g)}}r&64&&mg(a),r&512&&xo(a,a.return);break;case 3:if(la(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{sm(t,n)}catch(g){It(a,a.return,g)}}break;case 27:n===null&&r&4&&xg(a);case 26:case 5:la(t,a),n===null&&r&4&&_g(a),r&512&&xo(a,a.return);break;case 12:la(t,a);break;case 31:la(t,a),r&4&&bg(t,a);break;case 13:la(t,a),r&4&&Tg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=sS.bind(null,a),TS(t,a))));break;case 22:if(r=a.memoizedState!==null||ra,!r){n=n!==null&&n.memoizedState!==null||mn,c=ra;var f=mn;ra=r,(mn=n)&&!f?ca(t,a,(a.subtreeFlags&8772)!==0):la(t,a),ra=c,mn=f}break;case 30:break;default:la(t,a)}}function yg(t){var n=t.alternate;n!==null&&(t.alternate=null,yg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ra(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,Gn=!1;function oa(t,n,a){for(a=a.child;a!==null;)Eg(t,n,a),a=a.sibling}function Eg(t,n,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(ue,a)}catch{}switch(a.tag){case 26:mn||Pi(a,n),oa(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:mn||Pi(a,n);var r=Qt,c=Gn;Ya(a.type)&&(Qt=a.stateNode,Gn=!1),oa(t,n,a),wo(a.stateNode),Qt=r,Gn=c;break;case 5:mn||Pi(a,n);case 6:if(r=Qt,c=Gn,Qt=null,oa(t,n,a),Qt=r,Gn=c,Qt!==null)if(Gn)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(a.stateNode)}catch(f){It(a,n,f)}else try{Qt.removeChild(a.stateNode)}catch(f){It(a,n,f)}break;case 18:Qt!==null&&(Gn?(t=Qt,m0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),xr(t)):m0(Qt,a.stateNode));break;case 4:r=Qt,c=Gn,Qt=a.stateNode.containerInfo,Gn=!0,oa(t,n,a),Qt=r,Gn=c;break;case 0:case 11:case 14:case 15:Ha(2,a,n),mn||Ha(4,a,n),oa(t,n,a);break;case 1:mn||(Pi(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&gg(a,n,r)),oa(t,n,a);break;case 21:oa(t,n,a);break;case 22:mn=(r=mn)||a.memoizedState!==null,oa(t,n,a),mn=r;break;default:oa(t,n,a)}}function bg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{xr(t)}catch(a){It(n,n.return,a)}}}function Tg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{xr(t)}catch(a){It(n,n.return,a)}}function Qx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Sg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Sg),n;default:throw Error(s(435,t.tag))}}function Fl(t,n){var a=Qx(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=rS.bind(null,t,r);r.then(c,c)}})}function Vn(t,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r],f=t,g=n,R=g;e:for(;R!==null;){switch(R.tag){case 27:if(Ya(R.type)){Qt=R.stateNode,Gn=!1;break e}break;case 5:Qt=R.stateNode,Gn=!1;break e;case 3:case 4:Qt=R.stateNode.containerInfo,Gn=!0;break e}R=R.return}if(Qt===null)throw Error(s(160));Eg(f,g,c),Qt=null,Gn=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Ag(n,t),n=n.sibling}var Ei=null;function Ag(t,n){var a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Vn(n,t),kn(t),r&4&&(Ha(3,t,t.return),vo(3,t),Ha(5,t,t.return));break;case 1:Vn(n,t),kn(t),r&512&&(mn||a===null||Pi(a,a.return)),r&64&&ra&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var c=Ei;if(Vn(n,t),kn(t),r&512&&(mn||a===null||Pi(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=t.memoizedState,a===null)if(r===null)if(t.stateNode===null){e:{r=t.type,a=t.memoizedProps,c=c.ownerDocument||c;t:switch(r){case"title":f=c.getElementsByTagName("title")[0],(!f||f[Aa]||f[un]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(r),c.head.insertBefore(f,c.querySelector("head > title"))),wn(f,r,a),f[un]=t,fn(f),r=f;break e;case"link":var g=A0("link","href",c).get(r+(a.href||""));if(g){for(var R=0;R<g.length;R++)if(f=g[R],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){g.splice(R,1);break t}}f=c.createElement(r),wn(f,r,a),c.head.appendChild(f);break;case"meta":if(g=A0("meta","content",c).get(r+(a.content||""))){for(R=0;R<g.length;R++)if(f=g[R],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){g.splice(R,1);break t}}f=c.createElement(r),wn(f,r,a),c.head.appendChild(f);break;default:throw Error(s(468,r))}f[un]=t,fn(f),r=f}t.stateNode=r}else R0(c,t.type,t.stateNode);else t.stateNode=T0(c,r,t.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?R0(c,t.type,t.stateNode):T0(c,r,t.memoizedProps)):r===null&&t.stateNode!==null&&Sf(t,t.memoizedProps,a.memoizedProps)}break;case 27:Vn(n,t),kn(t),r&512&&(mn||a===null||Pi(a,a.return)),a!==null&&r&4&&Sf(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Vn(n,t),kn(t),r&512&&(mn||a===null||Pi(a,a.return)),t.flags&32){c=t.stateNode;try{Jn(c,"")}catch(We){It(t,t.return,We)}}r&4&&t.stateNode!=null&&(c=t.memoizedProps,Sf(t,c,a!==null?a.memoizedProps:c)),r&1024&&(Ef=!0);break;case 6:if(Vn(n,t),kn(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,a=t.stateNode;try{a.nodeValue=r}catch(We){It(t,t.return,We)}}break;case 3:if(ec=null,c=Ei,Ei=Jl(n.containerInfo),Vn(n,t),Ei=c,kn(t),r&4&&a!==null&&a.memoizedState.isDehydrated)try{xr(n.containerInfo)}catch(We){It(t,t.return,We)}Ef&&(Ef=!1,Rg(t));break;case 4:r=Ei,Ei=Jl(t.stateNode.containerInfo),Vn(n,t),kn(t),Ei=r;break;case 12:Vn(n,t),kn(t);break;case 31:Vn(n,t),kn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Fl(t,r)));break;case 13:Vn(n,t),kn(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Hl=Ft()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Fl(t,r)));break;case 22:c=t.memoizedState!==null;var F=a!==null&&a.memoizedState!==null,te=ra,he=mn;if(ra=te||c,mn=he||F,Vn(n,t),mn=he,ra=te,kn(t),r&8192)e:for(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||F||ra||mn||Rs(t)),a=null,n=t;;){if(n.tag===5||n.tag===26){if(a===null){F=a=n;try{if(f=F.stateNode,c)g=f.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none";else{R=F.stateNode;var xe=F.memoizedProps.style,le=xe!=null&&xe.hasOwnProperty("display")?xe.display:null;R.style.display=le==null||typeof le=="boolean"?"":(""+le).trim()}}catch(We){It(F,F.return,We)}}}else if(n.tag===6){if(a===null){F=n;try{F.stateNode.nodeValue=c?"":F.memoizedProps}catch(We){It(F,F.return,We)}}}else if(n.tag===18){if(a===null){F=n;try{var ce=F.stateNode;c?g0(ce,!0):g0(F.stateNode,!1)}catch(We){It(F,F.return,We)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===t)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break e;for(;n.sibling===null;){if(n.return===null||n.return===t)break e;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=t.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Fl(t,a))));break;case 19:Vn(n,t),kn(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Fl(t,r)));break;case 30:break;case 21:break;default:Vn(n,t),kn(t)}}function kn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(vg(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var c=a.stateNode,f=Mf(t);zl(t,f,c);break;case 5:var g=a.stateNode;a.flags&32&&(Jn(g,""),a.flags&=-33);var R=Mf(t);zl(t,R,g);break;case 3:case 4:var F=a.stateNode.containerInfo,te=Mf(t);yf(t,te,F);break;default:throw Error(s(161))}}catch(he){It(t,t.return,he)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Rg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Rg(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),t=t.sibling}}function la(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mg(t,n.alternate,n),n=n.sibling}function Rs(t){for(t=t.child;t!==null;){var n=t;switch(n.tag){case 0:case 11:case 14:case 15:Ha(4,n,n.return),Rs(n);break;case 1:Pi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&gg(n,n.return,a),Rs(n);break;case 27:wo(n.stateNode);case 26:case 5:Pi(n,n.return),Rs(n);break;case 22:n.memoizedState===null&&Rs(n);break;case 30:Rs(n);break;default:Rs(n)}t=t.sibling}}function ca(t,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,g=f.flags;switch(f.tag){case 0:case 11:case 15:ca(c,f,a),vo(4,f);break;case 1:if(ca(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(te){It(r,r.return,te)}if(r=f,c=r.updateQueue,c!==null){var R=r.stateNode;try{var F=c.shared.hiddenCallbacks;if(F!==null)for(c.shared.hiddenCallbacks=null,c=0;c<F.length;c++)am(F[c],R)}catch(te){It(r,r.return,te)}}a&&g&64&&mg(f),xo(f,f.return);break;case 27:xg(f);case 26:case 5:ca(c,f,a),a&&r===null&&g&4&&_g(f),xo(f,f.return);break;case 12:ca(c,f,a);break;case 31:ca(c,f,a),a&&g&4&&bg(c,f);break;case 13:ca(c,f,a),a&&g&4&&Tg(c,f);break;case 22:f.memoizedState===null&&ca(c,f,a),xo(f,f.return);break;case 30:break;default:ca(c,f,a)}n=n.sibling}}function bf(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&ao(a))}function Tf(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ao(t))}function bi(t,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)wg(t,n,a,r),n=n.sibling}function wg(t,n,a,r){var c=n.flags;switch(n.tag){case 0:case 11:case 15:bi(t,n,a,r),c&2048&&vo(9,n);break;case 1:bi(t,n,a,r);break;case 3:bi(t,n,a,r),c&2048&&(t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&ao(t)));break;case 12:if(c&2048){bi(t,n,a,r),t=n.stateNode;try{var f=n.memoizedProps,g=f.id,R=f.onPostCommit;typeof R=="function"&&R(g,n.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(F){It(n,n.return,F)}}else bi(t,n,a,r);break;case 31:bi(t,n,a,r);break;case 13:bi(t,n,a,r);break;case 23:break;case 22:f=n.stateNode,g=n.alternate,n.memoizedState!==null?f._visibility&2?bi(t,n,a,r):So(t,n):f._visibility&2?bi(t,n,a,r):(f._visibility|=2,lr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1)),c&2048&&bf(g,n);break;case 24:bi(t,n,a,r),c&2048&&Tf(n.alternate,n);break;default:bi(t,n,a,r)}}function lr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,g=n,R=a,F=r,te=g.flags;switch(g.tag){case 0:case 11:case 15:lr(f,g,R,F,c),vo(8,g);break;case 23:break;case 22:var he=g.stateNode;g.memoizedState!==null?he._visibility&2?lr(f,g,R,F,c):So(f,g):(he._visibility|=2,lr(f,g,R,F,c)),c&&te&2048&&bf(g.alternate,g);break;case 24:lr(f,g,R,F,c),c&&te&2048&&Tf(g.alternate,g);break;default:lr(f,g,R,F,c)}n=n.sibling}}function So(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:So(a,r),c&2048&&bf(r.alternate,r);break;case 24:So(a,r),c&2048&&Tf(r.alternate,r);break;default:So(a,r)}n=n.sibling}}var Mo=8192;function cr(t,n,a){if(t.subtreeFlags&Mo)for(t=t.child;t!==null;)Cg(t,n,a),t=t.sibling}function Cg(t,n,a){switch(t.tag){case 26:cr(t,n,a),t.flags&Mo&&t.memoizedState!==null&&zS(a,Ei,t.memoizedState,t.memoizedProps);break;case 5:cr(t,n,a);break;case 3:case 4:var r=Ei;Ei=Jl(t.stateNode.containerInfo),cr(t,n,a),Ei=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Mo,Mo=16777216,cr(t,n,a),Mo=r):cr(t,n,a));break;default:cr(t,n,a)}}function Dg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function yo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,Ng(r,t)}Dg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ug(t),t=t.sibling}function Ug(t){switch(t.tag){case 0:case 11:case 15:yo(t),t.flags&2048&&Ha(9,t,t.return);break;case 3:yo(t);break;case 12:yo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Bl(t)):yo(t);break;default:yo(t)}}function Bl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Mn=r,Ng(r,t)}Dg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ha(8,n,n.return),Bl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Bl(n));break;default:Bl(n)}t=t.sibling}}function Ng(t,n){for(;Mn!==null;){var a=Mn;switch(a.tag){case 0:case 11:case 15:Ha(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ao(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Mn=r;else e:for(a=t;Mn!==null;){r=Mn;var c=r.sibling,f=r.return;if(yg(r),r===a){Mn=null;break e}if(c!==null){c.return=f,Mn=c;break e}Mn=f}}}var Jx={getCacheForType:function(t){var n=An(dn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(dn).controller.signal}},$x=typeof WeakMap=="function"?WeakMap:Map,Ct=0,kt=null,pt=null,gt=0,Pt=0,ii=null,Ga=!1,ur=!1,Af=!1,ua=0,rn=0,Va=0,ws=0,Rf=0,ai=0,fr=0,Eo=null,Xn=null,wf=!1,Hl=0,Lg=0,Gl=1/0,Vl=null,ka=null,vn=0,Xa=null,dr=null,fa=0,Cf=0,Df=null,Og=null,bo=0,Uf=null;function si(){return(Ct&2)!==0&&gt!==0?gt&-gt:I.T!==null?zf():qr()}function Pg(){if(ai===0)if((gt&536870912)===0||St){var t=it;it<<=1,(it&3932160)===0&&(it=262144),ai=t}else ai=536870912;return t=ti.current,t!==null&&(t.flags|=32),ai}function Wn(t,n,a){(t===kt&&(Pt===2||Pt===9)||t.cancelPendingCommit!==null)&&(hr(t,0),Wa(t,gt,ai,!1)),Ve(t,a),((Ct&2)===0||t!==kt)&&(t===kt&&((Ct&2)===0&&(ws|=a),rn===4&&Wa(t,gt,ai,!1)),Ii(t))}function Ig(t,n,a){if((Ct&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ce(t,n),c=r?nS(t,n):Lf(t,n,!0),f=r;do{if(c===0){ur&&!r&&Wa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!eS(a)){c=Lf(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;e:{var R=t;c=Eo;var F=R.current.memoizedState.isDehydrated;if(F&&(hr(R,g).flags|=256),g=Lf(R,g,!1),g!==2){if(Af&&!F){R.errorRecoveryDisabledLanes|=f,ws|=f,c=4;break e}f=Xn,Xn=c,f!==null&&(Xn===null?Xn=f:Xn.push.apply(Xn,f))}c=g}if(f=!1,c!==2)continue}}if(c===1){hr(t,0),Wa(t,n,0,!0);break}e:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Wa(r,n,ai,!Ga);break e;case 2:Xn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Hl+300-Ft(),10<c)){if(Wa(r,n,ai,!Ga),me(r,0,!0)!==0)break e;fa=n,r.timeoutHandle=h0(zg.bind(null,r,a,Xn,Vl,wf,n,ai,ws,fr,Ga,f,"Throttled",-0,0),c);break e}zg(r,a,Xn,Vl,wf,n,ai,ws,fr,Ga,f,null,-0,0)}}break}while(!0);Ii(t)}function zg(t,n,a,r,c,f,g,R,F,te,he,xe,le,ce){if(t.timeoutHandle=-1,xe=n.subtreeFlags,xe&8192||(xe&16785408)===16785408){xe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},Cg(n,f,xe);var We=(f&62914560)===f?Hl-Ft():(f&4194048)===f?Lg-Ft():0;if(We=FS(xe,We),We!==null){fa=f,t.cancelPendingCommit=We(Wg.bind(null,t,n,f,a,r,c,g,R,F,he,xe,null,le,ce)),Wa(t,f,g,!te);return}}Wg(t,n,f,a,r,c,g,R,F)}function eS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!$n(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Wa(t,n,a,r){n&=~Rf,n&=~ws,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Fe(c),g=1<<f;r[f]=-1,c&=~g}a!==0&&Ut(t,a,n)}function kl(){return(Ct&6)===0?(To(0),!1):!0}function Nf(){if(pt!==null){if(Pt===0)var t=pt.return;else t=pt,ea=xs=null,Yu(t),ir=null,ro=0,t=pt;for(;t!==null;)pg(t.alternate,t),t=t.return;pt=null}}function hr(t,n){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,SS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),fa=0,Nf(),kt=t,pt=a=Ji(t.current,null),gt=n,Pt=0,ii=null,Ga=!1,ur=Ce(t,n),Af=!1,fr=ai=Rf=ws=Va=rn=0,Xn=Eo=null,wf=!1,(n&8)!==0&&(n|=n&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=n;0<r;){var c=31-Fe(r),f=1<<c;n|=t[c],r&=~f}return ua=n,ul(),a}function Fg(t,n){ot=null,I.H=mo,n===nr||n===vl?(n=em(),Pt=3):n===Pu?(n=em(),Pt=4):Pt=n===uf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ii=n,pt===null&&(rn=1,Nl(t,fi(n,t.current)))}function Bg(){var t=ti.current;return t===null?!0:(gt&4194048)===gt?mi===null:(gt&62914560)===gt||(gt&536870912)!==0?t===mi:!1}function Hg(){var t=I.H;return I.H=mo,t===null?mo:t}function Gg(){var t=I.A;return I.A=Jx,t}function Xl(){rn=4,Ga||(gt&4194048)!==gt&&ti.current!==null||(ur=!0),(Va&134217727)===0&&(ws&134217727)===0||kt===null||Wa(kt,gt,ai,!1)}function Lf(t,n,a){var r=Ct;Ct|=2;var c=Hg(),f=Gg();(kt!==t||gt!==n)&&(Vl=null,hr(t,n)),n=!1;var g=rn;e:do try{if(Pt!==0&&pt!==null){var R=pt,F=ii;switch(Pt){case 8:Nf(),g=6;break e;case 3:case 2:case 9:case 6:ti.current===null&&(n=!0);var te=Pt;if(Pt=0,ii=null,pr(t,R,F,te),a&&ur){g=0;break e}break;default:te=Pt,Pt=0,ii=null,pr(t,R,F,te)}}tS(),g=rn;break}catch(he){Fg(t,he)}while(!0);return n&&t.shellSuspendCounter++,ea=xs=null,Ct=r,I.H=c,I.A=f,pt===null&&(kt=null,gt=0,ul()),g}function tS(){for(;pt!==null;)Vg(pt)}function nS(t,n){var a=Ct;Ct|=2;var r=Hg(),c=Gg();kt!==t||gt!==n?(Vl=null,Gl=Ft()+500,hr(t,n)):ur=Ce(t,n);e:do try{if(Pt!==0&&pt!==null){n=pt;var f=ii;t:switch(Pt){case 1:Pt=0,ii=null,pr(t,n,f,1);break;case 2:case 9:if(Jp(f)){Pt=0,ii=null,kg(n);break}n=function(){Pt!==2&&Pt!==9||kt!==t||(Pt=7),Ii(t)},f.then(n,n);break e;case 3:Pt=7;break e;case 4:Pt=5;break e;case 7:Jp(f)?(Pt=0,ii=null,kg(n)):(Pt=0,ii=null,pr(t,n,f,7));break;case 5:var g=null;switch(pt.tag){case 26:g=pt.memoizedState;case 5:case 27:var R=pt;if(g?w0(g):R.stateNode.complete){Pt=0,ii=null;var F=R.sibling;if(F!==null)pt=F;else{var te=R.return;te!==null?(pt=te,Wl(te)):pt=null}break t}}Pt=0,ii=null,pr(t,n,f,5);break;case 6:Pt=0,ii=null,pr(t,n,f,6);break;case 8:Nf(),rn=6;break e;default:throw Error(s(462))}}iS();break}catch(he){Fg(t,he)}while(!0);return ea=xs=null,I.H=r,I.A=c,Ct=a,pt!==null?0:(kt=null,gt=0,ul(),rn)}function iS(){for(;pt!==null&&!an();)Vg(pt)}function Vg(t){var n=dg(t.alternate,t,ua);t.memoizedProps=t.pendingProps,n===null?Wl(t):pt=n}function kg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=rg(a,n,n.pendingProps,n.type,void 0,gt);break;case 11:n=rg(a,n,n.pendingProps,n.type.render,n.ref,gt);break;case 5:Yu(n);default:pg(a,n),n=pt=Gp(n,ua),n=dg(a,n,ua)}t.memoizedProps=t.pendingProps,n===null?Wl(t):pt=n}function pr(t,n,a,r){ea=xs=null,Yu(n),ir=null,ro=0;var c=n.return;try{if(Wx(t,c,n,a,gt)){rn=1,Nl(t,fi(a,t.current)),pt=null;return}}catch(f){if(c!==null)throw pt=c,f;rn=1,Nl(t,fi(a,t.current)),pt=null;return}n.flags&32768?(St||r===1?t=!0:ur||(gt&536870912)!==0?t=!1:(Ga=t=!0,(r===2||r===9||r===3||r===6)&&(r=ti.current,r!==null&&r.tag===13&&(r.flags|=16384))),Xg(n,t)):Wl(n)}function Wl(t){var n=t;do{if((n.flags&32768)!==0){Xg(n,Ga);return}t=n.return;var a=jx(n.alternate,n,ua);if(a!==null){pt=a;return}if(n=n.sibling,n!==null){pt=n;return}pt=n=t}while(n!==null);rn===0&&(rn=5)}function Xg(t,n){do{var a=Zx(t.alternate,t);if(a!==null){a.flags&=32767,pt=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){pt=t;return}pt=t=a}while(t!==null);rn=6,pt=null}function Wg(t,n,a,r,c,f,g,R,F){t.cancelPendingCommit=null;do ql();while(vn!==0);if((Ct&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=Su,jt(t,a,f,g,R,F),t===kt&&(pt=kt=null,gt=0),dr=n,Xa=t,fa=a,Cf=f,Df=c,Og=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,oS(K,function(){return Kg(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=I.T,I.T=null,c=H.p,H.p=2,g=Ct,Ct|=4;try{Kx(t,n,a)}finally{Ct=g,H.p=c,I.T=r}}vn=1,qg(),Yg(),jg()}}function qg(){if(vn===1){vn=0;var t=Xa,n=dr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=I.T,I.T=null;var r=H.p;H.p=2;var c=Ct;Ct|=4;try{Ag(n,t);var f=Wf,g=Np(t.containerInfo),R=f.focusedElem,F=f.selectionRange;if(g!==R&&R&&R.ownerDocument&&Up(R.ownerDocument.documentElement,R)){if(F!==null&&mu(R)){var te=F.start,he=F.end;if(he===void 0&&(he=te),"selectionStart"in R)R.selectionStart=te,R.selectionEnd=Math.min(he,R.value.length);else{var xe=R.ownerDocument||document,le=xe&&xe.defaultView||window;if(le.getSelection){var ce=le.getSelection(),We=R.textContent.length,et=Math.min(F.start,We),Gt=F.end===void 0?et:Math.min(F.end,We);!ce.extend&&et>Gt&&(g=Gt,Gt=et,et=g);var j=Dp(R,et),k=Dp(R,Gt);if(j&&k&&(ce.rangeCount!==1||ce.anchorNode!==j.node||ce.anchorOffset!==j.offset||ce.focusNode!==k.node||ce.focusOffset!==k.offset)){var ee=xe.createRange();ee.setStart(j.node,j.offset),ce.removeAllRanges(),et>Gt?(ce.addRange(ee),ce.extend(k.node,k.offset)):(ee.setEnd(k.node,k.offset),ce.addRange(ee))}}}}for(xe=[],ce=R;ce=ce.parentNode;)ce.nodeType===1&&xe.push({element:ce,left:ce.scrollLeft,top:ce.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<xe.length;R++){var _e=xe[R];_e.element.scrollLeft=_e.left,_e.element.scrollTop=_e.top}}ac=!!Xf,Wf=Xf=null}finally{Ct=c,H.p=r,I.T=a}}t.current=n,vn=2}}function Yg(){if(vn===2){vn=0;var t=Xa,n=dr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=I.T,I.T=null;var r=H.p;H.p=2;var c=Ct;Ct|=4;try{Mg(t,n.alternate,n)}finally{Ct=c,H.p=r,I.T=a}}vn=3}}function jg(){if(vn===4||vn===3){vn=0,Y();var t=Xa,n=dr,a=fa,r=Og;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?vn=5:(vn=0,dr=Xa=null,Zg(t,t.pendingLanes));var c=t.pendingLanes;if(c===0&&(ka=null),Wr(a),n=n.stateNode,de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(ue,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=I.T,c=H.p,H.p=2,I.T=null;try{for(var f=t.onRecoverableError,g=0;g<r.length;g++){var R=r[g];f(R.value,{componentStack:R.stack})}}finally{I.T=n,H.p=c}}(fa&3)!==0&&ql(),Ii(t),c=t.pendingLanes,(a&261930)!==0&&(c&42)!==0?t===Uf?bo++:(bo=0,Uf=t):bo=0,To(0)}}function Zg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,ao(n)))}function ql(){return qg(),Yg(),jg(),Kg()}function Kg(){if(vn!==5)return!1;var t=Xa,n=Cf;Cf=0;var a=Wr(fa),r=I.T,c=H.p;try{H.p=32>a?32:a,I.T=null,a=Df,Df=null;var f=Xa,g=fa;if(vn=0,dr=Xa=null,fa=0,(Ct&6)!==0)throw Error(s(331));var R=Ct;if(Ct|=4,Ug(f.current),wg(f,f.current,g,a),Ct=R,To(0,!1),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(ue,f)}catch{}return!0}finally{H.p=c,I.T=r,Zg(t,n)}}function Qg(t,n,a){n=fi(a,n),n=cf(t.stateNode,n,2),t=za(t,n,2),t!==null&&(Ve(t,2),Ii(t))}function It(t,n,a){if(t.tag===3)Qg(t,t,a);else for(;n!==null;){if(n.tag===3){Qg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=fi(a,t),a=Jm(2),r=za(n,a,2),r!==null&&($m(a,r,n,t),Ve(r,2),Ii(r));break}}n=n.return}}function Of(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new $x;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Af=!0,c.add(a),t=aS.bind(null,t,n,a),n.then(t,t))}function aS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,kt===t&&(gt&a)===a&&(rn===4||rn===3&&(gt&62914560)===gt&&300>Ft()-Hl?(Ct&2)===0&&hr(t,0):Rf|=a,fr===gt&&(fr=0)),Ii(t)}function Jg(t,n){n===0&&(n=Me()),t=gs(t,n),t!==null&&(Ve(t,n),Ii(t))}function sS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Jg(t,a)}function rS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Jg(t,a)}function oS(t,n){return on(t,n)}var Yl=null,mr=null,Pf=!1,jl=!1,If=!1,qa=0;function Ii(t){t!==mr&&t.next===null&&(mr===null?Yl=mr=t:mr=mr.next=t),jl=!0,Pf||(Pf=!0,cS())}function To(t,n){if(!If&&jl){If=!0;do for(var a=!1,r=Yl;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var g=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Fe(42|t)+1)-1,f&=c&~(g&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,n0(r,f))}else f=gt,f=me(r,r===kt?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ce(r,f)||(a=!0,n0(r,f));r=r.next}while(a);If=!1}}function lS(){$g()}function $g(){jl=Pf=!1;var t=0;qa!==0&&xS()&&(t=qa);for(var n=Ft(),a=null,r=Yl;r!==null;){var c=r.next,f=e0(r,n);f===0?(r.next=null,a===null?Yl=c:a.next=c,c===null&&(mr=a)):(a=r,(t!==0||(f&3)!==0)&&(jl=!0)),r=c}vn!==0&&vn!==5||To(t),qa!==0&&(qa=0)}function e0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var g=31-Fe(f),R=1<<g,F=c[g];F===-1?((R&a)===0||(R&r)!==0)&&(c[g]=ze(R,n)):F<=n&&(t.expiredLanes|=R),f&=~R}if(n=kt,a=gt,a=me(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pt===2||Pt===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Xt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ce(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Xt(r),Wr(a)){case 2:case 8:a=M;break;case 32:a=K;break;case 268435456:a=fe;break;default:a=K}return r=t0.bind(null,t),a=on(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Xt(r),t.callbackPriority=2,t.callbackNode=null,2}function t0(t,n){if(vn!==0&&vn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ql()&&t.callbackNode!==a)return null;var r=gt;return r=me(t,t===kt?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Ig(t,r,n),e0(t,Ft()),t.callbackNode!=null&&t.callbackNode===a?t0.bind(null,t):null)}function n0(t,n){if(ql())return null;Ig(t,n,!0)}function cS(){MS(function(){(Ct&6)!==0?on(U,lS):$g()})}function zf(){if(qa===0){var t=er;t===0&&(t=Qe,Qe<<=1,(Qe&261888)===0&&(Qe=256)),qa=t}return qa}function i0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ds(""+t)}function a0(t,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,t.id&&a.setAttribute("form",t.id),n.parentNode.insertBefore(a,n),t=new FormData(t),a.parentNode.removeChild(a),t}function uS(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=i0((c[bn]||null).action),g=r.submitter;g&&(n=(n=g[bn]||null)?i0(n.formAction):g.getAttribute("formAction"),n!==null&&(f=n,g=null));var R=new rl("action","action",null,r,c);t.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(qa!==0){var F=g?a0(c,g):new FormData(c);nf(a,{pending:!0,data:F,method:c.method,action:f},null,F)}}else typeof f=="function"&&(R.preventDefault(),F=g?a0(c,g):new FormData(c),nf(a,{pending:!0,data:F,method:c.method,action:f},f,F))},currentTarget:c}]})}}for(var Ff=0;Ff<xu.length;Ff++){var Bf=xu[Ff],fS=Bf.toLowerCase(),dS=Bf[0].toUpperCase()+Bf.slice(1);yi(fS,"on"+dS)}yi(Pp,"onAnimationEnd"),yi(Ip,"onAnimationIteration"),yi(zp,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(wx,"onTransitionRun"),yi(Cx,"onTransitionStart"),yi(Dx,"onTransitionCancel"),yi(Fp,"onTransitionEnd"),oe("onMouseEnter",["mouseout","mouseover"]),oe("onMouseLeave",["mouseout","mouseover"]),oe("onPointerEnter",["pointerout","pointerover"]),oe("onPointerLeave",["pointerout","pointerover"]),q("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),q("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),q("onBeforeInput",["compositionend","keypress","textInput","paste"]),q("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),q("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ao));function s0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var g=r.length-1;0<=g;g--){var R=r[g],F=R.instance,te=R.currentTarget;if(R=R.listener,F!==f&&c.isPropagationStopped())break e;f=R,c.currentTarget=te;try{f(c)}catch(he){cl(he)}c.currentTarget=null,f=F}else for(g=0;g<r.length;g++){if(R=r[g],F=R.instance,te=R.currentTarget,R=R.listener,F!==f&&c.isPropagationStopped())break e;f=R,c.currentTarget=te;try{f(c)}catch(he){cl(he)}c.currentTarget=null,f=F}}}}function mt(t,n){var a=n[cs];a===void 0&&(a=n[cs]=new Set);var r=t+"__bubble";a.has(r)||(r0(n,t,2,!1),a.add(r))}function Hf(t,n,a){var r=0;n&&(r|=4),r0(a,t,r,n)}var Zl="_reactListening"+Math.random().toString(36).slice(2);function Gf(t){if(!t[Zl]){t[Zl]=!0,nl.forEach(function(a){a!=="selectionchange"&&(hS.has(a)||Hf(a,!1,t),Hf(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zl]||(n[Zl]=!0,Hf("selectionchange",!1,n))}}function r0(t,n,a,r){switch(P0(n)){case 2:var c=GS;break;case 8:c=VS;break;default:c=nd}a=c.bind(null,n,a,t),c=void 0,!ru||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Vf(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var R=r.stateNode.containerInfo;if(R===c)break;if(g===4)for(g=r.return;g!==null;){var F=g.tag;if((F===3||F===4)&&g.stateNode.containerInfo===c)return;g=g.return}for(;R!==null;){if(g=ji(R),g===null)return;if(F=g.tag,F===5||F===6||F===26||F===27){r=f=g;continue e}R=R.parentNode}}r=r.return}fp(function(){var te=f,he=au(a),xe=[];e:{var le=Bp.get(t);if(le!==void 0){var ce=rl,We=t;switch(t){case"keypress":if(al(a)===0)break e;case"keydown":case"keyup":ce=rx;break;case"focusin":We="focus",ce=uu;break;case"focusout":We="blur",ce=uu;break;case"beforeblur":case"afterblur":ce=uu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ce=pp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ce=jv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ce=cx;break;case Pp:case Ip:case zp:ce=Qv;break;case Fp:ce=fx;break;case"scroll":case"scrollend":ce=qv;break;case"wheel":ce=hx;break;case"copy":case"cut":case"paste":ce=$v;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ce=gp;break;case"toggle":case"beforetoggle":ce=mx}var et=(n&4)!==0,Gt=!et&&(t==="scroll"||t==="scrollend"),j=et?le!==null?le+"Capture":null:le;et=[];for(var k=te,ee;k!==null;){var _e=k;if(ee=_e.stateNode,_e=_e.tag,_e!==5&&_e!==26&&_e!==27||ee===null||j===null||(_e=Yr(k,j),_e!=null&&et.push(Ro(k,_e,ee))),Gt)break;k=k.return}0<et.length&&(le=new ce(le,We,null,a,he),xe.push({event:le,listeners:et}))}}if((n&7)===0){e:{if(le=t==="mouseover"||t==="pointerover",ce=t==="mouseout"||t==="pointerout",le&&a!==iu&&(We=a.relatedTarget||a.fromElement)&&(ji(We)||We[Bn]))break e;if((ce||le)&&(le=he.window===he?he:(le=he.ownerDocument)?le.defaultView||le.parentWindow:window,ce?(We=a.relatedTarget||a.toElement,ce=te,We=We?ji(We):null,We!==null&&(Gt=u(We),et=We.tag,We!==Gt||et!==5&&et!==27&&et!==6)&&(We=null)):(ce=null,We=te),ce!==We)){if(et=pp,_e="onMouseLeave",j="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(et=gp,_e="onPointerLeave",j="onPointerEnter",k="pointer"),Gt=ce==null?le:fs(ce),ee=We==null?le:fs(We),le=new et(_e,k+"leave",ce,a,he),le.target=Gt,le.relatedTarget=ee,_e=null,ji(he)===te&&(et=new et(j,k+"enter",We,a,he),et.target=ee,et.relatedTarget=Gt,_e=et),Gt=_e,ce&&We)t:{for(et=pS,j=ce,k=We,ee=0,_e=j;_e;_e=et(_e))ee++;_e=0;for(var $e=k;$e;$e=et($e))_e++;for(;0<ee-_e;)j=et(j),ee--;for(;0<_e-ee;)k=et(k),_e--;for(;ee--;){if(j===k||k!==null&&j===k.alternate){et=j;break t}j=et(j),k=et(k)}et=null}else et=null;ce!==null&&o0(xe,le,ce,et,!1),We!==null&&Gt!==null&&o0(xe,Gt,We,et,!0)}}e:{if(le=te?fs(te):window,ce=le.nodeName&&le.nodeName.toLowerCase(),ce==="select"||ce==="input"&&le.type==="file")var At=bp;else if(yp(le))if(Tp)At=Tx;else{At=Ex;var Ye=yx}else ce=le.nodeName,!ce||ce.toLowerCase()!=="input"||le.type!=="checkbox"&&le.type!=="radio"?te&&Dt(te.elementType)&&(At=bp):At=bx;if(At&&(At=At(t,te))){Ep(xe,At,a,he);break e}Ye&&Ye(t,le,te),t==="focusout"&&te&&le.type==="number"&&te.memoizedProps.value!=null&&ht(le,"number",le.value)}switch(Ye=te?fs(te):window,t){case"focusin":(yp(Ye)||Ye.contentEditable==="true")&&(qs=Ye,gu=te,to=null);break;case"focusout":to=gu=qs=null;break;case"mousedown":_u=!0;break;case"contextmenu":case"mouseup":case"dragend":_u=!1,Lp(xe,a,he);break;case"selectionchange":if(Rx)break;case"keydown":case"keyup":Lp(xe,a,he)}var lt;if(du)e:{switch(t){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else Ws?Sp(t,a)&&(_t="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(_p&&a.locale!=="ko"&&(Ws||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&Ws&&(lt=dp()):(Da=he,ou="value"in Da?Da.value:Da.textContent,Ws=!0)),Ye=Kl(te,_t),0<Ye.length&&(_t=new mp(_t,t,null,a,he),xe.push({event:_t,listeners:Ye}),lt?_t.data=lt:(lt=Mp(a),lt!==null&&(_t.data=lt)))),(lt=_x?vx(t,a):xx(t,a))&&(_t=Kl(te,"onBeforeInput"),0<_t.length&&(Ye=new mp("onBeforeInput","beforeinput",null,a,he),xe.push({event:Ye,listeners:_t}),Ye.data=lt)),uS(xe,t,te,a,he)}s0(xe,n)})}function Ro(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Kl(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Yr(t,a),c!=null&&r.unshift(Ro(t,c,f)),c=Yr(t,n),c!=null&&r.push(Ro(t,c,f))),t.tag===3)return r;t=t.return}return[]}function pS(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function o0(t,n,a,r,c){for(var f=n._reactName,g=[];a!==null&&a!==r;){var R=a,F=R.alternate,te=R.stateNode;if(R=R.tag,F!==null&&F===r)break;R!==5&&R!==26&&R!==27||te===null||(F=te,c?(te=Yr(a,f),te!=null&&g.unshift(Ro(a,te,F))):c||(te=Yr(a,f),te!=null&&g.push(Ro(a,te,F)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var mS=/\r\n?/g,gS=/\u0000|\uFFFD/g;function l0(t){return(typeof t=="string"?t:""+t).replace(mS,`
`).replace(gS,"")}function c0(t,n){return n=l0(n),l0(t)===n}function Ht(t,n,a,r,c,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Jn(t,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Jn(t,""+r);break;case"className":Xe(t,"class",r);break;case"tabIndex":Xe(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Xe(t,a,r);break;case"style":Mi(t,r,f);break;case"data":if(n!=="object"){Xe(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ds(""+r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ht(t,n,"name",c.name,c,null),Ht(t,n,"formEncType",c.formEncType,c,null),Ht(t,n,"formMethod",c.formMethod,c,null),Ht(t,n,"formTarget",c.formTarget,c,null)):(Ht(t,n,"encType",c.encType,c,null),Ht(t,n,"method",c.method,c,null),Ht(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ds(""+r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ki);break;case"onScroll":r!=null&&mt("scroll",t);break;case"onScrollEnd":r!=null&&mt("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=ds(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""+r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":mt("beforetoggle",t),mt("toggle",t),Ne(t,"popover",r);break;case"xlinkActuate":ke(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ke(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ke(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ke(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ke(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ke(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ke(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ke(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ke(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ne(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Ni.get(a)||a,Ne(t,a,r))}}function kf(t,n,a,r,c,f){switch(a){case"style":Mi(t,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));t.innerHTML=a}}break;case"children":typeof r=="string"?Jn(t,r):(typeof r=="number"||typeof r=="bigint")&&Jn(t,""+r);break;case"onScroll":r!=null&&mt("scroll",t);break;case"onScrollEnd":r!=null&&mt("scrollend",t);break;case"onClick":r!=null&&(t.onclick=Ki);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!A.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=t[bn]||null,f=f!=null?f[a]:null,typeof f=="function"&&t.removeEventListener(n,f,c),typeof r=="function")){typeof f!="function"&&f!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(n,r,c);break e}a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ne(t,a,r)}}}function wn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":mt("error",t),mt("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var g=a[f];if(g!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ht(t,n,f,g,a,null)}}c&&Ht(t,n,"srcSet",a.srcSet,a,null),r&&Ht(t,n,"src",a.src,a,null);return;case"input":mt("invalid",t);var R=f=g=c=null,F=null,te=null;for(r in a)if(a.hasOwnProperty(r)){var he=a[r];if(he!=null)switch(r){case"name":c=he;break;case"type":g=he;break;case"checked":F=he;break;case"defaultChecked":te=he;break;case"value":f=he;break;case"defaultValue":R=he;break;case"children":case"dangerouslySetInnerHTML":if(he!=null)throw Error(s(137,n));break;default:Ht(t,n,r,he,a,null)}}Dn(t,f,R,F,te,g,c,!1);return;case"select":mt("invalid",t),r=g=f=null;for(c in a)if(a.hasOwnProperty(c)&&(R=a[c],R!=null))switch(c){case"value":f=R;break;case"defaultValue":g=R;break;case"multiple":r=R;default:Ht(t,n,c,R,a,null)}n=f,a=g,t.multiple=!!r,n!=null?_n(t,!!r,n,!1):a!=null&&_n(t,!!r,a,!0);return;case"textarea":mt("invalid",t),f=c=r=null;for(g in a)if(a.hasOwnProperty(g)&&(R=a[g],R!=null))switch(g){case"value":r=R;break;case"defaultValue":c=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:Ht(t,n,g,R,a,null)}Si(t,r,c,f);return;case"option":for(F in a)a.hasOwnProperty(F)&&(r=a[F],r!=null)&&(F==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":Ht(t,n,F,r,a,null));return;case"dialog":mt("beforetoggle",t),mt("toggle",t),mt("cancel",t),mt("close",t);break;case"iframe":case"object":mt("load",t);break;case"video":case"audio":for(r=0;r<Ao.length;r++)mt(Ao[r],t);break;case"image":mt("error",t),mt("load",t);break;case"details":mt("toggle",t);break;case"embed":case"source":case"link":mt("error",t),mt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in a)if(a.hasOwnProperty(te)&&(r=a[te],r!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ht(t,n,te,r,a,null)}return;default:if(Dt(n)){for(he in a)a.hasOwnProperty(he)&&(r=a[he],r!==void 0&&kf(t,n,he,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&Ht(t,n,R,r,a,null))}function _S(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,g=null,R=null,F=null,te=null,he=null;for(ce in a){var xe=a[ce];if(a.hasOwnProperty(ce)&&xe!=null)switch(ce){case"checked":break;case"value":break;case"defaultValue":F=xe;default:r.hasOwnProperty(ce)||Ht(t,n,ce,null,r,xe)}}for(var le in r){var ce=r[le];if(xe=a[le],r.hasOwnProperty(le)&&(ce!=null||xe!=null))switch(le){case"type":f=ce;break;case"name":c=ce;break;case"checked":te=ce;break;case"defaultChecked":he=ce;break;case"value":g=ce;break;case"defaultValue":R=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(s(137,n));break;default:ce!==xe&&Ht(t,n,le,ce,r,xe)}}Be(t,g,R,F,te,he,f,c);return;case"select":ce=g=R=le=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":ce=F;default:r.hasOwnProperty(f)||Ht(t,n,f,null,r,F)}for(c in r)if(f=r[c],F=a[c],r.hasOwnProperty(c)&&(f!=null||F!=null))switch(c){case"value":le=f;break;case"defaultValue":R=f;break;case"multiple":g=f;default:f!==F&&Ht(t,n,c,f,r,F)}n=R,a=g,r=ce,le!=null?_n(t,!!a,le,!1):!!r!=!!a&&(n!=null?_n(t,!!a,n,!0):_n(t,!!a,a?[]:"",!1));return;case"textarea":ce=le=null;for(R in a)if(c=a[R],a.hasOwnProperty(R)&&c!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:Ht(t,n,R,null,r,c)}for(g in r)if(c=r[g],f=a[g],r.hasOwnProperty(g)&&(c!=null||f!=null))switch(g){case"value":le=c;break;case"defaultValue":ce=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ht(t,n,g,c,r,f)}Qn(t,le,ce);return;case"option":for(var We in a)le=a[We],a.hasOwnProperty(We)&&le!=null&&!r.hasOwnProperty(We)&&(We==="selected"?t.selected=!1:Ht(t,n,We,null,r,le));for(F in r)le=r[F],ce=a[F],r.hasOwnProperty(F)&&le!==ce&&(le!=null||ce!=null)&&(F==="selected"?t.selected=le&&typeof le!="function"&&typeof le!="symbol":Ht(t,n,F,le,r,ce));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var et in a)le=a[et],a.hasOwnProperty(et)&&le!=null&&!r.hasOwnProperty(et)&&Ht(t,n,et,null,r,le);for(te in r)if(le=r[te],ce=a[te],r.hasOwnProperty(te)&&le!==ce&&(le!=null||ce!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:Ht(t,n,te,le,r,ce)}return;default:if(Dt(n)){for(var Gt in a)le=a[Gt],a.hasOwnProperty(Gt)&&le!==void 0&&!r.hasOwnProperty(Gt)&&kf(t,n,Gt,void 0,r,le);for(he in r)le=r[he],ce=a[he],!r.hasOwnProperty(he)||le===ce||le===void 0&&ce===void 0||kf(t,n,he,le,r,ce);return}}for(var j in a)le=a[j],a.hasOwnProperty(j)&&le!=null&&!r.hasOwnProperty(j)&&Ht(t,n,j,null,r,le);for(xe in r)le=r[xe],ce=a[xe],!r.hasOwnProperty(xe)||le===ce||le==null&&ce==null||Ht(t,n,xe,le,r,ce)}function u0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,g=c.initiatorType,R=c.duration;if(f&&R&&u0(g)){for(g=0,R=c.responseEnd,r+=1;r<a.length;r++){var F=a[r],te=F.startTime;if(te>R)break;var he=F.transferSize,xe=F.initiatorType;he&&u0(xe)&&(F=F.responseEnd,g+=he*(F<R?1:(R-te)/(F-te)))}if(--r,n+=8*(f+g)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xf=null,Wf=null;function Ql(t){return t.nodeType===9?t:t.ownerDocument}function f0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function d0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function qf(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yf=null;function xS(){var t=window.event;return t&&t.type==="popstate"?t===Yf?!1:(Yf=t,!0):(Yf=null,!1)}var h0=typeof setTimeout=="function"?setTimeout:void 0,SS=typeof clearTimeout=="function"?clearTimeout:void 0,p0=typeof Promise=="function"?Promise:void 0,MS=typeof queueMicrotask=="function"?queueMicrotask:typeof p0<"u"?function(t){return p0.resolve(null).then(t).catch(yS)}:h0;function yS(t){setTimeout(function(){throw t})}function Ya(t){return t==="head"}function m0(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),xr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")wo(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,wo(a);for(var f=a.firstChild;f;){var g=f.nextSibling,R=f.nodeName;f[Aa]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=g}}else a==="body"&&wo(t.ownerDocument.body);a=c}while(a);xr(n)}function g0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function jf(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jf(a),Ra(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function ES(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Aa])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function bS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=gi(t.nextSibling),t===null))return null;return t}function _0(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function Zf(t){return t.data==="$?"||t.data==="$~"}function Kf(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function TS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Qf=null;function v0(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return gi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function x0(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function S0(t,n,a){switch(n=Ql(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function wo(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ra(t)}var _i=new Map,M0=new Set;function Jl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var da=H.d;H.d={f:AS,r:RS,D:wS,C:CS,L:DS,m:US,X:LS,S:NS,M:OS};function AS(){var t=da.f(),n=kl();return t||n}function RS(t){var n=Zi(t);n!==null&&n.tag===5&&n.type==="form"?Fm(n):da.r(t)}var gr=typeof document>"u"?null:document;function y0(t,n,a){var r=gr;if(r&&typeof n=="string"&&n){var c=Lt(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),M0.has(c)||(M0.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),wn(n,"link",t),fn(n),r.head.appendChild(n)))}}function wS(t){da.D(t),y0("dns-prefetch",t,null)}function CS(t,n){da.C(t,n),y0("preconnect",t,n)}function DS(t,n,a){da.L(t,n,a);var r=gr;if(r&&t&&n){var c='link[rel="preload"][as="'+Lt(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Lt(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Lt(a.imageSizes)+'"]')):c+='[href="'+Lt(t)+'"]';var f=c;switch(n){case"style":f=_r(t);break;case"script":f=vr(t)}_i.has(f)||(t=S({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),_i.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(Co(f))||n==="script"&&r.querySelector(Do(f))||(n=r.createElement("link"),wn(n,"link",t),fn(n),r.head.appendChild(n)))}}function US(t,n){da.m(t,n);var a=gr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Lt(r)+'"][href="'+Lt(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=vr(t)}if(!_i.has(f)&&(t=S({rel:"modulepreload",href:t},n),_i.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Do(f)))return}r=a.createElement("link"),wn(r,"link",t),fn(r),a.head.appendChild(r)}}}function NS(t,n,a){da.S(t,n,a);var r=gr;if(r&&t){var c=wa(r).hoistableStyles,f=_r(t);n=n||"default";var g=c.get(f);if(!g){var R={loading:0,preload:null};if(g=r.querySelector(Co(f)))R.loading=5;else{t=S({rel:"stylesheet",href:t,"data-precedence":n},a),(a=_i.get(f))&&Jf(t,a);var F=g=r.createElement("link");fn(F),wn(F,"link",t),F._p=new Promise(function(te,he){F.onload=te,F.onerror=he}),F.addEventListener("load",function(){R.loading|=1}),F.addEventListener("error",function(){R.loading|=2}),R.loading|=4,$l(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:R},c.set(f,g)}}}function LS(t,n){da.X(t,n);var a=gr;if(a&&t){var r=wa(a).hoistableScripts,c=vr(t),f=r.get(c);f||(f=a.querySelector(Do(c)),f||(t=S({src:t,async:!0},n),(n=_i.get(c))&&$f(t,n),f=a.createElement("script"),fn(f),wn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function OS(t,n){da.M(t,n);var a=gr;if(a&&t){var r=wa(a).hoistableScripts,c=vr(t),f=r.get(c);f||(f=a.querySelector(Do(c)),f||(t=S({src:t,async:!0,type:"module"},n),(n=_i.get(c))&&$f(t,n),f=a.createElement("script"),fn(f),wn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function E0(t,n,a,r){var c=(c=se.current)?Jl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=_r(a.href),a=wa(c).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=_r(a.href);var f=wa(c).hoistableStyles,g=f.get(t);if(g||(c=c.ownerDocument||c,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,g),(f=c.querySelector(Co(t)))&&!f._p&&(g.instance=f,g.state.loading=5),_i.has(t)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},_i.set(t,a),f||PS(c,t,a,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=vr(a),a=wa(c).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function _r(t){return'href="'+Lt(t)+'"'}function Co(t){return'link[rel="stylesheet"]['+t+"]"}function b0(t){return S({},t,{"data-precedence":t.precedence,precedence:null})}function PS(t,n,a,r){t.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=t.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),wn(n,"link",a),fn(n),t.head.appendChild(n))}function vr(t){return'[src="'+Lt(t)+'"]'}function Do(t){return"script[async]"+t}function T0(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Lt(a.href)+'"]');if(r)return n.instance=r,fn(r),r;var c=S({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),fn(r),wn(r,"style",c),$l(r,a.precedence,t),n.instance=r;case"stylesheet":c=_r(a.href);var f=t.querySelector(Co(c));if(f)return n.state.loading|=4,n.instance=f,fn(f),f;r=b0(a),(c=_i.get(c))&&Jf(r,c),f=(t.ownerDocument||t).createElement("link"),fn(f);var g=f;return g._p=new Promise(function(R,F){g.onload=R,g.onerror=F}),wn(f,"link",r),n.state.loading|=4,$l(f,a.precedence,t),n.instance=f;case"script":return f=vr(a.src),(c=t.querySelector(Do(f)))?(n.instance=c,fn(c),c):(r=a,(c=_i.get(f))&&(r=S({},a),$f(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),fn(c),wn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,$l(r,a.precedence,t));return n.instance}function $l(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,g=0;g<r.length;g++){var R=r[g];if(R.dataset.precedence===n)f=R;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Jf(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function $f(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ec=null;function A0(t,n,a){if(ec===null){var r=new Map,c=ec=new Map;c.set(a,r)}else c=ec,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Aa]||f[un]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var g=f.getAttribute(n)||"";g=t+g;var R=r.get(g);R?R.push(f):r.set(g,[f])}}return r}function R0(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function IS(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function w0(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function zS(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=_r(r.href),f=n.querySelector(Co(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=tc.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,fn(f);return}f=n.ownerDocument||n,r=b0(r),(c=_i.get(c))&&Jf(r,c),f=f.createElement("link"),fn(f);var g=f;g._p=new Promise(function(R,F){g.onload=R,g.onerror=F}),wn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=tc.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ed=0;function FS(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&ed===0&&(ed=62500*vS());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>ed?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function tc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ic(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(BS,t),nc=null,tc.call(t))}function BS(t,n){if(!(n.state.loading&4)){var a=nc.get(t);if(a)var r=a.get(null);else{a=new Map,nc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var g=c[f];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}c=n.instance,g=c.getAttribute("data-precedence"),f=a.get(g)||r,f===r&&a.set(null,c),a.set(g,c),this.count++,r=tc.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Uo={$$typeof:G,Provider:null,Consumer:null,_currentValue:ne,_currentValue2:ne,_threadCount:0};function HS(t,n,a,r,c,f,g,R,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qe(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qe(0),this.hiddenUpdates=qe(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function C0(t,n,a,r,c,f,g,R,F,te,he,xe){return t=new HS(t,n,a,g,F,te,he,xe,R),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),t.current=f,f.stateNode=t,n=Nu(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Iu(f),t}function D0(t){return t?(t=Zs,t):Zs}function U0(t,n,a,r,c,f){c=D0(c),r.context===null?r.context=c:r.pendingContext=c,r=Ia(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=za(t,r,n),a!==null&&(Wn(a,t,n),lo(a,t,n))}function N0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function td(t,n){N0(t,n),(t=t.alternate)&&N0(t,n)}function L0(t){if(t.tag===13||t.tag===31){var n=gs(t,67108864);n!==null&&Wn(n,t,67108864),td(t,67108864)}}function O0(t){if(t.tag===13||t.tag===31){var n=si();n=Xr(n);var a=gs(t,n);a!==null&&Wn(a,t,n),td(t,n)}}var ac=!0;function GS(t,n,a,r){var c=I.T;I.T=null;var f=H.p;try{H.p=2,nd(t,n,a,r)}finally{H.p=f,I.T=c}}function VS(t,n,a,r){var c=I.T;I.T=null;var f=H.p;try{H.p=8,nd(t,n,a,r)}finally{H.p=f,I.T=c}}function nd(t,n,a,r){if(ac){var c=id(r);if(c===null)Vf(t,n,r,sc,a),I0(t,r);else if(XS(c,t,n,a,r))r.stopPropagation();else if(I0(t,r),n&4&&-1<kS.indexOf(t)){for(;c!==null;){var f=Zi(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var g=Ae(f.pendingLanes);if(g!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;g;){var F=1<<31-Fe(g);R.entanglements[1]|=F,g&=~F}Ii(f),(Ct&6)===0&&(Gl=Ft()+500,To(0))}}break;case 31:case 13:R=gs(f,2),R!==null&&Wn(R,f,2),kl(),td(f,2)}if(f=id(r),f===null&&Vf(t,n,r,sc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Vf(t,n,r,null,a)}}function id(t){return t=au(t),ad(t)}var sc=null;function ad(t){if(sc=null,t=ji(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=p(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return sc=t,null}function P0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(wt()){case U:return 2;case M:return 8;case K:case re:return 32;case fe:return 268435456;default:return 32}default:return 32}}var sd=!1,ja=null,Za=null,Ka=null,No=new Map,Lo=new Map,Qa=[],kS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function I0(t,n){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ka=null;break;case"pointerover":case"pointerout":No.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(n.pointerId)}}function Oo(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=Zi(n),n!==null&&L0(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function XS(t,n,a,r,c){switch(n){case"focusin":return ja=Oo(ja,t,n,a,r,c),!0;case"dragenter":return Za=Oo(Za,t,n,a,r,c),!0;case"mouseover":return Ka=Oo(Ka,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return No.set(f,Oo(No.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Lo.set(f,Oo(Lo.get(f)||null,t,n,a,r,c)),!0}return!1}function z0(t){var n=ji(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Vs(t.priority,function(){O0(a)});return}}else if(n===31){if(n=p(a),n!==null){t.blockedOn=n,Vs(t.priority,function(){O0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=id(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);iu=r,a.target.dispatchEvent(r),iu=null}else return n=Zi(a),n!==null&&L0(n),t.blockedOn=a,!1;n.shift()}return!0}function F0(t,n,a){rc(t)&&a.delete(n)}function WS(){sd=!1,ja!==null&&rc(ja)&&(ja=null),Za!==null&&rc(Za)&&(Za=null),Ka!==null&&rc(Ka)&&(Ka=null),No.forEach(F0),Lo.forEach(F0)}function oc(t,n){t.blockedOn===n&&(t.blockedOn=null,sd||(sd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,WS)))}var lc=null;function B0(t){lc!==t&&(lc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){lc===t&&(lc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(ad(r||a)===null)continue;break}var f=Zi(a);f!==null&&(t.splice(n,3),n-=3,nf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function xr(t){function n(F){return oc(F,t)}ja!==null&&oc(ja,t),Za!==null&&oc(Za,t),Ka!==null&&oc(Ka,t),No.forEach(n),Lo.forEach(n);for(var a=0;a<Qa.length;a++){var r=Qa[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Qa.length&&(a=Qa[0],a.blockedOn===null);)z0(a),a.blockedOn===null&&Qa.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],g=c[bn]||null;if(typeof f=="function")g||B0(a);else if(g){var R=null;if(f&&f.hasAttribute("formAction")){if(c=f,g=f[bn]||null)R=g.formAction;else if(ad(c)!==null)continue}else R=g.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),B0(a)}}}function H0(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(g){return c=g})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function rd(t){this._internalRoot=t}cc.prototype.render=rd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=si();U0(a,r,t,n,null,null)},cc.prototype.unmount=rd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;U0(t.current,2,null,t,null,null),kl(),n[Bn]=null}};function cc(t){this._internalRoot=t}cc.prototype.unstable_scheduleHydration=function(t){if(t){var n=qr();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Qa.length&&n!==0&&n<Qa[a].priority;a++);Qa.splice(a,0,t),a===0&&z0(t)}};var G0=e.version;if(G0!=="19.2.7")throw Error(s(527,G0,"19.2.7"));H.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=h(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var qS={bundleType:0,version:"19.2.7",rendererPackageName:"react-dom",currentDispatcherRef:I,reconcilerVersion:"19.2.7"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ue=uc.inject(qS),de=uc}catch{}}return Io.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=jm,f=Zm,g=Km;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=C0(t,1,!1,null,null,a,r,null,c,f,g,H0),t[Bn]=n.current,Gf(t),new rd(n)},Io.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=jm,g=Zm,R=Km,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=C0(t,1,!0,n,a??null,r,c,F,f,g,R,H0),n.context=D0(null),a=n.current,r=si(),r=Xr(r),c=Ia(r),c.callback=null,za(a,c,r),a=r,n.current.lanes=a,Ve(n,a),Ii(n),t[Bn]=n.current,Gf(t),new cc(n)},Io.version="19.2.7",Io}var Q0;function nM(){if(Q0)return cd.exports;Q0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cd.exports=tM(),cd.exports}var iM=nM();const aM=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),sM=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,s)=>s?s.toUpperCase():i.toLowerCase()),J0=o=>{const e=sM(o);return e.charAt(0).toUpperCase()+e.slice(1)},rv=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim(),rM=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var oM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const lM=Ma.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...p},m)=>Ma.createElement("svg",{ref:m,...oM,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:rv("lucide",l),...!u&&!rM(p)&&{"aria-hidden":"true"},...p},[...d.map(([h,v])=>Ma.createElement(h,v)),...Array.isArray(u)?u:[u]]));const Di=(o,e)=>{const i=Ma.forwardRef(({className:s,...l},u)=>Ma.createElement(lM,{ref:u,iconNode:e,className:rv(`lucide-${aM(J0(o))}`,`lucide-${o}`,s),...l}));return i.displayName=J0(o),i};const cM=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],uM=Di("arrow-left",cM);const fM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],fc=Di("arrow-right",fM);const dM=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],jd=Di("arrow-up-right",dM);const hM=[["path",{d:"M12 12h.01",key:"1mp3jc"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",key:"1ksdt3"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0",key:"12hx5q"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],pM=Di("briefcase-business",hM);const mM=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],gM=Di("database",mM);const _M=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],vM=Di("download",_M);const xM=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Zd=Di("github",xM);const SM=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],MM=Di("graduation-cap",SM);const yM=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],$0=Di("mail",yM);const EM=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],bM=Di("terminal",EM);const TM=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],AM=Di("zap",TM);const kh="185",RM=0,e_=1,wM=2,Fc=1,CM=2,Wo=3,os=0,Yn=1,xa=2,ya=0,Or=1,t_=2,n_=3,i_=4,DM=5,Os=100,UM=101,NM=102,LM=103,OM=104,PM=200,IM=201,zM=202,FM=203,Kd=204,Qd=205,BM=206,HM=207,GM=208,VM=209,kM=210,XM=211,WM=212,qM=213,YM=214,Jd=0,$d=1,eh=2,zr=3,th=4,nh=5,ih=6,ah=7,ov=0,jM=1,ZM=2,Vi=0,lv=1,cv=2,uv=3,fv=4,dv=5,hv=6,pv=7,mv=300,Fs=301,Fr=302,hd=303,pd=304,$c=306,sh=1e3,Sa=1001,rh=1002,Cn=1003,KM=1004,dc=1005,On=1006,md=1007,Is=1008,ci=1009,gv=1010,_v=1011,jo=1012,Xh=1013,Wi=1014,Hi=1015,ba=1016,Wh=1017,qh=1018,Zo=1020,vv=35902,xv=35899,Sv=1021,Mv=1022,Ci=1023,Ta=1026,zs=1027,yv=1028,Yh=1029,Bs=1030,jh=1031,Zh=1033,Bc=33776,Hc=33777,Gc=33778,Vc=33779,oh=35840,lh=35841,ch=35842,uh=35843,fh=36196,dh=37492,hh=37496,ph=37488,mh=37489,Wc=37490,gh=37491,_h=37808,vh=37809,xh=37810,Sh=37811,Mh=37812,yh=37813,Eh=37814,bh=37815,Th=37816,Ah=37817,Rh=37818,wh=37819,Ch=37820,Dh=37821,Uh=36492,Nh=36494,Lh=36495,Oh=36283,Ph=36284,qc=36285,Ih=36286,QM=3200,zh=0,JM=1,ss="",xi="srgb",Yc="srgb-linear",jc="linear",zt="srgb",Sr=7680,a_=519,$M=512,ey=513,ty=514,Kh=515,ny=516,iy=517,Qh=518,ay=519,s_=35044,r_="300 es",Gi=2e3,Ko=2001;function sy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Zc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ry(){const o=Zc("canvas");return o.style.display="block",o}const o_={};function l_(...o){const e="THREE."+o.shift();console.log(e,...o)}function Ev(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function tt(...o){o=Ev(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(e)):console.warn(e,...o)}}function bt(...o){o=Ev(o);const e="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(e)):console.error(e,...o)}}function Pr(...o){const e=o.join(" ");e in o_||(o_[e]=!0,tt(...o))}function oy(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const ly={[Jd]:$d,[eh]:ih,[th]:ah,[zr]:nh,[$d]:Jd,[ih]:eh,[ah]:th,[nh]:zr};class Hs{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gd=Math.PI/180,Fh=180/Math.PI;function Qo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function yt(o,e,i){return Math.max(e,Math.min(i,o))}function cy(o,e){return(o%e+e)%e}function _d(o,e,i){return(1-i)*o+i*e}function zo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function qn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const sp=class sp{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=yt(this.x,e.x,i.x),this.y=yt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=yt(this.x,e,i),this.y=yt(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,d=this.y-e.y;return this.x=u*s-d*l+e.x,this.y=u*l+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sp.prototype.isVector2=!0;let Et=sp;class Gr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,d,p){let m=s[l+0],h=s[l+1],v=s[l+2],S=s[l+3],_=u[d+0],E=u[d+1],T=u[d+2],C=u[d+3];if(S!==C||m!==_||h!==E||v!==T){let y=m*_+h*E+v*T+S*C;y<0&&(_=-_,E=-E,T=-T,C=-C,y=-y);let x=1-p;if(y<.9995){const B=Math.acos(y),G=Math.sin(B);x=Math.sin(x*B)/G,p=Math.sin(p*B)/G,m=m*x+_*p,h=h*x+E*p,v=v*x+T*p,S=S*x+C*p}else{m=m*x+_*p,h=h*x+E*p,v=v*x+T*p,S=S*x+C*p;const B=1/Math.sqrt(m*m+h*h+v*v+S*S);m*=B,h*=B,v*=B,S*=B}}e[i]=m,e[i+1]=h,e[i+2]=v,e[i+3]=S}static multiplyQuaternionsFlat(e,i,s,l,u,d){const p=s[l],m=s[l+1],h=s[l+2],v=s[l+3],S=u[d],_=u[d+1],E=u[d+2],T=u[d+3];return e[i]=p*T+v*S+m*E-h*_,e[i+1]=m*T+v*_+h*S-p*E,e[i+2]=h*T+v*E+p*_-m*S,e[i+3]=v*T-p*S-m*_-h*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,d=e._order,p=Math.cos,m=Math.sin,h=p(s/2),v=p(l/2),S=p(u/2),_=m(s/2),E=m(l/2),T=m(u/2);switch(d){case"XYZ":this._x=_*v*S+h*E*T,this._y=h*E*S-_*v*T,this._z=h*v*T+_*E*S,this._w=h*v*S-_*E*T;break;case"YXZ":this._x=_*v*S+h*E*T,this._y=h*E*S-_*v*T,this._z=h*v*T-_*E*S,this._w=h*v*S+_*E*T;break;case"ZXY":this._x=_*v*S-h*E*T,this._y=h*E*S+_*v*T,this._z=h*v*T+_*E*S,this._w=h*v*S-_*E*T;break;case"ZYX":this._x=_*v*S-h*E*T,this._y=h*E*S+_*v*T,this._z=h*v*T-_*E*S,this._w=h*v*S+_*E*T;break;case"YZX":this._x=_*v*S+h*E*T,this._y=h*E*S+_*v*T,this._z=h*v*T-_*E*S,this._w=h*v*S-_*E*T;break;case"XZY":this._x=_*v*S-h*E*T,this._y=h*E*S-_*v*T,this._z=h*v*T+_*E*S,this._w=h*v*S+_*E*T;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],d=i[1],p=i[5],m=i[9],h=i[2],v=i[6],S=i[10],_=s+p+S;if(_>0){const E=.5/Math.sqrt(_+1);this._w=.25/E,this._x=(v-m)*E,this._y=(u-h)*E,this._z=(d-l)*E}else if(s>p&&s>S){const E=2*Math.sqrt(1+s-p-S);this._w=(v-m)/E,this._x=.25*E,this._y=(l+d)/E,this._z=(u+h)/E}else if(p>S){const E=2*Math.sqrt(1+p-s-S);this._w=(u-h)/E,this._x=(l+d)/E,this._y=.25*E,this._z=(m+v)/E}else{const E=2*Math.sqrt(1+S-s-p);this._w=(d-l)/E,this._x=(u+h)/E,this._y=(m+v)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,d=e._w,p=i._x,m=i._y,h=i._z,v=i._w;return this._x=s*v+d*p+l*h-u*m,this._y=l*v+d*m+u*p-s*h,this._z=u*v+d*h+s*m-l*p,this._w=d*v-s*p-l*m-u*h,this._onChangeCallback(),this}slerp(e,i){let s=e._x,l=e._y,u=e._z,d=e._w,p=this.dot(e);p<0&&(s=-s,l=-l,u=-u,d=-d,p=-p);let m=1-i;if(p<.9995){const h=Math.acos(p),v=Math.sin(h);m=Math.sin(m*h)/v,i=Math.sin(i*h)/v,this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this._onChangeCallback()}else this._x=this._x*m+s*i,this._y=this._y*m+l*i,this._z=this._z*m+u*i,this._w=this._w*m+d*i,this.normalize();return this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rp=class rp{constructor(e=0,i=0,s=0){this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(c_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(c_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,d=e.y,p=e.z,m=e.w,h=2*(d*l-p*s),v=2*(p*i-u*l),S=2*(u*s-d*i);return this.x=i+m*h+d*S-p*v,this.y=s+m*v+p*h-u*S,this.z=l+m*S+u*v-d*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=yt(this.x,e.x,i.x),this.y=yt(this.y,e.y,i.y),this.z=yt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=yt(this.x,e,i),this.y=yt(this.y,e,i),this.z=yt(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,d=i.x,p=i.y,m=i.z;return this.x=l*m-u*p,this.y=u*d-s*m,this.z=s*p-l*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return vd.copy(this).projectOnVector(e),this.sub(vd)}reflect(e){return this.sub(vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rp.prototype.isVector3=!0;let $=rp;const vd=new $,c_=new Gr,op=class op{constructor(e,i,s,l,u,d,p,m,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,p,m,h)}set(e,i,s,l,u,d,p,m,h){const v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=d,v[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],p=s[3],m=s[6],h=s[1],v=s[4],S=s[7],_=s[2],E=s[5],T=s[8],C=l[0],y=l[3],x=l[6],B=l[1],G=l[4],D=l[7],z=l[2],O=l[5],P=l[8];return u[0]=d*C+p*B+m*z,u[3]=d*y+p*G+m*O,u[6]=d*x+p*D+m*P,u[1]=h*C+v*B+S*z,u[4]=h*y+v*G+S*O,u[7]=h*x+v*D+S*P,u[2]=_*C+E*B+T*z,u[5]=_*y+E*G+T*O,u[8]=_*x+E*D+T*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8];return i*d*v-i*p*h-s*u*v+s*p*m+l*u*h-l*d*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8],S=v*d-p*h,_=p*m-v*u,E=h*u-d*m,T=i*S+s*_+l*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=S*C,e[1]=(l*h-v*s)*C,e[2]=(p*s-l*d)*C,e[3]=_*C,e[4]=(v*i-l*m)*C,e[5]=(l*u-p*i)*C,e[6]=E*C,e[7]=(s*m-h*i)*C,e[8]=(d*i-s*u)*C,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,d,p){const m=Math.cos(u),h=Math.sin(u);return this.set(s*m,s*h,-s*(m*d+h*p)+d+e,-l*h,l*m,-l*(-h*d+m*p)+p+i,0,0,1),this}scale(e,i){return Pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xd.makeScale(e,i)),this}rotate(e){return Pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xd.makeRotation(-e)),this}translate(e,i){return Pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};op.prototype.isMatrix3=!0;let st=op;const xd=new st,u_=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f_=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uy(){const o={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===zt&&(l.r=Ea(l.r),l.g=Ea(l.g),l.b=Ea(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===zt&&(l.r=Ir(l.r),l.g=Ir(l.g),l.b=Ir(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ss?jc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return Pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return Pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Yc]:{primaries:e,whitePoint:s,transfer:jc,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:s,transfer:zt,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),o}const Mt=uy();function Ea(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Ir(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Mr;class fy{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Mr===void 0&&(Mr=Zc("canvas")),Mr.width=e.width,Mr.height=e.height;const l=Mr.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Mr}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Zc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=Ea(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ea(i[s]/255)*255):i[s]=Ea(i[s]);return{data:i,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dy=0;class Jh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Qo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?e.set(i.displayWidth,i.displayHeight,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?u.push(Sd(l[d].image)):u.push(Sd(l[d]))}else u=Sd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?fy.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let hy=0;const Md=new $;class zn extends Hs{constructor(e=zn.DEFAULT_IMAGE,i=zn.DEFAULT_MAPPING,s=Sa,l=Sa,u=On,d=Is,p=Ci,m=ci,h=zn.DEFAULT_ANISOTROPY,v=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Qo(),this.name="",this.source=new Jh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=h,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Md).x}get height(){return this.source.getSize(Md).y}get depth(){return this.source.getSize(Md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){tt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){tt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sh:e.x=e.x-Math.floor(e.x);break;case Sa:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sh:e.y=e.y-Math.floor(e.y);break;case Sa:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=mv;zn.DEFAULT_ANISOTROPY=1;const lp=class lp{constructor(e=0,i=0,s=0,l=1){this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,d=e.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,h=m[0],v=m[4],S=m[8],_=m[1],E=m[5],T=m[9],C=m[2],y=m[6],x=m[10];if(Math.abs(v-_)<.01&&Math.abs(S-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(S+C)<.1&&Math.abs(T+y)<.1&&Math.abs(h+E+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const G=(h+1)/2,D=(E+1)/2,z=(x+1)/2,O=(v+_)/4,P=(S+C)/4,b=(T+y)/4;return G>D&&G>z?G<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(G),l=O/s,u=P/s):D>z?D<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(D),s=O/l,u=b/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=P/u,l=b/u),this.set(s,l,u,i),this}let B=Math.sqrt((y-T)*(y-T)+(S-C)*(S-C)+(_-v)*(_-v));return Math.abs(B)<.001&&(B=1),this.x=(y-T)/B,this.y=(S-C)/B,this.z=(_-v)/B,this.w=Math.acos((h+E+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=yt(this.x,e.x,i.x),this.y=yt(this.y,e.y,i.y),this.z=yt(this.z,e.z,i.z),this.w=yt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=yt(this.x,e,i),this.y=yt(this.y,e,i),this.z=yt(this.z,e,i),this.w=yt(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lp.prototype.isVector4=!0;let $t=lp;class py extends Hs{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new $t(0,0,e,i),this.scissorTest=!1,this.viewport=new $t(0,0,e,i),this.textures=[];const l={width:e,height:i,depth:s.depth},u=new zn(l),d=s.count;for(let p=0;p<d;p++)this.textures[p]=u.clone(),this.textures[p].isRenderTargetTexture=!0,this.textures[p].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const i={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Jh(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends py{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class bv extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class my extends zn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Sa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jc=class Jc{constructor(e,i,s,l,u,d,p,m,h,v,S,_,E,T,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,d,p,m,h,v,S,_,E,T,C,y)}set(e,i,s,l,u,d,p,m,h,v,S,_,E,T,C,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=u,x[5]=d,x[9]=p,x[13]=m,x[2]=h,x[6]=v,x[10]=S,x[14]=_,x[3]=E,x[7]=T,x[11]=C,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const i=this.elements,s=e.elements,l=1/yr.setFromMatrixColumn(e,0).length(),u=1/yr.setFromMatrixColumn(e,1).length(),d=1/yr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,d=Math.cos(s),p=Math.sin(s),m=Math.cos(l),h=Math.sin(l),v=Math.cos(u),S=Math.sin(u);if(e.order==="XYZ"){const _=d*v,E=d*S,T=p*v,C=p*S;i[0]=m*v,i[4]=-m*S,i[8]=h,i[1]=E+T*h,i[5]=_-C*h,i[9]=-p*m,i[2]=C-_*h,i[6]=T+E*h,i[10]=d*m}else if(e.order==="YXZ"){const _=m*v,E=m*S,T=h*v,C=h*S;i[0]=_+C*p,i[4]=T*p-E,i[8]=d*h,i[1]=d*S,i[5]=d*v,i[9]=-p,i[2]=E*p-T,i[6]=C+_*p,i[10]=d*m}else if(e.order==="ZXY"){const _=m*v,E=m*S,T=h*v,C=h*S;i[0]=_-C*p,i[4]=-d*S,i[8]=T+E*p,i[1]=E+T*p,i[5]=d*v,i[9]=C-_*p,i[2]=-d*h,i[6]=p,i[10]=d*m}else if(e.order==="ZYX"){const _=d*v,E=d*S,T=p*v,C=p*S;i[0]=m*v,i[4]=T*h-E,i[8]=_*h+C,i[1]=m*S,i[5]=C*h+_,i[9]=E*h-T,i[2]=-h,i[6]=p*m,i[10]=d*m}else if(e.order==="YZX"){const _=d*m,E=d*h,T=p*m,C=p*h;i[0]=m*v,i[4]=C-_*S,i[8]=T*S+E,i[1]=S,i[5]=d*v,i[9]=-p*v,i[2]=-h*v,i[6]=E*S+T,i[10]=_-C*S}else if(e.order==="XZY"){const _=d*m,E=d*h,T=p*m,C=p*h;i[0]=m*v,i[4]=-S,i[8]=h*v,i[1]=_*S+C,i[5]=d*v,i[9]=E*S-T,i[2]=T*S-E,i[6]=p*v,i[10]=C*S+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gy,e,_y)}lookAt(e,i,s){const l=this.elements;return ri.subVectors(e,i),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),$a.crossVectors(s,ri),$a.lengthSq()===0&&(Math.abs(s.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),$a.crossVectors(s,ri)),$a.normalize(),hc.crossVectors(ri,$a),l[0]=$a.x,l[4]=hc.x,l[8]=ri.x,l[1]=$a.y,l[5]=hc.y,l[9]=ri.y,l[2]=$a.z,l[6]=hc.z,l[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,d=s[0],p=s[4],m=s[8],h=s[12],v=s[1],S=s[5],_=s[9],E=s[13],T=s[2],C=s[6],y=s[10],x=s[14],B=s[3],G=s[7],D=s[11],z=s[15],O=l[0],P=l[4],b=l[8],N=l[12],W=l[1],V=l[5],Q=l[9],pe=l[13],ve=l[2],J=l[6],I=l[10],H=l[14],ne=l[3],ge=l[7],be=l[11],L=l[15];return u[0]=d*O+p*W+m*ve+h*ne,u[4]=d*P+p*V+m*J+h*ge,u[8]=d*b+p*Q+m*I+h*be,u[12]=d*N+p*pe+m*H+h*L,u[1]=v*O+S*W+_*ve+E*ne,u[5]=v*P+S*V+_*J+E*ge,u[9]=v*b+S*Q+_*I+E*be,u[13]=v*N+S*pe+_*H+E*L,u[2]=T*O+C*W+y*ve+x*ne,u[6]=T*P+C*V+y*J+x*ge,u[10]=T*b+C*Q+y*I+x*be,u[14]=T*N+C*pe+y*H+x*L,u[3]=B*O+G*W+D*ve+z*ne,u[7]=B*P+G*V+D*J+z*ge,u[11]=B*b+G*Q+D*I+z*be,u[15]=B*N+G*pe+D*H+z*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],d=e[1],p=e[5],m=e[9],h=e[13],v=e[2],S=e[6],_=e[10],E=e[14],T=e[3],C=e[7],y=e[11],x=e[15],B=m*E-h*_,G=p*E-h*S,D=p*_-m*S,z=d*E-h*v,O=d*_-m*v,P=d*S-p*v;return i*(C*B-y*G+x*D)-s*(T*B-y*z+x*O)+l*(T*G-C*z+x*P)-u*(T*D-C*O+y*P)}determinantAffine(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[1],d=e[5],p=e[9],m=e[2],h=e[6],v=e[10];return i*(d*v-p*h)-s*(u*v-p*m)+l*(u*h-d*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],d=e[4],p=e[5],m=e[6],h=e[7],v=e[8],S=e[9],_=e[10],E=e[11],T=e[12],C=e[13],y=e[14],x=e[15],B=i*p-s*d,G=i*m-l*d,D=i*h-u*d,z=s*m-l*p,O=s*h-u*p,P=l*h-u*m,b=v*C-S*T,N=v*y-_*T,W=v*x-E*T,V=S*y-_*C,Q=S*x-E*C,pe=_*x-E*y,ve=B*pe-G*Q+D*V+z*W-O*N+P*b;if(ve===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const J=1/ve;return e[0]=(p*pe-m*Q+h*V)*J,e[1]=(l*Q-s*pe-u*V)*J,e[2]=(C*P-y*O+x*z)*J,e[3]=(_*O-S*P-E*z)*J,e[4]=(m*W-d*pe-h*N)*J,e[5]=(i*pe-l*W+u*N)*J,e[6]=(y*D-T*P-x*G)*J,e[7]=(v*P-_*D+E*G)*J,e[8]=(d*Q-p*W+h*b)*J,e[9]=(s*W-i*Q-u*b)*J,e[10]=(T*O-C*D+x*B)*J,e[11]=(S*D-v*O-E*B)*J,e[12]=(p*N-d*V-m*b)*J,e[13]=(i*V-s*N+l*b)*J,e[14]=(C*G-T*z-y*B)*J,e[15]=(v*z-S*G+_*B)*J,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=e.x,p=e.y,m=e.z,h=u*d,v=u*p;return this.set(h*d+s,h*p-l*m,h*m+l*p,0,h*p+l*m,v*p+s,v*m-l*d,0,h*m-l*p,v*m+l*d,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,d){return this.set(1,s,u,0,e,1,d,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,d=i._y,p=i._z,m=i._w,h=u+u,v=d+d,S=p+p,_=u*h,E=u*v,T=u*S,C=d*v,y=d*S,x=p*S,B=m*h,G=m*v,D=m*S,z=s.x,O=s.y,P=s.z;return l[0]=(1-(C+x))*z,l[1]=(E+D)*z,l[2]=(T-G)*z,l[3]=0,l[4]=(E-D)*O,l[5]=(1-(_+x))*O,l[6]=(y+B)*O,l[7]=0,l[8]=(T+G)*P,l[9]=(y-B)*P,l[10]=(1-(_+C))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=yr.set(l[0],l[1],l[2]).length();const p=yr.set(l[4],l[5],l[6]).length(),m=yr.set(l[8],l[9],l[10]).length();u<0&&(d=-d),Ti.copy(this);const h=1/d,v=1/p,S=1/m;return Ti.elements[0]*=h,Ti.elements[1]*=h,Ti.elements[2]*=h,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=S,Ti.elements[9]*=S,Ti.elements[10]*=S,i.setFromRotationMatrix(Ti),s.x=d,s.y=p,s.z=m,this}makePerspective(e,i,s,l,u,d,p=Gi,m=!1){const h=this.elements,v=2*u/(i-e),S=2*u/(s-l),_=(i+e)/(i-e),E=(s+l)/(s-l);let T,C;if(m)T=u/(d-u),C=d*u/(d-u);else if(p===Gi)T=-(d+u)/(d-u),C=-2*d*u/(d-u);else if(p===Ko)T=-d/(d-u),C=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=_,h[12]=0,h[1]=0,h[5]=S,h[9]=E,h[13]=0,h[2]=0,h[6]=0,h[10]=T,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,i,s,l,u,d,p=Gi,m=!1){const h=this.elements,v=2/(i-e),S=2/(s-l),_=-(i+e)/(i-e),E=-(s+l)/(s-l);let T,C;if(m)T=1/(d-u),C=d/(d-u);else if(p===Gi)T=-2/(d-u),C=-(d+u)/(d-u);else if(p===Ko)T=-1/(d-u),C=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return h[0]=v,h[4]=0,h[8]=0,h[12]=_,h[1]=0,h[5]=S,h[9]=0,h[13]=E,h[2]=0,h[6]=0,h[10]=T,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}};Jc.prototype.isMatrix4=!0;let Jt=Jc;const yr=new $,Ti=new Jt,gy=new $(0,0,0),_y=new $(1,1,1),$a=new $,hc=new $,ri=new $,d_=new Jt,h_=new Gr;class ls{constructor(e=0,i=0,s=0,l=ls.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],d=l[4],p=l[8],m=l[1],h=l[5],v=l[9],S=l[2],_=l[6],E=l[10];switch(i){case"XYZ":this._y=Math.asin(yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,E),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(_,h),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,E),this._z=Math.atan2(m,h)):(this._y=Math.atan2(-S,u),this._z=0);break;case"ZXY":this._x=Math.asin(yt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-S,E),this._z=Math.atan2(-d,h)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-yt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(_,E),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-d,h));break;case"YZX":this._z=Math.asin(yt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,h),this._y=Math.atan2(-S,u)):(this._x=0,this._y=Math.atan2(p,E));break;case"XZY":this._z=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,h),this._y=Math.atan2(p,u)):(this._x=Math.atan2(-v,E),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return d_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return h_.setFromEuler(this),this.setFromQuaternion(h_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ls.DEFAULT_ORDER="XYZ";class Tv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vy=0;const p_=new $,Er=new Gr,ha=new Jt,pc=new $,Fo=new $,xy=new $,Sy=new Gr,m_=new $(1,0,0),g_=new $(0,1,0),__=new $(0,0,1),v_={type:"added"},My={type:"removed"},br={type:"childadded",child:null},yd={type:"childremoved",child:null};class En extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=En.DEFAULT_UP.clone();const e=new $,i=new ls,s=new Gr,l=new $(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Jt},normalMatrix:{value:new st}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=En.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,i){return Er.setFromAxisAngle(e,i),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(m_,e)}rotateY(e){return this.rotateOnAxis(g_,e)}rotateZ(e){return this.rotateOnAxis(__,e)}translateOnAxis(e,i){return p_.copy(e).applyQuaternion(this.quaternion),this.position.add(p_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(m_,e)}translateY(e){return this.translateOnAxis(g_,e)}translateZ(e){return this.translateOnAxis(__,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ha.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?pc.copy(e):pc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ha.lookAt(Fo,pc,this.up):ha.lookAt(pc,Fo,this.up),this.quaternion.setFromRotationMatrix(ha),l&&(ha.extractRotation(l.matrixWorld),Er.setFromRotationMatrix(ha),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(v_),br.child=e,this.dispatchEvent(br),br.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(My),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ha.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ha.multiply(e.parent.matrixWorld)),e.applyMatrix4(ha),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(v_),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,Sy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const i=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i,s=!1){const l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,p=u.length;d<p;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),this.static!==!1&&(l.static=this.static),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const m=p.shapes;if(Array.isArray(m))for(let h=0,v=m.length;h<v;h++){const S=m[h];u(e.shapes,S)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let m=0,h=this.material.length;m<h;m++)p.push(u(e.materials,this.material[m]));l.material=p}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const m=this.animations[p];l.animations.push(u(e.animations,m))}}if(i){const p=d(e.geometries),m=d(e.materials),h=d(e.textures),v=d(e.images),S=d(e.shapes),_=d(e.skeletons),E=d(e.animations),T=d(e.nodes);p.length>0&&(s.geometries=p),m.length>0&&(s.materials=m),h.length>0&&(s.textures=h),v.length>0&&(s.images=v),S.length>0&&(s.shapes=S),_.length>0&&(s.skeletons=_),E.length>0&&(s.animations=E),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(p){const m=[];for(const h in p){const v=p[h];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}En.DEFAULT_UP=new $(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qo extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yy={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,d=null;const p=this._targetRay,m=this._grip,h=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(h&&e.hand){d=!0;for(const C of e.hand.values()){const y=i.getJointPose(C,s),x=this._getHandJoint(h,C);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const v=h.joints["index-finger-tip"],S=h.joints["thumb-tip"],_=v.position.distanceTo(S.position),E=.02,T=.005;h.inputState.pinching&&_>E+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&_<=E-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),h!==null&&(h.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new qo;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Av={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},mc={h:0,s:0,l:0};function bd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ct{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Mt.workingColorSpace){return this.r=e,this.g=i,this.b=s,Mt.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Mt.workingColorSpace){if(e=cy(e,1),i=yt(i,0,1),s=yt(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=bd(d,u,e+1/3),this.g=bd(d,u,e),this.b=bd(d,u,e-1/3)}return Mt.colorSpaceToWorking(this,l),this}setStyle(e,i=xi){function s(u){u!==void 0&&parseFloat(u)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(p))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:tt("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=xi){const s=Av[e.toLowerCase()];return s!==void 0?this.setHex(s,i):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Mt.workingToColorSpace(Ln.copy(this),e),Math.round(yt(Ln.r*255,0,255))*65536+Math.round(yt(Ln.g*255,0,255))*256+Math.round(yt(Ln.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Mt.workingColorSpace){Mt.workingToColorSpace(Ln.copy(this),i);const s=Ln.r,l=Ln.g,u=Ln.b,d=Math.max(s,l,u),p=Math.min(s,l,u);let m,h;const v=(p+d)/2;if(p===d)m=0,h=0;else{const S=d-p;switch(h=v<=.5?S/(d+p):S/(2-d-p),d){case s:m=(l-u)/S+(l<u?6:0);break;case l:m=(u-s)/S+2;break;case u:m=(s-l)/S+4;break}m/=6}return e.h=m,e.s=h,e.l=v,e}getRGB(e,i=Mt.workingColorSpace){return Mt.workingToColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=xi){Mt.workingToColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,l=Ln.b;return e!==xi?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(es),this.setHSL(es.h+e,es.s+i,es.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(es),e.getHSL(mc);const s=_d(es.h,mc.h,i),l=_d(es.s,mc.s,i),u=_d(es.l,mc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new ct;ct.NAMES=Av;class $h{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ct(e),this.density=i}clone(){return new $h(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ey extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Ai=new $,pa=new $,Td=new $,ma=new $,Tr=new $,Ar=new $,x_=new $,Ad=new $,Rd=new $,wd=new $,Cd=new $t,Dd=new $t,Ud=new $t;class wi{constructor(e=new $,i=new $,s=new $){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ai.subVectors(e,i),l.cross(Ai);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Ai.subVectors(l,i),pa.subVectors(s,i),Td.subVectors(e,i);const d=Ai.dot(Ai),p=Ai.dot(pa),m=Ai.dot(Td),h=pa.dot(pa),v=pa.dot(Td),S=d*h-p*p;if(S===0)return u.set(0,0,0),null;const _=1/S,E=(h*m-p*v)*_,T=(d*v-p*m)*_;return u.set(1-E-T,T,E)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ma)===null?!1:ma.x>=0&&ma.y>=0&&ma.x+ma.y<=1}static getInterpolation(e,i,s,l,u,d,p,m){return this.getBarycoord(e,i,s,l,ma)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,ma.x),m.addScaledVector(d,ma.y),m.addScaledVector(p,ma.z),m)}static getInterpolatedAttribute(e,i,s,l,u,d){return Cd.setScalar(0),Dd.setScalar(0),Ud.setScalar(0),Cd.fromBufferAttribute(e,i),Dd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,l),d.setScalar(0),d.addScaledVector(Cd,u.x),d.addScaledVector(Dd,u.y),d.addScaledVector(Ud,u.z),d}static isFrontFacing(e,i,s,l){return Ai.subVectors(s,i),pa.subVectors(e,i),Ai.cross(pa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),Ai.cross(pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return wi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return wi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let d,p;Tr.subVectors(l,s),Ar.subVectors(u,s),Ad.subVectors(e,s);const m=Tr.dot(Ad),h=Ar.dot(Ad);if(m<=0&&h<=0)return i.copy(s);Rd.subVectors(e,l);const v=Tr.dot(Rd),S=Ar.dot(Rd);if(v>=0&&S<=v)return i.copy(l);const _=m*S-v*h;if(_<=0&&m>=0&&v<=0)return d=m/(m-v),i.copy(s).addScaledVector(Tr,d);wd.subVectors(e,u);const E=Tr.dot(wd),T=Ar.dot(wd);if(T>=0&&E<=T)return i.copy(u);const C=E*h-m*T;if(C<=0&&h>=0&&T<=0)return p=h/(h-T),i.copy(s).addScaledVector(Ar,p);const y=v*T-E*S;if(y<=0&&S-v>=0&&E-T>=0)return x_.subVectors(u,l),p=(S-v)/(S-v+(E-T)),i.copy(l).addScaledVector(x_,p);const x=1/(y+C+_);return d=C*x,p=_*x,i.copy(s).addScaledVector(Tr,d).addScaledVector(Ar,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jo{constructor(e=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ri.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ri.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ri.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let d=0,p=u.count;d<p;d++)e.isMesh===!0?e.getVertexPosition(d,Ri):Ri.fromBufferAttribute(u,d),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),gc.copy(s.boundingBox)),gc.applyMatrix4(e.matrixWorld),this.union(gc)}const l=e.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bo),_c.subVectors(this.max,Bo),Rr.subVectors(e.a,Bo),wr.subVectors(e.b,Bo),Cr.subVectors(e.c,Bo),ts.subVectors(wr,Rr),ns.subVectors(Cr,wr),Cs.subVectors(Rr,Cr);let i=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-Cs.z,Cs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,Cs.z,0,-Cs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-Cs.y,Cs.x,0];return!Nd(i,Rr,wr,Cr,_c)||(i=[1,0,0,0,1,0,0,0,1],!Nd(i,Rr,wr,Cr,_c))?!1:(vc.crossVectors(ts,ns),i=[vc.x,vc.y,vc.z],Nd(i,Rr,wr,Cr,_c))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ga=[new $,new $,new $,new $,new $,new $,new $,new $],Ri=new $,gc=new Jo,Rr=new $,wr=new $,Cr=new $,ts=new $,ns=new $,Cs=new $,Bo=new $,_c=new $,vc=new $,Ds=new $;function Nd(o,e,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){Ds.fromArray(o,u);const p=l.x*Math.abs(Ds.x)+l.y*Math.abs(Ds.y)+l.z*Math.abs(Ds.z),m=e.dot(Ds),h=i.dot(Ds),v=s.dot(Ds);if(Math.max(-Math.max(m,h,v),Math.min(m,h,v))>p)return!1}return!0}const gn=new $,xc=new Et;let by=0;class Xi extends Hs{constructor(e,i,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:by++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=s_,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)xc.fromBufferAttribute(this,i),xc.applyMatrix3(e),this.setXY(i,xc.x,xc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix3(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyMatrix4(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.applyNormalMatrix(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)gn.fromBufferAttribute(this,i),gn.transformDirection(e),this.setXYZ(i,gn.x,gn.y,gn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=zo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=qn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=zo(i,this.array)),i}setX(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=zo(i,this.array)),i}setY(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=zo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=zo(i,this.array)),i}setW(e,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array),l=qn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=qn(i,this.array),s=qn(s,this.array),l=qn(l,this.array),u=qn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==s_&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Rv extends Xi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class wv extends Xi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Fn extends Xi{constructor(e,i,s){super(new Float32Array(e),i,s)}}const Ty=new Jo,Ho=new $,Ld=new $;class $o{constructor(e=new $,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Ty.setFromPoints(e).getCenter(s);let l=0;for(let u=0,d=e.length;u<d;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);const i=Ho.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ho,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(Ld)),this.expandByPoint(Ho.copy(e.center).sub(Ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ay=0;const vi=new Jt,Od=new En,Dr=new $,oi=new Jo,Go=new Jo,yn=new $;class jn extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ay++}),this.uuid=Qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sy(e)?wv:Rv)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new st().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,i,s){return vi.makeTranslation(e,i,s),this.applyMatrix4(vi),this}scale(e,i,s){return vi.makeScale(e,i,s),this.applyMatrix4(vi),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const d=e[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Fn(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];oi.setFromBufferAttribute(u),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $o);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const s=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),i)for(let u=0,d=i.length;u<d;u++){const p=i[u];Go.setFromBufferAttribute(p),this.morphTargetsRelative?(yn.addVectors(oi.min,Go.min),oi.expandByPoint(yn),yn.addVectors(oi.max,Go.max),oi.expandByPoint(yn)):(oi.expandByPoint(Go.min),oi.expandByPoint(Go.max))}oi.getCenter(s);let l=0;for(let u=0,d=e.count;u<d;u++)yn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(yn));if(i)for(let u=0,d=i.length;u<d;u++){const p=i[u],m=this.morphTargetsRelative;for(let h=0,v=p.count;h<v;h++)yn.fromBufferAttribute(p,h),m&&(Dr.fromBufferAttribute(e,h),yn.add(Dr)),l=Math.max(l,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new Xi(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const p=[],m=[];for(let b=0;b<s.count;b++)p[b]=new $,m[b]=new $;const h=new $,v=new $,S=new $,_=new Et,E=new Et,T=new Et,C=new $,y=new $;function x(b,N,W){h.fromBufferAttribute(s,b),v.fromBufferAttribute(s,N),S.fromBufferAttribute(s,W),_.fromBufferAttribute(u,b),E.fromBufferAttribute(u,N),T.fromBufferAttribute(u,W),v.sub(h),S.sub(h),E.sub(_),T.sub(_);const V=1/(E.x*T.y-T.x*E.y);isFinite(V)&&(C.copy(v).multiplyScalar(T.y).addScaledVector(S,-E.y).multiplyScalar(V),y.copy(S).multiplyScalar(E.x).addScaledVector(v,-T.x).multiplyScalar(V),p[b].add(C),p[N].add(C),p[W].add(C),m[b].add(y),m[N].add(y),m[W].add(y))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let b=0,N=B.length;b<N;++b){const W=B[b],V=W.start,Q=W.count;for(let pe=V,ve=V+Q;pe<ve;pe+=3)x(e.getX(pe+0),e.getX(pe+1),e.getX(pe+2))}const G=new $,D=new $,z=new $,O=new $;function P(b){z.fromBufferAttribute(l,b),O.copy(z);const N=p[b];G.copy(N),G.sub(z.multiplyScalar(z.dot(N))).normalize(),D.crossVectors(O,N);const V=D.dot(m[b])<0?-1:1;d.setXYZW(b,G.x,G.y,G.z,V)}for(let b=0,N=B.length;b<N;++b){const W=B[b],V=W.start,Q=W.count;for(let pe=V,ve=V+Q;pe<ve;pe+=3)P(e.getX(pe+0)),P(e.getX(pe+1)),P(e.getX(pe+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Xi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,E=s.count;_<E;_++)s.setXYZ(_,0,0,0);const l=new $,u=new $,d=new $,p=new $,m=new $,h=new $,v=new $,S=new $;if(e)for(let _=0,E=e.count;_<E;_+=3){const T=e.getX(_+0),C=e.getX(_+1),y=e.getX(_+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,y),v.subVectors(d,u),S.subVectors(l,u),v.cross(S),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,C),h.fromBufferAttribute(s,y),p.add(v),m.add(v),h.add(v),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(C,m.x,m.y,m.z),s.setXYZ(y,h.x,h.y,h.z)}else for(let _=0,E=i.count;_<E;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),d.fromBufferAttribute(i,_+2),v.subVectors(d,u),S.subVectors(l,u),v.cross(S),s.setXYZ(_+0,v.x,v.y,v.z),s.setXYZ(_+1,v.x,v.y,v.z),s.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(p,m){const h=p.array,v=p.itemSize,S=p.normalized,_=new h.constructor(m.length*v);let E=0,T=0;for(let C=0,y=m.length;C<y;C++){p.isInterleavedBufferAttribute?E=m[C]*p.data.stride+p.offset:E=m[C]*v;for(let x=0;x<v;x++)_[T++]=h[E++]}return new Xi(_,v,S)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new jn,s=this.index.array,l=this.attributes;for(const p in l){const m=l[p],h=e(m,s);i.setAttribute(p,h)}const u=this.morphAttributes;for(const p in u){const m=[],h=u[p];for(let v=0,S=h.length;v<S;v++){const _=h[v],E=e(_,s);m.push(E)}i.morphAttributes[p]=m}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,m=d.length;p<m;p++){const h=d[p];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const m=this.parameters;for(const h in m)m[h]!==void 0&&(e[h]=m[h]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const h=s[m];e.data.attributes[m]=h.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const h=this.morphAttributes[m],v=[];for(let S=0,_=h.length;S<_;S++){const E=h[S];v.push(E.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const h in l){const v=l[h];this.setAttribute(h,v.clone(i))}const u=e.morphAttributes;for(const h in u){const v=[],S=u[h];for(let _=0,E=S.length;_<E;_++)v.push(S[_].clone(i));this.morphAttributes[h]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let h=0,v=d.length;h<v;h++){const S=d[h];this.addGroup(S.start,S.count,S.materialIndex)}const p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Ry=0;class Gs extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=Qo(),this.name="",this.type="Material",this.blending=Or,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Qd,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sr,this.stencilZFail=Sr,this.stencilZPass=Sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){tt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){tt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(s.blending=this.blending),this.side!==os&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kd&&(s.blendSrc=this.blendSrc),this.blendDst!==Qd&&(s.blendDst=this.blendDst),this.blendEquation!==Os&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==a_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Sr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Sr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Sr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const p in u){const m=u[p];delete m.metadata,d.push(m)}return d}if(i){const u=l(e.textures),d=l(e.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(e,i){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=i[e.map]||null),e.matcap!==void 0&&(this.matcap=i[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=i[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=i[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=i[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Et().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=i[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=i[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=i[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=i[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=i[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=i[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=i[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=i[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=i[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=i[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=i[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=i[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=i[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=i[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=i[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=i[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const _a=new $,Pd=new $,Sc=new $,is=new $,Id=new $,Mc=new $,zd=new $;class ep{constructor(e=new $,i=new $(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Pd.copy(e).add(i).multiplyScalar(.5),Sc.copy(i).sub(e).normalize(),is.copy(this.origin).sub(Pd);const u=e.distanceTo(i)*.5,d=-this.direction.dot(Sc),p=is.dot(this.direction),m=-is.dot(Sc),h=is.lengthSq(),v=Math.abs(1-d*d);let S,_,E,T;if(v>0)if(S=d*m-p,_=d*p-m,T=u*v,S>=0)if(_>=-T)if(_<=T){const C=1/v;S*=C,_*=C,E=S*(S+d*_+2*p)+_*(d*S+_+2*m)+h}else _=u,S=Math.max(0,-(d*_+p)),E=-S*S+_*(_+2*m)+h;else _=-u,S=Math.max(0,-(d*_+p)),E=-S*S+_*(_+2*m)+h;else _<=-T?(S=Math.max(0,-(-d*u+p)),_=S>0?-u:Math.min(Math.max(-u,-m),u),E=-S*S+_*(_+2*m)+h):_<=T?(S=0,_=Math.min(Math.max(-u,-m),u),E=_*(_+2*m)+h):(S=Math.max(0,-(d*u+p)),_=S>0?u:Math.min(Math.max(-u,-m),u),E=-S*S+_*(_+2*m)+h);else _=d>0?-u:u,S=Math.max(0,-(d*_+p)),E=-S*S+_*(_+2*m)+h;return s&&s.copy(this.origin).addScaledVector(this.direction,S),l&&l.copy(Pd).addScaledVector(Sc,_),E}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),l=_a.dot(_a)-s*s,u=e.radius*e.radius;if(l>u)return null;const d=Math.sqrt(u-l),p=s-d,m=s+d;return m<0?null:p<0?this.at(m,i):this.at(p,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,d,p,m;const h=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,_=this.origin;return h>=0?(s=(e.min.x-_.x)*h,l=(e.max.x-_.x)*h):(s=(e.max.x-_.x)*h,l=(e.min.x-_.x)*h),v>=0?(u=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(u=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),S>=0?(p=(e.min.z-_.z)*S,m=(e.max.z-_.z)*S):(p=(e.max.z-_.z)*S,m=(e.min.z-_.z)*S),s>m||p>l)||((p>s||s!==s)&&(s=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,l,u){Id.subVectors(i,e),Mc.subVectors(s,e),zd.crossVectors(Id,Mc);let d=this.direction.dot(zd),p;if(d>0){if(l)return null;p=1}else if(d<0)p=-1,d=-d;else return null;is.subVectors(this.origin,e);const m=p*this.direction.dot(Mc.crossVectors(is,Mc));if(m<0)return null;const h=p*this.direction.dot(Id.cross(is));if(h<0||m+h>d)return null;const v=-p*is.dot(zd);return v<0?null:this.at(v/d,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cv extends Gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=ov,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const S_=new Jt,Us=new ep,yc=new $o,M_=new $,Ec=new $,bc=new $,Tc=new $,Fd=new $,Ac=new $,y_=new $,Rc=new $;class qi extends En{constructor(e=new jn,i=new Cv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const p=this.morphTargetInfluences;if(u&&p){Ac.set(0,0,0);for(let m=0,h=u.length;m<h;m++){const v=p[m],S=u[m];v!==0&&(Fd.fromBufferAttribute(S,e),d?Ac.addScaledVector(Fd,v):Ac.addScaledVector(Fd.sub(i),v))}i.add(Ac)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(u),Us.copy(e.ray).recast(e.near),!(yc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(yc,M_)===null||Us.origin.distanceToSquared(M_)>(e.far-e.near)**2))&&(S_.copy(u).invert(),Us.copy(e.ray).applyMatrix4(S_),!(s.boundingBox!==null&&Us.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Us)))}_computeIntersections(e,i,s){let l;const u=this.geometry,d=this.material,p=u.index,m=u.attributes.position,h=u.attributes.uv,v=u.attributes.uv1,S=u.attributes.normal,_=u.groups,E=u.drawRange;if(p!==null)if(Array.isArray(d))for(let T=0,C=_.length;T<C;T++){const y=_[T],x=d[y.materialIndex],B=Math.max(y.start,E.start),G=Math.min(p.count,Math.min(y.start+y.count,E.start+E.count));for(let D=B,z=G;D<z;D+=3){const O=p.getX(D),P=p.getX(D+1),b=p.getX(D+2);l=wc(this,x,e,s,h,v,S,O,P,b),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),C=Math.min(p.count,E.start+E.count);for(let y=T,x=C;y<x;y+=3){const B=p.getX(y),G=p.getX(y+1),D=p.getX(y+2);l=wc(this,d,e,s,h,v,S,B,G,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(d))for(let T=0,C=_.length;T<C;T++){const y=_[T],x=d[y.materialIndex],B=Math.max(y.start,E.start),G=Math.min(m.count,Math.min(y.start+y.count,E.start+E.count));for(let D=B,z=G;D<z;D+=3){const O=D,P=D+1,b=D+2;l=wc(this,x,e,s,h,v,S,O,P,b),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const T=Math.max(0,E.start),C=Math.min(m.count,E.start+E.count);for(let y=T,x=C;y<x;y+=3){const B=y,G=y+1,D=y+2;l=wc(this,d,e,s,h,v,S,B,G,D),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function wy(o,e,i,s,l,u,d,p){let m;if(e.side===Yn?m=s.intersectTriangle(d,u,l,!0,p):m=s.intersectTriangle(l,u,d,e.side===os,p),m===null)return null;Rc.copy(p),Rc.applyMatrix4(o.matrixWorld);const h=i.ray.origin.distanceTo(Rc);return h<i.near||h>i.far?null:{distance:h,point:Rc.clone(),object:o}}function wc(o,e,i,s,l,u,d,p,m,h){o.getVertexPosition(p,Ec),o.getVertexPosition(m,bc),o.getVertexPosition(h,Tc);const v=wy(o,e,i,s,Ec,bc,Tc,y_);if(v){const S=new $;wi.getBarycoord(y_,Ec,bc,Tc,S),l&&(v.uv=wi.getInterpolatedAttribute(l,p,m,h,S,new Et)),u&&(v.uv1=wi.getInterpolatedAttribute(u,p,m,h,S,new Et)),d&&(v.normal=wi.getInterpolatedAttribute(d,p,m,h,S,new $),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const _={a:p,b:m,c:h,normal:new $,materialIndex:0};wi.getNormal(Ec,bc,Tc,_.normal),v.face=_,v.barycoord=S}return v}class Cy extends zn{constructor(e=null,i=1,s=1,l,u,d,p,m,h=Cn,v=Cn,S,_){super(null,d,p,m,h,v,l,u,S,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bd=new $,Dy=new $,Uy=new st;class Ls{constructor(e=new $(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Bd.subVectors(s,i).cross(Dy.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i,s=!0){const l=e.delta(Bd),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(e.start).addScaledVector(l,d)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Uy.getNormalMatrix(e),l=this.coplanarPoint(Bd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ns=new $o,Ny=new Et(.5,.5),Cc=new $;class tp{constructor(e=new Ls,i=new Ls,s=new Ls,l=new Ls,u=new Ls,d=new Ls){this.planes=[e,i,s,l,u,d]}set(e,i,s,l,u,d){const p=this.planes;return p[0].copy(e),p[1].copy(i),p[2].copy(s),p[3].copy(l),p[4].copy(u),p[5].copy(d),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Gi,s=!1){const l=this.planes,u=e.elements,d=u[0],p=u[1],m=u[2],h=u[3],v=u[4],S=u[5],_=u[6],E=u[7],T=u[8],C=u[9],y=u[10],x=u[11],B=u[12],G=u[13],D=u[14],z=u[15];if(l[0].setComponents(h-d,E-v,x-T,z-B).normalize(),l[1].setComponents(h+d,E+v,x+T,z+B).normalize(),l[2].setComponents(h+p,E+S,x+C,z+G).normalize(),l[3].setComponents(h-p,E-S,x-C,z-G).normalize(),s)l[4].setComponents(m,_,y,D).normalize(),l[5].setComponents(h-m,E-_,x-y,z-D).normalize();else if(l[4].setComponents(h-m,E-_,x-y,z-D).normalize(),i===Gi)l[5].setComponents(h+m,E+_,x+y,z+D).normalize();else if(i===Ko)l[5].setComponents(m,_,y,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ns.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);const i=Ny.distanceTo(e.center);return Ns.radius=.7071067811865476+i,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Cc.x=l.normal.x>0?e.max.x:e.min.x,Cc.y=l.normal.y>0?e.max.y:e.min.y,Cc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class np extends Gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Kc=new $,Qc=new $,E_=new Jt,Vo=new ep,Dc=new $o,Hd=new $,b_=new $;class Ly extends En{constructor(e=new jn,i=new np){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)Kc.fromBufferAttribute(i,l-1),Qc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Kc.distanceTo(Qc);e.setAttribute("lineDistance",new Fn(s,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Line.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Dc.copy(s.boundingSphere),Dc.applyMatrix4(l),Dc.radius+=u,e.ray.intersectsSphere(Dc)===!1)return;E_.copy(l).invert(),Vo.copy(e.ray).applyMatrix4(E_);const p=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=this.isLineSegments?2:1,v=s.index,_=s.attributes.position;if(v!==null){const E=Math.max(0,d.start),T=Math.min(v.count,d.start+d.count);for(let C=E,y=T-1;C<y;C+=h){const x=v.getX(C),B=v.getX(C+1),G=Uc(this,e,Vo,m,x,B,C);G&&i.push(G)}if(this.isLineLoop){const C=v.getX(T-1),y=v.getX(E),x=Uc(this,e,Vo,m,C,y,T-1);x&&i.push(x)}}else{const E=Math.max(0,d.start),T=Math.min(_.count,d.start+d.count);for(let C=E,y=T-1;C<y;C+=h){const x=Uc(this,e,Vo,m,C,C+1,C);x&&i.push(x)}if(this.isLineLoop){const C=Uc(this,e,Vo,m,T-1,E,T-1);C&&i.push(C)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}}function Uc(o,e,i,s,l,u,d){const p=o.geometry.attributes.position;if(Kc.fromBufferAttribute(p,l),Qc.fromBufferAttribute(p,u),i.distanceSqToSegment(Kc,Qc,Hd,b_)>s)return;Hd.applyMatrix4(o.matrixWorld);const h=e.ray.origin.distanceTo(Hd);if(!(h<e.near||h>e.far))return{distance:h,point:b_.clone().applyMatrix4(o.matrixWorld),index:d,face:null,faceIndex:null,barycoord:null,object:o}}const T_=new $,A_=new $;class Dv extends Ly{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)T_.fromBufferAttribute(i,l),A_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+T_.distanceTo(A_);e.setAttribute("lineDistance",new Fn(s,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uv extends Gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const R_=new Jt,Bh=new ep,Nc=new $o,Lc=new $;class Oy extends En{constructor(e=new jn,i=new Uv){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Nc.copy(s.boundingSphere),Nc.applyMatrix4(l),Nc.radius+=u,e.ray.intersectsSphere(Nc)===!1)return;R_.copy(l).invert(),Bh.copy(e.ray).applyMatrix4(R_);const p=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=p*p,h=s.index,S=s.attributes.position;if(h!==null){const _=Math.max(0,d.start),E=Math.min(h.count,d.start+d.count);for(let T=_,C=E;T<C;T++){const y=h.getX(T);Lc.fromBufferAttribute(S,y),w_(Lc,y,m,l,e,i,this)}}else{const _=Math.max(0,d.start),E=Math.min(S.count,d.start+d.count);for(let T=_,C=E;T<C;T++)Lc.fromBufferAttribute(S,T),w_(Lc,T,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}}function w_(o,e,i,s,l,u,d){const p=Bh.distanceSqToPoint(o);if(p<i){const m=new $;Bh.closestPointToPoint(o,m),m.applyMatrix4(s);const h=l.ray.origin.distanceTo(m);if(h<l.near||h>l.far)return;u.push({distance:h,distanceToRay:Math.sqrt(p),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class Nv extends zn{constructor(e=[],i=Fs,s,l,u,d,p,m,h,v){super(e,i,s,l,u,d,p,m,h,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Br extends zn{constructor(e,i,s=Wi,l,u,d,p=Cn,m=Cn,h,v=Ta,S=1){if(v!==Ta&&v!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:S};super(_,l,u,d,p,m,v,s,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Py extends Br{constructor(e,i=Wi,s=Fs,l,u,d=Cn,p=Cn,m,h=Ta){const v={width:e,height:e,depth:1},S=[v,v,v,v,v,v];super(e,e,i,s,l,u,d,p,m,h),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lv extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vr extends jn{constructor(e=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const p=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const m=[],h=[],v=[],S=[];let _=0,E=0;T("z","y","x",-1,-1,s,i,e,d,u,0),T("z","y","x",1,-1,s,i,-e,d,u,1),T("x","z","y",1,1,e,s,i,l,d,2),T("x","z","y",1,-1,e,s,-i,l,d,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new Fn(h,3)),this.setAttribute("normal",new Fn(v,3)),this.setAttribute("uv",new Fn(S,2));function T(C,y,x,B,G,D,z,O,P,b,N){const W=D/P,V=z/b,Q=D/2,pe=z/2,ve=O/2,J=P+1,I=b+1;let H=0,ne=0;const ge=new $;for(let be=0;be<I;be++){const L=be*V-pe;for(let Z=0;Z<J;Z++){const Ee=Z*W-Q;ge[C]=Ee*B,ge[y]=L*G,ge[x]=ve,h.push(ge.x,ge.y,ge.z),ge[C]=0,ge[y]=0,ge[x]=O>0?1:-1,v.push(ge.x,ge.y,ge.z),S.push(Z/P),S.push(1-be/b),H+=1}}for(let be=0;be<b;be++)for(let L=0;L<P;L++){const Z=_+L+J*be,Ee=_+L+J*(be+1),we=_+(L+1)+J*(be+1),Ie=_+(L+1)+J*be;m.push(Z,Ee,Ie),m.push(Ee,we,Ie),ne+=6}p.addGroup(E,ne,N),E+=ne,_+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class eu extends jn{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,d=i/2,p=Math.floor(s),m=Math.floor(l),h=p+1,v=m+1,S=e/p,_=i/m,E=[],T=[],C=[],y=[];for(let x=0;x<v;x++){const B=x*_-d;for(let G=0;G<h;G++){const D=G*S-u;T.push(D,-B,0),C.push(0,0,1),y.push(G/p),y.push(1-x/m)}}for(let x=0;x<m;x++)for(let B=0;B<p;B++){const G=B+h*x,D=B+h*(x+1),z=B+1+h*(x+1),O=B+1+h*x;E.push(G,D,O),E.push(D,z,O)}this.setIndex(E),this.setAttribute("position",new Fn(T,3)),this.setAttribute("normal",new Fn(C,3)),this.setAttribute("uv",new Fn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eu(e.width,e.height,e.widthSegments,e.heightSegments)}}function Hr(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];if(C_(l))l.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone();else if(Array.isArray(l))if(C_(l[0])){const u=[];for(let d=0,p=l.length;d<p;d++)u[d]=l[d].clone();e[i][s]=u}else e[i][s]=l.slice();else e[i][s]=l}}return e}function In(o){const e={};for(let i=0;i<o.length;i++){const s=Hr(o[i]);for(const l in s)e[l]=s[l]}return e}function C_(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Iy(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ov(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const zy={clone:Hr,merge:In};var Fy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,By=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends Gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fy,this.fragmentShader=By,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=Iy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(e,i){if(super.fromJSON(e,i),e.uniforms!==void 0)for(const s in e.uniforms){const l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new ct().setHex(l.value);break;case"v2":this.uniforms[s].value=new Et().fromArray(l.value);break;case"v3":this.uniforms[s].value=new $().fromArray(l.value);break;case"v4":this.uniforms[s].value=new $t().fromArray(l.value);break;case"m3":this.uniforms[s].value=new st().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Jt().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hy extends Yi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gy extends Gs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zh,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vy extends Gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=QM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ky extends Gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ip extends En{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=i}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Gd=new Jt,D_=new $,U_=new $;class Pv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tp,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;D_.setFromMatrixPosition(e.matrixWorld),i.position.copy(D_),U_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(U_),i.updateMatrixWorld(),Gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gd,i.coordinateSystem,i.reversedDepth),i.coordinateSystem===Ko||i.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Oc=new $,Pc=new Gr,zi=new $;class Iv extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,Pc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Pc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,i,s=!1){super.updateWorldMatrix(e,i,s),this.matrixWorld.decompose(Oc,Pc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Pc,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const as=new $,N_=new Et,L_=new Et;class li extends Iv{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fh*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(gd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fh*2*Math.atan(Math.tan(gd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,i){return this.getViewBounds(e,N_,L_),i.subVectors(L_,N_)}setViewOffset(e,i,s,l,u,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(gd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const m=d.fullWidth,h=d.fullHeight;u+=d.offsetX*l/m,i-=d.offsetY*s/h,l*=d.width/m,s*=d.height/h}const p=this.filmOffset;p!==0&&(u+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class Xy extends Pv{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0}}class Wy extends ip{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new Xy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class ap extends Iv{constructor(e=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,d=s+e,p=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=h*this.view.offsetX,d=u+h*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(u,d,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class qy extends Pv{constructor(){super(new ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yy extends ip{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new qy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const i=super.toJSON(e);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class jy extends ip{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ur=-90,Nr=1;class Zy extends En{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new li(Ur,Nr,e,i);l.layers=this.layers,this.add(l);const u=new li(Ur,Nr,e,i);u.layers=this.layers,this.add(u);const d=new li(Ur,Nr,e,i);d.layers=this.layers,this.add(d);const p=new li(Ur,Nr,e,i);p.layers=this.layers,this.add(p);const m=new li(Ur,Nr,e,i);m.layers=this.layers,this.add(m);const h=new li(Ur,Nr,e,i);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,p,m]=i;for(const h of i)this.remove(h);if(e===Gi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===Ko)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of i)this.add(h),h.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,d,p,m,h,v]=this.children,S=e.getRenderTarget(),_=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,u),e.setRenderTarget(s,1,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,d),e.setRenderTarget(s,2,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,p),e.setRenderTarget(s,3,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,m),e.setRenderTarget(s,4,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,h),s.texture.generateMipmaps=C,e.setRenderTarget(s,5,l),y&&e.autoClear===!1&&e.clearDepth(),e.render(i,v),e.setRenderTarget(S,_,E),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Ky extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const cp=class cp{constructor(e,i,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let s=0;s<4;s++)this.elements[s]=e[s+i];return this}set(e,i,s,l){const u=this.elements;return u[0]=e,u[2]=i,u[1]=s,u[3]=l,this}};cp.prototype.isMatrix2=!0;let O_=cp;class Qy extends Dv{constructor(e=10,i=10,s=4473924,l=8947848){s=new ct(s),l=new ct(l);const u=i/2,d=e/i,p=e/2,m=[],h=[];for(let _=0,E=0,T=-p;_<=i;_++,T+=d){m.push(-p,0,T,p,0,T),m.push(T,0,-p,T,0,p);const C=_===u?s:l;C.toArray(h,E),E+=3,C.toArray(h,E),E+=3,C.toArray(h,E),E+=3,C.toArray(h,E),E+=3}const v=new jn;v.setAttribute("position",new Fn(m,3)),v.setAttribute("color",new Fn(h,3));const S=new np({vertexColors:!0,toneMapped:!1});super(v,S),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function P_(o,e,i,s){const l=Jy(s);switch(i){case Sv:return o*e;case yv:return o*e/l.components*l.byteLength;case Yh:return o*e/l.components*l.byteLength;case Bs:return o*e*2/l.components*l.byteLength;case jh:return o*e*2/l.components*l.byteLength;case Mv:return o*e*3/l.components*l.byteLength;case Ci:return o*e*4/l.components*l.byteLength;case Zh:return o*e*4/l.components*l.byteLength;case Bc:case Hc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case lh:case uh:return Math.max(o,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(o,8)*Math.max(e,8)/2;case fh:case dh:case ph:case mh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case hh:case Wc:case gh:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case xh:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Th:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Uh:case Nh:case Lh:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Oh:case Ph:return Math.ceil(o/4)*Math.ceil(e/4)*8;case qc:case Ih:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Jy(o){switch(o){case ci:case gv:return{byteLength:1,components:1};case jo:case _v:case ba:return{byteLength:2,components:1};case Wh:case qh:return{byteLength:2,components:4};case Wi:case Xh:case Hi:return{byteLength:4,components:1};case vv:case xv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kh}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kh);function zv(){let o=null,e=!1,i=null,s=null;function l(u,d){i(u,d),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function $y(o){const e=new WeakMap;function i(p,m){const h=p.array,v=p.usage,S=h.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,h,v),p.onUploadCallback();let E;if(h instanceof Float32Array)E=o.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)E=o.HALF_FLOAT;else if(h instanceof Uint16Array)p.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(h instanceof Int16Array)E=o.SHORT;else if(h instanceof Uint32Array)E=o.UNSIGNED_INT;else if(h instanceof Int32Array)E=o.INT;else if(h instanceof Int8Array)E=o.BYTE;else if(h instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:E,bytesPerElement:h.BYTES_PER_ELEMENT,version:p.version,size:S}}function s(p,m,h){const v=m.array,S=m.updateRanges;if(o.bindBuffer(h,p),S.length===0)o.bufferSubData(h,0,v);else{S.sort((E,T)=>E.start-T.start);let _=0;for(let E=1;E<S.length;E++){const T=S[_],C=S[E];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++_,S[_]=C)}S.length=_+1;for(let E=0,T=S.length;E<T;E++){const C=S[E];o.bufferSubData(h,C.start*v.BYTES_PER_ELEMENT,v,C.start,C.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function u(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(o.deleteBuffer(m.buffer),e.delete(p))}function d(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const v=e.get(p);(!v||v.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const h=e.get(p);if(h===void 0)e.set(p,i(p,m));else if(h.version<p.version){if(h.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(h.buffer,p,m),h.version=p.version}}return{get:l,remove:u,update:d}}var eE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tE=`#ifdef USE_ALPHAHASH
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
#endif`,nE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,aE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rE=`#ifdef USE_AOMAP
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
#endif`,oE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lE=`#ifdef USE_BATCHING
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
#endif`,cE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,pE=`#ifdef USE_BUMPMAP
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
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,EE=`#define PI 3.141592653589793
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
} // validated`,bE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,TE=`vec3 transformedNormal = objectNormal;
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
#endif`,AE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,DE="gl_FragColor = linearToOutputTexel( gl_FragColor );",UE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,NE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,zE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,BE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GE=`#ifdef USE_GRADIENTMAP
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
}`,VE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,YE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,KE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,JE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,$E=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,tb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nb=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ab=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ob=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ub=`#if defined( USE_POINTS_UV )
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
#endif`,fb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,db=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gb=`#ifdef USE_MORPHTARGETS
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
#endif`,_b=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Eb=`#ifdef USE_NORMALMAP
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
#endif`,bb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ab=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ub=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,zb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Bb=`float getShadowMask() {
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
}`,Hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gb=`#ifdef USE_SKINNING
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
#endif`,Vb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,Xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,Zb=`#ifdef USE_TRANSMISSION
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
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tT=`uniform sampler2D t2D;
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
}`,nT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rT=`#include <common>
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
}`,oT=`#if DEPTH_PACKING == 3200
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
}`,lT=`#define DISTANCE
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
}`,cT=`#define DISTANCE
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
}`,uT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dT=`uniform float scale;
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
}`,hT=`uniform vec3 diffuse;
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
}`,pT=`#include <common>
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
}`,mT=`uniform vec3 diffuse;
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
}`,gT=`#define LAMBERT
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
}`,_T=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,vT=`#define MATCAP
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
}`,xT=`#define MATCAP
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
}`,ST=`#define NORMAL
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
}`,MT=`#define NORMAL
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
}`,yT=`#define PHONG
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
}`,ET=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,bT=`#define STANDARD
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
}`,TT=`#define STANDARD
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
}`,AT=`#define TOON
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
}`,RT=`#define TOON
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
}`,wT=`uniform float size;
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
}`,CT=`uniform vec3 diffuse;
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
}`,DT=`#include <common>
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
}`,UT=`uniform vec3 color;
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
}`,NT=`uniform float rotation;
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
}`,LT=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:eE,alphahash_pars_fragment:tE,alphamap_fragment:nE,alphamap_pars_fragment:iE,alphatest_fragment:aE,alphatest_pars_fragment:sE,aomap_fragment:rE,aomap_pars_fragment:oE,batching_pars_vertex:lE,batching_vertex:cE,begin_vertex:uE,beginnormal_vertex:fE,bsdfs:dE,iridescence_fragment:hE,bumpmap_pars_fragment:pE,clipping_planes_fragment:mE,clipping_planes_pars_fragment:gE,clipping_planes_pars_vertex:_E,clipping_planes_vertex:vE,color_fragment:xE,color_pars_fragment:SE,color_pars_vertex:ME,color_vertex:yE,common:EE,cube_uv_reflection_fragment:bE,defaultnormal_vertex:TE,displacementmap_pars_vertex:AE,displacementmap_vertex:RE,emissivemap_fragment:wE,emissivemap_pars_fragment:CE,colorspace_fragment:DE,colorspace_pars_fragment:UE,envmap_fragment:NE,envmap_common_pars_fragment:LE,envmap_pars_fragment:OE,envmap_pars_vertex:PE,envmap_physical_pars_fragment:qE,envmap_vertex:IE,fog_vertex:zE,fog_pars_vertex:FE,fog_fragment:BE,fog_pars_fragment:HE,gradientmap_pars_fragment:GE,lightmap_pars_fragment:VE,lights_lambert_fragment:kE,lights_lambert_pars_fragment:XE,lights_pars_begin:WE,lights_toon_fragment:YE,lights_toon_pars_fragment:jE,lights_phong_fragment:ZE,lights_phong_pars_fragment:KE,lights_physical_fragment:QE,lights_physical_pars_fragment:JE,lights_fragment_begin:$E,lights_fragment_maps:eb,lights_fragment_end:tb,lightprobes_pars_fragment:nb,logdepthbuf_fragment:ib,logdepthbuf_pars_fragment:ab,logdepthbuf_pars_vertex:sb,logdepthbuf_vertex:rb,map_fragment:ob,map_pars_fragment:lb,map_particle_fragment:cb,map_particle_pars_fragment:ub,metalnessmap_fragment:fb,metalnessmap_pars_fragment:db,morphinstance_vertex:hb,morphcolor_vertex:pb,morphnormal_vertex:mb,morphtarget_pars_vertex:gb,morphtarget_vertex:_b,normal_fragment_begin:vb,normal_fragment_maps:xb,normal_pars_fragment:Sb,normal_pars_vertex:Mb,normal_vertex:yb,normalmap_pars_fragment:Eb,clearcoat_normal_fragment_begin:bb,clearcoat_normal_fragment_maps:Tb,clearcoat_pars_fragment:Ab,iridescence_pars_fragment:Rb,opaque_fragment:wb,packing:Cb,premultiplied_alpha_fragment:Db,project_vertex:Ub,dithering_fragment:Nb,dithering_pars_fragment:Lb,roughnessmap_fragment:Ob,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Ib,shadowmap_pars_vertex:zb,shadowmap_vertex:Fb,shadowmask_pars_fragment:Bb,skinbase_vertex:Hb,skinning_pars_vertex:Gb,skinning_vertex:Vb,skinnormal_vertex:kb,specularmap_fragment:Xb,specularmap_pars_fragment:Wb,tonemapping_fragment:qb,tonemapping_pars_fragment:Yb,transmission_fragment:jb,transmission_pars_fragment:Zb,uv_pars_fragment:Kb,uv_pars_vertex:Qb,uv_vertex:Jb,worldpos_vertex:$b,background_vert:eT,background_frag:tT,backgroundCube_vert:nT,backgroundCube_frag:iT,cube_vert:aT,cube_frag:sT,depth_vert:rT,depth_frag:oT,distance_vert:lT,distance_frag:cT,equirect_vert:uT,equirect_frag:fT,linedashed_vert:dT,linedashed_frag:hT,meshbasic_vert:pT,meshbasic_frag:mT,meshlambert_vert:gT,meshlambert_frag:_T,meshmatcap_vert:vT,meshmatcap_frag:xT,meshnormal_vert:ST,meshnormal_frag:MT,meshphong_vert:yT,meshphong_frag:ET,meshphysical_vert:bT,meshphysical_frag:TT,meshtoon_vert:AT,meshtoon_frag:RT,points_vert:wT,points_frag:CT,shadow_vert:DT,shadow_frag:UT,sprite_vert:NT,sprite_frag:LT},Pe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new $},probesMax:{value:new $},probesResolution:{value:new $}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Bi={basic:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:In([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:In([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:In([Pe.points,Pe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:In([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:In([Pe.common,Pe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:In([Pe.sprite,Pe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:In([Pe.common,Pe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:In([Pe.lights,Pe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Bi.physical={uniforms:In([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ic={r:0,b:0,g:0},OT=new Jt,Fv=new st;Fv.set(-1,0,0,0,1,0,0,0,1);function PT(o,e,i,s,l,u){const d=new ct(0);let p=l===!0?0:1,m,h,v=null,S=0,_=null;function E(B){let G=B.isScene===!0?B.background:null;if(G&&G.isTexture){const D=B.backgroundBlurriness>0;G=e.get(G,D)}return G}function T(B){let G=!1;const D=E(B);D===null?y(d,p):D&&D.isColor&&(y(D,1),G=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,u):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||G)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function C(B,G){const D=E(G);D&&(D.isCubeTexture||D.mapping===$c)?(h===void 0&&(h=new qi(new Vr(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Hr(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=D,h.material.uniforms.backgroundBlurriness.value=G.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(OT.makeRotationFromEuler(G.backgroundRotation)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Fv),h.material.toneMapped=Mt.getTransfer(D.colorSpace)!==zt,(v!==D||S!==D.version||_!==o.toneMapping)&&(h.material.needsUpdate=!0,v=D,S=D.version,_=o.toneMapping),h.layers.enableAll(),B.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new qi(new eu(2,2),new Yi({name:"BackgroundMaterial",uniforms:Hr(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=G.backgroundIntensity,m.material.toneMapped=Mt.getTransfer(D.colorSpace)!==zt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(v!==D||S!==D.version||_!==o.toneMapping)&&(m.material.needsUpdate=!0,v=D,S=D.version,_=o.toneMapping),m.layers.enableAll(),B.unshift(m,m.geometry,m.material,0,0,null))}function y(B,G){B.getRGB(Ic,Ov(o)),i.buffers.color.setClear(Ic.r,Ic.g,Ic.b,G,u)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(B,G=1){d.set(B),p=G,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(B){p=B,y(d,p)},render:T,addToRenderList:C,dispose:x}}function IT(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,d=!1;function p(V,Q,pe,ve,J){let I=!1;const H=S(V,ve,pe,Q);u!==H&&(u=H,h(u.object)),I=E(V,ve,pe,J),I&&T(V,ve,pe,J),J!==null&&e.update(J,o.ELEMENT_ARRAY_BUFFER),(I||d)&&(d=!1,D(V,Q,pe,ve),J!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function m(){return o.createVertexArray()}function h(V){return o.bindVertexArray(V)}function v(V){return o.deleteVertexArray(V)}function S(V,Q,pe,ve){const J=ve.wireframe===!0;let I=s[Q.id];I===void 0&&(I={},s[Q.id]=I);const H=V.isInstancedMesh===!0?V.id:0;let ne=I[H];ne===void 0&&(ne={},I[H]=ne);let ge=ne[pe.id];ge===void 0&&(ge={},ne[pe.id]=ge);let be=ge[J];return be===void 0&&(be=_(m()),ge[J]=be),be}function _(V){const Q=[],pe=[],ve=[];for(let J=0;J<i;J++)Q[J]=0,pe[J]=0,ve[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:pe,attributeDivisors:ve,object:V,attributes:{},index:null}}function E(V,Q,pe,ve){const J=u.attributes,I=Q.attributes;let H=0;const ne=pe.getAttributes();for(const ge in ne)if(ne[ge].location>=0){const L=J[ge];let Z=I[ge];if(Z===void 0&&(ge==="instanceMatrix"&&V.instanceMatrix&&(Z=V.instanceMatrix),ge==="instanceColor"&&V.instanceColor&&(Z=V.instanceColor)),L===void 0||L.attribute!==Z||Z&&L.data!==Z.data)return!0;H++}return u.attributesNum!==H||u.index!==ve}function T(V,Q,pe,ve){const J={},I=Q.attributes;let H=0;const ne=pe.getAttributes();for(const ge in ne)if(ne[ge].location>=0){let L=I[ge];L===void 0&&(ge==="instanceMatrix"&&V.instanceMatrix&&(L=V.instanceMatrix),ge==="instanceColor"&&V.instanceColor&&(L=V.instanceColor));const Z={};Z.attribute=L,L&&L.data&&(Z.data=L.data),J[ge]=Z,H++}u.attributes=J,u.attributesNum=H,u.index=ve}function C(){const V=u.newAttributes;for(let Q=0,pe=V.length;Q<pe;Q++)V[Q]=0}function y(V){x(V,0)}function x(V,Q){const pe=u.newAttributes,ve=u.enabledAttributes,J=u.attributeDivisors;pe[V]=1,ve[V]===0&&(o.enableVertexAttribArray(V),ve[V]=1),J[V]!==Q&&(o.vertexAttribDivisor(V,Q),J[V]=Q)}function B(){const V=u.newAttributes,Q=u.enabledAttributes;for(let pe=0,ve=Q.length;pe<ve;pe++)Q[pe]!==V[pe]&&(o.disableVertexAttribArray(pe),Q[pe]=0)}function G(V,Q,pe,ve,J,I,H){H===!0?o.vertexAttribIPointer(V,Q,pe,J,I):o.vertexAttribPointer(V,Q,pe,ve,J,I)}function D(V,Q,pe,ve){C();const J=ve.attributes,I=pe.getAttributes(),H=Q.defaultAttributeValues;for(const ne in I){const ge=I[ne];if(ge.location>=0){let be=J[ne];if(be===void 0&&(ne==="instanceMatrix"&&V.instanceMatrix&&(be=V.instanceMatrix),ne==="instanceColor"&&V.instanceColor&&(be=V.instanceColor)),be!==void 0){const L=be.normalized,Z=be.itemSize,Ee=e.get(be);if(Ee===void 0)continue;const we=Ee.buffer,Ie=Ee.type,se=Ee.bytesPerElement,Se=Ie===o.INT||Ie===o.UNSIGNED_INT||be.gpuType===Xh;if(be.isInterleavedBufferAttribute){const ye=be.data,He=ye.stride,nt=be.offset;if(ye.isInstancedInterleavedBuffer){for(let Ke=0;Ke<ge.locationSize;Ke++)x(ge.location+Ke,ye.meshPerAttribute);V.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ke=0;Ke<ge.locationSize;Ke++)y(ge.location+Ke);o.bindBuffer(o.ARRAY_BUFFER,we);for(let Ke=0;Ke<ge.locationSize;Ke++)G(ge.location+Ke,Z/ge.locationSize,Ie,L,He*se,(nt+Z/ge.locationSize*Ke)*se,Se)}else{if(be.isInstancedBufferAttribute){for(let ye=0;ye<ge.locationSize;ye++)x(ge.location+ye,be.meshPerAttribute);V.isInstancedMesh!==!0&&ve._maxInstanceCount===void 0&&(ve._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ye=0;ye<ge.locationSize;ye++)y(ge.location+ye);o.bindBuffer(o.ARRAY_BUFFER,we);for(let ye=0;ye<ge.locationSize;ye++)G(ge.location+ye,Z/ge.locationSize,Ie,L,Z*se,Z/ge.locationSize*ye*se,Se)}}else if(H!==void 0){const L=H[ne];if(L!==void 0)switch(L.length){case 2:o.vertexAttrib2fv(ge.location,L);break;case 3:o.vertexAttrib3fv(ge.location,L);break;case 4:o.vertexAttrib4fv(ge.location,L);break;default:o.vertexAttrib1fv(ge.location,L)}}}}B()}function z(){N();for(const V in s){const Q=s[V];for(const pe in Q){const ve=Q[pe];for(const J in ve){const I=ve[J];for(const H in I)v(I[H].object),delete I[H];delete ve[J]}}delete s[V]}}function O(V){if(s[V.id]===void 0)return;const Q=s[V.id];for(const pe in Q){const ve=Q[pe];for(const J in ve){const I=ve[J];for(const H in I)v(I[H].object),delete I[H];delete ve[J]}}delete s[V.id]}function P(V){for(const Q in s){const pe=s[Q];for(const ve in pe){const J=pe[ve];if(J[V.id]===void 0)continue;const I=J[V.id];for(const H in I)v(I[H].object),delete I[H];delete J[V.id]}}}function b(V){for(const Q in s){const pe=s[Q],ve=V.isInstancedMesh===!0?V.id:0,J=pe[ve];if(J!==void 0){for(const I in J){const H=J[I];for(const ne in H)v(H[ne].object),delete H[ne];delete J[I]}delete pe[ve],Object.keys(pe).length===0&&delete s[Q]}}}function N(){W(),d=!0,u!==l&&(u=l,h(u.object))}function W(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:N,resetDefaultState:W,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfObject:b,releaseStatesOfProgram:P,initAttributes:C,enableAttribute:y,disableUnusedAttributes:B}}function zT(o,e,i){let s;function l(m){s=m}function u(m,h){o.drawArrays(s,m,h),i.update(h,s,1)}function d(m,h,v){v!==0&&(o.drawArraysInstanced(s,m,h,v),i.update(h,s,v))}function p(m,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,h,0,v);let _=0;for(let E=0;E<v;E++)_+=h[E];i.update(_,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function FT(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(P){return!(P!==Ci&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(P){const b=P===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ci&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Hi&&!b)}function m(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp";const v=m(h);v!==h&&(tt("WebGLRenderer:",h,"not supported, using",v,"instead."),h=v);const S=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&_===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),G=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:d,textureTypeReadable:p,precision:h,logarithmicDepthBuffer:S,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:B,maxVaryings:G,maxFragmentUniforms:D,maxSamples:z,samples:O}}function BT(o){const e=this;let i=null,s=0,l=!1,u=!1;const d=new Ls,p=new st,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(S,_){const E=S.length!==0||_||s!==0||l;return l=_,s=S.length,E},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(S,_){i=v(S,_,0)},this.setState=function(S,_,E){const T=S.clippingPlanes,C=S.clipIntersection,y=S.clipShadows,x=o.get(S);if(!l||T===null||T.length===0||u&&!y)u?v(null):h();else{const B=u?0:s,G=B*4;let D=x.clippingState||null;m.value=D,D=v(T,_,G,E);for(let z=0;z!==G;++z)D[z]=i[z];x.clippingState=D,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=B}};function h(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(S,_,E,T){const C=S!==null?S.length:0;let y=null;if(C!==0){if(y=m.value,T!==!0||y===null){const x=E+C*4,B=_.matrixWorldInverse;p.getNormalMatrix(B),(y===null||y.length<x)&&(y=new Float32Array(x));for(let G=0,D=E;G!==C;++G,D+=4)d.copy(S[G]).applyMatrix4(B,p),d.normal.toArray(y,D),y[D+3]=d.constant}m.value=y,m.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}const rs=4,I_=[.125,.215,.35,.446,.526,.582],Ps=20,HT=256,ko=new ap,z_=new ct;let Vd=null,kd=0,Xd=0,Wd=!1;const GT=new $;class F_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,i=0,s=.1,l=100,u={}){const{size:d=256,position:p=GT}=u;Vd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,p),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=G_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=H_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Vd,kd,Xd),this._renderer.xr.enabled=Wd,e.scissorTest=!1,Lr(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Fs||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:On,minFilter:On,generateMipmaps:!1,type:ba,format:Ci,colorSpace:Yc,depthBuffer:!1},l=B_(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=B_(e,i,s);const{_lodMax:u}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=VT(u)),this._blurMaterial=XT(u,e,i),this._ggxMaterial=kT(u,e,i)}return l}_compileMaterial(e){const i=new qi(new jn,e);this._renderer.compile(i,ko)}_sceneToCubeUV(e,i,s,l,u){const m=new li(90,1,i,s),h=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],S=this._renderer,_=S.autoClear,E=S.toneMapping;S.getClearColor(z_),S.toneMapping=Vi,S.autoClear=!1,S.state.buffers.depth.getReversed()&&(S.setRenderTarget(l),S.clearDepth(),S.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new qi(new Vr,new Cv({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1})));const C=this._backgroundBox,y=C.material;let x=!1;const B=e.background;B?B.isColor&&(y.color.copy(B),e.background=null,x=!0):(y.color.copy(z_),x=!0);for(let G=0;G<6;G++){const D=G%3;D===0?(m.up.set(0,h[G],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+v[G],u.y,u.z)):D===1?(m.up.set(0,0,h[G]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+v[G],u.z)):(m.up.set(0,h[G],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+v[G]));const z=this._cubeSize;Lr(l,D*z,G>2?z:0,z,z),S.setRenderTarget(l),x&&S.render(C,m),S.render(e,m)}S.toneMapping=E,S.autoClear=_,e.background=B}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Fs||e.mapping===Fr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=G_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=H_());const u=l?this._cubemapMaterial:this._equirectMaterial,d=this._lodMeshes[0];d.material=u;const p=u.uniforms;p.envMap.value=e;const m=this._cubeSize;Lr(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(d,ko)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodMeshes.length;for(let u=1;u<l;u++)this._applyGGXFilter(e,u-1,u);i.autoClear=s}_applyGGXFilter(e,i,s){const l=this._renderer,u=this._pingPongRenderTarget,d=this._ggxMaterial,p=this._lodMeshes[s];p.material=d;const m=d.uniforms,h=s/(this._lodMeshes.length-1),v=i/(this._lodMeshes.length-1),S=Math.sqrt(h*h-v*v),_=0+h*1.25,E=S*_,{_lodMax:T}=this,C=this._sizeLods[s],y=3*C*(s>T-rs?s-T+rs:0),x=4*(this._cubeSize-C);m.envMap.value=e.texture,m.roughness.value=E,m.mipInt.value=T-i,Lr(u,y,x,3*C,2*C),l.setRenderTarget(u),l.render(p,ko),m.envMap.value=u.texture,m.roughness.value=0,m.mipInt.value=T-s,Lr(e,y,x,3*C,2*C),l.setRenderTarget(e),l.render(p,ko)}_blur(e,i,s,l,u){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,s,l,"latitudinal",u),this._halfBlur(d,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,d,p){const m=this._renderer,h=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&bt("blur direction must be either latitudinal or longitudinal!");const v=3,S=this._lodMeshes[l];S.material=h;const _=h.uniforms,E=this._sizeLods[s]-1,T=isFinite(u)?Math.PI/(2*E):2*Math.PI/(2*Ps-1),C=u/T,y=isFinite(u)?1+Math.floor(v*C):Ps;y>Ps&&tt(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ps}`);const x=[];let B=0;for(let P=0;P<Ps;++P){const b=P/C,N=Math.exp(-b*b/2);x.push(N),P===0?B+=N:P<y&&(B+=2*N)}for(let P=0;P<x.length;P++)x[P]=x[P]/B;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=x,_.latitudinal.value=d==="latitudinal",p&&(_.poleAxis.value=p);const{_lodMax:G}=this;_.dTheta.value=T,_.mipInt.value=G-s;const D=this._sizeLods[l],z=3*D*(l>G-rs?l-G+rs:0),O=4*(this._cubeSize-D);Lr(i,z,O,3*D,2*D),m.setRenderTarget(i),m.render(S,ko)}}function VT(o){const e=[],i=[],s=[];let l=o;const u=o-rs+1+I_.length;for(let d=0;d<u;d++){const p=Math.pow(2,l);e.push(p);let m=1/p;d>o-rs?m=I_[d-o+rs-1]:d===0&&(m=0),i.push(m);const h=1/(p-2),v=-h,S=1+h,_=[v,v,S,v,S,S,v,v,S,S,v,S],E=6,T=6,C=3,y=2,x=1,B=new Float32Array(C*T*E),G=new Float32Array(y*T*E),D=new Float32Array(x*T*E);for(let O=0;O<E;O++){const P=O%3*2/3-1,b=O>2?0:-1,N=[P,b,0,P+2/3,b,0,P+2/3,b+1,0,P,b,0,P+2/3,b+1,0,P,b+1,0];B.set(N,C*T*O),G.set(_,y*T*O);const W=[O,O,O,O,O,O];D.set(W,x*T*O)}const z=new jn;z.setAttribute("position",new Xi(B,C)),z.setAttribute("uv",new Xi(G,y)),z.setAttribute("faceIndex",new Xi(D,x)),s.push(new qi(z,null)),l>rs&&l--}return{lodMeshes:s,sizeLods:e,sigmas:i}}function B_(o,e,i){const s=new ki(o,e,i);return s.texture.mapping=$c,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Lr(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function kT(o,e,i){return new Yi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:HT,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ya,depthTest:!1,depthWrite:!1})}function XT(o,e,i){const s=new Float32Array(Ps),l=new $(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ya,depthTest:!1,depthWrite:!1})}function H_(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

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
		`,blending:ya,depthTest:!1,depthWrite:!1})}function G_(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ya,depthTest:!1,depthWrite:!1})}function tu(){return`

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
	`}class Bv extends ki{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Nv(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Vr(5,5,5),u=new Yi({name:"CubemapFromEquirect",uniforms:Hr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Yn,blending:ya});u.uniforms.tEquirect.value=i;const d=new qi(l,u),p=i.minFilter;return i.minFilter===Is&&(i.minFilter=On),new Zy(1,10,this).update(e,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,s,l);e.setRenderTarget(u)}}function WT(o){let e=new WeakMap,i=new WeakMap,s=null;function l(_,E=!1){return _==null?null:E?d(_):u(_)}function u(_){if(_&&_.isTexture){const E=_.mapping;if(E===hd||E===pd)if(e.has(_)){const T=e.get(_).texture;return p(T,_.mapping)}else{const T=_.image;if(T&&T.height>0){const C=new Bv(T.height);return C.fromEquirectangularTexture(o,_),e.set(_,C),_.addEventListener("dispose",h),p(C.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture){const E=_.mapping,T=E===hd||E===pd,C=E===Fs||E===Fr;if(T||C){let y=i.get(_);const x=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==x)return s===null&&(s=new F_(o)),y=T?s.fromEquirectangular(_,y):s.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),y.texture;if(y!==void 0)return y.texture;{const B=_.image;return T&&B&&B.height>0||C&&B&&m(B)?(s===null&&(s=new F_(o)),y=T?s.fromEquirectangular(_):s.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,i.set(_,y),_.addEventListener("dispose",v),y.texture):null}}}return _}function p(_,E){return E===hd?_.mapping=Fs:E===pd&&(_.mapping=Fr),_}function m(_){let E=0;const T=6;for(let C=0;C<T;C++)_[C]!==void 0&&E++;return E===T}function h(_){const E=_.target;E.removeEventListener("dispose",h);const T=e.get(E);T!==void 0&&(e.delete(E),T.dispose())}function v(_){const E=_.target;E.removeEventListener("dispose",v);const T=i.get(E);T!==void 0&&(i.delete(E),T.dispose())}function S(){e=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:S}}function qT(o){const e={};function i(s){if(e[s]!==void 0)return e[s];const l=o.getExtension(s);return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Pr("WebGLRenderer: "+s+" extension not supported."),l}}}function YT(o,e,i,s){const l={},u=new WeakMap;function d(S){const _=S.target;_.index!==null&&e.remove(_.index);for(const T in _.attributes)e.remove(_.attributes[T]);_.removeEventListener("dispose",d),delete l[_.id];const E=u.get(_);E&&(e.remove(E),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function p(S,_){return l[_.id]===!0||(_.addEventListener("dispose",d),l[_.id]=!0,i.memory.geometries++),_}function m(S){const _=S.attributes;for(const E in _)e.update(_[E],o.ARRAY_BUFFER)}function h(S){const _=[],E=S.index,T=S.attributes.position;let C=0;if(T===void 0)return;if(E!==null){const B=E.array;C=E.version;for(let G=0,D=B.length;G<D;G+=3){const z=B[G+0],O=B[G+1],P=B[G+2];_.push(z,O,O,P,P,z)}}else{const B=T.array;C=T.version;for(let G=0,D=B.length/3-1;G<D;G+=3){const z=G+0,O=G+1,P=G+2;_.push(z,O,O,P,P,z)}}const y=new(T.count>=65535?wv:Rv)(_,1);y.version=C;const x=u.get(S);x&&e.remove(x),u.set(S,y)}function v(S){const _=u.get(S);if(_){const E=S.index;E!==null&&_.version<E.version&&h(S)}else h(S);return u.get(S)}return{get:p,update:m,getWireframeAttribute:v}}function jT(o,e,i){let s;function l(S){s=S}let u,d;function p(S){u=S.type,d=S.bytesPerElement}function m(S,_){o.drawElements(s,_,u,S*d),i.update(_,s,1)}function h(S,_,E){E!==0&&(o.drawElementsInstanced(s,_,u,S*d,E),i.update(_,s,E))}function v(S,_,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,u,S,0,E);let C=0;for(let y=0;y<E;y++)C+=_[y];i.update(C,s,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=h,this.renderMultiDraw=v}function ZT(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(u/3);break;case o.LINES:i.lines+=p*(u/2);break;case o.LINE_STRIP:i.lines+=p*(u-1);break;case o.LINE_LOOP:i.lines+=p*u;break;case o.POINTS:i.points+=p*u;break;default:bt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function KT(o,e,i){const s=new WeakMap,l=new $t;function u(d,p,m){const h=d.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,S=v!==void 0?v.length:0;let _=s.get(p);if(_===void 0||_.count!==S){let W=function(){b.dispose(),s.delete(p),p.removeEventListener("dispose",W)};var E=W;_!==void 0&&_.texture.dispose();const T=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,y=p.morphAttributes.color!==void 0,x=p.morphAttributes.position||[],B=p.morphAttributes.normal||[],G=p.morphAttributes.color||[];let D=0;T===!0&&(D=1),C===!0&&(D=2),y===!0&&(D=3);let z=p.attributes.position.count*D,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const P=new Float32Array(z*O*4*S),b=new bv(P,z,O,S);b.type=Hi,b.needsUpdate=!0;const N=D*4;for(let V=0;V<S;V++){const Q=x[V],pe=B[V],ve=G[V],J=z*O*4*V;for(let I=0;I<Q.count;I++){const H=I*N;T===!0&&(l.fromBufferAttribute(Q,I),P[J+H+0]=l.x,P[J+H+1]=l.y,P[J+H+2]=l.z,P[J+H+3]=0),C===!0&&(l.fromBufferAttribute(pe,I),P[J+H+4]=l.x,P[J+H+5]=l.y,P[J+H+6]=l.z,P[J+H+7]=0),y===!0&&(l.fromBufferAttribute(ve,I),P[J+H+8]=l.x,P[J+H+9]=l.y,P[J+H+10]=l.z,P[J+H+11]=ve.itemSize===4?l.w:1)}}_={count:S,texture:b,size:new Et(z,O)},s.set(p,_),p.addEventListener("dispose",W)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let y=0;y<h.length;y++)T+=h[y];const C=p.morphTargetsRelative?1:1-T;m.getUniforms().setValue(o,"morphTargetBaseInfluence",C),m.getUniforms().setValue(o,"morphTargetInfluences",h)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:u}}function QT(o,e,i,s,l){let u=new WeakMap;function d(h){const v=l.render.frame,S=h.geometry,_=e.get(h,S);if(u.get(_)!==v&&(e.update(_),u.set(_,v)),h.isInstancedMesh&&(h.hasEventListener("dispose",m)===!1&&h.addEventListener("dispose",m),u.get(h)!==v&&(i.update(h.instanceMatrix,o.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,o.ARRAY_BUFFER),u.set(h,v))),h.isSkinnedMesh){const E=h.skeleton;u.get(E)!==v&&(E.update(),u.set(E,v))}return _}function p(){u=new WeakMap}function m(h){const v=h.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:d,dispose:p}}const JT={[lv]:"LINEAR_TONE_MAPPING",[cv]:"REINHARD_TONE_MAPPING",[uv]:"CINEON_TONE_MAPPING",[fv]:"ACES_FILMIC_TONE_MAPPING",[hv]:"AGX_TONE_MAPPING",[pv]:"NEUTRAL_TONE_MAPPING",[dv]:"CUSTOM_TONE_MAPPING"};function $T(o,e,i,s,l,u){const d=new ki(e,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,depthTexture:l?new Br(e,i):void 0}),p=new ki(e,i,{type:ba,depthBuffer:!1,stencilBuffer:!1}),m=new jn;m.setAttribute("position",new Fn([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Fn([0,2,0,0,2,0],2));const h=new Hy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new qi(m,h),S=new ap(-1,1,1,-1,0,1);let _=null,E=null,T=!1,C,y=null,x=[],B=!1;this.setSize=function(G,D){d.setSize(G,D),p.setSize(G,D);for(let z=0;z<x.length;z++){const O=x[z];O.setSize&&O.setSize(G,D)}},this.setEffects=function(G){x=G,B=x.length>0&&x[0].isRenderPass===!0;const D=d.width,z=d.height;for(let O=0;O<x.length;O++){const P=x[O];P.setSize&&P.setSize(D,z)}},this.begin=function(G,D){if(T||G.toneMapping===Vi&&x.length===0)return!1;if(y=D,D!==null){const z=D.width,O=D.height;(d.width!==z||d.height!==O)&&this.setSize(z,O)}return B===!1&&G.setRenderTarget(d),C=G.toneMapping,G.toneMapping=Vi,!0},this.hasRenderPass=function(){return B},this.end=function(G,D){G.toneMapping=C,T=!0;let z=d,O=p;for(let P=0;P<x.length;P++){const b=x[P];if(b.enabled!==!1&&(b.render(G,O,z,D),b.needsSwap!==!1)){const N=z;z=O,O=N}}if(_!==G.outputColorSpace||E!==G.toneMapping){_=G.outputColorSpace,E=G.toneMapping,h.defines={},Mt.getTransfer(_)===zt&&(h.defines.SRGB_TRANSFER="");const P=JT[E];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=z.texture,G.setRenderTarget(y),G.render(v,S),y=null,T=!1},this.isCompositing=function(){return T},this.dispose=function(){d.depthTexture&&d.depthTexture.dispose(),d.dispose(),p.dispose(),m.dispose(),h.dispose()}}const Hv=new zn,Hh=new Br(1,1),Gv=new bv,Vv=new my,kv=new Nv,V_=[],k_=[],X_=new Float32Array(16),W_=new Float32Array(9),q_=new Float32Array(4);function kr(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=V_[l];if(u===void 0&&(u=new Float32Array(l),V_[l]=u),e!==0){s.toArray(u,0);for(let d=1,p=0;d!==e;++d)p+=i,o[d].toArray(u,p)}return u}function xn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Sn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function nu(o,e){let i=k_[e];i===void 0&&(i=new Int32Array(e),k_[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function e1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function t1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2fv(this.addr,e),Sn(i,e)}}function n1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xn(i,e))return;o.uniform3fv(this.addr,e),Sn(i,e)}}function i1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4fv(this.addr,e),Sn(i,e)}}function a1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,s))return;q_.set(s),o.uniformMatrix2fv(this.addr,!1,q_),Sn(i,s)}}function s1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,s))return;W_.set(s),o.uniformMatrix3fv(this.addr,!1,W_),Sn(i,s)}}function r1(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(xn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(i,e)}else{if(xn(i,s))return;X_.set(s),o.uniformMatrix4fv(this.addr,!1,X_),Sn(i,s)}}function o1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function l1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2iv(this.addr,e),Sn(i,e)}}function c1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3iv(this.addr,e),Sn(i,e)}}function u1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4iv(this.addr,e),Sn(i,e)}}function f1(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function d1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xn(i,e))return;o.uniform2uiv(this.addr,e),Sn(i,e)}}function h1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xn(i,e))return;o.uniform3uiv(this.addr,e),Sn(i,e)}}function p1(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xn(i,e))return;o.uniform4uiv(this.addr,e),Sn(i,e)}}function m1(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Hh.compareFunction=i.isReversedDepthBuffer()?Qh:Kh,u=Hh):u=Hv,i.setTexture2D(e||u,l)}function g1(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Vv,l)}function _1(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||kv,l)}function v1(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Gv,l)}function x1(o){switch(o){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return a1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return l1;case 35668:case 35672:return c1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return d1;case 36295:return h1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}function S1(o,e){o.uniform1fv(this.addr,e)}function M1(o,e){const i=kr(e,this.size,2);o.uniform2fv(this.addr,i)}function y1(o,e){const i=kr(e,this.size,3);o.uniform3fv(this.addr,i)}function E1(o,e){const i=kr(e,this.size,4);o.uniform4fv(this.addr,i)}function b1(o,e){const i=kr(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function T1(o,e){const i=kr(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function A1(o,e){const i=kr(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function R1(o,e){o.uniform1iv(this.addr,e)}function w1(o,e){o.uniform2iv(this.addr,e)}function C1(o,e){o.uniform3iv(this.addr,e)}function D1(o,e){o.uniform4iv(this.addr,e)}function U1(o,e){o.uniform1uiv(this.addr,e)}function N1(o,e){o.uniform2uiv(this.addr,e)}function L1(o,e){o.uniform3uiv(this.addr,e)}function O1(o,e){o.uniform4uiv(this.addr,e)}function P1(o,e,i){const s=this.cache,l=e.length,u=nu(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=Hh:d=Hv;for(let p=0;p!==l;++p)i.setTexture2D(e[p]||d,u[p])}function I1(o,e,i){const s=this.cache,l=e.length,u=nu(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(e[d]||Vv,u[d])}function z1(o,e,i){const s=this.cache,l=e.length,u=nu(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let d=0;d!==l;++d)i.setTextureCube(e[d]||kv,u[d])}function F1(o,e,i){const s=this.cache,l=e.length,u=nu(i,l);xn(s,u)||(o.uniform1iv(this.addr,u),Sn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(e[d]||Gv,u[d])}function B1(o){switch(o){case 5126:return S1;case 35664:return M1;case 35665:return y1;case 35666:return E1;case 35674:return b1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return w1;case 35668:case 35672:return C1;case 35669:case 35673:return D1;case 5125:return U1;case 36294:return N1;case 36295:return L1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return F1}}class H1{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=x1(i.type)}}class G1{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=B1(i.type)}}class V1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const p=l[u];p.setValue(e,i[p.id],s)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function Y_(o,e){o.seq.push(e),o.map[e.id]=e}function k1(o,e,i){const s=o.name,l=s.length;for(qd.lastIndex=0;;){const u=qd.exec(s),d=qd.lastIndex;let p=u[1];const m=u[2]==="]",h=u[3];if(m&&(p=p|0),h===void 0||h==="["&&d+2===l){Y_(i,h===void 0?new H1(p,o,e):new G1(p,o,e));break}else{let S=i.map[p];S===void 0&&(S=new V1(p),Y_(i,S)),i=S}}}class kc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const p=e.getActiveUniform(i,d),m=e.getUniformLocation(i,p.name);k1(p,m,this)}const l=[],u=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,d=i.length;u!==d;++u){const p=i[u],m=s[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const d=e[l];d.id in i&&s.push(d)}return s}}function j_(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const X1=37297;let W1=0;function q1(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let d=l;d<u;d++){const p=d+1;s.push(`${p===e?">":" "} ${p}: ${i[d]}`)}return s.join(`
`)}const Z_=new st;function Y1(o){Mt._getMatrix(Z_,Mt.workingColorSpace,o);const e=`mat3( ${Z_.elements.map(i=>i.toFixed(4))} )`;switch(Mt.getTransfer(o)){case jc:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function K_(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+q1(o.getShaderSource(e),p)}else return u}function j1(o,e){const i=Y1(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}const Z1={[lv]:"Linear",[cv]:"Reinhard",[uv]:"Cineon",[fv]:"ACESFilmic",[hv]:"AgX",[pv]:"Neutral",[dv]:"Custom"};function K1(o,e){const i=Z1[e];return i===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zc=new $;function Q1(){Mt.getLuminanceCoefficients(zc);const o=zc.x.toFixed(4),e=zc.y.toFixed(4),i=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function $1(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function eA(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),d=u.name;let p=1;u.type===o.FLOAT_MAT2&&(p=2),u.type===o.FLOAT_MAT3&&(p=3),u.type===o.FLOAT_MAT4&&(p=4),i[d]={type:u.type,location:o.getAttribLocation(e,d),locationSize:p}}return i}function Yo(o){return o!==""}function Q_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function J_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(o){return o.replace(tA,iA)}const nA=new Map;function iA(o,e){let i=ut[e];if(i===void 0){const s=nA.get(e);if(s!==void 0)i=ut[s],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Gh(i)}const aA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $_(o){return o.replace(aA,sA)}function sA(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function ev(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const rA={[Fc]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function oA(o){return rA[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lA={[Fs]:"ENVMAP_TYPE_CUBE",[Fr]:"ENVMAP_TYPE_CUBE",[$c]:"ENVMAP_TYPE_CUBE_UV"};function cA(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":lA[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const uA={[Fr]:"ENVMAP_MODE_REFRACTION"};function fA(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":uA[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dA={[ov]:"ENVMAP_BLENDING_MULTIPLY",[jM]:"ENVMAP_BLENDING_MIX",[ZM]:"ENVMAP_BLENDING_ADD"};function hA(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":dA[o.combine]||"ENVMAP_BLENDING_NONE"}function pA(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function mA(o,e,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,p=i.fragmentShader;const m=oA(i),h=cA(i),v=fA(i),S=hA(i),_=pA(i),E=J1(i),T=$1(u),C=l.createProgram();let y,x,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Yo).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Yo).join(`
`),x.length>0&&(x+=`
`)):(y=[ev(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),x=[ev(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+v:"",i.envMap?"#define "+S:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Vi?"#define TONE_MAPPING":"",i.toneMapping!==Vi?ut.tonemapping_pars_fragment:"",i.toneMapping!==Vi?K1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,j1("linearToOutputTexel",i.outputColorSpace),Q1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Yo).join(`
`)),d=Gh(d),d=Q_(d,i),d=J_(d,i),p=Gh(p),p=Q_(p,i),p=J_(p,i),d=$_(d),p=$_(p),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,y=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===r_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===r_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const G=B+y+d,D=B+x+p,z=j_(l,l.VERTEX_SHADER,G),O=j_(l,l.FRAGMENT_SHADER,D);l.attachShader(C,z),l.attachShader(C,O),i.index0AttributeName!==void 0?l.bindAttribLocation(C,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function P(V){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(C)||"",pe=l.getShaderInfoLog(z)||"",ve=l.getShaderInfoLog(O)||"",J=Q.trim(),I=pe.trim(),H=ve.trim();let ne=!0,ge=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(ne=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,C,z,O);else{const be=K_(l,z,"vertex"),L=K_(l,O,"fragment");bt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+J+`
`+be+`
`+L)}else J!==""?tt("WebGLProgram: Program Info Log:",J):(I===""||H==="")&&(ge=!1);ge&&(V.diagnostics={runnable:ne,programLog:J,vertexShader:{log:I,prefix:y},fragmentShader:{log:H,prefix:x}})}l.deleteShader(z),l.deleteShader(O),b=new kc(l,C),N=eA(l,C)}let b;this.getUniforms=function(){return b===void 0&&P(this),b};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=l.getProgramParameter(C,X1)),W},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=z,this.fragmentShader=O,this}let gA=0;class _A{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,i,s){const l=this._getShaderCacheForMaterial(e);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new vA(e),i.set(e,s)),s}}class vA{constructor(e){this.id=gA++,this.code=e,this.usedTimes=0}}function xA(o){return o===Bs||o===Wc||o===qc}function SA(o,e,i,s,l,u){const d=new Tv,p=new _A,m=new Set,h=[],v=new Map,S=s.logarithmicDepthBuffer;let _=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(b){return m.add(b),b===0?"uv":`uv${b}`}function C(b,N,W,V,Q,pe){const ve=V.fog,J=Q.geometry,I=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ne=e.get(b.envMap||I,H),ge=ne&&ne.mapping===$c?ne.image.height:null,be=E[b.type];b.precision!==null&&(_=s.getMaxPrecision(b.precision),_!==b.precision&&tt("WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const L=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Z=L!==void 0?L.length:0;let Ee=0;J.morphAttributes.position!==void 0&&(Ee=1),J.morphAttributes.normal!==void 0&&(Ee=2),J.morphAttributes.color!==void 0&&(Ee=3);let we,Ie,se,Se;if(be){const Ve=Bi[be];we=Ve.vertexShader,Ie=Ve.fragmentShader}else{we=b.vertexShader,Ie=b.fragmentShader;const Ve=p.getVertexShaderStage(b),jt=p.getFragmentShaderStage(b);p.update(b,Ve,jt),se=Ve.id,Se=jt.id}const ye=o.getRenderTarget(),He=o.state.buffers.depth.getReversed(),nt=Q.isInstancedMesh===!0,Ke=Q.isBatchedMesh===!0,Wt=!!b.map,ft=!!b.matcap,vt=!!ne,xt=!!b.aoMap,dt=!!b.lightMap,en=!!b.bumpMap&&b.wireframe===!1,tn=!!b.normalMap,nn=!!b.displacementMap,on=!!b.emissiveMap,Xt=!!b.metalnessMap,an=!!b.roughnessMap,Y=b.anisotropy>0,Ft=b.clearcoat>0,wt=b.dispersion>0,U=b.iridescence>0,M=b.sheen>0,K=b.transmission>0,re=Y&&!!b.anisotropyMap,fe=Ft&&!!b.clearcoatMap,Te=Ft&&!!b.clearcoatNormalMap,De=Ft&&!!b.clearcoatRoughnessMap,ue=U&&!!b.iridescenceMap,de=U&&!!b.iridescenceThicknessMap,Re=M&&!!b.sheenColorMap,Fe=M&&!!b.sheenRoughnessMap,Le=!!b.specularMap,Ue=!!b.specularColorMap,Ze=!!b.specularIntensityMap,Qe=K&&!!b.transmissionMap,it=K&&!!b.thicknessMap,X=!!b.gradientMap,Ae=!!b.alphaMap,me=b.alphaTest>0,Ce=!!b.alphaHash,ze=!!b.extensions;let Me=Vi;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Me=o.toneMapping);const qe={shaderID:be,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:Ie,defines:b.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:Ke,batchingColor:Ke&&Q._colorsTexture!==null,instancing:nt,instancingColor:nt&&Q.instanceColor!==null,instancingMorph:nt&&Q.morphTexture!==null,outputColorSpace:ye===null?o.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Wt,matcap:ft,envMap:vt,envMapMode:vt&&ne.mapping,envMapCubeUVHeight:ge,aoMap:xt,lightMap:dt,bumpMap:en,normalMap:tn,displacementMap:nn,emissiveMap:on,normalMapObjectSpace:tn&&b.normalMapType===JM,normalMapTangentSpace:tn&&b.normalMapType===zh,packedNormalMap:tn&&b.normalMapType===zh&&xA(b.normalMap.format),metalnessMap:Xt,roughnessMap:an,anisotropy:Y,anisotropyMap:re,clearcoat:Ft,clearcoatMap:fe,clearcoatNormalMap:Te,clearcoatRoughnessMap:De,dispersion:wt,iridescence:U,iridescenceMap:ue,iridescenceThicknessMap:de,sheen:M,sheenColorMap:Re,sheenRoughnessMap:Fe,specularMap:Le,specularColorMap:Ue,specularIntensityMap:Ze,transmission:K,transmissionMap:Qe,thicknessMap:it,gradientMap:X,opaque:b.transparent===!1&&b.blending===Or&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:me,alphaHash:Ce,combine:b.combine,mapUv:Wt&&T(b.map.channel),aoMapUv:xt&&T(b.aoMap.channel),lightMapUv:dt&&T(b.lightMap.channel),bumpMapUv:en&&T(b.bumpMap.channel),normalMapUv:tn&&T(b.normalMap.channel),displacementMapUv:nn&&T(b.displacementMap.channel),emissiveMapUv:on&&T(b.emissiveMap.channel),metalnessMapUv:Xt&&T(b.metalnessMap.channel),roughnessMapUv:an&&T(b.roughnessMap.channel),anisotropyMapUv:re&&T(b.anisotropyMap.channel),clearcoatMapUv:fe&&T(b.clearcoatMap.channel),clearcoatNormalMapUv:Te&&T(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&T(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&T(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&T(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&T(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&T(b.sheenRoughnessMap.channel),specularMapUv:Le&&T(b.specularMap.channel),specularColorMapUv:Ue&&T(b.specularColorMap.channel),specularIntensityMapUv:Ze&&T(b.specularIntensityMap.channel),transmissionMapUv:Qe&&T(b.transmissionMap.channel),thicknessMapUv:it&&T(b.thicknessMap.channel),alphaMapUv:Ae&&T(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(tn||Y),vertexNormals:!!J.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!J.attributes.uv&&(Wt||Ae),fog:!!ve,useFog:b.fog===!0,fogExp2:!!ve&&ve.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||J.attributes.normal===void 0&&tn===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:He,skinning:Q.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Ee,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:pe.length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:b.dithering,shadowMapEnabled:o.shadowMap.enabled&&W.length>0,shadowMapType:o.shadowMap.type,toneMapping:Me,decodeVideoTexture:Wt&&b.map.isVideoTexture===!0&&Mt.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:on&&b.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xa,flipSided:b.side===Yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qe.vertexUv1s=m.has(1),qe.vertexUv2s=m.has(2),qe.vertexUv3s=m.has(3),m.clear(),qe}function y(b){const N=[];if(b.shaderID?N.push(b.shaderID):(N.push(b.customVertexShaderID),N.push(b.customFragmentShaderID)),b.defines!==void 0)for(const W in b.defines)N.push(W),N.push(b.defines[W]);return b.isRawShaderMaterial===!1&&(x(N,b),B(N,b),N.push(o.outputColorSpace)),N.push(b.customProgramCacheKey),N.join()}function x(b,N){b.push(N.precision),b.push(N.outputColorSpace),b.push(N.envMapMode),b.push(N.envMapCubeUVHeight),b.push(N.mapUv),b.push(N.alphaMapUv),b.push(N.lightMapUv),b.push(N.aoMapUv),b.push(N.bumpMapUv),b.push(N.normalMapUv),b.push(N.displacementMapUv),b.push(N.emissiveMapUv),b.push(N.metalnessMapUv),b.push(N.roughnessMapUv),b.push(N.anisotropyMapUv),b.push(N.clearcoatMapUv),b.push(N.clearcoatNormalMapUv),b.push(N.clearcoatRoughnessMapUv),b.push(N.iridescenceMapUv),b.push(N.iridescenceThicknessMapUv),b.push(N.sheenColorMapUv),b.push(N.sheenRoughnessMapUv),b.push(N.specularMapUv),b.push(N.specularColorMapUv),b.push(N.specularIntensityMapUv),b.push(N.transmissionMapUv),b.push(N.thicknessMapUv),b.push(N.combine),b.push(N.fogExp2),b.push(N.sizeAttenuation),b.push(N.morphTargetsCount),b.push(N.morphAttributeCount),b.push(N.numDirLights),b.push(N.numPointLights),b.push(N.numSpotLights),b.push(N.numSpotLightMaps),b.push(N.numHemiLights),b.push(N.numRectAreaLights),b.push(N.numDirLightShadows),b.push(N.numPointLightShadows),b.push(N.numSpotLightShadows),b.push(N.numSpotLightShadowsWithMaps),b.push(N.numLightProbes),b.push(N.shadowMapType),b.push(N.toneMapping),b.push(N.numClippingPlanes),b.push(N.numClipIntersection),b.push(N.depthPacking)}function B(b,N){d.disableAll(),N.instancing&&d.enable(0),N.instancingColor&&d.enable(1),N.instancingMorph&&d.enable(2),N.matcap&&d.enable(3),N.envMap&&d.enable(4),N.normalMapObjectSpace&&d.enable(5),N.normalMapTangentSpace&&d.enable(6),N.clearcoat&&d.enable(7),N.iridescence&&d.enable(8),N.alphaTest&&d.enable(9),N.vertexColors&&d.enable(10),N.vertexAlphas&&d.enable(11),N.vertexUv1s&&d.enable(12),N.vertexUv2s&&d.enable(13),N.vertexUv3s&&d.enable(14),N.vertexTangents&&d.enable(15),N.anisotropy&&d.enable(16),N.alphaHash&&d.enable(17),N.batching&&d.enable(18),N.dispersion&&d.enable(19),N.batchingColor&&d.enable(20),N.gradientMap&&d.enable(21),N.packedNormalMap&&d.enable(22),N.vertexNormals&&d.enable(23),b.push(d.mask),d.disableAll(),N.fog&&d.enable(0),N.useFog&&d.enable(1),N.flatShading&&d.enable(2),N.logarithmicDepthBuffer&&d.enable(3),N.reversedDepthBuffer&&d.enable(4),N.skinning&&d.enable(5),N.morphTargets&&d.enable(6),N.morphNormals&&d.enable(7),N.morphColors&&d.enable(8),N.premultipliedAlpha&&d.enable(9),N.shadowMapEnabled&&d.enable(10),N.doubleSided&&d.enable(11),N.flipSided&&d.enable(12),N.useDepthPacking&&d.enable(13),N.dithering&&d.enable(14),N.transmission&&d.enable(15),N.sheen&&d.enable(16),N.opaque&&d.enable(17),N.pointsUvs&&d.enable(18),N.decodeVideoTexture&&d.enable(19),N.decodeVideoTextureEmissive&&d.enable(20),N.alphaToCoverage&&d.enable(21),N.numLightProbeGrids>0&&d.enable(22),N.hasPositionAttribute&&d.enable(23),b.push(d.mask)}function G(b){const N=E[b.type];let W;if(N){const V=Bi[N];W=zy.clone(V.uniforms)}else W=b.uniforms;return W}function D(b,N){let W=v.get(N);return W!==void 0?++W.usedTimes:(W=new mA(o,N,b,l),h.push(W),v.set(N,W)),W}function z(b){if(--b.usedTimes===0){const N=h.indexOf(b);h[N]=h[h.length-1],h.pop(),v.delete(b.cacheKey),b.destroy()}}function O(b){p.remove(b)}function P(){p.dispose()}return{getParameters:C,getProgramCacheKey:y,getUniforms:G,acquireProgram:D,releaseProgram:z,releaseShaderCache:O,programs:h,dispose:P}}function MA(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function s(d){o.delete(d)}function l(d,p,m){o.get(d)[p]=m}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function yA(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function tv(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function nv(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function d(_){let E=0;return _.isInstancedMesh&&(E+=2),_.isSkinnedMesh&&(E+=1),E}function p(_,E,T,C,y,x){let B=o[e];return B===void 0?(B={id:_.id,object:_,geometry:E,material:T,materialVariant:d(_),groupOrder:C,renderOrder:_.renderOrder,z:y,group:x},o[e]=B):(B.id=_.id,B.object=_,B.geometry=E,B.material=T,B.materialVariant=d(_),B.groupOrder=C,B.renderOrder=_.renderOrder,B.z=y,B.group=x),e++,B}function m(_,E,T,C,y,x){const B=p(_,E,T,C,y,x);T.transmission>0?s.push(B):T.transparent===!0?l.push(B):i.push(B)}function h(_,E,T,C,y,x){const B=p(_,E,T,C,y,x);T.transmission>0?s.unshift(B):T.transparent===!0?l.unshift(B):i.unshift(B)}function v(_,E,T){i.length>1&&i.sort(_||yA),s.length>1&&s.sort(E||tv),l.length>1&&l.sort(E||tv),T&&(i.reverse(),s.reverse(),l.reverse())}function S(){for(let _=e,E=o.length;_<E;_++){const T=o[_];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:m,unshift:h,finish:S,sort:v}}function EA(){let o=new WeakMap;function e(s,l){const u=o.get(s);let d;return u===void 0?(d=new nv,o.set(s,[d])):l>=u.length?(d=new nv,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function bA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new $,color:new ct};break;case"SpotLight":i={position:new $,direction:new $,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new ct,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":i={color:new ct,position:new $,halfWidth:new $,halfHeight:new $};break}return o[e.id]=i,i}}}function TA(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let AA=0;function RA(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function wA(o){const e=new bA,i=TA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new $);const l=new $,u=new Jt,d=new Jt;function p(h){let v=0,S=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let E=0,T=0,C=0,y=0,x=0,B=0,G=0,D=0,z=0,O=0,P=0;h.sort(RA);for(let N=0,W=h.length;N<W;N++){const V=h[N],Q=V.color,pe=V.intensity,ve=V.distance;let J=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Bs?J=V.shadow.map.texture:J=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)v+=Q.r*pe,S+=Q.g*pe,_+=Q.b*pe;else if(V.isLightProbe){for(let I=0;I<9;I++)s.probe[I].addScaledVector(V.sh.coefficients[I],pe);P++}else if(V.isDirectionalLight){const I=e.get(V);if(I.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const H=V.shadow,ne=i.get(V);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,s.directionalShadow[E]=ne,s.directionalShadowMap[E]=J,s.directionalShadowMatrix[E]=V.shadow.matrix,B++}s.directional[E]=I,E++}else if(V.isSpotLight){const I=e.get(V);I.position.setFromMatrixPosition(V.matrixWorld),I.color.copy(Q).multiplyScalar(pe),I.distance=ve,I.coneCos=Math.cos(V.angle),I.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),I.decay=V.decay,s.spot[C]=I;const H=V.shadow;if(V.map&&(s.spotLightMap[z]=V.map,z++,H.updateMatrices(V),V.castShadow&&O++),s.spotLightMatrix[C]=H.matrix,V.castShadow){const ne=i.get(V);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,s.spotShadow[C]=ne,s.spotShadowMap[C]=J,D++}C++}else if(V.isRectAreaLight){const I=e.get(V);I.color.copy(Q).multiplyScalar(pe),I.halfWidth.set(V.width*.5,0,0),I.halfHeight.set(0,V.height*.5,0),s.rectArea[y]=I,y++}else if(V.isPointLight){const I=e.get(V);if(I.color.copy(V.color).multiplyScalar(V.intensity),I.distance=V.distance,I.decay=V.decay,V.castShadow){const H=V.shadow,ne=i.get(V);ne.shadowIntensity=H.intensity,ne.shadowBias=H.bias,ne.shadowNormalBias=H.normalBias,ne.shadowRadius=H.radius,ne.shadowMapSize=H.mapSize,ne.shadowCameraNear=H.camera.near,ne.shadowCameraFar=H.camera.far,s.pointShadow[T]=ne,s.pointShadowMap[T]=J,s.pointShadowMatrix[T]=V.shadow.matrix,G++}s.point[T]=I,T++}else if(V.isHemisphereLight){const I=e.get(V);I.skyColor.copy(V.color).multiplyScalar(pe),I.groundColor.copy(V.groundColor).multiplyScalar(pe),s.hemi[x]=I,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=S,s.ambient[2]=_;const b=s.hash;(b.directionalLength!==E||b.pointLength!==T||b.spotLength!==C||b.rectAreaLength!==y||b.hemiLength!==x||b.numDirectionalShadows!==B||b.numPointShadows!==G||b.numSpotShadows!==D||b.numSpotMaps!==z||b.numLightProbes!==P)&&(s.directional.length=E,s.spot.length=C,s.rectArea.length=y,s.point.length=T,s.hemi.length=x,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=G,s.pointShadowMap.length=G,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=G,s.spotLightMatrix.length=D+z-O,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=P,b.directionalLength=E,b.pointLength=T,b.spotLength=C,b.rectAreaLength=y,b.hemiLength=x,b.numDirectionalShadows=B,b.numPointShadows=G,b.numSpotShadows=D,b.numSpotMaps=z,b.numLightProbes=P,s.version=AA++)}function m(h,v){let S=0,_=0,E=0,T=0,C=0;const y=v.matrixWorldInverse;for(let x=0,B=h.length;x<B;x++){const G=h[x];if(G.isDirectionalLight){const D=s.directional[S];D.direction.setFromMatrixPosition(G.matrixWorld),l.setFromMatrixPosition(G.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),S++}else if(G.isSpotLight){const D=s.spot[E];D.position.setFromMatrixPosition(G.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(G.matrixWorld),l.setFromMatrixPosition(G.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(y),E++}else if(G.isRectAreaLight){const D=s.rectArea[T];D.position.setFromMatrixPosition(G.matrixWorld),D.position.applyMatrix4(y),d.identity(),u.copy(G.matrixWorld),u.premultiply(y),d.extractRotation(u),D.halfWidth.set(G.width*.5,0,0),D.halfHeight.set(0,G.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),T++}else if(G.isPointLight){const D=s.point[_];D.position.setFromMatrixPosition(G.matrixWorld),D.position.applyMatrix4(y),_++}else if(G.isHemisphereLight){const D=s.hemi[C];D.direction.setFromMatrixPosition(G.matrixWorld),D.direction.transformDirection(y),C++}}}return{setup:p,setupView:m,state:s}}function iv(o){const e=new wA(o),i=[],s=[],l=[];function u(_){S.camera=_,i.length=0,s.length=0,l.length=0}function d(_){i.push(_)}function p(_){s.push(_)}function m(_){l.push(_)}function h(){e.setup(i)}function v(_){e.setupView(i,_)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:S,setupLights:h,setupLightsView:v,pushLight:d,pushShadow:p,pushLightProbeGrid:m}}function CA(o){let e=new WeakMap;function i(l,u=0){const d=e.get(l);let p;return d===void 0?(p=new iv(o),e.set(l,[p])):u>=d.length?(p=new iv(o),d.push(p)):p=d[u],p}function s(){e=new WeakMap}return{get:i,dispose:s}}const DA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UA=`uniform sampler2D shadow_pass;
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
}`,NA=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],LA=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],av=new Jt,Xo=new $,Yd=new $;function OA(o,e,i){let s=new tp;const l=new Et,u=new Et,d=new $t,p=new Vy,m=new ky,h={},v=i.maxTextureSize,S={[os]:Yn,[Yn]:os,[xa]:xa},_=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:DA,fragmentShader:UA}),E=_.clone();E.defines.HORIZONTAL_PASS=1;const T=new jn;T.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new qi(T,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let x=this.type;this.render=function(O,P,b){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;this.type===CM&&(tt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Fc);const N=o.getRenderTarget(),W=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(ya),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const pe=x!==this.type;pe&&P.traverse(function(ve){ve.material&&(Array.isArray(ve.material)?ve.material.forEach(J=>J.needsUpdate=!0):ve.material.needsUpdate=!0)});for(let ve=0,J=O.length;ve<J;ve++){const I=O[ve],H=I.shadow;if(H===void 0){tt("WebGLShadowMap:",I,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const ne=H.getFrameExtents();l.multiply(ne),u.copy(H.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/ne.x),l.x=u.x*ne.x,H.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/ne.y),l.y=u.y*ne.y,H.mapSize.y=u.y));const ge=o.state.buffers.depth.getReversed();if(H.camera._reversedDepth=ge,H.map===null||pe===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Wo){if(I.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ki(l.x,l.y,{format:Bs,type:ba,minFilter:On,magFilter:On,generateMipmaps:!1}),H.map.texture.name=I.name+".shadowMap",H.map.depthTexture=new Br(l.x,l.y,Hi),H.map.depthTexture.name=I.name+".shadowMapDepth",H.map.depthTexture.format=Ta,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn}else I.isPointLight?(H.map=new Bv(l.x),H.map.depthTexture=new Py(l.x,Wi)):(H.map=new ki(l.x,l.y),H.map.depthTexture=new Br(l.x,l.y,Wi)),H.map.depthTexture.name=I.name+".shadowMap",H.map.depthTexture.format=Ta,this.type===Fc?(H.map.depthTexture.compareFunction=ge?Qh:Kh,H.map.depthTexture.minFilter=On,H.map.depthTexture.magFilter=On):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn);H.camera.updateProjectionMatrix()}const be=H.map.isWebGLCubeRenderTarget?6:1;for(let L=0;L<be;L++){if(H.map.isWebGLCubeRenderTarget)o.setRenderTarget(H.map,L),o.clear();else{L===0&&(o.setRenderTarget(H.map),o.clear());const Z=H.getViewport(L);d.set(u.x*Z.x,u.y*Z.y,u.x*Z.z,u.y*Z.w),Q.viewport(d)}if(I.isPointLight){const Z=H.camera,Ee=H.matrix,we=I.distance||Z.far;we!==Z.far&&(Z.far=we,Z.updateProjectionMatrix()),Xo.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Xo),Yd.copy(Z.position),Yd.add(NA[L]),Z.up.copy(LA[L]),Z.lookAt(Yd),Z.updateMatrixWorld(),Ee.makeTranslation(-Xo.x,-Xo.y,-Xo.z),av.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(av,Z.coordinateSystem,Z.reversedDepth)}else H.updateMatrices(I);s=H.getFrustum(),D(P,b,H.camera,I,this.type)}H.isPointLightShadow!==!0&&this.type===Wo&&B(H,b),H.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(N,W,V)};function B(O,P){const b=e.update(C);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,E.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,E.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new ki(l.x,l.y,{format:Bs,type:ba})),_.uniforms.shadow_pass.value=O.map.depthTexture,_.uniforms.resolution.value=O.mapSize,_.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(P,null,b,_,C,null),E.uniforms.shadow_pass.value=O.mapPass.texture,E.uniforms.resolution.value=O.mapSize,E.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(P,null,b,E,C,null)}function G(O,P,b,N){let W=null;const V=b.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(V!==void 0)W=V;else if(W=b.isPointLight===!0?m:p,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const Q=W.uuid,pe=P.uuid;let ve=h[Q];ve===void 0&&(ve={},h[Q]=ve);let J=ve[pe];J===void 0&&(J=W.clone(),ve[pe]=J,P.addEventListener("dispose",z)),W=J}if(W.visible=P.visible,W.wireframe=P.wireframe,N===Wo?W.side=P.shadowSide!==null?P.shadowSide:P.side:W.side=P.shadowSide!==null?P.shadowSide:S[P.side],W.alphaMap=P.alphaMap,W.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,W.map=P.map,W.clipShadows=P.clipShadows,W.clippingPlanes=P.clippingPlanes,W.clipIntersection=P.clipIntersection,W.displacementMap=P.displacementMap,W.displacementScale=P.displacementScale,W.displacementBias=P.displacementBias,W.wireframeLinewidth=P.wireframeLinewidth,W.linewidth=P.linewidth,b.isPointLight===!0&&W.isMeshDistanceMaterial===!0){const Q=o.properties.get(W);Q.light=b}return W}function D(O,P,b,N,W){if(O.visible===!1)return;if(O.layers.test(P.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&W===Wo)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,O.matrixWorld);const pe=e.update(O),ve=O.material;if(Array.isArray(ve)){const J=pe.groups;for(let I=0,H=J.length;I<H;I++){const ne=J[I],ge=ve[ne.materialIndex];if(ge&&ge.visible){const be=G(O,ge,N,W);O.onBeforeShadow(o,O,P,b,pe,be,ne),o.renderBufferDirect(b,null,pe,be,O,ne),O.onAfterShadow(o,O,P,b,pe,be,ne)}}}else if(ve.visible){const J=G(O,ve,N,W);O.onBeforeShadow(o,O,P,b,pe,J,null),o.renderBufferDirect(b,null,pe,J,O,null),O.onAfterShadow(o,O,P,b,pe,J,null)}}const Q=O.children;for(let pe=0,ve=Q.length;pe<ve;pe++)D(Q[pe],P,b,N,W)}function z(O){O.target.removeEventListener("dispose",z);for(const b in h){const N=h[b],W=O.target.uuid;W in N&&(N[W].dispose(),delete N[W])}}}function PA(o,e){function i(){let X=!1;const Ae=new $t;let me=null;const Ce=new $t(0,0,0,0);return{setMask:function(ze){me!==ze&&!X&&(o.colorMask(ze,ze,ze,ze),me=ze)},setLocked:function(ze){X=ze},setClear:function(ze,Me,qe,Ve,jt){jt===!0&&(ze*=Ve,Me*=Ve,qe*=Ve),Ae.set(ze,Me,qe,Ve),Ce.equals(Ae)===!1&&(o.clearColor(ze,Me,qe,Ve),Ce.copy(Ae))},reset:function(){X=!1,me=null,Ce.set(-1,0,0,0)}}}function s(){let X=!1,Ae=!1,me=null,Ce=null,ze=null;return{setReversed:function(Me){if(Ae!==Me){const qe=e.get("EXT_clip_control");Me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Ae=Me;const Ve=ze;ze=null,this.setClear(Ve)}},getReversed:function(){return Ae},setTest:function(Me){Me?ye(o.DEPTH_TEST):He(o.DEPTH_TEST)},setMask:function(Me){me!==Me&&!X&&(o.depthMask(Me),me=Me)},setFunc:function(Me){if(Ae&&(Me=ly[Me]),Ce!==Me){switch(Me){case Jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case eh:o.depthFunc(o.LESS);break;case zr:o.depthFunc(o.LEQUAL);break;case th:o.depthFunc(o.EQUAL);break;case nh:o.depthFunc(o.GEQUAL);break;case ih:o.depthFunc(o.GREATER);break;case ah:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ce=Me}},setLocked:function(Me){X=Me},setClear:function(Me){ze!==Me&&(ze=Me,Ae&&(Me=1-Me),o.clearDepth(Me))},reset:function(){X=!1,me=null,Ce=null,ze=null,Ae=!1}}}function l(){let X=!1,Ae=null,me=null,Ce=null,ze=null,Me=null,qe=null,Ve=null,jt=null;return{setTest:function(Ut){X||(Ut?ye(o.STENCIL_TEST):He(o.STENCIL_TEST))},setMask:function(Ut){Ae!==Ut&&!X&&(o.stencilMask(Ut),Ae=Ut)},setFunc:function(Ut,Zn,Kn){(me!==Ut||Ce!==Zn||ze!==Kn)&&(o.stencilFunc(Ut,Zn,Kn),me=Ut,Ce=Zn,ze=Kn)},setOp:function(Ut,Zn,Kn){(Me!==Ut||qe!==Zn||Ve!==Kn)&&(o.stencilOp(Ut,Zn,Kn),Me=Ut,qe=Zn,Ve=Kn)},setLocked:function(Ut){X=Ut},setClear:function(Ut){jt!==Ut&&(o.clearStencil(Ut),jt=Ut)},reset:function(){X=!1,Ae=null,me=null,Ce=null,ze=null,Me=null,qe=null,Ve=null,jt=null}}}const u=new i,d=new s,p=new l,m=new WeakMap,h=new WeakMap;let v={},S={},_={},E=new WeakMap,T=[],C=null,y=!1,x=null,B=null,G=null,D=null,z=null,O=null,P=null,b=new ct(0,0,0),N=0,W=!1,V=null,Q=null,pe=null,ve=null,J=null;const I=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ne=0;const ge=o.getParameter(o.VERSION);ge.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(ge)[1]),H=ne>=1):ge.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(ge)[1]),H=ne>=2);let be=null,L={};const Z=o.getParameter(o.SCISSOR_BOX),Ee=o.getParameter(o.VIEWPORT),we=new $t().fromArray(Z),Ie=new $t().fromArray(Ee);function se(X,Ae,me,Ce){const ze=new Uint8Array(4),Me=o.createTexture();o.bindTexture(X,Me),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let qe=0;qe<me;qe++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Ae,0,o.RGBA,1,1,Ce,0,o.RGBA,o.UNSIGNED_BYTE,ze):o.texImage2D(Ae+qe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,ze);return Me}const Se={};Se[o.TEXTURE_2D]=se(o.TEXTURE_2D,o.TEXTURE_2D,1),Se[o.TEXTURE_CUBE_MAP]=se(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[o.TEXTURE_2D_ARRAY]=se(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Se[o.TEXTURE_3D]=se(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),p.setClear(0),ye(o.DEPTH_TEST),d.setFunc(zr),en(!1),tn(e_),ye(o.CULL_FACE),xt(ya);function ye(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function He(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function nt(X,Ae){return _[X]!==Ae?(o.bindFramebuffer(X,Ae),_[X]=Ae,X===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Ae),X===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Ke(X,Ae){let me=T,Ce=!1;if(X){me=E.get(Ae),me===void 0&&(me=[],E.set(Ae,me));const ze=X.textures;if(me.length!==ze.length||me[0]!==o.COLOR_ATTACHMENT0){for(let Me=0,qe=ze.length;Me<qe;Me++)me[Me]=o.COLOR_ATTACHMENT0+Me;me.length=ze.length,Ce=!0}}else me[0]!==o.BACK&&(me[0]=o.BACK,Ce=!0);Ce&&o.drawBuffers(me)}function Wt(X){return C!==X?(o.useProgram(X),C=X,!0):!1}const ft={[Os]:o.FUNC_ADD,[UM]:o.FUNC_SUBTRACT,[NM]:o.FUNC_REVERSE_SUBTRACT};ft[LM]=o.MIN,ft[OM]=o.MAX;const vt={[PM]:o.ZERO,[IM]:o.ONE,[zM]:o.SRC_COLOR,[Kd]:o.SRC_ALPHA,[kM]:o.SRC_ALPHA_SATURATE,[GM]:o.DST_COLOR,[BM]:o.DST_ALPHA,[FM]:o.ONE_MINUS_SRC_COLOR,[Qd]:o.ONE_MINUS_SRC_ALPHA,[VM]:o.ONE_MINUS_DST_COLOR,[HM]:o.ONE_MINUS_DST_ALPHA,[XM]:o.CONSTANT_COLOR,[WM]:o.ONE_MINUS_CONSTANT_COLOR,[qM]:o.CONSTANT_ALPHA,[YM]:o.ONE_MINUS_CONSTANT_ALPHA};function xt(X,Ae,me,Ce,ze,Me,qe,Ve,jt,Ut){if(X===ya){y===!0&&(He(o.BLEND),y=!1);return}if(y===!1&&(ye(o.BLEND),y=!0),X!==DM){if(X!==x||Ut!==W){if((B!==Os||z!==Os)&&(o.blendEquation(o.FUNC_ADD),B=Os,z=Os),Ut)switch(X){case Or:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case t_:o.blendFunc(o.ONE,o.ONE);break;case n_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case i_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:bt("WebGLState: Invalid blending: ",X);break}else switch(X){case Or:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case t_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case n_:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case i_:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",X);break}G=null,D=null,O=null,P=null,b.set(0,0,0),N=0,x=X,W=Ut}return}ze=ze||Ae,Me=Me||me,qe=qe||Ce,(Ae!==B||ze!==z)&&(o.blendEquationSeparate(ft[Ae],ft[ze]),B=Ae,z=ze),(me!==G||Ce!==D||Me!==O||qe!==P)&&(o.blendFuncSeparate(vt[me],vt[Ce],vt[Me],vt[qe]),G=me,D=Ce,O=Me,P=qe),(Ve.equals(b)===!1||jt!==N)&&(o.blendColor(Ve.r,Ve.g,Ve.b,jt),b.copy(Ve),N=jt),x=X,W=!1}function dt(X,Ae){X.side===xa?He(o.CULL_FACE):ye(o.CULL_FACE);let me=X.side===Yn;Ae&&(me=!me),en(me),X.blending===Or&&X.transparent===!1?xt(ya):xt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),u.setMask(X.colorWrite);const Ce=X.stencilWrite;p.setTest(Ce),Ce&&(p.setMask(X.stencilWriteMask),p.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),p.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),on(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(o.SAMPLE_ALPHA_TO_COVERAGE):He(o.SAMPLE_ALPHA_TO_COVERAGE)}function en(X){V!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),V=X)}function tn(X){X!==RM?(ye(o.CULL_FACE),X!==Q&&(X===e_?o.cullFace(o.BACK):X===wM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):He(o.CULL_FACE),Q=X}function nn(X){X!==pe&&(H&&o.lineWidth(X),pe=X)}function on(X,Ae,me){X?(ye(o.POLYGON_OFFSET_FILL),(ve!==Ae||J!==me)&&(ve=Ae,J=me,d.getReversed()&&(Ae=-Ae),o.polygonOffset(Ae,me))):He(o.POLYGON_OFFSET_FILL)}function Xt(X){X?ye(o.SCISSOR_TEST):He(o.SCISSOR_TEST)}function an(X){X===void 0&&(X=o.TEXTURE0+I-1),be!==X&&(o.activeTexture(X),be=X)}function Y(X,Ae,me){me===void 0&&(be===null?me=o.TEXTURE0+I-1:me=be);let Ce=L[me];Ce===void 0&&(Ce={type:void 0,texture:void 0},L[me]=Ce),(Ce.type!==X||Ce.texture!==Ae)&&(be!==me&&(o.activeTexture(me),be=me),o.bindTexture(X,Ae||Se[X]),Ce.type=X,Ce.texture=Ae)}function Ft(){const X=L[be];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function wt(){try{o.compressedTexImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function U(){try{o.compressedTexImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function M(){try{o.texSubImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function K(){try{o.texSubImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function re(){try{o.compressedTexSubImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function fe(){try{o.compressedTexSubImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function Te(){try{o.texStorage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function De(){try{o.texStorage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function ue(){try{o.texImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function de(){try{o.texImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function Re(X){return S[X]!==void 0?S[X]:o.getParameter(X)}function Fe(X,Ae){S[X]!==Ae&&(o.pixelStorei(X,Ae),S[X]=Ae)}function Le(X){we.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),we.copy(X))}function Ue(X){Ie.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),Ie.copy(X))}function Ze(X,Ae){let me=h.get(Ae);me===void 0&&(me=new WeakMap,h.set(Ae,me));let Ce=me.get(X);Ce===void 0&&(Ce=o.getUniformBlockIndex(Ae,X.name),me.set(X,Ce))}function Qe(X,Ae){const Ce=h.get(Ae).get(X);m.get(Ae)!==Ce&&(o.uniformBlockBinding(Ae,Ce,X.__bindingPointIndex),m.set(Ae,Ce))}function it(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),v={},S={},be=null,L={},_={},E=new WeakMap,T=[],C=null,y=!1,x=null,B=null,G=null,D=null,z=null,O=null,P=null,b=new ct(0,0,0),N=0,W=!1,V=null,Q=null,pe=null,ve=null,J=null,we.set(0,0,o.canvas.width,o.canvas.height),Ie.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),p.reset()}return{buffers:{color:u,depth:d,stencil:p},enable:ye,disable:He,bindFramebuffer:nt,drawBuffers:Ke,useProgram:Wt,setBlending:xt,setMaterial:dt,setFlipSided:en,setCullFace:tn,setLineWidth:nn,setPolygonOffset:on,setScissorTest:Xt,activeTexture:an,bindTexture:Y,unbindTexture:Ft,compressedTexImage2D:wt,compressedTexImage3D:U,texImage2D:ue,texImage3D:de,pixelStorei:Fe,getParameter:Re,updateUBOMapping:Ze,uniformBlockBinding:Qe,texStorage2D:Te,texStorage3D:De,texSubImage2D:M,texSubImage3D:K,compressedTexSubImage2D:re,compressedTexSubImage3D:fe,scissor:Le,viewport:Ue,reset:it}}function IA(o,e,i,s,l,u,d){const p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,v=new WeakMap,S=new Set;let _;const E=new WeakMap;let T=!1;try{T=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function C(U,M){return T?new OffscreenCanvas(U,M):Zc("canvas")}function y(U,M,K){let re=1;const fe=wt(U);if((fe.width>K||fe.height>K)&&(re=K/Math.max(fe.width,fe.height)),re<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Te=Math.floor(re*fe.width),De=Math.floor(re*fe.height);_===void 0&&(_=C(Te,De));const ue=M?C(Te,De):_;return ue.width=Te,ue.height=De,ue.getContext("2d").drawImage(U,0,0,Te,De),tt("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Te+"x"+De+")."),ue}else return"data"in U&&tt("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),U;return U}function x(U){return U.generateMipmaps}function B(U){o.generateMipmap(U)}function G(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(U,M,K,re,fe,Te=!1){if(U!==null){if(o[U]!==void 0)return o[U];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let De;re&&(De=e.get("EXT_texture_norm16"),De||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=M;if(M===o.RED&&(K===o.FLOAT&&(ue=o.R32F),K===o.HALF_FLOAT&&(ue=o.R16F),K===o.UNSIGNED_BYTE&&(ue=o.R8),K===o.UNSIGNED_SHORT&&De&&(ue=De.R16_EXT),K===o.SHORT&&De&&(ue=De.R16_SNORM_EXT)),M===o.RED_INTEGER&&(K===o.UNSIGNED_BYTE&&(ue=o.R8UI),K===o.UNSIGNED_SHORT&&(ue=o.R16UI),K===o.UNSIGNED_INT&&(ue=o.R32UI),K===o.BYTE&&(ue=o.R8I),K===o.SHORT&&(ue=o.R16I),K===o.INT&&(ue=o.R32I)),M===o.RG&&(K===o.FLOAT&&(ue=o.RG32F),K===o.HALF_FLOAT&&(ue=o.RG16F),K===o.UNSIGNED_BYTE&&(ue=o.RG8),K===o.UNSIGNED_SHORT&&De&&(ue=De.RG16_EXT),K===o.SHORT&&De&&(ue=De.RG16_SNORM_EXT)),M===o.RG_INTEGER&&(K===o.UNSIGNED_BYTE&&(ue=o.RG8UI),K===o.UNSIGNED_SHORT&&(ue=o.RG16UI),K===o.UNSIGNED_INT&&(ue=o.RG32UI),K===o.BYTE&&(ue=o.RG8I),K===o.SHORT&&(ue=o.RG16I),K===o.INT&&(ue=o.RG32I)),M===o.RGB_INTEGER&&(K===o.UNSIGNED_BYTE&&(ue=o.RGB8UI),K===o.UNSIGNED_SHORT&&(ue=o.RGB16UI),K===o.UNSIGNED_INT&&(ue=o.RGB32UI),K===o.BYTE&&(ue=o.RGB8I),K===o.SHORT&&(ue=o.RGB16I),K===o.INT&&(ue=o.RGB32I)),M===o.RGBA_INTEGER&&(K===o.UNSIGNED_BYTE&&(ue=o.RGBA8UI),K===o.UNSIGNED_SHORT&&(ue=o.RGBA16UI),K===o.UNSIGNED_INT&&(ue=o.RGBA32UI),K===o.BYTE&&(ue=o.RGBA8I),K===o.SHORT&&(ue=o.RGBA16I),K===o.INT&&(ue=o.RGBA32I)),M===o.RGB&&(K===o.UNSIGNED_SHORT&&De&&(ue=De.RGB16_EXT),K===o.SHORT&&De&&(ue=De.RGB16_SNORM_EXT),K===o.UNSIGNED_INT_5_9_9_9_REV&&(ue=o.RGB9_E5),K===o.UNSIGNED_INT_10F_11F_11F_REV&&(ue=o.R11F_G11F_B10F)),M===o.RGBA){const de=Te?jc:Mt.getTransfer(fe);K===o.FLOAT&&(ue=o.RGBA32F),K===o.HALF_FLOAT&&(ue=o.RGBA16F),K===o.UNSIGNED_BYTE&&(ue=de===zt?o.SRGB8_ALPHA8:o.RGBA8),K===o.UNSIGNED_SHORT&&De&&(ue=De.RGBA16_EXT),K===o.SHORT&&De&&(ue=De.RGBA16_SNORM_EXT),K===o.UNSIGNED_SHORT_4_4_4_4&&(ue=o.RGBA4),K===o.UNSIGNED_SHORT_5_5_5_1&&(ue=o.RGB5_A1)}return(ue===o.R16F||ue===o.R32F||ue===o.RG16F||ue===o.RG32F||ue===o.RGBA16F||ue===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function z(U,M){let K;return U?M===null||M===Wi||M===Zo?K=o.DEPTH24_STENCIL8:M===Hi?K=o.DEPTH32F_STENCIL8:M===jo&&(K=o.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Wi||M===Zo?K=o.DEPTH_COMPONENT24:M===Hi?K=o.DEPTH_COMPONENT32F:M===jo&&(K=o.DEPTH_COMPONENT16),K}function O(U,M){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==Cn&&U.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?M.mipmaps.length:1}function P(U){const M=U.target;M.removeEventListener("dispose",P),N(M),M.isVideoTexture&&v.delete(M),M.isHTMLTexture&&S.delete(M)}function b(U){const M=U.target;M.removeEventListener("dispose",b),V(M)}function N(U){const M=s.get(U);if(M.__webglInit===void 0)return;const K=U.source,re=E.get(K);if(re){const fe=re[M.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&W(U),Object.keys(re).length===0&&E.delete(K)}s.remove(U)}function W(U){const M=s.get(U);o.deleteTexture(M.__webglTexture);const K=U.source,re=E.get(K);delete re[M.__cacheKey],d.memory.textures--}function V(U){const M=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(M.__webglFramebuffer[re]))for(let fe=0;fe<M.__webglFramebuffer[re].length;fe++)o.deleteFramebuffer(M.__webglFramebuffer[re][fe]);else o.deleteFramebuffer(M.__webglFramebuffer[re]);M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer[re])}else{if(Array.isArray(M.__webglFramebuffer))for(let re=0;re<M.__webglFramebuffer.length;re++)o.deleteFramebuffer(M.__webglFramebuffer[re]);else o.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&o.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&o.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let re=0;re<M.__webglColorRenderbuffer.length;re++)M.__webglColorRenderbuffer[re]&&o.deleteRenderbuffer(M.__webglColorRenderbuffer[re]);M.__webglDepthRenderbuffer&&o.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const K=U.textures;for(let re=0,fe=K.length;re<fe;re++){const Te=s.get(K[re]);Te.__webglTexture&&(o.deleteTexture(Te.__webglTexture),d.memory.textures--),s.remove(K[re])}s.remove(U)}let Q=0;function pe(){Q=0}function ve(){return Q}function J(U){Q=U}function I(){const U=Q;return U>=l.maxTextures&&tt("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),Q+=1,U}function H(U){const M=[];return M.push(U.wrapS),M.push(U.wrapT),M.push(U.wrapR||0),M.push(U.magFilter),M.push(U.minFilter),M.push(U.anisotropy),M.push(U.internalFormat),M.push(U.format),M.push(U.type),M.push(U.generateMipmaps),M.push(U.premultiplyAlpha),M.push(U.flipY),M.push(U.unpackAlignment),M.push(U.colorSpace),M.join()}function ne(U,M){const K=s.get(U);if(U.isVideoTexture&&Y(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&K.__version!==U.version){const re=U.image;if(re===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(K,U,M);return}}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,K.__webglTexture,o.TEXTURE0+M)}function ge(U,M){const K=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){He(K,U,M);return}else U.isExternalTexture&&(K.__webglTexture=U.sourceTexture?U.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,K.__webglTexture,o.TEXTURE0+M)}function be(U,M){const K=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&K.__version!==U.version){He(K,U,M);return}i.bindTexture(o.TEXTURE_3D,K.__webglTexture,o.TEXTURE0+M)}function L(U,M){const K=s.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&K.__version!==U.version){nt(K,U,M);return}i.bindTexture(o.TEXTURE_CUBE_MAP,K.__webglTexture,o.TEXTURE0+M)}const Z={[sh]:o.REPEAT,[Sa]:o.CLAMP_TO_EDGE,[rh]:o.MIRRORED_REPEAT},Ee={[Cn]:o.NEAREST,[KM]:o.NEAREST_MIPMAP_NEAREST,[dc]:o.NEAREST_MIPMAP_LINEAR,[On]:o.LINEAR,[md]:o.LINEAR_MIPMAP_NEAREST,[Is]:o.LINEAR_MIPMAP_LINEAR},we={[$M]:o.NEVER,[ay]:o.ALWAYS,[ey]:o.LESS,[Kh]:o.LEQUAL,[ty]:o.EQUAL,[Qh]:o.GEQUAL,[ny]:o.GREATER,[iy]:o.NOTEQUAL};function Ie(U,M){if(M.type===Hi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===On||M.magFilter===md||M.magFilter===dc||M.magFilter===Is||M.minFilter===On||M.minFilter===md||M.minFilter===dc||M.minFilter===Is)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,Z[M.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,Z[M.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,Z[M.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,Ee[M.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,Ee[M.minFilter]),M.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,we[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Cn||M.minFilter!==dc&&M.minFilter!==Is||M.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||s.get(M).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,l.getMaxAnisotropy())),s.get(M).__currentAnisotropy=M.anisotropy}}}function se(U,M){let K=!1;U.__webglInit===void 0&&(U.__webglInit=!0,M.addEventListener("dispose",P));const re=M.source;let fe=E.get(re);fe===void 0&&(fe={},E.set(re,fe));const Te=H(M);if(Te!==U.__cacheKey){fe[Te]===void 0&&(fe[Te]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,K=!0),fe[Te].usedTimes++;const De=fe[U.__cacheKey];De!==void 0&&(fe[U.__cacheKey].usedTimes--,De.usedTimes===0&&W(M)),U.__cacheKey=Te,U.__webglTexture=fe[Te].texture}return K}function Se(U,M,K){return Math.floor(Math.floor(U/K)/M)}function ye(U,M,K,re){const Te=U.updateRanges;if(Te.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,M.width,M.height,K,re,M.data);else{Te.sort((Fe,Le)=>Fe.start-Le.start);let De=0;for(let Fe=1;Fe<Te.length;Fe++){const Le=Te[De],Ue=Te[Fe],Ze=Le.start+Le.count,Qe=Se(Ue.start,M.width,4),it=Se(Le.start,M.width,4);Ue.start<=Ze+1&&Qe===it&&Se(Ue.start+Ue.count-1,M.width,4)===Qe?Le.count=Math.max(Le.count,Ue.start+Ue.count-Le.start):(++De,Te[De]=Ue)}Te.length=De+1;const ue=i.getParameter(o.UNPACK_ROW_LENGTH),de=i.getParameter(o.UNPACK_SKIP_PIXELS),Re=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,M.width);for(let Fe=0,Le=Te.length;Fe<Le;Fe++){const Ue=Te[Fe],Ze=Math.floor(Ue.start/4),Qe=Math.ceil(Ue.count/4),it=Ze%M.width,X=Math.floor(Ze/M.width),Ae=Qe,me=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,it),i.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,it,X,Ae,me,K,re,M.data)}U.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,ue),i.pixelStorei(o.UNPACK_SKIP_PIXELS,de),i.pixelStorei(o.UNPACK_SKIP_ROWS,Re)}}function He(U,M,K){let re=o.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=o.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=o.TEXTURE_3D);const fe=se(U,M),Te=M.source;i.bindTexture(re,U.__webglTexture,o.TEXTURE0+K);const De=s.get(Te);if(Te.version!==De.__version||fe===!0){if(i.activeTexture(o.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const me=Mt.getPrimaries(Mt.workingColorSpace),Ce=M.colorSpace===ss?null:Mt.getPrimaries(M.colorSpace),ze=M.colorSpace===ss||me===Ce?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}i.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment);let de=y(M.image,!1,l.maxTextureSize);de=Ft(M,de);const Re=u.convert(M.format,M.colorSpace),Fe=u.convert(M.type);let Le=D(M.internalFormat,Re,Fe,M.normalized,M.colorSpace,M.isVideoTexture);Ie(re,M);let Ue;const Ze=M.mipmaps,Qe=M.isVideoTexture!==!0,it=De.__version===void 0||fe===!0,X=Te.dataReady,Ae=O(M,de);if(M.isDepthTexture)Le=z(M.format===zs,M.type),it&&(Qe?i.texStorage2D(o.TEXTURE_2D,1,Le,de.width,de.height):i.texImage2D(o.TEXTURE_2D,0,Le,de.width,de.height,0,Re,Fe,null));else if(M.isDataTexture)if(Ze.length>0){Qe&&it&&i.texStorage2D(o.TEXTURE_2D,Ae,Le,Ze[0].width,Ze[0].height);for(let me=0,Ce=Ze.length;me<Ce;me++)Ue=Ze[me],Qe?X&&i.texSubImage2D(o.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Re,Fe,Ue.data):i.texImage2D(o.TEXTURE_2D,me,Le,Ue.width,Ue.height,0,Re,Fe,Ue.data);M.generateMipmaps=!1}else Qe?(it&&i.texStorage2D(o.TEXTURE_2D,Ae,Le,de.width,de.height),X&&ye(M,de,Re,Fe)):i.texImage2D(o.TEXTURE_2D,0,Le,de.width,de.height,0,Re,Fe,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qe&&it&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ae,Le,Ze[0].width,Ze[0].height,de.depth);for(let me=0,Ce=Ze.length;me<Ce;me++)if(Ue=Ze[me],M.format!==Ci)if(Re!==null)if(Qe){if(X)if(M.layerUpdates.size>0){const ze=P_(Ue.width,Ue.height,M.format,M.type);for(const Me of M.layerUpdates){const qe=Ue.data.subarray(Me*ze/Ue.data.BYTES_PER_ELEMENT,(Me+1)*ze/Ue.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,me,0,0,Me,Ue.width,Ue.height,1,Re,qe)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,me,0,0,0,Ue.width,Ue.height,de.depth,Re,Ue.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,me,Le,Ue.width,Ue.height,de.depth,0,Ue.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,me,0,0,0,Ue.width,Ue.height,de.depth,Re,Fe,Ue.data):i.texImage3D(o.TEXTURE_2D_ARRAY,me,Le,Ue.width,Ue.height,de.depth,0,Re,Fe,Ue.data)}else{Qe&&it&&i.texStorage2D(o.TEXTURE_2D,Ae,Le,Ze[0].width,Ze[0].height);for(let me=0,Ce=Ze.length;me<Ce;me++)Ue=Ze[me],M.format!==Ci?Re!==null?Qe?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Re,Ue.data):i.compressedTexImage2D(o.TEXTURE_2D,me,Le,Ue.width,Ue.height,0,Ue.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?X&&i.texSubImage2D(o.TEXTURE_2D,me,0,0,Ue.width,Ue.height,Re,Fe,Ue.data):i.texImage2D(o.TEXTURE_2D,me,Le,Ue.width,Ue.height,0,Re,Fe,Ue.data)}else if(M.isDataArrayTexture)if(Qe){if(it&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ae,Le,de.width,de.height,de.depth),X)if(M.layerUpdates.size>0){const me=P_(de.width,de.height,M.format,M.type);for(const Ce of M.layerUpdates){const ze=de.data.subarray(Ce*me/de.data.BYTES_PER_ELEMENT,(Ce+1)*me/de.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Ce,de.width,de.height,1,Re,Fe,ze)}M.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Re,Fe,de.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Le,de.width,de.height,de.depth,0,Re,Fe,de.data);else if(M.isData3DTexture)Qe?(it&&i.texStorage3D(o.TEXTURE_3D,Ae,Le,de.width,de.height,de.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Re,Fe,de.data)):i.texImage3D(o.TEXTURE_3D,0,Le,de.width,de.height,de.depth,0,Re,Fe,de.data);else if(M.isFramebufferTexture){if(it)if(Qe)i.texStorage2D(o.TEXTURE_2D,Ae,Le,de.width,de.height);else{let me=de.width,Ce=de.height;for(let ze=0;ze<Ae;ze++)i.texImage2D(o.TEXTURE_2D,ze,Le,me,Ce,0,Re,Fe,null),me>>=1,Ce>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in o){const me=o.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),de.parentNode!==me){me.appendChild(de),S.add(M),me.onpaint=Ce=>{const ze=Ce.changedElements;for(const Me of S)ze.includes(Me.image)&&(Me.needsUpdate=!0)},me.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,de);else{const ze=o.RGBA,Me=o.RGBA,qe=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ze,Me,qe,de)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ze.length>0){if(Qe&&it){const me=wt(Ze[0]);i.texStorage2D(o.TEXTURE_2D,Ae,Le,me.width,me.height)}for(let me=0,Ce=Ze.length;me<Ce;me++)Ue=Ze[me],Qe?X&&i.texSubImage2D(o.TEXTURE_2D,me,0,0,Re,Fe,Ue):i.texImage2D(o.TEXTURE_2D,me,Le,Re,Fe,Ue);M.generateMipmaps=!1}else if(Qe){if(it){const me=wt(de);i.texStorage2D(o.TEXTURE_2D,Ae,Le,me.width,me.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Re,Fe,de)}else i.texImage2D(o.TEXTURE_2D,0,Le,Re,Fe,de);x(M)&&B(re),De.__version=Te.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function nt(U,M,K){if(M.image.length!==6)return;const re=se(U,M),fe=M.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+K);const Te=s.get(fe);if(fe.version!==Te.__version||re===!0){i.activeTexture(o.TEXTURE0+K);const De=Mt.getPrimaries(Mt.workingColorSpace),ue=M.colorSpace===ss?null:Mt.getPrimaries(M.colorSpace),de=M.colorSpace===ss||De===ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Re=M.isCompressedTexture||M.image[0].isCompressedTexture,Fe=M.image[0]&&M.image[0].isDataTexture,Le=[];for(let Me=0;Me<6;Me++)!Re&&!Fe?Le[Me]=y(M.image[Me],!0,l.maxCubemapSize):Le[Me]=Fe?M.image[Me].image:M.image[Me],Le[Me]=Ft(M,Le[Me]);const Ue=Le[0],Ze=u.convert(M.format,M.colorSpace),Qe=u.convert(M.type),it=D(M.internalFormat,Ze,Qe,M.normalized,M.colorSpace),X=M.isVideoTexture!==!0,Ae=Te.__version===void 0||re===!0,me=fe.dataReady;let Ce=O(M,Ue);Ie(o.TEXTURE_CUBE_MAP,M);let ze;if(Re){X&&Ae&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ce,it,Ue.width,Ue.height);for(let Me=0;Me<6;Me++){ze=Le[Me].mipmaps;for(let qe=0;qe<ze.length;qe++){const Ve=ze[qe];M.format!==Ci?Ze!==null?X?me&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Ve.width,Ve.height,Ze,Ve.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,it,Ve.width,Ve.height,0,Ve.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?me&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,0,0,Ve.width,Ve.height,Ze,Qe,Ve.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe,it,Ve.width,Ve.height,0,Ze,Qe,Ve.data)}}}else{if(ze=M.mipmaps,X&&Ae){ze.length>0&&Ce++;const Me=wt(Le[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ce,it,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Fe){X?me&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Le[Me].width,Le[Me].height,Ze,Qe,Le[Me].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,it,Le[Me].width,Le[Me].height,0,Ze,Qe,Le[Me].data);for(let qe=0;qe<ze.length;qe++){const jt=ze[qe].image[Me].image;X?me&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,jt.width,jt.height,Ze,Qe,jt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,it,jt.width,jt.height,0,Ze,Qe,jt.data)}}else{X?me&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Ze,Qe,Le[Me]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,it,Ze,Qe,Le[Me]);for(let qe=0;qe<ze.length;qe++){const Ve=ze[qe];X?me&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,0,0,Ze,Qe,Ve.image[Me]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,qe+1,it,Ze,Qe,Ve.image[Me])}}}x(M)&&B(o.TEXTURE_CUBE_MAP),Te.__version=fe.version,M.onUpdate&&M.onUpdate(M)}U.__version=M.version}function Ke(U,M,K,re,fe,Te){const De=u.convert(K.format,K.colorSpace),ue=u.convert(K.type),de=D(K.internalFormat,De,ue,K.normalized,K.colorSpace),Re=s.get(M),Fe=s.get(K);if(Fe.__renderTarget=M,!Re.__hasExternalTextures){const Le=Math.max(1,M.width>>Te),Ue=Math.max(1,M.height>>Te);fe===o.TEXTURE_3D||fe===o.TEXTURE_2D_ARRAY?i.texImage3D(fe,Te,de,Le,Ue,M.depth,0,De,ue,null):i.texImage2D(fe,Te,de,Le,Ue,0,De,ue,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),an(M)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,re,fe,Fe.__webglTexture,0,Xt(M)):(fe===o.TEXTURE_2D||fe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,re,fe,Fe.__webglTexture,Te),i.bindFramebuffer(o.FRAMEBUFFER,null)}function Wt(U,M,K){if(o.bindRenderbuffer(o.RENDERBUFFER,U),M.depthBuffer){const re=M.depthTexture,fe=re&&re.isDepthTexture?re.type:null,Te=z(M.stencilBuffer,fe),De=M.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;an(M)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xt(M),Te,M.width,M.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt(M),Te,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,Te,M.width,M.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,De,o.RENDERBUFFER,U)}else{const re=M.textures;for(let fe=0;fe<re.length;fe++){const Te=re[fe],De=u.convert(Te.format,Te.colorSpace),ue=u.convert(Te.type),de=D(Te.internalFormat,De,ue,Te.normalized,Te.colorSpace);an(M)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xt(M),de,M.width,M.height):K?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt(M),de,M.width,M.height):o.renderbufferStorage(o.RENDERBUFFER,de,M.width,M.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ft(U,M,K){const re=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=s.get(M.depthTexture);if(fe.__renderTarget=M,(!fe.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),re){if(fe.__webglInit===void 0&&(fe.__webglInit=!0,M.depthTexture.addEventListener("dispose",P)),fe.__webglTexture===void 0){fe.__webglTexture=o.createTexture(),i.bindTexture(o.TEXTURE_CUBE_MAP,fe.__webglTexture),Ie(o.TEXTURE_CUBE_MAP,M.depthTexture);const Re=u.convert(M.depthTexture.format),Fe=u.convert(M.depthTexture.type);let Le;M.depthTexture.format===Ta?Le=o.DEPTH_COMPONENT24:M.depthTexture.format===zs&&(Le=o.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,M.width,M.height,0,Re,Fe,null)}}else ne(M.depthTexture,0);const Te=fe.__webglTexture,De=Xt(M),ue=re?o.TEXTURE_CUBE_MAP_POSITIVE_X+K:o.TEXTURE_2D,de=M.depthTexture.format===zs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ta)an(M)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,ue,Te,0,De):o.framebufferTexture2D(o.FRAMEBUFFER,de,ue,Te,0);else if(M.depthTexture.format===zs)an(M)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,ue,Te,0,De):o.framebufferTexture2D(o.FRAMEBUFFER,de,ue,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(U){const M=s.get(U),K=U.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==U.depthTexture){const re=U.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){const fe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",fe)};re.addEventListener("dispose",fe),M.__depthDisposeCallback=fe}M.__boundDepthTexture=re}if(U.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let re=0;re<6;re++)ft(M.__webglFramebuffer[re],U,re);else{const re=U.texture.mipmaps;re&&re.length>0?ft(M.__webglFramebuffer[0],U,0):ft(M.__webglFramebuffer,U,0)}else if(K){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=o.createRenderbuffer(),Wt(M.__webglDepthbuffer[re],U,!1);else{const fe=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer[re];o.bindRenderbuffer(o.RENDERBUFFER,Te),o.framebufferRenderbuffer(o.FRAMEBUFFER,fe,o.RENDERBUFFER,Te)}}else{const re=U.texture.mipmaps;if(re&&re.length>0?i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=o.createRenderbuffer(),Wt(M.__webglDepthbuffer,U,!1);else{const fe=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Te=M.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Te),o.framebufferRenderbuffer(o.FRAMEBUFFER,fe,o.RENDERBUFFER,Te)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function xt(U,M,K){const re=s.get(U);M!==void 0&&Ke(re.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),K!==void 0&&vt(U)}function dt(U){const M=U.texture,K=s.get(U),re=s.get(M);U.addEventListener("dispose",b);const fe=U.textures,Te=U.isWebGLCubeRenderTarget===!0,De=fe.length>1;if(De||(re.__webglTexture===void 0&&(re.__webglTexture=o.createTexture()),re.__version=M.version,d.memory.textures++),Te){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let de=0;de<M.mipmaps.length;de++)K.__webglFramebuffer[ue][de]=o.createFramebuffer()}else K.__webglFramebuffer[ue]=o.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)K.__webglFramebuffer[ue]=o.createFramebuffer()}else K.__webglFramebuffer=o.createFramebuffer();if(De)for(let ue=0,de=fe.length;ue<de;ue++){const Re=s.get(fe[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=o.createTexture(),d.memory.textures++)}if(U.samples>0&&an(U)===!1){K.__webglMultisampledFramebuffer=o.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<fe.length;ue++){const de=fe[ue];K.__webglColorRenderbuffer[ue]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);const Re=u.convert(de.format,de.colorSpace),Fe=u.convert(de.type),Le=D(de.internalFormat,Re,Fe,de.normalized,de.colorSpace,U.isXRRenderTarget===!0),Ue=Xt(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,Ue,Le,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+ue,o.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&(K.__webglDepthRenderbuffer=o.createRenderbuffer(),Wt(K.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Te){i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture),Ie(o.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Ke(K.__webglFramebuffer[ue][de],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else Ke(K.__webglFramebuffer[ue],U,M,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(M)&&B(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(De){for(let ue=0,de=fe.length;ue<de;ue++){const Re=fe[ue],Fe=s.get(Re);let Le=o.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Le=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Le,Fe.__webglTexture),Ie(Le,Re),Ke(K.__webglFramebuffer,U,Re,o.COLOR_ATTACHMENT0+ue,Le,0),x(Re)&&B(Le)}i.unbindTexture()}else{let ue=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ue,re.__webglTexture),Ie(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let de=0;de<M.mipmaps.length;de++)Ke(K.__webglFramebuffer[de],U,M,o.COLOR_ATTACHMENT0,ue,de);else Ke(K.__webglFramebuffer,U,M,o.COLOR_ATTACHMENT0,ue,0);x(M)&&B(ue),i.unbindTexture()}U.depthBuffer&&vt(U)}function en(U){const M=U.textures;for(let K=0,re=M.length;K<re;K++){const fe=M[K];if(x(fe)){const Te=G(U),De=s.get(fe).__webglTexture;i.bindTexture(Te,De),B(Te),i.unbindTexture()}}}const tn=[],nn=[];function on(U){if(U.samples>0){if(an(U)===!1){const M=U.textures,K=U.width,re=U.height;let fe=o.COLOR_BUFFER_BIT;const Te=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=s.get(U),ue=M.length>1;if(ue)for(let Re=0;Re<M.length;Re++)i.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const de=U.texture.mipmaps;de&&de.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(fe|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(fe|=o.STENCIL_BUFFER_BIT)),ue){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const Fe=s.get(M[Re]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Fe,0)}o.blitFramebuffer(0,0,K,re,0,0,K,re,fe,o.NEAREST),m===!0&&(tn.length=0,nn.length=0,tn.push(o.COLOR_ATTACHMENT0+Re),U.depthBuffer&&U.resolveDepthBuffer===!1&&(tn.push(Te),nn.push(Te),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,nn)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,tn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<M.length;Re++){i.bindFramebuffer(o.FRAMEBUFFER,De.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.RENDERBUFFER,De.__webglColorRenderbuffer[Re]);const Fe=s.get(M[Re]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,De.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Re,o.TEXTURE_2D,Fe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&m){const M=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[M])}}}function Xt(U){return Math.min(l.maxSamples,U.samples)}function an(U){const M=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Y(U){const M=d.render.frame;v.get(U)!==M&&(v.set(U,M),U.update())}function Ft(U,M){const K=U.colorSpace,re=U.format,fe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||K!==Yc&&K!==ss&&(Mt.getTransfer(K)===zt?(re!==Ci||fe!==ci)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",K)),M}function wt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=I,this.resetTextureUnits=pe,this.getTextureUnits=ve,this.setTextureUnits=J,this.setTexture2D=ne,this.setTexture2DArray=ge,this.setTexture3D=be,this.setTextureCube=L,this.rebindTextures=xt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=en,this.updateMultisampleRenderTarget=on,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ke,this.useMultisampledRTT=an,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function zA(o,e){function i(s,l=ss){let u;const d=Mt.getTransfer(l);if(s===ci)return o.UNSIGNED_BYTE;if(s===Wh)return o.UNSIGNED_SHORT_4_4_4_4;if(s===qh)return o.UNSIGNED_SHORT_5_5_5_1;if(s===vv)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xv)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===gv)return o.BYTE;if(s===_v)return o.SHORT;if(s===jo)return o.UNSIGNED_SHORT;if(s===Xh)return o.INT;if(s===Wi)return o.UNSIGNED_INT;if(s===Hi)return o.FLOAT;if(s===ba)return o.HALF_FLOAT;if(s===Sv)return o.ALPHA;if(s===Mv)return o.RGB;if(s===Ci)return o.RGBA;if(s===Ta)return o.DEPTH_COMPONENT;if(s===zs)return o.DEPTH_STENCIL;if(s===yv)return o.RED;if(s===Yh)return o.RED_INTEGER;if(s===Bs)return o.RG;if(s===jh)return o.RG_INTEGER;if(s===Zh)return o.RGBA_INTEGER;if(s===Bc||s===Hc||s===Gc||s===Vc)if(d===zt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Bc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Gc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Bc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Gc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===oh||s===lh||s===ch||s===uh)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===oh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===lh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ch)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===uh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fh||s===dh||s===hh||s===ph||s===mh||s===Wc||s===gh)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===fh||s===dh)return d===zt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===hh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===ph)return u.COMPRESSED_R11_EAC;if(s===mh)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Wc)return u.COMPRESSED_RG11_EAC;if(s===gh)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===_h||s===vh||s===xh||s===Sh||s===Mh||s===yh||s===Eh||s===bh||s===Th||s===Ah||s===Rh||s===wh||s===Ch||s===Dh)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===_h)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===vh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===xh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===yh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Eh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Th)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ah)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Rh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===wh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ch)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Dh)return d===zt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Uh||s===Nh||s===Lh)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Uh)return d===zt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Nh)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lh)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Oh||s===Ph||s===qc||s===Ih)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Oh)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Ph)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===qc)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ih)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Zo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const FA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BA=`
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

}`;class HA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Lv(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Yi({vertexShader:FA,fragmentShader:BA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new qi(new eu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GA extends Hs{constructor(e,i){super();const s=this;let l=null,u=1,d=null,p="local-floor",m=1,h=null,v=null,S=null,_=null,E=null,T=null;const C=typeof XRWebGLBinding<"u",y=new HA,x={},B=i.getContextAttributes();let G=null,D=null;const z=[],O=[],P=new Et;let b=null;const N=new li;N.viewport=new $t;const W=new li;W.viewport=new $t;const V=[N,W],Q=new Ky;let pe=null,ve=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let Se=z[se];return Se===void 0&&(Se=new Ed,z[se]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(se){let Se=z[se];return Se===void 0&&(Se=new Ed,z[se]=Se),Se.getGripSpace()},this.getHand=function(se){let Se=z[se];return Se===void 0&&(Se=new Ed,z[se]=Se),Se.getHandSpace()};function J(se){const Se=O.indexOf(se.inputSource);if(Se===-1)return;const ye=z[Se];ye!==void 0&&(ye.update(se.inputSource,se.frame,h||d),ye.dispatchEvent({type:se.type,data:se.inputSource}))}function I(){l.removeEventListener("select",J),l.removeEventListener("selectstart",J),l.removeEventListener("selectend",J),l.removeEventListener("squeeze",J),l.removeEventListener("squeezestart",J),l.removeEventListener("squeezeend",J),l.removeEventListener("end",I),l.removeEventListener("inputsourceschange",H);for(let se=0;se<z.length;se++){const Se=O[se];Se!==null&&(O[se]=null,z[se].disconnect(Se))}pe=null,ve=null,y.reset();for(const se in x)delete x[se];e.setRenderTarget(G),E=null,_=null,S=null,l=null,D=null,Ie.stop(),s.isPresenting=!1,e.setPixelRatio(b),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){u=se,s.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){p=se,s.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||d},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return _!==null?_:E},this.getBinding=function(){return S===null&&C&&(S=new XRWebGLBinding(l,i)),S},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(se){if(l=se,l!==null){if(G=e.getRenderTarget(),l.addEventListener("select",J),l.addEventListener("selectstart",J),l.addEventListener("selectend",J),l.addEventListener("squeeze",J),l.addEventListener("squeezestart",J),l.addEventListener("squeezeend",J),l.addEventListener("end",I),l.addEventListener("inputsourceschange",H),B.xrCompatible!==!0&&await i.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(P),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,He=null,nt=null;B.depth&&(nt=B.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ye=B.stencil?zs:Ta,He=B.stencil?Zo:Wi);const Ke={colorFormat:i.RGBA8,depthFormat:nt,scaleFactor:u};S=this.getBinding(),_=S.createProjectionLayer(Ke),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new ki(_.textureWidth,_.textureHeight,{format:Ci,type:ci,depthTexture:new Br(_.textureWidth,_.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:B.stencil,colorSpace:e.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const ye={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:u};E=new XRWebGLLayer(l,i,ye),l.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new ki(E.framebufferWidth,E.framebufferHeight,{format:Ci,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(m),h=null,d=await l.requestReferenceSpace(p),Ie.setContext(l),Ie.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(se){for(let Se=0;Se<se.removed.length;Se++){const ye=se.removed[Se],He=O.indexOf(ye);He>=0&&(O[He]=null,z[He].disconnect(ye))}for(let Se=0;Se<se.added.length;Se++){const ye=se.added[Se];let He=O.indexOf(ye);if(He===-1){for(let Ke=0;Ke<z.length;Ke++)if(Ke>=O.length){O.push(ye),He=Ke;break}else if(O[Ke]===null){O[Ke]=ye,He=Ke;break}if(He===-1)break}const nt=z[He];nt&&nt.connect(ye)}}const ne=new $,ge=new $;function be(se,Se,ye){ne.setFromMatrixPosition(Se.matrixWorld),ge.setFromMatrixPosition(ye.matrixWorld);const He=ne.distanceTo(ge),nt=Se.projectionMatrix.elements,Ke=ye.projectionMatrix.elements,Wt=nt[14]/(nt[10]-1),ft=nt[14]/(nt[10]+1),vt=(nt[9]+1)/nt[5],xt=(nt[9]-1)/nt[5],dt=(nt[8]-1)/nt[0],en=(Ke[8]+1)/Ke[0],tn=Wt*dt,nn=Wt*en,on=He/(-dt+en),Xt=on*-dt;if(Se.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Xt),se.translateZ(on),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),nt[10]===-1)se.projectionMatrix.copy(Se.projectionMatrix),se.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const an=Wt+on,Y=ft+on,Ft=tn-Xt,wt=nn+(He-Xt),U=vt*ft/Y*an,M=xt*ft/Y*an;se.projectionMatrix.makePerspective(Ft,wt,U,M,an,Y),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function L(se,Se){Se===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(Se.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(l===null)return;let Se=se.near,ye=se.far;y.texture!==null&&(y.depthNear>0&&(Se=y.depthNear),y.depthFar>0&&(ye=y.depthFar)),Q.near=W.near=N.near=Se,Q.far=W.far=N.far=ye,(pe!==Q.near||ve!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),pe=Q.near,ve=Q.far),Q.layers.mask=se.layers.mask|6,N.layers.mask=Q.layers.mask&-5,W.layers.mask=Q.layers.mask&-3;const He=se.parent,nt=Q.cameras;L(Q,He);for(let Ke=0;Ke<nt.length;Ke++)L(nt[Ke],He);nt.length===2?be(Q,N,W):Q.projectionMatrix.copy(N.projectionMatrix),Z(se,Q,He)};function Z(se,Se,ye){ye===null?se.matrix.copy(Se.matrixWorld):(se.matrix.copy(ye.matrixWorld),se.matrix.invert(),se.matrix.multiply(Se.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(Se.projectionMatrix),se.projectionMatrixInverse.copy(Se.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Fh*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(_===null&&E===null))return m},this.setFoveation=function(se){m=se,_!==null&&(_.fixedFoveation=se),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=se)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(Q)},this.getCameraTexture=function(se){return x[se]};let Ee=null;function we(se,Se){if(v=Se.getViewerPose(h||d),T=Se,v!==null){const ye=v.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let He=!1;ye.length!==Q.cameras.length&&(Q.cameras.length=0,He=!0);for(let ft=0;ft<ye.length;ft++){const vt=ye[ft];let xt=null;if(E!==null)xt=E.getViewport(vt);else{const en=S.getViewSubImage(_,vt);xt=en.viewport,ft===0&&(e.setRenderTargetTextures(D,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(D))}let dt=V[ft];dt===void 0&&(dt=new li,dt.layers.enable(ft),dt.viewport=new $t,V[ft]=dt),dt.matrix.fromArray(vt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(vt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(xt.x,xt.y,xt.width,xt.height),ft===0&&(Q.matrix.copy(dt.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),He===!0&&Q.cameras.push(dt)}const nt=l.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&C){S=s.getBinding();const ft=S.getDepthInformation(ye[0]);ft&&ft.isValid&&ft.texture&&y.init(ft,l.renderState)}if(nt&&nt.includes("camera-access")&&C){e.state.unbindTexture(),S=s.getBinding();for(let ft=0;ft<ye.length;ft++){const vt=ye[ft].camera;if(vt){let xt=x[vt];xt||(xt=new Lv,x[vt]=xt);const dt=S.getCameraImage(vt);xt.sourceTexture=dt}}}}for(let ye=0;ye<z.length;ye++){const He=O[ye],nt=z[ye];He!==null&&nt!==void 0&&nt.update(He,Se,h||d)}Ee&&Ee(se,Se),Se.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Se}),T=null}const Ie=new zv;Ie.setAnimationLoop(we),this.setAnimationLoop=function(se){Ee=se},this.dispose=function(){}}}const VA=new Jt,Xv=new st;Xv.set(-1,0,0,0,1,0,0,0,1);function kA(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,Ov(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function l(y,x,B,G,D){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?u(y,x):x.isMeshLambertMaterial?(u(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(u(y,x),S(y,x)):x.isMeshPhongMaterial?(u(y,x),v(y,x),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(u(y,x),_(y,x),x.isMeshPhysicalMaterial&&E(y,x,D)):x.isMeshMatcapMaterial?(u(y,x),T(y,x)):x.isMeshDepthMaterial?u(y,x):x.isMeshDistanceMaterial?(u(y,x),C(y,x)):x.isMeshNormalMaterial?u(y,x):x.isLineBasicMaterial?(d(y,x),x.isLineDashedMaterial&&p(y,x)):x.isPointsMaterial?m(y,x,B,G):x.isSpriteMaterial?h(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function u(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Yn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Yn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const B=e.get(x),G=B.envMap,D=B.envMapRotation;G&&(y.envMap.value=G,y.envMapRotation.value.setFromMatrix4(VA.makeRotationFromEuler(D)).transpose(),G.isCubeTexture&&G.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Xv),y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function d(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function p(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function m(y,x,B,G){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*B,y.scale.value=G*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function v(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function S(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function _(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function E(y,x,B){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Yn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=B.texture,y.transmissionSamplerSize.value.set(B.width,B.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,x){x.matcap&&(y.matcap.value=x.matcap)}function C(y,x){const B=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(B.matrixWorld),y.nearDistance.value=B.shadow.camera.near,y.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function XA(o,e,i,s){let l={},u={},d=[];const p=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(D,z){const O=z.program;s.uniformBlockBinding(D,O)}function h(D,z){let O=l[D.id];O===void 0&&(y(D),O=v(D),l[D.id]=O,D.addEventListener("dispose",B));const P=z.program;s.updateUBOMapping(D,P);const b=e.render.frame;u[D.id]!==b&&(_(D),u[D.id]=b)}function v(D){const z=S();D.__bindingPointIndex=z;const O=o.createBuffer(),P=D.__size,b=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,O),o.bufferData(o.UNIFORM_BUFFER,P,b),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,O),O}function S(){for(let D=0;D<p;D++)if(d.indexOf(D)===-1)return d.push(D),D;return bt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(D){const z=l[D.id],O=D.uniforms,P=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let b=0,N=O.length;b<N;b++){const W=O[b];if(Array.isArray(W))for(let V=0,Q=W.length;V<Q;V++)E(W[V],b,V,P);else E(W,b,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(D,z,O,P){if(C(D,z,O,P)===!0){const b=D.__offset,N=D.value;if(Array.isArray(N)){let W=0;for(let V=0;V<N.length;V++){const Q=N[V],pe=x(Q);T(Q,D.__data,W),typeof Q!="number"&&typeof Q!="boolean"&&!Q.isMatrix3&&!ArrayBuffer.isView(Q)&&(W+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}}else T(N,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,b,D.__data)}}function T(D,z,O){typeof D=="number"||typeof D=="boolean"?z[0]=D:D.isMatrix3?(z[0]=D.elements[0],z[1]=D.elements[1],z[2]=D.elements[2],z[3]=0,z[4]=D.elements[3],z[5]=D.elements[4],z[6]=D.elements[5],z[7]=0,z[8]=D.elements[6],z[9]=D.elements[7],z[10]=D.elements[8],z[11]=0):ArrayBuffer.isView(D)?z.set(new D.constructor(D.buffer,D.byteOffset,z.length)):D.toArray(z,O)}function C(D,z,O,P){const b=D.value,N=z+"_"+O;if(P[N]===void 0)return typeof b=="number"||typeof b=="boolean"?P[N]=b:ArrayBuffer.isView(b)?P[N]=b.slice():P[N]=b.clone(),!0;{const W=P[N];if(typeof b=="number"||typeof b=="boolean"){if(W!==b)return P[N]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(W.equals(b)===!1)return W.copy(b),!0}}return!1}function y(D){const z=D.uniforms;let O=0;const P=16;for(let N=0,W=z.length;N<W;N++){const V=Array.isArray(z[N])?z[N]:[z[N]];for(let Q=0,pe=V.length;Q<pe;Q++){const ve=V[Q],J=Array.isArray(ve.value)?ve.value:[ve.value];for(let I=0,H=J.length;I<H;I++){const ne=J[I],ge=x(ne),be=O%P,L=be%ge.boundary,Z=be+L;O+=L,Z!==0&&P-Z<ge.storage&&(O+=P-Z),ve.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),ve.__offset=O,O+=ge.storage}}}const b=O%P;return b>0&&(O+=P-b),D.__size=O,D.__cache={},this}function x(D){const z={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(z.boundary=4,z.storage=4):D.isVector2?(z.boundary=8,z.storage=8):D.isVector3||D.isColor?(z.boundary=16,z.storage=12):D.isVector4?(z.boundary=16,z.storage=16):D.isMatrix3?(z.boundary=48,z.storage=48):D.isMatrix4?(z.boundary=64,z.storage=64):D.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(z.boundary=16,z.storage=D.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",D),z}function B(D){const z=D.target;z.removeEventListener("dispose",B);const O=d.indexOf(z.__bindingPointIndex);d.splice(O,1),o.deleteBuffer(l[z.id]),delete l[z.id],delete u[z.id]}function G(){for(const D in l)o.deleteBuffer(l[D]);d=[],l={},u={}}return{bind:m,update:h,dispose:G}}const WA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function qA(){return Fi===null&&(Fi=new Cy(WA,16,16,Bs,ba),Fi.name="DFG_LUT",Fi.minFilter=On,Fi.magFilter=On,Fi.wrapS=Sa,Fi.wrapT=Sa,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class YA{constructor(e={}){const{canvas:i=ry(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:h=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:_=!1,outputBufferType:E=ci}=e;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const C=E,y=new Set([Zh,jh,Yh]),x=new Set([ci,Wi,jo,Zo,Wh,qh]),B=new Uint32Array(4),G=new Int32Array(4),D=new $;let z=null,O=null;const P=[],b=[];let N=null;this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const W=this;let V=!1,Q=null,pe=null,ve=null,J=null;this._outputColorSpace=xi;let I=0,H=0,ne=null,ge=-1,be=null;const L=new $t,Z=new $t;let Ee=null;const we=new ct(0);let Ie=0,se=i.width,Se=i.height,ye=1,He=null,nt=null;const Ke=new $t(0,0,se,Se),Wt=new $t(0,0,se,Se);let ft=!1;const vt=new tp;let xt=!1,dt=!1;const en=new Jt,tn=new $,nn=new $t,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function an(){return ne===null?ye:1}let Y=s;function Ft(A,q){return i.getContext(A,q)}try{const A={alpha:!0,depth:l,stencil:u,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:h,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kh}`),i.addEventListener("webglcontextlost",jt,!1),i.addEventListener("webglcontextrestored",Ut,!1),i.addEventListener("webglcontextcreationerror",Zn,!1),Y===null){const q="webgl2";if(Y=Ft(q,A),Y===null)throw Ft(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw bt("WebGLRenderer: "+A.message),A}let wt,U,M,K,re,fe,Te,De,ue,de,Re,Fe,Le,Ue,Ze,Qe,it,X,Ae,me,Ce,ze,Me;function qe(){wt=new qT(Y),wt.init(),Ce=new zA(Y,wt),U=new FT(Y,wt,e,Ce),M=new PA(Y,wt),U.reversedDepthBuffer&&_&&M.buffers.depth.setReversed(!0),pe=Y.createFramebuffer(),ve=Y.createFramebuffer(),J=Y.createFramebuffer(),K=new ZT(Y),re=new MA,fe=new IA(Y,wt,M,re,U,Ce,K),Te=new WT(W),De=new $y(Y),ze=new IT(Y,De),ue=new YT(Y,De,K,ze),de=new QT(Y,ue,De,ze,K),X=new KT(Y,U,fe),Ze=new BT(re),Re=new SA(W,Te,wt,U,ze,Ze),Fe=new kA(W,re),Le=new EA,Ue=new CA(wt),it=new PT(W,Te,M,de,T,m),Qe=new OA(W,de,U),Me=new XA(Y,K,U,M),Ae=new zT(Y,wt,K),me=new jT(Y,wt,K),K.programs=Re.programs,W.capabilities=U,W.extensions=wt,W.properties=re,W.renderLists=Le,W.shadowMap=Qe,W.state=M,W.info=K}qe(),C!==ci&&(N=new $T(C,i.width,i.height,p,l,u));const Ve=new GA(W,Y);this.xr=Ve,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const A=wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(se,Se,!1))},this.getSize=function(A){return A.set(se,Se)},this.setSize=function(A,q,oe=!0){if(Ve.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}se=A,Se=q,i.width=Math.floor(A*ye),i.height=Math.floor(q*ye),oe===!0&&(i.style.width=A+"px",i.style.height=q+"px"),N!==null&&N.setSize(i.width,i.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(se*ye,Se*ye).floor()},this.setDrawingBufferSize=function(A,q,oe){se=A,Se=q,ye=oe,i.width=Math.floor(A*oe),i.height=Math.floor(q*oe),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(C===ci){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(Ke)},this.setViewport=function(A,q,oe,ie){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,q,oe,ie),M.viewport(L.copy(Ke).multiplyScalar(ye).round())},this.getScissor=function(A){return A.copy(Wt)},this.setScissor=function(A,q,oe,ie){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,q,oe,ie),M.scissor(Z.copy(Wt).multiplyScalar(ye).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){M.setScissorTest(ft=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,oe=!0){let ie=0;if(A){let ae=!1;if(ne!==null){const Oe=ne.texture.format;ae=y.has(Oe)}if(ae){const Oe=ne.texture.type,Ge=x.has(Oe),Ne=it.getClearColor(),Xe=it.getClearAlpha(),ke=Ne.r,Je=Ne.g,rt=Ne.b;Ge?(B[0]=ke,B[1]=Je,B[2]=rt,B[3]=Xe,Y.clearBufferuiv(Y.COLOR,0,B)):(G[0]=ke,G[1]=Je,G[2]=rt,G[3]=Xe,Y.clearBufferiv(Y.COLOR,0,G))}else ie|=Y.COLOR_BUFFER_BIT}q&&(ie|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ie|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Y.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Q=A},this.dispose=function(){i.removeEventListener("webglcontextlost",jt,!1),i.removeEventListener("webglcontextrestored",Ut,!1),i.removeEventListener("webglcontextcreationerror",Zn,!1),it.dispose(),Le.dispose(),Ue.dispose(),re.dispose(),Te.dispose(),de.dispose(),ze.dispose(),Me.dispose(),Re.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",un),Ve.removeEventListener("sessionend",bn),Bn.stop()};function jt(A){A.preventDefault(),l_("WebGLRenderer: Context Lost."),V=!0}function Ut(){l_("WebGLRenderer: Context Restored."),V=!1;const A=K.autoReset,q=Qe.enabled,oe=Qe.autoUpdate,ie=Qe.needsUpdate,ae=Qe.type;qe(),K.autoReset=A,Qe.enabled=q,Qe.autoUpdate=oe,Qe.needsUpdate=ie,Qe.type=ae}function Zn(A){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Kn(A){const q=A.target;q.removeEventListener("dispose",Kn),Xr(q)}function Xr(A){Wr(A),re.remove(A)}function Wr(A){const q=re.get(A).programs;q!==void 0&&(q.forEach(function(oe){Re.releaseProgram(oe)}),A.isShaderMaterial&&Re.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,oe,ie,ae,Oe){q===null&&(q=on);const Ge=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=wa(A,q,oe,ie,ae);M.setMaterial(ie,Ge);let Xe=oe.index,ke=1;if(ie.wireframe===!0){if(Xe=ue.getWireframeAttribute(oe),Xe===void 0)return;ke=2}const Je=oe.drawRange,rt=oe.attributes.position;let je=Je.start*ke,Tt=(Je.start+Je.count)*ke;Oe!==null&&(je=Math.max(je,Oe.start*ke),Tt=Math.min(Tt,(Oe.start+Oe.count)*ke)),Xe!==null?(je=Math.max(je,0),Tt=Math.min(Tt,Xe.count)):rt!=null&&(je=Math.max(je,0),Tt=Math.min(Tt,rt.count));const Zt=Tt-je;if(Zt<0||Zt===1/0)return;ze.setup(ae,ie,Ne,oe,Xe);let Vt,Nt=Ae;if(Xe!==null&&(Vt=De.get(Xe),Nt=me,Nt.setIndex(Vt)),ae.isMesh)ie.wireframe===!0?(M.setLineWidth(ie.wireframeLinewidth*an()),Nt.setMode(Y.LINES)):Nt.setMode(Y.TRIANGLES);else if(ae.isLine){let Lt=ie.linewidth;Lt===void 0&&(Lt=1),M.setLineWidth(Lt*an()),ae.isLineSegments?Nt.setMode(Y.LINES):ae.isLineLoop?Nt.setMode(Y.LINE_LOOP):Nt.setMode(Y.LINE_STRIP)}else ae.isPoints?Nt.setMode(Y.POINTS):ae.isSprite&&Nt.setMode(Y.TRIANGLES);if(ae.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const Lt=ae._multiDrawStarts,Be=ae._multiDrawCounts,Dn=ae._multiDrawCount,ht=Xe?De.get(Xe).bytesPerElement:1,_n=re.get(ie).currentProgram.getUniforms();for(let Qn=0;Qn<Dn;Qn++)_n.setValue(Y,"_gl_DrawID",Qn),Nt.render(Lt[Qn]/ht,Be[Qn])}else if(ae.isInstancedMesh)Nt.renderInstances(je,Zt,ae.count);else if(oe.isInstancedBufferGeometry){const Lt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Be=Math.min(oe.instanceCount,Lt);Nt.renderInstances(je,Zt,Be)}else Nt.render(je,Zt)};function qr(A,q,oe){A.transparent===!0&&A.side===xa&&A.forceSinglePass===!1?(A.side=Yn,A.needsUpdate=!0,Ra(A,q,oe),A.side=os,A.needsUpdate=!0,Ra(A,q,oe),A.side=xa):Ra(A,q,oe)}this.compile=function(A,q,oe=null){oe===null&&(oe=A),O=Ue.get(oe),O.init(q),b.push(O),oe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(O.pushLight(ae),ae.castShadow&&O.pushShadow(ae))}),A!==oe&&A.traverseVisible(function(ae){ae.isLight&&ae.layers.test(q.layers)&&(O.pushLight(ae),ae.castShadow&&O.pushShadow(ae))}),O.setupLights();const ie=new Set;return A.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Oe=ae.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){const Ne=Oe[Ge];qr(Ne,oe,ae),ie.add(Ne)}else qr(Oe,oe,ae),ie.add(Oe)}),O=b.pop(),ie},this.compileAsync=function(A,q,oe=null){const ie=this.compile(A,q,oe);return new Promise(ae=>{function Oe(){if(ie.forEach(function(Ge){re.get(Ge).currentProgram.isReady()&&ie.delete(Ge)}),ie.size===0){ae(A);return}setTimeout(Oe,10)}wt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Vs=null;function Ui(A){Vs&&Vs(A)}function un(){Bn.stop()}function bn(){Bn.start()}const Bn=new zv;Bn.setAnimationLoop(Ui),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(A){Vs=A,Ve.setAnimationLoop(A),A===null?Bn.stop():Bn.start()},Ve.addEventListener("sessionstart",un),Ve.addEventListener("sessionend",bn),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;Q!==null&&Q.renderStart(A,q);const oe=Ve.enabled===!0&&Ve.isPresenting===!0,ie=N!==null&&(ne===null||oe)&&N.begin(W,ne);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(q),q=Ve.getCamera()),A.isScene===!0&&A.onBeforeRender(W,A,q,ne),O=Ue.get(A,b.length),O.init(q),O.state.textureUnits=fe.getTextureUnits(),b.push(O),en.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),vt.setFromProjectionMatrix(en,Gi,q.reversedDepth),dt=this.localClippingEnabled,xt=Ze.init(this.clippingPlanes,dt),z=Le.get(A,P.length),z.init(),P.push(z),Ve.enabled===!0&&Ve.isPresenting===!0){const Ge=W.xr.getDepthSensingMesh();Ge!==null&&cs(Ge,q,-1/0,W.sortObjects)}cs(A,q,0,W.sortObjects),z.finish(),W.sortObjects===!0&&z.sort(He,nt,q.reversedDepth),Xt=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,Xt&&it.addToRenderList(z,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),xt===!0&&Ze.beginShadows();const ae=O.state.shadowsArray;if(Qe.render(ae,A,q),xt===!0&&Ze.endShadows(),(ie&&N.hasRenderPass())===!1){const Ge=z.opaque,Ne=z.transmissive;if(O.setupLights(),q.isArrayCamera){const Xe=q.cameras;if(Ne.length>0)for(let ke=0,Je=Xe.length;ke<Je;ke++){const rt=Xe[ke];tl(Ge,Ne,A,rt)}Xt&&it.render(A);for(let ke=0,Je=Xe.length;ke<Je;ke++){const rt=Xe[ke];el(z,A,rt,rt.viewport)}}else Ne.length>0&&tl(Ge,Ne,A,q),Xt&&it.render(A),el(z,A,q)}ne!==null&&H===0&&(fe.updateMultisampleRenderTarget(ne),fe.updateRenderTargetMipmap(ne)),ie&&N.end(W),A.isScene===!0&&A.onAfterRender(W,A,q),ze.resetDefaultState(),ge=-1,be=null,b.pop(),b.length>0?(O=b[b.length-1],fe.setTextureUnits(O.state.textureUnits),xt===!0&&Ze.setGlobalState(W.clippingPlanes,O.state.camera)):O=null,P.pop(),P.length>0?z=P[P.length-1]:z=null,Q!==null&&Q.renderEnd()};function cs(A,q,oe,ie){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLightProbeGrid)O.pushLightProbeGrid(A);else if(A.isLight)O.pushLight(A),A.castShadow&&O.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||vt.intersectsSprite(A)){ie&&nn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(en);const Ge=de.update(A),Ne=A.material;Ne.visible&&z.push(A,Ge,Ne,oe,nn.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||vt.intersectsObject(A))){const Ge=de.update(A),Ne=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),nn.copy(A.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),nn.copy(Ge.boundingSphere.center)),nn.applyMatrix4(A.matrixWorld).applyMatrix4(en)),Array.isArray(Ne)){const Xe=Ge.groups;for(let ke=0,Je=Xe.length;ke<Je;ke++){const rt=Xe[ke],je=Ne[rt.materialIndex];je&&je.visible&&z.push(A,Ge,je,oe,nn.z,rt)}}else Ne.visible&&z.push(A,Ge,Ne,oe,nn.z,null)}}const Oe=A.children;for(let Ge=0,Ne=Oe.length;Ge<Ne;Ge++)cs(Oe[Ge],q,oe,ie)}function el(A,q,oe,ie){const{opaque:ae,transmissive:Oe,transparent:Ge}=A;O.setupLightsView(oe),xt===!0&&Ze.setGlobalState(W.clippingPlanes,oe),ie&&M.viewport(L.copy(ie)),ae.length>0&&us(ae,q,oe),Oe.length>0&&us(Oe,q,oe),Ge.length>0&&us(Ge,q,oe),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function tl(A,q,oe,ie){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[ie.id]===void 0){const je=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[ie.id]=new ki(1,1,{generateMipmaps:!0,type:je?ba:ci,minFilter:Is,samples:Math.max(4,U.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Oe=O.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||L;Oe.setSize(Ge.z*W.transmissionResolutionScale,Ge.w*W.transmissionResolutionScale);const Ne=W.getRenderTarget(),Xe=W.getActiveCubeFace(),ke=W.getActiveMipmapLevel();W.setRenderTarget(Oe),W.getClearColor(we),Ie=W.getClearAlpha(),Ie<1&&W.setClearColor(16777215,.5),W.clear(),Xt&&it.render(oe);const Je=W.toneMapping;W.toneMapping=Vi;const rt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),O.setupLightsView(ie),xt===!0&&Ze.setGlobalState(W.clippingPlanes,ie),us(A,oe,ie),fe.updateMultisampleRenderTarget(Oe),fe.updateRenderTargetMipmap(Oe),wt.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Tt=0,Zt=q.length;Tt<Zt;Tt++){const Vt=q[Tt],{object:Nt,geometry:Lt,material:Be,group:Dn}=Vt;if(Be.side===xa&&Nt.layers.test(ie.layers)){const ht=Be.side;Be.side=Yn,Be.needsUpdate=!0,Aa(Nt,oe,ie,Lt,Be,Dn),Be.side=ht,Be.needsUpdate=!0,je=!0}}je===!0&&(fe.updateMultisampleRenderTarget(Oe),fe.updateRenderTargetMipmap(Oe))}W.setRenderTarget(Ne,Xe,ke),W.setClearColor(we,Ie),rt!==void 0&&(ie.viewport=rt),W.toneMapping=Je}function us(A,q,oe){const ie=q.isScene===!0?q.overrideMaterial:null;for(let ae=0,Oe=A.length;ae<Oe;ae++){const Ge=A[ae],{object:Ne,geometry:Xe,group:ke}=Ge;let Je=Ge.material;Je.allowOverride===!0&&ie!==null&&(Je=ie),Ne.layers.test(oe.layers)&&Aa(Ne,q,oe,Xe,Je,ke)}}function Aa(A,q,oe,ie,ae,Oe){A.onBeforeRender(W,q,oe,ie,ae,Oe),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ae.onBeforeRender(W,q,oe,ie,A,Oe),ae.transparent===!0&&ae.side===xa&&ae.forceSinglePass===!1?(ae.side=Yn,ae.needsUpdate=!0,W.renderBufferDirect(oe,q,ie,ae,A,Oe),ae.side=os,ae.needsUpdate=!0,W.renderBufferDirect(oe,q,ie,ae,A,Oe),ae.side=xa):W.renderBufferDirect(oe,q,ie,ae,A,Oe),A.onAfterRender(W,q,oe,ie,ae,Oe)}function Ra(A,q,oe){q.isScene!==!0&&(q=on);const ie=re.get(A),ae=O.state.lights,Oe=O.state.shadowsArray,Ge=ae.state.version,Ne=Re.getParameters(A,ae.state,Oe,q,oe,O.state.lightProbeGridArray),Xe=Re.getProgramCacheKey(Ne);let ke=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,ie.fog=q.fog;const Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=Te.get(A.envMap||ie.environment,Je),ie.envMapRotation=ie.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",Kn),ke=new Map,ie.programs=ke);let rt=ke.get(Xe);if(rt!==void 0){if(ie.currentProgram===rt&&ie.lightsStateVersion===Ge)return Zi(A,Ne),rt}else Ne.uniforms=Re.getUniforms(A),Q!==null&&A.isNodeMaterial&&Q.build(A,oe,Ne),A.onBeforeCompile(Ne,W),rt=Re.acquireProgram(Ne,Xe),ke.set(Xe,rt),ie.uniforms=Ne.uniforms;const je=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=Ze.uniform),Zi(A,Ne),ie.needsLights=nl(A),ie.lightsStateVersion=Ge,ie.needsLights&&(je.ambientLightColor.value=ae.state.ambient,je.lightProbe.value=ae.state.probe,je.directionalLights.value=ae.state.directional,je.directionalLightShadows.value=ae.state.directionalShadow,je.spotLights.value=ae.state.spot,je.spotLightShadows.value=ae.state.spotShadow,je.rectAreaLights.value=ae.state.rectArea,je.ltc_1.value=ae.state.rectAreaLTC1,je.ltc_2.value=ae.state.rectAreaLTC2,je.pointLights.value=ae.state.point,je.pointLightShadows.value=ae.state.pointShadow,je.hemisphereLights.value=ae.state.hemi,je.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,je.spotLightMatrix.value=ae.state.spotLightMatrix,je.spotLightMap.value=ae.state.spotLightMap,je.pointShadowMatrix.value=ae.state.pointShadowMatrix),ie.lightProbeGrid=O.state.lightProbeGridArray.length>0,ie.currentProgram=rt,ie.uniformsList=null,rt}function ji(A){if(A.uniformsList===null){const q=A.currentProgram.getUniforms();A.uniformsList=kc.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Zi(A,q){const oe=re.get(A);oe.outputColorSpace=q.outputColorSpace,oe.batching=q.batching,oe.batchingColor=q.batchingColor,oe.instancing=q.instancing,oe.instancingColor=q.instancingColor,oe.instancingMorph=q.instancingMorph,oe.skinning=q.skinning,oe.morphTargets=q.morphTargets,oe.morphNormals=q.morphNormals,oe.morphColors=q.morphColors,oe.morphTargetsCount=q.morphTargetsCount,oe.numClippingPlanes=q.numClippingPlanes,oe.numIntersection=q.numClipIntersection,oe.vertexAlphas=q.vertexAlphas,oe.vertexTangents=q.vertexTangents,oe.toneMapping=q.toneMapping}function fs(A,q){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;D.setFromMatrixPosition(q.matrixWorld);for(let oe=0,ie=A.length;oe<ie;oe++){const ae=A[oe];if(ae.texture!==null&&ae.boundingBox.containsPoint(D))return ae}return null}function wa(A,q,oe,ie,ae){q.isScene!==!0&&(q=on),fe.resetTextureUnits();const Oe=q.fog,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?q.environment:null,Ne=ne===null?W.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Mt.workingColorSpace,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,ke=Te.get(ie.envMap||Ge,Xe),Je=ie.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,rt=!!oe.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),je=!!oe.morphAttributes.position,Tt=!!oe.morphAttributes.normal,Zt=!!oe.morphAttributes.color;let Vt=Vi;ie.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Vt=W.toneMapping);const Nt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Lt=Nt!==void 0?Nt.length:0,Be=re.get(ie),Dn=O.state.lights;if(xt===!0&&(dt===!0||A!==be)){const Dt=A===be&&ie.id===ge;Ze.setState(ie,A,Dt)}let ht=!1;ie.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Dn.state.version||Be.outputColorSpace!==Ne||ae.isBatchedMesh&&Be.batching===!1||!ae.isBatchedMesh&&Be.batching===!0||ae.isBatchedMesh&&Be.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Be.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Be.instancing===!1||!ae.isInstancedMesh&&Be.instancing===!0||ae.isSkinnedMesh&&Be.skinning===!1||!ae.isSkinnedMesh&&Be.skinning===!0||ae.isInstancedMesh&&Be.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Be.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Be.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Be.instancingMorph===!1&&ae.morphTexture!==null||Be.envMap!==ke||ie.fog===!0&&Be.fog!==Oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Ze.numPlanes||Be.numIntersection!==Ze.numIntersection)||Be.vertexAlphas!==Je||Be.vertexTangents!==rt||Be.morphTargets!==je||Be.morphNormals!==Tt||Be.morphColors!==Zt||Be.toneMapping!==Vt||Be.morphTargetsCount!==Lt||!!Be.lightProbeGrid!=O.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Be.__version=ie.version);let _n=Be.currentProgram;ht===!0&&(_n=Ra(ie,q,ae),Q&&ie.isNodeMaterial&&Q.onUpdateProgram(ie,_n,Be));let Qn=!1,Si=!1,Jn=!1;const Ot=_n.getUniforms(),Kt=Be.uniforms;if(M.useProgram(_n.program)&&(Qn=!0,Si=!0,Jn=!0),ie.id!==ge&&(ge=ie.id,Si=!0),Be.needsLights){const Dt=fs(O.state.lightProbeGridArray,ae);Be.lightProbeGrid!==Dt&&(Be.lightProbeGrid=Dt,Si=!0)}if(Qn||be!==A){M.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ot.setValue(Y,"projectionMatrix",A.projectionMatrix),Ot.setValue(Y,"viewMatrix",A.matrixWorldInverse);const Ni=Ot.map.cameraPosition;Ni!==void 0&&Ni.setValue(Y,tn.setFromMatrixPosition(A.matrixWorld)),U.logarithmicDepthBuffer&&Ot.setValue(Y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Ot.setValue(Y,"isOrthographic",A.isOrthographicCamera===!0),be!==A&&(be=A,Si=!0,Jn=!0)}if(Be.needsLights&&(Dn.state.directionalShadowMap.length>0&&Ot.setValue(Y,"directionalShadowMap",Dn.state.directionalShadowMap,fe),Dn.state.spotShadowMap.length>0&&Ot.setValue(Y,"spotShadowMap",Dn.state.spotShadowMap,fe),Dn.state.pointShadowMap.length>0&&Ot.setValue(Y,"pointShadowMap",Dn.state.pointShadowMap,fe)),ae.isSkinnedMesh){Ot.setOptional(Y,ae,"bindMatrix"),Ot.setOptional(Y,ae,"bindMatrixInverse");const Dt=ae.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Ot.setValue(Y,"boneTexture",Dt.boneTexture,fe))}ae.isBatchedMesh&&(Ot.setOptional(Y,ae,"batchingTexture"),Ot.setValue(Y,"batchingTexture",ae._matricesTexture,fe),Ot.setOptional(Y,ae,"batchingIdTexture"),Ot.setValue(Y,"batchingIdTexture",ae._indirectTexture,fe),Ot.setOptional(Y,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Ot.setValue(Y,"batchingColorTexture",ae._colorsTexture,fe));const Mi=oe.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&X.update(ae,oe,_n),(Si||Be.receiveShadow!==ae.receiveShadow)&&(Be.receiveShadow=ae.receiveShadow,Ot.setValue(Y,"receiveShadow",ae.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&q.environment!==null&&(Kt.envMapIntensity.value=q.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=qA()),Si){if(Ot.setValue(Y,"toneMappingExposure",W.toneMappingExposure),Be.needsLights&&fn(Kt,Jn),Oe&&ie.fog===!0&&Fe.refreshFogUniforms(Kt,Oe),Fe.refreshMaterialUniforms(Kt,ie,ye,Se,O.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.lightProbeGrid){const Dt=Be.lightProbeGrid;Kt.probesSH.value=Dt.texture,Kt.probesMin.value.copy(Dt.boundingBox.min),Kt.probesMax.value.copy(Dt.boundingBox.max),Kt.probesResolution.value.copy(Dt.resolution)}kc.upload(Y,ji(Be),Kt,fe)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(kc.upload(Y,ji(Be),Kt,fe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Ot.setValue(Y,"center",ae.center),Ot.setValue(Y,"modelViewMatrix",ae.modelViewMatrix),Ot.setValue(Y,"normalMatrix",ae.normalMatrix),Ot.setValue(Y,"modelMatrix",ae.matrixWorld),ie.uniformsGroups!==void 0){const Dt=ie.uniformsGroups;for(let Ni=0,Ca=Dt.length;Ni<Ca;Ni++){const ds=Dt[Ni];Me.update(ds,_n),Me.bind(ds,_n)}}return _n}function fn(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function nl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(A,q,oe){const ie=re.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),re.get(A.texture).__webglTexture=q,re.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:oe,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){const oe=re.get(A);oe.__webglFramebuffer=q,oe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,oe=0){ne=A,I=q,H=oe;let ie=null,ae=!1,Oe=!1;if(A){const Ne=re.get(A);if(Ne.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(Y.FRAMEBUFFER,Ne.__webglFramebuffer),L.copy(A.viewport),Z.copy(A.scissor),Ee=A.scissorTest,M.viewport(L),M.scissor(Z),M.setScissorTest(Ee),ge=-1;return}else if(Ne.__webglFramebuffer===void 0)fe.setupRenderTarget(A);else if(Ne.__hasExternalTextures)fe.rebindTextures(A,re.get(A.texture).__webglTexture,re.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(Ne.__boundDepthTexture!==Je){if(Je!==null&&re.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(A)}}const Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Oe=!0);const ke=re.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ke[q])?ie=ke[q][oe]:ie=ke[q],ae=!0):A.samples>0&&fe.useMultisampledRTT(A)===!1?ie=re.get(A).__webglMultisampledFramebuffer:Array.isArray(ke)?ie=ke[oe]:ie=ke,L.copy(A.viewport),Z.copy(A.scissor),Ee=A.scissorTest}else L.copy(Ke).multiplyScalar(ye).floor(),Z.copy(Wt).multiplyScalar(ye).floor(),Ee=ft;if(oe!==0&&(ie=pe),M.bindFramebuffer(Y.FRAMEBUFFER,ie)&&M.drawBuffers(A,ie),M.viewport(L),M.scissor(Z),M.setScissorTest(Ee),ae){const Ne=re.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ne.__webglTexture,oe)}else if(Oe){const Ne=q;for(let Xe=0;Xe<A.textures.length;Xe++){const ke=re.get(A.textures[Xe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Xe,ke.__webglTexture,oe,Ne)}}else if(A!==null&&oe!==0){const Ne=re.get(A.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ne.__webglTexture,oe)}ge=-1},this.readRenderTargetPixels=function(A,q,oe,ie,ae,Oe,Ge,Ne=0){if(!(A&&A.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){M.bindFramebuffer(Y.FRAMEBUFFER,Xe);try{const ke=A.textures[Ne],Je=ke.format,rt=ke.type;if(A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne),!U.textureFormatReadable(Je)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(rt)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-ie&&oe>=0&&oe<=A.height-ae&&Y.readPixels(q,oe,ie,ae,Ce.convert(Je),Ce.convert(rt),Oe)}finally{const ke=ne!==null?re.get(ne).__webglFramebuffer:null;M.bindFramebuffer(Y.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,q,oe,ie,ae,Oe,Ge,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=re.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe)if(q>=0&&q<=A.width-ie&&oe>=0&&oe<=A.height-ae){M.bindFramebuffer(Y.FRAMEBUFFER,Xe);const ke=A.textures[Ne],Je=ke.format,rt=ke.type;if(A.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Ne),!U.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,je),Y.bufferData(Y.PIXEL_PACK_BUFFER,Oe.byteLength,Y.STREAM_READ),Y.readPixels(q,oe,ie,ae,Ce.convert(Je),Ce.convert(rt),0);const Tt=ne!==null?re.get(ne).__webglFramebuffer:null;M.bindFramebuffer(Y.FRAMEBUFFER,Tt);const Zt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await oy(Y,Zt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,je),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Oe),Y.deleteBuffer(je),Y.deleteSync(Zt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,oe=0){const ie=Math.pow(2,-oe),ae=Math.floor(A.image.width*ie),Oe=Math.floor(A.image.height*ie),Ge=q!==null?q.x:0,Ne=q!==null?q.y:0;fe.setTexture2D(A,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,oe,0,0,Ge,Ne,ae,Oe),M.unbindTexture()},this.copyTextureToTexture=function(A,q,oe=null,ie=null,ae=0,Oe=0){let Ge,Ne,Xe,ke,Je,rt,je,Tt,Zt;const Vt=A.isCompressedTexture?A.mipmaps[Oe]:A.image;if(oe!==null)Ge=oe.max.x-oe.min.x,Ne=oe.max.y-oe.min.y,Xe=oe.isBox3?oe.max.z-oe.min.z:1,ke=oe.min.x,Je=oe.min.y,rt=oe.isBox3?oe.min.z:0;else{const Kt=Math.pow(2,-ae);Ge=Math.floor(Vt.width*Kt),Ne=Math.floor(Vt.height*Kt),A.isDataArrayTexture?Xe=Vt.depth:A.isData3DTexture?Xe=Math.floor(Vt.depth*Kt):Xe=1,ke=0,Je=0,rt=0}ie!==null?(je=ie.x,Tt=ie.y,Zt=ie.z):(je=0,Tt=0,Zt=0);const Nt=Ce.convert(q.format),Lt=Ce.convert(q.type);let Be;q.isData3DTexture?(fe.setTexture3D(q,0),Be=Y.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(fe.setTexture2DArray(q,0),Be=Y.TEXTURE_2D_ARRAY):(fe.setTexture2D(q,0),Be=Y.TEXTURE_2D),M.activeTexture(Y.TEXTURE0),M.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,q.flipY),M.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),M.pixelStorei(Y.UNPACK_ALIGNMENT,q.unpackAlignment);const Dn=M.getParameter(Y.UNPACK_ROW_LENGTH),ht=M.getParameter(Y.UNPACK_IMAGE_HEIGHT),_n=M.getParameter(Y.UNPACK_SKIP_PIXELS),Qn=M.getParameter(Y.UNPACK_SKIP_ROWS),Si=M.getParameter(Y.UNPACK_SKIP_IMAGES);M.pixelStorei(Y.UNPACK_ROW_LENGTH,Vt.width),M.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Vt.height),M.pixelStorei(Y.UNPACK_SKIP_PIXELS,ke),M.pixelStorei(Y.UNPACK_SKIP_ROWS,Je),M.pixelStorei(Y.UNPACK_SKIP_IMAGES,rt);const Jn=A.isDataArrayTexture||A.isData3DTexture,Ot=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){const Kt=re.get(A),Mi=re.get(q),Dt=re.get(Kt.__renderTarget),Ni=re.get(Mi.__renderTarget);M.bindFramebuffer(Y.READ_FRAMEBUFFER,Dt.__webglFramebuffer),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Ca=0;Ca<Xe;Ca++)Jn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,re.get(A).__webglTexture,ae,rt+Ca),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,re.get(q).__webglTexture,Oe,Zt+Ca)),Y.blitFramebuffer(ke,Je,Ge,Ne,je,Tt,Ge,Ne,Y.DEPTH_BUFFER_BIT,Y.NEAREST);M.bindFramebuffer(Y.READ_FRAMEBUFFER,null),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(ae!==0||A.isRenderTargetTexture||re.has(A)){const Kt=re.get(A),Mi=re.get(q);M.bindFramebuffer(Y.READ_FRAMEBUFFER,ve),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,J);for(let Dt=0;Dt<Xe;Dt++)Jn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Kt.__webglTexture,ae,rt+Dt):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Kt.__webglTexture,ae),Ot?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Mi.__webglTexture,Oe,Zt+Dt):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mi.__webglTexture,Oe),ae!==0?Y.blitFramebuffer(ke,Je,Ge,Ne,je,Tt,Ge,Ne,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ot?Y.copyTexSubImage3D(Be,Oe,je,Tt,Zt+Dt,ke,Je,Ge,Ne):Y.copyTexSubImage2D(Be,Oe,je,Tt,ke,Je,Ge,Ne);M.bindFramebuffer(Y.READ_FRAMEBUFFER,null),M.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ot?A.isDataTexture||A.isData3DTexture?Y.texSubImage3D(Be,Oe,je,Tt,Zt,Ge,Ne,Xe,Nt,Lt,Vt.data):q.isCompressedArrayTexture?Y.compressedTexSubImage3D(Be,Oe,je,Tt,Zt,Ge,Ne,Xe,Nt,Vt.data):Y.texSubImage3D(Be,Oe,je,Tt,Zt,Ge,Ne,Xe,Nt,Lt,Vt):A.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Oe,je,Tt,Ge,Ne,Nt,Lt,Vt.data):A.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Oe,je,Tt,Vt.width,Vt.height,Nt,Vt.data):Y.texSubImage2D(Y.TEXTURE_2D,Oe,je,Tt,Ge,Ne,Nt,Lt,Vt);M.pixelStorei(Y.UNPACK_ROW_LENGTH,Dn),M.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ht),M.pixelStorei(Y.UNPACK_SKIP_PIXELS,_n),M.pixelStorei(Y.UNPACK_SKIP_ROWS,Qn),M.pixelStorei(Y.UNPACK_SKIP_IMAGES,Si),Oe===0&&q.generateMipmaps&&Y.generateMipmap(Be),M.unbindTexture()},this.initRenderTarget=function(A){re.get(A).__webglFramebuffer===void 0&&fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?fe.setTextureCube(A,0):A.isData3DTexture?fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?fe.setTexture2DArray(A,0):fe.setTexture2D(A,0),M.unbindTexture()},this.resetState=function(){I=0,H=0,ne=null,M.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),i.unpackColorSpace=Mt._getUnpackColorSpace()}}const jA={zomato:{short:"Zomato data",title:"Can you ask a warehouse about a restaurant review?",plate:"From raw extracts to answers",caption:"Architecture schematic. The SQL and review retrieval paths use the same warehouse; a separate evaluation gate checks releases.",takeaway:"Making the data queryable was only half the work. The evaluation gate made answer quality something I could check before shipping."},deals:{short:"Deal discovery",title:"A low price isn’t always a good deal.",plate:"How a listing becomes an alert",caption:"Decision flow. A listing qualifies when its asking price is at least $50 below the ensemble estimate.",takeaway:"The price estimate was useful only if it led to a clear decision: alert or keep watching."},sentiment:{short:"Sentiment model",title:"A model can look accurate and still miss the feedback that matters.",plate:"What changed across experiments",caption:"Macro F1, baseline vs. best run, shown on the full 0–1 scale. Each sentiment class counts equally.",takeaway:"With roughly four in five reviews in one class, macro F1 gave me a better way to judge whether the model was learning the smaller classes."},freight:{short:"FreightAI",title:"A freight quote has to answer more than ‘How much?’",plate:"Four signals, one quote",caption:"Team architecture schematic. My hands-on focus was ML pricing and customs retrieval.",takeaway:"As team lead, I worked on pricing and customs retrieval while helping bring all four inputs into one quote workflow."},gpt2:{short:"Inside GPT-2",title:"What happens before GPT-2 picks its next word?",plate:"A map of what I inspected",caption:"Schematic of 12 layers and 12 heads per layer. The colored groups show aggregate layer-0 counts, not head positions or measured attention weights.",takeaway:"Logit Lens and Jacobian Lens gave me two ways to inspect next-token signals. Looking at individual heads revealed patterns the final prediction alone couldn’t show."},vaccination:{short:"Forecasting",title:"Would the best forecast still win on a different date?",plate:"Change the window, check the winner",caption:"Aggregate result across four test windows; markers are grouped by outcome, not chronological order.",takeaway:"A single holdout wasn’t enough to pick a model. ARIMA(2,1,2) led on both MAE and MAPE in three of the four windows."},microstructure:{short:"Microstructure",title:"How much can you compress before the material loses its detail?",plate:"From micrograph to latent code and back",caption:"Illustrative encoder–decoder schematic, not a microscope image or a measured reconstruction.",takeaway:"The key trade-off is image size versus structural detail. A smaller representation is only useful if the decoded image preserves the material features people inspect."}};function sv({compact:o=!1}){return w.jsxs("svg",{viewBox:"0 0 108 86","aria-hidden":"true",children:[w.jsx("rect",{width:"108",height:"86",rx:"6",fill:"currentColor",opacity:".12"}),w.jsxs("g",{fill:"none",stroke:"currentColor",strokeWidth:o?1.25:1.6,children:[w.jsx("path",{d:"M0 22 22 16 38 29 34 53 16 63 0 56 M22 16 26 0 M38 29 60 19 78 31 81 55 64 68 34 53 M60 19 62 0 M78 31 96 21 108 27 M96 21 94 0 M81 55 103 66 108 61 M103 66 98 86 M64 68 58 86 M16 63 21 86"}),!o&&w.jsx("path",{opacity:".55",d:"M5 8 15 17 M40 9 52 16 M48 38 55 45 M53 36 62 45 M58 34 67 42 M6 41 17 48 M10 38 22 46 M84 71 91 77 M36 71 43 79"})]})]})}function ZA({id:o}){switch(o){case"zomato":return w.jsxs("div",{className:"story-pipeline",children:[w.jsxs("div",{className:"diagram-chain",children:[w.jsx("b",{children:"AWS S3"}),w.jsx(fc,{}),w.jsx("b",{children:"Airflow + dbt"}),w.jsx(fc,{}),w.jsx("b",{children:"Snowflake"})]}),w.jsxs("div",{className:"diagram-branch",children:[w.jsx("span",{children:"Ask with SQL"}),w.jsx("span",{children:"Find similar reviews"})]}),w.jsxs("div",{className:"diagram-output",children:["Release gate ",w.jsx("strong",{children:"20 evaluation cases"})]})]});case"deals":return w.jsxs("div",{className:"story-deals",children:[w.jsx("div",{className:"diagram-kicker",children:"3 RSS feeds · checked every 5 minutes"}),w.jsxs("div",{className:"diagram-branch three",children:[w.jsx("span",{children:"Llama 3.1 8B"}),w.jsx("span",{children:"Random Forest"}),w.jsx("span",{children:"Frontier model"})]}),w.jsxs("div",{className:"diagram-output",children:["Alert rule ",w.jsx("strong",{children:"Estimate − asking price ≥ $50"})]})]});case"sentiment":return w.jsxs("div",{className:"story-chart",role:"img","aria-label":"Macro F1 rose from 0.557 to 0.610 on a zero to one scale",children:[w.jsxs("div",{className:"metric-row",children:[w.jsx("span",{children:"Baseline"}),w.jsx("div",{children:w.jsx("i",{style:{width:"55.7%"}})}),w.jsx("b",{children:"0.557"})]}),w.jsxs("div",{className:"metric-row best",children:[w.jsx("span",{children:"Best run"}),w.jsx("div",{children:w.jsx("i",{style:{width:"61%"}})}),w.jsx("b",{children:"0.610"})]}),w.jsxs("div",{className:"metric-scale",children:[w.jsx("small",{children:"0"}),w.jsx("small",{children:"0.5"}),w.jsx("small",{children:"1.0"})]})]});case"freight":return w.jsxs("div",{className:"story-freight",children:[w.jsxs("div",{className:"diagram-branch three freight-signals",children:[w.jsx("span",{children:"ML pricing"}),w.jsx("span",{children:"Routing"}),w.jsx("span",{children:"Marine weather"}),w.jsx("span",{children:"Customs RAG"})]}),w.jsxs("div",{className:"diagram-output",children:["One workflow ",w.jsx("strong",{children:"Priced quote + route plan"})]})]});case"gpt2":return w.jsxs("div",{className:"story-transformer",children:[w.jsx("div",{className:"head-matrix","aria-hidden":"true",children:Array.from({length:144},(e,i)=>w.jsx("i",{className:i<4?"current":i<12?"start":""},i))}),w.jsxs("div",{className:"head-legend",children:[w.jsx("strong",{children:"144 heads"}),w.jsx("span",{children:"12 layers × 12 heads"}),w.jsxs("span",{children:[w.jsx("i",{}),"4 current-token"]}),w.jsxs("span",{children:[w.jsx("i",{}),"8 sequence-start"]})]})]});case"vaccination":return w.jsxs("div",{className:"story-windows",children:[w.jsx("div",{className:"diagram-kicker",children:"ARIMA(2,1,2) · leading on MAE and MAPE"}),w.jsxs("div",{className:"window-tiles",children:[w.jsx("span",{children:"Win"}),w.jsx("span",{children:"Win"}),w.jsx("span",{children:"Win"}),w.jsx("span",{children:"Other"})]}),w.jsxs("div",{className:"diagram-output",children:[w.jsx("strong",{children:"3 of 4"})," test windows"]})]});default:return w.jsxs("div",{className:"story-grain",children:[w.jsxs("div",{children:[w.jsx(sv,{}),w.jsx("small",{children:"Input"})]}),w.jsx(fc,{}),w.jsxs("div",{className:"latent",children:[w.jsx("span",{"aria-hidden":"true",children:"▦"}),w.jsx("small",{children:"Latent code"})]}),w.jsx(fc,{}),w.jsxs("div",{children:[w.jsx(sv,{compact:!0}),w.jsx("small",{children:"Reconstruction"})]})]})}}const KA=[{id:"reading-data",no:"I",title:"Reading the data",detail:"A restaurant review can be a row in a warehouse or a sentence with a complaint buried inside it. Two projects, two ways of reading it."},{id:"making-decisions",no:"II",title:"Making decisions",detail:"A number on a screen isn’t the end of the job. A shipper needs a usable quote; a shopper needs to know when to act."},{id:"checking-the-work",no:"III",title:"Checking the work",detail:"Look inside the model. Change the test dates. Put the reconstruction beside the original. Each check catches something different."}],QA={zomato:"Find out why customers leave low ratings",sentiment:"Catch negative and neutral reviews reliably",freight:"Give shippers one quote they can act on",deals:"Spot deals worth acting on before they disappear",gpt2:"See how GPT-2 forms its next-token prediction",vaccination:"Find a vaccination forecast that holds up over time",microstructure:"Compress microscope images without losing useful detail"},JA={zomato:"I built a daily data pipeline that loads Zomato data into Snowflake. You can ask a question in plain English: the system queries the tables for numbers or retrieves relevant reviews for explanations.",sentiment:"I trained a model to label customer reviews as positive, neutral, or negative, then served it through a FastAPI endpoint. Since about 80% of the reviews belonged to one class, I used a score that gives each class equal weight.",freight:"Our team built a system that combines a freight price and route plan with weather risks and customs requirements. I led the team and worked directly on price estimation and customs retrieval.",deals:"I built a system that checks three deal feeds every five minutes and combines three models to estimate what a product is worth. The dashboard flags a listing when its price is at least $50 below that estimate.",gpt2:"At IIT Kharagpur, I recorded what happened inside GPT-2 across 12 layers. I used two analysis methods to trace how the prediction developed and looked at what each attention head focused on.",vaccination:"I compared five forecasting approaches on COVID-19 vaccination data. Instead of picking the winner from one two-week test, I checked how each method performed across four test windows.",microstructure:"I built this as an independent computer vision project. My encoder turns a materials micrograph into a compact representation, and my decoder reconstructs the image so I can compare it with the original."},$A={zomato:"The pipeline loads 35M+ rows. I added 20 test questions to catch bad answers before release.",sentiment:"Across 14 experiments, macro F1 rose from 0.557 to 0.610.",freight:"One quote brings together four inputs that would otherwise be checked separately.",deals:"The alert has a clear rule: being cheap is not enough; it has to be cheap for that product.",gpt2:"In the first layer, four heads focused on the current token and eight on the start of the sequence.",vaccination:"ARIMA(2,1,2) led on both error measures in three of the four windows.",microstructure:"Comparing the input and reconstruction shows which features are worth preserving when the image is compressed."},Wv=[["zomato","sentiment"],["freight","deals"],["gpt2","vaccination","microstructure"]],va=o=>"/projects/"+o+"/",eR={zomato:"Find answers in restaurant reviews",sentiment:"Detect sentiment across uneven review categories",freight:"Combine pricing, routing, weather, and customs in one quote",deals:"Flag listings priced below their estimated value",gpt2:"Trace what happens before the next token",vaccination:"Test forecasts across multiple time windows",microstructure:"Compress and reconstruct materials micrographs"},tR={zomato:"A single search method couldn’t serve both jobs. I kept structured questions on the SQL path and used retrieval when the answer depended on what customers wrote.",sentiment:"Improving the overall accuracy wasn’t enough with one class dominating the dataset. I used macro F1 to compare models because it gives each class equal weight.",freight:"The workflow keeps pricing, routing, weather, and customs as separate steps, then combines their outputs. My hands-on work focused on price estimation and customs retrieval.",deals:"I kept the alert rule separate from the price model. That makes it possible to change how selective alerts are without reinventing the model.",gpt2:"I looked at two levels of the problem: how attention heads behaved and how signals in the hidden states related to the next-token prediction.",vaccination:"I compared the same methods over multiple time windows. The result is a comparison under changing test dates, not a promise about future accuracy.",microstructure:"The compressed representation is only useful if the reconstructed image still retains the features a viewer cares about. The diagram illustrates the workflow; it is not a benchmark result."};function nR({facts:o,projects:e}){return w.jsx("section",{id:"source",className:"field-index","aria-labelledby":"field-index-title",children:w.jsxs("div",{className:"field-index-in",children:[w.jsxs("p",{className:"field-masthead",children:[w.jsx("span",{children:"Naresh Ramavath"}),w.jsx("span",{children:"Selected work · IIT Kharagpur"})]}),w.jsxs("div",{className:"field-cover",children:[w.jsxs("div",{children:[w.jsx("p",{className:"field-label",children:"Selected projects"}),w.jsxs("h2",{id:"field-index-title",children:["What I built, ",w.jsx("i",{children:"and why."})]})]}),w.jsxs("div",{className:"field-cover-copy",children:[w.jsx("p",{children:"Seven projects from internships, research, and independent work. Choose one to see the problem, my approach, and what the work showed."}),w.jsx("strong",{children:o.find(([i])=>i==="profile")?.[1]})]})]}),w.jsx("nav",{id:"case-files",className:"field-contents","aria-label":"Browse by project",children:KA.map((i,s)=>w.jsxs("section",{className:"field-directory-group","aria-labelledby":i.id,children:[w.jsxs("h3",{id:i.id,className:"case-directory-heading",children:[w.jsxs("span",{children:[i.no,"."]})," ",i.title]}),w.jsx("ul",{className:"field-directory-list",children:Wv[s].map(l=>{const u=e.find(d=>d.id===l);return u?w.jsx("li",{children:w.jsxs("a",{href:va(l),children:[w.jsxs("span",{children:[w.jsx("strong",{children:u.name}),w.jsx("small",{children:eR[l]})]}),w.jsx(jd,{size:16,"aria-hidden":"true"})]})},l):null})})]},i.id))})]})})}function iR({project:o,projects:e}){const i=jA[o.id],s=Wv.flat().map(p=>e.find(m=>m.id===p)).filter(p=>!!p),l=s.findIndex(p=>p.id===o.id),u=s[l+1],d=s[l-1];return w.jsxs("main",{className:"case-page",children:[w.jsxs("div",{className:"case-page-nav",children:[w.jsxs("a",{href:"/#case-files",children:[w.jsx(uM,{size:16,"aria-hidden":"true"})," All projects"]}),w.jsxs("span",{children:["Naresh Ramavath / Case study ",String(l+1).padStart(2,"0")," of ",String(s.length).padStart(2,"0")]})]}),w.jsxs("header",{className:"case-page-header",children:[w.jsx("p",{className:"field-label",children:o.kind}),w.jsx("h1",{children:o.name}),w.jsx("p",{className:"case-page-purpose",children:QA[o.id]}),(o.repo||o.live)&&w.jsxs("div",{className:"case-page-actions",children:[o.repo&&w.jsxs("a",{href:o.repo,target:"_blank",rel:"noreferrer",children:[w.jsx(Zd,{size:16,"aria-hidden":"true"})," View on GitHub ",w.jsx(jd,{size:14,"aria-hidden":"true"})]}),o.live&&w.jsxs("a",{href:o.live,target:"_blank",rel:"noreferrer",children:["Live build ",w.jsx(jd,{size:14,"aria-hidden":"true"})]})]})]}),w.jsxs("div",{className:"case-page-spread",children:[w.jsxs("section",{"aria-labelledby":"case-problem",children:[w.jsx("p",{className:"case-eyeline",children:"01 / Purpose"}),w.jsx("h2",{id:"case-problem",children:"The problem"}),w.jsx("p",{children:o.problem}),w.jsx("h3",{children:o.id==="freight"?"The team’s work and my role":"What I built"}),w.jsx("p",{children:JA[o.id]})]}),w.jsxs("figure",{className:"story-plate case-page-figure",children:[w.jsxs("div",{className:"plate-top",children:[w.jsx("span",{children:"PROJECT VISUAL"}),w.jsx("strong",{children:i.plate})]}),w.jsx(ZA,{id:o.id}),w.jsx("figcaption",{children:i.caption})]})]}),w.jsxs("div",{className:"case-page-spread case-page-development",children:[w.jsxs("section",{"aria-labelledby":"case-build",children:[w.jsx("p",{className:"case-eyeline",children:"02 / Implementation"}),w.jsx("h2",{id:"case-build",children:"How it works"}),w.jsx("ol",{className:"case-page-steps",children:o.buildMoves.map(p=>w.jsx("li",{children:p},p))})]}),w.jsxs("section",{"aria-labelledby":"case-design",className:"case-page-aside",children:[w.jsx("p",{className:"case-eyeline",children:"Design choice"}),w.jsx("h2",{id:"case-design",children:"Why I took this approach"}),w.jsx("p",{children:tR[o.id]}),o.id==="zomato"&&w.jsxs("div",{className:"reader-prompt",children:[w.jsx("small",{children:"EXAMPLE QUESTION"}),w.jsx("blockquote",{children:"“What do customers complain about when delivery is late?”"})]})]})]}),w.jsxs("section",{className:"case-page-result","aria-labelledby":"case-result",children:[w.jsx("p",{className:"case-eyeline",children:"03 / Outcome"}),w.jsx("h2",{id:"case-result",children:o.id==="deals"?"What triggers an alert":o.id==="microstructure"?"What I wanted to preserve":"What the work showed"}),w.jsx("p",{children:$A[o.id]}),w.jsx("ul",{className:"case-page-evidence","aria-label":"Project evidence",children:o.proof.map(p=>w.jsx("li",{children:p},p))}),w.jsxs("p",{className:"case-page-stack",children:[w.jsx("strong",{children:"Stack:"})," ",o.stack.join(" · ")]})]}),o.id==="freight"&&w.jsxs("section",{className:"case-page-result evidence-artifact","aria-labelledby":"case-artifact",children:[w.jsx("p",{className:"case-eyeline",children:"Evidence from the repository"}),w.jsx("h2",{id:"case-artifact",children:"A test shipment and the pricing benchmark"}),w.jsxs("div",{className:"evidence-grid",children:[w.jsxs("article",{children:[w.jsx("h3",{children:"Shipment used in the quote workflow tests"}),w.jsx("p",{children:"Chennai to Rotterdam · Ocean freight"}),w.jsx("p",{children:"5,000 kg of electronics in a 40-foot container."}),w.jsx("a",{href:"https://github.com/biswapulan/Freight_Quote_Generation_System_Grp/blob/main/server/tests/test_m4_quote_sync.py",children:"See the test shipment"})]}),w.jsxs("article",{children:[w.jsx("h3",{children:"Team’s held-out pricing benchmark"}),w.jsxs("p",{children:["Gradient boosting: ",w.jsx("strong",{children:"5.54% MAPE"})," and ",w.jsx("strong",{children:"₹5,306.97 MAE"})," on 1,000 held-out records."]}),w.jsx("a",{href:"https://github.com/biswapulan/Freight_Quote_Generation_System_Grp/blob/main/ml/reports/model_benchmarks.json",children:"See the benchmark report"})]})]}),w.jsx("p",{className:"evidence-note",children:"The shipment is a test fixture, and the benchmark is a dataset result. Neither is a live customer quote."})]}),o.id==="zomato"&&w.jsxs("section",{className:"case-page-result evidence-artifact","aria-labelledby":"case-artifact",children:[w.jsx("p",{className:"case-eyeline",children:"Evidence from the repository"}),w.jsx("h2",{id:"case-artifact",children:"What the evaluation actually checks"}),w.jsxs("div",{className:"evidence-grid",children:[w.jsxs("article",{children:[w.jsx("h3",{children:"Text-to-SQL"}),w.jsx("p",{children:"“Which cuisine has the most orders?”"}),w.jsxs("p",{children:["The generated SQL must reference ",w.jsx("code",{children:"FCT_ORDERS"})," and earn at least 4/5 from the judge."]}),w.jsx("a",{href:"https://github.com/naresh-naik/LLM-Evaluation-Driven-AI-Data-Engineering-Pipeline-Zomato-Dataset/blob/main/ai/eval/golden_questions.py",children:"See the golden-set questions"})]}),w.jsxs("article",{children:[w.jsx("h3",{children:"Review retrieval"}),w.jsx("p",{children:"“Do customers complain about food packaging?”"}),w.jsx("p",{children:"The judge scores whether the answer addresses the question and is supported by retrieved reviews."}),w.jsx("a",{href:"https://github.com/naresh-naik/LLM-Evaluation-Driven-AI-Data-Engineering-Pipeline-Zomato-Dataset/blob/main/ai/eval_ai_quality.py",children:"See the scoring code"})]})]}),w.jsx("p",{className:"evidence-note",children:"There are 12 SQL cases and 8 retrieval cases. Each feature must pass at least 80% of its cases. This is the configured threshold, not a reported run result."})]}),w.jsxs("nav",{className:"case-page-bottom","aria-label":"More projects",children:[d?w.jsxs("a",{href:va(d.id),children:[w.jsx("small",{children:"Previous project"}),d.name]}):w.jsxs("a",{href:"/#case-files",children:[w.jsx("small",{children:"Portfolio"}),"Back to all projects"]}),u?w.jsxs("a",{href:va(u.id),children:[w.jsx("small",{children:"Next project"}),u.name]}):w.jsxs("a",{href:"/#case-files",children:[w.jsx("small",{children:"Portfolio"}),"Back to all projects"]})]})]})}const aR=[{id:"zomato",name:"Zomato AI Data Engineering Pipeline",kind:"Self project · Data engineering and GenAI",oneLine:"A daily pipeline that makes Zomato data queryable through SQL and lets users ask questions about reviews in plain language.",problem:"Raw data needed reliable daily processing, and SQL alone couldn’t answer questions about unstructured reviews.",buildMoves:["Orchestrated daily S3-to-Snowflake loads in Airflow and modeled the data with dbt.","Embedded customer reviews and added retrieval-augmented generation (RAG) and text-to-SQL.","Used GPT-4o-mini to score 20 evaluation cases and block a release if any scored below 0.8."],proof:["35M+ rows","18 dbt models","300K embedded reviews","20 evaluation cases"],stack:["Airflow","Snowflake","dbt","AWS S3","OpenAI"],repo:"https://github.com/naresh-naik/LLM-Evaluation-Driven-AI-Data-Engineering-Pipeline-Zomato-Dataset"},{id:"deals",name:"Ecommerce Deal Discovery and Price Prediction",kind:"Self project · Multi-agent ML",oneLine:"An eight-agent system that finds new listings, estimates what they’re worth, and flags unusually good deals.",problem:"Deals disappear quickly, and any single model can misprice unfamiliar products.",buildMoves:["Polled three RSS feeds every five minutes and indexed listings as 384-dimensional vectors in ChromaDB.","Combined Llama 3.1 8B, a 100-tree Random Forest, and a third model for price estimates.","Deployed the 8B model on Modal and used Gradio to surface listings priced at least $50 below the estimate."],proof:["8 agents","3 RSS feeds","250-item evaluation set","$50 alert threshold"],stack:["Python","ChromaDB","Llama 3.1","Random Forest","Modal","Gradio"],repo:"https://github.com/naresh-naik/Agentic-Framework-for-Ecommerce-Deal-Discovery-and-Price-Prediction"},{id:"sentiment",name:"Customer Review Sentiment Analysis",kind:"Self project · NLP and ML engineering",oneLine:"A sentiment classifier that improved performance across imbalanced review categories and shipped as a tested FastAPI service.",problem:"With about 80% of reviews in one class, overall accuracy could hide poor performance on minority classes.",buildMoves:["Trained TF-IDF logistic regression without leaking evaluation data and tracked 14 MLflow runs.","Improved macro F1 from 0.557 to 0.610.","Served the model in Docker and gated changes with automated tests and a smoke test in GitHub Actions."],proof:["99,934 reviews","Macro F1: 0.557 → 0.610","24 automated tests","176 MB Docker image"],stack:["Python","scikit-learn","MLflow","FastAPI","Docker","GitHub Actions"],repo:"https://github.com/naresh-naik/customer-review-sentiment-mlops"},{id:"freight",name:"FreightAI: Intelligent Freight Quote Generation",kind:"Infosys internship · Agentic AI",oneLine:"A team-built freight quoting system that combines cost estimates, route planning, marine weather risk, and customs guidance.",problem:"Producing a quote manually means reconciling pricing, routing, weather, and customs requirements before it can be used.",buildMoves:["Led the team and worked directly on ML pricing and retrieval for customs guidance.","Structured the quote workflow around four cooperating agents: pricing, routing, weather, and customs.","Combined the agents’ outputs into a priced quote and route plan."],proof:["4 cooperating agents","ML pricing","Customs RAG","Marine weather risk"],stack:["Python","scikit-learn","RAG"],repo:"https://github.com/biswapulan/Freight_Quote_Generation_System_Grp"},{id:"gpt2",name:"GPT-2 Mechanistic Interpretability",kind:"SRIC, IIT Kharagpur · Research internship",oneLine:"An investigation of how GPT-2’s attention heads and hidden states contribute to next-token predictions.",problem:"A model’s predicted token is visible, but the intermediate steps that produced it are harder to inspect.",buildMoves:["Cached attention activations across all 12 GPT-2 layers using TransformerLens.","Used Logit Lens and Jacobian Lens to study next-token signals across layers.","Characterized layer-zero attention patterns, distinguishing heads that focused on the current token from those that focused on the sequence start."],proof:["144 attention heads","12 layers","50,257-token vocabulary"],stack:["Python","PyTorch","TransformerLens","GPT-2"],repo:"https://github.com/naresh-naik/gpt2-mechanistic-interpretability"},{id:"vaccination",name:"COVID-19 Vaccination Analytics and Forecasting",kind:"YHills internship · Time-series forecasting",oneLine:"A forecasting study that compared five approaches and tested whether their performance held up across time windows.",problem:"Missing data and reliance on a single holdout can make a vaccination forecast look more reliable than it is.",buildMoves:["Audited 25,862 vaccination records across 217 countries and quantified missing data.","Benchmarked ARIMA, regression, Random Forest, and two baselines on a 14-day holdout.","Compared the five forecasters over four test windows. ARIMA(2,1,2) led on both MAE and MAPE in three of four."],proof:["25,862 records","5 forecasting approaches","4 test windows","ARIMA led in 3 of 4"],stack:["Python","Pandas","Statsmodels","scikit-learn"],repo:"https://github.com/naresh-naik/covid-vaccination-analytics"},{id:"microstructure",name:"Microstructure Image Encoder–Decoder",kind:"Independent project · Computer vision",oneLine:"I built an image encoder–decoder to explore compression and reconstruction of materials micrographs.",problem:"Compression can blur grain boundaries and remove details that matter for materials analysis.",buildMoves:["Encoded micrographs into a compact representation.","Decoded the representation back into an image.","Designed the workflow to compare the original with the reconstruction."],proof:["Micrograph compression","Image reconstruction"],stack:["Image encoding","Image decoding"]}],sR="/assets/naresh-portrait-enhanced-GKModo-U.png",Xc=aR,rR=[{label:"Programming & analysis",items:["Python","SQL","PySpark","Pandas","NumPy","Matplotlib","Seaborn"]},{label:"Machine learning & GenAI",items:["scikit-learn","PyTorch","Transformers","LangGraph","Deep learning","NLP","LLMs","Agentic AI","RAG"]},{label:"Data engineering",items:["ETL","Star schema","Snowflake","dbt","Airflow","AWS S3","Power BI"]},{label:"Application development",items:["FastAPI","Flask","Celery","Redis","React"]},{label:"MLOps & tools",items:["Jupyter","Git","GitHub","Docker","MLflow","CI/CD","Kubernetes","Model deployment","Monitoring"]},{label:"AI-assisted development & automation",description:"I use Claude Code, OpenAI Codex, and other automation tools to prototype, debug, and automate development workflows.",items:["Claude Code","OpenAI Codex","Workflow automation","Vibe coding","Prompt-driven implementation","Rapid prototyping","Iterative debugging"]}],oR=[["handle","naresh-naik"],["selected projects",String(Xc.length)],["location","IIT Kharagpur"],["profile","AI/ML & GenAI Engineer | Data Engineer"]];function lR(){const o=Ma.useRef(null);return Ma.useEffect(()=>{const e=o.current;if(!e)return;const i=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=new Ey;s.fog=new $h(395016,.045);const l=new li(45,1,.1,100);l.position.set(0,1.1,7.4);const u=new YA({antialias:!0,alpha:!0});u.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),u.setClearColor(0,0),e.appendChild(u.domElement);const d=new qo;s.add(d);const p=new ct("#43e9b8"),m=new ct("#f4c95d"),h=new ct("#8bd3ff"),v=new Qy(14,28,4450744,1911336);v.position.y=-1.9,v.material.opacity=.22,v.material.transparent=!0,s.add(v);const S=new Vr(.9,.9,.9),_=Array.from({length:9},(b,N)=>{const W=N%3===0?p:N%3===1?h:m,V=new Gy({color:W,emissive:W,emissiveIntensity:.18,roughness:.36,metalness:.64,wireframe:N%2===0}),Q=new qi(S,V);return Q.position.set((N%3-1)*1.4,Math.floor(N/3)*1.05-.85,N%2*-.5),Q.rotation.set(N*.18,N*.22,N*.11),d.add(Q),Q}),E=new np({color:4450744,transparent:!0,opacity:.32}),T=[];_.forEach((b,N)=>{const W=_[(N+4)%_.length];T.push(b.position.x,b.position.y,b.position.z),T.push(W.position.x,W.position.y,W.position.z)});const C=new jn;C.setAttribute("position",new Fn(T,3)),d.add(new Dv(C,E));const y=new jn,x=Array.from({length:150},(b,N)=>{const W=N*2.399,V=2.3+N%17*.08;return[Math.cos(W)*V,N%31*.11-1.65,Math.sin(W)*V-.6]}).flat();y.setAttribute("position",new Fn(x,3));const B=new Oy(y,new Uv({color:16250090,size:.025,transparent:!0,opacity:.72}));s.add(B),s.add(new jy(12572671,.62));const G=new Yy(4450744,2.2);G.position.set(4,5,6),s.add(G);const D=new Wy(16042333,1.2,14);D.position.set(-4,1.5,3),s.add(D);const z=()=>{const b=e.getBoundingClientRect();l.aspect=b.width/b.height,l.updateProjectionMatrix(),u.setSize(b.width,b.height,!1)};let O=0;const P=()=>{const b=performance.now()*.001;d.rotation.y=Math.sin(b*.35)*.26,d.rotation.x=Math.sin(b*.22)*.08,_.forEach((N,W)=>{N.rotation.x+=.002+W*18e-5,N.rotation.y+=.003+W*14e-5,N.position.z+=Math.sin(b+W)*8e-4}),B.rotation.y+=9e-4,u.render(s,l),i||(O=requestAnimationFrame(P))};return z(),P(),window.addEventListener("resize",z),()=>{window.removeEventListener("resize",z),cancelAnimationFrame(O),u.dispose(),S.dispose(),C.dispose(),y.dispose(),e.removeChild(u.domElement)}},[]),w.jsx("div",{className:"hero-scene",ref:o,"aria-hidden":"true"})}function cR(){const o=window.location.pathname.startsWith("/projects/"),e=window.location.pathname==="/"&&window.location.hash.startsWith("#project-")?window.location.hash.slice(9):void 0,i=o?window.location.pathname.split("/")[2]:e,s=Xc.find(l=>l.id===i);return Ma.useEffect(()=>{if(!s){!o&&window.location.hash==="#case-files"&&document.getElementById("case-files")?.scrollIntoView({behavior:"instant"});return}document.title=s.name+" | Naresh Ramavath",e&&window.history.replaceState(null,"",va(s.id))},[o,e,s]),s?w.jsx(iR,{project:s,projects:Xc}):o?w.jsx("main",{className:"case-page",children:w.jsxs("div",{className:"case-page-header",children:[w.jsx("h1",{children:"Project not found"}),w.jsx("p",{children:w.jsx("a",{href:"/#case-files",children:"Back to all projects"})})]})}):w.jsxs("main",{children:[w.jsxs("nav",{className:"topbar","aria-label":"Primary navigation",children:[w.jsxs("a",{className:"brand",href:"#home","aria-label":"Naresh Ramavath home",children:[w.jsx("span",{children:"NR"}),w.jsx("strong",{children:"Naresh Ramavath"})]}),w.jsxs("div",{className:"nav-links",children:[w.jsx("a",{href:"#source",children:"Source"}),w.jsx("a",{href:"#case-files",children:"Case files"}),w.jsx("a",{href:"#experience",children:"Experience"}),w.jsx("a",{href:"#stack",children:"Skills"}),w.jsx("a",{href:"#certifications",children:"Certifications"}),w.jsx("a",{href:"#contact",children:"Contact"})]}),w.jsx("a",{className:"icon-link",href:"https://github.com/naresh-naik",target:"_blank",rel:"noreferrer","aria-label":"GitHub profile",children:w.jsx(Zd,{size:18})})]}),w.jsxs("section",{id:"home",className:"hero",children:[w.jsx(lR,{}),w.jsxs("div",{className:"hero-copy",children:[w.jsxs("p",{className:"source-pill",children:[w.jsx(AM,{size:15}),"proof over buzzwords"]}),w.jsx("h1",{children:"I build AI applications and data pipelines."}),w.jsx("p",{className:"hero-lede",children:"I’m Naresh, an IIT Kharagpur student working across machine learning, GenAI, and data engineering."}),w.jsxs("p",{className:"hero-availability",children:[w.jsx("a",{href:"#contact",children:"Open to entry-level roles"})," in AI/ML, GenAI engineering, data engineering, and data science."]}),w.jsxs("div",{className:"hero-actions",children:[w.jsxs("a",{className:"primary-action",href:"#featured",children:[w.jsx(bM,{size:18,"aria-hidden":"true"}),"View featured projects"]}),w.jsxs("a",{className:"secondary-action",href:"/naresh-ramavath-resume.pdf",download:!0,children:[w.jsx(vM,{size:18,"aria-hidden":"true"}),"Download Résumé"]})]}),w.jsxs("nav",{className:"hero-profiles","aria-label":"Get to know Naresh",children:[w.jsx("span",{children:"Find me on"}),w.jsx("a",{href:"https://www.linkedin.com/in/naresh-naik-487297259/",target:"_blank",rel:"noopener noreferrer",children:"LinkedIn"}),w.jsx("a",{href:"https://github.com/naresh-naik",target:"_blank",rel:"noopener noreferrer",children:"GitHub"})]})]}),w.jsxs("aside",{className:"identity-rig","aria-label":"Naresh identity card",children:[w.jsx("div",{className:"portrait-frame",children:w.jsx("img",{src:sR,alt:"Naresh Ramavath enhanced professional portrait"})}),w.jsxs("div",{className:"terminal-card",children:[w.jsxs("div",{className:"terminal-top",children:[w.jsx("span",{}),w.jsx("span",{}),w.jsx("span",{}),w.jsx("strong",{children:"naresh.profile"})]}),w.jsx("code",{children:"$ whoami"}),w.jsx("p",{children:"Naresh Ramavath - AI/ML builder, IIT Kharagpur"}),w.jsx("code",{children:"$ current_signal"}),w.jsx("p",{children:"Machine learning, data engineering, agent workflows, and AI-assisted development."})]})]})]}),w.jsxs("section",{id:"featured",className:"featured-projects","aria-labelledby":"featured-heading",children:[w.jsx("p",{className:"eyebrow",children:"Start here"}),w.jsx("h2",{id:"featured-heading",children:"Featured projects"}),w.jsxs("div",{className:"featured-grid",children:[w.jsxs("article",{children:[w.jsx("p",{className:"eyebrow",children:"Infosys Springboard · Team project"}),w.jsx("h3",{children:"FreightAI"}),w.jsx("p",{children:"I led the team and worked on freight pricing and customs retrieval. The system brings those together with routing and weather risk."}),w.jsx("a",{href:va("freight"),children:"View the case study and pricing benchmark"})]}),w.jsxs("article",{children:[w.jsx("p",{className:"eyebrow",children:"Independent project · Data engineering"}),w.jsx("h3",{children:"Zomato AI Data Pipeline"}),w.jsx("p",{children:"I built a Snowflake pipeline with Airflow and dbt and wrote checks to catch answer-quality regressions in RAG and text-to-SQL."}),w.jsx("a",{href:va("zomato"),children:"View the case study and evaluation examples"})]})]})]}),w.jsx(nR,{projects:Xc,facts:oR}),w.jsxs("div",{className:"portfolio-end",children:[w.jsxs("section",{id:"experience",className:"stack-room experience-section","aria-labelledby":"experience-heading",children:[w.jsxs("div",{children:[w.jsxs("p",{className:"eyebrow",children:[w.jsx(pM,{size:16,"aria-hidden":"true"})," Experience"]}),w.jsx("h2",{id:"experience-heading",children:"Internship experience"})]}),w.jsxs("div",{className:"stack-ledger experience-grid",children:[w.jsxs("article",{children:[w.jsx("h3",{children:"Infosys Springboard"}),w.jsx("p",{className:"experience-focus",children:"Applied AI · FreightAI"}),w.jsx("p",{children:"I led the team and worked on ML-based freight pricing and retrieval for customs guidance."}),w.jsx("a",{href:va("freight"),children:"Read the FreightAI case study"})]}),w.jsxs("article",{children:[w.jsx("h3",{children:"SRIC, IIT Kharagpur"}),w.jsx("p",{className:"experience-focus",children:"Research · GPT-2 interpretability"}),w.jsx("p",{children:"I studied how GPT-2’s attention heads and hidden states contribute to next-token predictions."}),w.jsx("a",{href:va("gpt2"),children:"Read the GPT-2 case study"})]}),w.jsxs("article",{children:[w.jsx("h3",{children:"YHills"}),w.jsx("p",{className:"experience-focus",children:"Machine learning · Time-series forecasting"}),w.jsx("p",{children:"I compared five vaccination forecasting approaches and checked how well they held up across four test windows."}),w.jsx("a",{href:va("vaccination"),children:"Read the forecasting case study"})]})]})]}),w.jsxs("section",{id:"stack",className:"stack-room",children:[w.jsxs("div",{children:[w.jsxs("p",{className:"eyebrow",children:[w.jsx(gM,{size:16}),"Skills"]}),w.jsx("h2",{children:"Tools I use to build and test."})]}),w.jsx("div",{className:"stack-ledger",children:rR.map(l=>w.jsxs("article",{children:[w.jsx("h3",{children:l.label}),l.description&&w.jsx("p",{children:l.description}),w.jsx("div",{children:l.items.map(u=>w.jsx("span",{children:u},u))})]},l.label))})]}),w.jsxs("section",{id:"certifications",className:"stack-room","aria-labelledby":"certifications-heading",children:[w.jsxs("div",{children:[w.jsxs("p",{className:"eyebrow",children:[w.jsx(MM,{size:16})," Credentials"]}),w.jsx("h2",{id:"certifications-heading",children:"Certifications"})]}),w.jsxs("div",{className:"stack-ledger",children:[w.jsxs("article",{children:[w.jsx("h3",{children:"Claude Certified Architect – Foundations"}),w.jsxs("div",{children:[w.jsx("span",{children:"Anthropic"}),w.jsx("span",{children:"LLM application architecture"}),w.jsx("span",{children:"AI agent frameworks"})]})]}),w.jsxs("article",{children:[w.jsx("h3",{children:"Machine Learning Specialization"}),w.jsxs("div",{children:[w.jsx("span",{children:"DeepLearning.AI & Stanford University"}),w.jsx("span",{children:"Andrew Ng"})]})]})]})]})]}),w.jsxs("div",{className:"portfolio-close",children:[w.jsxs("section",{id:"contact",className:"contact-section",children:[w.jsxs("div",{children:[w.jsxs("p",{className:"eyebrow",children:[w.jsx($0,{size:16}),"Contact"]}),w.jsx("h2",{children:"Actively looking for entry-level roles."}),w.jsx("p",{children:"I’m looking for fresher roles in AI/ML engineering, GenAI engineering, data engineering, and data science. If you’re hiring in any of these areas, feel free to reach out."})]}),w.jsxs("div",{className:"contact-actions",children:[w.jsxs("a",{className:"primary-action",href:"mailto:iitkgpnaresh@gmail.com",children:[w.jsx($0,{size:18}),"Email"]}),w.jsx("a",{className:"secondary-action",href:"https://www.linkedin.com/in/naresh-naik-487297259/",target:"_blank",rel:"noopener noreferrer",children:"LinkedIn"}),w.jsxs("a",{className:"secondary-action",href:"https://github.com/naresh-naik",target:"_blank",rel:"noreferrer",children:[w.jsx(Zd,{size:18}),"GitHub"]})]})]}),w.jsxs("footer",{className:"portfolio-footer",children:[w.jsx("span",{children:"Naresh Ramavath · IIT Kharagpur"}),w.jsx("a",{href:"#home",children:"Back to top ↑"})]})]})]})}iM.createRoot(document.getElementById("root")).render(w.jsx(Ma.StrictMode,{children:w.jsx(cR,{})}));
