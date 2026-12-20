/*! LICENSE: base-LiveRegion-LiveRegion-stories.e52919a9.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["w"],{"./src/base/LiveRegion/LiveRegion.stories.tsx"(e,t,r){r.r(t);var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=r("./src/base/LiveRegion/LiveRegion.tsx");function PoliteTemplate(){let[e,t]=(0,s.useState)(""),[r,a]=(0,s.useState)(0);function triggerSave(){let e=r+1;a(e),t(`Document saved (${e})`)}return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start"},children:[(0,n.jsx)("button",{type:"button",onClick:triggerSave,style:{padding:"8px 16px",cursor:"pointer"},children:"Save document"}),(0,n.jsxs)("p",{style:{fontSize:13,margin:0},children:["Last status: ",(0,n.jsx)("em",{children:e||"—"})]}),(0,n.jsx)(o.L,{politeness:"polite",children:e})]})}t.default={title:"Components/LiveRegion",component:o.L,tags:["autodocs"],parameters:{layout:"centered"}};let a={render:()=>(0,n.jsx)(PoliteTemplate,{})};function AssertiveTemplate(){let[e,t]=(0,s.useState)("");return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start"},children:[(0,n.jsx)("button",{type:"button",onClick:()=>t("Form submission failed. Please check your inputs."),style:{padding:"8px 16px",cursor:"pointer"},children:"Submit (will fail)"}),(0,n.jsx)("button",{type:"button",onClick:()=>t(""),style:{padding:"8px 16px",cursor:"pointer"},children:"Clear error"}),(0,n.jsx)(o.L,{politeness:"assertive",style:{fontSize:14},children:e})]})}let i={render:()=>(0,n.jsx)(AssertiveTemplate,{})};function LogTemplate(){let[e,t]=(0,s.useState)([]);function addEntry(){t(e=>[...e,`Entry ${e.length+1} at ${new Date().toLocaleTimeString()}`])}return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start"},children:[(0,n.jsx)("button",{type:"button",onClick:addEntry,style:{padding:"8px 16px",cursor:"pointer"},children:"Add log entry"}),(0,n.jsx)(o.L,{role:"log",atomic:!1,style:{border:"1px solid #ccc",padding:12,minWidth:280,fontFamily:"monospace",fontSize:13},children:e.map(e=>(0,n.jsx)("div",{children:e},e))})]})}let l={render:()=>(0,n.jsx)(LogTemplate,{})};function MarqueeTemplate(){let e=(0,s.useId)(),[t,r]=(0,s.useState)("Market opened at 9:30 a.m."),[a,i]=(0,s.useState)(0);function publishUpdate(){let e=a+1;i(e),r(`Market update ${e}: index rose by two percent.`)}return(0,n.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start"},children:[(0,n.jsx)("h2",{id:e,style:{margin:0,fontSize:18},children:"Market updates"}),(0,n.jsx)("button",{type:"button",onClick:publishUpdate,style:{padding:"8px 16px",cursor:"pointer"},children:"Publish market update"}),(0,n.jsx)(o.L,{role:"marquee","aria-labelledby":e,children:t})]})}let d={render:()=>(0,n.jsx)(MarqueeTemplate,{})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: () => <PoliteTemplate />
}`,...a.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: () => <AssertiveTemplate />
}`,...i.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LogTemplate />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <MarqueeTemplate />
}`,...d.parameters?.docs?.source}}},r.d(t,{},{Assertive:i,Log:l,Marquee:d,Polite:a,__namedExportsOrder:["Polite","Assertive","Log","Marquee"]})},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),o=Symbol.for("react.fragment"),a=Object.prototype.hasOwnProperty,i=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,r){var n,o={},d=null,c=null;for(n in void 0!==r&&(d=""+r),void 0!==t.key&&(d=""+t.key),void 0!==t.ref&&(c=t.ref),t)a.call(t,n)&&!l.hasOwnProperty(n)&&(o[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps)void 0===o[n]&&(o[n]=t[n]);return{$$typeof:s,type:e,key:d,ref:c,props:o,_owner:i.current}}t.Fragment=o,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,r){e.exports=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/base/LiveRegion/LiveRegion.tsx"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("./src/utilities/forwardRef/index.ts").R(function LiveRegionRender({ref:e,children:t,politeness:r="polite",role:s,atomic:o=!0,className:a,id:i,style:l,"aria-label":d,"aria-labelledby":c}){return(0,n.jsx)("div",{ref:e,id:i,style:l,className:a,role:s??("assertive"===r?"alert":"status"),"aria-live":r,"aria-atomic":o,"aria-label":d,"aria-labelledby":c,children:t})});s.__docgenInfo={description:`Declarative ARIA live region that requests announcements of content changes.
Keyboard focus stays at its current location.

Use this for dynamic status messages, async result counts, loading states,
form validation summaries, and route / SPA navigation announcements.

### Politeness
- Use \`politeness="polite"\` (default) for most cases to request an announcement
  at the next suitable opportunity.
- Use \`politeness="assertive"\` only for critical errors or urgent messages
  to request the highest announcement priority. Whether and when it interrupts
  speech depend on the browser and assistive technology.

### Re-announcing the same text
A changing counter or timestamp in \`children\` creates a distinct DOM content
update when React commits the message. The browser and assistive technology
determine whether and when they announce that update.

@example
// Announce async search results
<LiveRegion politeness="polite">
  {isLoading ? 'Loading results…' : \`$\{count} results found\`}
</LiveRegion>

@example
// Critical error — requests the highest announcement priority
{hasError && (
  <LiveRegion politeness="assertive" role="alert">
    Form submission failed. Please check your inputs.
  </LiveRegion>
)}

@example
// A ticker role named by its visible heading
<h2 id="market-heading">Market updates</h2>
<LiveRegion role="marquee" aria-labelledby="market-heading">
  Index increased by two percent.
</LiveRegion>

@see https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions`,methods:[],displayName:"LiveRegion",props:{children:{required:!1,tsType:{name:"ReactNode"},description:"The live-region content. Changes request an announcement from screen readers."},politeness:{required:!1,tsType:{name:"union",raw:"'polite' | 'assertive'",elements:[{name:"literal",value:"'polite'"},{name:"literal",value:"'assertive'"}]},description:`Sets the announcement priority requested from assistive technologies.

- \`'polite'\` *(default)* — requests an announcement at the next suitable
  opportunity.
- \`'assertive'\` — requests the highest announcement priority. Reserve for
  errors and time-sensitive messages.

Whether and when a change interrupts speech depend on the browser and
assistive technology.

@default 'polite'`,defaultValue:{value:"'polite'",computed:!1}},atomic:{required:!1,tsType:{name:"boolean"},description:"When `true` (default), requests the entire region's content in an\nannouncement when any part changes. Set to `false` for append-style\nlog regions to request only the changed content.\n\n@default true",defaultValue:{value:"true",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class merged onto the container element."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute forwarded to the container element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles forwarded to the container element."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the container, forwarded as the native ARIA attribute."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID reference(s) to the element(s) that name the container."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}},r.d(t,{},{L:s})},"./src/utilities/forwardRef/index.ts"(e,t,r){var n=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((t,r)=>e({...t,ref:r??void 0}))}r.d(t,{},{R:forwardRef})}}]);