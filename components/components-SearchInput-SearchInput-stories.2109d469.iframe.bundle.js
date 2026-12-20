"use strict";(globalThis.rspackChunkui_components||=[]).push([["9s"],{"./src/components/SearchInput/SearchInput.stories.tsx"(e,a,r){r.r(a);var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("./.storybook/Examples.tsx"),l=r("./src/components/FormField/FormField.tsx"),n=r("./src/components/SearchInput/SearchInput.tsx");function ProjectSearchPreview(){let[e,a]=(0,s.useState)(""),r=["April shipping report","Customer returns","Delivery estimates","Shipping checklist"].filter(a=>a.toLowerCase().includes(e.trim().toLowerCase()));return(0,t.jsxs)(i.R,{title:"Filter the project list",children:[(0,t.jsx)(n.D,{"aria-label":"Search projects",placeholder:"Try shipping",value:e,onChange:e=>a(e.currentTarget.value),fullWidth:!0}),(0,t.jsx)("output",{children:1===r.length?"1 project":`${r.length} projects`}),r.length>0?(0,t.jsx)("ul",{"aria-label":"Matching projects",style:{margin:0},children:r.map(e=>(0,t.jsx)("li",{children:e},e))}):(0,t.jsx)("p",{children:"No projects matched that search."})]})}a.default={title:"Components/SearchInput",component:n.D,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the input",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the input",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Makes the field read-only",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches the input to fill its container",table:{defaultValue:{summary:"false"}}},searchLandmark:{control:"boolean",description:"Exposes a search landmark; set false inside an existing search region",table:{defaultValue:{summary:"true"}}},"aria-invalid":{control:"boolean"},placeholder:{control:"text",description:"Placeholder text"}},args:{placeholder:"Search…",onClear:()=>{}}};let o={name:"Live filtering and clearing",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(ProjectSearchPreview,{})},d={args:{placeholder:"Search products…","aria-label":"Search products"}},c={name:"Input-local typography tokens",args:{"aria-label":"Monospace search",placeholder:"Component typography tokens",style:{"--ui-search-input-font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","--ui-search-input-font-weight":"600"}}};function SearchField({title:e,helper:a,status:r,...s}){return(0,t.jsx)(l.z,{title:()=>e,"aria-label":e,"aria-invalid":s["aria-invalid"],required:s.required,disabled:s.disabled,readOnly:s.readOnly,helper:a?()=>a:void 0,status:r?()=>r:void 0,statusTone:r?"error":void 0,control:({controlProps:e})=>(0,t.jsx)(n.D,{...s,...e})})}let u={name:"With label",args:{placeholder:"Type to search…"},render:e=>(0,t.jsx)(SearchField,{...e,title:"Search docs"})},m={name:"With helper text",render:e=>(0,t.jsx)(SearchField,{...e,title:"Filter results",helper:"Press Escape to clear."})},p={name:"With error",args:{defaultValue:"!!!","aria-invalid":!0},render:e=>(0,t.jsx)(SearchField,{...e,title:"Search by keyword",status:"Special characters are not allowed."})},h={args:{"aria-label":"Search archived products",disabled:!0,defaultValue:"Cannot search"}},f={args:{"aria-label":"Search saved results",readOnly:!0,defaultValue:"Read-only query"}},g={args:{"aria-label":"Search documentation topics",defaultValue:"react hooks",placeholder:"Search…"}},AllSizes=()=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"280px"},children:[(0,t.jsx)(SearchField,{size:"sm",title:"Small",placeholder:"Small search",id:"sz-sm",onClear:()=>{}}),(0,t.jsx)(SearchField,{size:"md",title:"Medium",placeholder:"Medium search",id:"sz-md",onClear:()=>{}}),(0,t.jsx)(SearchField,{size:"lg",title:"Large",placeholder:"Large search",id:"sz-lg",onClear:()=>{}})]});AllSizes.storyName="All sizes";let b={name:"With clear button",args:{"aria-label":"Search React topics",defaultValue:"React hooks",placeholder:"Search…"}},v={name:"Full width",args:{fullWidth:!0,"aria-label":"Full-width search",placeholder:"Search across everything…"}},LightAndDark=()=>(0,t.jsxs)("div",{style:{display:"flex",gap:"2rem",flexWrap:"wrap"},children:[(0,t.jsxs)("section",{role:"search","aria-label":"Light theme examples","data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,t.jsx)(SearchField,{title:"Default",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"With value",defaultValue:"react hooks",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"Error","aria-invalid":!0,status:"Invalid query.",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"Disabled",disabled:!0,defaultValue:"locked",searchLandmark:!1})]}),(0,t.jsxs)("section",{role:"search","aria-label":"Dark theme examples","data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,t.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,t.jsx)(SearchField,{title:"Default",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"With value",defaultValue:"react hooks",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"Error","aria-invalid":!0,status:"Invalid query.",searchLandmark:!1}),(0,t.jsx)(SearchField,{title:"Disabled",disabled:!0,defaultValue:"locked",searchLandmark:!1})]})]});LightAndDark.storyName="Light & Dark";let y={args:{...d.args,"aria-label":"Search products in light mode"},globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},S={args:{...d.args,"aria-label":"Search products in dark mode"},globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Live filtering and clearing',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ProjectSearchPreview />
}`,...o.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search products…',
    'aria-label': 'Search products'
  }
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Input-local typography tokens',
  args: {
    'aria-label': 'Monospace search',
    placeholder: 'Component typography tokens',
    style: {
      '--ui-search-input-font-family': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      '--ui-search-input-font-weight': '600'
    }
  }
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'With label',
  args: {
    placeholder: 'Type to search…'
  },
  render: args => <SearchField {...args} title="Search docs" />
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: args => <SearchField {...args} title="Filter results" helper="Press Escape to clear." />
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'With error',
  args: {
    defaultValue: '!!!',
    'aria-invalid': true
  },
  render: args => <SearchField {...args} title="Search by keyword" status="Special characters are not allowed." />
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Search archived products',
    disabled: true,
    defaultValue: 'Cannot search'
  }
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Search saved results',
    readOnly: true,
    defaultValue: 'Read-only query'
  }
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Search documentation topics',
    defaultValue: 'react hooks',
    placeholder: 'Search…'
  }
}`,...g.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\r\n`defaultValue` sets the initial value; clear button and Escape still work.",...g.parameters?.docs?.description}}},AllSizes.parameters={...AllSizes.parameters,docs:{...AllSizes.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  width: '280px'
}}>\r
    <SearchField size="sm" title="Small" placeholder="Small search" id="sz-sm" onClear={() => {}} />\r
    <SearchField size="md" title="Medium" placeholder="Medium search" id="sz-md" onClear={() => {}} />\r
    <SearchField size="lg" title="Large" placeholder="Large search" id="sz-lg" onClear={() => {}} />\r
  </div>`,...AllSizes.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'With clear button',
  args: {
    'aria-label': 'Search React topics',
    defaultValue: 'React hooks',
    placeholder: 'Search…'
  }
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    fullWidth: true,
    'aria-label': 'Full-width search',
    placeholder: 'Search across everything…'
  }
}`,...v.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  gap: '2rem',
  flexWrap: 'wrap'
}}>\r
    <section role="search" aria-label="Light theme examples" data-theme="light" style={{
    padding: '2rem',
    background: '#ffffff',
    color: '#111827',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    minWidth: '260px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Light</span>\r
      <SearchField title="Default" searchLandmark={false} />\r
      <SearchField title="With value" defaultValue="react hooks" searchLandmark={false} />\r
      <SearchField title="Error" aria-invalid status="Invalid query." searchLandmark={false} />\r
      <SearchField title="Disabled" disabled defaultValue="locked" searchLandmark={false} />\r
    </section>\r
\r
    <section role="search" aria-label="Dark theme examples" data-theme="dark" style={{
    padding: '2rem',
    background: '#111827',
    color: '#f9fafb',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    minWidth: '260px'
  }}>\r
      <span style={{
      fontWeight: 600,
      marginBottom: '0.5rem'
    }}>Dark</span>\r
      <SearchField title="Default" searchLandmark={false} />\r
      <SearchField title="With value" defaultValue="react hooks" searchLandmark={false} />\r
      <SearchField title="Error" aria-invalid status="Invalid query." searchLandmark={false} />\r
      <SearchField title="Disabled" disabled defaultValue="locked" searchLandmark={false} />\r
    </section>\r
  </div>`,...LightAndDark.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    'aria-label': 'Search products in light mode'
  },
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
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    'aria-label': 'Search products in dark mode'
  },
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
}`,...S.parameters?.docs?.source}}},r.d(a,{},{AllSizes:AllSizes,DarkMode:S,Default:d,Disabled:h,FullWidth:v,InputLocalTypography:c,LightAndDark:LightAndDark,LightMode:y,ReadOnly:f,Showcase:o,Uncontrolled:g,WithClearButton:b,WithError:p,WithHelperText:m,WithLabel:u,__namedExportsOrder:["Showcase","Default","InputLocalTypography","WithLabel","WithHelperText","WithError","Disabled","ReadOnly","Uncontrolled","AllSizes","WithClearButton","FullWidth","LightAndDark","LightMode","DarkMode"]})},"../ui-base/src/base/BaseInput/BaseInput.tsx"(e,a,r){r.d(a,{a:()=>f});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=r("../ui-base/src/utilities/forwardRef/index.ts"),n=r("../ui-base/src/utilities/composeRefs/index.ts"),o=r("../ui-base/src/hooks/useFocus/useFocus.ts"),d=r("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),c=r("../ui-base/src/hooks/useHover/useHover.ts"),u=r("../ui-base/src/hooks/useFormReset/isNativeResetDispatching.ts"),m=r("../ui-base/src/utilities/mergeProps/index.ts"),p=r("../ui-base/src/hooks/nativeDomAccess.ts"),h=r("../ui-base/src/utilities/composedTree.ts");function useNumberInputReset(e,a,r,t){let i=(0,s.useRef)({type:a,value:r,defaultValue:t}),l=(0,s.useRef)(new WeakMap),n=(0,s.useRef)(null),o=(0,s.useCallback)(a=>{let r=n.current?.input,{current:t}=i;if(!r||!e.current&&!r.isConnected||"number"!==t.type||!r.form||a.target!==r.form)return;let s=t.value??t.defaultValue;if(void 0===s||r.defaultValue===String(s))return;let l=r.value;r.defaultValue=String(s),r.value!==l&&(r.value=l)},[e]);(0,s.useInsertionEffect)(function publishCommittedNumberResetOptions(){i.current={type:a,value:r,defaultValue:t}});let d=(0,s.useCallback)(function bindNumberReset(e){if(!e)return;let a=h._(e),{form:r}=e;if(n.current?.input===e&&n.current.root===a&&n.current.form===r||(n.current?.dispose(),n.current=null,!a))return;let t=p.j(a),onReset=a=>{let{target:r}=a;if(!u.d(a)||!h.z(r,"form"))return;let t=l.current.get(r);t?.event!==a&&(t={event:a,matched:!1},l.current.set(r,t)),t.matched||r!==e.form||(t.matched=!0,bindNumberReset(e),o(a))},onFormReset=e=>onReset(e);t.addEventListener.call(a,"reset",onReset,!0),t.addEventListener.call(a,"reset",onReset),r&&r!==a&&t.addEventListener.call(r,"reset",onFormReset,!0),n.current={input:e,root:a,form:r,dispose:()=>{t.removeEventListener.call(a,"reset",onReset,!0),t.removeEventListener.call(a,"reset",onReset),r&&r!==a&&t.removeEventListener.call(r,"reset",onFormReset,!0)}}},[o]);return(0,s.useLayoutEffect)(function reconcileCommittedNumberResetBinding(){d(e.current);let a=e.current?.form,r=a&&l.current.get(a);r&&u.d(r.event)&&(r.matched=!0,o(r.event))}),(0,s.useEffect)(function disposeNumberResetBinding(){return()=>{n.current?.dispose(),n.current=null,l.current=new WeakMap}},[]),d}let f=l.R(function BaseInputRender({ref:e,type:a="text",disabled:r=!1,required:l=!1,readOnly:u=!1,className:h,style:f,onChange:g,onInput:b,onClick:v,onKeyDown:y,onFocus:S,onBlur:x,onHoverStart:k,onHoverEnd:w,onHoverChange:F,onFocusChange:C,onFocusVisibleChange:E,id:L,name:j,value:R,defaultValue:I,placeholder:D,autoComplete:V,autoFocus:W,minLength:A,maxLength:B,pattern:T,min:q,max:z,step:M,form:N,tabIndex:K,"aria-label":P,"aria-labelledby":_,"aria-describedby":H,"aria-disabled":O,"aria-required":U,"aria-readonly":G,"aria-invalid":J,"aria-autocomplete":X,...Y}){let Z=(0,s.useRef)(null),$=(0,s.useRef)(W),Q=(0,s.useRef)(null),ee=(0,s.useCallback)(e=>{e&&$.current&&(Q.current=p.E(e))},[]),ea=useNumberInputReset(Z,a,R,I),{hoverProps:er,isHovered:et}=c.M({isDisabled:r,onHoverStart:k,onHoverEnd:w,onHoverChange:F}),{focusProps:es}=o.i({isDisabled:r,onFocusChange:C}),{isFocusVisible:ei,isFocused:el,focusVisibleProps:en,focusVisibleRef:eo}=d.Y({isDisabled:r,onFocusVisibleChange:E}),ed=n.s(Z,ea,eo),ec=n.s(ed,ee,e);(0,s.useLayoutEffect)(function focusAutofocusedInputAfterRefAttachment(){if(!$.current)return;$.current=!1;let e=Z.current;!e||p.l(Q.current,p.E(e))||e.focus()},[]);let eu={};S&&(eu.onFocus=S),x&&(eu.onBlur=x);let em=m.v(Y,er,es,en,eu),ep=void 0===R?{}:{value:R};return(0,t.jsx)("input",{ref:ec,type:a,disabled:r,required:l,readOnly:u,"aria-disabled":r?void 0:O,"aria-required":l?void 0:U,"aria-readonly":u?void 0:G,"aria-invalid":J,"aria-autocomplete":X,className:i.A("reset-BSeyE19PgW",h),...em,style:f,onChange:g,onInput:b,onClick:v,onKeyDown:y,"data-hovered":et||void 0,"data-focused":el||void 0,"data-focus-visible":ei||void 0,"data-disabled":r||void 0,id:L,name:j,...ep,defaultValue:I,placeholder:D,autoComplete:V,minLength:A,maxLength:B,pattern:T,min:q,max:z,step:M,form:N,tabIndex:K,"aria-label":P,"aria-labelledby":_,"aria-describedby":H})});f.__docgenInfo={description:`Unstyled accessible input primitive for text-like input types.

Owns all ARIA responsibilities for single-line text inputs:
https://www.w3.org/TR/accname-1.1/

- Native \`<input>\` element — keyboard, focus, and autofill work automatically.
- Supports controlled and uncontrolled usage via \`value\` / \`defaultValue\`.
- Forwards explicit ARIA states only when the corresponding native state is inactive.
- Ships with a CSS reset so styled layers (TextInput, SearchInput, etc.)
  always start from a blank slate.`,methods:[],displayName:"BaseInput",props:{type:{required:!1,tsType:{name:"union",raw:"'text' | 'email' | 'tel' | 'url' | 'search' | 'password' | 'number'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'email'"},{name:"literal",value:"'tel'"},{name:"literal",value:"'url'"},{name:"literal",value:"'search'"},{name:"literal",value:"'password'"},{name:"literal",value:"'number'"}]},description:`Native input type — constrained to text-like types.
@default 'text'`,defaultValue:{value:"'text'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the native input and suppresses any explicit `aria-disabled`.",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"Applies the native required constraint and suppresses any explicit `aria-required`.",defaultValue:{value:"false",computed:!1}},readOnly:{required:!1,tsType:{name:"boolean"},description:"Prevents editing while retaining focusability and suppresses any explicit `aria-readonly`.",defaultValue:{value:"false",computed:!1}},onHoverStart:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction starts (filtered on touch devices)."},onHoverEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: HoverEvent) => void",signature:{arguments:[{type:{name:"HoverEvent"},name:"e"}],return:{name:"void"}}},description:"Called when a hover interaction ends."},onHoverChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isHovering: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isHovering"}],return:{name:"void"}}},description:"Called when the hover state changes."},onFocusChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocused: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocused"}],return:{name:"void"}}},description:"Called when the focus state changes."},onFocusVisibleChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(isFocusVisible: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"isFocusVisible"}],return:{name:"void"}}},description:"Called when focus-visible state changes (keyboard vs pointer focus)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLInputElement"}],raw:"Ref<HTMLInputElement>"},description:""}},composes:["Omit"]}},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,a,r){function isComposingKeyboardEvent(e){let a="nativeEvent"in e?e.nativeEvent:e;return a.isComposing||229===a.keyCode}r.d(a,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,a,r){var t=r("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,a){return e.map(e=>({key:e,modifiers:a,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let s=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),i=plainAndShiftBindings(["Enter"," "]),l=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(!r.getModifierState?.("AltGraph"))return a.find(({key:a,modifiers:r})=>a===e.key&&e.altKey===(r?.includes("Alt")??!1)&&e.ctrlKey===(r?.includes("Control")??!1)&&e.metaKey===(r?.includes("Meta")??!1)&&e.shiftKey===(r?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,a){let r="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||r.defaultPrevented||t.f(e))return{kind:"ignored"};let s=matchKeyboardCommand(e,a);return void 0===s?{kind:"unbound"}:{kind:"command",command:s}}r.d(a,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:s,j:i,m:l,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})},"./src/components/SearchInput/SearchInput.tsx"(e,a,r){r.d(a,{D:()=>S});var t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=r("../ui-base/src/utilities/forwardRef/index.ts"),l=r("../ui-base/src/utilities/ariaInvalid.ts"),n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("../ui-base/src/utilities/resolveKeyboardCommand.ts"),d=r("../ui-base/src/utilities/composeRefs/index.ts"),c=r("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),u=r("../ui-base/src/hooks/useFormReset/useFormReset.ts"),m=r("../ui-base/src/hooks/useNativeTextEdit.ts"),p=r("../ui-base/src/hooks/nativeDomAccess.ts"),h=r("../ui-base/src/utilities/composedTree.ts"),f=r("../ui-base/src/utilities/focusability.ts"),g=r("../ui-base/src/base/BaseInput/BaseInput.tsx");let b=new WeakSet;function normalizeSearchValue(e){return e.replace(/[\r\n]/g,"")}function hasSearchValue(e){return null!=e&&normalizeSearchValue(String(e)).length>0}function getEditorAvailability(e){if(e.getAttribute("hidden")?.toLowerCase()==="until-found")return"hidden";let a=h.D(e.ownerDocument)?.getComputedStyle(e);return a&&("none"===a.display||"visible"!==a.visibility)?"hidden":f.f(e,a)?"inert":"available"}let v=i.R(function BaseSearchInputRender({ref:e,searchLandmark:a=!0,onClear:r,icon:s,clearIcon:i,rootClassName:l,fieldClassName:f,iconClassName:v,clearButtonClassName:y,disabled:S=!1,readOnly:x=!1,id:k,value:w,defaultValue:F,placeholder:C="Search…",onInputCapture:E,onInput:L,onChangeCapture:j,onChange:R,onKeyDown:I,"aria-label":D,"aria-labelledby":V,"aria-describedby":W,"aria-invalid":A,...B}){let T=(0,n.useId)(),q=k??T,z=c.T("BaseSearchInput",e,{id:q,ariaLabel:D,ariaLabelledby:V}),M=(0,n.useRef)(0),[N,K]=(0,n.useState)(B.hidden?"hidden":"available"),P="hidden"!==N,_=a&&P,[H,O]=(0,n.useState)(()=>hasSearchValue(F)),U=void 0!==w,G="available"===N&&!S&&!x&&(U?hasSearchValue(w):H),J=D?.trim()?D:void 0,X=/[^\t\n\f\r ]/.test(V??"")?V:void 0,Y=(0,n.useRef)(()=>void 0),Z=(0,n.useRef)(U),$=(0,n.useCallback)(()=>Y.current({flushReactUpdates:!1}),[]),Q=(0,n.useCallback)((e,a,r)=>{"range"!==a||Z.current||O(hasSearchValue(r()))},[]),{pristineRef:ee,beginEdit:ea,getResetContext:er,acceptReset:et,reconcileDefault:es}=m.a("input",{settle:$,normalize:normalizeSearchValue,onEdit:Q}),{formResetRef:ei,settlePendingFormResets:el}=u.F({getForm:()=>z.current?.form,getResetContext:er,getControls:()=>[{input:z.current}],onReset:(e,a)=>{if(U)return;let r=e.find(e=>"input"in e)?.input;r&&(et(r,a),O(hasSearchValue(r.value)))}});(0,n.useInsertionEffect)(function publishSearchOptions(){Y.current=el,Z.current=U},[U,el]);let en=d.s(z,ee,ei);function deliverEdit(e,a,r){let t=e.currentTarget;r?"input"!==e.type&&"input"===e.nativeEvent.type||b.has(e.nativeEvent)||ea(t,e.nativeEvent):el();try{a?.(e)}finally{U||z.current!==t||O(hasSearchValue(t.value))}}function handleClear({beforeClear:e,trigger:a}={}){el();let t=z.current;if(!t?.isConnected||"available"!==getEditorAvailability(t)||t.matches(":disabled")||t.readOnly||!hasSearchValue(t.value))return;let s=h.j(t);if(!s)return;let i=Object.getOwnPropertyDescriptor(s.HTMLInputElement.prototype,"value")?.set;if(!i)return;e?.();let l=p.E(t),n=M.current,o=t.value;t.value=o,i.call(t,""),ea(t);let d=new s.Event("input",{bubbles:!0,composed:!0});b.add(d);try{t.dispatchEvent(d)}finally{b.delete(d)}let c=p.E(t),u=a&&!a.isConnected&&n===M.current&&l.some(e=>e.activeElement===a)&&c.every(e=>{let a=l.find(a=>a.root===e.root);return a&&a.ownerDocumentHasFocus===e.ownerDocumentHasFocus&&(a.activeElement===e.activeElement||null===e.activeElement||9===h.c(e.root)&&e.activeElement===h.T(e.root,"body"))});z.current!==t||!t.isConnected||"available"!==getEditorAvailability(t)||t.matches(":disabled")||t.readOnly||p.l(l,c)&&!u||t.focus(),U||O(hasSearchValue(t.value)),r?.()}function handleKeyDown(e){"command"===o.L(e,o.m).kind&&handleClear({beforeClear:()=>e.preventDefault()}),I?.(e)}return(0,n.useLayoutEffect)(function observeEditorAvailability(){let e=z.current;if(!e)return;let update=()=>K(getEditorAvailability(e));update();let a=new MutationObserver(update);return a.observe(e,{attributes:!0,attributeFilter:["hidden","inert","style","class"]}),()=>a.disconnect()},[z]),(0,n.useLayoutEffect)(function synchronizeCommittedSearchPresence(){let e=z.current;!U&&e&&(es(e,e.defaultValue),O(hasSearchValue(e.value)))},[F,z,U,es]),(0,t.jsx)("div",{role:_?"search":void 0,"aria-label":_?J??"Search":void 0,"aria-labelledby":_?X:void 0,className:l,children:(0,t.jsxs)("div",{className:f,children:[P&&s&&(0,t.jsx)("span",{"aria-hidden":"true",className:v,children:s()}),(0,t.jsx)(g.a,{...B,ref:en,type:"search",disabled:S,readOnly:x,id:q,...void 0===w?{}:{value:w},defaultValue:F,placeholder:C,onInputCapture:e=>deliverEdit(e,E,!0),onInput:e=>deliverEdit(e,L,!1),onChangeCapture:e=>deliverEdit(e,j,!0),onChange:e=>deliverEdit(e,R,!1),onKeyDown:handleKeyDown,"aria-label":D,"aria-labelledby":V,"aria-describedby":W,"aria-invalid":A,"data-clearable":G||void 0}),G&&(0,t.jsx)("button",{type:"button","aria-label":"Clear search",tabIndex:-1,className:y,onClick:e=>handleClear({trigger:e.currentTarget}),onBlur:()=>{M.current+=1},children:i?(0,t.jsx)("span",{"aria-hidden":"true",children:i()}):"Clear search"})]})})});v.__docgenInfo={description:"Theme-free native search field with a shared clear transaction.",methods:[],displayName:"BaseSearchInput",props:{searchLandmark:{defaultValue:{value:"true",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:"'Search…'",computed:!1},required:!1}}};var y={wrapper:"wrapper-lhara8Zpvz",fullWidth:"fullWidth-Ho9vzknkon",fieldWrapper:"fieldWrapper-dLFi45htB7",searchIcon:"searchIcon-l3xEXZx30w","searchIcon-sm":"searchIcon-sm-FskPdWmZEo",searchIconSm:"searchIcon-sm-FskPdWmZEo","searchIcon-md":"searchIcon-md-qx7kzoeJSa",searchIconMd:"searchIcon-md-qx7kzoeJSa","searchIcon-lg":"searchIcon-lg-caPEYi0two",searchIconLg:"searchIcon-lg-caPEYi0two",input:"input-PBbZT1tNqn",error:"error-fdDXVfKXzU","input-sm":"input-sm-epJI1vlxG5",inputSm:"input-sm-epJI1vlxG5","input-md":"input-md-RvkvtN8smk",inputMd:"input-md-RvkvtN8smk","input-lg":"input-lg-UKNrKdxJsm",inputLg:"input-lg-UKNrKdxJsm",clearButton:"clearButton-RSNnNvgKhK","clearButton-sm":"clearButton-sm-GFHYPtwyWP",clearButtonSm:"clearButton-sm-GFHYPtwyWP","clearButton-md":"clearButton-md-AvqGEFcTKo",clearButtonMd:"clearButton-md-AvqGEFcTKo","clearButton-lg":"clearButton-lg-hID7yQttrX",clearButtonLg:"clearButton-lg-hID7yQttrX"};let S=i.R(function SearchInputRender({ref:e,size:a="md",fullWidth:r=!1,className:i,...n}){return(0,t.jsx)(v,{...n,ref:e,className:s.A(y.input,y[`input-${a}`],l.J(n["aria-invalid"])&&y.error,i),rootClassName:s.A(y.wrapper,r&&y.fullWidth),fieldClassName:y.fieldWrapper,iconClassName:s.A(y.searchIcon,y[`searchIcon-${a}`]),clearButtonClassName:s.A(y.clearButton,y[`clearButton-${a}`]),icon:()=>(0,t.jsxs)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",width:"100%",height:"100%",children:[(0,t.jsx)("circle",{cx:"6.5",cy:"6.5",r:"4"}),(0,t.jsx)("path",{d:"M11 11l2.5 2.5"})]}),clearIcon:()=>(0,t.jsx)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",width:"10",height:"10",children:(0,t.jsx)("path",{d:"M4 4l8 8M12 4l-8 8"})})})});S.__docgenInfo={description:"Styled search field. BaseSearchInput owns native editing, semantics, reset, and clearing.",methods:[],displayName:"SearchInput",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},fullWidth:{defaultValue:{value:"false",computed:!1},required:!1}}}}}]);