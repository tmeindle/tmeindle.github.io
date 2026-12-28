/*! LICENSE: components-ScrollArea-stories-ScrollArea-stories.d51b7976.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["pd"],{"./src/components/ScrollArea/stories/ScrollArea.stories.tsx"(e,a,t){t.r(a);var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../ui-theme/dist/variables-js/colors.js"),s=t("./src/components/FlexLayout/FlexLayout.tsx"),i=t("./stories/support/Examples.tsx"),n=t("./src/components/ScrollArea/ScrollArea.tsx");function ScrollAreaExample({maxWidth:e,...a}){let t="number"==typeof e?`${e}px`:e;return(0,o.jsx)(n.F,{...a,maxWidth:t?`min(100%, ${t})`:"100%"})}function VerticalContent({paragraphs:e=12}){return(0,o.jsx)(o.Fragment,{children:Array.from({length:e},(e,a)=>(0,o.jsx)("p",{style:{margin:"0 0 12px",padding:"8px 12px",background:a%2==0?l.z:l.IS,color:l._3,borderRadius:4,fontFamily:"monospace",fontSize:13,whiteSpace:"nowrap"},children:`Line ${a+1} — scroll area content item`},a))})}function HorizontalContent({columns:e=20}){return(0,o.jsx)(s.A,{gap:"xs",children:Array.from({length:e},(e,a)=>(0,o.jsx)("div",{style:{flexShrink:0,width:80,height:60,display:"flex",alignItems:"center",justifyContent:"center",background:a%2==0?"#dbeafe":"#bfdbfe",borderRadius:6,fontFamily:"monospace",fontSize:12,color:"#1e40af"},children:a+1},a))})}function BothAxesContent({rows:e=10,cols:a=15}){return(0,o.jsx)("div",{style:{display:"inline-grid",gridTemplateColumns:`repeat(${a}, 80px)`,gap:6},children:Array.from({length:e*a},(e,a)=>(0,o.jsx)("div",{style:{height:40,display:"flex",alignItems:"center",justifyContent:"center",background:a%2==0?l.oL:l.IS,color:l._3,borderRadius:4,fontSize:11,fontFamily:"monospace"},children:a+1},a))})}a.default={title:"Components/ScrollArea",component:n.F,tags:["autodocs"],argTypes:{type:{control:"select",options:["hover","scroll","auto","always"],description:"Scrollbar visibility mode",table:{defaultValue:{summary:"hover"}}},variant:{control:"select",options:["default","dark","light"],description:"Visual style variant",table:{defaultValue:{summary:"default"}}},dir:{control:"select",options:["ltr","rtl"],description:"Text direction",table:{defaultValue:{summary:"ltr"}}},overflowX:{control:"select",options:["scroll","hidden"],description:"Enable or disable horizontal scrolling",table:{defaultValue:{summary:"scroll"}}},overflowY:{control:"select",options:["scroll","hidden"],description:"Enable or disable vertical scrolling",table:{defaultValue:{summary:"scroll"}}},scrollHideDelay:{control:"number",description:"Milliseconds before scrollbars auto-hide",table:{defaultValue:{summary:"600"}}},maxHeight:{control:"number",description:"Height in pixels"},maxWidth:{control:"number",description:"Width in pixels, capped at the available space"}}};let d={name:"Scrollbar visibility",parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(i.J,{children:[(0,o.jsx)(i.R,{title:"Always visible",children:(0,o.jsx)(n.F,{type:"always",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Always visible scrollbars",children:(0,o.jsx)(VerticalContent,{paragraphs:5})})}),(0,o.jsx)(i.R,{title:"Reveal on hover",children:(0,o.jsx)(n.F,{type:"hover",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Reveal scrollbars on hover",children:(0,o.jsx)(VerticalContent,{paragraphs:5})})}),(0,o.jsx)(i.R,{title:"Reveal while scrolling",children:(0,o.jsx)(n.F,{type:"scroll",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Reveal scrollbars while scrolling",children:(0,o.jsx)(VerticalContent,{paragraphs:5})})}),(0,o.jsx)(i.R,{title:"Scroll both axes",children:(0,o.jsx)(n.F,{type:"auto",maxHeight:180,maxWidth:"min(100%, 320px)","aria-label":"Scroll both axes",children:(0,o.jsx)(BothAxesContent,{rows:6,cols:8})})})]})},c={args:{maxHeight:260,maxWidth:400},render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{})})})})},p={args:{maxWidth:400,overflowY:"hidden"},render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"8px 0"},children:(0,o.jsx)(HorizontalContent,{})})})})},m={args:{maxHeight:260,maxWidth:400},render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:8},children:(0,o.jsx)(BothAxesContent,{})})})})},x={args:{type:"always",maxHeight:260,maxWidth:400},name:"Type: Always",render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{})})})})},g={args:{type:"scroll",maxHeight:260,maxWidth:400},name:"Type: Scroll",render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{})})})})},u={args:{type:"auto",maxHeight:260,maxWidth:400},name:"Type: Auto",render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{})})})})},h={args:{variant:"dark",maxHeight:260,maxWidth:400},name:"Variant: Dark",render:e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:24,background:l.G,color:l._3,borderRadius:8},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:Array.from({length:12},(e,a)=>(0,o.jsx)("p",{style:{margin:"0 0 10px",padding:"8px 12px",background:l.z,borderRadius:4,fontFamily:"monospace",fontSize:13,color:l._3,whiteSpace:"nowrap"},children:`Dark item ${a+1}`},a))})})})},v={args:{variant:"light",maxHeight:260,maxWidth:400},name:"Variant: Light",render:e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:24,background:l.G,color:l._3,borderRadius:8,border:`1px solid ${l.o}`},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{})})})})},y={args:{maxHeight:180,maxWidth:400},name:"With maxHeight",render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"0 12px"},children:(0,o.jsx)(VerticalContent,{paragraphs:20})})})})},f={args:{maxWidth:320,overflowY:"hidden"},name:"With maxWidth",render:e=>(0,o.jsx)("div",{style:{padding:24},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"8px 0"},children:(0,o.jsx)(HorizontalContent,{columns:30})})})})},w={args:{dir:"rtl",maxWidth:400,overflowY:"hidden"},name:"RTL Direction",render:e=>(0,o.jsx)("div",{style:{padding:24,direction:"rtl"===e.dir?"rtl":"ltr"},children:(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsx)("div",{style:{padding:"8px 0"},children:(0,o.jsx)(HorizontalContent,{columns:25})})})})},b={args:{maxHeight:400,maxWidth:500,"aria-label":"Outer scroll area"},name:"Nested Scroll Areas",render:e=>(0,o.jsxs)("div",{style:{padding:24},children:[(0,o.jsx)("p",{children:"Wheel over the inner scrollbar. At its boundary, keep scrolling to move the outer view."}),(0,o.jsx)(ScrollAreaExample,{...e,children:(0,o.jsxs)("div",{style:{padding:"0 12px"},children:[(0,o.jsx)("p",{style:{margin:"0 0 8px",font:"bold 13px/1 sans-serif"},children:"Outer scroll area"}),(0,o.jsx)(VerticalContent,{paragraphs:4}),(0,o.jsxs)("div",{style:{margin:"12px 0",border:"1px solid #d1d5db",borderRadius:6},children:[(0,o.jsx)("p",{style:{margin:0,padding:"8px 12px",font:"bold 12px/1 sans-serif",borderBottom:"1px solid #e5e7eb"},children:"Inner scroll area"}),(0,o.jsx)(n.F,{type:"always",maxHeight:120,"aria-label":"Inner scroll area",children:(0,o.jsx)("div",{style:{padding:"4px 12px"},children:(0,o.jsx)(VerticalContent,{paragraphs:10})})})]}),(0,o.jsx)(VerticalContent,{paragraphs:8})]})})]})},j={args:{type:"always",maxHeight:280,maxWidth:420,overflowX:"hidden","aria-label":"Article"},name:"Horizontal track inside vertical content",render:e=>(0,o.jsxs)(ScrollAreaExample,{...e,children:[(0,o.jsx)(VerticalContent,{paragraphs:3}),(0,o.jsx)("p",{children:"Scroll the row sideways, then use a vertical wheel over its horizontal track."}),(0,o.jsx)(n.F,{type:"always",maxHeight:100,maxWidth:"100%",overflowY:"hidden","aria-label":"Horizontal results",children:(0,o.jsx)(HorizontalContent,{})}),(0,o.jsx)(VerticalContent,{paragraphs:8})]})},S={...c,globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},A={...c,globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Scrollbar visibility',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Always visible">
        <ScrollArea type="always" maxHeight={180} maxWidth="min(100%, 260px)" aria-label="Always visible scrollbars">
          <VerticalContent paragraphs={5} />
        </ScrollArea>
      </Example>
      <Example title="Reveal on hover">
        <ScrollArea type="hover" maxHeight={180} maxWidth="min(100%, 260px)" aria-label="Reveal scrollbars on hover">
          <VerticalContent paragraphs={5} />
        </ScrollArea>
      </Example>
      <Example title="Reveal while scrolling">
        <ScrollArea
          type="scroll"
          maxHeight={180}
          maxWidth="min(100%, 260px)"
          aria-label="Reveal scrollbars while scrolling"
        >
          <VerticalContent paragraphs={5} />
        </ScrollArea>
      </Example>
      <Example title="Scroll both axes">
        <ScrollArea type="auto" maxHeight={180} maxWidth="min(100%, 320px)" aria-label="Scroll both axes">
          <BothAxesContent rows={6} cols={8} />
        </ScrollArea>
      </Example>
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { maxHeight: 260, maxWidth: 400 },
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...c.parameters?.docs?.source},description:{story:"Default vertical scroll area. Hover the area to reveal the scrollbar.",...c.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { maxWidth: 400, overflowY: 'hidden' },
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '8px 0' }}>
          <HorizontalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:"Horizontal overflow with a row of content items wider than the container.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { maxHeight: 260, maxWidth: 400 },
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: 8 }}>
          <BothAxesContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`Both horizontal and vertical overflow. A corner element is shown where
the two scrollbars meet.`,...m.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { type: 'always', maxHeight: 260, maxWidth: 400 },
  name: 'Type: Always',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:'`type="always"` — scrollbars are permanently visible whenever the content\noverflows, matching the behaviour of a traditional always-on scrollbar.',...x.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { type: 'scroll', maxHeight: 260, maxWidth: 400 },
  name: 'Type: Scroll',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:'`type="scroll"` — scrollbars appear only while scrolling and then hide\nafter the `scrollHideDelay` (default 600ms).',...g.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { type: 'auto', maxHeight: 260, maxWidth: 400 },
  name: 'Type: Auto',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...u.parameters?.docs?.source},description:{story:'`type="auto"` — visible on hover AND while scrolling.',...u.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { variant: 'dark', maxHeight: 260, maxWidth: 400 },
  name: 'Variant: Dark',
  render: (args) => (
    <div
      data-theme="dark"
      style={{ padding: 24, background: colorBackground, color: colorTextPrimary, borderRadius: 8 }}
    >
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          {Array.from({ length: 12 }, (_, i) => (
            <p
              key={i}
              style={{
                margin: '0 0 10px',
                padding: '8px 12px',
                background: colorSurface,
                borderRadius: 4,
                fontFamily: 'monospace',
                fontSize: 13,
                color: colorTextPrimary,
                whiteSpace: 'nowrap',
              }}
            >
              {\`Dark item $\{i + 1}\`}
            </p>
          ))}
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:'`variant="dark"` — white thumbs for use on dark backgrounds.',...h.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { variant: 'light', maxHeight: 260, maxWidth: 400 },
  name: 'Variant: Light',
  render: (args) => (
    <div
      data-theme="light"
      style={{
        padding: 24,
        background: colorBackground,
        color: colorTextPrimary,
        borderRadius: 8,
        border: \`1px solid $\{colorBorder}\`,
      }}
    >
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:'`variant="light"` — contrasting black thumbs for use on light/white backgrounds.',...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { maxHeight: 180, maxWidth: 400 },
  name: 'With maxHeight',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <VerticalContent paragraphs={20} />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...y.parameters?.docs?.source},description:{story:"`maxHeight` constrains the scroll area to a pixel height. Content taller\nthan this will scroll vertically.",...y.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { maxWidth: 320, overflowY: 'hidden' },
  name: 'With maxWidth',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '8px 0' }}>
          <HorizontalContent columns={30} />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:"`maxWidth` constrains the scroll area to a pixel width. Content wider than\nthis will scroll horizontally.",...f.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { dir: 'rtl', maxWidth: 400, overflowY: 'hidden' },
  name: 'RTL Direction',
  render: (args) => (
    <div style={{ padding: 24, direction: args.dir === 'rtl' ? 'rtl' : 'ltr' }}>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '8px 0' }}>
          <HorizontalContent columns={25} />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...w.parameters?.docs?.source},description:{story:'`dir="rtl"` — horizontal offset calculations are mirrored for right-to-left\ncontent.',...w.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { maxHeight: 400, maxWidth: 500, 'aria-label': 'Outer scroll area' },
  name: 'Nested Scroll Areas',
  render: (args) => (
    <div style={{ padding: 24 }}>
      <p>Wheel over the inner scrollbar. At its boundary, keep scrolling to move the outer view.</p>
      <ScrollAreaExample {...args}>
        <div style={{ padding: '0 12px' }}>
          <p style={{ margin: '0 0 8px', font: 'bold 13px/1 sans-serif' }}>Outer scroll area</p>
          <VerticalContent paragraphs={4} />

          <div style={{ margin: '12px 0', border: '1px solid #d1d5db', borderRadius: 6 }}>
            <p
              style={{
                margin: 0,
                padding: '8px 12px',
                font: 'bold 12px/1 sans-serif',
                borderBottom: '1px solid #e5e7eb',
              }}
            >
              Inner scroll area
            </p>
            <ScrollArea type="always" maxHeight={120} aria-label="Inner scroll area">
              <div style={{ padding: '4px 12px' }}>
                <VerticalContent paragraphs={10} />
              </div>
            </ScrollArea>
          </div>

          <VerticalContent paragraphs={8} />
        </div>
      </ScrollAreaExample>
    </div>
  ),
}`,...b.parameters?.docs?.source},description:{story:"Two nested scroll areas, each with independent overflow tracking.",...b.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { type: 'always', maxHeight: 280, maxWidth: 420, overflowX: 'hidden', 'aria-label': 'Article' },
  name: 'Horizontal track inside vertical content',
  render: (args) => (
    <ScrollAreaExample {...args}>
      <VerticalContent paragraphs={3} />
      <p>Scroll the row sideways, then use a vertical wheel over its horizontal track.</p>
      <ScrollArea type="always" maxHeight={100} maxWidth="100%" overflowY="hidden" aria-label="Horizontal results">
        <HorizontalContent />
      </ScrollArea>
      <VerticalContent paragraphs={8} />
    </ScrollAreaExample>
  ),
}`,...j.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...S.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...A.parameters?.docs?.source}}},t.d(a,{},{BothAxes:m,DarkMode:A,Default:c,HorizontalScroll:p,LightMode:S,Nested:b,OrthogonalWheelChaining:j,RTL:w,Showcase:d,TypeAlways:x,TypeAuto:u,TypeScroll:g,VariantDark:h,VariantLight:v,WithMaxHeight:y,WithMaxWidth:f,__namedExportsOrder:["Showcase","Default","HorizontalScroll","BothAxes","TypeAlways","TypeScroll","TypeAuto","VariantDark","VariantLight","WithMaxHeight","WithMaxWidth","RTL","Nested","OrthogonalWheelChaining","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var l=e.length;for(a=0;a<l;a++)e[a]&&(t=r(e[a]))&&(o&&(o+=" "),o+=t)}else for(t in e)e[t]&&(o&&(o+=" "),o+=t);return o}a.A=function clsx(){for(var e,a,t=0,o="",l=arguments.length;t<l;t++)(e=arguments[t])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=Symbol.for("react.element"),s=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,n=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var o,s={},c=null,p=null;for(o in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(p=a.ref),a)i.call(a,o)&&!d.hasOwnProperty(o)&&(s[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===s[o]&&(s[o]=a[o]);return{$$typeof:l,type:e,key:c,ref:p,props:s,_owner:n.current}}a.Fragment=s,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/internal/dom/bindDocumentPointerListeners.ts"(e,a,t){var o=t("../ui-base/src/internal/dom/composedTree.ts");function bindDocumentPointerListeners(e,a,t=!1){for(let[l,s]of a)o.L(e,"addEventListener",[l,s,t]);let l=!0;return()=>{if(l)for(let[s,i]of(l=!1,a))o.L(e,"removeEventListener",[s,i,t])}}t.d(a,{},{V:bindDocumentPointerListeners})},"../ui-base/src/internal/dom/observeDomOwnership.ts"(e,a,t){var o=t("../ui-base/src/internal/dom/composedTree.ts");function walkPhysicalAncestry(e,a){let t=e;for(;t;){let e=o.m(t);a(t,e),t=e??o.M(t)}}function createDomOwnershipObserver(e){let a,t,o=new Map;return{update:function update(l,s=MutationObserver){if(t===s&&o.size===l.size){let e=o.entries();if(Array.from(l).every(([a,t])=>{let o=e.next().value;return o?.[0]===a&&o[1]===t}))return!1}a?.disconnect();let i=t===s&&a?a:new s(e);for(let[e,n]of(t=s,o=l,a=i,o))i.observe(e,n);return!0},disconnect:function disconnect(){a?.disconnect(),a=void 0,t=void 0,o=new Map}}}t.d(a,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})},"../ui-base/src/internal/dom/observeGestureHost.ts"(e,a,t){var o=t("../ui-base/src/internal/dom/composedTree.ts"),l=t("../ui-base/src/internal/dom/observeDomOwnership.ts");let s=new WeakSet,i=new WeakMap;function isDocumentTransition(e,a,t){return e.isTrusted&&o.T(e,"target")===a&&o.T(e,"currentTarget")===t}function retireDocument(e,a,t){if(s.add(e),!t.persisted)return void i.get(e)?.();function onPageShow(t){isDocumentTransition(t,e,a)&&t.persisted&&o.D(e)===a&&o.Z(a,"document")===e&&(release(),s.delete(e))}function release(){o.L(a,"removeEventListener",["pageshow",onPageShow,!0]),i.delete(e)}i.has(e)||(i.set(e,release),o.L(a,"addEventListener",["pageshow",onPageShow,!0]))}function*walkGestureDocuments(e){let a=new Set,t=e;for(;t;){let e=o.S(t);if(!e||a.has(e))return;a.add(e);let l=o.D(e);yield{target:t,ownerDocument:e,view:l},t=(l&&o.Z(l,"frameElement"))??null}}function isCurrentGestureHost({target:e,ownerDocument:a}){if(o.S(e)!==a)return!1;for(let a of walkGestureDocuments(e))if(!a.view||s.has(a.ownerDocument)||!0!==o.T(a.target,"isConnected"))return!1;return!0}function observeGestureHost(e,a){let t=!1,s=l.g(()=>{!t&&a()&&observeAncestry()}),i={childList:!0},n=new Map;function observeDocument(e,l){let listener=o=>{!t&&isDocumentTransition(o,e,l)&&(retireDocument(e,l,o),a())};o.L(l,"addEventListener",["pagehide",listener,!0]),n.set(e,{view:l,listener})}function observeAncestry(){let a=new Map,t=new Set;for(let{target:o,ownerDocument:s,view:d}of walkGestureDocuments(e))l.I(o,(e,t)=>{t&&a.set(t,i)}),t.add(s),d&&!n.has(s)&&observeDocument(s,d);for(let[e,{view:a,listener:l}]of n)t.has(e)||(o.L(a,"removeEventListener",["pagehide",l,!0]),n.delete(e));s.update(a)}return observeAncestry(),()=>{for(let{view:e,listener:a}of(t=!0,s.disconnect(),n.values()))o.L(e,"removeEventListener",["pagehide",a,!0]);n.clear()}}t.d(a,{},{M:observeGestureHost,X:isCurrentGestureHost})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,t){t.d(a,{A:()=>d});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=t("../ui-base/src/utilities/forwardRef/index.ts"),i=t("./src/components/FlexLayout/internal/layout.ts"),n={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let d=s.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:t,...s}){let d=l.A("column"===a&&n.column,t&&n.wrap);return(0,o.jsx)("div",{ref:e,...i.B(s,n,d)})})},"./src/components/ScrollArea/ScrollArea.tsx"(e,a,t){t.d(a,{F:()=>c});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=t("../ui-base/src/utilities/forwardRef/index.ts"),i=t("../ui-base/src/utilities/composeRefs/index.ts"),n=t("../ui-base/src/hooks/useScrollArea/useScrollArea.ts");let d=s.R(function BaseScrollAreaRender({ref:e,children:a,type:t="hover",scrollHideDelay:l=600,dir:s="ltr","aria-label":d,overflowX:c="scroll",overflowY:p="scroll",className:m,style:x,viewportClassName:g,viewportRef:u,contentClassName:h,scrollbarXClassName:v,scrollbarYClassName:y,thumbXClassName:f,thumbYClassName:w,cornerClassName:b}){let{rootProps:j,viewportProps:S,scrollbarXProps:A,scrollbarYProps:E,thumbXProps:k,thumbYProps:C,state:W}=n.Q({type:t,scrollHideDelay:l,dir:s,"aria-label":d,overflowX:c,overflowY:p}),H=W.hasOverflowX&&W.hasOverflowY&&"scroll"===c&&"scroll"===p,_=i.s(S.ref,u);return(0,o.jsxs)("div",{ref:e,dir:s,className:m,style:x,...j,"data-scroll-area":"",children:[(0,o.jsx)("div",{className:g,...S,ref:_,children:(0,o.jsx)("div",{className:h,children:a})}),"scroll"===c&&(0,o.jsx)("div",{className:v,...A,children:(0,o.jsx)("div",{className:f,...k})}),"scroll"===p&&(0,o.jsx)("div",{className:y,...E,children:(0,o.jsx)("div",{className:w,...C})}),H&&null!=b&&(0,o.jsx)("div",{className:b})]})}),c=s.R(function ScrollAreaRender({ref:e,variant:a="default",maxHeight:t,maxWidth:s,className:i,children:n,...c}){let p="";"dark"===a?p="variantDark-mSNgM9oK0V":"light"===a&&(p="variantLight-VAvm9cLhoT");let m=l.A("root-cwZcrSteCI",p,i)||void 0,x={};if(null!=t){let e="number"==typeof t?`${t}px`:t;x.height=e,x.maxHeight=e}if(null!=s){let e="number"==typeof s?`${s}px`:s;x.width=e,x.maxWidth=e}return(0,o.jsx)(d,{...c,ref:e,className:m,style:Object.keys(x).length>0?x:void 0,viewportClassName:"viewport-coeoR11WLG",contentClassName:"content-BKgL4Wuxb9",scrollbarXClassName:"scrollbarX-HpAKAD2JxC",scrollbarYClassName:"scrollbarY-hY8_Sin3ul",thumbXClassName:"thumbX-JnXeMzwaMv",thumbYClassName:"thumbY-rSp4Y3cq4I",cornerClassName:"corner-OksHgROER8",children:n})})}}]);