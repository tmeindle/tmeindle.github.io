/*! LICENSE: base-Sizer-Sizer-stories.83429a9f.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["t2"],{"./src/base/Sizer/Sizer.stories.tsx"(e,t,r){r.r(t),r.d(t,{BorderBox:()=>f,DarkMode:()=>v,Default:()=>c,FlexChild:()=>p,LightMode:()=>g,WithDefaults:()=>u,WithOnResize:()=>h,__namedExportsOrder:()=>y,default:()=>l});var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=r("./src/utilities/forwardRef/index.ts"),d=r("./src/utilities/composeRefs/index.ts"),a=r("./src/hooks/useBounds/useBounds.ts");let s=n.R(function SizerRender({ref:e,children:t,onResize:r,box:i,defaultWidth:n,defaultHeight:s,className:l,style:c,flex:u}){let h,p=void 0!==n&&void 0!==s,{ref:f,bounds:m}=a.J({box:i,onMeasure:r?e=>r({width:e.width,height:e.height}):void 0}),g=d.s(f,e);void 0!==m?h={width:m.width,height:m.height}:p&&(h={width:n,height:s});let v={boxSizing:"border-box",width:"100%",...void 0!==u?{minWidth:0,minHeight:0,flex:u}:{height:"100%"},...c};return(0,o.jsx)("div",{ref:g,className:l,style:v,children:void 0!==h?t(h):null})});s.__docgenInfo={description:"Declarative auto-sizer backed by `useBounds`. Renders a full-size container\nand passes the measured `width` and `height` to a function child.\n\nUses the familiar onResize + function-child contract. Dimensions follow useBounds visual-box semantics.\n\n```tsx\n<Sizer onResize={({ width, height }) => console.log(width, height)}>\n  {({ width, height }) => (\n    <VirtualList width={width} height={height} itemCount={100} itemSize={35} />\n  )}\n</Sizer>\n```",methods:[],displayName:"Sizer"};var l={title:"Components/Sizer",component:s,tags:["autodocs"],parameters:{layout:"fullscreen"}};function DimensionDisplay({width:e,height:t}){return(0,o.jsxs)("div",{style:{boxSizing:"border-box",width:e,height:t,display:"flex",alignItems:"center",justifyContent:"center",background:"#f0f4ff",border:"2px dashed #6b7cff",fontFamily:"monospace",fontSize:14,color:"#333"},children:[e," × ",t]})}let c={decorators:[e=>(0,o.jsx)("div",{style:{width:"100%",height:"400px"},children:(0,o.jsx)(e,{})})],render:()=>(0,o.jsx)(s,{children:({width:e,height:t})=>(0,o.jsx)(DimensionDisplay,{width:e,height:t})})},u={decorators:[e=>(0,o.jsx)("div",{style:{width:"100%",height:"400px"},children:(0,o.jsx)(e,{})})],render:()=>(0,o.jsx)(s,{defaultWidth:800,defaultHeight:400,children:({width:e,height:t})=>(0,o.jsx)(DimensionDisplay,{width:e,height:t})})};function WithOnResizeStory(){let[e,t]=(0,i.useState)(0),[r,n]=(0,i.useState)(null);return(0,o.jsxs)("div",{style:{display:"flex",flexDirection:"column",height:"300px",gap:8},children:[(0,o.jsxs)("p",{style:{margin:0,fontFamily:"monospace",fontSize:13},children:["Resize callbacks fired: ",(0,o.jsx)("strong",{children:e}),r?` — last: ${r.width} \xd7 ${r.height}`:""]}),(0,o.jsx)(s,{flex:1,onResize:e=>{t(e=>e+1),n(e)},children:({width:e,height:t})=>(0,o.jsx)(DimensionDisplay,{width:e,height:t})})]})}let h={render:()=>(0,o.jsx)(WithOnResizeStory,{})},p={render:()=>(0,o.jsxs)("div",{style:{display:"flex",flexDirection:"column",height:"400px"},children:[(0,o.jsx)("div",{style:{padding:"12px 16px",background:"#1a1a2e",color:"#fff",fontFamily:"system-ui",fontSize:14},children:"Header (fixed height)"}),(0,o.jsx)(s,{flex:1,children:({width:e,height:t})=>(0,o.jsx)(DimensionDisplay,{width:e,height:t})})]})},f={decorators:[e=>(0,o.jsx)("div",{style:{width:"100%",height:"400px"},children:(0,o.jsx)(e,{})})],render:()=>(0,o.jsx)(s,{box:"border-box",style:{padding:20,border:"4px solid #6b7cff"},children:({width:e,height:t})=>(0,o.jsxs)("div",{style:{fontFamily:"monospace",fontSize:13,padding:8},children:["border-box: ",e," × ",t," (includes padding + border)"]})})},m="function"==typeof c.decorators?[c.decorators]:c.decorators??[],g={render:c.render,globals:{theme:"light"},decorators:[...m,e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},v={render:c.render,globals:{theme:"dark"},decorators:[...m,e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},y=["Default","WithDefaults","WithOnResize","FlexChild","BorderBox","LightMode","DarkMode"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    width: '100%',
    height: '400px'
  }}>\r
        <Story />\r
      </div>],
  render: () => <Sizer>{({
      width,
      height
    }) => <DimensionDisplay width={width} height={height} />}</Sizer>
}`,...c.parameters?.docs?.source},description:{story:`Default usage — the border-box container fills its parent and passes measured\r
content dimensions to the function child. Resize the browser window to see\r
the values update.`,...c.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    width: '100%',
    height: '400px'
  }}>\r
        <Story />\r
      </div>],
  render: () => <Sizer defaultWidth={800} defaultHeight={400}>\r
      {({
      width,
      height
    }) => <DimensionDisplay width={width} height={height} />}\r
    </Sizer>
}`,...u.parameters?.docs?.source},description:{story:"With `defaultWidth` and `defaultHeight` — children render immediately on the\r\nfirst render using the supplied defaults. Useful when the initial size is\r\nknown before the browser's first measurement.",...u.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <WithOnResizeStory />
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    height: '400px'
  }}>\r
      <div style={{
      padding: '12px 16px',
      background: '#1a1a2e',
      color: '#fff',
      fontFamily: 'system-ui',
      fontSize: 14
    }}>\r
        Header (fixed height)\r
      </div>\r
      <Sizer flex={1}>{({
        width,
        height
      }) => <DimensionDisplay width={width} height={height} />}</Sizer>\r
    </div>
}`,...p.parameters?.docs?.source},description:{story:`\`flex\` prop — enables the Sizer to be used directly as a flex child without\r
a wrapper element. Here it fills the remaining height in a column flex layout\r
after the header.`,...p.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    width: '100%',
    height: '400px'
  }}>\r
        <Story />\r
      </div>],
  render: () => <Sizer box="border-box" style={{
    padding: 20,
    border: '4px solid #6b7cff'
  }}>\r
      {({
      width,
      height
    }) => <div style={{
      fontFamily: 'monospace',
      fontSize: 13,
      padding: 8
    }}>\r
          border-box: {width} \xd7 {height} (includes padding + border)\r
        </div>}\r
    </Sizer>
}`,...f.parameters?.docs?.source},description:{story:"`box: 'border-box'` selects measured `width` and `height` that include padding and border.\r\nUseful for windowing engines that expect border-box dimensions.",...f.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: {
    theme: 'light'
  },
  decorators: [...defaultDecorators, (Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: {
    theme: 'dark'
  },
  decorators: [...defaultDecorators, (Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...v.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,r){var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),n=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,a=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,r){var o,n={},l=null,c=null;for(o in void 0!==r&&(l=""+r),void 0!==t.key&&(l=""+t.key),void 0!==t.ref&&(c=t.ref),t)d.call(t,o)&&!s.hasOwnProperty(o)&&(n[o]=t[o]);if(e&&e.defaultProps)for(o in t=e.defaultProps)void 0===n[o]&&(n[o]=t[o]);return{$$typeof:i,type:e,key:l,ref:c,props:n,_owner:a.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,r){e.exports=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/composeRefs/index.ts"(e,t,r){var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(o.version,10)>=19,n=0;function isCallbackRefDeliveryActive(){return n>0}function deliverCallbackRef(e,t){n+=1;try{return e(t)}finally{n-=1}}function assignRef(e,t){if("function"==typeof e)return deliverCallbackRef(e,t);e&&(e.current=t)}function composeRefs(...e){let t;return r=>{if(t?.(),null===r)return;let o=e.map(e=>{let t=assignRef(e,r);return"function"==typeof t?t:()=>assignRef(e,null)}),d=!0,cleanup=()=>{if(d){d=!1,t=void 0,n+=1;try{o.reverse().forEach(e=>e())}finally{n-=1}}};return t=cleanup,i?cleanup:void 0}}function useComposedRefs(e,t,r){return(0,o.useMemo)(()=>composeRefs(e,t,r),[e,t,r])}function useComposedImperativeHandle(e,t,r){let i=useComposedRefs(e,void 0);(0,o.useImperativeHandle)(i,t,r)}r.d(t,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"./src/utilities/composedTree.ts"(e,t,r){function readNativeGetter(e,t){let r=Object.getPrototypeOf(e);for(;r;){let o=Object.getOwnPropertyDescriptor(r,t)?.get;if("function"==typeof o)return Reflect.apply(o,e,[]);r=Object.getPrototypeOf(r)}}function readNativeWindowGetter(e,t){let r=Object.getOwnPropertyDescriptor(e,t)?.get;return"function"==typeof r?Reflect.apply(r,e,[]):readNativeGetter(e,t)}function writeNativeSetter(e,t,r){let o=Object.getPrototypeOf(e);for(;o;){let i=Object.getOwnPropertyDescriptor(o,t)?.set;if("function"==typeof i)return Reflect.apply(i,e,[r]),!0;o=Object.getPrototypeOf(o)}return!1}function callNativeMethod(e,t,r=[]){let o=Object.getPrototypeOf(e);for(;o;){let i=Object.getOwnPropertyDescriptor(o,t)?.value;if("function"==typeof i)return Reflect.apply(i,e,r);o=Object.getPrototypeOf(o)}}function getNativeNodeType(e){return readNativeGetter(e,"nodeType")}function isNativeElement(e){return"object"==typeof e&&null!==e&&1===readNativeGetter(e,"nodeType")}function isNativeHTMLElement(e,t){return isNativeElement(e)&&"http://www.w3.org/1999/xhtml"===readNativeGetter(e,"namespaceURI")&&(void 0===t||readNativeGetter(e,"localName")===t)}function getNativeShadowRoot(e){return readNativeGetter(e,"shadowRoot")??null}function getNativeActiveElement(e){return readNativeGetter(e,"activeElement")??null}function getNativeOwnerDocument(e){return readNativeGetter(e,"ownerDocument")??void 0}function getNativeDocumentWindow(e){return readNativeGetter(e,"defaultView")??void 0}function getNativeOwnerWindow(e){if(9===getNativeNodeType(e))return getNativeDocumentWindow(e);let t=getNativeOwnerDocument(e);return t?getNativeDocumentWindow(t):void 0}function getNativeParentNode(e){return readNativeGetter(e,"parentNode")??null}function getNativeTreeRoot(e){return callNativeMethod(e,"getRootNode")}function getNativeShadowHost(e){return 11===getNativeNodeType(e)?readNativeGetter(e,"host")??null:null}function getComposedParent(e){let t=readNativeGetter(e,"assignedSlot");if(t)return t;let r=readNativeGetter(e,"parentElement");return r||getNativeShadowHost(getNativeTreeRoot(e))}function getComposedChildren(e){if(isNativeHTMLElement(e,"slot")){let t=callNativeMethod(e,"assignedNodes");return t.length>0?Array.from(t).filter(e=>1===getNativeNodeType(e)):Array.from(readNativeGetter(e,"children"))}let t=getNativeShadowRoot(e);return t?Array.from(readNativeGetter(t,"children")):Array.from(readNativeGetter(e,"children"))}function composedContains(e,t){let r=[],o=getNativeTreeRoot(e),i=new Set;for(;11===getNativeNodeType(o)&&!i.has(o);){i.add(o),r.push(o);let e=getNativeShadowHost(o);if(!e)break;o=getNativeTreeRoot(e)}let n=new Map;for(let e of r)if("closed"===readNativeGetter(e,"mode"))for(let t of Array.from(callNativeMethod(e,"querySelectorAll",["slot"])??[]))for(let e of Array.from(callNativeMethod(t,"assignedNodes")??[]))n.set(e,t);let d=t,a=new Set;for(;d&&!a.has(d);){if(d===e)return!0;a.add(d);let t=readNativeGetter(d,"assignedSlot")??null??n.get(d)??null;d=t||(getNativeParentNode(d)??getNativeShadowHost(d))}return!1}function compareComposedOrder(e,t){if(e===t)return 0;function path(e){let t=[],r=e;for(;;){let e=getComposedParent(r);if(!e)return{root:r,indexes:t.reverse()};let o=getComposedChildren(e).indexOf(r);if(o<0)return;t.push(o),r=e}}let r=path(e),o=path(t);if(!r||!o||r.root!==o.root)return;let i=Math.min(r.indexes.length,o.indexes.length);for(let e=0;e<i;e+=1){let t=r.indexes[e]-o.indexes[e];if(0!==t)return t}return r.indexes.length-o.indexes.length}r.d(t,{},{D:getNativeDocumentWindow,G:getComposedChildren,L:callNativeMethod,M:getNativeShadowHost,R:isNativeElement,S:getNativeOwnerDocument,T:readNativeGetter,W:composedContains,Z:readNativeWindowGetter,_:getNativeTreeRoot,c:getNativeNodeType,i:getNativeShadowRoot,j:getNativeOwnerWindow,k:compareComposedOrder,m:getNativeParentNode,n:getNativeActiveElement,r:getComposedParent,u:writeNativeSetter,z:isNativeHTMLElement})},"./src/utilities/forwardRef/index.ts"(e,t,r){var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let i=parseInt(o.version.split(".")[0],10)>=19;function forwardRef(e){return i?e:(0,o.forwardRef)((t,r)=>e({...t,ref:r??void 0}))}r.d(t,{},{R:forwardRef})}}]);