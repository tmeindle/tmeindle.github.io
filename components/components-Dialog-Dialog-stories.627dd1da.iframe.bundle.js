/*! LICENSE: components-Dialog-Dialog-stories.627dd1da.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["1s"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Dialog/Dialog.stories.tsx"(e,a,o){o.r(a),o.d(a,{CustomInitialFocus:()=>h,DarkMode:()=>j,DarkVariant:()=>p,Default:()=>c,DefaultVariant:()=>m,FormDialog:()=>f,LargeSize:()=>x,LightMode:()=>D,LightVariant:()=>u,NoAnimation:()=>b,Showcase:()=>d,SmallSize:()=>g,StackedDialogs:()=>y,__namedExportsOrder:()=>k,default:()=>l});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=o("./.storybook/Examples.tsx");function getDialogDismissalInstructions(e,a){return e&&a?"Press Escape or click the backdrop to close.":e?"Press Escape to close.":a?"Click the backdrop to close.":"Select Close to dismiss the dialog."}var s=o("./src/components/Dialog/Dialog.tsx"),l={title:"Components/Dialog",component:s.l,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","dark","light"],table:{defaultValue:{summary:"default"}}},size:{control:"select",options:["small","medium","large"],table:{defaultValue:{summary:"medium"}}},animated:{control:"boolean",table:{defaultValue:{summary:"true"}}},animationDuration:{control:"number",table:{defaultValue:{summary:"theme base duration (200ms)"}}},closeOnBackdropClick:{control:"boolean",table:{defaultValue:{summary:"true"}}},closeOnEscape:{control:"boolean",table:{defaultValue:{summary:"true"}}}}};function DialogDemo({label:e="Open dialog",children:a,closeOnEscape:o=!0,closeOnBackdropClick:i=!0,...l}){let[d,c]=(0,n.useState)(!1),m=(0,n.useId)();return(0,t.jsxs)("div",{style:{padding:"40px"},children:[(0,t.jsx)("button",{type:"button",onClick:()=>c(!0),style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px"},children:e}),(0,t.jsx)(s.l,{...l,open:d,onOpenChange:c,closeOnEscape:o,closeOnBackdropClick:i,"aria-labelledby":m,header:()=>(0,t.jsx)("h2",{id:m,style:{margin:0},children:"Dialog title"}),footer:()=>(0,t.jsx)("button",{type:"button",onClick:()=>c(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Close"}),children:a??(0,t.jsx)("p",{style:{margin:0},children:getDialogDismissalInstructions(o,i)})})]})}let d={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(i.U,{label:"Dialog appearance and width",rowHeading:"Variant",rows:["default","dark","light"],columns:["small","medium","large"],cell:(e,a)=>(0,t.jsx)(DialogDemo,{variant:e,size:a,label:`${i.h(e)} ${a}`,children:(0,t.jsx)("p",{style:{margin:0},children:"Your report includes all orders placed in the selected date range."})})})},c={render:e=>(0,t.jsx)(DialogDemo,{...e})},m={name:"Default variant (theme-aware)",args:{variant:"default"},render:c.render},p={name:"Dark variant",args:{variant:"dark"},render:e=>(0,t.jsx)(DialogDemo,{...e,label:"Open dark dialog"})},u={name:"Light variant",args:{variant:"light"},render:e=>(0,t.jsx)("div",{style:{background:"#1f2937",padding:"40px",minHeight:"300px"},children:(0,t.jsx)(DialogLightVariantDemo,{...e})})},g={name:"Size: Small",args:{size:"small"},render:e=>(0,t.jsx)(DialogDemo,{...e,label:"Open small dialog"})},x={name:"Size: Large",args:{size:"large"},render:e=>(0,t.jsx)(DialogDemo,{...e,label:"Open large dialog"})},b={name:"No animation",args:{animated:!1},render:e=>(0,t.jsx)(DialogDemo,{...e,label:"Open (no animation)"})},h={name:"Custom initial focus",render:e=>(0,t.jsx)(DialogCustomInitialFocusDemo,{...e})},y={name:"Stacked dialogs",render:e=>(0,t.jsx)(DialogStackedDialogsDemo,{...e})},f={name:"Form dialog",render:e=>(0,t.jsx)(DialogFormDialogDemo,{...e})},D={...c,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},j={...c,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};function DialogLightVariantDemo(e){let[a,o]=(0,n.useState)(!1);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!0),style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px",color:"#fff",background:"#374151",border:"1px solid #4b5563"},children:"Open light dialog (dark bg)"}),(0,t.jsx)(s.l,{...e,open:a,onOpenChange:o,"aria-labelledby":"light-title",header:()=>(0,t.jsx)("h2",{id:"light-title",style:{margin:0},children:"Light dialog"}),footer:()=>(0,t.jsx)("button",{type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Close"}),children:(0,t.jsx)("p",{style:{margin:0},children:"Light variant on a dark page background."})})]})}function DialogCustomInitialFocusDemo(e){let[a,o]=(0,n.useState)(!1),i=(0,n.useRef)(null);return(0,t.jsxs)("div",{style:{padding:"40px"},children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!0),style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px"},children:"Open confirm dialog"}),(0,t.jsx)(s.l,{...e,open:a,onOpenChange:o,"aria-labelledby":"confirm-title",initialFocusRef:i,header:()=>(0,t.jsx)("h2",{id:"confirm-title",style:{margin:0},children:"Delete item?"}),footer:()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Cancel"}),(0,t.jsx)("button",{ref:i,type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px",background:"#b91c1c",color:"#fff",border:"none"},children:"Confirm delete"})]}),children:(0,t.jsx)("p",{style:{margin:0},children:"This action cannot be undone. The confirm button receives initial focus."})})]})}function DialogStackedDialogsDemo(e){let[a,o]=(0,n.useState)(!1),[i,l]=(0,n.useState)(!1);return(0,t.jsxs)("div",{style:{padding:"40px"},children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!0),style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px"},children:"Open first dialog"}),(0,t.jsxs)(s.l,{...e,open:a,onOpenChange:o,"aria-labelledby":"first-title",header:()=>(0,t.jsx)("h2",{id:"first-title",style:{margin:0},children:"First dialog"}),footer:()=>(0,t.jsx)("button",{type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Close first"}),children:[(0,t.jsx)("p",{style:{margin:"0 0 12px"},children:"Open a second dialog on top of this one."}),(0,t.jsx)("button",{type:"button",onClick:()=>l(!0),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Open second dialog"}),(0,t.jsx)(s.l,{open:i,onOpenChange:l,size:"small","aria-labelledby":"second-title",header:()=>(0,t.jsx)("h2",{id:"second-title",style:{margin:0},children:"Second dialog"}),footer:()=>(0,t.jsx)("button",{type:"button",onClick:()=>l(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Close second"}),children:(0,t.jsx)("p",{style:{margin:0},children:"Stacked on top. Closing restores focus and inert state correctly."})})]})]})}function DialogFormDialogDemo(e){let[a,o]=(0,n.useState)(!1);return(0,t.jsxs)("div",{style:{padding:"40px"},children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!0),style:{padding:"8px 16px",cursor:"pointer",borderRadius:"6px"},children:"Edit profile"}),(0,t.jsx)(s.l,{...e,open:a,onOpenChange:o,"aria-labelledby":"form-title",header:()=>(0,t.jsx)("h2",{id:"form-title",style:{margin:0},children:"Edit profile"}),footer:()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px"},children:"Cancel"}),(0,t.jsx)("button",{type:"button",onClick:()=>o(!1),style:{padding:"6px 16px",cursor:"pointer",borderRadius:"6px",background:"#2563eb",color:"#fff",border:"none"},children:"Save"})]}),children:(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[(0,t.jsxs)("label",{style:{display:"flex",flexDirection:"column",gap:"4px",fontSize:"14px"},children:["Name",(0,t.jsx)("input",{type:"text",defaultValue:"Jane Doe",style:{padding:"6px 8px",borderRadius:"4px",border:"1px solid #d1d5db"}})]}),(0,t.jsxs)("label",{style:{display:"flex",flexDirection:"column",gap:"4px",fontSize:"14px"},children:["Email",(0,t.jsx)("input",{type:"email",defaultValue:"jane@example.com",style:{padding:"6px 8px",borderRadius:"4px",border:"1px solid #d1d5db"}})]})]})})]})}let k=["Showcase","Default","DefaultVariant","DarkVariant","LightVariant","SmallSize","LargeSize","NoAnimation","CustomInitialFocus","StackedDialogs","FormDialog","LightMode","DarkMode"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Dialog appearance and width" rowHeading="Variant" rows={['default', 'dark', 'light'] as const} columns={['small', 'medium', 'large'] as const} cell={(variant, size) => <DialogDemo variant={variant} size={size} label={\`$\{exampleLabel(variant)} $\{size}\`}>\r
          <p style={{
      margin: 0
    }}>Your report includes all orders placed in the selected date range.</p>\r
        </DialogDemo>} />
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <DialogDemo {...args} />
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Default variant (theme-aware)',
  args: {
    variant: 'default'
  },
  render: Default.render
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Dark variant',
  args: {
    variant: 'dark'
  },
  render: args => <DialogDemo {...args} label="Open dark dialog" />
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Light variant',
  args: {
    variant: 'light'
  },
  render: args => <div style={{
    background: '#1f2937',
    padding: '40px',
    minHeight: '300px'
  }}>\r
      <DialogLightVariantDemo {...args} />\r
    </div>
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Size: Small',
  args: {
    size: 'small'
  },
  render: args => <DialogDemo {...args} label="Open small dialog" />
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Size: Large',
  args: {
    size: 'large'
  },
  render: args => <DialogDemo {...args} label="Open large dialog" />
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'No animation',
  args: {
    animated: false
  },
  render: args => <DialogDemo {...args} label="Open (no animation)" />
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Custom initial focus',
  render: args => <DialogCustomInitialFocusDemo {...args} />
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Stacked dialogs',
  render: args => <DialogStackedDialogsDemo {...args} />
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Form dialog',
  render: args => <DialogFormDialogDemo {...args} />
}`,...f.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...D.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...j.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,o,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(o=r(e[a]))&&(t&&(t+=" "),t+=o)}else for(o in e)e[o]&&(t&&(t+=" "),t+=o);return t}a.A=function clsx(){for(var e,a,o=0,t="",n=arguments.length;o<n;o++)(e=arguments[o])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,l=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,o){var t,i={},c=null,m=null;for(t in void 0!==o&&(c=""+o),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)s.call(a,t)&&!d.hasOwnProperty(t)&&(i[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===i[t]&&(i[t]=a[t]);return{$$typeof:n,type:e,key:c,ref:m,props:i,_owner:l.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,a,o){function isComposingKeyboardEvent(e){let a="nativeEvent"in e?e.nativeEvent:e;return a.isComposing||229===a.keyCode}o.d(a,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,a,o){var t=o("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,a){return e.map(e=>({key:e,modifiers:a,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let n=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),i=plainAndShiftBindings(["Enter"," "]),s=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,a){let o="nativeEvent"in e?e.nativeEvent:e;if(!o.getModifierState?.("AltGraph"))return a.find(({key:a,modifiers:o})=>a===e.key&&e.altKey===(o?.includes("Alt")??!1)&&e.ctrlKey===(o?.includes("Control")??!1)&&e.metaKey===(o?.includes("Meta")??!1)&&e.shiftKey===(o?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,a){let o="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||o.defaultPrevented||t.f(e))return{kind:"ignored"};let n=matchKeyboardCommand(e,a);return void 0===n?{kind:"unbound"}:{kind:"command",command:n}}o.d(a,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:n,j:i,m:s,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})},"./.storybook/Examples.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=o("./.storybook/Examples.module.scss");let s={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return s[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,t.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:a}){return(0,t.jsxs)("section",{className:i.A.example,children:[(0,t.jsx)("h3",{className:i.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:o,columns:s,cell:l}){let d=(0,n.useId)();return(0,t.jsx)("div",{"aria-labelledby":d,className:i.A.matrix,role:"region",tabIndex:0,children:(0,t.jsxs)("table",{children:[(0,t.jsx)("caption",{id:d,children:e}),(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"col",children:a}),s.map(e=>(0,t.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,t.jsx)("tbody",{children:o.map(e=>(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{scope:"row",children:exampleLabel(e)}),s.map(a=>(0,t.jsx)("td",{children:l(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},o.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);