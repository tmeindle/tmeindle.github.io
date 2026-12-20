/*! LICENSE: components-Meter-Meter-stories.f8e95fc5.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["g"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Meter/Meter.stories.tsx"(e,a,s){s.r(a),s.d(a,{DarkMode:()=>j,Default:()=>g,DiskUsage:()=>x,LightMode:()=>w,LowValue:()=>y,Showcase:()=>p,Sizes:()=>b,Variants:()=>h,WithThresholds:()=>f,WrappingLabel:()=>v,__namedExportsOrder:()=>M,default:()=>u});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=s("./.storybook/Examples.tsx"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=s("../ui-base/src/utilities/forwardRef/index.ts"),o=s("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts");function computeMeterStatus(e,a,s,t,i,n){let l=Math.max(a,s),clamp=(e,s=a)=>Math.min(l,Math.max(s,e)),o=clamp(e),m=clamp(t??a),d=clamp(i??l,m);if(null!=n){let e=clamp(n);if(e<m&&o<=m||e>d&&o>=d||e>=m&&e<=d&&o>=m&&o<=d)return"optimum"}return null!=t&&o<=m?"low":null!=i&&o>=d?"high":"normal"}let m=l.R(function BaseMeterRender({ref:e,value:a,min:s=0,max:i=100,low:l,high:m,optimum:d,"aria-label":c,"aria-labelledby":u,"aria-valuetext":p,id:g,className:v,style:h}){let b=o.T("BaseMeter",e,{id:g,ariaLabel:c,ariaLabelledby:u}),f=computeMeterStatus(a,s,i,l,m,d),y=n.A("meter-KFQ7axYESb",v);return(0,t.jsx)("meter",{ref:b,id:g,className:y,style:h,value:a,min:s,max:i,low:l,high:m,optimum:d,"aria-label":c,"aria-labelledby":u,"aria-valuetext":p,"data-meter-status":f})});m.__docgenInfo={description:"Unstyled accessible meter primitive.\n\nRenders a native `<meter>` element with `low`, `high`, and `optimum`\nthreshold support. Exposes a `data-meter-status` attribute for styling.\n\nAlways determinate — `value` is required.\n\nAn accessible name (`aria-label`, `aria-labelledby`, or an associated native label) is required.\nCompose a visible label separately using `<label htmlFor={id}>`.",methods:[],displayName:"BaseMeter",props:{value:{required:!0,tsType:{name:"number"},description:"Current value. Must be between `min` and `max`."},min:{required:!1,tsType:{name:"number"},description:"Minimum value. @default 0",defaultValue:{value:"0",computed:!1}},max:{required:!1,tsType:{name:"number"},description:"Maximum value. @default 100",defaultValue:{value:"100",computed:!1}},low:{required:!1,tsType:{name:"number"},description:"Low threshold — values at or below are considered low."},high:{required:!1,tsType:{name:"number"},description:"High threshold — values at or above are considered high."},optimum:{required:!1,tsType:{name:"number"},description:"Optimum value — indicates the preferred region."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the meter. An associated native `<label>` is also supported."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of an element that labels this meter.\nRequired unless `aria-label` or an associated native label supplies the name."},"aria-valuetext":{required:!1,tsType:{name:"string"},description:"Human-readable value text announced by screen readers."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` applied to the `<meter>` element."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<meter>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<meter>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLMeterElement"}],raw:"Ref<HTMLMeterElement>"},description:""}}};var d={wrapper:"wrapper-k3NR7JkmLB","variant-primary":"variant-primary-_NXpw9Lu9C",variantPrimary:"variant-primary-_NXpw9Lu9C","variant-success":"variant-success-Pess2S3Kuc",variantSuccess:"variant-success-Pess2S3Kuc","variant-warning":"variant-warning-nbRAfOqaTM",variantWarning:"variant-warning-nbRAfOqaTM","variant-danger":"variant-danger-yckLzXpeq8",variantDanger:"variant-danger-yckLzXpeq8","size-sm":"size-sm-Ce0tKD285M",sizeSm:"size-sm-Ce0tKD285M","size-md":"size-md-eiQp3FmjfT",sizeMd:"size-md-eiQp3FmjfT","size-lg":"size-lg-w8_1ksVftY",sizeLg:"size-lg-w8_1ksVftY"};let c=l.R(function MeterRender({ref:e,variant:a="primary",size:s="md",className:i,style:l,...o}){let c=n.A(d.wrapper,d[`variant-${a}`],d[`size-${s}`],i);return(0,t.jsx)("span",{className:c,style:l,children:(0,t.jsx)(m,{ref:e,...o})})});c.__docgenInfo={description:"Styled meter component — wraps `BaseMeter` and adds size and color variants.\nThe block-styled wrapper span supports wrapping labels. The native meter\nfills horizontally in the inherited direction and receives the ref and id.",methods:[],displayName:"Meter",props:{variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'success' | 'warning' | 'danger'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"}]},description:"Color variant. @default 'primary'",defaultValue:{value:"'primary'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer wrapper."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer wrapper."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLMeterElement"}],raw:"Ref<HTMLMeterElement>"},description:""}},composes:["Omit"]};var u={title:"Components/Meter",component:c,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","success","warning","danger"],table:{defaultValue:{summary:"primary"}}},size:{control:"select",options:["sm","md","lg"],table:{defaultValue:{summary:"md"}}},value:{control:{type:"range",min:0,max:100,step:1}},min:{control:"number"},max:{control:"number"},low:{control:"number"},high:{control:"number"},optimum:{control:"number"}},args:{"aria-label":"Usage",value:60,min:0,max:100}};let p={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(i.U,{label:"Meter comparison",rowHeading:"Variant",rows:["primary","success","warning","danger"],columns:i.L,cell:(e,a)=>(0,t.jsx)("div",{style:{minWidth:"8rem"},children:(0,t.jsx)(c,{value:65,variant:e,size:a,"aria-label":"Disk space used"})})})},g={args:{value:60}},v={args:{"aria-label":void 0,value:25},render:e=>(0,t.jsx)("p",{children:(0,t.jsxs)("label",{children:["Battery charge ",(0,t.jsx)(c,{...e})]})})},h={name:"All variants",render:()=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"300px"},children:[(0,t.jsx)(c,{value:60,variant:"primary","aria-label":"Primary"}),(0,t.jsx)(c,{value:60,variant:"success","aria-label":"Success"}),(0,t.jsx)(c,{value:60,variant:"warning","aria-label":"Warning"}),(0,t.jsx)(c,{value:60,variant:"danger","aria-label":"Danger"})]})},b={name:"All sizes",render:()=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"300px"},children:[(0,t.jsx)(c,{value:60,size:"sm","aria-label":"Small"}),(0,t.jsx)(c,{value:60,size:"md","aria-label":"Medium"}),(0,t.jsx)(c,{value:60,size:"lg","aria-label":"Large"})]})},f={name:"With thresholds",args:{value:80,low:25,high:75,optimum:50}},y={name:"Low value (danger)",args:{value:10,low:25,high:75,optimum:50,variant:"danger"}},x={name:"Disk usage example",args:{value:85,low:50,high:80,optimum:30,variant:"warning","aria-label":"Disk usage","aria-valuetext":"85% of disk space used"}},w={globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},j={globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},M=["Showcase","Default","WrappingLabel","Variants","Sizes","WithThresholds","LowValue","DiskUsage","LightMode","DarkMode"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Meter comparison" rowHeading="Variant" rows={['primary', 'success', 'warning', 'danger'] as const} columns={sizes} cell={(variant, size) => <div style={{
    minWidth: '8rem'
  }}>\r
          <Meter value={65} variant={variant} size={size} aria-label="Disk space used" />\r
        </div>} />
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: 60
  }
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': undefined,
    value: 25
  },
  render: args => <p>\r
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- Meter renders a labelable native meter. */}\r
      <label>\r
        Battery charge <Meter {...args} />\r
      </label>\r
    </p>
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'All variants',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '300px'
  }}>\r
      <Meter value={60} variant="primary" aria-label="Primary" />\r
      <Meter value={60} variant="success" aria-label="Success" />\r
      <Meter value={60} variant="warning" aria-label="Warning" />\r
      <Meter value={60} variant="danger" aria-label="Danger" />\r
    </div>
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    width: '300px'
  }}>\r
      <Meter value={60} size="sm" aria-label="Small" />\r
      <Meter value={60} size="md" aria-label="Medium" />\r
      <Meter value={60} size="lg" aria-label="Large" />\r
    </div>
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'With thresholds',
  args: {
    value: 80,
    low: 25,
    high: 75,
    optimum: 50
  }
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Low value (danger)',
  args: {
    value: 10,
    low: 25,
    high: 75,
    optimum: 50,
    variant: 'danger'
  }
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Disk usage example',
  args: {
    value: 85,
    low: 50,
    high: 80,
    optimum: 30,
    variant: 'warning',
    'aria-label': 'Disk usage',
    'aria-valuetext': '85% of disk space used'
  }
}`,...x.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(a=0;a<i;a++)e[a]&&(s=r(e[a]))&&(t&&(t+=" "),t+=s)}else for(s in e)e[s]&&(t&&(t+=" "),t+=s);return t}a.A=function clsx(){for(var e,a,s=0,t="",i=arguments.length;s<i;s++)(e=arguments[s])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),n=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,o=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var t,n={},d=null,c=null;for(t in void 0!==s&&(d=""+s),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(c=a.ref),a)l.call(a,t)&&!m.hasOwnProperty(t)&&(n[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===n[t]&&(n[t]=a[t]);return{$$typeof:i,type:e,key:d,ref:c,props:n,_owner:o.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:s,ariaLabel:n,ariaLabelledby:l,ownedControlRefs:o},m){let d=(0,t.useRef)(null);return i.C(a,()=>d.current,[]),(0,t.useEffect)(function warnOnMissingAccessibleName(){},[e,s,n,l,m,o]),d}s.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/utilities/composeRefs/index.ts"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(t.version,10)>=19,n=0;function isCallbackRefDeliveryActive(){return n>0}function deliverCallbackRef(e,a){n+=1;try{return e(a)}finally{n-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return s=>{if(a?.(),null===s)return;let t=e.map(e=>{let a=assignRef(e,s);return"function"==typeof a?a:()=>assignRef(e,null)}),l=!0,cleanup=()=>{if(l){l=!1,a=void 0,n+=1;try{t.reverse().forEach(e=>e())}finally{n-=1}}};return a=cleanup,i?cleanup:void 0}}function useComposedRefs(e,a,s){return(0,t.useMemo)(()=>composeRefs(e,a,s),[e,a,s])}function useComposedImperativeHandle(e,a,s){let i=useComposedRefs(e,void 0);(0,t.useImperativeHandle)(i,a,s)}s.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,t.forwardRef)((a,s)=>e({...a,ref:s??void 0}))}s.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=s("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,t.jsx)("div",{className:n.A.grid,children:e})}function Example({title:e,children:a}){return(0,t.jsxs)("section",{className:n.A.example,children:[(0,t.jsx)("h3",{className:n.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:s,columns:l,cell:o}){let m=(0,i.useId)();return(0,t.jsx)("div",{"aria-labelledby":m,className:n.A.matrix,role:"region",tabIndex:0,children:(0,t.jsxs)("table",{children:[(0,t.jsx)("caption",{id:m,children:e}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:a}),l.map(e=>(0,t.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,t.jsx)("tbody",{children:s.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(a=>(0,t.jsx)("td",{children:o(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},s.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);