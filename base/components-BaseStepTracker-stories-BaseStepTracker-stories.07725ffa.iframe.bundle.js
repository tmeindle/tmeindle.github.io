/*! LICENSE: components-BaseStepTracker-stories-BaseStepTracker-stories.07725ffa.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["gx"],{"./src/components/BaseStepTracker/stories/BaseStepTracker.stories.tsx"(e,t,a){a.r(t),a.d(t,{AllCompleted:()=>y,Clickable:()=>g,CustomAriaLabel:()=>k,Default:()=>b,DisabledCompletedStep:()=>S,IconOnlyLabels:()=>f,Vertical:()=>v,WithAriaLabelledBy:()=>x,WithDescriptions:()=>h,__namedExportsOrder:()=>j,default:()=>m});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=a("./src/utilities/forwardRef/index.ts"),i=a("./src/utilities/encodeIdPart/index.ts");function getStepTrackerStepId(e,t){return`${e}-step-${i.h(t)}`}var c="trigger-BTWi4k8Q92",d="srOnly-kSlxhk2b14";let p={completed:"completed",current:"current step",upcoming:"not started"},u=l.R(function BaseStepTrackerRender({ref:e,steps:t,currentStep:a,completedSteps:l=[],clickable:i=!1,onStepChange:u,orientation:m="horizontal",className:b,stepClassName:h,triggerClassName:f,indicatorClassName:y,contentClassName:g,labelClassName:v,descriptionClassName:S,id:k,"aria-label":x="Steps","aria-labelledby":j,style:w,renderIndicator:C}){let _=(0,o.useId)(),A=k??_,P=(0,o.useCallback)(e=>e.value===a?"current":l.includes(e.value)?"completed":"upcoming",[a,l]),T=(0,o.useCallback)((e,t)=>i&&"completed"===t&&!e.disabled&&null!=u,[i,u]);return(0,s.jsx)("nav",{ref:e,id:A,"aria-label":null!=j?void 0:x,"aria-labelledby":j,"data-orientation":m,className:n.A("nav-fI6Xc1GRGC",b),style:w,children:(0,s.jsx)("ol",{className:"list-nglFR2wtRA",children:t.map((e,t)=>{let a=P(e),o=T(e,a),l="current"===a,i=t+1,m=p[a],b=e["aria-label"],k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("span",{className:n.A("indicator-w8cfiHuHg1",y),"aria-hidden":"true",children:null!=C?C(i,a,e):i}),(0,s.jsx)("span",{className:d,children:`Step ${i}: `}),(0,s.jsxs)("span",{className:n.A("content-isgYbiHeCG",g),children:[(0,s.jsx)("span",{className:n.A("label-KZ_KD3fCYF",v),"aria-hidden":null!=b||void 0,children:e.label()}),null!=b&&(0,s.jsx)("span",{className:d,children:b}),null!=e.description&&(0,s.jsx)("span",{className:n.A("description-uuG2AjWPhJ",S),children:e.description()})]}),(0,s.jsx)("span",{className:d,children:` (${m})`})]});return(0,s.jsx)("li",{id:getStepTrackerStepId(A,e.value),"aria-current":l?"step":void 0,"data-status":a,"data-disabled":e.disabled||void 0,className:n.A("step-wiwv1gZ4IM",h),children:o?(0,s.jsx)("button",{type:"button",className:n.A(c,f),onClick:t=>{let{currentTarget:a,nativeEvent:s}=t;!t.defaultPrevented&&!s.defaultPrevented&&!a.matches(":disabled")&&s.composedPath().includes(a)&&u(e.value)},children:k}):(0,s.jsx)("span",{className:n.A(c,f),children:k})},e.value)})})})});var m={title:"Base/BaseStepTracker",component:u,render:e=>(0,s.jsx)(StepTrackerPreview,{...e}),tags:["autodocs"],parameters:{docs:{description:{component:'Unstyled accessible step tracker primitive.\n\nRenders a `<nav>` landmark containing an ordered list of steps.\nEach step communicates its status via `aria-current="step"`, `data-status`,\nand SR-only text. Completed steps can be made clickable for wizard-style back-navigation.'}}},argTypes:{orientation:{control:"radio",options:["horizontal","vertical"],description:"Layout direction of the step list.",table:{defaultValue:{summary:"horizontal"}}},clickable:{control:"boolean",description:"With onStepChange, enabled completed steps other than the current step become buttons.",table:{defaultValue:{summary:"false"}}},currentStep:{control:"select",options:["account","personal","payment","confirm"],description:"Value of the currently active step."},"aria-label":{control:"text",description:"Accessible label for the navigation landmark.",table:{defaultValue:{summary:"Steps"}}}},args:{steps:[{value:"account",label:()=>"Account"},{value:"personal",label:()=>"Personal Info"},{value:"payment",label:()=>"Payment"},{value:"confirm",label:()=>"Confirm Order"}],currentStep:"personal",completedSteps:["account"],clickable:!1,orientation:"horizontal","aria-label":"Checkout"},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};function StepTrackerPreview({onStepChange:e,...t}){let[a,n]=(0,o.useState)();function requestStep(t){n(t),e?.(t)}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(u,{...t,onStepChange:requestStep}),t.clickable&&(0,s.jsx)("output",{children:void 0===a?"No step requested":`Requested step ${a}`})]})}function ClickableTemplate({completedSteps:e,currentStep:t,steps:a,id:n,onStepChange:l,...i}){let c=(0,o.useId)(),d=n??c,[p,m]=(0,o.useState)(t),[b,h]=(0,o.useState)(e??[]),f=(0,o.useRef)(p),y=(0,o.useRef)(null);function handleStepChange(e){l?.(e);let t=a.findIndex(t=>t.value===e);t<a.findIndex(e=>e.value===p)&&(h(a.slice(0,t).map(e=>e.value)),m(e))}return(0,o.useLayoutEffect)(function focusCurrentPanel(){f.current!==p&&y.current?.focus(),f.current=p},[p]),(0,s.jsxs)("div",{style:{fontFamily:"sans-serif"},children:[(0,s.jsx)(u,{...i,id:d,steps:a,currentStep:p,completedSteps:b,onStepChange:handleStepChange}),a.some(e=>e.value===p)&&(0,s.jsxs)("section",{ref:y,tabIndex:-1,"aria-labelledby":getStepTrackerStepId(d,p),style:{marginTop:"1.5rem"},children:[(0,s.jsx)("p",{children:"Update the information for this step, then continue with your checkout."}),(0,s.jsxs)("p",{children:["Current step: ",(0,s.jsx)("strong",{children:p})," — Completed: ",(0,s.jsx)("strong",{children:b.join(", ")||"none"})]})]})]})}let b={},h={args:{steps:[{value:"account",label:()=>"Account",description:()=>"Create your account"},{value:"personal",label:()=>"Personal Info",description:()=>"Tell us about you"},{value:"payment",label:()=>"Payment",description:()=>"Add payment details"},{value:"confirm",label:()=>"Confirm Order",description:()=>"Review and submit"}]},parameters:{docs:{description:{story:"Each step can carry an optional `description` shown below the label."}}}},f={args:{steps:[{value:"account",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Account setup"},{value:"personal",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Personal details"},{value:"payment",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Payment"}],currentStep:"personal",completedSteps:["account"],clickable:!1},parameters:{docs:{description:{story:"Provide a per-step `aria-label` when the rendered label has no meaningful text. The accessible step name retains that alternative with its ordinal and status."}}}},y={args:{currentStep:"confirm",completedSteps:["account","personal","payment"]},parameters:{docs:{description:{story:"All earlier steps are marked completed; the final step is current."}}}},g={render:e=>{let t=JSON.stringify([e.currentStep,[...new Set(e.completedSteps)].sort()]);return(0,s.jsx)(ClickableTemplate,{...e},t)},args:{clickable:!0,currentStep:"payment",completedSteps:["account","personal"]},parameters:{docs:{description:{story:"With `clickable` and `onStepChange`, enabled completed steps other than the current step become buttons. This workflow accepts a request to an earlier step and focuses its labelled content panel."}}}},v={args:{orientation:"vertical","aria-label":"Checkout (vertical)"},parameters:{docs:{description:{story:'Set `orientation="vertical"` for a column layout.'}}}},S={args:{steps:[{value:"account",label:()=>"Account",disabled:!0},{value:"personal",label:()=>"Personal Info"},{value:"payment",label:()=>"Payment"},{value:"confirm",label:()=>"Confirm Order"}],currentStep:"payment",completedSteps:["account","personal"],clickable:!0},parameters:{docs:{description:{story:'The "Account" step is in `completedSteps` but has `disabled: true`, so it does not become a button even with `clickable={true}`.'}}}},k={args:{"aria-label":"Registration progress"},parameters:{docs:{description:{story:"Provide a meaningful `aria-label` that describes the wizard context."}}}},x={render:e=>(0,s.jsxs)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:[(0,s.jsx)("h2",{id:"checkout-heading",style:{marginTop:0,fontFamily:"sans-serif",fontSize:18},children:"Checkout Progress"}),(0,s.jsx)(StepTrackerPreview,{...e,"aria-labelledby":"checkout-heading"})]}),parameters:{docs:{description:{story:"Use `aria-labelledby` to associate a visible heading with the step tracker. This suppresses the `aria-label` prop to avoid duplicate labelling."}}}},j=["Default","WithDescriptions","IconOnlyLabels","AllCompleted","Clickable","Vertical","DisabledCompletedStep","CustomAriaLabel","WithAriaLabelledBy"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source},description:{story:"Default state: step 1 completed, step 2 current, steps 3–4 upcoming.",...b.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    steps: stepsWithDescriptions,
  },
  parameters: {
    docs: {
      description: {
        story: 'Each step can carry an optional \`description\` shown below the label.',
      },
    },
  },
}`,...h.parameters?.docs?.source},description:{story:"With descriptions below each step label.",...h.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    steps: iconOnlySteps,
    currentStep: 'personal',
    completedSteps: ['account'],
    clickable: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Provide a per-step \`aria-label\` when the rendered label has no meaningful text. The accessible step name retains that alternative with its ordinal and status.',
      },
    },
  },
}`,...f.parameters?.docs?.source},description:{story:"Non-text labels keep their accessible identity in every static step state.",...f.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    currentStep: 'confirm',
    completedSteps: ['account', 'personal', 'payment'],
  },
  parameters: {
    docs: {
      description: {
        story: 'All earlier steps are marked completed; the final step is current.',
      },
    },
  },
}`,...y.parameters?.docs?.source},description:{story:"All steps completed — useful for a success / review screen.",...y.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    // Start a new example only when the controlled step or completion set changes.
    const progress = JSON.stringify([args.currentStep, [...new Set(args.completedSteps)].sort()]);
    return <ClickableTemplate key={progress} {...args} />;
  },
  args: {
    clickable: true,
    currentStep: 'payment',
    completedSteps: ['account', 'personal'],
  },
  parameters: {
    docs: {
      description: {
        story:
          'With \`clickable\` and \`onStepChange\`, enabled completed steps other than the current step become buttons. ' +
          'This workflow accepts a request to an earlier step and focuses its labelled content panel.',
      },
    },
  },
}`,...g.parameters?.docs?.source},description:{story:'Completed steps render as buttons and fire `onStepChange` when activated.\nUse the "Go back" interaction to navigate to a previous step.',...g.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    'aria-label': 'Checkout (vertical)',
  },
  parameters: {
    docs: {
      description: {
        story: 'Set \`orientation="vertical"\` for a column layout.',
      },
    },
  },
}`,...v.parameters?.docs?.source},description:{story:"Vertical layout — suited for sidebars or narrow panels.",...v.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    steps: [
      { value: 'account', label: () => 'Account', disabled: true },
      { value: 'personal', label: () => 'Personal Info' },
      { value: 'payment', label: () => 'Payment' },
      { value: 'confirm', label: () => 'Confirm Order' },
    ],
    currentStep: 'payment',
    completedSteps: ['account', 'personal'],
    clickable: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          'The "Account" step is in \`completedSteps\` but has \`disabled: true\`, ' +
          'so it does not become a button even with \`clickable={true}\`.',
      },
    },
  },
}`,...S.parameters?.docs?.source},description:{story:"A step in the completed set can be individually disabled so it is not\nnavigable even when `clickable` is on.",...S.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Registration progress',
  },
  parameters: {
    docs: {
      description: {
        story: 'Provide a meaningful \`aria-label\` that describes the wizard context.',
      },
    },
  },
}`,...k.parameters?.docs?.source},description:{story:"Custom `aria-label` for the navigation landmark.",...k.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ padding: '2rem', background: 'var(--ui-color-background)', color: 'var(--ui-color-text-primary)' }}>
      <h2 id="checkout-heading" style={{ marginTop: 0, fontFamily: 'sans-serif', fontSize: 18 }}>
        Checkout Progress
      </h2>
      <StepTrackerPreview {...args} aria-labelledby="checkout-heading" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Use \`aria-labelledby\` to associate a visible heading with the step tracker. ' +
          'This suppresses the \`aria-label\` prop to avoid duplicate labelling.',
      },
    },
  },
}`,...x.parameters?.docs?.source},description:{story:"Using `aria-labelledby` to reference a visible heading instead of `aria-label`.",...x.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(a=r(e[t]))&&(s&&(s+=" "),s+=a)}else for(a in e)e[a]&&(s&&(s+=" "),s+=a);return s}t.A=function clsx(){for(var e,t,a=0,s="",o=arguments.length;a<o;a++)(e=arguments[a])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var s,n={},d=null,p=null;for(s in void 0!==a&&(d=""+a),void 0!==t.key&&(d=""+t.key),void 0!==t.ref&&(p=t.ref),t)l.call(t,s)&&!c.hasOwnProperty(s)&&(n[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===n[s]&&(n[s]=t[s]);return{$$typeof:o,type:e,key:d,ref:p,props:n,_owner:i.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/encodeIdPart/index.ts"(e,t,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(t,{},{h:encodeIdPart})},"./src/utilities/forwardRef/index.ts"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);