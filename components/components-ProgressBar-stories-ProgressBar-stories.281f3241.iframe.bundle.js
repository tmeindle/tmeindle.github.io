/*! LICENSE: components-ProgressBar-stories-ProgressBar-stories.281f3241.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([[8],{"./src/components/ProgressBar/stories/ProgressBar.stories.tsx"(e,a,s){s.r(a),s.d(a,{AllSizes:()=>AllSizes,AllVariants:()=>AllVariants,AriaLabel:()=>L,AriaLabelledBy:()=>D,Danger:()=>P,DarkMode:()=>N,Indeterminate:()=>B,IndeterminatePrimary:()=>IndeterminatePrimary,Large:()=>_,LightMode:()=>R,LiveAnnouncements:()=>E,ManualAnnouncements:()=>M,Medium:()=>z,NativeLabel:()=>F,Primary:()=>j,Showcase:()=>f,Small:()=>A,Success:()=>S,Warning:()=>w,WrappingLabel:()=>I,ZeroCompletion:()=>k,__namedExportsOrder:()=>V,default:()=>y});var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=s("./stories/support/Examples.tsx"),i=s("./src/components/Button/Button.tsx"),l=s("./src/components/Checkbox/Checkbox.tsx"),c=s("./src/components/Heading/Heading.tsx"),d=s("./src/components/Label/Label.tsx"),m=s("./src/components/Select/Select.tsx"),u=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),p=s("../ui-base/src/utilities/forwardRef/index.ts"),g=s("../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts");let defaultFormatter=(e,a)=>`${Math.round(e/a*100)}%`,v=p.R(function BaseProgressBarRender({ref:e,value:a,max:s=100,"aria-valuetext":o,"aria-label":i,"aria-labelledby":l,liveAnnouncements:c=!1,announceFormatter:d,id:m,className:p,style:v}){let x=void 0===a,b=(0,t.useRef)(null),h=g.T("BaseProgressBar",e,{id:m,ariaLabel:i,ariaLabelledby:l},b);(0,t.useEffect)(function updateLiveRegionAnnouncement(){let e=b.current;if(!c||null==e)return;let n=d??defaultFormatter,t=x?"":n(a,s);e.textContent!==t&&(e.textContent=t)},[a,s,x,c,d]);let y=u.A("progress-PfmQYD75DE",p),f=(0,n.jsx)("progress",{ref:h,id:m,className:y,style:v,value:x?void 0:a,max:s,"aria-label":i,"aria-labelledby":l,"aria-valuetext":o});return c?(0,n.jsxs)(n.Fragment,{children:[f,(0,n.jsx)("span",{ref:b,className:"visuallyHidden-_cDPFPYqYg",role:"status","aria-live":"polite","aria-atomic":"true","aria-relevant":"additions text"})]}):f});var x={wrapper:"wrapper-moVIy5cH9q",track:"track-FmHGBaJYZA","progress-indeterminate":"progress-indeterminate-nYZv2BlQz5",progressIndeterminate:"progress-indeterminate-nYZv2BlQz5","variant-primary":"variant-primary-l2jSUiqHVY",variantPrimary:"variant-primary-l2jSUiqHVY","variant-success":"variant-success-DZE4kkF4Nh",variantSuccess:"variant-success-DZE4kkF4Nh","variant-warning":"variant-warning-ZJtBKIxTCo",variantWarning:"variant-warning-ZJtBKIxTCo","variant-danger":"variant-danger-OB5OZcDxhm",variantDanger:"variant-danger-OB5OZcDxhm","size-sm":"size-sm-X9Qq1LjlZ7",sizeSm:"size-sm-X9Qq1LjlZ7","size-md":"size-md-Gcm5VaQj0Z",sizeMd:"size-md-Gcm5VaQj0Z","size-lg":"size-lg-yBkxjGujEs",sizeLg:"size-lg-yBkxjGujEs","progress-indeterminate-forced-colors":"progress-indeterminate-forced-colors-U4pH9JZVWN",progressIndeterminateForcedColors:"progress-indeterminate-forced-colors-U4pH9JZVWN"};let b=p.R(function ProgressBarRender({ref:e,variant:a="primary",size:s="md",className:t,style:o,...i}){let l=u.A(x.wrapper,x[`variant-${a}`],x[`size-${s}`],t);return(0,n.jsx)("span",{className:l,style:o,children:(0,n.jsx)("span",{className:x.track,children:(0,n.jsx)(v,{ref:e,...i})})})}),h={button:(e,a)=>(0,n.jsx)("button",{type:"button",onClick:a,children:e}),checkbox:(e,a)=>(0,n.jsxs)("label",{children:[(0,n.jsx)("input",{type:"checkbox",checked:e,onChange:e=>a(e.currentTarget.checked)})," Enable live announcements"]}),format:(e,a)=>(0,n.jsxs)("label",{children:["Announcement format"," ",(0,n.jsxs)("select",{value:e,onChange:e=>a(e.currentTarget.value),children:[(0,n.jsx)("option",{value:"percentage",children:"Percentage"}),(0,n.jsx)("option",{value:"context",children:"Task context"}),(0,n.jsx)("option",{value:"exact",children:"Exact work units"})]})]}),label:e=>(0,n.jsx)("label",{htmlFor:e,children:"Document upload"})};function ProgressAnnouncementDemo({renderProgress:e,controls:a=h}){let s=(0,t.useId)(),[o,i]=(0,t.useState)(50.1),[l,c]=(0,t.useState)(!1),[d,m]=(0,t.useState)(!1),[u,p]=(0,t.useState)("percentage"),[g,v]=(0,t.useState)(0),x="percentage"===u?void 0:(e,a)=>"context"===u?`Document upload: ${Math.round(e/a*100)}% complete`:`${e.toFixed(1)} of ${a} work units complete`,b=l?"Amount unknown":x?.(o,100)??`${Math.round(o)}%`;return(0,n.jsxs)("section",{"aria-label":"Progress announcement controls",style:{maxWidth:"36rem"},children:[(0,n.jsx)("p",{children:"Keep focus on these controls, pause between actions, and compare native-only and live delivery."}),(0,n.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",marginBlock:"1rem"},children:[a.button("Advance progress",()=>i(e=>Math.min(100,e+10))),a.button("Advance within rounded percent",()=>i(e=>Math.min(100,Math.round((e+.1)*10)/10))),a.button("Rerender without changing progress",()=>v(e=>e+1)),a.button(l?"Return to determinate":"Switch to indeterminate",()=>c(e=>!e))]}),(0,n.jsx)("p",{children:a.checkbox(d,m)}),(0,n.jsx)("div",{style:{marginBlock:"1rem"},children:a.format(u,p)}),a.label(s),e({id:s,value:l?void 0:o,max:100,"aria-valuetext":b,liveAnnouncements:d,announceFormatter:x}),(0,n.jsxs)("p",{children:["Value: ",l?"unknown":o.toFixed(1)," / ",100,". Delivery:"," ",d?"native and live":"native only",". Unrelated renders: ",g,"."]})]})}function progressStoryProps(e){let{value:a,max:s=100}=e,n=Number.isFinite(s)&&s>0?s:100,t=void 0!==a&&Number.isFinite(a)?Math.max(0,Math.min(a,n)):void 0;return{...e,max:n,value:t}}var y={title:"Components/ProgressBar",component:b,render:e=>(0,n.jsx)(b,{...progressStoryProps(e)}),tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","success","warning","danger"],description:"Color variant of the fill indicator.",table:{defaultValue:{summary:"primary"}}},size:{control:"select",options:["sm","md","lg"],description:"Track height.",table:{defaultValue:{summary:"md"}}},value:{control:{type:"range",min:0,max:100,step:1},description:"Current progress value. Omit for indeterminate mode."},max:{control:{type:"number",min:1},description:"Maximum value.",table:{defaultValue:{summary:"100"}}},"aria-label":{control:"text",description:"Accessible name when no native label or aria-labelledby supplies one."},"aria-labelledby":{control:"text",description:"ID of an external element that labels the progress bar."},liveAnnouncements:{control:"boolean",description:"Inject value changes into an aria-live region.",table:{defaultValue:{summary:"false"}}}},args:{max:100,variant:"primary",size:"md",liveAnnouncements:!1}};let f={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(o.U,{pinRowHeaders:!0,label:"Progress bar comparison",rowHeading:"Variant",rows:["primary","success","warning","danger"],columns:o.L,cell:(e,a)=>(0,n.jsx)("div",{style:{minWidth:"8rem"},children:(0,n.jsx)(b,{value:65,size:a,variant:e,"aria-label":"Import progress"})})})},j={args:{"aria-label":"Uploading",value:60}},k={args:{"aria-label":"Upload progress",value:0},parameters:{docs:{description:{story:"The track boundary shows the full task extent at zero completion on the default light and dark backgrounds. Boundary, track and fill colors can be customized with the component tokens."}}}},S={args:{"aria-label":"Upload complete",value:100,variant:"success"}},w={name:"Upload with warning",args:{"aria-label":"File upload (low disk space warning)",value:80,variant:"warning"},render:e=>{let a=progressStoryProps(e),{value:s,max:t}=a,o=void 0===s?void 0:`${Math.round(s/t*100)}% of the upload is complete; low disk space warning`;return(0,n.jsx)(b,{...a,"aria-valuetext":o})}},P={args:{"aria-label":"Critical",value:95,variant:"danger"}},A={args:{"aria-label":"Small track",value:40,size:"sm"}},z={args:{"aria-label":"Medium track (default)",value:40,size:"md"}},_={args:{"aria-label":"Large track",value:40,size:"lg"}},AllSizes=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"min(100%, 400px)"},children:[(0,n.jsx)(b,{"aria-label":"Small",value:60,size:"sm"}),(0,n.jsx)(b,{"aria-label":"Medium",value:60,size:"md"}),(0,n.jsx)(b,{"aria-label":"Large",value:60,size:"lg"})]});AllSizes.storyName="All sizes";let B={args:{"aria-label":"Loading content…"}},IndeterminatePrimary=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"min(100%, 400px)"},children:[(0,n.jsx)(b,{"aria-label":"Primary",variant:"primary"}),(0,n.jsx)(b,{"aria-label":"Success",variant:"success"}),(0,n.jsx)(b,{"aria-label":"Warning",variant:"warning"}),(0,n.jsx)(b,{"aria-label":"Danger",variant:"danger"})]});IndeterminatePrimary.storyName="Indeterminate — all variants";let L={name:"aria-label",args:{"aria-label":"Page content loading",value:30}},D={name:"aria-labelledby",render:()=>(0,n.jsxs)("div",{children:[(0,n.jsx)(c.D,{level:3,id:"pb-heading",style:{margin:"0 0 8px"},children:"File download"}),(0,n.jsx)(b,{"aria-labelledby":"pb-heading",value:45})]})};function NativeLabelExample(e){let a=(0,t.useId)();return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(d.J,{htmlFor:a,children:"Document upload"}),(0,n.jsx)(b,{...progressStoryProps(e),id:a})]})}let F={render:e=>(0,n.jsx)(NativeLabelExample,{...e}),args:{value:45}};function WrappingLabelExample(e){let a=(0,t.useId)();return(0,n.jsx)("p",{children:(0,n.jsxs)(d.J,{htmlFor:a,children:["Document upload ",(0,n.jsx)(b,{...progressStoryProps(e),id:a})]})})}let I={args:{value:25,liveAnnouncements:!0},render:e=>(0,n.jsx)(WrappingLabelExample,{...e})},E={args:{"aria-label":"Uploading",value:45,liveAnnouncements:!0}};function ManualAnnouncementExample(e){let a=(0,t.useId)(),s=(0,t.useId)();return(0,n.jsx)(ProgressAnnouncementDemo,{renderProgress:a=>(0,n.jsx)(b,{...e,...a}),controls:{button:(e,a)=>(0,n.jsx)(i.$,{onPress:a,children:e}),checkbox:(e,s)=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l.S,{id:a,checked:e,onChange:e=>s(e.currentTarget.checked)})," ",(0,n.jsx)(d.J,{htmlFor:a,children:"Enable live announcements"})]}),format:(e,a)=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(d.J,{htmlFor:s,children:"Announcement format"}),(0,n.jsxs)(m.l,{id:s,value:e,onChange:e=>a(e.currentTarget.value),children:[(0,n.jsx)("option",{value:"percentage",children:"Percentage"}),(0,n.jsx)("option",{value:"context",children:"Task context"}),(0,n.jsx)("option",{value:"exact",children:"Exact work units"})]})]}),label:e=>(0,n.jsx)(d.J,{htmlFor:e,children:"Document upload"})}})}let M={render:e=>(0,n.jsx)(ManualAnnouncementExample,{...e}),parameters:{docs:{description:{story:"Use the external controls and the progress cases in accessibility-testing.md to compare native-only and opt-in live announcements while focus stays on the controls. Record speech, timing, duplicate or missing messages separately from browser assertions."}}}},AllVariants=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"min(100%, 400px)"},children:[(0,n.jsx)(b,{"aria-label":"Primary",value:60,variant:"primary"}),(0,n.jsx)(b,{"aria-label":"Success",value:100,variant:"success"}),(0,n.jsx)(b,{"aria-label":"Warning",value:80,variant:"warning"}),(0,n.jsx)(b,{"aria-label":"Danger",value:95,variant:"danger"})]});AllVariants.storyName="All variants";let R={args:j.args,globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},N={args:j.args,globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},V=["Showcase","Primary","ZeroCompletion","Success","Warning","Danger","Small","Medium","Large","AllSizes","Indeterminate","IndeterminatePrimary","AriaLabel","AriaLabelledBy","NativeLabel","WrappingLabel","LiveAnnouncements","ManualAnnouncements","AllVariants","LightMode","DarkMode"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      pinRowHeaders
      label="Progress bar comparison"
      rowHeading="Variant"
      rows={['primary', 'success', 'warning', 'danger'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <div style={{ minWidth: '8rem' }}>
          <ProgressBar value={65} size={size} variant={variant} aria-label="Import progress" />
        </div>
      )}
    />
  ),
}`,...f.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Uploading', value: 60 },
}`,...j.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Upload progress', value: 0 },
  parameters: {
    docs: {
      description: {
        story:
          'The track boundary shows the full task extent at zero completion on the default light and dark backgrounds. Boundary, track and fill colors can be customized with the component tokens.',
      },
    },
  },
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Upload complete', value: 100, variant: 'success' },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Upload with warning',
  args: {
    'aria-label': 'File upload (low disk space warning)',
    value: 80,
    variant: 'warning',
  },
  render: (args) => {
    const props = progressStoryProps(args);
    const { value, max } = props;
    const valueText =
      value === undefined
        ? undefined
        : \`$\{Math.round((value / max) * 100)}% of the upload is complete; low disk space warning\`;
    return <ProgressBar {...props} aria-valuetext={valueText} />;
  },
}`,...w.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Critical', value: 95, variant: 'danger' },
}`,...P.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Small track', value: 40, size: 'sm' },
}`,...A.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Medium track (default)', value: 40, size: 'md' },
}`,...z.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Large track', value: 40, size: 'lg' },
}`,..._.parameters?.docs?.source}}},AllSizes.parameters={...AllSizes.parameters,docs:{...AllSizes.parameters?.docs,source:{originalSource:`() => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: 'min(100%, 400px)' }}>
    <ProgressBar aria-label="Small" value={60} size="sm" />
    <ProgressBar aria-label="Medium" value={60} size="md" />
    <ProgressBar aria-label="Large" value={60} size="lg" />
  </div>
)`,...AllSizes.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Loading content…' },
}`,...B.parameters?.docs?.source}}},IndeterminatePrimary.parameters={...IndeterminatePrimary.parameters,docs:{...IndeterminatePrimary.parameters?.docs,source:{originalSource:`() => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: 'min(100%, 400px)' }}>
    <ProgressBar aria-label="Primary" variant="primary" />
    <ProgressBar aria-label="Success" variant="success" />
    <ProgressBar aria-label="Warning" variant="warning" />
    <ProgressBar aria-label="Danger" variant="danger" />
  </div>
)`,...IndeterminatePrimary.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'aria-label',
  args: { 'aria-label': 'Page content loading', value: 30 },
}`,...L.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'aria-labelledby',
  render: () => (
    <div>
      <Heading level={3} id="pb-heading" style={{ margin: '0 0 8px' }}>
        File download
      </Heading>
      <ProgressBar aria-labelledby="pb-heading" value={45} />
    </div>
  ),
}`,...D.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args) => <NativeLabelExample {...args} />,
  args: { value: 45 },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { value: 25, liveAnnouncements: true },
  render: (args) => <WrappingLabelExample {...args} />,
}`,...I.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Uploading',
    value: 45,
    liveAnnouncements: true,
  },
}`,...E.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args) => <ManualAnnouncementExample {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Use the external controls and the progress cases in accessibility-testing.md to compare native-only and opt-in live announcements while focus stays on the controls. Record speech, timing, duplicate or missing messages separately from browser assertions.',
      },
    },
  },
}`,...M.parameters?.docs?.source}}},AllVariants.parameters={...AllVariants.parameters,docs:{...AllVariants.parameters?.docs,source:{originalSource:`() => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: 'min(100%, 400px)' }}>
    <ProgressBar aria-label="Primary" value={60} variant="primary" />
    <ProgressBar aria-label="Success" value={100} variant="success" />
    <ProgressBar aria-label="Warning" value={80} variant="warning" />
    <ProgressBar aria-label="Danger" value={95} variant="danger" />
  </div>
)`,...AllVariants.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: Primary.args,
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...R.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: Primary.args,
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...N.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(s=r(e[a]))&&(n&&(n+=" "),n+=s)}else for(s in e)e[s]&&(n&&(n+=" "),n+=s);return n}a.A=function clsx(){for(var e,a,s=0,n="",t=arguments.length;s<t;s++)(e=arguments[s])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var n,o={},d=null,m=null;for(n in void 0!==s&&(d=""+s),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(m=a.ref),a)i.call(a,n)&&!c.hasOwnProperty(n)&&(o[n]=a[n]);if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===o[n]&&(o[n]=a[n]);return{$$typeof:t,type:e,key:d,ref:m,props:o,_owner:l.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseHeading/BaseHeading.tsx"(e,a,s){s.d(a,{g:()=>l});var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts");let i={1:"h1",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},l=o.R(function BaseHeadingRender({ref:e,level:a=2,children:s,className:o,id:l,style:c,tabIndex:d,"aria-label":m,"aria-labelledby":u,"aria-describedby":p}){let g=i[a],v=t.A("reset-h2SzEECkHa",o);return(0,n.jsx)(g,{ref:e,id:l,className:v,style:c,tabIndex:d,"aria-label":m,"aria-labelledby":u,"aria-describedby":p,children:s})})},"../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=s("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:s,ariaLabel:o,ariaLabelledby:i,ownedControlRefs:l},c){let d=(0,n.useRef)(null);return t.C(a,()=>d.current,[]),(0,n.useEffect)(function warnOnMissingAccessibleName(){},[e,s,o,i,c,l]),d}s.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,a,s){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}s.d(a,{},{J:isAriaInvalid})},"./src/components/Heading/Heading.tsx"(e,a,s){s.d(a,{D:()=>c});var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts"),i=s("../ui-base/src/components/BaseHeading/BaseHeading.tsx"),l={heading:"heading-WCiUiOFQYM",h1:"h1-yNgtE9S8T8",h2:"h2-_k4n31Pbjw",h3:"h3-uLW6Kpb0oX",h4:"h4-u9_8TW4hbw",h5:"h5-O0ed90Uhug",h6:"h6-Yv1Cz7VVZM",regular:"regular-V_BDm8WUx9",medium:"medium-lhQ2l1jp5Y",semibold:"semibold-rQ68y41W74",bold:"bold-V63dq3t8T0"};let c=o.R(function HeadingRender({ref:e,level:a=2,size:s,weight:o="semibold",className:c,...d}){let m=s??`h${a}`,u=t.A(l.heading,l[m],l[o],c);return(0,n.jsx)(i.g,{ref:e,level:a,className:u,...d})})}}]);