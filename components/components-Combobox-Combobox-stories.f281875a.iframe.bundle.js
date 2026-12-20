"use strict";(globalThis.rspackChunkui_components||=[]).push([["vw"],{"./src/components/Combobox/Combobox.stories.tsx"(e,t,r){r.r(t);var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./.storybook/Examples.tsx"),s=r("../ui-base/src/base/BaseCombobox/comboboxUtils.ts"),i=r("./src/components/FormField/FormField.tsx"),l=r("./src/components/Combobox/Combobox.tsx");function createItems(){return[s.x({name:"apple",content:"Apple"}),s.x({name:"banana",content:"Banana"}),s.x({name:"cherry",content:"Cherry"}),s.x({name:"date",content:"Date"}),s.x({name:"elderberry",content:"Elderberry"})]}let d=createItems();function filterFruits(e){if(!e)return d;let t=e.toLowerCase();return d.filter(e=>("content"in e&&"string"==typeof e.content?e.content:"").toLowerCase().includes(t))}function createGroupedItems(){return[s.h({name:"fruits",label:"Fruits",items:[s.x({name:"apple",content:"Apple"}),s.x({name:"banana",content:"Banana"})]}),s.h({name:"vegetables",label:"Vegetables",items:[s.x({name:"carrot",content:"Carrot"}),s.x({name:"spinach",content:"Spinach"})]})]}t.default={title:"Components/Combobox",component:l.G,tags:["autodocs"],args:{"aria-label":"Choose a fruit"},argTypes:{editable:{control:"boolean",table:{defaultValue:{summary:"true"}}},multiSelect:{control:"boolean",table:{defaultValue:{summary:"false"}}}}};let c={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(n.U,{label:"Combobox comparison",rowHeading:"Variant",rows:["default","bordered"],columns:n.L,cell:(e,t)=>(0,o.jsx)(l.G,{items:createItems(),size:t,variant:e,"aria-label":"Choose a fruit",placeholder:"Type or choose a fruit…"})})},m={render:e=>(0,o.jsx)(l.G,{...e,items:createItems(),placeholder:"Type or choose a fruit…"})},u={name:"Select-only",args:{editable:!1},render:e=>(0,o.jsx)(l.G,{...e,items:createItems(),variant:"bordered",placeholder:"Select a fruit…"})};function FruitMultiSelect(e){let[t,r]=(0,a.useState)(new Set(["apple"])),[n,s]=(0,a.useState)(""),i=(0,a.useMemo)(()=>filterFruits(n),[n]);return(0,o.jsx)(l.G,{...e,items:i,selectedKeys:t,onSelectionChange:r,onInputChange:e=>s(e.query),placeholder:"Filter fruits…"})}let p={name:"Filter and select several",args:{multiSelect:!0,autocomplete:"list","aria-label":"Choose fruits"},render:e=>(0,o.jsx)(FruitMultiSelect,{...e})},b={args:{variant:"bordered"},render:e=>(0,o.jsx)(l.G,{...e,items:createItems(),placeholder:"Select a fruit…"})},h={render:()=>(0,o.jsxs)("div",{style:{display:"flex",gap:24,alignItems:"flex-start"},children:[(0,o.jsxs)("div",{children:[(0,o.jsx)("h4",{children:"Small"}),(0,o.jsx)(l.G,{items:createItems(),size:"sm",variant:"bordered","aria-label":"Small",placeholder:"Select…"})]}),(0,o.jsxs)("div",{children:[(0,o.jsx)("h4",{children:"Medium"}),(0,o.jsx)(l.G,{items:createItems(),size:"md",variant:"bordered","aria-label":"Medium",placeholder:"Select…"})]}),(0,o.jsxs)("div",{children:[(0,o.jsx)("h4",{children:"Large"}),(0,o.jsx)(l.G,{items:createItems(),size:"lg",variant:"bordered","aria-label":"Large",placeholder:"Select…"})]})]})},g={render:e=>(0,o.jsx)(l.G,{...e,items:createGroupedItems(),variant:"bordered","aria-label":"Choose an item",placeholder:"Select…"})};function ControlledTemplate(e){let[t,r]=(0,a.useState)("banana");return(0,o.jsxs)("div",{children:[(0,o.jsx)(l.G,{...e,items:createItems(),variant:"bordered",value:t,onValueChange:r}),(0,o.jsxs)("p",{style:{marginTop:8},children:["Selected: ",t??"none"]})]})}let y={render:e=>(0,o.jsx)(ControlledTemplate,{...e})},f={name:"ground",content:"Standard delivery"},x=[s.x(f),s.x({name:"next-day",content:"Next business day"})];function ShippingFormExample(){let[e,t]=(0,a.useState)(f.name),[r,n]=(0,a.useState)(f.content),[s,d]=(0,a.useState)(null);return(0,o.jsxs)("form",{style:{display:"grid",gap:12,maxWidth:"24rem"},onSubmit:e=>{e.preventDefault();let t=new FormData(e.currentTarget).get("shippingMethod");d("string"==typeof t?t:null)},onReset:()=>{t(f.name),n(f.content),d(null)},children:[(0,o.jsx)(i.z,{title:()=>"Shipping method",submission:{entries:null===e?[]:[{name:"shippingMethod",value:e}]},control:({controlProps:a})=>(0,o.jsx)(l.G,{...a,items:x,value:e,onValueChange:t,inputValue:r,onInputChange:({value:e})=>n(e)})}),(0,o.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,o.jsx)("button",{type:"submit",children:"Save shipping method"}),(0,o.jsx)("input",{type:"reset",value:"Reset"})]}),null!==s&&(0,o.jsxs)("output",{children:["Submitted shipping method: ",s]})]})}let v={parameters:{docs:{description:{story:"FormField publishes the selected option key under `shippingMethod`."}}},render:()=>(0,o.jsx)(ShippingFormExample,{})};function EditableFilterTemplate(e){let[t,r]=(0,a.useState)(null),[n,s]=(0,a.useState)(""),[i,d]=(0,a.useState)(""),c=(0,a.useMemo)(()=>filterFruits(i),[i]);return(0,o.jsxs)("div",{children:[(0,o.jsx)(l.G,{...e,items:c,variant:"bordered",value:t,onValueChange:r,inputValue:n,onInputChange:({value:e,query:t})=>{s(e),d(t)},placeholder:"Type to filter…"}),(0,o.jsxs)("p",{style:{marginTop:8},children:['Input: "',n,'" | Query: "',i,'" | Selected: ',t??"none"]})]})}let S={name:"Editable with filter",args:{autocomplete:"both"},render:e=>(0,o.jsx)(EditableFilterTemplate,{...e})},C={name:"Disabled option",render:e=>{let t=[s.x({name:"apple",content:"Apple"}),s.x({name:"banana",content:"Banana",disabled:!0}),s.x({name:"cherry",content:"Cherry"})];return(0,o.jsx)(l.G,{...e,items:t,variant:"bordered",placeholder:"Select…"})}},F={name:"Default value",render:e=>(0,o.jsx)(l.G,{...e,items:createItems(),variant:"bordered",defaultValue:"cherry"})},w={name:"Long option labels (text truncation)",parameters:{docs:{description:{story:"Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name."}}},render:e=>{let t=[s.x({name:"short",content:"Short"}),s.x({name:"medium",content:"A moderately long option label"}),s.x({name:"long",content:"An extremely long option label that demonstrates ellipsis truncation within the dropdown list"}),s.x({name:"normal",content:"Normal option"})];return(0,o.jsx)("div",{style:{width:240},children:(0,o.jsx)(l.G,{...e,items:t,variant:"bordered",placeholder:"Select…"})})}},k={render:m.render,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},j={render:m.render,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Combobox comparison" rowHeading="Variant" rows={['default', 'bordered'] as const} columns={sizes} cell={(variant, size) => <Combobox items={createItems()} size={size} variant={variant} aria-label="Choose a fruit" placeholder="Type or choose a fruit…" />} />
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <Combobox {...args} items={createItems()} placeholder="Type or choose a fruit…" />
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Select-only',
  args: {
    editable: false
  },
  render: args => <Combobox {...args} items={createItems()} variant="bordered" placeholder="Select a fruit…" />
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Filter and select several',
  args: {
    multiSelect: true,
    autocomplete: 'list',
    'aria-label': 'Choose fruits'
  },
  render: args => <FruitMultiSelect {...args} />
}`,...p.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered'
  },
  render: args => <Combobox {...args} items={createItems()} placeholder="Select a fruit…" />
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'flex-start'
  }}>\r
      <div>\r
        <h4>Small</h4>\r
        <Combobox items={createItems()} size="sm" variant="bordered" aria-label="Small" placeholder="Select…" />\r
      </div>\r
      <div>\r
        <h4>Medium</h4>\r
        <Combobox items={createItems()} size="md" variant="bordered" aria-label="Medium" placeholder="Select…" />\r
      </div>\r
      <div>\r
        <h4>Large</h4>\r
        <Combobox items={createItems()} size="lg" variant="bordered" aria-label="Large" placeholder="Select…" />\r
      </div>\r
    </div>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Combobox {...args} items={createGroupedItems()} variant="bordered" aria-label="Choose an item" placeholder="Select…" />
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'FormField publishes the selected option key under \`shippingMethod\`.'
      }
    }
  },
  render: () => <ShippingFormExample />
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Editable with filter',
  args: {
    autocomplete: 'both'
  },
  render: args => <EditableFilterTemplate {...args} />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Disabled option',
  render: args => {
    const items: ComboboxItemConfig[] = [comboboxOption({
      name: 'apple',
      content: 'Apple'
    }), comboboxOption({
      name: 'banana',
      content: 'Banana',
      disabled: true
    }), comboboxOption({
      name: 'cherry',
      content: 'Cherry'
    })];
    return <Combobox {...args} items={items} variant="bordered" placeholder="Select…" />;
  }
}`,...C.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Default value',
  render: args => <Combobox {...args} items={createItems()} variant="bordered" defaultValue="cherry" />
}`,...F.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Long option labels (text truncation)',
  parameters: {
    docs: {
      description: {
        story: 'Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name.'
      }
    }
  },
  render: args => {
    const items = [comboboxOption({
      name: 'short',
      content: 'Short'
    }), comboboxOption({
      name: 'medium',
      content: 'A moderately long option label'
    }), comboboxOption({
      name: 'long',
      content: 'An extremely long option label that demonstrates ellipsis truncation within the dropdown list'
    }), comboboxOption({
      name: 'normal',
      content: 'Normal option'
    })];
    return <div style={{
      width: 240
    }}>\r
        <Combobox {...args} items={items} variant="bordered" placeholder="Select…" />\r
      </div>;
  }
}`,...w.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...k.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: Default.render,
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
}`,...j.parameters?.docs?.source}}},r.d(t,{},{Bordered:b,Controlled:y,DarkMode:j,Default:m,EditableWithFilter:S,FieldSubmission:v,Grouped:g,LightMode:k,LongOptionLabels:w,MultiSelect:p,SelectOnly:u,Showcase:c,Sizes:h,WithDefaultValue:F,WithDisabledOption:C,__namedExportsOrder:["Showcase","Default","SelectOnly","MultiSelect","Bordered","Sizes","Grouped","Controlled","FieldSubmission","EditableWithFilter","WithDisabledOption","WithDefaultValue","LongOptionLabels","LightMode","DarkMode"]})},"../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"(e,t,r){var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=r("../ui-base/src/utilities/composedTree.ts");let n=new WeakMap,s=new Set(["Shift","Control","Alt","Meta","AltGraph","CapsLock","NumLock","ScrollLock","Fn","FnLock","Symbol","SymbolLock"]);function getDocumentChain(e){let t=[e],r=e;for(;;){let e;try{let t=a.D(r),o=t?a.Z(t,"frameElement"):null;e=o?a.S(o):void 0}catch{break}if(!e||t.includes(e))break;t.push(e),r=e}return t}function getModalityContext(e){let t=e[e.length-1],r=n.get(t);return r||(r={modality:"pointer",listeners:new Set,documents:new Map},n.set(t,r)),r}function observeDocument(e,t){let r=e.documents.get(t);if(r)r.count+=1;else{let notify=()=>{for(let t of[...e.listeners])t()},onKeyDown=t=>{s.has(t.key)||(e.modality="keyboard",notify())},onPointerDown=()=>{e.modality="pointer",notify()},r=a.D(t),onWindowFocusChange=e=>{e.target===r&&notify()};a.L(t,"addEventListener",["keydown",onKeyDown,!0]),a.L(t,"addEventListener",["pointerdown",onPointerDown,!0]),a.L(t,"addEventListener",["mousedown",onPointerDown,!0]),r?.addEventListener("focus",onWindowFocusChange),r?.addEventListener("blur",onWindowFocusChange),e.documents.set(t,{count:1,remove:()=>{a.L(t,"removeEventListener",["keydown",onKeyDown,!0]),a.L(t,"removeEventListener",["pointerdown",onPointerDown,!0]),a.L(t,"removeEventListener",["mousedown",onPointerDown,!0]),r?.removeEventListener("focus",onWindowFocusChange),r?.removeEventListener("blur",onWindowFocusChange)}})}return()=>{let r=e.documents.get(t);!r||(r.count-=1,r.count>0||(r.remove(),e.documents.delete(t)))}}function subscribeModality(e,t){let r=getDocumentChain(e),o=getModalityContext(r),a=r.map(e=>observeDocument(o,e));o.listeners.add(t);let n=!0;return()=>{if(n)for(let e of(n=!1,o.listeners.delete(t),a))e()}}function getCurrentModality(e){return getModalityContext(getDocumentChain(e)).modality}function ownsFocus(e){let t=a._(e),r=a.S(e);return e.isConnected&&!!(r?a.L(r,"hasFocus"):void 0)&&(9===a.c(t)||11===a.c(t))&&a.n(t)===e}function useFocusVisible(e={}){let{isDisabled:t=!1}=e,r=(0,o.useRef)(e);(0,o.useLayoutEffect)(function publishCommittedFocusVisibleOptions(){r.current=e});let n=(0,o.useRef)(null),s=(0,o.useRef)(null),[i,l]=(0,o.useState)({isFocused:!1,modality:"pointer"}),d=(0,o.useRef)({committed:i,requested:i}),c=(0,o.useCallback)(()=>{let e=n.current,t={isFocused:!r.current.isDisabled&&null!==e&&ownsFocus(e),modality:e?getCurrentModality(a.S(e)):"pointer"},{committed:o,requested:s}=d.current;(o.isFocused!==t.isFocused||o.modality!==t.modality||s.isFocused!==t.isFocused||s.modality!==t.modality)&&(d.current.requested=t,l(t))},[]),m=(0,o.useCallback)(()=>{let e=n.current?a.S(n.current):void 0;s.current?.ownerDocument!==e&&(s.current?.unsubscribe(),s.current=e?{ownerDocument:e,unsubscribe:subscribeModality(e,c)}:null)},[c]),u=(0,o.useCallback)(e=>{n.current=e,m(),c()},[c,m]);(0,o.useLayoutEffect)(function reconcileObservedFocusOnCommit(){d.current.committed=i,m(),c()}),(0,o.useLayoutEffect)(function disposeModalitySubscription(){return()=>{s.current?.unsubscribe(),s.current=null}},[]);let p=!t&&i.isFocused,b=p&&"keyboard"===i.modality,h=(0,o.useRef)(!1);(0,o.useEffect)(function notifyFocusVisibilityChange(){h.current!==b&&(h.current=b,r.current.onFocusVisibleChange?.(b))},[b]);let g=(0,o.useCallback)(e=>{e.target===e.currentTarget&&n.current===e.currentTarget&&(m(),c())},[c,m]);return{isFocusVisible:b,isFocused:p,focusVisibleRef:u,focusVisibleProps:t?{}:{onFocus:g,onBlur:g}}}r.d(t,{},{Y:useFocusVisible,b:getCurrentModality})},"../ui-base/src/utilities/isComposingKeyboardEvent.ts"(e,t,r){function isComposingKeyboardEvent(e){let t="nativeEvent"in e?e.nativeEvent:e;return t.isComposing||229===t.keyCode}r.d(t,{},{f:isComposingKeyboardEvent})},"../ui-base/src/utilities/resolveKeyboardCommand.ts"(e,t,r){var o=r("../ui-base/src/utilities/isComposingKeyboardEvent.ts");function keyboardBindings(e,t){return e.map(e=>({key:e,modifiers:t,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let a=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),n=plainAndShiftBindings(["Enter"," "]),s=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,t){let r="nativeEvent"in e?e.nativeEvent:e;if(!r.getModifierState?.("AltGraph"))return t.find(({key:t,modifiers:r})=>t===e.key&&e.altKey===(r?.includes("Alt")??!1)&&e.ctrlKey===(r?.includes("Control")??!1)&&e.metaKey===(r?.includes("Meta")??!1)&&e.shiftKey===(r?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,t){let r="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||r.defaultPrevented||o.f(e))return{kind:"ignored"};let a=matchKeyboardCommand(e,t);return void 0===a?{kind:"unbound"}:{kind:"command",command:a}}r.d(t,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:a,j:n,m:s,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);