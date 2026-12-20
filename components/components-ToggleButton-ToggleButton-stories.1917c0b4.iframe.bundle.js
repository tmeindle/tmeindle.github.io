/*! LICENSE: components-ToggleButton-ToggleButton-stories.1917c0b4.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["cp"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/ToggleButton/ToggleButton.stories.tsx"(e,a,t){t.r(a);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("./.storybook/Examples.tsx"),n=t("./src/components/ToggleButton/ToggleButton.tsx");a.default={title:"Components/ToggleButton",component:n.f,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","outline"]},size:{control:"select",options:["sm","md","lg"]},disabled:{control:"boolean"}}};let l={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,s.jsx)(o.U,{label:"Toggle button comparison",rowHeading:"Variant",rows:["default","outline"],columns:o.L,cell:(e,a)=>(0,s.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:[(0,s.jsx)(n.f,{size:a,variant:e,defaultPressed:!0,children:"Bold"}),(0,s.jsx)(n.f,{size:a,variant:e,children:"Italic"})]})})},d={args:{"aria-label":"Bold",children:"B"}},i={args:{"aria-label":"Bold",children:"B",variant:"outline"}},c={args:{"aria-label":"Bold",children:"B",defaultPressed:!0}},u={args:{"aria-label":"Bold",children:"B",size:"sm"}},m={args:{"aria-label":"Bold",children:"B",size:"lg"}},p={args:{"aria-label":"Bold",children:"B",disabled:!0}},g={args:d.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},b={args:d.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Toggle button comparison" rowHeading="Variant" rows={['default', 'outline'] as const} columns={sizes} cell={(variant, size) => <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem'
  }}>\r
          <ToggleButton size={size} variant={variant} defaultPressed>\r
            Bold\r
          </ToggleButton>\r
          <ToggleButton size={size} variant={variant}>\r
            Italic\r
          </ToggleButton>\r
        </div>} />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B'
  }
}`,...d.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B',
    variant: 'outline'
  }
}`,...i.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B',
    defaultPressed: true
  }
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B',
    size: 'sm'
  }
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B',
    size: 'lg'
  }
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Bold',
    children: 'B',
    disabled: true
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},t.d(a,{},{DarkMode:b,Default:d,Disabled:p,Large:m,LightMode:g,Outline:i,Pressed:c,Showcase:l,Small:u,__namedExportsOrder:["Showcase","Default","Outline","Pressed","Small","Large","Disabled","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),n=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,i={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,n={},c=null,u=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(u=a.ref),a)l.call(a,s)&&!i.hasOwnProperty(s)&&(n[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===n[s]&&(n[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:u,props:n,_owner:d.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useCommittedRef.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useCommittedRef(e){let a=(0,s.useRef)(e);return(0,s.useInsertionEffect)(function publishCommittedValue(){a.current=e}),a}t.d(a,{},{R:useCommittedRef})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,n=(0,s.useRef)(void 0!==a);(0,s.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){n.current=void 0!==a});let l=o.R(e),[d,i]=(0,s.useState)(()=>t),c=(0,s.useRef)(t);return{value:void 0!==a?a:d,onChange:(0,s.useCallback)(e=>{let a="function"==typeof e?e(void 0!==l.current.value?l.current.value:c.current):e;void 0===l.current.value&&(c.current=a,i(()=>a)),l.current.isDisabled||l.current.onChange?.(a)},[l]),reset:(0,s.useCallback)(e=>{let a=l.current;if(void 0!==a.value)return a.value;let t=e?e(c.current,a.defaultValue):a.defaultValue;return c.current=t,i(()=>t),t},[l])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("./.storybook/Examples.module.scss");let l={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return l[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:n.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:n.A.example,children:[(0,s.jsx)("h3",{className:n.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:l,cell:d}){let i=(0,o.useId)();return(0,s.jsx)("div",{"aria-labelledby":i,className:n.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:i,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),l.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:t.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),l.map(a=>(0,s.jsx)("td",{children:d(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})},"./src/components/ToggleButton/ToggleButton.tsx"(e,a,t){t.d(a,{f:()=>u});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("../ui-base/src/utilities/forwardRef/index.ts"),l=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=t("../ui-base/src/hooks/useControlledValue/useControlledValue.ts");let i=n.R(function BaseToggleButtonRender({ref:e,children:a,pressed:t,defaultPressed:n=!1,onPressedChange:i,disabled:c=!1,className:u,style:m,id:p,"aria-label":g,"aria-labelledby":b,"aria-describedby":f,tabIndex:h,value:x,onFocus:y}){let{value:v,onChange:_}=d.j({value:t,defaultValue:n,onChange:i,isDisabled:c}),T=(0,l.useCallback)(e=>{let a=e.currentTarget;c||!e.nativeEvent.composedPath().includes(a)||a.matches(":disabled")||_(e=>!e)},[c,_]);return(0,s.jsx)("button",{ref:e,type:"button","aria-pressed":v,"aria-label":g,"aria-labelledby":b,"aria-describedby":f,disabled:c,id:p,className:o.A("reset-lPSGgi6fgN",u),style:m,tabIndex:h,"data-value":x,"data-pressed":v||void 0,onClick:T,onFocus:y,children:a})});i.__docgenInfo={description:`Unstyled accessible toggle button primitive.

Renders a \`<button>\` with \`aria-pressed\` per the W3C APG toggle button pattern.
Space and Enter toggle the pressed state via native button behavior.

@see https://www.w3.org/WAI/ARIA/apg/patterns/button/`,methods:[],displayName:"BaseToggleButton",props:{children:{required:!1,tsType:{name:"ReactNode"},description:"Content inside the button."},pressed:{required:!1,tsType:{name:"boolean"},description:"Controlled pressed state."},defaultPressed:{required:!1,tsType:{name:"boolean"},description:"Initial pressed state for uncontrolled usage. @default false",defaultValue:{value:"false",computed:!1}},onPressedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(pressed: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"pressed"}],return:{name:"void"}}},description:"Called when the pressed state changes."},disabled:{required:!1,tsType:{name:"boolean"},description:"Disables the button.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class on the button."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},id:{required:!1,tsType:{name:"string"},description:"HTML `id`."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of the element labelling the button."},"aria-describedby":{required:!1,tsType:{name:"string"},description:"ID of an element that describes the button."},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index override."},value:{required:!1,tsType:{name:"string"},description:"Group identity. `''` is selectable in multiple mode and clears selection in single mode."},onFocus:{required:!1,tsType:{name:"ReactFocusEventHandler",raw:"React.FocusEventHandler<HTMLButtonElement>",elements:[{name:"HTMLButtonElement"}]},description:"Native focus callback, composed by ToggleGroup's roving focus."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLButtonElement"}],raw:"Ref<HTMLButtonElement>"},description:""}}};var c={toggleButton:"toggleButton-L_h_OEI7Kk",default:"default-ibjw8WS78z",outline:"outline-NK9JUYifgq",sm:"sm-MJO81iPDDZ",md:"md-tBJGQ7WJXP",lg:"lg-V_v2krNR6h"};let u=n.R(function ToggleButtonRender({ref:e,variant:a="default",size:t="md",className:n,...l}){let d=o.A(c.toggleButton,c[a],c[t],n);return(0,s.jsx)(i,{ref:e,...l,className:d})});u.__docgenInfo={description:"Styled toggle button. ARIA logic lives in BaseToggleButton.",methods:[],displayName:"ToggleButton",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1}}}}}]);