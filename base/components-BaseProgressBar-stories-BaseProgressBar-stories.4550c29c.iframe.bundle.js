/*! LICENSE: components-BaseProgressBar-stories-BaseProgressBar-stories.4550c29c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["o"],{"./src/components/BaseProgressBar/stories/BaseProgressBar.stories.tsx"(e,a,n){n.r(a),n.d(a,{AriaLabel:()=>g,AriaLabelledBy:()=>f,Complete:()=>v,CustomScale:()=>h,Determinate:()=>d,Indeterminate:()=>x,LiveAnnouncements:()=>y,LiveAnnouncementsCustomFormatter:()=>j,ManualAnnouncements:()=>_,NativeLabel:()=>b,Zero:()=>p,__namedExportsOrder:()=>A,default:()=>m});var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=n("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=n("./src/utilities/forwardRef/index.ts"),i=n("./src/hooks/useFormField/internal/useAccessibleNameWarning.ts");let defaultFormatter=(e,a)=>`${Math.round(e/a*100)}%`,c=l.R(function BaseProgressBarRender({ref:e,value:a,max:n=100,"aria-valuetext":l,"aria-label":c,"aria-labelledby":u,liveAnnouncements:m=!1,announceFormatter:d,id:p,className:v,style:x}){let g=void 0===a,f=(0,s.useRef)(null),b=i.T("BaseProgressBar",e,{id:p,ariaLabel:c,ariaLabelledby:u},f);(0,s.useEffect)(function updateLiveRegionAnnouncement(){let e=f.current;if(!m||null==e)return;let t=d??defaultFormatter,s=g?"":t(a,n);e.textContent!==s&&(e.textContent=s)},[a,n,g,m,d]);let h=o.A("progress-GjAwkU0YOw",v),y=(0,t.jsx)("progress",{ref:b,id:p,className:h,style:x,value:g?void 0:a,max:n,"aria-label":c,"aria-labelledby":u,"aria-valuetext":l});return m?(0,t.jsxs)(t.Fragment,{children:[y,(0,t.jsx)("span",{ref:f,className:"visuallyHidden-vjKlx1efgx",role:"status","aria-live":"polite","aria-atomic":"true","aria-relevant":"additions text"})]}):y}),u={button:(e,a)=>(0,t.jsx)("button",{type:"button",onClick:a,children:e}),checkbox:(e,a)=>(0,t.jsxs)("label",{children:[(0,t.jsx)("input",{type:"checkbox",checked:e,onChange:e=>a(e.currentTarget.checked)})," Enable live announcements"]}),format:(e,a)=>(0,t.jsxs)("label",{children:["Announcement format"," ",(0,t.jsxs)("select",{value:e,onChange:e=>a(e.currentTarget.value),children:[(0,t.jsx)("option",{value:"percentage",children:"Percentage"}),(0,t.jsx)("option",{value:"context",children:"Task context"}),(0,t.jsx)("option",{value:"exact",children:"Exact work units"})]})]}),label:e=>(0,t.jsx)("label",{htmlFor:e,children:"Document upload"})};function ProgressAnnouncementDemo({renderProgress:e,controls:a=u}){let n=(0,s.useId)(),[o,l]=(0,s.useState)(50.1),[i,c]=(0,s.useState)(!1),[m,d]=(0,s.useState)(!1),[p,v]=(0,s.useState)("percentage"),[x,g]=(0,s.useState)(0),f="percentage"===p?void 0:(e,a)=>"context"===p?`Document upload: ${Math.round(e/a*100)}% complete`:`${e.toFixed(1)} of ${a} work units complete`,b=i?"Amount unknown":f?.(o,100)??`${Math.round(o)}%`;return(0,t.jsxs)("section",{"aria-label":"Progress announcement controls",style:{maxWidth:"36rem"},children:[(0,t.jsx)("p",{children:"Keep focus on these controls, pause between actions, and compare native-only and live delivery."}),(0,t.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",marginBlock:"1rem"},children:[a.button("Advance progress",()=>l(e=>Math.min(100,e+10))),a.button("Advance within rounded percent",()=>l(e=>Math.min(100,Math.round((e+.1)*10)/10))),a.button("Rerender without changing progress",()=>g(e=>e+1)),a.button(i?"Return to determinate":"Switch to indeterminate",()=>c(e=>!e))]}),(0,t.jsx)("p",{children:a.checkbox(m,d)}),(0,t.jsx)("div",{style:{marginBlock:"1rem"},children:a.format(p,v)}),a.label(n),e({id:n,value:i?void 0:o,max:100,"aria-valuetext":b,liveAnnouncements:m,announceFormatter:f}),(0,t.jsxs)("p",{children:["Value: ",i?"unknown":o.toFixed(1)," / ",100,". Delivery:"," ",m?"native and live":"native only",". Unrelated renders: ",x,"."]})]})}function progressStoryProps(e){let{value:a,max:n=100}=e,t=Number.isFinite(n)&&n>0?n:100,s=void 0!==a&&Number.isFinite(a)?Math.max(0,Math.min(a,t)):void 0;return{...e,max:t,value:s}}function ProgressExample(e){let{value:a,max:n,formatValueText:s,"aria-valuetext":o,"aria-label":l,...i}=progressStoryProps(e),u=void 0===a?void 0:Math.round(a/n*100),m=s&&void 0!==a?s(a,n):o,d="color-mix(in srgb, currentColor 16%, transparent)",p=void 0===u?d:`linear-gradient(to right, currentColor ${u}%, ${d} ${u}%)`;return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(c,{...i,value:a,max:n,"aria-label":l,"aria-valuetext":m,style:{height:"0.75rem",background:p}}),(0,t.jsxs)("span",{"aria-hidden":"true",children:[l," ",void 0===u?"In progress":`${u}%`]})]})}var m={title:"Base/BaseProgressBar",component:c,render:e=>(0,t.jsx)(ProgressExample,{...e}),tags:["autodocs"],argTypes:{value:{control:{type:"range",min:0,max:100,step:1},description:"Current progress value. Omit for indeterminate mode."},max:{control:{type:"number",min:1},description:"Maximum value.",table:{defaultValue:{summary:"100"}}},"aria-label":{control:"text",description:"Accessible name when no native label or aria-labelledby supplies one."},"aria-labelledby":{control:"text",description:"ID of an external element that labels the progress bar."},liveAnnouncements:{control:"boolean",description:"Inject value changes into an aria-live region.",table:{defaultValue:{summary:"false"}}}},args:{max:100,liveAnnouncements:!1}};let d={args:{"aria-label":"Document upload",value:70,max:100}},p={args:{"aria-label":"Starting…",value:0,max:100}},v={args:{"aria-label":"Upload complete",value:100,max:100}},x={args:{"aria-label":"Loading…"}},g={name:"aria-label",args:{"aria-label":"Page content loading",value:40}},f={name:"aria-labelledby",render:()=>(0,t.jsxs)("div",{children:[(0,t.jsx)("h3",{id:"upload-title",style:{margin:"0 0 8px"},children:"File upload"}),(0,t.jsx)(ProgressExample,{"aria-labelledby":"upload-title",value:55})]})};function NativeLabelExample(e){let a=(0,s.useId)();return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("label",{htmlFor:a,children:"Document upload"}),(0,t.jsx)(ProgressExample,{...e,id:a})]})}let b={render:e=>(0,t.jsx)(NativeLabelExample,{...e}),args:{value:45}},h={args:{"aria-label":"Processing records",value:3,max:10},render:e=>(0,t.jsx)(ProgressExample,{...e,formatValueText:(e,a)=>`${e} of ${a} records processed`})},y={args:{"aria-label":"Uploading",value:45,liveAnnouncements:!0}},j={name:"Live announcements (custom formatter)",args:{"aria-label":"Uploading files",value:3,max:10,liveAnnouncements:!0,announceFormatter:(e,a)=>`${e} of ${a} files uploaded`}};function ManualAnnouncementExample(e){return(0,t.jsx)(ProgressAnnouncementDemo,{renderProgress:a=>(0,t.jsx)(ProgressExample,{...e,...a})})}let _={render:e=>(0,t.jsx)(ManualAnnouncementExample,{...e}),parameters:{docs:{description:{story:"Use external controls to compare native-only and opt-in live delivery, equal rounded values, unrelated renders, formatting changes, and determinate/indeterminate transitions. Record actual speech and focus with accessibility-testing.md; DOM updates do not establish delivery."}}}},A=["Determinate","Zero","Complete","Indeterminate","AriaLabel","AriaLabelledBy","NativeLabel","CustomScale","LiveAnnouncements","LiveAnnouncementsCustomFormatter","ManualAnnouncements"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Document upload',
    value: 70,
    max: 100,
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Starting…',
    value: 0,
    max: 100,
  },
}`,...p.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Upload complete',
    value: 100,
    max: 100,
  },
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Loading…',
    // value omitted → indeterminate
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'aria-label',
  args: {
    'aria-label': 'Page content loading',
    value: 40,
  },
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'aria-labelledby',
  render: () => (
    <div>
      <h3 id="upload-title" style={{ margin: '0 0 8px' }}>
        File upload
      </h3>
      <ProgressExample aria-labelledby="upload-title" value={55} />
    </div>
  ),
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => <NativeLabelExample {...args} />,
  args: { value: 45 },
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Processing records',
    value: 3,
    max: 10,
  },
  render: (args) => (
    <ProgressExample {...args} formatValueText={(value, max) => \`$\{value} of $\{max} records processed\`} />
  ),
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Uploading',
    value: 45,
    liveAnnouncements: true,
  },
}`,...y.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Live announcements (custom formatter)',
  args: {
    'aria-label': 'Uploading files',
    value: 3,
    max: 10,
    liveAnnouncements: true,
    announceFormatter: (v, m) => \`$\{v} of $\{m} files uploaded\`,
  },
}`,...j.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => <ManualAnnouncementExample {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Use external controls to compare native-only and opt-in live delivery, equal rounded values, unrelated renders, formatting changes, and determinate/indeterminate transitions. Record actual speech and focus with accessibility-testing.md; DOM updates do not establish delivery.',
      },
    },
  },
}`,..._.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,n,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(n=r(e[a]))&&(t&&(t+=" "),t+=n)}else for(n in e)e[n]&&(t&&(t+=" "),t+=n);return t}a.A=function clsx(){for(var e,a,n=0,t="",s=arguments.length;n<s;n++)(e=arguments[n])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,n){var t,o={},u=null,m=null;for(t in void 0!==n&&(u=""+n),void 0!==a.key&&(u=""+a.key),void 0!==a.ref&&(m=a.ref),a)l.call(a,t)&&!c.hasOwnProperty(t)&&(o[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===o[t]&&(o[t]=a[t]);return{$$typeof:s,type:e,key:u,ref:m,props:o,_owner:i.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,n){e.exports=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=n("./src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:n,ariaLabel:o,ariaLabelledby:l,ownedControlRefs:i},c){let u=(0,t.useRef)(null);return s.C(a,()=>u.current,[]),(0,t.useEffect)(function warnOnMissingAccessibleName(){},[e,n,o,l,c,i]),u}n.d(a,{},{T:useAccessibleNameWarning})},"./src/utilities/composeRefs/index.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version,10)>=19,o=0;function isCallbackRefDeliveryActive(){return o>0}function deliverCallbackRef(e,a){o+=1;try{return e(a)}finally{o-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return n=>{if(a?.(),null===n)return;let t=e.map(e=>{let a=assignRef(e,n);return"function"==typeof a?a:()=>assignRef(e,null)}),l=!0,cleanup=()=>{if(l){l=!1,a=void 0,o+=1;try{t.reverse().forEach(e=>e())}finally{o-=1}}};return a=cleanup,s?cleanup:void 0}}function useComposedRefs(e,a,n){return(0,t.useMemo)(()=>composeRefs(e,a,n),[e,a,n])}function useComposedImperativeHandle(e,a,n){let s=useComposedRefs(e,void 0);(0,t.useImperativeHandle)(s,a,n)}n.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/forwardRef/index.ts"(e,a,n){var t=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,t.forwardRef)((a,n)=>e({...a,ref:n??void 0}))}n.d(a,{},{R:forwardRef})}}]);