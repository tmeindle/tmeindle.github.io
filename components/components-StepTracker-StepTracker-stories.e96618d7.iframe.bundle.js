/*! LICENSE: components-StepTracker-StepTracker-stories.e96618d7.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["su"],{"./.storybook/Examples.module.scss"(e,t){t.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/StepTracker/StepTracker.stories.tsx"(e,t,a){a.r(t),a.d(t,{AllCompleted:()=>I,Clickable:()=>A,Compact:()=>k,CompactNonlinearProgress:()=>T,DarkMode:()=>E,Default:()=>x,IconOnlyLabels:()=>N,Large:()=>L,LightAndDark:()=>_,LightMode:()=>P,Showcase:()=>v,Sizes:()=>C,Small:()=>z,Variants:()=>w,Vertical:()=>R,WithDescriptions:()=>j,__namedExportsOrder:()=>V,default:()=>f});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("./.storybook/Examples.tsx"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=a("../ui-base/src/utilities/forwardRef/index.ts"),c=a("../ui-base/src/utilities/encodeIdPart.ts");function getStepTrackerStepId(e,t){return`${e}-step-${c.h(t)}`}var d="trigger-R47xuFqFae",p="srOnly-EJOrg1aIJj";let m={completed:"completed",current:"current step",upcoming:"not started"},u=l.R(function BaseStepTrackerRender({ref:e,steps:t,currentStep:a,completedSteps:i=[],clickable:l=!1,onStepChange:c,orientation:u="horizontal",className:h,stepClassName:g,triggerClassName:b,indicatorClassName:y,contentClassName:f,labelClassName:S,descriptionClassName:v,id:x,"aria-label":k="Steps","aria-labelledby":T,style:C,renderIndicator:w}){let j=(0,n.useId)(),N=x??j,R=(0,n.useCallback)(e=>e.value===a?"current":i.includes(e.value)?"completed":"upcoming",[a,i]),A=(0,n.useCallback)((e,t)=>l&&"completed"===t&&!e.disabled&&null!=c,[l,c]);return(0,s.jsx)("nav",{ref:e,id:N,"aria-label":null!=T?void 0:k,"aria-labelledby":T,"data-orientation":u,className:o.A("nav-BV7Ws24kDd",h),style:C,children:(0,s.jsx)("ol",{className:"list-A28KwwrOoC",children:t.map((e,t)=>{let a=R(e),n=A(e,a),i="current"===a,l=t+1,u=m[a],h=e["aria-label"],x=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("span",{className:o.A("indicator-quy_sMrl_Q",y),"aria-hidden":"true",children:null!=w?w(l,a,e):l}),(0,s.jsx)("span",{className:p,children:`Step ${l}: `}),(0,s.jsxs)("span",{className:o.A("content-myIA39PeMg",f),children:[(0,s.jsx)("span",{className:o.A("label-b_hCFTdZ60",S),"aria-hidden":null!=h||void 0,children:e.label()}),null!=h&&(0,s.jsx)("span",{className:p,children:h}),null!=e.description&&(0,s.jsx)("span",{className:o.A("description-gBbLePPrpy",v),children:e.description()})]}),(0,s.jsx)("span",{className:p,children:` (${u})`})]});return(0,s.jsx)("li",{id:getStepTrackerStepId(N,e.value),"aria-current":i?"step":void 0,"data-status":a,"data-disabled":e.disabled||void 0,className:o.A("step-oXSA253S9_",g),children:n?(0,s.jsx)("button",{type:"button",className:o.A(d,b),onClick:t=>{let{currentTarget:a,nativeEvent:s}=t;!t.defaultPrevented&&!s.defaultPrevented&&!a.matches(":disabled")&&s.composedPath().includes(a)&&c(e.value)},children:x}):(0,s.jsx)("span",{className:o.A(d,b),children:x})},e.value)})})})});u.__docgenInfo={description:`Unstyled accessible step tracker primitive.

Renders a \`<nav>\` landmark containing an ordered list of steps. Each step
has one of three statuses — completed, current, or upcoming — conveyed
through \`aria-current="step"\`, \`data-status\` attributes, and SR-only text.

By default all steps are non-interactive display elements. Setting
\`clickable={true}\` together with \`onStepChange\` promotes completed,
non-disabled steps to native \`<button>\` elements so users can navigate back.

ARIA pattern (per https://www.w3.org/TR/wai-aria-1.2/#aria-current):
- Root: \`<nav aria-label="Steps">\`
- List: native \`<ol>\`
- Current step \`<li>\`: \`aria-current="step"\`
- Status communicated via SR-only text: "Step N: {label} (completed|current step|not started)"

@example
\`\`\`tsx
<BaseStepTracker
  steps={[
    { value: 'account', label: () => 'Account' },
    { value: 'personal', label: () => 'Personal Info' },
    { value: 'payment', label: () => 'Payment' },
  ]}
  currentStep="personal"
  completedSteps={['account']}
  clickable
  onStepChange={(value) => setCurrentStep(value)}
/>
\`\`\``,methods:[],displayName:"BaseStepTracker",props:{steps:{required:!0,tsType:{name:"Array",elements:[{name:"BaseStepTrackerStep"}],raw:"BaseStepTrackerStep[]"},description:"Ordered step definitions."},currentStep:{required:!0,tsType:{name:"string"},description:`Value of the currently active step (controlled).
The component does not manage which step is current — the caller is responsible for this state.`},completedSteps:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:'Set of step values considered completed.\nCompleted steps receive `data-status="completed"`.\nThe current step takes precedence over membership in this set.',defaultValue:{value:"[]",computed:!1}},clickable:{required:!1,tsType:{name:"boolean"},description:"When `true` and `onStepChange` is provided, enabled completed steps render as buttons.\nThe current step is never made interactive — navigating to where you already are is disallowed.\n@default false",defaultValue:{value:"false",computed:!1}},onStepChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called when the user activates a completed, clickable step.\nReceives the step `value`. Only fires when `clickable` is `true`."},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"Layout direction of the step list.\n- `'horizontal'` (default): steps are arranged in a row.\n- `'vertical'`: steps are arranged in a column.\nReflected as `data-orientation` on the root element for CSS-driven layout.\n@default 'horizontal'",defaultValue:{value:"'horizontal'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root `<nav>` element."},stepClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to every step `<li>` element."},triggerClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the inner trigger element (span or button) of each step."},indicatorClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the visual indicator element (number / icon bubble)."},contentClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the label + description wrapper element."},labelClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the label element of each step."},descriptionClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the description element of each step."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` for the root `<nav>` element.\nAlso used as the base for step element ids returned by `getStepTrackerStepId(id, value)`."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the navigation landmark.\nSuppressed when `aria-labelledby` is provided.\n@default 'Steps'",defaultValue:{value:"'Steps'",computed:!1}},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"References a visible heading that labels the step tracker. Suppresses `aria-label`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root `<nav>` element."},renderIndicator:{required:!1,tsType:{name:"signature",type:"function",raw:"(stepNumber: number, status: StepStatus, step: BaseStepTrackerStep) => ReactNode",signature:{arguments:[{type:{name:"number"},name:"stepNumber"},{type:{name:"union",raw:"'completed' | 'current' | 'upcoming'",elements:[{name:"literal",value:"'completed'"},{name:"literal",value:"'current'"},{name:"literal",value:"'upcoming'"}]},name:"status"},{type:{name:"BaseStepTrackerStep"},name:"step"}],return:{name:"ReactNode"}}},description:`Custom renderer for the step indicator bubble.
Receives the 1-based step number, the computed status, and the step definition.
When omitted the step number is rendered as plain text.

The indicator container is already \`aria-hidden\`; the rendered content is
purely decorative and must not include focusable content. Accessible step identity
is provided by SR-only text.

@example
\`\`\`tsx
renderIndicator={(n, status) =>
  status === 'completed' ? <CheckIcon /> : String(n)
}
\`\`\``},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var h={stepTracker:"stepTracker-rSsUpg6irE",sm:"sm-EGMoD_itHM",lg:"lg-P2p5syPixd",step:"step-mhTgaWl1CA",default:"default-KhQG5pPUzy",trigger:"trigger-CBU41RuTdE",indicator:"indicator-Vhcz1RZiTs",checkIcon:"checkIcon-aWCjuMU3Iu",label:"label-wDcDFMydSd",content:"content-tpErqEHN0Q",description:"description-zc8K7dCTUp",compact:"compact-Y9w1hs0w4o"};function CheckmarkIcon(){return(0,s.jsx)("svg",{viewBox:"0 0 12 10",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:h.checkIcon,children:(0,s.jsx)("path",{d:"M1 5L4.5 8.5L11 1",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round"})})}function defaultRenderIndicator(e,t,a){return"completed"===t?(0,s.jsx)(CheckmarkIcon,{}):String(e)}let g=l.R(function StepTrackerRender({ref:e,variant:t="default",size:a="md",className:n,stepClassName:i,triggerClassName:l,indicatorClassName:c,contentClassName:d,labelClassName:p,descriptionClassName:m,renderIndicator:g=defaultRenderIndicator,...b}){return(0,s.jsx)(u,{ref:e,...b,renderIndicator:g,className:o.A(h.stepTracker,h[t],h[a],n),stepClassName:o.A(h.step,i),triggerClassName:o.A(h.trigger,l),indicatorClassName:o.A(h.indicator,c),contentClassName:o.A(h.content,d),labelClassName:o.A(h.label,p),descriptionClassName:o.A(h.description,m)})});g.__docgenInfo={description:"",methods:[],displayName:"StepTracker",props:{steps:{required:!0,tsType:{name:"Array",elements:[{name:"BaseStepTrackerStep"}],raw:"BaseStepTrackerStep[]"},description:"Ordered step definitions."},currentStep:{required:!0,tsType:{name:"string"},description:`Value of the currently active step (controlled).
The component does not manage which step is current — the caller is responsible for this state.`},completedSteps:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:'Set of step values considered completed.\nCompleted steps receive `data-status="completed"`.\nThe current step takes precedence over membership in this set.'},clickable:{required:!1,tsType:{name:"boolean"},description:"When `true` and `onStepChange` is provided, enabled completed steps render as buttons.\nThe current step is never made interactive — navigating to where you already are is disallowed.\n@default false"},onStepChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called when the user activates a completed, clickable step.\nReceives the step `value`. Only fires when `clickable` is `true`."},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"Layout direction of the step list.\n- `'horizontal'` (default): steps are arranged in a row.\n- `'vertical'`: steps are arranged in a column.\nReflected as `data-orientation` on the root element for CSS-driven layout.\n@default 'horizontal'"},className:{required:!1,tsType:{name:"string"},description:"CSS class appended to the root `<nav>` element."},stepClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to every step `<li>` element."},triggerClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the inner trigger element (span or button) of each step."},indicatorClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the visual indicator element (number / icon bubble)."},contentClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the label + description wrapper element."},labelClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the label element of each step."},descriptionClassName:{required:!1,tsType:{name:"string"},description:"CSS class appended to the description element of each step."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` for the root `<nav>` element.\nAlso used as the base for step element ids returned by `getStepTrackerStepId(id, value)`."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the navigation landmark.\nSuppressed when `aria-labelledby` is provided.\n@default 'Steps'"},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"References a visible heading that labels the step tracker. Suppresses `aria-label`."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root `<nav>` element."},renderIndicator:{required:!1,tsType:{name:"signature",type:"function",raw:"(stepNumber: number, status: StepStatus, step: BaseStepTrackerStep) => ReactNode",signature:{arguments:[{type:{name:"number"},name:"stepNumber"},{type:{name:"union",raw:"'completed' | 'current' | 'upcoming'",elements:[{name:"literal",value:"'completed'"},{name:"literal",value:"'current'"},{name:"literal",value:"'upcoming'"}]},name:"status"},{type:{name:"BaseStepTrackerStep"},name:"step"}],return:{name:"ReactNode"}}},description:`Custom renderer for the step indicator bubble.
Receives the 1-based step number, the computed status, and the step definition.
When omitted the step number is rendered as plain text.

The indicator container is already \`aria-hidden\`; the rendered content is
purely decorative and must not include focusable content. Accessible step identity
is provided by SR-only text.

@example
\`\`\`tsx
renderIndicator={(n, status) =>
  status === 'completed' ? <CheckIcon /> : String(n)
}
\`\`\``,defaultValue:{value:`function defaultRenderIndicator(stepNumber: number, status: StepStatus, _step: BaseStepTrackerStep): ReactNode {
  if (status === 'completed') return <CheckmarkIcon />;
  return String(stepNumber);
}`,computed:!1}},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'compact'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'compact'"}]},description:"Visual variant.\n- `'default'` — numbered indicator bubbles with connecting lines between steps.\n- `'compact'` — small ring/check indicators, no connecting lines.\n@default 'default'",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:`Component size. Controls indicator diameter, label font size, and spacing.
@default 'md'`,defaultValue:{value:"'md'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};let b=[{value:"account",label:()=>"Account"},{value:"personal",label:()=>"Personal Info"},{value:"payment",label:()=>"Payment"},{value:"confirm",label:()=>"Confirm Order"}],y=[{value:"account",label:()=>"Account",description:()=>"Create your account"},{value:"personal",label:()=>"Personal Info",description:()=>"Tell us about you"},{value:"payment",label:()=>"Payment",description:()=>"Add payment details"},{value:"confirm",label:()=>"Confirm Order",description:()=>"Review and submit"}];var f={title:"Components/StepTracker",component:g,render:e=>(0,s.jsx)(StepTrackerPreview,{...e}),tags:["autodocs"],argTypes:{variant:{control:"radio",options:["default","compact"],description:"Visual variant.",table:{defaultValue:{summary:"default"}}},size:{control:"radio",options:["sm","md","lg"],description:"Component size.",table:{defaultValue:{summary:"md"}}},orientation:{control:"radio",options:["horizontal","vertical"],description:"Layout direction.",table:{defaultValue:{summary:"horizontal"}}},clickable:{control:"boolean",description:"With onStepChange, enabled completed steps other than the current step become buttons.",table:{defaultValue:{summary:"false"}}}},args:{steps:b,currentStep:"personal",completedSteps:["account"],"aria-label":"Checkout",variant:"default",size:"md",orientation:"horizontal",clickable:!1}};function StepTrackerPreview({onStepChange:e,...t}){let[a,i]=(0,n.useState)();function requestStep(t){i(t),e?.(t)}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(g,{...t,onStepChange:requestStep}),t.clickable&&(0,s.jsx)("output",{children:void 0===a?"No step requested":`Requested step ${a}`})]})}function ClickableStepTracker({currentStep:e,completedSteps:t,steps:a,id:i,onStepChange:o,...l}){let c=(0,n.useId)(),d=i??c,[p,m]=(0,n.useState)(e),[u,h]=(0,n.useState)(t??[]),b=(0,n.useRef)(p),y=(0,n.useRef)(null);function handleStepChange(e){o?.(e);let t=a.findIndex(t=>t.value===e);h(a.slice(0,t).map(e=>e.value)),m(e)}return(0,n.useLayoutEffect)(function focusCurrentPanel(){b.current!==p&&y.current?.focus(),b.current=p},[p]),(0,s.jsxs)("div",{style:{fontFamily:"sans-serif"},children:[(0,s.jsx)(g,{...l,id:d,steps:a,currentStep:p,completedSteps:u,onStepChange:handleStepChange}),a.some(e=>e.value===p)&&(0,s.jsxs)("section",{ref:y,tabIndex:-1,"aria-labelledby":getStepTrackerStepId(d,p),style:{marginTop:"1.5rem"},children:[(0,s.jsx)("p",{children:"Update the information for this step, then continue with your checkout."}),(0,s.jsxs)("p",{children:["Current: ",(0,s.jsx)("strong",{children:p})]})]})]})}let S={marginBottom:"0.5rem",fontSize:12,color:"var(--ui-color-text-primary)",fontFamily:"monospace"};function AllSizes(e){return(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",fontFamily:"sans-serif"},children:i.L.map(t=>(0,s.jsxs)("div",{children:[(0,s.jsxs)("p",{style:S,children:['size="',t,'"']}),(0,s.jsx)(StepTrackerPreview,{...e,size:t})]},t))})}function BothVariants(e){return(0,s.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"2.5rem",fontFamily:"sans-serif"},children:[(0,s.jsxs)("div",{children:[(0,s.jsx)("p",{style:S,children:'variant="default"'}),(0,s.jsx)(StepTrackerPreview,{...e,variant:"default"})]}),(0,s.jsxs)("div",{children:[(0,s.jsx)("p",{style:S,children:'variant="compact"'}),(0,s.jsx)(StepTrackerPreview,{...e,variant:"compact"})]})]})}function ThemedStepTracker(e){let t={flex:1,padding:"2rem",display:"flex",flexDirection:"column",gap:"1.5rem"};return(0,s.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:300},children:[(0,s.jsxs)("div",{"data-theme":"light",style:{...t,background:"#fff",color:"#111"},children:[(0,s.jsx)("p",{style:{margin:0,fontFamily:"sans-serif",fontWeight:600,fontSize:14},children:"Light"}),(0,s.jsx)(StepTrackerPreview,{...e})]}),(0,s.jsxs)("div",{"data-theme":"dark",style:{...t,background:"#111",color:"#f5f5f5"},children:[(0,s.jsx)("p",{style:{margin:0,fontFamily:"sans-serif",fontWeight:600,fontSize:14},children:"Dark"}),(0,s.jsx)(StepTrackerPreview,{...e})]})]})}let v={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(i.U,{label:"Step tracker comparison",rowHeading:"Variant",rows:["default","compact"],columns:i.L,cell:(e,t)=>(0,s.jsx)(g,{size:t,variant:e,steps:b.slice(0,3),orientation:"vertical",currentStep:"personal",completedSteps:["account"],"aria-label":"Checkout progress"})})},x={},k={args:{variant:"compact"}},T={args:{variant:"compact",currentStep:"personal",completedSteps:["account","confirm"],renderIndicator:()=>null},parameters:{docs:{description:{story:"Compact progress uses an upcoming ring, a larger double current ring, and a completed check in both themes. These marks remain visible with an empty custom indicator."}}}},C={render:e=>(0,s.jsx)(AllSizes,{...e}),parameters:{controls:{exclude:["size"]}}},w={render:e=>(0,s.jsx)(BothVariants,{...e}),parameters:{controls:{exclude:["variant"]}}},j={args:{steps:y}},N={args:{steps:[{value:"account",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Account setup"},{value:"personal",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Personal details"},{value:"payment",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Payment"}],currentStep:"personal",completedSteps:["account"],clickable:!1},parameters:{docs:{description:{story:"Provide a per-step `aria-label` when the rendered label has no meaningful text. The accessible step name retains that alternative with its ordinal and status."}}}},R={args:{orientation:"vertical",steps:y,"aria-label":"Checkout (vertical)"}},A={render:e=>{let t=JSON.stringify([e.currentStep,[...new Set(e.completedSteps)].sort()]);return(0,s.jsx)(ClickableStepTracker,{...e},t)},args:{clickable:!0,currentStep:"payment",completedSteps:["account","personal"]},parameters:{docs:{description:{story:"The parent workflow accepts the navigation request, updates progress, and focuses the content panel labelled by the current step."}}}},_={name:"Light & Dark",render:e=>(0,s.jsx)(ThemedStepTracker,{...e}),parameters:{layout:"fullscreen"}},I={args:{currentStep:"confirm",completedSteps:["account","personal","payment"]}},z={args:{size:"sm"}},L={args:{size:"lg"}},P={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},E={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},V=["Showcase","Default","Compact","CompactNonlinearProgress","Sizes","Variants","WithDescriptions","IconOnlyLabels","Vertical","Clickable","LightAndDark","AllCompleted","Small","Large","LightMode","DarkMode"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Step tracker comparison" rowHeading="Variant" rows={['default', 'compact'] as const} columns={sizes} cell={(variant, size) => <StepTracker size={size} variant={variant} steps={checkoutSteps.slice(0, 3)} orientation="vertical" currentStep="personal" completedSteps={['account']} aria-label="Checkout progress" />} />
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"{}",...x.parameters?.docs?.source},description:{story:"Default state — step 1 completed, step 2 current.",...x.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact'
  }
}`,...k.parameters?.docs?.source},description:{story:"Compact variant — rings and checks without connecting lines.",...k.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'compact',
    currentStep: 'personal',
    completedSteps: ['account', 'confirm'],
    renderIndicator: () => null
  },
  parameters: {
    docs: {
      description: {
        story: 'Compact progress uses an upcoming ring, a larger double current ring, and a completed check in both themes. These marks remain visible with an empty custom indicator.'
      }
    }
  }
}`,...T.parameters?.docs?.source},description:{story:"Explicit progress can include a completed step after an upcoming step.",...T.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <AllSizes {...args} />,
  parameters: {
    controls: {
      exclude: ['size']
    }
  }
}`,...C.parameters?.docs?.source},description:{story:"All three sizes side by side.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <BothVariants {...args} />,
  parameters: {
    controls: {
      exclude: ['variant']
    }
  }
}`,...w.parameters?.docs?.source},description:{story:"Default and Compact variants side by side.",...w.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    steps: stepsWithDescriptions
  }
}`,...j.parameters?.docs?.source},description:{story:"With label descriptions below each step.",...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    steps: iconOnlySteps,
    currentStep: 'personal',
    completedSteps: ['account'],
    clickable: false
  },
  parameters: {
    docs: {
      description: {
        story: 'Provide a per-step \`aria-label\` when the rendered label has no meaningful text. The accessible step name retains that alternative with its ordinal and status.'
      }
    }
  }
}`,...N.parameters?.docs?.source},description:{story:"Non-text labels keep their accessible identity in every static step state.",...N.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    steps: stepsWithDescriptions,
    'aria-label': 'Checkout (vertical)'
  }
}`,...R.parameters?.docs?.source},description:{story:"Vertical layout with descriptions.",...R.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Start a new example only when the controlled step or completion set changes.
    const progress = JSON.stringify([args.currentStep, [...new Set(args.completedSteps)].sort()]);
    return <ClickableStepTracker key={progress} {...args} />;
  },
  args: {
    clickable: true,
    currentStep: 'payment',
    completedSteps: ['account', 'personal']
  },
  parameters: {
    docs: {
      description: {
        story: 'The parent workflow accepts the navigation request, updates progress, and focuses the content panel labelled by the current step.'
      }
    }
  }
}`,...A.parameters?.docs?.source},description:{story:`Completed steps are clickable buttons — the user can navigate back.\r
Try clicking "Account" or "Personal Info".`,...A.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark',
  render: args => <ThemedStepTracker {...args} />,
  parameters: {
    layout: 'fullscreen'
  }
}`,..._.parameters?.docs?.source},description:{story:"Light and dark themes side by side.",..._.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    currentStep: 'confirm',
    completedSteps: ['account', 'personal', 'payment']
  }
}`,...I.parameters?.docs?.source},description:{story:"All steps completed.",...I.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...z.parameters?.docs?.source},description:{story:"Small size.",...z.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...L.parameters?.docs?.source},description:{story:"Large size.",...L.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(a=r(e[t]))&&(s&&(s+=" "),s+=a)}else for(a in e)e[a]&&(s&&(s+=" "),s+=a);return s}t.A=function clsx(){for(var e,t,a=0,s="",n=arguments.length;a<n;a++)(e=arguments[a])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var s,i={},d=null,p=null;for(s in void 0!==a&&(d=""+a),void 0!==t.key&&(d=""+t.key),void 0!==t.ref&&(p=t.ref),t)o.call(t,s)&&!c.hasOwnProperty(s)&&(i[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===i[s]&&(i[s]=t[s]);return{$$typeof:n,type:e,key:d,ref:p,props:i,_owner:l.current}}t.Fragment=i,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/encodeIdPart.ts"(e,t,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(t,{},{h:encodeIdPart})},"../ui-base/src/utilities/forwardRef/index.ts"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("./.storybook/Examples.module.scss");let o={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return o[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:t}){return(0,s.jsxs)("section",{className:i.A.example,children:[(0,s.jsx)("h3",{className:i.A.label,children:e}),t]})}function ExampleMatrix({label:e,rowHeading:t,rows:a,columns:o,cell:l}){let c=(0,n.useId)();return(0,s.jsx)("div",{"aria-labelledby":c,className:i.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:c,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:t}),o.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:a.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),o.map(t=>(0,s.jsx)("td",{children:l(e,t)},t))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},a.d(t,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);