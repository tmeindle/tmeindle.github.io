/*! LICENSE: base-BaseDisclosure-BaseDisclosure-stories.751524d6.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["a"],{"./src/base/BaseDisclosure/BaseDisclosure.stories.tsx"(e,t,o){o.r(t),o.d(t,{Controlled:()=>v,CustomId:()=>b,CustomPanelLayout:()=>g,Default:()=>m,DefaultOpen:()=>f,DisabledButton:()=>h,MultipleIndependent:()=>y,__namedExportsOrder:()=>x,default:()=>p});var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=o("./src/utilities/forwardRef/index.ts"),l=o("./src/utilities/composeRefs/index.ts"),d=o("./src/hooks/useControlledValue/useControlledValue.ts"),c=o("./src/utilities/CollapsibleFocusBoundary.tsx");let u=i.R(function BaseDisclosureRender({ref:e,trigger:t,children:o,open:i,defaultOpen:u=!1,onChange:p,id:m,disabled:f=!1,buttonClassName:g,panelClassName:v,"aria-label":h,"aria-describedby":y}){let b=(0,s.useId)(),x=m??b,N=`${x}-btn`,w=`${x}-panel`,{value:C,onChange:j}=d.j({value:i,defaultValue:u,onChange:p,isDisabled:f}),R=C??!1,D=(0,s.useRef)(null),S=(0,s.useRef)(null),_=l.s(D,e),O=(0,s.useCallback)(e=>{e.defaultPrevented||e.nativeEvent.defaultPrevented||e.nativeEvent.composedPath().includes(e.currentTarget)&&j(e=>!e)},[j]);return(0,n.jsxs)(c.L,{open:R,panelRef:S,triggerRef:D,children:[(0,n.jsx)("button",{ref:_,id:N,type:"button",className:a.A("button-CPHTnLINPb",g),"aria-expanded":R,"aria-controls":w,"aria-label":h,"aria-describedby":y,disabled:f,"aria-disabled":f||void 0,"data-open":R||void 0,"data-disabled":f||void 0,onClick:O,children:t()}),(0,n.jsx)("div",{ref:S,id:w,className:a.A("panel-pMBl08IL4P",v),hidden:!R,"data-open":R||void 0,children:o})]})});u.__docgenInfo={description:"Unstyled, accessible disclosure (show/hide) primitive.\n\nImplements the [WAI-ARIA Disclosure (Show/Hide) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/).\n\nRenders a native `<button>` (with `aria-expanded` / `aria-controls`) followed\nby a `<div>` panel controlled by the HTML `hidden` attribute. A structural\nbase rule keeps the panel collapsed when its custom class sets an ordinary\nlayout display mode.\nNo layout wrapper is added — the two siblings are rendered directly.\n\n@example\n```tsx\n<BaseDisclosure trigger={() => 'Show details'}>\n  Hidden content revealed on toggle.\n</BaseDisclosure>\n```",methods:[],displayName:"BaseDisclosure",props:{defaultOpen:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};var p={title:"Base/BaseDisclosure",component:u,tags:["autodocs"],parameters:{docs:{description:{component:"Unstyled, accessible disclosure (show/hide) primitive. Implements the [WAI-ARIA Disclosure pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). Pass the toggle label via `trigger` and the expandable content as `children`."}}},argTypes:{trigger:{control:!1,description:"Render function for content inside the toggle button."},defaultOpen:{control:"boolean",description:"Initial open state (uncontrolled).",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disables the toggle button.",table:{defaultValue:{summary:"false"}}},open:{control:"boolean",description:"Controlled open state. Pair with `onChange`."},id:{control:"text",description:"Base id for button (id-btn) and panel (id-panel) ids."}},args:{trigger:()=>"Show description",defaultOpen:!1,disabled:!1}};let m={render:e=>(0,n.jsx)(u,{...e,children:(0,n.jsxs)("p",{style:{margin:"0.5rem 0 0",fontFamily:"sans-serif",fontSize:14},children:["This content is hidden until the button is pressed. The button receives ",(0,n.jsx)("code",{children:"aria-expanded"})," and","  ",(0,n.jsx)("code",{children:"aria-controls"})," automatically."]})})},f={name:"Default open",args:{trigger:()=>"Hide description",defaultOpen:!0},render:e=>(0,n.jsx)(u,{...e,children:(0,n.jsxs)("p",{style:{margin:"0.5rem 0 0",fontFamily:"sans-serif",fontSize:14},children:["Starts open — uncontrolled usage with ",(0,n.jsx)("code",{children:"defaultOpen"}),"."]})})},g={name:"Custom panel layout",render:e=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("style",{children:".base-disclosure-story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }"}),(0,n.jsxs)(u,{...e,panelClassName:"base-disclosure-story-grid",children:[(0,n.jsx)("p",{children:"First column content."}),(0,n.jsx)("p",{children:"Second column content."})]})]}),parameters:{docs:{description:{story:"The panel class can provide a custom grid or flex layout while the base panel keeps collapsed content out of layout."}}}};function ControlledTemplate({defaultOpen:e,...t}){let[o,a]=(0,s.useState)(e??!1);return(0,n.jsxs)("div",{style:{fontFamily:"sans-serif",fontSize:14},children:[(0,n.jsx)(u,{...t,defaultOpen:e,open:o,onChange:a,children:(0,n.jsxs)("p",{style:{margin:"0.5rem 0 0"},children:["Controlled mode — currently: ",(0,n.jsx)("strong",{children:o?"open":"closed"})]})}),(0,n.jsx)("button",{type:"button",onClick:()=>a(e=>!e),style:{marginTop:12},children:"External toggle"})]})}let v={render:e=>(0,n.jsx)(ControlledTemplate,{...e}),parameters:{docs:{description:{story:'Controlled open state driven externally. The "External toggle" button demonstrates that any code can drive the disclosure state.'}}}},h={name:"Disabled button",args:{trigger:()=>"Cannot expand (disabled)",disabled:!0},render:e=>(0,n.jsx)(u,{...e,children:(0,n.jsx)("p",{style:{margin:"0.5rem 0 0",fontFamily:"sans-serif",fontSize:14},children:"You should not see this."})})},y={name:"Multiple independent disclosures",render:()=>(0,n.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:8,fontFamily:"sans-serif",fontSize:14},children:["Section A","Section B","Section C"].map(e=>(0,n.jsx)(u,{trigger:()=>e,children:(0,n.jsxs)("p",{style:{margin:"0.5rem 0 0"},children:["Content for ",e,"."]})},e))}),parameters:{docs:{description:{story:"Each `BaseDisclosure` manages its own independent open state."}}}},b={name:"Custom stable id",args:{trigger:()=>"Toggle (inspect ids in DevTools)",id:"my-disclosure"},render:e=>(0,n.jsx)(u,{...e,children:(0,n.jsxs)("p",{style:{margin:"0.5rem 0 0",fontFamily:"sans-serif",fontSize:14},children:["Button id: ",(0,n.jsx)("code",{children:"my-disclosure-btn"})," — Panel id: ",(0,n.jsx)("code",{children:"my-disclosure-panel"})]})}),parameters:{docs:{description:{story:"Passing a custom `id` gives predictable, stable element ids useful for server-rendering, E2E tests, or external `aria-controls` references."}}}},x=["Default","DefaultOpen","CustomPanelLayout","Controlled","DisabledButton","MultipleIndependent","CustomId"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <BaseDisclosure {...args}>\r
      <p style={{
      margin: '0.5rem 0 0',
      fontFamily: 'sans-serif',
      fontSize: 14
    }}>\r
        This content is hidden until the button is pressed. The button receives <code>aria-expanded</code> and{'  '}\r
        <code>aria-controls</code> automatically.\r
      </p>\r
    </BaseDisclosure>
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Default open',
  args: {
    trigger: () => 'Hide description',
    defaultOpen: true
  },
  render: args => <BaseDisclosure {...args}>\r
      <p style={{
      margin: '0.5rem 0 0',
      fontFamily: 'sans-serif',
      fontSize: 14
    }}>\r
        Starts open — uncontrolled usage with <code>defaultOpen</code>.\r
      </p>\r
    </BaseDisclosure>
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Custom panel layout',
  render: args => <>\r
      <style>{'.base-disclosure-story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }'}</style>\r
      <BaseDisclosure {...args} panelClassName="base-disclosure-story-grid">\r
        <p>First column content.</p>\r
        <p>Second column content.</p>\r
      </BaseDisclosure>\r
    </>,
  parameters: {
    docs: {
      description: {
        story: 'The panel class can provide a custom grid or flex layout while the base panel keeps collapsed content out of layout.'
      }
    }
  }
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledTemplate {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Controlled open state driven externally. The "External toggle" button demonstrates that any code can drive the disclosure state.'
      }
    }
  }
}`,...v.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Disabled button',
  args: {
    trigger: () => 'Cannot expand (disabled)',
    disabled: true
  },
  render: args => <BaseDisclosure {...args}>\r
      <p style={{
      margin: '0.5rem 0 0',
      fontFamily: 'sans-serif',
      fontSize: 14
    }}>You should not see this.</p>\r
    </BaseDisclosure>
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Multiple independent disclosures',
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    fontFamily: 'sans-serif',
    fontSize: 14
  }}>\r
      {(['Section A', 'Section B', 'Section C'] as const).map(label => <BaseDisclosure key={label} trigger={() => label}>\r
          <p style={{
        margin: '0.5rem 0 0'
      }}>Content for {label}.</p>\r
        </BaseDisclosure>)}\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: 'Each \`BaseDisclosure\` manages its own independent open state.'
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Custom stable id',
  args: {
    trigger: () => 'Toggle (inspect ids in DevTools)',
    id: 'my-disclosure'
  },
  render: args => <BaseDisclosure {...args}>\r
      <p style={{
      margin: '0.5rem 0 0',
      fontFamily: 'sans-serif',
      fontSize: 14
    }}>\r
        Button id: <code>my-disclosure-btn</code> — Panel id: <code>my-disclosure-panel</code>\r
      </p>\r
    </BaseDisclosure>,
  parameters: {
    docs: {
      description: {
        story: 'Passing a custom \`id\` gives predictable, stable element ids useful for server-rendering, E2E tests, or external \`aria-controls\` references.'
      }
    }
  }
}`,...b.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,o,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(t=0;t<s;t++)e[t]&&(o=r(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}t.A=function clsx(){for(var e,t,o=0,n="",s=arguments.length;o<s;o++)(e=arguments[o])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),a=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,l=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,o){var n,a={},c=null,u=null;for(n in void 0!==o&&(c=""+o),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(u=t.ref),t)i.call(t,n)&&!d.hasOwnProperty(n)&&(a[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps)void 0===a[n]&&(a[n]=t[n]);return{$$typeof:s,type:e,key:c,ref:u,props:a,_owner:l.current}}t.Fragment=a,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/hooks/useCommittedRef.ts"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useCommittedRef(e){let t=(0,n.useRef)(e);return(0,n.useInsertionEffect)(function publishCommittedValue(){t.current=e}),t}o.d(t,{},{R:useCommittedRef})},"./src/hooks/useControlledValue/useControlledValue.ts"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("./src/hooks/useCommittedRef.ts");function useControlledValue(e){let{value:t,defaultValue:o}=e,a=(0,n.useRef)(void 0!==t);(0,n.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){a.current=void 0!==t});let i=s.R(e),[l,d]=(0,n.useState)(()=>o),c=(0,n.useRef)(o);return{value:void 0!==t?t:l,onChange:(0,n.useCallback)(e=>{let t="function"==typeof e?e(void 0!==i.current.value?i.current.value:c.current):e;void 0===i.current.value&&(c.current=t,d(()=>t)),i.current.isDisabled||i.current.onChange?.(t)},[i]),reset:(0,n.useCallback)(e=>{let t=i.current;if(void 0!==t.value)return t.value;let o=e?e(c.current,t.defaultValue):t.defaultValue;return c.current=o,d(()=>o),o},[i])}}o.d(t,{},{j:useControlledValue})},"./src/utilities/CollapsibleFocusBoundary.tsx"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("./src/utilities/composedTree.ts"),a=o("./src/utilities/focusability.ts");function isAvailableTrigger(e){return e.isConnected&&a.K(e)}function getShadowRoot(e){let t=s._(e);return 11===s.c(t)&&null!==s.M(t)?t:null}function getPanelActiveElement(e){let t=null;for(let o=getShadowRoot(e);o&&!(t=s.n(o));o=getShadowRoot(s.M(o)));for(t??=s.n(e.ownerDocument);t;){let e=s.i(t)?s.n(s.i(t)):null;if(!e)return t;t=e}return null}function containsPanelFocus(e,t){return!!s.W(e,t)||Array.from(e.querySelectorAll("slot")).some(e=>s.z(e,"slot")&&e.assignedElements({flatten:!0}).some(e=>s.W(e,t)))}function hasActiveElementWithinPanel(e){if(!s.L(e.ownerDocument,"hasFocus"))return!1;let t=getPanelActiveElement(e);return null!==t&&containsPanelFocus(e,t)}function didFocusLeaveWithPanel(e){let t=getPanelActiveElement(e);return null===t||t===s.T(e.ownerDocument,"body")||t===s.T(e.ownerDocument,"documentElement")||null!==t&&!t.isConnected||null!==t&&containsPanelFocus(e,t)}let i=class CollapsibleFocusBoundary extends n.Component{getSnapshotBeforeUpdate(e){let{panelRef:t,open:o}=this.props,n=t.current;return e.open&&!o&&n&&hasActiveElementWithinPanel(n)?n:null}componentDidUpdate(e,t,o){let{triggerRef:n,panelRef:a}=this.props,i=n.current;o&&o===a.current&&s.L(o.ownerDocument,"hasFocus")&&didFocusLeaveWithPanel(o)&&i&&isAvailableTrigger(i)&&i.focus()}render(){let{children:e}=this.props;return e}};i.__docgenInfo={description:"Capture ownership before React hides descendants; a layout effect sees the changed DOM.",methods:[],displayName:"CollapsibleFocusBoundary"},o.d(t,{},{L:i})},"./src/utilities/composeRefs/index.ts"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version,10)>=19,a=0;function isCallbackRefDeliveryActive(){return a>0}function deliverCallbackRef(e,t){a+=1;try{return e(t)}finally{a-=1}}function assignRef(e,t){if("function"==typeof e)return deliverCallbackRef(e,t);e&&(e.current=t)}function composeRefs(...e){let t;return o=>{if(t?.(),null===o)return;let n=e.map(e=>{let t=assignRef(e,o);return"function"==typeof t?t:()=>assignRef(e,null)}),i=!0,cleanup=()=>{if(i){i=!1,t=void 0,a+=1;try{n.reverse().forEach(e=>e())}finally{a-=1}}};return t=cleanup,s?cleanup:void 0}}function useComposedRefs(e,t,o){return(0,n.useMemo)(()=>composeRefs(e,t,o),[e,t,o])}function useComposedImperativeHandle(e,t,o){let s=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(s,t,o)}o.d(t,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/composedTree.ts"(e,t,o){function readNativeGetter(e,t){let o=Object.getPrototypeOf(e);for(;o;){let n=Object.getOwnPropertyDescriptor(o,t)?.get;if("function"==typeof n)return Reflect.apply(n,e,[]);o=Object.getPrototypeOf(o)}}function readNativeWindowGetter(e,t){let o=Object.getOwnPropertyDescriptor(e,t)?.get;return"function"==typeof o?Reflect.apply(o,e,[]):readNativeGetter(e,t)}function writeNativeSetter(e,t,o){let n=Object.getPrototypeOf(e);for(;n;){let s=Object.getOwnPropertyDescriptor(n,t)?.set;if("function"==typeof s)return Reflect.apply(s,e,[o]),!0;n=Object.getPrototypeOf(n)}return!1}function callNativeMethod(e,t,o=[]){let n=Object.getPrototypeOf(e);for(;n;){let s=Object.getOwnPropertyDescriptor(n,t)?.value;if("function"==typeof s)return Reflect.apply(s,e,o);n=Object.getPrototypeOf(n)}}function getNativeNodeType(e){return readNativeGetter(e,"nodeType")}function isNativeElement(e){return"object"==typeof e&&null!==e&&1===readNativeGetter(e,"nodeType")}function isNativeHTMLElement(e,t){return isNativeElement(e)&&"http://www.w3.org/1999/xhtml"===readNativeGetter(e,"namespaceURI")&&(void 0===t||readNativeGetter(e,"localName")===t)}function getNativeShadowRoot(e){return readNativeGetter(e,"shadowRoot")??null}function getNativeActiveElement(e){return readNativeGetter(e,"activeElement")??null}function getNativeOwnerDocument(e){return readNativeGetter(e,"ownerDocument")??void 0}function getNativeDocumentWindow(e){return readNativeGetter(e,"defaultView")??void 0}function getNativeOwnerWindow(e){if(9===getNativeNodeType(e))return getNativeDocumentWindow(e);let t=getNativeOwnerDocument(e);return t?getNativeDocumentWindow(t):void 0}function getNativeParentNode(e){return readNativeGetter(e,"parentNode")??null}function getNativeTreeRoot(e){return callNativeMethod(e,"getRootNode")}function getNativeShadowHost(e){return 11===getNativeNodeType(e)?readNativeGetter(e,"host")??null:null}function getComposedParent(e){let t=readNativeGetter(e,"assignedSlot");if(t)return t;let o=readNativeGetter(e,"parentElement");return o||getNativeShadowHost(getNativeTreeRoot(e))}function getComposedChildren(e){if(isNativeHTMLElement(e,"slot")){let t=callNativeMethod(e,"assignedNodes");return t.length>0?Array.from(t).filter(e=>1===getNativeNodeType(e)):Array.from(readNativeGetter(e,"children"))}let t=getNativeShadowRoot(e);return t?Array.from(readNativeGetter(t,"children")):Array.from(readNativeGetter(e,"children"))}function composedContains(e,t){let o=[],n=getNativeTreeRoot(e),s=new Set;for(;11===getNativeNodeType(n)&&!s.has(n);){s.add(n),o.push(n);let e=getNativeShadowHost(n);if(!e)break;n=getNativeTreeRoot(e)}let a=new Map;for(let e of o)if("closed"===readNativeGetter(e,"mode"))for(let t of Array.from(callNativeMethod(e,"querySelectorAll",["slot"])??[]))for(let e of Array.from(callNativeMethod(t,"assignedNodes")??[]))a.set(e,t);let i=t,l=new Set;for(;i&&!l.has(i);){if(i===e)return!0;l.add(i);let t=readNativeGetter(i,"assignedSlot")??null??a.get(i)??null;i=t||(getNativeParentNode(i)??getNativeShadowHost(i))}return!1}function compareComposedOrder(e,t){if(e===t)return 0;function path(e){let t=[],o=e;for(;;){let e=getComposedParent(o);if(!e)return{root:o,indexes:t.reverse()};let n=getComposedChildren(e).indexOf(o);if(n<0)return;t.push(n),o=e}}let o=path(e),n=path(t);if(!o||!n||o.root!==n.root)return;let s=Math.min(o.indexes.length,n.indexes.length);for(let e=0;e<s;e+=1){let t=o.indexes[e]-n.indexes[e];if(0!==t)return t}return o.indexes.length-n.indexes.length}o.d(t,{},{D:getNativeDocumentWindow,G:getComposedChildren,L:callNativeMethod,M:getNativeShadowHost,R:isNativeElement,S:getNativeOwnerDocument,T:readNativeGetter,W:composedContains,Z:readNativeWindowGetter,_:getNativeTreeRoot,c:getNativeNodeType,i:getNativeShadowRoot,j:getNativeOwnerWindow,k:compareComposedOrder,m:getNativeParentNode,n:getNativeActiveElement,r:getComposedParent,u:writeNativeSetter,z:isNativeHTMLElement})},"./src/utilities/forwardRef/index.ts"(e,t,o){var n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((t,o)=>e({...t,ref:o??void 0}))}o.d(t,{},{R:forwardRef})}}]);