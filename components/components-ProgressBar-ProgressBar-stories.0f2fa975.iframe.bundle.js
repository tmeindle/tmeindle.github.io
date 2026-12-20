/*! LICENSE: components-ProgressBar-ProgressBar-stories.0f2fa975.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["yl"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/ProgressBar/ProgressBar.stories.tsx"(e,a,s){s.r(a),s.d(a,{AllSizes:()=>AllSizes,AllVariants:()=>AllVariants,AriaLabel:()=>A,AriaLabelledBy:()=>k,Danger:()=>h,DarkMode:()=>B,Indeterminate:()=>S,IndeterminatePrimary:()=>IndeterminatePrimary,Large:()=>w,LightMode:()=>T,LiveAnnouncements:()=>_,ManualAnnouncements:()=>z,Medium:()=>j,NativeLabel:()=>P,Primary:()=>v,Showcase:()=>g,Small:()=>f,Success:()=>x,Warning:()=>y,WrappingLabel:()=>R,ZeroCompletion:()=>b,__namedExportsOrder:()=>C,default:()=>p});var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./.storybook/Examples.tsx"),l=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts"),d=s("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts");let defaultFormatter=(e,a)=>`${Math.round(e/a*100)}%`,c=o.R(function BaseProgressBarRender({ref:e,value:a,max:s=100,"aria-valuetext":i,"aria-label":o,"aria-labelledby":c,liveAnnouncements:m=!1,announceFormatter:u,id:p,className:g,style:v}){let b=void 0===a,x=(0,t.useRef)(null),y=d.T("BaseProgressBar",e,{id:p,ariaLabel:o,ariaLabelledby:c},x);(0,t.useEffect)(function updateLiveRegionAnnouncement(){let e=x.current;if(!m||null==e)return;let n=u??defaultFormatter,t=b?"":n(a,s);e.textContent!==t&&(e.textContent=t)},[a,s,b,m,u]);let h=l.A("progress-WDLsyWIIdD",g),f=(0,n.jsx)("progress",{ref:y,id:p,className:h,style:v,value:b?void 0:a,max:s,"aria-label":o,"aria-labelledby":c,"aria-valuetext":i});return m?(0,n.jsxs)(n.Fragment,{children:[f,(0,n.jsx)("span",{ref:x,className:"visuallyHidden-OcSIXNNT1Q",role:"status","aria-live":"polite","aria-atomic":"true","aria-relevant":"additions text"})]}):f});c.__docgenInfo={description:'Unstyled accessible progress-bar primitive.\n\nRenders a native `<progress>` element. The browser derives `aria-valuenow`,\n`aria-valuemin`, and `aria-valuemax` automatically from `value` / `max`\nattributes — never set these manually on `<progress>`.\n\n- `value` present   → determinate (CSS `:not(:indeterminate)`)\n- `value` undefined → indeterminate (CSS `:indeterminate`)\n- `liveAnnouncements` opt-in renders a sibling `aria-live="polite"` region.\n\nAn accessible name (`aria-label`, `aria-labelledby`, or an associated native label) is required.\nCompose a visible label separately — e.g. `<label htmlFor={id}>` pointing at\nthe `id` prop, or an external label associated with `aria-labelledby`.\n\nRef is forwarded to the `<progress>` element.',methods:[],displayName:"BaseProgressBar",props:{value:{required:!1,tsType:{name:"number"},description:"Current progress value. When `undefined`, the bar is indeterminate.\nMust be finite and between `0` and `max` (inclusive)."},max:{required:!1,tsType:{name:"number"},description:`Positive finite maximum value of the progress bar.
@default 100`,defaultValue:{value:"100",computed:!1}},"aria-valuetext":{required:!1,tsType:{name:"string"},description:`Human-readable value text announced by screen readers in place of the
numeric percentage (e.g. "3 of 10 files uploaded").`},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the progress bar.\nRequired unless `aria-labelledby` or an associated native label supplies the name.\nCompose a visible label separately using `<label htmlFor={id}>` or an\nexternal label associated with `aria-labelledby`."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:`Space-separated IDs of elements that label this progress bar.
An associated native label or \`aria-label\` can also supply the required name.
Reference separate authored naming content when using live announcements;
a referenced ancestor also includes its generated live text.`},liveAnnouncements:{required:!1,tsType:{name:"boolean"},description:'When `true`, a visually-hidden `aria-live="polite"` region is rendered as\na sibling status and updated when its formatted text changes. Useful for screen readers\nthat do not auto-poll `progressbar` state.\n@default false',defaultValue:{value:"false",computed:!1}},announceFormatter:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number, max: number) => string",signature:{arguments:[{type:{name:"number"},name:"value"},{type:{name:"number"},name:"max"}],return:{name:"string"}}},description:"Formats the text injected into the live region.\nOnly used when `liveAnnouncements` is `true`.\n@default (value, max) => `${Math.round((value / max) * 100)}%`"},id:{required:!1,tsType:{name:"string"},description:"HTML `id` applied to the `<progress>` element."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the `<progress>` element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the `<progress>` element."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLProgressElement"}],raw:"Ref<HTMLProgressElement>"},description:""}}};var m={wrapper:"wrapper-moVIy5cH9q",track:"track-FmHGBaJYZA","progress-indeterminate":"progress-indeterminate-nYZv2BlQz5",progressIndeterminate:"progress-indeterminate-nYZv2BlQz5","variant-primary":"variant-primary-l2jSUiqHVY",variantPrimary:"variant-primary-l2jSUiqHVY","variant-success":"variant-success-DZE4kkF4Nh",variantSuccess:"variant-success-DZE4kkF4Nh","variant-warning":"variant-warning-ZJtBKIxTCo",variantWarning:"variant-warning-ZJtBKIxTCo","variant-danger":"variant-danger-OB5OZcDxhm",variantDanger:"variant-danger-OB5OZcDxhm","size-sm":"size-sm-X9Qq1LjlZ7",sizeSm:"size-sm-X9Qq1LjlZ7","size-md":"size-md-Gcm5VaQj0Z",sizeMd:"size-md-Gcm5VaQj0Z","size-lg":"size-lg-yBkxjGujEs",sizeLg:"size-lg-yBkxjGujEs","progress-indeterminate-forced-colors":"progress-indeterminate-forced-colors-U4pH9JZVWN",progressIndeterminateForcedColors:"progress-indeterminate-forced-colors-U4pH9JZVWN"};let u=o.R(function ProgressBarRender({ref:e,variant:a="primary",size:s="md",className:t,style:i,...o}){let d=l.A(m.wrapper,m[`variant-${a}`],m[`size-${s}`],t);return(0,n.jsx)("span",{className:d,style:i,children:(0,n.jsx)("span",{className:m.track,children:(0,n.jsx)(c,{ref:e,...o})})})});function ProgressAnnouncementDemo({renderProgress:e}){let a=(0,t.useId)(),[s,i]=(0,t.useState)(50.1),[l,o]=(0,t.useState)(!1),[d,c]=(0,t.useState)(!1),[m,u]=(0,t.useState)("percentage"),[p,g]=(0,t.useState)(0),v="percentage"===m?void 0:(e,a)=>"context"===m?`Document upload: ${Math.round(e/a*100)}% complete`:`${e.toFixed(1)} of ${a} work units complete`,b=l?"Amount unknown":v?.(s,100)??`${Math.round(s)}%`;return(0,n.jsxs)("section",{"aria-label":"Progress announcement controls",style:{maxWidth:"36rem"},children:[(0,n.jsx)("p",{children:"Keep focus on these controls, pause between actions, and compare native-only and live delivery."}),(0,n.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",marginBlock:"1rem"},children:[(0,n.jsx)("button",{type:"button",onClick:()=>i(e=>Math.min(100,e+10)),children:"Advance progress"}),(0,n.jsx)("button",{type:"button",onClick:()=>i(e=>Math.min(100,Math.round((e+.1)*10)/10)),children:"Advance within rounded percent"}),(0,n.jsx)("button",{type:"button",onClick:()=>g(e=>e+1),children:"Rerender without changing progress"}),(0,n.jsx)("button",{type:"button",onClick:()=>o(e=>!e),children:l?"Return to determinate":"Switch to indeterminate"})]}),(0,n.jsx)("p",{children:(0,n.jsxs)("label",{children:[(0,n.jsx)("input",{type:"checkbox",checked:d,onChange:e=>c(e.currentTarget.checked)})," ","Enable live announcements"]})}),(0,n.jsx)("p",{children:(0,n.jsxs)("label",{children:["Announcement format"," ",(0,n.jsxs)("select",{value:m,onChange:e=>u(e.currentTarget.value),children:[(0,n.jsx)("option",{value:"percentage",children:"Percentage"}),(0,n.jsx)("option",{value:"context",children:"Task context"}),(0,n.jsx)("option",{value:"exact",children:"Exact work units"})]})]})}),(0,n.jsx)("label",{htmlFor:a,children:"Document upload"}),e({id:a,value:l?void 0:s,max:100,"aria-valuetext":b,liveAnnouncements:d,announceFormatter:v}),(0,n.jsxs)("p",{children:["Value: ",l?"unknown":s.toFixed(1)," / ",100,". Delivery:"," ",d?"native and live":"native only",". Unrelated renders: ",p,"."]})]})}u.__docgenInfo={description:`Styled linear progress bar with variant and size.
All ARIA responsibilities are owned by BaseProgressBar.

The block-styled wrapper and track spans support wrapping labels.
Determinate progress fills horizontally in the inherited direction.

An accessible name (\`aria-label\`, \`aria-labelledby\`, or an associated native label) is required.
A visible label may wrap this component or target its native \`id\`.`,methods:[],displayName:"ProgressBar",props:{variant:{required:!1,tsType:{name:"union",raw:"'primary' | 'success' | 'warning' | 'danger'",elements:[{name:"literal",value:"'primary'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"}]},description:"Color variant of the fill indicator. @default 'primary'",defaultValue:{value:"'primary'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Track height. @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the outer wrapper `<span>`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the outer wrapper `<span>`."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLProgressElement"}],raw:"Ref<HTMLProgressElement>"},description:""}},composes:["Omit"]},ProgressAnnouncementDemo.__docgenInfo={description:"Shared story fixture; each external control changes one announcement input.",methods:[],displayName:"ProgressAnnouncementDemo",props:{renderProgress:{required:!0,tsType:{name:"signature",type:"function",raw:"(props: BaseProgressBarProps) => ReactNode",signature:{arguments:[{type:{name:"BaseProgressBarProps"},name:"props"}],return:{name:"ReactNode"}}},description:""}}};var p={title:"Components/ProgressBar",component:u,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","success","warning","danger"],description:"Color variant of the fill indicator.",table:{defaultValue:{summary:"primary"}}},size:{control:"select",options:["sm","md","lg"],description:"Track height.",table:{defaultValue:{summary:"md"}}},value:{control:{type:"range",min:0,max:100,step:1},description:"Current progress value. Omit for indeterminate mode."},max:{control:{type:"number"},description:"Maximum value.",table:{defaultValue:{summary:"100"}}},"aria-label":{control:"text",description:"Accessible name when no native label or aria-labelledby supplies one."},"aria-labelledby":{control:"text",description:"ID of an external element that labels the progress bar."},liveAnnouncements:{control:"boolean",description:"Inject value changes into an aria-live region.",table:{defaultValue:{summary:"false"}}}},args:{max:100,variant:"primary",size:"md",liveAnnouncements:!1}};let g={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(i.U,{label:"Progress bar comparison",rowHeading:"Variant",rows:["primary","success","warning","danger"],columns:i.L,cell:(e,a)=>(0,n.jsx)("div",{style:{minWidth:"8rem"},children:(0,n.jsx)(u,{value:65,size:a,variant:e,"aria-label":"Import progress"})})})},v={args:{"aria-label":"Uploading",value:60}},b={args:{"aria-label":"Upload progress",value:0},parameters:{docs:{description:{story:"The track boundary shows the full task extent at zero completion on the default light and dark backgrounds. Boundary, track and fill colors can be customized with the component tokens."}}}},x={args:{"aria-label":"Upload complete",value:100,variant:"success"}},y={name:"Upload with warning",args:{"aria-label":"File upload (low disk space warning)","aria-valuetext":"80% of the upload is complete; low disk space warning",value:80,variant:"warning"}},h={args:{"aria-label":"Critical",value:95,variant:"danger"}},f={args:{"aria-label":"Small track",value:40,size:"sm"}},j={args:{"aria-label":"Medium track (default)",value:40,size:"md"}},w={args:{"aria-label":"Large track",value:40,size:"lg"}},AllSizes=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"400px"},children:[(0,n.jsx)(u,{"aria-label":"Small",value:60,size:"sm"}),(0,n.jsx)(u,{"aria-label":"Medium",value:60,size:"md"}),(0,n.jsx)(u,{"aria-label":"Large",value:60,size:"lg"})]});AllSizes.storyName="All sizes";let S={args:{"aria-label":"Loading content…"}},IndeterminatePrimary=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"400px"},children:[(0,n.jsx)(u,{"aria-label":"Primary",variant:"primary"}),(0,n.jsx)(u,{"aria-label":"Success",variant:"success"}),(0,n.jsx)(u,{"aria-label":"Warning",variant:"warning"}),(0,n.jsx)(u,{"aria-label":"Danger",variant:"danger"})]});IndeterminatePrimary.storyName="Indeterminate — all variants";let A={name:"aria-label",args:{"aria-label":"Page content loading",value:30}},k={name:"aria-labelledby",render:()=>(0,n.jsxs)("div",{children:[(0,n.jsx)("h3",{id:"pb-heading",style:{margin:"0 0 8px"},children:"File download"}),(0,n.jsx)(u,{"aria-labelledby":"pb-heading",value:45})]})};function NativeLabelExample(e){let a=(0,t.useId)();return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("label",{htmlFor:a,children:"Document upload"}),(0,n.jsx)(u,{...e,id:a})]})}let P={render:e=>(0,n.jsx)(NativeLabelExample,{...e}),args:{value:45}},R={args:{value:25,liveAnnouncements:!0},render:e=>(0,n.jsx)("p",{children:(0,n.jsxs)("label",{children:["Document upload ",(0,n.jsx)(u,{...e})]})})},_={args:{"aria-label":"Uploading",value:45,liveAnnouncements:!0}};function ManualAnnouncementExample(e){return(0,n.jsx)(ProgressAnnouncementDemo,{renderProgress:a=>(0,n.jsx)(u,{...e,...a})})}let z={render:e=>(0,n.jsx)(ManualAnnouncementExample,{...e}),parameters:{docs:{description:{story:"Use the external controls and the progress cases in accessibility-testing.md to compare native-only and opt-in live announcements while focus stays on the controls. Record speech, timing, duplicate or missing messages separately from browser assertions."}}}},AllVariants=()=>(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"400px"},children:[(0,n.jsx)(u,{"aria-label":"Primary",value:60,variant:"primary"}),(0,n.jsx)(u,{"aria-label":"Success",value:100,variant:"success"}),(0,n.jsx)(u,{"aria-label":"Warning",value:80,variant:"warning"}),(0,n.jsx)(u,{"aria-label":"Danger",value:95,variant:"danger"})]});AllVariants.storyName="All variants";let T={args:v.args,globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},B={args:v.args,globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},C=["Showcase","Primary","ZeroCompletion","Success","Warning","Danger","Small","Medium","Large","AllSizes","Indeterminate","IndeterminatePrimary","AriaLabel","AriaLabelledBy","NativeLabel","WrappingLabel","LiveAnnouncements","ManualAnnouncements","AllVariants","LightMode","DarkMode"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Progress bar comparison" rowHeading="Variant" rows={['primary', 'success', 'warning', 'danger'] as const} columns={sizes} cell={(variant, size) => <div style={{
    minWidth: '8rem'
  }}>\r
          <ProgressBar value={65} size={size} variant={variant} aria-label="Import progress" />\r
        </div>} />
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Uploading',
    value: 60
  }
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Upload progress',
    value: 0
  },
  parameters: {
    docs: {
      description: {
        story: 'The track boundary shows the full task extent at zero completion on the default light and dark backgrounds. Boundary, track and fill colors can be customized with the component tokens.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Upload complete',
    value: 100,
    variant: 'success'
  }
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Upload with warning',
  args: {
    'aria-label': 'File upload (low disk space warning)',
    'aria-valuetext': '80% of the upload is complete; low disk space warning',
    value: 80,
    variant: 'warning'
  }
}`,...y.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Critical',
    value: 95,
    variant: 'danger'
  }
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small track',
    value: 40,
    size: 'sm'
  }
}`,...f.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Medium track (default)',
    value: 40,
    size: 'md'
  }
}`,...j.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large track',
    value: 40,
    size: 'lg'
  }
}`,...w.parameters?.docs?.source}}},AllSizes.parameters={...AllSizes.parameters,docs:{...AllSizes.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  width: '400px'
}}>\r
    <ProgressBar aria-label="Small" value={60} size="sm" />\r
    <ProgressBar aria-label="Medium" value={60} size="md" />\r
    <ProgressBar aria-label="Large" value={60} size="lg" />\r
  </div>`,...AllSizes.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Loading content…'
  }
}`,...S.parameters?.docs?.source}}},IndeterminatePrimary.parameters={...IndeterminatePrimary.parameters,docs:{...IndeterminatePrimary.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  width: '400px'
}}>\r
    <ProgressBar aria-label="Primary" variant="primary" />\r
    <ProgressBar aria-label="Success" variant="success" />\r
    <ProgressBar aria-label="Warning" variant="warning" />\r
    <ProgressBar aria-label="Danger" variant="danger" />\r
  </div>`,...IndeterminatePrimary.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'aria-label',
  args: {
    'aria-label': 'Page content loading',
    value: 30
  }
}`,...A.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'aria-labelledby',
  render: () => <div>\r
      <h3 id="pb-heading" style={{
      margin: '0 0 8px'
    }}>\r
        File download\r
      </h3>\r
      <ProgressBar aria-labelledby="pb-heading" value={45} />\r
    </div>
}`,...k.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => <NativeLabelExample {...args} />,
  args: {
    value: 45
  }
}`,...P.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    value: 25,
    liveAnnouncements: true
  },
  render: args => <p>\r
      {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- ProgressBar renders a labelable native progress. */}\r
      <label>\r
        Document upload <ProgressBar {...args} />\r
      </label>\r
    </p>
}`,...R.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Uploading',
    value: 45,
    liveAnnouncements: true
  }
}`,..._.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: args => <ManualAnnouncementExample {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Use the external controls and the progress cases in accessibility-testing.md to compare native-only and opt-in live announcements while focus stays on the controls. Record speech, timing, duplicate or missing messages separately from browser assertions.'
      }
    }
  }
}`,...z.parameters?.docs?.source}}},AllVariants.parameters={...AllVariants.parameters,docs:{...AllVariants.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  width: '400px'
}}>\r
    <ProgressBar aria-label="Primary" value={60} variant="primary" />\r
    <ProgressBar aria-label="Success" value={100} variant="success" />\r
    <ProgressBar aria-label="Warning" value={80} variant="warning" />\r
    <ProgressBar aria-label="Danger" value={95} variant="danger" />\r
  </div>`,...AllVariants.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: Primary.args,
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
}`,...T.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: Primary.args,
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
}`,...B.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(s=r(e[a]))&&(n&&(n+=" "),n+=s)}else for(s in e)e[s]&&(n&&(n+=" "),n+=s);return n}a.A=function clsx(){for(var e,a,s=0,n="",t=arguments.length;s<t;s++)(e=arguments[s])&&(a=r(e))&&(n&&(n+=" "),n+=a);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,o=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var n,i={},c=null,m=null;for(n in void 0!==s&&(c=""+s),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)l.call(a,n)&&!d.hasOwnProperty(n)&&(i[n]=a[n]);if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===i[n]&&(i[n]=a[n]);return{$$typeof:t,type:e,key:c,ref:m,props:i,_owner:o.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=s("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,a,{id:s,ariaLabel:i,ariaLabelledby:l,ownedControlRefs:o},d){let c=(0,n.useRef)(null);return t.C(a,()=>c.current,[]),(0,n.useEffect)(function warnOnMissingAccessibleName(){},[e,s,i,l,d,o]),c}s.d(a,{},{T:useAccessibleNameWarning})},"../ui-base/src/utilities/composeRefs/index.ts"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let t=parseInt(n.version,10)>=19,i=0;function isCallbackRefDeliveryActive(){return i>0}function deliverCallbackRef(e,a){i+=1;try{return e(a)}finally{i-=1}}function assignRef(e,a){if("function"==typeof e)return deliverCallbackRef(e,a);e&&(e.current=a)}function composeRefs(...e){let a;return s=>{if(a?.(),null===s)return;let n=e.map(e=>{let a=assignRef(e,s);return"function"==typeof a?a:()=>assignRef(e,null)}),l=!0,cleanup=()=>{if(l){l=!1,a=void 0,i+=1;try{n.reverse().forEach(e=>e())}finally{i-=1}}};return a=cleanup,t?cleanup:void 0}}function useComposedRefs(e,a,s){return(0,n.useMemo)(()=>composeRefs(e,a,s),[e,a,s])}function useComposedImperativeHandle(e,a,s){let t=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(t,a,s)}s.d(a,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let t=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return t?e:(0,n.forwardRef)((a,s)=>e({...a,ref:s??void 0}))}s.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,s){var n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,n.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:a}){return(0,n.jsxs)("section",{className:i.A.example,children:[(0,n.jsx)("h3",{className:i.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:s,columns:l,cell:o}){let d=(0,t.useId)();return(0,n.jsx)("div",{"aria-labelledby":d,className:i.A.matrix,role:"region",tabIndex:0,children:(0,n.jsxs)("table",{children:[(0,n.jsx)("caption",{id:d,children:e}),(0,n.jsx)("thead",{children:(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"col",children:a}),l.map(e=>(0,n.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,n.jsx)("tbody",{children:s.map(e=>(0,n.jsxs)("tr",{children:[(0,n.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(a=>(0,n.jsx)("td",{children:o(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},s.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);