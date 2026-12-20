/*! LICENSE: base-BaseProgressBar-BaseProgressBar-stories.1c71e2e7.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([[79],{"./src/base/BaseProgressBar/BaseProgressBar.stories.tsx"(e,a,n){n.r(a),n.d(a,{AriaLabel:()=>v,AriaLabelledBy:()=>f,Complete:()=>p,CustomScale:()=>x,Determinate:()=>c,Indeterminate:()=>g,LiveAnnouncements:()=>h,LiveAnnouncementsCustomFormatter:()=>y,ManualAnnouncements:()=>j,NativeLabel:()=>b,Zero:()=>m,__namedExportsOrder:()=>A,default:()=>d});var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=n("./src/utilities/forwardRef/index.ts"),i=n("./src/hooks/useFormField/useAccessibleNameWarning.ts");let defaultFormatter=(e,a)=>`${Math.round(e/a*100)}%`,u=l.R(function BaseProgressBarRender({ref:e,value:a,max:n=100,"aria-valuetext":l,"aria-label":u,"aria-labelledby":d,liveAnnouncements:c=!1,announceFormatter:m,id:p,className:g,style:v}){let f=void 0===a,b=(0,s.useRef)(null),x=i.T("BaseProgressBar",e,{id:p,ariaLabel:u,ariaLabelledby:d},b);(0,s.useEffect)(function updateLiveRegionAnnouncement(){let e=b.current;if(!c||null==e)return;let t=m??defaultFormatter,s=f?"":t(a,n);e.textContent!==s&&(e.textContent=s)},[a,n,f,c,m]);let h=o.A("progress-C5C4VL4f9F",g),y=(0,t.jsx)("progress",{ref:x,id:p,className:h,style:v,value:f?void 0:a,max:n,"aria-label":u,"aria-labelledby":d,"aria-valuetext":l});return c?(0,t.jsxs)(t.Fragment,{children:[y,(0,t.jsx)("span",{ref:b,className:"visuallyHidden-omHQOyASN_",role:"status","aria-live":"polite","aria-atomic":"true","aria-relevant":"additions text"})]}):y});function ProgressAnnouncementDemo({renderProgress:e}){let a=(0,s.useId)(),[n,o]=(0,s.useState)(50.1),[l,i]=(0,s.useState)(!1),[u,d]=(0,s.useState)(!1),[c,m]=(0,s.useState)("percentage"),[p,g]=(0,s.useState)(0),v="percentage"===c?void 0:(e,a)=>"context"===c?`Document upload: ${Math.round(e/a*100)}% complete`:`${e.toFixed(1)} of ${a} work units complete`,f=l?"Amount unknown":v?.(n,100)??`${Math.round(n)}%`;return(0,t.jsxs)("section",{"aria-label":"Progress announcement controls",style:{maxWidth:"36rem"},children:[(0,t.jsx)("p",{children:"Keep focus on these controls, pause between actions, and compare native-only and live delivery."}),(0,t.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",marginBlock:"1rem"},children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(e=>Math.min(100,e+10)),children:"Advance progress"}),(0,t.jsx)("button",{type:"button",onClick:()=>o(e=>Math.min(100,Math.round((e+.1)*10)/10)),children:"Advance within rounded percent"}),(0,t.jsx)("button",{type:"button",onClick:()=>g(e=>e+1),children:"Rerender without changing progress"}),(0,t.jsx)("button",{type:"button",onClick:()=>i(e=>!e),children:l?"Return to determinate":"Switch to indeterminate"})]}),(0,t.jsx)("p",{children:(0,t.jsxs)("label",{children:[(0,t.jsx)("input",{type:"checkbox",checked:u,onChange:e=>d(e.currentTarget.checked)})," ","Enable live announcements"]})}),(0,t.jsx)("p",{children:(0,t.jsxs)("label",{children:["Announcement format"," ",(0,t.jsxs)("select",{value:c,onChange:e=>m(e.currentTarget.value),children:[(0,t.jsx)("option",{value:"percentage",children:"Percentage"}),(0,t.jsx)("option",{value:"context",children:"Task context"}),(0,t.jsx)("option",{value:"exact",children:"Exact work units"})]})]})}),(0,t.jsx)("label",{htmlFor:a,children:"Document upload"}),e({id:a,value:l?void 0:n,max:100,"aria-valuetext":f,liveAnnouncements:u,announceFormatter:v}),(0,t.jsxs)("p",{children:["Value: ",l?"unknown":n.toFixed(1)," / ",100,". Delivery:"," ",u?"native and live":"native only",". Unrelated renders: ",p,"."]})]})}u.__docgenInfo={description:'Unstyled accessible progress-bar primitive.\n\nRenders a native `<progress>` element. The browser derives `aria-valuenow`,\n`aria-valuemin`, and `aria-valuemax` automatically from `value` / `max`\nattributes — never set these manually on `<progress>`.\n\n- `value` present   → determinate (CSS `:not(:indeterminate)`)\n- `value` undefined → indeterminate (CSS `:indeterminate`)\n- `liveAnnouncements` opt-in renders a sibling `aria-live="polite"` region.\n\nAn accessible name (`aria-label`, `aria-labelledby`, or an associated native label) is required.\nCompose a visible label separately — e.g. `<label htmlFor={id}>` pointing at\nthe `id` prop, or an external label associated with `aria-labelledby`.\n\nRef is forwarded to the `<progress>` element.',methods:[],displayName:"BaseProgressBar",props:{value:{required:!1,tsType:{name:"number"},description:"Current progress value. When `undefined`, the bar is indeterminate.\nMust be finite and between `0` and `max` (inclusive)."},max:{required:!1,tsType:{name:"number"},description:`Positive finite maximum value of the progress bar.
@default 100`,defaultValue:{value:"100",computed:!1}},"aria-valuetext":{required:!1,tsType:{name:"string"},description:`Human-readable value text announced by screen readers in place of the
numeric percentage (e.g. "3 of 10 files uploaded").`},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the progress bar.\nRequired unless `aria-labelledby` or an associated native label supplies the name.\nCompose a visible label separately using `<label htmlFor={id}>` or an\nexternal label associated with `aria-labelledby`."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:`Space-separated IDs of elements that label this progress bar.
An associated native label or \`aria-label\` can also supply the required name.
Reference separate authored naming content when using live announcements;
a referenced ancestor also includes its generated live text.`},liveAnnouncements:{required:!1,tsType:{name:"boolean"},description:'When `true`, a visually-hidden `aria-live="polite"` region is rendered as\na sibling status and updated when its formatted text changes. Useful for screen readers\nthat do not auto-poll `progressbar` state.\n@default false',defaultValue:{value:"false",computed:!1}},announceFormatter:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number, max: number) => string",signature:{arguments:[{type:{name:"number"},name:"value"},{type:{name:"number"},name:"max"}],return:{name:"string"}}},description:"Formats the text injected into the live region.\nOnly used when `liveAnnouncements` is `true`.\n@default (value, max) => `${Math.round((value / max) * 100)}%`"},id:{required:!1,tsType:{name:"string"},description:"HTML `id` applied to the `<progress>` element."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<progress>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<progress>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLProgressElement"}],raw:"Ref<HTMLProgressElement>"},description:""}}},ProgressAnnouncementDemo.__docgenInfo={description:"Shared story fixture; each external control changes one announcement input.",methods:[],displayName:"ProgressAnnouncementDemo",props:{renderProgress:{required:!0,tsType:{name:"signature",type:"function",raw:"(props: BaseProgressBarProps) => ReactNode",signature:{arguments:[{type:{name:"BaseProgressBarProps"},name:"props"}],return:{name:"ReactNode"}}},description:""}}};var d={title:"Base/BaseProgressBar",component:u,tags:["autodocs"],argTypes:{value:{control:{type:"range",min:0,max:100,step:1},description:"Current progress value. Omit for indeterminate mode."},max:{control:{type:"number"},description:"Maximum value.",table:{defaultValue:{summary:"100"}}},"aria-label":{control:"text",description:"Accessible name when no native label or aria-labelledby supplies one."},"aria-labelledby":{control:"text",description:"ID of an external element that labels the progress bar."},liveAnnouncements:{control:"boolean",description:"Inject value changes into an aria-live region.",table:{defaultValue:{summary:"false"}}}},args:{max:100,liveAnnouncements:!1}};let c={args:{"aria-label":"Document upload",value:70,max:100}},m={args:{"aria-label":"Starting…",value:0,max:100}},p={args:{"aria-label":"Upload complete",value:100,max:100}},g={args:{"aria-label":"Loading…"}},v={name:"aria-label",args:{"aria-label":"Page content loading",value:40}},f={name:"aria-labelledby",render:()=>(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{id:"upload-title",style:{margin:"0 0 8px"},children:"File upload"}),(0,t.jsx)(u,{"aria-labelledby":"upload-title",value:55})]})};function NativeLabelExample(e){let a=(0,s.useId)();return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("label",{htmlFor:a,children:"Document upload"}),(0,t.jsx)(u,{...e,id:a})]})}let b={render:e=>(0,t.jsx)(NativeLabelExample,{...e}),args:{value:45}},x={args:{"aria-label":"Processing records",value:3,max:10,"aria-valuetext":"3 of 10 records processed"}},h={args:{"aria-label":"Uploading",value:45,liveAnnouncements:!0}},y={name:"Live announcements (custom formatter)",args:{"aria-label":"Uploading files",value:3,max:10,liveAnnouncements:!0,announceFormatter:(e,a)=>`${e} of ${a} files uploaded`}};function ManualAnnouncementExample(e){return(0,t.jsx)(ProgressAnnouncementDemo,{renderProgress:a=>(0,t.jsx)(u,{...e,...a})})}let j={render:e=>(0,t.jsx)(ManualAnnouncementExample,{...e}),parameters:{docs:{description:{story:"Use external controls to compare native-only and opt-in live delivery, equal rounded values, unrelated renders, formatting changes, and determinate/indeterminate transitions. Record actual speech and focus with accessibility-testing.md; DOM updates do not establish delivery."}}}},A=["Determinate","Zero","Complete","Indeterminate","AriaLabel","AriaLabelledBy","NativeLabel","CustomScale","LiveAnnouncements","LiveAnnouncementsCustomFormatter","ManualAnnouncements"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Document upload',
    value: 70,
    max: 100
  }
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Starting…',
    value: 0,
    max: 100
  }
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Upload complete',
    value: 100,
    max: 100
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Loading…'
    // value omitted → indeterminate
  }
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'aria-label',
  args: {
    'aria-label': 'Page content loading',
    value: 40
  }
}`,...v.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'aria-labelledby',
  render: () => <div>\r
      <h3 id="upload-title" style={{
      margin: '0 0 8px'
    }}>\r
        File upload\r
      </h3>\r
      <BaseProgressBar aria-labelledby="upload-title" value={55} />\r
    </div>
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <NativeLabelExample {...args} />,
  args: {
    value: 45
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Processing records',
    value: 3,
    max: 10,
    'aria-valuetext': '3 of 10 records processed'
  }
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Uploading',
    value: 45,
    liveAnnouncements: true
  }
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Live announcements (custom formatter)',
  args: {
    'aria-label': 'Uploading files',
    value: 3,
    max: 10,
    liveAnnouncements: true,
    announceFormatter: (v, m) => \`$\{v} of $\{m} files uploaded\`
  }
}`,...y.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <ManualAnnouncementExample {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Use external controls to compare native-only and opt-in live delivery, equal rounded values, unrelated renders, formatting changes, and determinate/indeterminate transitions. Record actual speech and focus with accessibility-testing.md; DOM updates do not establish delivery.'
      }
    }
  }
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,n,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(n=r(e[a]))&&(t&&(t+=" "),t+=n)}else for(n in e)e[n]&&(t&&(t+=" "),t+=n);return t}a.A=function clsx(){for(var e,a,n=0,t="",s=arguments.length;n<s;n++)(e=arguments[n])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,u={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,n){var t,o={},d=null,c=null;for(t in void 0!==n&&(d=""+n),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(c=a.ref),a)l.call(a,t)&&!u.hasOwnProperty(t)&&(o[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===o[t]&&(o[t]=a[t]);return{$$typeof:s,type:e,key:d,ref:c,props:o,_owner:i.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,n){e.exports=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/hooks/useFormField/useAccessibleNameWarning.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=n("./src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:n,ariaLabel:o,ariaLabelledby:l,ownedControlRefs:i},u){let d=(0,t.useRef)(null);return s.C(a,()=>d.current,[]),(0,t.useEffect)(function warnOnMissingAccessibleName(){},[e,n,o,l,u,i]),d}n.d(a,{},{T:useAccessibleNameWarning})},"./src/utilities/composeRefs/index.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version,10)>=19,o=0;function isCallbackRefDeliveryActive(){return o>0}function deliverCallbackRef(e,a){o+=1;try{return e(a)}finally{o-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return n=>{if(a?.(),null===n)return;let t=e.map(e=>{let a=assignRef(e,n);return"function"==typeof a?a:()=>assignRef(e,null)}),l=!0,cleanup=()=>{if(l){l=!1,a=void 0,o+=1;try{t.reverse().forEach(e=>e())}finally{o-=1}}};return a=cleanup,s?cleanup:void 0}}function useComposedRefs(e,a,n){return(0,t.useMemo)(()=>composeRefs(e,a,n),[e,a,n])}function useComposedImperativeHandle(e,a,n){let s=useComposedRefs(e,void 0);(0,t.useImperativeHandle)(s,a,n)}n.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,t.forwardRef)((a,n)=>e({...a,ref:n??void 0}))}n.d(a,{},{R:forwardRef})}}]);