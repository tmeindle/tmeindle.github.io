"use strict";(globalThis.rspackChunkui_components||=[]).push([["jv"],{"./src/components/Checkbox/Checkbox.stories.tsx"(e,r,a){a.r(r);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./.storybook/Examples.tsx"),i=a("./src/components/FormField/FormField.tsx"),c=a("./src/components/Checkbox/Checkbox.tsx");function CheckboxField({"aria-label":e,disabled:r,readOnly:a,...o}){return(0,t.jsx)(i.z,{title:e?()=>e:void 0,disabled:r,readOnly:a,control:({controlProps:e})=>(0,t.jsx)(c.S,{...o,...e})})}r.default={title:"Components/Checkbox",component:c.S,tags:["autodocs"],argTypes:{checked:{control:"select",options:[!1,!0,"indeterminate"],description:"Controlled checked state; pair with onChange. Use defaultChecked for an interactive initial state.",table:{defaultValue:{summary:"false"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the checkbox",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the checkbox",table:{defaultValue:{summary:"false"}}}},render:e=>(0,t.jsx)(CheckboxField,{...e}),args:{"aria-label":"Checkbox label"}};let l={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(s.U,{label:"Checkbox comparison",rowHeading:"State",rows:["unchecked","checked","mixed","disabled"],columns:s.L,cell:(e,r)=>"mixed"===e?(0,t.jsx)(InteractiveCheckbox,{size:r,checked:"indeterminate","aria-label":"Some orders selected"}):(0,t.jsx)(CheckboxField,{size:r,defaultChecked:"checked"===e,disabled:"disabled"===e,"aria-label":"Select orders"})})},d={args:{"aria-label":"Accept terms and conditions"}},n={args:{defaultChecked:!0,"aria-label":"Accepted"}};function InteractiveCheckbox({defaultChecked:e=!1,checked:r=e,onChange:a,...s}){let[i,c]=(0,o.useState)(r),[l,d]=(0,o.useState)(r);function handleChange(e){c(e.currentTarget.checked),a?.(e)}return Object.is(l,r)||(d(r),c(r)),(0,t.jsx)(CheckboxField,{...s,checked:i,onChange:handleChange})}let u={args:{checked:"indeterminate","aria-label":"Select all (partial)"},render:e=>(0,t.jsx)(InteractiveCheckbox,{...e})},m={args:{disabled:!0,"aria-label":"Unavailable option"}},b={name:"Disabled (checked)",args:{checked:!0,disabled:!0,"aria-label":"Locked selection"}},h={args:{size:"sm","aria-label":"Small checkbox"}},k={args:{size:"md","aria-label":"Medium checkbox"}},p={args:{size:"lg","aria-label":"Large checkbox"}},g={render:e=>(0,t.jsx)(c.S,{...e}),name:"Without label (aria-label)",args:{"aria-label":"Toggle feature"}},x={render:()=>(0,t.jsxs)("div",{style:{display:"flex",gap:"3rem",padding:"2rem"},children:[["horizontal-tb","vertical-rl","vertical-lr"].map(e=>(0,t.jsxs)("section",{style:{writingMode:e,direction:"rtl",display:"flex",gap:"1rem"},children:[(0,t.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":`${e} checked`}),(0,t.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":`${e} partial`})]},e)),(0,t.jsxs)("section",{style:{display:"grid",gap:"1rem","--ui-checkbox-md-size":"30px","--ui-checkbox-border-width":"4px"},children:[(0,t.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Custom size and border"}),(0,t.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Custom partial selection"})]})]})},C={render:()=>(0,t.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[(0,t.jsx)(CheckboxField,{"aria-label":"Initially unchecked (uncontrolled)",defaultChecked:!1}),(0,t.jsx)(CheckboxField,{"aria-label":"Initially checked (uncontrolled)",defaultChecked:!0})]})},f={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,t.jsx)(CheckboxField,{"aria-label":"Unchecked"}),(0,t.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Checked"}),(0,t.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Indeterminate"}),(0,t.jsx)(CheckboxField,{disabled:!0,"aria-label":"Disabled"}),(0,t.jsx)(CheckboxField,{checked:!0,disabled:!0,"aria-label":"Disabled checked"}),(0,t.jsx)(CheckboxField,{size:"sm","aria-label":"Small"}),(0,t.jsx)(CheckboxField,{size:"lg","aria-label":"Large"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,t.jsx)(CheckboxField,{"aria-label":"Unchecked"}),(0,t.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Checked"}),(0,t.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Indeterminate"}),(0,t.jsx)(CheckboxField,{disabled:!0,"aria-label":"Disabled"}),(0,t.jsx)(CheckboxField,{checked:!0,disabled:!0,"aria-label":"Disabled checked"}),(0,t.jsx)(CheckboxField,{size:"sm","aria-label":"Small"}),(0,t.jsx)(CheckboxField,{size:"lg","aria-label":"Large"})]})]})},y={args:d.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},v={args:d.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Checkbox comparison" rowHeading="State" rows={['unchecked', 'checked', 'mixed', 'disabled'] as const} columns={sizes} cell={(state, size) => state === 'mixed' ? <InteractiveCheckbox size={size} checked="indeterminate" aria-label="Some orders selected" /> : <CheckboxField size={size} defaultChecked={state === 'checked'} disabled={state === 'disabled'} aria-label="Select orders" />} />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Accept terms and conditions'
  }
}`,...d.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    'aria-label': 'Accepted'
  }
}`,...n.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    checked: 'indeterminate',
    'aria-label': 'Select all (partial)'
  },
  render: args => <InteractiveCheckbox {...args} />
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Unavailable option'
  }
}`,...m.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Disabled (checked)',
  args: {
    checked: true,
    disabled: true,
    'aria-label': 'Locked selection'
  }
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small checkbox'
  }
}`,...h.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium checkbox'
  }
}`,...k.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large checkbox'
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Checkbox {...args} />,
  name: 'Without label (aria-label)',
  args: {
    'aria-label': 'Toggle feature'
  }
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '3rem',
    padding: '2rem'
  }}>\r
      {(['horizontal-tb', 'vertical-rl', 'vertical-lr'] as const).map(writingMode => <section key={writingMode} style={{
      writingMode,
      direction: 'rtl',
      display: 'flex',
      gap: '1rem'
    }}>\r
          <CheckboxField defaultChecked aria-label={\`$\{writingMode} checked\`} />\r
          <InteractiveCheckbox checked="indeterminate" aria-label={\`$\{writingMode} partial\`} />\r
        </section>)}\r
      <section style={{
      display: 'grid',
      gap: '1rem',
      '--ui-checkbox-md-size': '30px',
      '--ui-checkbox-border-width': '4px'
    }}>\r
        <CheckboxField defaultChecked aria-label="Custom size and border" />\r
        <InteractiveCheckbox checked="indeterminate" aria-label="Custom partial selection" />\r
      </section>\r
    </div>
}`,...x.parameters?.docs?.source},description:{story:"Native labels follow the surrounding text flow while state marks stay in their own frame.",...x.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>\r
      <CheckboxField aria-label="Initially unchecked (uncontrolled)" defaultChecked={false} />\r
      <CheckboxField aria-label="Initially checked (uncontrolled)" defaultChecked />\r
    </div>
}`,...C.parameters?.docs?.source},description:{story:"Uncontrolled — no `checked` or `onChange` props.\r\n`defaultChecked` sets the initial state; interaction works without any handler.",...C.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    minHeight: '100vh'
  }}>\r
      <div data-theme="light" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Light Mode\r
        </p>\r
        <CheckboxField aria-label="Unchecked" />\r
        <CheckboxField defaultChecked aria-label="Checked" />\r
        <InteractiveCheckbox checked="indeterminate" aria-label="Indeterminate" />\r
        <CheckboxField disabled aria-label="Disabled" />\r
        <CheckboxField checked disabled aria-label="Disabled checked" />\r
        <CheckboxField size="sm" aria-label="Small" />\r
        <CheckboxField size="lg" aria-label="Large" />\r
      </div>\r
      <div data-theme="dark" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem',
      padding: '2rem',
      background: 'var(--ui-color-background)'
    }}>\r
        <p style={{
        color: 'var(--ui-color-text-secondary)',
        fontSize: '0.75rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        margin: 0
      }}>\r
          Dark Mode\r
        </p>\r
        <CheckboxField aria-label="Unchecked" />\r
        <CheckboxField defaultChecked aria-label="Checked" />\r
        <InteractiveCheckbox checked="indeterminate" aria-label="Indeterminate" />\r
        <CheckboxField disabled aria-label="Disabled" />\r
        <CheckboxField checked disabled aria-label="Disabled checked" />\r
        <CheckboxField size="sm" aria-label="Small" />\r
        <CheckboxField size="lg" aria-label="Large" />\r
      </div>\r
    </div>
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...v.parameters?.docs?.source}}},a.d(r,{},{Checked:n,DarkMode:v,Default:d,Disabled:m,DisabledChecked:b,FlowAndTokens:x,Indeterminate:u,Large:p,LightAndDarkSideBySide:f,LightMode:y,Medium:k,Showcase:l,Small:h,Uncontrolled:C,WithoutLabel:g,__namedExportsOrder:["Showcase","Default","Checked","Indeterminate","Disabled","DisabledChecked","Small","Medium","Large","WithoutLabel","FlowAndTokens","Uncontrolled","LightAndDarkSideBySide","LightMode","DarkMode"]})},"../ui-base/src/hooks/useFocus/useFocus.ts"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("../ui-base/src/hooks/useCommittedRef.ts"),s=a("../ui-base/src/utilities/composedTree.ts");function isNativeTargetFocused(e){let r=s._(e),a=s.c(r);if(9!==a&&11!==a)return!1;let t=s.n(r),o=s.S(e);return t===e&&void 0!==o&&!0===s.L(o,"hasFocus")}function useFocus(e={}){let{isDisabled:r=!1}=e,a=o.R(e),s=(0,t.useRef)(0),i=(0,t.useCallback)(e=>{if(e.target!==e.currentTarget||a.current.isDisabled)return;s.current+=1;let r=s.current;a.current.onFocus?.({type:"focus",target:e.target}),s.current===r&&!a.current.isDisabled&&isNativeTargetFocused(e.currentTarget)&&a.current.onFocusChange?.(!0)},[a]),c=(0,t.useCallback)(e=>{if(e.target!==e.currentTarget||a.current.isDisabled)return;s.current+=1;let r=s.current;a.current.onBlur?.({type:"blur",target:e.target}),s.current!==r||a.current.isDisabled||isNativeTargetFocused(e.currentTarget)||a.current.onFocusChange?.(!1)},[a]);return r?{focusProps:{}}:{focusProps:{onFocus:i,onBlur:c}}}a.d(r,{},{i:useFocus})},"../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("../ui-base/src/utilities/composedTree.ts");let s=new WeakMap,i=new Set(["Shift","Control","Alt","Meta","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock","Symbol","SymbolLock"]);function getDocumentChain(e){let r=[e],a=e;for(;;){let e;try{let r=o.D(a),t=r?o.Z(r,"frameElement"):null;e=t?o.S(t):void 0}catch{break}if(!e||r.includes(e))break;r.push(e),a=e}return r}function getModalityContext(e){let r=e[e.length-1],a=s.get(r);return a||(a={modality:"pointer",listeners:new Set,documents:new Map},s.set(r,a)),a}function observeDocument(e,r){let a=e.documents.get(r);if(a)a.count+=1;else{let notify=()=>{for(let r of[...e.listeners])r()},onKeyDown=r=>{i.has(r.key)||(e.modality="keyboard",notify())},onPointerDown=()=>{e.modality="pointer",notify()},a=o.D(r),onWindowFocusChange=e=>{e.target===a&&notify()};o.L(r,"addEventListener",["keydown",onKeyDown,!0]),o.L(r,"addEventListener",["pointerdown",onPointerDown,!0]),o.L(r,"addEventListener",["mousedown",onPointerDown,!0]),a?.addEventListener("focus",onWindowFocusChange),a?.addEventListener("blur",onWindowFocusChange),e.documents.set(r,{count:1,remove:()=>{o.L(r,"removeEventListener",["keydown",onKeyDown,!0]),o.L(r,"removeEventListener",["pointerdown",onPointerDown,!0]),o.L(r,"removeEventListener",["mousedown",onPointerDown,!0]),a?.removeEventListener("focus",onWindowFocusChange),a?.removeEventListener("blur",onWindowFocusChange)}})}return()=>{let a=e.documents.get(r);!a||(a.count-=1,a.count>0||(a.remove(),e.documents.delete(r)))}}function subscribeModality(e,r){let a=getDocumentChain(e),t=getModalityContext(a),o=a.map(e=>observeDocument(t,e));t.listeners.add(r);let s=!0;return()=>{if(s)for(let e of(s=!1,t.listeners.delete(r),o))e()}}function getCurrentModality(e){return getModalityContext(getDocumentChain(e)).modality}function ownsFocus(e){let r=o._(e),a=o.S(e);return e.isConnected&&!!(a?o.L(a,"hasFocus"):void 0)&&(9===o.c(r)||11===o.c(r))&&o.n(r)===e}function useFocusVisible(e={}){let{isDisabled:r=!1}=e,a=(0,t.useRef)(e);(0,t.useLayoutEffect)(function publishCommittedFocusVisibleOptions(){a.current=e});let s=(0,t.useRef)(null),i=(0,t.useRef)(null),[c,l]=(0,t.useState)({isFocused:!1,modality:"pointer"}),d=(0,t.useRef)({committed:c,requested:c}),n=(0,t.useCallback)(()=>{let e=s.current,r={isFocused:!a.current.isDisabled&&null!==e&&ownsFocus(e),modality:e?getCurrentModality(o.S(e)):"pointer"},{committed:t,requested:i}=d.current;(t.isFocused!==r.isFocused||t.modality!==r.modality||i.isFocused!==r.isFocused||i.modality!==r.modality)&&(d.current.requested=r,l(r))},[]),u=(0,t.useCallback)(()=>{let e=s.current?o.S(s.current):void 0;i.current?.ownerDocument!==e&&(i.current?.unsubscribe(),i.current=e?{ownerDocument:e,unsubscribe:subscribeModality(e,n)}:null)},[n]),m=(0,t.useCallback)(e=>{s.current=e,u(),n()},[n,u]);(0,t.useLayoutEffect)(function reconcileObservedFocusOnCommit(){d.current.committed=c,u(),n()}),(0,t.useLayoutEffect)(function disposeModalitySubscription(){return()=>{i.current?.unsubscribe(),i.current=null}},[]);let b=!r&&c.isFocused,h=b&&"keyboard"===c.modality,k=(0,t.useRef)(!1);(0,t.useEffect)(function notifyFocusVisibilityChange(){k.current!==h&&(k.current=h,a.current.onFocusVisibleChange?.(h))},[h]);let p=(0,t.useCallback)(e=>{e.target===e.currentTarget&&s.current===e.currentTarget&&(u(),n())},[n,u]);return{isFocusVisible:h,isFocused:b,focusVisibleRef:m,focusVisibleProps:r?{}:{onFocus:p,onBlur:p}}}a.d(r,{},{Y:useFocusVisible,b:getCurrentModality})}}]);