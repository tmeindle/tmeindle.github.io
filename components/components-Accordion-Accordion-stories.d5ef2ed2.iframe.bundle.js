/*! LICENSE: components-Accordion-Accordion-stories.d5ef2ed2.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["pg"],{"./src/components/Accordion/Accordion.stories.tsx"(e,t,a){a.r(t),a.d(t,{Bordered:()=>C,Controlled:()=>R,DarkMode:()=>D,Default:()=>j,DefaultOpen:()=>_,LightMode:()=>P,Showcase:()=>S,SingleExpand:()=>z,Sizes:()=>k,ThemeTokenOverrides:()=>E,__namedExportsOrder:()=>I,default:()=>A});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./.storybook/Examples.tsx"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/utilities/resolveKeyboardCommand.ts"),l=a("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),c=a("../ui-base/src/utilities/composeRefs/index.ts"),u=a("../ui-base/src/utilities/forwardRef/index.ts"),m=a("../ui-base/src/utilities/encodeIdPart.ts"),p=a("../ui-base/src/utilities/CollapsibleFocusBoundary.tsx"),h=a("../ui-base/src/utilities/focusability.ts"),f=a("../ui-base/src/utilities/orderedDestination.ts");let v=["ArrowUp","ArrowDown","Home","End"],g=[...d.E(v),...d.E(v,["Shift"])];function AccordionSection({item:e,open:t,buttonId:a,panelId:s,headingLevel:d,useRegion:l,headerRef:u,headerClassName:m,panelClassName:h,onToggle:f,onHeaderKeyDown:v}){let g=(0,o.useRef)(null),b=(0,o.useRef)(null),x=c.s(g,u),y=`h${d}`;return(0,n.jsx)(p.L,{open:t,panelRef:b,triggerRef:g,children:(0,n.jsxs)("div",{children:[(0,n.jsx)(y,{style:{margin:0},children:(0,n.jsx)("button",{ref:x,id:a,type:"button",className:i.A("button-pZFkdm2ldg",m),"aria-expanded":t,"aria-controls":s,"aria-disabled":e.disabled||void 0,disabled:e.disabled,"data-open":t||void 0,"data-disabled":e.disabled||void 0,onClick:e=>{e.defaultPrevented||e.nativeEvent.defaultPrevented||e.nativeEvent.composedPath().includes(e.currentTarget)&&f()},onKeyDown:v,children:e.header()})}),(0,n.jsx)("div",{ref:b,id:s,className:i.A("panel-NMSJzvY87L",h),role:l?"region":void 0,"aria-labelledby":l?a:void 0,hidden:!t,"data-open":t||void 0,children:e.children()})]})})}let b=u.R(function BaseAccordionRender({ref:e,items:t,expandedKeys:a,defaultExpandedKeys:s,onExpandedChange:i,multiple:c=!0,headingLevel:u=3,id:p,"aria-label":v,"aria-labelledby":b,className:x,headerClassName:y,panelClassName:w}){let A=(0,o.useId)(),S=p??A,j=(0,o.useRef)(new Map),C=(0,o.useMemo)(()=>new Map(t.map(({name:e})=>[e,t=>{t?j.current.set(e,t):j.current.delete(e)}])),[t,j]),{value:_,onChange:k}=l.j({value:a,defaultValue:s??new Set,onChange:i}),E=(0,o.useCallback)(e=>{k(t=>{let a=new Set(t??[]);return a.has(e)?a.delete(e):(c||a.clear(),a.add(e)),a})},[c,k]),z=(0,o.useCallback)(e=>{if(!e.nativeEvent.composedPath().includes(e.currentTarget))return;let a=d.L(e,g);if("command"!==a.kind)return;let n=t.flatMap(e=>{let t=j.current.get(e.name);return!e.disabled&&t?.isConnected&&h.K(t)?[t]:[]}),o=n.indexOf(e.currentTarget);o<0||(e.preventDefault(),n[f.Q(n.length,o,{ArrowUp:"previous",ArrowDown:"next",Home:"first",End:"last"}[a.command],!0)]?.focus())},[t,j]),R=t.length<=6;return(0,n.jsx)("div",{ref:e,role:"group",className:x,"aria-label":v,"aria-labelledby":b,children:t.map(e=>{let t=_?.has(e.name)??!1,a=m.h(e.name),o=`${S}-${a}-accordion-trigger`,s=`${S}-${a}-accordion-content`;return(0,n.jsx)(AccordionSection,{item:e,open:t,buttonId:o,panelId:s,headingLevel:u,useRegion:R,headerRef:C.get(e.name),headerClassName:y,panelClassName:w,onToggle:()=>E(e.name),onHeaderKeyDown:z},e.name)})})});b.__docgenInfo={description:`Unstyled, accessible accordion primitive.

Implements the [WAI-ARIA Accordion Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

Renders a set of heading+button pairs with collapsible panels.
Supports single or multiple expand modes, keyboard navigation between headers,
and controlled/uncontrolled expanded state.

@example
\`\`\`tsx
<BaseAccordion items={[
  { name: 'section1', header: () => 'Section 1', children: () => <p>Content 1</p> },
  { name: 'section2', header: () => 'Section 2', children: () => <p>Content 2</p> },
]} />
\`\`\``,methods:[],displayName:"BaseAccordion",props:{multiple:{defaultValue:{value:"true",computed:!1},required:!1},headingLevel:{defaultValue:{value:"3",computed:!1},required:!1}}};var x={wrapper:"wrapper-GGXy7g1Dyo","variant-bordered":"variant-bordered-qPwOagQYS0",variantBordered:"variant-bordered-qPwOagQYS0",header:"header-UAE_cRoWes",headerLabel:"headerLabel-gCSrsqYa8I",chevron:"chevron-KGEnNGc1U8","size-sm":"size-sm-T3rr6s8iFA",sizeSm:"size-sm-T3rr6s8iFA","size-md":"size-md-lFM_cqvio3",sizeMd:"size-md-lFM_cqvio3","size-lg":"size-lg-ljITZPyPAA",sizeLg:"size-lg-ljITZPyPAA"};function Chevron(){return(0,n.jsx)("span",{className:x.chevron,"aria-hidden":"true",children:(0,n.jsx)("svg",{viewBox:"0 0 16 16",fill:"none",children:(0,n.jsx)("path",{d:"M6 4l4 4-4 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})}let y=u.R(function AccordionRender({ref:e,variant:t="default",size:a="md",className:o,items:s,...d}){let l=i.A(x.wrapper,x[`variant-${t}`],o),c=i.A(x.header,x[`size-${a}`]),u=i.A(x.panel,x[`size-${a}`]),m=s.map(e=>({...e,header:()=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("span",{className:x.headerLabel,children:e.header()}),(0,n.jsx)(Chevron,{})]})}));return(0,n.jsx)(b,{ref:e,...d,items:m,className:l,headerClassName:c,panelClassName:u})});y.__docgenInfo={description:`Styled accordion component.

Wraps \`BaseAccordion\` with variant and size styles. Each header automatically
includes a chevron indicator that rotates on expand.

@example
\`\`\`tsx
<Accordion
  variant="bordered"
  items={[
    { name: 'faq1', header: () => 'What is an accordion?', children: () => <p>A vertically stacked set of expandable sections.</p> },
    { name: 'faq2', header: () => 'How does it work?', children: () => <p>Click a header to reveal its content.</p> },
  ]}
/>
\`\`\``,methods:[],displayName:"Accordion",props:{variant:{defaultValue:{value:"'default'",computed:!1},required:!1},size:{defaultValue:{value:"'md'",computed:!1},required:!1}}};let w=[{name:"what",header:()=>"What is an accordion?",children:()=>(0,n.jsx)("p",{children:"An accordion is a vertically stacked set of interactive headings that each reveal or hide a section of content."})},{name:"when",header:()=>"When should I use an accordion?",children:()=>(0,n.jsx)("p",{children:"Use an accordion to reduce scrolling when presenting multiple sections of content on a single page."})},{name:"accessibility",header:()=>"Is it accessible?",children:()=>(0,n.jsx)("p",{children:"Yes! This accordion implements the WAI-ARIA Accordion Pattern with full keyboard navigation and ARIA attributes."})}];var A={title:"Components/Accordion",component:y,tags:["autodocs"],parameters:{docs:{description:{component:"Styled accordion component with variant, size, and automatic chevron indicator. Wraps BaseAccordion."}}},args:{items:w}};let S={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(s.U,{label:"Accordion comparison",rowHeading:"Variant",rows:["default","bordered"],columns:s.L,cell:(e,t)=>(0,n.jsx)(y,{items:w,variant:e,size:t,defaultExpandedKeys:new Set(["what"])})})},j={},C={args:{variant:"bordered"}},_={args:{variant:"bordered",defaultExpandedKeys:new Set(["what"])}},k={render:()=>(0,n.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:32},children:["sm","md","lg"].map(e=>(0,n.jsxs)("div",{children:[(0,n.jsxs)("h3",{style:{marginBottom:8},children:["Size: ",e]}),(0,n.jsx)(y,{items:w,size:e,variant:"bordered",defaultExpandedKeys:new Set(["what"])})]},e))})},E={render:()=>(0,n.jsx)("section",{"aria-label":"Accordion with custom theme tokens",style:{"--ui-base-spacing-16":"24px","--ui-base-sizing-16":"20px","--ui-font-size-16":"1.125rem","--ui-base-duration-150":"250ms"},children:(0,n.jsx)(y,{items:w,variant:"bordered",defaultExpandedKeys:new Set(["what"])})})},z={args:{variant:"bordered",multiple:!1,defaultExpandedKeys:new Set(["what"])}};function ControlledTemplate(e){let[t,a]=(0,o.useState)(new Set(["what"]));return(0,n.jsxs)("div",{children:[(0,n.jsxs)("div",{style:{marginBottom:8},children:[(0,n.jsx)("strong",{children:"Expanded:"})," ",JSON.stringify([...t]),(0,n.jsx)("button",{type:"button",onClick:()=>a(new Set),style:{marginLeft:8},children:"Collapse All"}),(0,n.jsx)("button",{type:"button",onClick:()=>a(new Set(w.map(e=>e.name))),style:{marginLeft:8},children:"Expand All"})]}),(0,n.jsx)(y,{...e,expandedKeys:t,onExpandedChange:a,variant:"bordered"})]})}let R={render:e=>(0,n.jsx)(ControlledTemplate,{...e})},P={globals:{theme:"light"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},D={globals:{theme:"dark"},decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})]},I=["Showcase","Default","Bordered","DefaultOpen","Sizes","ThemeTokenOverrides","SingleExpand","Controlled","LightMode","DarkMode"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Accordion comparison" rowHeading="Variant" rows={['default', 'bordered'] as const} columns={sizes} cell={(variant, size) => <Accordion items={faqItems} variant={variant} size={size} defaultExpandedKeys={new Set(['what'])} />} />
}`,...S.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:"{}",...j.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered'
  }
}`,...C.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered',
    defaultExpandedKeys: new Set(['what'])
  }
}`,..._.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 32
  }}>\r
      {(['sm', 'md', 'lg'] as const).map(size => <div key={size}>\r
          <h3 style={{
        marginBottom: 8
      }}>Size: {size}</h3>\r
          <Accordion items={faqItems} size={size} variant="bordered" defaultExpandedKeys={new Set(['what'])} />\r
        </div>)}\r
    </div>
}`,...k.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <section aria-label="Accordion with custom theme tokens" style={{
    '--ui-base-spacing-16': '24px',
    '--ui-base-sizing-16': '20px',
    '--ui-font-size-16': '1.125rem',
    '--ui-base-duration-150': '250ms'
  }}>\r
      <Accordion items={faqItems} variant="bordered" defaultExpandedKeys={new Set(['what'])} />\r
    </section>
}`,...E.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'bordered',
    multiple: false,
    defaultExpandedKeys: new Set(['what'])
  }
}`,...z.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />
}`,...R.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,a,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(a=r(e[t]))&&(n&&(n+=" "),n+=a)}else for(a in e)e[a]&&(n&&(n+=" "),n+=a);return n}t.A=function clsx(){for(var e,t,a=0,n="",o=arguments.length;a<o;a++)(e=arguments[a])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),s=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,a){var n,s={},c=null,u=null;for(n in void 0!==a&&(c=""+a),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(u=t.ref),t)i.call(t,n)&&!l.hasOwnProperty(n)&&(s[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps)void 0===s[n]&&(s[n]=t[n]);return{$$typeof:o,type:e,key:c,ref:u,props:s,_owner:d.current}}t.Fragment=s,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,t,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("../ui-base/src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:a}=e,s=(0,n.useRef)(void 0!==t);(0,n.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){s.current=void 0!==t});let i=o.R(e),[d,l]=(0,n.useState)(()=>a),c=(0,n.useRef)(a);return{value:void 0!==t?t:d,onChange:(0,n.useCallback)(e=>{let t="function"==typeof e?e(void 0!==i.current.value?i.current.value:c.current):e;void 0===i.current.value&&(c.current=t,l(()=>t)),i.current.isDisabled||i.current.onChange?.(t)},[i]),reset:(0,n.useCallback)(e=>{let t=i.current;if(void 0!==t.value)return t.value;let a=e?e(c.current,t.defaultValue):t.defaultValue;return c.current=a,l(()=>a),a},[i])}}a.d(t,{},{j:useControlledValue})},"../ui-base/src/utilities/CollapsibleFocusBoundary.tsx"(e,t,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("../ui-base/src/utilities/composedTree.ts"),s=a("../ui-base/src/utilities/focusability.ts");function isAvailableTrigger(e){return e.isConnected&&s.K(e)}function getShadowRoot(e){let t=o._(e);return 11===o.c(t)&&null!==o.M(t)?t:null}function getPanelActiveElement(e){let t=null;for(let a=getShadowRoot(e);a&&!(t=o.n(a));a=getShadowRoot(o.M(a)));for(t??=o.n(e.ownerDocument);t;){let e=o.i(t)?o.n(o.i(t)):null;if(!e)return t;t=e}return null}function containsPanelFocus(e,t){return!!o.W(e,t)||Array.from(e.querySelectorAll("slot")).some(e=>o.z(e,"slot")&&e.assignedElements({flatten:!0}).some(e=>o.W(e,t)))}function hasActiveElementWithinPanel(e){if(!o.L(e.ownerDocument,"hasFocus"))return!1;let t=getPanelActiveElement(e);return null!==t&&containsPanelFocus(e,t)}function didFocusLeaveWithPanel(e){let t=getPanelActiveElement(e);return null===t||t===o.T(e.ownerDocument,"body")||t===o.T(e.ownerDocument,"documentElement")||null!==t&&!t.isConnected||null!==t&&containsPanelFocus(e,t)}let i=class CollapsibleFocusBoundary extends n.Component{getSnapshotBeforeUpdate(e){let{panelRef:t,open:a}=this.props,n=t.current;return e.open&&!a&&n&&hasActiveElementWithinPanel(n)?n:null}componentDidUpdate(e,t,a){let{triggerRef:n,panelRef:s}=this.props,i=n.current;a&&a===s.current&&o.L(a.ownerDocument,"hasFocus")&&didFocusLeaveWithPanel(a)&&i&&isAvailableTrigger(i)&&i.focus()}render(){let{children:e}=this.props;return e}};i.__docgenInfo={description:"Capture ownership before React hides descendants; a layout effect sees the changed DOM.",methods:[],displayName:"CollapsibleFocusBoundary"},a.d(t,{},{L:i})},"../ui-base/src/utilities/encodeIdPart.ts"(e,t,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(t,{},{h:encodeIdPart})},"../ui-base/src/utilities/orderedDestination.ts"(e,t,a){function resolveOrderedMovement(e,t,a=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===t){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return a?"next":"previous";if("ArrowRight"===e)return a?"previous":"next"}}function resolveOrderedDestination(e,t,a,n){if(0===e)return -1;if("first"===a)return 0;if("last"===a)return e-1;if(t<0||t>=e)return"next"===a?0:e-1;let o=t+("next"===a?1:-1);return n?(o+e)%e:Math.min(Math.max(o,0),e-1)}a.d(t,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})}}]);