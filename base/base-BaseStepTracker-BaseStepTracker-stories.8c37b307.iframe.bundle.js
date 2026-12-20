/*! LICENSE: base-BaseStepTracker-BaseStepTracker-stories.8c37b307.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([[4],{"./src/base/BaseStepTracker/BaseStepTracker.stories.tsx"(e,t,a){a.r(t),a.d(t,{AllCompleted:()=>f,Clickable:()=>v,CustomAriaLabel:()=>k,Default:()=>b,DisabledCompletedStep:()=>S,IconOnlyLabels:()=>y,Vertical:()=>g,WithAriaLabelledBy:()=>x,WithDescriptions:()=>h,__namedExportsOrder:()=>C,default:()=>m});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("./src/utilities/forwardRef/index.ts"),l=a("./src/utilities/encodeIdPart.ts");function getStepTrackerStepId(e,t){return`${e}-step-${l.h(t)}`}var c="trigger-r1yqQEEHA0",p="srOnly-DcH6eN3lgP";let d={completed:"completed",current:"current step",upcoming:"not started"},u=i.R(function BaseStepTrackerRender({ref:e,steps:t,currentStep:a,completedSteps:i=[],clickable:l=!1,onStepChange:u,orientation:m="horizontal",className:b,stepClassName:h,triggerClassName:y,indicatorClassName:f,contentClassName:v,labelClassName:g,descriptionClassName:S,id:k,"aria-label":x="Steps","aria-labelledby":C,style:T,renderIndicator:w}){let j=(0,n.useId)(),A=k??j,_=(0,n.useCallback)(e=>e.value===a?"current":i.includes(e.value)?"completed":"upcoming",[a,i]),P=(0,n.useCallback)((e,t)=>l&&"completed"===t&&!e.disabled&&null!=u,[l,u]);return(0,s.jsx)("nav",{ref:e,id:A,"aria-label":null!=C?void 0:x,"aria-labelledby":C,"data-orientation":m,className:o.A("nav-SUxanERsJU",b),style:T,children:(0,s.jsx)("ol",{className:"list-IdXipfplzc",children:t.map((e,t)=>{let a=_(e),n=P(e,a),i="current"===a,l=t+1,m=d[a],b=e["aria-label"],k=(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("span",{className:o.A("indicator-VV6Gkvah8M",f),"aria-hidden":"true",children:null!=w?w(l,a,e):l}),(0,s.jsx)("span",{className:p,children:`Step ${l}: `}),(0,s.jsxs)("span",{className:o.A("content-WyWQCaU6bU",v),children:[(0,s.jsx)("span",{className:o.A("label-fGgIAnnqNM",g),"aria-hidden":null!=b||void 0,children:e.label()}),null!=b&&(0,s.jsx)("span",{className:p,children:b}),null!=e.description&&(0,s.jsx)("span",{className:o.A("description-TIZW5PWPyO",S),children:e.description()})]}),(0,s.jsx)("span",{className:p,children:` (${m})`})]});return(0,s.jsx)("li",{id:getStepTrackerStepId(A,e.value),"aria-current":i?"step":void 0,"data-status":a,"data-disabled":e.disabled||void 0,className:o.A("step-MK7K3Ro0mO",h),children:n?(0,s.jsx)("button",{type:"button",className:o.A(c,y),onClick:t=>{let{currentTarget:a,nativeEvent:s}=t;!t.defaultPrevented&&!s.defaultPrevented&&!a.matches(":disabled")&&s.composedPath().includes(a)&&u(e.value)},children:k}):(0,s.jsx)("span",{className:o.A(c,y),children:k})},e.value)})})})});u.__docgenInfo={description:`Unstyled accessible step tracker primitive.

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
\`\`\``},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var m={title:"Base/BaseStepTracker",component:u,render:e=>(0,s.jsx)(StepTrackerPreview,{...e}),tags:["autodocs"],parameters:{docs:{description:{component:'Unstyled accessible step tracker primitive.\n\nRenders a `<nav>` landmark containing an ordered list of steps.\nEach step communicates its status via `aria-current="step"`, `data-status`,\nand SR-only text. Completed steps can be made clickable for wizard-style back-navigation.'}}},argTypes:{orientation:{control:"radio",options:["horizontal","vertical"],description:"Layout direction of the step list.",table:{defaultValue:{summary:"horizontal"}}},clickable:{control:"boolean",description:"With onStepChange, enabled completed steps other than the current step become buttons.",table:{defaultValue:{summary:"false"}}},currentStep:{control:"select",options:["account","personal","payment","confirm"],description:"Value of the currently active step."},"aria-label":{control:"text",description:"Accessible label for the navigation landmark.",table:{defaultValue:{summary:"Steps"}}}},args:{steps:[{value:"account",label:()=>"Account"},{value:"personal",label:()=>"Personal Info"},{value:"payment",label:()=>"Payment"},{value:"confirm",label:()=>"Confirm Order"}],currentStep:"personal",completedSteps:["account"],clickable:!1,orientation:"horizontal","aria-label":"Checkout"},decorators:[e=>(0,s.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,s.jsx)(e,{})})]};function StepTrackerPreview({onStepChange:e,...t}){let[a,o]=(0,n.useState)();function requestStep(t){o(t),e?.(t)}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(u,{...t,onStepChange:requestStep}),t.clickable&&(0,s.jsx)("output",{children:void 0===a?"No step requested":`Requested step ${a}`})]})}function ClickableTemplate({completedSteps:e,currentStep:t,steps:a,id:o,onStepChange:i,...l}){let c=(0,n.useId)(),p=o??c,[d,m]=(0,n.useState)(t),[b,h]=(0,n.useState)(e??[]),y=(0,n.useRef)(d),f=(0,n.useRef)(null);function handleStepChange(e){i?.(e);let t=a.findIndex(t=>t.value===e);t<a.findIndex(e=>e.value===d)&&(h(a.slice(0,t).map(e=>e.value)),m(e))}return(0,n.useLayoutEffect)(function focusCurrentPanel(){y.current!==d&&f.current?.focus(),y.current=d},[d]),(0,s.jsxs)("div",{style:{fontFamily:"sans-serif"},children:[(0,s.jsx)(u,{...l,id:p,steps:a,currentStep:d,completedSteps:b,onStepChange:handleStepChange}),a.some(e=>e.value===d)&&(0,s.jsxs)("section",{ref:f,tabIndex:-1,"aria-labelledby":getStepTrackerStepId(p,d),style:{marginTop:"1.5rem"},children:[(0,s.jsx)("p",{children:"Update the information for this step, then continue with your checkout."}),(0,s.jsxs)("p",{children:["Current step: ",(0,s.jsx)("strong",{children:d})," — Completed: ",(0,s.jsx)("strong",{children:b.join(", ")||"none"})]})]})]})}let b={},h={args:{steps:[{value:"account",label:()=>"Account",description:()=>"Create your account"},{value:"personal",label:()=>"Personal Info",description:()=>"Tell us about you"},{value:"payment",label:()=>"Payment",description:()=>"Add payment details"},{value:"confirm",label:()=>"Confirm Order",description:()=>"Review and submit"}]},parameters:{docs:{description:{story:"Each step can carry an optional `description` shown below the label."}}}},y={args:{steps:[{value:"account",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Account setup"},{value:"personal",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Personal details"},{value:"payment",label:()=>(0,s.jsx)("span",{"aria-hidden":"true",children:"◆"}),"aria-label":"Payment"}],currentStep:"personal",completedSteps:["account"],clickable:!1},parameters:{docs:{description:{story:"Provide a per-step `aria-label` when the rendered label has no meaningful text. The accessible step name retains that alternative with its ordinal and status."}}}},f={args:{currentStep:"confirm",completedSteps:["account","personal","payment"]},parameters:{docs:{description:{story:"All earlier steps are marked completed; the final step is current."}}}},v={render:e=>{let t=JSON.stringify([e.currentStep,[...new Set(e.completedSteps)].sort()]);return(0,s.jsx)(ClickableTemplate,{...e},t)},args:{clickable:!0,currentStep:"payment",completedSteps:["account","personal"]},parameters:{docs:{description:{story:"With `clickable` and `onStepChange`, enabled completed steps other than the current step become buttons. This workflow accepts a request to an earlier step and focuses its labelled content panel."}}}},g={args:{orientation:"vertical","aria-label":"Checkout (vertical)"},parameters:{docs:{description:{story:'Set `orientation="vertical"` for a column layout.'}}}},S={args:{steps:[{value:"account",label:()=>"Account",disabled:!0},{value:"personal",label:()=>"Personal Info"},{value:"payment",label:()=>"Payment"},{value:"confirm",label:()=>"Confirm Order"}],currentStep:"payment",completedSteps:["account","personal"],clickable:!0},parameters:{docs:{description:{story:'The "Account" step is in `completedSteps` but has `disabled: true`, so it does not become a button even with `clickable={true}`.'}}}},k={args:{"aria-label":"Registration progress"},parameters:{docs:{description:{story:"Provide a meaningful `aria-label` that describes the wizard context."}}}},x={render:e=>(0,s.jsxs)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:[(0,s.jsx)("h2",{id:"checkout-heading",style:{marginTop:0,fontFamily:"sans-serif",fontSize:18},children:"Checkout Progress"}),(0,s.jsx)(StepTrackerPreview,{...e,"aria-labelledby":"checkout-heading"})]}),parameters:{docs:{description:{story:"Use `aria-labelledby` to associate a visible heading with the step tracker. This suppresses the `aria-label` prop to avoid duplicate labelling."}}}},C=["Default","WithDescriptions","IconOnlyLabels","AllCompleted","Clickable","Vertical","DisabledCompletedStep","CustomAriaLabel","WithAriaLabelledBy"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{}",...b.parameters?.docs?.source},description:{story:"Default state: step 1 completed, step 2 current, steps 3–4 upcoming.",...b.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    steps: stepsWithDescriptions
  },
  parameters: {
    docs: {
      description: {
        story: 'Each step can carry an optional \`description\` shown below the label.'
      }
    }
  }
}`,...h.parameters?.docs?.source},description:{story:"With descriptions below each step label.",...h.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source},description:{story:"Non-text labels keep their accessible identity in every static step state.",...y.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    currentStep: 'confirm',
    completedSteps: ['account', 'personal', 'payment']
  },
  parameters: {
    docs: {
      description: {
        story: 'All earlier steps are marked completed; the final step is current.'
      }
    }
  }
}`,...f.parameters?.docs?.source},description:{story:"All steps completed — useful for a success / review screen.",...f.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Start a new example only when the controlled step or completion set changes.
    const progress = JSON.stringify([args.currentStep, [...new Set(args.completedSteps)].sort()]);
    return <ClickableTemplate key={progress} {...args} />;
  },
  args: {
    clickable: true,
    currentStep: 'payment',
    completedSteps: ['account', 'personal']
  },
  parameters: {
    docs: {
      description: {
        story: 'With \`clickable\` and \`onStepChange\`, enabled completed steps other than the current step become buttons. ' + 'This workflow accepts a request to an earlier step and focuses its labelled content panel.'
      }
    }
  }
}`,...v.parameters?.docs?.source},description:{story:'Completed steps render as buttons and fire `onStepChange` when activated.\r\nUse the "Go back" interaction to navigate to a previous step.',...v.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'vertical',
    'aria-label': 'Checkout (vertical)'
  },
  parameters: {
    docs: {
      description: {
        story: 'Set \`orientation="vertical"\` for a column layout.'
      }
    }
  }
}`,...g.parameters?.docs?.source},description:{story:"Vertical layout — suited for sidebars or narrow panels.",...g.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    steps: [{
      value: 'account',
      label: () => 'Account',
      disabled: true
    }, {
      value: 'personal',
      label: () => 'Personal Info'
    }, {
      value: 'payment',
      label: () => 'Payment'
    }, {
      value: 'confirm',
      label: () => 'Confirm Order'
    }],
    currentStep: 'payment',
    completedSteps: ['account', 'personal'],
    clickable: true
  },
  parameters: {
    docs: {
      description: {
        story: 'The "Account" step is in \`completedSteps\` but has \`disabled: true\`, ' + 'so it does not become a button even with \`clickable={true}\`.'
      }
    }
  }
}`,...S.parameters?.docs?.source},description:{story:"A step in the completed set can be individually disabled so it is not\r\nnavigable even when `clickable` is on.",...S.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Registration progress'
  },
  parameters: {
    docs: {
      description: {
        story: 'Provide a meaningful \`aria-label\` that describes the wizard context.'
      }
    }
  }
}`,...k.parameters?.docs?.source},description:{story:"Custom `aria-label` for the navigation landmark.",...k.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    padding: '2rem',
    background: 'var(--ui-color-background)',
    color: 'var(--ui-color-text-primary)'
  }}>\r
      <h2 id="checkout-heading" style={{
      marginTop: 0,
      fontFamily: 'sans-serif',
      fontSize: 18
    }}>\r
        Checkout Progress\r
      </h2>\r
      <StepTrackerPreview {...args} aria-labelledby="checkout-heading" />\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Use \`aria-labelledby\` to associate a visible heading with the step tracker. ' + 'This suppresses the \`aria-label\` prop to avoid duplicate labelling.'
      }
    }
  }
}`,...x.parameters?.docs?.source},description:{story:"Using `aria-labelledby` to reference a visible heading instead of `aria-label`.",...x.parameters?.docs?.description}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(a=r(e[t]))&&(s&&(s+=" "),s+=a)}else for(a in e)e[a]&&(s&&(s+=" "),s+=a);return s}t.A=function clsx(){for(var e,t,a=0,s="",n=arguments.length;a<n;a++)(e=arguments[a])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var s,o={},p=null,d=null;for(s in void 0!==a&&(p=""+a),void 0!==t.key&&(p=""+t.key),void 0!==t.ref&&(d=t.ref),t)i.call(t,s)&&!c.hasOwnProperty(s)&&(o[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===o[s]&&(o[s]=t[s]);return{$$typeof:n,type:e,key:p,ref:d,props:o,_owner:l.current}}t.Fragment=o,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/encodeIdPart.ts"(e,t,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(t,{},{h:encodeIdPart})},"./src/utilities/forwardRef/index.ts"(e,t,a){var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,s.forwardRef)((t,a)=>e({...t,ref:a??void 0}))}a.d(t,{},{R:forwardRef})}}]);