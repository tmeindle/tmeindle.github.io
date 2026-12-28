/*! LICENSE: components-Rating-stories-Rating-stories.ed31e9e2.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["dr"],{"./src/components/Rating/stories/Rating.stories.tsx"(e,a,t){t.r(a);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("./src/components/GridLayout/GridLayout.tsx"),i=t("./stories/support/Examples.tsx"),l=t("../ui-base/src/hooks/useFormField/useFormField.ts"),d=t("../ui-base/src/components/BaseRating/internal/ratingValues.ts"),c=t("./src/components/Rating/Rating.tsx");a.default={title:"Components/Rating",component:c.G,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},max:{control:{type:"number",min:0,max:100}},step:{control:"number"},disabled:{control:"boolean"},readOnly:{control:"boolean"}}};let u={name:"Rating sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(i.J,{children:i.L.map(e=>(0,s.jsx)(i.R,{title:i.h(e),children:(0,s.jsx)(c.G,{size:e,"aria-label":"Rate the delivery",max:5,step:.5,defaultValue:3.5})},e))})},m={args:{"aria-label":"Product rating",defaultValue:3,max:5,size:"md"}},p={args:{"aria-label":"Small rating",defaultValue:4,max:5,size:"sm"}},g={args:{"aria-label":"Half-star rating",defaultValue:3.5,step:.5,size:"lg"},parameters:{docs:{description:{story:"Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star."}}}},f={args:{"aria-label":"Service rating",defaultValue:3.5,max:4.2,step:.5},parameters:{docs:{description:{story:"Press End to select 4.2. The next decrease selects 4."}}}},b={args:{...g.args,dir:"rtl"},parameters:{docs:{description:{story:"In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value."}}}},v={args:{...g.args,dir:"ltr",style:{direction:"rtl"}},parameters:{docs:{description:{story:"Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir."}}}},h={args:{"aria-label":"Large rating",defaultValue:2,max:5,size:"lg"}},y={args:{"aria-label":"Read-only rating",value:4,max:5,readOnly:!0,size:"md"}},x={args:{"aria-label":"Disabled rating",value:3,max:5,disabled:!0,size:"md"}};function FieldCompositionTemplate(){let[e,a]=(0,o.useState)(0),t=l.W({error:0===e?"Choose a rating before continuing.":void 0});return(0,s.jsxs)(n.J,{justifyItems:"start",gap:"xs",children:[(0,s.jsx)("span",{...t.groupLabelProps,children:"Product rating"}),(0,s.jsx)(c.G,{...t.groupProps,"aria-invalid":t.hasError||void 0,value:e,onChange:a}),t.errorMessage?(0,s.jsx)("span",{...t.errorProps,children:t.errorMessage}):null]})}let S={render:()=>(0,s.jsx)(FieldCompositionTemplate,{}),parameters:{docs:{description:{story:"Use `useFormField.groupProps` to name and describe the slider, and `field.hasError` to set its invalid state."}}}};function ControlledTemplate({defaultValue:e=3,value:a=e,onChange:t,...n}){let[i,l]=(0,o.useState)(a),{max:u,step:m}=d.g(n.max??5,n.step??1),p=d.t(i,m,u),[g,f]=(0,o.useState)(a);function handleChange(e){l(e),t?.(e)}return Object.is(g,a)||(f(a),l(a)),(0,s.jsxs)("div",{children:[(0,s.jsx)(c.G,{...n,value:i,onChange:handleChange}),(0,s.jsxs)("p",{style:{marginTop:8},children:["Rating: ",p," / ",u]})]})}let C={args:{"aria-label":"Controlled rating",value:3,max:5,size:"lg"},render:e=>(0,s.jsx)(ControlledTemplate,{...e})},k={args:m.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},w={args:m.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Rating sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <Rating size={size} aria-label="Rate the delivery" max={5} step={0.5} defaultValue={3.5} />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Product rating',
    defaultValue: 3,
    max: 5,
    size: 'md',
  },
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Small rating',
    defaultValue: 4,
    max: 5,
    size: 'sm',
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Half-star rating',
    defaultValue: 3.5,
    step: 0.5,
    size: 'lg',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Click or tap either half of a star. Arrow keys move by half a star; Page Up and Page Down move by two rating steps, or one star.',
      },
    },
  },
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Service rating',
    defaultValue: 3.5,
    max: 4.2,
    step: 0.5,
  },
  parameters: {
    docs: {
      description: { story: 'Press End to select 4.2. The next decrease selects 4.' },
    },
  },
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { ...HalfStars.args, dir: 'rtl' },
  parameters: {
    docs: {
      description: {
        story: 'In RTL, the right half selects the lower fractional value. Right/Up arrows increase the slider value.',
      },
    },
  },
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { ...HalfStars.args, dir: 'ltr', style: { direction: 'rtl' } },
  parameters: {
    docs: {
      description: {
        story: 'Effective CSS direction controls fractional selection and paint, including when it overrides HTML dir.',
      },
    },
  },
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Large rating',
    defaultValue: 2,
    max: 5,
    size: 'lg',
  },
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Read-only rating',
    value: 4,
    max: 5,
    readOnly: true,
    size: 'md',
  },
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Disabled rating',
    value: 3,
    max: 5,
    disabled: true,
    size: 'md',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <FieldCompositionTemplate />,
  parameters: {
    docs: {
      description: {
        story:
          'Use \`useFormField.groupProps\` to name and describe the slider, and \`field.hasError\` to set its invalid state.',
      },
    },
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Controlled rating',
    value: 3,
    max: 5,
    size: 'lg',
  },
  render: (args) => <ControlledTemplate {...args} />,
}`,...C.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...k.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...w.parameters?.docs?.source}}},t.d(a,{},{Controlled:C,DarkMode:w,Default:m,Disabled:x,FieldComposition:S,FractionalMaximum:f,HalfStars:g,HalfStarsCSSDirection:v,HalfStarsRTL:b,Large:h,LightMode:k,ReadOnly:y,Showcase:u,Small:p,__namedExportsOrder:["Showcase","Default","Small","HalfStars","FractionalMaximum","HalfStarsRTL","HalfStarsCSSDirection","Large","ReadOnly","Disabled","FieldComposition","Controlled","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},c=null,u=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(u=a.ref),a)i.call(a,s)&&!d.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:u,props:n,_owner:l.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,n=(0,s.useRef)(void 0!==a);(0,s.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==a});let i=o.R(e),[l,d]=(0,s.useState)(()=>t),c=(0,s.useRef)(t);return{value:void 0!==a?a:l,onChange:(0,s.useCallback)(e=>{let a="function"==typeof e?e(void 0!==i.current.value?i.current.value:c.current):e;void 0===i.current.value&&(c.current=a,d(()=>a)),i.current.isDisabled||i.current.onChange?.(a)},[i]),reset:(0,s.useCallback)(e=>{let a=i.current;if(void 0!==a.value)return a.value;let t=e?e(c.current,a.defaultValue):a.defaultValue;return c.current=t,d(()=>t),t},[i])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/hooks/useFormField/useFormField.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useFormField({id:e,helperText:a,error:t,"aria-describedby":o}){let n=(0,s.useId)(),i=e??n,l=!!t,d="string"==typeof t&&t.length>0?t:void 0,c=null!=d?`${i}-error`:void 0,u=null==a||l?void 0:`${i}-helper`,m=[o,c??u].filter(Boolean),p=m.length>0?m.join(" "):void 0;return{resolvedId:i,hasError:l,errorMessage:d,errorId:c,helperId:u,ariaDescribedby:p,labelProps:{htmlFor:i},groupLabelProps:{id:`${i}-label`},groupProps:{id:i,"aria-labelledby":`${i}-label`,"aria-describedby":p},controlProps:{id:i,"aria-describedby":p,"aria-invalid":!!l||void 0},errorProps:{id:c??`${i}-error`,role:"alert"},helperProps:{id:u??`${i}-helper`}}}t.d(a,{},{W:useFormField})},"../ui-base/src/internal/dom/bindDocumentPointerListeners.ts"(e,a,t){var s=t("../ui-base/src/internal/dom/composedTree.ts");function bindDocumentPointerListeners(e,a,t=!1){for(let[o,n]of a)s.L(e,"addEventListener",[o,n,t]);let o=!0;return()=>{if(o)for(let[n,i]of(o=!1,a))s.L(e,"removeEventListener",[n,i,t])}}t.d(a,{},{V:bindDocumentPointerListeners})},"../ui-base/src/internal/dom/isComposingKeyboardEvent.ts"(e,a,t){function isComposingKeyboardEvent(e){let a="nativeEvent"in e?e.nativeEvent:e;return a.isComposing||229===a.keyCode}t.d(a,{},{f:isComposingKeyboardEvent})},"../ui-base/src/internal/dom/observeDomOwnership.ts"(e,a,t){var s=t("../ui-base/src/internal/dom/composedTree.ts");function walkPhysicalAncestry(e,a){let t=e;for(;t;){let e=s.m(t);a(t,e),t=e??s.M(t)}}function createDomOwnershipObserver(e){let a,t,s=new Map;return{update:function update(o,n=MutationObserver){if(t===n&&s.size===o.size){let e=s.entries();if(Array.from(o).every(([a,t])=>{let s=e.next().value;return s?.[0]===a&&s[1]===t}))return!1}a?.disconnect();let i=t===n&&a?a:new n(e);for(let[e,l]of(t=n,s=o,a=i,s))i.observe(e,l);return!0},disconnect:function disconnect(){a?.disconnect(),a=void 0,t=void 0,s=new Map}}}t.d(a,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})},"../ui-base/src/internal/dom/observeGestureHost.ts"(e,a,t){var s=t("../ui-base/src/internal/dom/composedTree.ts"),o=t("../ui-base/src/internal/dom/observeDomOwnership.ts");let n=new WeakSet,i=new WeakMap;function isDocumentTransition(e,a,t){return e.isTrusted&&s.T(e,"target")===a&&s.T(e,"currentTarget")===t}function retireDocument(e,a,t){if(n.add(e),!t.persisted)return void i.get(e)?.();function onPageShow(t){isDocumentTransition(t,e,a)&&t.persisted&&s.D(e)===a&&s.Z(a,"document")===e&&(release(),n.delete(e))}function release(){s.L(a,"removeEventListener",["pageshow",onPageShow,!0]),i.delete(e)}i.has(e)||(i.set(e,release),s.L(a,"addEventListener",["pageshow",onPageShow,!0]))}function*walkGestureDocuments(e){let a=new Set,t=e;for(;t;){let e=s.S(t);if(!e||a.has(e))return;a.add(e);let o=s.D(e);yield{target:t,ownerDocument:e,view:o},t=(o&&s.Z(o,"frameElement"))??null}}function isCurrentGestureHost({target:e,ownerDocument:a}){if(s.S(e)!==a)return!1;for(let a of walkGestureDocuments(e))if(!a.view||n.has(a.ownerDocument)||!0!==s.T(a.target,"isConnected"))return!1;return!0}function observeGestureHost(e,a){let t=!1,n=o.g(()=>{!t&&a()&&observeAncestry()}),i={childList:!0},l=new Map;function observeDocument(e,o){let listener=s=>{!t&&isDocumentTransition(s,e,o)&&(retireDocument(e,o,s),a())};s.L(o,"addEventListener",["pagehide",listener,!0]),l.set(e,{view:o,listener})}function observeAncestry(){let a=new Map,t=new Set;for(let{target:s,ownerDocument:n,view:d}of walkGestureDocuments(e))o.I(s,(e,t)=>{t&&a.set(t,i)}),t.add(n),d&&!l.has(n)&&observeDocument(n,d);for(let[e,{view:a,listener:o}]of l)t.has(e)||(s.L(a,"removeEventListener",["pagehide",o,!0]),l.delete(e));n.update(a)}return observeAncestry(),()=>{for(let{view:e,listener:a}of(t=!0,n.disconnect(),l.values()))s.L(e,"removeEventListener",["pagehide",a,!0]);l.clear()}}t.d(a,{},{M:observeGestureHost,X:isCurrentGestureHost})},"../ui-base/src/internal/dom/resolveKeyboardCommand.ts"(e,a,t){var s=t("../ui-base/src/internal/dom/isComposingKeyboardEvent.ts");function keyboardBindings(e,a){return e.map(e=>({key:e,modifiers:a,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let o=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),n=plainAndShiftBindings(["Enter"," "]),i=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,a){let t="nativeEvent"in e?e.nativeEvent:e;if(!t.getModifierState?.("AltGraph"))return a.find(({key:a,modifiers:t})=>a===e.key&&e.altKey===(t?.includes("Alt")??!1)&&e.ctrlKey===(t?.includes("Control")??!1)&&e.metaKey===(t?.includes("Meta")??!1)&&e.shiftKey===(t?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,a){let t="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||t.defaultPrevented||s.f(e))return{kind:"ignored"};let o=matchKeyboardCommand(e,a);return void 0===o?{kind:"unbound"}:{kind:"command",command:o}}t.d(a,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:o,j:n,m:i,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);