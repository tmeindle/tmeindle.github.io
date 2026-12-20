/*! LICENSE: base-BaseMeter-BaseMeter-stories.31ee6a18.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["mo"],{"./src/base/BaseMeter/BaseMeter.stories.tsx"(e,a,t){t.r(a),t.d(a,{CustomRange:()=>v,Default:()=>u,HighValue:()=>d,LowValue:()=>c,OptimumValue:()=>p,WithValuetext:()=>f,__namedExportsOrder:()=>g,default:()=>m});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("./src/utilities/forwardRef/index.ts"),i=t("./src/hooks/useFormField/useAccessibleNameWarning.ts");function computeMeterStatus(e,a,t,s,o,n){let i=Math.max(a,t),clamp=(e,t=a)=>Math.min(i,Math.max(t,e)),l=clamp(e),m=clamp(s??a),u=clamp(o??i,m);if(null!=n){let e=clamp(n);if(e<m&&l<=m||e>u&&l>=u||e>=m&&e<=u&&l>=m&&l<=u)return"optimum"}return null!=s&&l<=m?"low":null!=o&&l>=u?"high":"normal"}let l=n.R(function BaseMeterRender({ref:e,value:a,min:t=0,max:n=100,low:l,high:m,optimum:u,"aria-label":c,"aria-labelledby":d,"aria-valuetext":p,id:f,className:v,style:g}){let h=i.T("BaseMeter",e,{id:f,ariaLabel:c,ariaLabelledby:d}),b=computeMeterStatus(a,t,n,l,m,u),y=o.A("meter-ZzTV7rMLRP",v);return(0,s.jsx)("meter",{ref:h,id:f,className:y,style:g,value:a,min:t,max:n,low:l,high:m,optimum:u,"aria-label":c,"aria-labelledby":d,"aria-valuetext":p,"data-meter-status":b})});l.__docgenInfo={description:"Unstyled accessible meter primitive.\n\nRenders a native `<meter>` element with `low`, `high`, and `optimum`\nthreshold support. Exposes a `data-meter-status` attribute for styling.\n\nAlways determinate — `value` is required.\n\nAn accessible name (`aria-label`, `aria-labelledby`, or an associated native label) is required.\nCompose a visible label separately using `<label htmlFor={id}>`.",methods:[],displayName:"BaseMeter",props:{value:{required:!0,tsType:{name:"number"},description:"Current value. Must be between `min` and `max`."},min:{required:!1,tsType:{name:"number"},description:"Minimum value. @default 0",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"number"},description:"Maximum value. @default 100",defaultValue:{value:"100",computed:!1}},low:{required:!1,tsType:{name:"number"},description:"Low threshold — values at or below are considered low."},high:{required:!1,tsType:{name:"number"},description:"High threshold — values at or above are considered high."},optimum:{required:!1,tsType:{name:"number"},description:"Optimum value — indicates the preferred region."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the meter. An associated native `<label>` is also supported."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of an element that labels this meter.\nRequired unless `aria-label` or an associated native label supplies the name."},"aria-valuetext":{required:!1,tsType:{name:"string"},description:"Human-readable value text announced by screen readers."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` applied to the `<meter>` element."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<meter>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<meter>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLMeterElement"}],raw:"Ref<HTMLMeterElement>"},description:""}}};var m={title:"Base/BaseMeter",component:l,tags:["autodocs"],argTypes:{value:{control:{type:"range",min:0,max:100,step:1}},min:{control:"number"},max:{control:"number"},low:{control:"number"},high:{control:"number"},optimum:{control:"number"}},args:{"aria-label":"Usage",value:50,min:0,max:100}};let u={args:{value:60}},c={name:"Low value",args:{value:15,low:25,high:75,optimum:50}},d={name:"High value",args:{value:90,low:25,high:75,optimum:50}},p={name:"Optimum value",args:{value:50,low:25,high:75,optimum:50}},f={name:"With aria-valuetext",args:{value:3,max:10,"aria-label":"Product rating","aria-valuetext":"3 out of 10"}},v={name:"Custom range (0–10)",args:{value:7,min:0,max:10,low:3,high:7,optimum:5}},g=["Default","LowValue","HighValue","OptimumValue","WithValuetext","CustomRange"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    value: 60
  }
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Low value',
  args: {
    value: 15,
    low: 25,
    high: 75,
    optimum: 50
  }
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'High value',
  args: {
    value: 90,
    low: 25,
    high: 75,
    optimum: 50
  }
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Optimum value',
  args: {
    value: 50,
    low: 25,
    high: 75,
    optimum: 50
  }
}`,...p.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With aria-valuetext',
  args: {
    value: 3,
    max: 10,
    'aria-label': 'Product rating',
    'aria-valuetext': '3 out of 10'
  }
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Custom range (0–10)',
  args: {
    value: 7,
    min: 0,
    max: 10,
    low: 3,
    high: 7,
    optimum: 5
  }
}`,...v.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},u=null,c=null;for(s in void 0!==t&&(u=""+t),void 0!==a.key&&(u=""+a.key),void 0!==a.ref&&(c=a.ref),a)i.call(a,s)&&!m.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:u,ref:c,props:n,_owner:l.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/hooks/useFormField/useAccessibleNameWarning.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:t,ariaLabel:n,ariaLabelledby:i,ownedControlRefs:l},m){let u=(0,s.useRef)(null);return o.C(a,()=>u.current,[]),(0,s.useEffect)(function warnOnMissingAccessibleName(){},[e,t,n,i,m,l]),u}t.d(a,{},{T:useAccessibleNameWarning})},"./src/utilities/composeRefs/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version,10)>=19,n=0;function isCallbackRefDeliveryActive(){return n>0}function deliverCallbackRef(e,a){n+=1;try{return e(a)}finally{n-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return t=>{if(a?.(),null===t)return;let s=e.map(e=>{let a=assignRef(e,t);return"function"==typeof a?a:()=>assignRef(e,null)}),i=!0,cleanup=()=>{if(i){i=!1,a=void 0,n+=1;try{s.reverse().forEach(e=>e())}finally{n-=1}}};return a=cleanup,o?cleanup:void 0}}function useComposedRefs(e,a,t){return(0,s.useMemo)(()=>composeRefs(e,a,t),[e,a,t])}function useComposedImperativeHandle(e,a,t){let o=useComposedRefs(e,void 0);(0,s.useImperativeHandle)(o,a,t)}t.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})}}]);