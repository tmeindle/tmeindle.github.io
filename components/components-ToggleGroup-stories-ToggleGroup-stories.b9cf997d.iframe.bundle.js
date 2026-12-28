/*! LICENSE: components-ToggleGroup-stories-ToggleGroup-stories.b9cf997d.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["o"],{"./src/components/ToggleGroup/stories/ToggleGroup.stories.tsx"(e,o,t){t.r(o);var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("./stories/support/Examples.tsx"),s=t("./src/components/ToggleGroup/ToggleGroup.tsx"),i=t("./src/components/ToggleButton/ToggleButton.tsx");o.default={title:"Components/ToggleGroup",component:s.O,tags:["autodocs"],parameters:{docs:{description:{component:"Selection and roving focus are owned by BaseToggleGroup, including same-origin iframe and shadow-root focus. Stylesheets belong to the rendered document or shadow scope."}}},argTypes:{size:{control:"select",options:["sm","md","lg"]},type:{control:"select",options:["single","multiple"]}}};let l={name:"Selection modes and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(n.U,{label:"Toggle group comparison",rowHeading:"Selection",rows:["single","multiple"],columns:n.L,cell:(e,o)=>(0,a.jsxs)(s.O,{size:o,"aria-label":"Formatting",..."single"===e?{type:"single",defaultValue:"bold"}:{type:"multiple",defaultValue:["bold","italic"]},children:[(0,a.jsx)(i.f,{value:"bold",size:o,children:"Bold"}),(0,a.jsx)(i.f,{value:"italic",size:o,children:"Italic"}),(0,a.jsx)(i.f,{value:"underline",size:o,children:"Underline"})]})})},d={args:{type:"single","aria-label":"Text formatting"},render:e=>(0,a.jsxs)(s.O,{...e,children:[(0,a.jsx)(i.f,{value:"bold","aria-label":"Bold",size:e.size,children:"B"}),(0,a.jsx)(i.f,{value:"italic","aria-label":"Italic",size:e.size,children:"I"}),(0,a.jsx)(i.f,{value:"underline","aria-label":"Underline",size:e.size,children:"U"})]})},u={...d,args:{type:"multiple","aria-label":"Text formatting"}},c={...d,args:{...d.args,orientation:"vertical",style:{flexDirection:"column"}}},m={args:{size:"sm","aria-label":"Text formatting"},render:e=>(0,a.jsxs)(s.O,{...e,children:[(0,a.jsx)(i.f,{value:"bold","aria-label":"Bold",size:e.size,children:"B"}),(0,a.jsx)(i.f,{value:"italic","aria-label":"Italic",size:e.size,children:"I"})]})},g={...d,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},p={...d,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Selection modes and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Toggle group comparison"
      rowHeading="Selection"
      rows={['single', 'multiple'] as const}
      columns={sizes}
      cell={(type, size) => (
        <ToggleGroup
          size={size}
          aria-label="Formatting"
          {...(type === 'single'
            ? { type: 'single' as const, defaultValue: 'bold' }
            : { type: 'multiple' as const, defaultValue: ['bold', 'italic'] })}
        >
          <ToggleButton value="bold" size={size}>
            Bold
          </ToggleButton>
          <ToggleButton value="italic" size={size}>
            Italic
          </ToggleButton>
          <ToggleButton value="underline" size={size}>
            Underline
          </ToggleButton>
        </ToggleGroup>
      )}
    />
  ),
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { type: 'single', 'aria-label': 'Text formatting' },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleButton value="bold" aria-label="Bold" size={args.size}>
        B
      </ToggleButton>
      <ToggleButton value="italic" aria-label="Italic" size={args.size}>
        I
      </ToggleButton>
      <ToggleButton value="underline" aria-label="Underline" size={args.size}>
        U
      </ToggleButton>
    </ToggleGroup>
  ),
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Single,
  args: { type: 'multiple', 'aria-label': 'Text formatting' },
}`,...u.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...Single,
  args: { ...Single.args, orientation: 'vertical', style: { flexDirection: 'column' } },
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { size: 'sm', 'aria-label': 'Text formatting' },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleButton value="bold" aria-label="Bold" size={args.size}>
        B
      </ToggleButton>
      <ToggleButton value="italic" aria-label="Italic" size={args.size}>
        I
      </ToggleButton>
    </ToggleGroup>
  ),
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Single,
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
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Single,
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
}`,...p.parameters?.docs?.source}}},t.d(o,{},{DarkMode:p,LightMode:g,Multiple:u,Showcase:l,Single:d,Small:m,Vertical:c,__namedExportsOrder:["Showcase","Single","Multiple","Vertical","Small","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,o){function r(e){var o,t,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(o=0;o<n;o++)e[o]&&(t=r(e[o]))&&(a&&(a+=" "),a+=t)}else for(t in e)e[t]&&(a&&(a+=" "),a+=t);return a}o.A=function clsx(){for(var e,o,t=0,a="",n=arguments.length;t<n;t++)(e=arguments[t])&&(o=r(e))&&(a&&(a+=" "),a+=o);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,o,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),s=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,o,t){var a,s={},u=null,c=null;for(a in void 0!==t&&(u=""+t),void 0!==o.key&&(u=""+o.key),void 0!==o.ref&&(c=o.ref),o)i.call(o,a)&&!d.hasOwnProperty(a)&&(s[a]=o[a]);if(e&&e.defaultProps)for(a in o=e.defaultProps)void 0===s[a]&&(s[a]=o[a]);return{$$typeof:n,type:e,key:u,ref:c,props:s,_owner:l.current}}o.Fragment=s,o.jsx=q,o.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,o,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,o,t){var a=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:o,defaultValue:t}=e,s=(0,a.useRef)(void 0!==o);(0,a.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){s.current=void 0!==o});let i=n.R(e),[l,d]=(0,a.useState)(()=>t),u=(0,a.useRef)(t);return{value:void 0!==o?o:l,onChange:(0,a.useCallback)(e=>{let o="function"==typeof e?e(void 0!==i.current.value?i.current.value:u.current):e;void 0===i.current.value&&(u.current=o,d(()=>o)),i.current.isDisabled||i.current.onChange?.(o)},[i]),reset:(0,a.useCallback)(e=>{let o=i.current;if(void 0!==o.value)return o.value;let t=e?e(u.current,o.defaultValue):o.defaultValue;return u.current=t,d(()=>t),t},[i])}}t.d(o,{},{j:useControlledValue})},"../ui-base/src/internal/collections/orderedDestination.ts"(e,o,t){function resolveOrderedMovement(e,o,t=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===o){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return t?"next":"previous";if("ArrowRight"===e)return t?"previous":"next"}}function resolveOrderedDestination(e,o,t,a){if(0===e)return -1;if("first"===t)return 0;if("last"===t)return e-1;if(o<0||o>=e)return"next"===t?0:e-1;let n=o+("next"===t?1:-1);return a?(n+e)%e:Math.min(Math.max(n,0),e-1)}t.d(o,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})},"../ui-base/src/internal/dom/isComposingKeyboardEvent.ts"(e,o,t){function isComposingKeyboardEvent(e){let o="nativeEvent"in e?e.nativeEvent:e;return o.isComposing||229===o.keyCode}t.d(o,{},{f:isComposingKeyboardEvent})},"../ui-base/src/internal/dom/resolveKeyboardCommand.ts"(e,o,t){var a=t("../ui-base/src/internal/dom/isComposingKeyboardEvent.ts");function keyboardBindings(e,o){return e.map(e=>({key:e,modifiers:o,command:e}))}function plainAndShiftBindings(e){return[...keyboardBindings(e),...keyboardBindings(e,["Shift"])]}let n=plainAndShiftBindings(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"]),s=plainAndShiftBindings(["Enter"," "]),i=keyboardBindings(["Escape"]);function matchKeyboardCommand(e,o){let t="nativeEvent"in e?e.nativeEvent:e;if(!t.getModifierState?.("AltGraph"))return o.find(({key:o,modifiers:t})=>o===e.key&&e.altKey===(t?.includes("Alt")??!1)&&e.ctrlKey===(t?.includes("Control")??!1)&&e.metaKey===(t?.includes("Meta")??!1)&&e.shiftKey===(t?.includes("Shift")??!1))?.command}function resolveKeyboardCommand(e,o){let t="nativeEvent"in e?e.nativeEvent:e;if(e.defaultPrevented||t.defaultPrevented||a.f(e))return{kind:"ignored"};let n=matchKeyboardCommand(e,o);return void 0===n?{kind:"unbound"}:{kind:"command",command:n}}t.d(o,{},{E:keyboardBindings,F:[{key:"ContextMenu",command:"openContextMenu"},{key:"F10",modifiers:["Shift"],command:"openContextMenu"}],L:resolveKeyboardCommand,W:matchKeyboardCommand,_:n,j:s,m:i,y:[{key:"Tab",command:"tabForward"},{key:"Tab",modifiers:["Shift"],command:"tabBackward"}]})}}]);