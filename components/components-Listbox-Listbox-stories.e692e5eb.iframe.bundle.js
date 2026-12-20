/*! LICENSE: components-Listbox-Listbox-stories.e692e5eb.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["yb"],{"./src/components/Listbox/Listbox.stories.tsx"(e,t,o){o.r(t);var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("./.storybook/Examples.tsx"),i=o("../ui-base/src/base/BaseListbox/listboxUtils.ts"),l=o("./src/components/Listbox/Listbox.tsx");function createItems(){return[i.T({name:"apple",content:"Apple"}),i.T({name:"banana",content:"Banana"}),i.T({name:"cherry",content:"Cherry"}),i.T({name:"date",content:"Date"}),i.T({name:"elderberry",content:"Elderberry"})]}function createGroupedItems(){return[i.d({name:"fruits",label:"Fruits",items:[i.T({name:"apple",content:"Apple"}),i.T({name:"banana",content:"Banana"})]}),i.d({name:"vegetables",label:"Vegetables",items:[i.T({name:"carrot",content:"Carrot"}),i.T({name:"spinach",content:"Spinach"})]})]}t.default={title:"Components/Listbox",component:l.W,tags:["autodocs"],args:{"aria-label":"Choose a fruit"}};let c={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(n.U,{label:"Listbox comparison",rowHeading:"Variant",rows:["default","bordered"],columns:n.L,cell:(e,t)=>(0,a.jsx)(l.W,{items:createItems(),variant:e,size:t,"aria-label":"Choose a fruit"})})},u={render:e=>(0,a.jsx)(l.W,{...e,items:createItems()})},d={args:{variant:"bordered"},render:e=>(0,a.jsx)(l.W,{...e,items:createItems()})},m={render:()=>(0,a.jsxs)("div",{style:{display:"flex",gap:24},children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{children:"Small"}),(0,a.jsx)(l.W,{items:createItems(),size:"sm",variant:"bordered","aria-label":"Small"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{children:"Medium"}),(0,a.jsx)(l.W,{items:createItems(),size:"md",variant:"bordered","aria-label":"Medium"})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("h4",{children:"Large"}),(0,a.jsx)(l.W,{items:createItems(),size:"lg",variant:"bordered","aria-label":"Large"})]})]})},p={render:e=>(0,a.jsx)(l.W,{...e,items:createGroupedItems(),"aria-label":"Choose an item",variant:"bordered"})},b={args:{orientation:"horizontal",variant:"bordered"},render:e=>(0,a.jsx)(l.W,{...e,items:createItems()})},f={args:{orientation:"horizontal",variant:"bordered"},render:e=>(0,a.jsx)(l.W,{...e,items:createGroupedItems(),"aria-label":"Choose an item"})},g={name:"Multi-select",render:e=>(0,a.jsx)(l.W,{...e,items:createItems(),multiselectable:!0,defaultSelectedKeys:new Set(["apple","cherry"]),variant:"bordered"})};function ControlledTemplate(e){let[t,o]=(0,s.useState)(new Set(["banana"]));return(0,a.jsxs)("div",{children:[(0,a.jsx)(l.W,{...e,items:createItems(),variant:"bordered",selectedKeys:t,onSelectionChange:o}),(0,a.jsxs)("p",{style:{marginTop:8},children:["Selected: ",t.size>0?[...t].join(", "):"none"]})]})}let h={render:e=>(0,a.jsx)(ControlledTemplate,{...e})},v={name:"Disabled option",render:e=>{let t=[i.T({name:"apple",content:"Apple"}),i.T({name:"banana",content:"Banana",disabled:!0}),i.T({name:"cherry",content:"Cherry"})];return(0,a.jsx)(l.W,{...e,items:t,variant:"bordered"})}},x={name:"Long option labels (text truncation)",parameters:{docs:{description:{story:"Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name."}}},render:e=>{let t=[i.T({name:"short",content:"Short"}),i.T({name:"medium",content:"A moderately long option label"}),i.T({name:"long",content:"An extremely long option label that demonstrates ellipsis truncation within the list"}),i.T({name:"normal",content:"Normal option"})];return(0,a.jsx)("div",{style:{width:240},children:(0,a.jsx)(l.W,{...e,items:t,variant:"bordered"})})}},y={name:"Multiword typeahead",parameters:{docs:{description:{story:'Focus the list and type "new y" rapidly to find New York. After a pause, Space changes selection.'}}},render:e=>(0,a.jsx)(l.W,{...e,"aria-label":"Cities",variant:"bordered",items:[i.T({name:"amsterdam",content:"Amsterdam"}),i.T({name:"orleans",content:"New Orleans"}),i.T({name:"york",content:"New York"})],multiselectable:!0,selectionFollowsFocus:!1,defaultSelectedKeys:new Set(["amsterdam"])})},C={render:u.render,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},S={render:u.render,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Listbox comparison" rowHeading="Variant" rows={['default', 'bordered'] as const} columns={sizes} cell={(variant, size) => <Listbox items={createItems()} variant={variant} size={size} aria-label="Choose a fruit" />} />
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <Listbox {...args} items={createItems()} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered'
  },
  render: args => <Listbox {...args} items={createItems()} />
}`,...d.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}>\r
      <div>\r
        <h4>Small</h4>\r
        <Listbox items={createItems()} size="sm" variant="bordered" aria-label="Small" />\r
      </div>\r
      <div>\r
        <h4>Medium</h4>\r
        <Listbox items={createItems()} size="md" variant="bordered" aria-label="Medium" />\r
      </div>\r
      <div>\r
        <h4>Large</h4>\r
        <Listbox items={createItems()} size="lg" variant="bordered" aria-label="Large" />\r
      </div>\r
    </div>
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => <Listbox {...args} items={createGroupedItems()} aria-label="Choose an item" variant="bordered" />
}`,...p.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    variant: 'bordered'
  },
  render: args => <Listbox {...args} items={createItems()} />
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    orientation: 'horizontal',
    variant: 'bordered'
  },
  render: args => <Listbox {...args} items={createGroupedItems()} aria-label="Choose an item" />
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select',
  render: args => <Listbox {...args} items={createItems()} multiselectable defaultSelectedKeys={new Set(['apple', 'cherry'])} variant="bordered" />
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Disabled option',
  render: args => {
    const items: ListboxItemConfig[] = [listboxOption({
      name: 'apple',
      content: 'Apple'
    }), listboxOption({
      name: 'banana',
      content: 'Banana',
      disabled: true
    }), listboxOption({
      name: 'cherry',
      content: 'Cherry'
    })];
    return <Listbox {...args} items={items} variant="bordered" />;
  }
}`,...v.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Long option labels (text truncation)',
  parameters: {
    docs: {
      description: {
        story: 'Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name.'
      }
    }
  },
  render: args => {
    const items: ListboxItemConfig[] = [listboxOption({
      name: 'short',
      content: 'Short'
    }), listboxOption({
      name: 'medium',
      content: 'A moderately long option label'
    }), listboxOption({
      name: 'long',
      content: 'An extremely long option label that demonstrates ellipsis truncation within the list'
    }), listboxOption({
      name: 'normal',
      content: 'Normal option'
    })];
    return <div style={{
      width: 240
    }}>\r
        <Listbox {...args} items={items} variant="bordered" />\r
      </div>;
  }
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Multiword typeahead',
  parameters: {
    docs: {
      description: {
        story: 'Focus the list and type "new y" rapidly to find New York. After a pause, Space changes selection.'
      }
    }
  },
  render: args => <Listbox {...args} aria-label="Cities" variant="bordered" items={[listboxOption({
    name: 'amsterdam',
    content: 'Amsterdam'
  }), listboxOption({
    name: 'orleans',
    content: 'New Orleans'
  }), listboxOption({
    name: 'york',
    content: 'New York'
  })]} multiselectable selectionFollowsFocus={false} defaultSelectedKeys={new Set(['amsterdam'])} />
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},o.d(t,{},{Bordered:d,Controlled:h,DarkMode:S,Default:u,Grouped:p,Horizontal:b,HorizontalGroups:f,LightMode:C,LongOptionLabels:x,MultiSelect:g,MultiwordTypeahead:y,Showcase:c,Sizes:m,WithDisabledOption:v,__namedExportsOrder:["Showcase","Default","Bordered","Sizes","Grouped","Horizontal","HorizontalGroups","MultiSelect","Controlled","WithDisabledOption","LongOptionLabels","MultiwordTypeahead","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,o,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(t=0;t<s;t++)e[t]&&(o=r(e[t]))&&(a&&(a+=" "),a+=o)}else for(o in e)e[o]&&(a&&(a+=" "),a+=o);return a}t.A=function clsx(){for(var e,t,o=0,a="",s=arguments.length;o<s;o++)(e=arguments[o])&&(t=r(e))&&(a&&(a+=" "),a+=t);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,o){var a,n={},u=null,d=null;for(a in void 0!==o&&(u=""+o),void 0!==t.key&&(u=""+t.key),void 0!==t.ref&&(d=t.ref),t)i.call(t,a)&&!c.hasOwnProperty(a)&&(n[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps)void 0===n[a]&&(n[a]=t[a]);return{$$typeof:s,type:e,key:u,ref:d,props:n,_owner:l.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:o}=e,n=(0,a.useRef)(void 0!==t);(0,a.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==t});let i=s.R(e),[l,c]=(0,a.useState)(()=>o),u=(0,a.useRef)(o);return{value:void 0!==t?t:l,onChange:(0,a.useCallback)(e=>{let t="function"==typeof e?e(void 0!==i.current.value?i.current.value:u.current):e;void 0===i.current.value&&(u.current=t,c(()=>t)),i.current.isDisabled||i.current.onChange?.(t)},[i]),reset:(0,a.useCallback)(e=>{let t=i.current;if(void 0!==t.value)return t.value;let o=e?e(u.current,t.defaultValue):t.defaultValue;return u.current=o,c(()=>o),o},[i])}}o.d(t,{},{j:useControlledValue})},"../ui-base/src/hooks/useRovingFocusRecovery.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/utilities/composedTree.ts"),n=o("../ui-base/src/hooks/useCommittedRef.ts");function focusNativeElement(e){s.L(e,"focus")}function getFocusRoot(e){let t=s._(e);return 9===s.c(t)||11===s.c(t)&&null!==s.M(t)?t:s.S(e)}function getKnownShadowRoots(e){let t=new Map,o=e;for(;11===s.c(o);){let e=o;t.set(s.M(e),e),o=getFocusRoot(s.M(e))}return t}function getDeepActiveElement(e,t){let o=getKnownShadowRoots(t),a=s.n(e);for(;a;){let e=o.get(a)??s.i(a),t=e?s.n(e):null;if(!t)break;a=t}return{active:a,isRetargetedHost:null!==a&&o.has(a)}}function hasConnectedOutsideDestination(e,t){let{active:o,isRetargetedHost:a}=getDeepActiveElement(e,t);return null!==o&&o!==s.T(e,"body")&&!!s.T(o,"isConnected")&&!a}function useRovingFocusRecovery(e,t){let o=n.R(t?.focusElement??focusNativeElement),i=(0,a.useRef)(new Map),l=(0,a.useRef)(null),c=(0,a.useCallback)((e,t)=>{let o=i.current.get(e);if(!t&&o){let e=getFocusRoot(o),t=s.n(e),a=s.S(o);if(a&&s.L(a,"hasFocus")&&t&&s.L(o,"contains",[t])){l.current?.stopObservingFocus();let t=s.n(a),n=[a,...getKnownShadowRoots(e).values()],i={root:e,ownerDocument:a,focusMoved:!1,stopObservingFocus:()=>n.forEach(e=>s.L(e,"removeEventListener",["focusin",recordFocusHandoff,!0]))};function recordFocusHandoff(n){let{active:l}=getDeepActiveElement(a,e);l&&l!==t&&l!==s.T(a,"body")&&l!==s.T(a,"documentElement")&&s.T(l,"isConnected")&&!s.L(o,"contains",[l])&&n.composedPath().includes(l)&&(i.focusMoved=!0)}l.current=i,n.forEach(e=>s.L(e,"addEventListener",["focusin",recordFocusHandoff,!0]));let releaseAfterCommit=()=>{i.stopObservingFocus(),l.current===i&&(l.current=null)},c=s.D(a);c?c.queueMicrotask(releaseAfterCommit):queueMicrotask(releaseAfterCommit)}}t?i.current.set(e,t):i.current.delete(e)},[]);return(0,a.useLayoutEffect)(function restoreRemovedRovingItemFocus(){let t=l.current;if(!t)return;l.current=null,t.stopObservingFocus();let{root:a,ownerDocument:n}=t;if(!s.L(n,"hasFocus")||t.focusMoved)return;let c=s.n(a);if(!(!c||!s.T(c,"isConnected")||a===n&&c===s.T(n,"body"))||hasConnectedOutsideDestination(n,a))return;let u="function"==typeof e?e():e;if("function"==typeof e&&hasConnectedOutsideDestination(n,a))return;let d=null===u?void 0:i.current.get(u);d&&s.T(d,"isConnected")&&s.S(d)===n&&s.L(n,"hasFocus")&&o.current(d)}),{elements:i,register:c}}o.d(t,{},{k:useRovingFocusRecovery})},"../ui-base/src/hooks/useVirtualCollection/useFocusedKey.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/utilities/composedTree.ts");function useFocusedKey(){let[e,t]=(0,a.useState)(null);return{focusedKey:e,focusProps:{onFocusCapture(e){let o=null;for(let t of e.nativeEvent.composedPath()){if(t===e.currentTarget)break;if(1===s.c(t)){let e=s.L(t,"getAttribute",["data-virtual-key"]);null!=e&&(o=e)}}t(o)},onBlurCapture(e){e.currentTarget.contains(e.relatedTarget)||t(null)}}}}o.d(t,{},{M:useFocusedKey})},"../ui-base/src/hooks/useVirtualCollection/useVirtualFocus.ts"(e,t,o){var a=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/utilities/composedTree.ts");function ownsFocus(e,t){let o=s.S(e);if(!o||!s.T(e,"isConnected")||!s.L(o,"hasFocus"))return!1;let a=s.n(s._(e));return a===t||!!(a&&s.L(e,"contains",[a]))}function useVirtualFocus({enabled:e,rootRef:t,resolve:o,focus:n,scrollTo:i}){let[l,c]=(0,a.useState)(null),u=(0,a.useRef)(null),d=(0,a.useRef)({enabled:e,resolve:o,focus:n,scrollTo:i});(0,a.useInsertionEffect)(function publishFocusContract(){d.current={enabled:e,resolve:o,focus:n,scrollTo:i}});let m=(0,a.useCallback)(()=>{u.current=null,c(null)},[]),p=(0,a.useCallback)(()=>{let e=u.current;if(!e)return!1;let{key:o,virtual:a,root:s,origin:n}=e;function resolveCurrent(){return u.current===e&&d.current.enabled===a&&(!a||s&&t.current===s&&ownsFocus(s,n))?d.current.resolve(o):null}e.waiting=!1;let i=resolveCurrent();null!==i&&a&&(d.current.scrollTo(o),i=resolveCurrent());let l=null!==i&&d.current.focus(i);if(u.current!==e)return!1;let p=!1===l?null:resolveCurrent();return null!==p&&null===l&&a?(e.waiting=!0,c(o),!1):(m(),!!l&&null!==p&&(e.after?.(p),!0))},[m,t]),b=(0,a.useCallback)((e,o)=>{let a=t.current,n=d.current.enabled,i=n&&a?s.n(s._(a)):null;return u.current={key:e,after:o,virtual:n,root:a,origin:i,waiting:!1},p()},[p,t]);return(0,a.useLayoutEffect)(function finishCommittedFocusRequest(){u.current?.waiting&&p()}),(0,a.useLayoutEffect)(function releaseFocusTransaction(){return()=>{u.current=null}},[]),{pendingKey:l,request:b,focusProps:{onBlurCapture(e){e.currentTarget.contains(e.relatedTarget)||m()}}}}o.d(t,{},{v:useVirtualFocus})},"../ui-base/src/utilities/orderedDestination.ts"(e,t,o){function resolveOrderedMovement(e,t,o=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===t){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return o?"next":"previous";if("ArrowRight"===e)return o?"previous":"next"}}function resolveOrderedDestination(e,t,o,a){if(0===e)return -1;if("first"===o)return 0;if("last"===o)return e-1;if(t<0||t>=e)return"next"===o?0:e-1;let s=t+("next"===o?1:-1);return a?(s+e)%e:Math.min(Math.max(s,0),e-1)}o.d(t,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})}}]);