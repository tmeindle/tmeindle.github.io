"use strict";(globalThis.rspackChunkui_components||=[]).push([["3t"],{"./src/components/ScrollArea/ScrollArea.stories.tsx"(e,r,a){a.r(r);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=a("../ui-theme/dist/variables-js/colors.js"),i=a("./.storybook/Examples.tsx"),s=a("./src/components/ScrollArea/ScrollArea.tsx");function VerticalContent({paragraphs:e=12}){return(0,t.jsx)(t.Fragment,{children:Array.from({length:e},(e,r)=>(0,t.jsx)("p",{style:{margin:"0 0 12px",padding:"8px 12px",background:r%2==0?l.z:l.IS,color:l._3,borderRadius:4,fontFamily:"monospace",fontSize:13,whiteSpace:"nowrap"},children:`Line ${r+1} — scroll area content item`},r))})}function HorizontalContent({columns:e=20}){return(0,t.jsx)("div",{style:{display:"flex",gap:8},children:Array.from({length:e},(e,r)=>(0,t.jsx)("div",{style:{flexShrink:0,width:80,height:60,display:"flex",alignItems:"center",justifyContent:"center",background:r%2==0?"#dbeafe":"#bfdbfe",borderRadius:6,fontFamily:"monospace",fontSize:12,color:"#1e40af"},children:r+1},r))})}function BothAxesContent({rows:e=10,cols:r=15}){return(0,t.jsx)("div",{style:{display:"inline-grid",gridTemplateColumns:`repeat(${r}, 80px)`,gap:6},children:Array.from({length:e*r},(e,r)=>(0,t.jsx)("div",{style:{height:40,display:"flex",alignItems:"center",justifyContent:"center",background:r%2==0?l.t:l.IS,color:l._3,borderRadius:4,fontSize:11,fontFamily:"monospace"},children:r+1},r))})}r.default={title:"Components/ScrollArea",component:s.F,tags:["autodocs"],argTypes:{type:{control:"select",options:["hover","scroll","auto","always"],description:"Scrollbar visibility mode",table:{defaultValue:{summary:"hover"}}},variant:{control:"select",options:["default","dark","light"],description:"Visual style variant",table:{defaultValue:{summary:"default"}}},dir:{control:"select",options:["ltr","rtl"],description:"Text direction",table:{defaultValue:{summary:"ltr"}}},overflowX:{control:"select",options:["scroll","hidden"],description:"Enable or disable horizontal scrolling",table:{defaultValue:{summary:"scroll"}}},overflowY:{control:"select",options:["scroll","hidden"],description:"Enable or disable vertical scrolling",table:{defaultValue:{summary:"scroll"}}},scrollHideDelay:{control:"number",description:"Milliseconds before scrollbars auto-hide",table:{defaultValue:{summary:"600"}}},maxHeight:{control:"text",description:"Maximum height (px number or CSS string)"},maxWidth:{control:"text",description:"Maximum width (px number or CSS string)"}}};let o={name:"Scrollbar visibility",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(i.J,{children:[(0,t.jsx)(i.R,{title:"Always visible",children:(0,t.jsx)(s.F,{type:"always",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Always visible scrollbars",children:(0,t.jsx)(VerticalContent,{paragraphs:5})})}),(0,t.jsx)(i.R,{title:"Reveal on hover",children:(0,t.jsx)(s.F,{type:"hover",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Reveal scrollbars on hover",children:(0,t.jsx)(VerticalContent,{paragraphs:5})})}),(0,t.jsx)(i.R,{title:"Reveal while scrolling",children:(0,t.jsx)(s.F,{type:"scroll",maxHeight:180,maxWidth:"min(100%, 260px)","aria-label":"Reveal scrollbars while scrolling",children:(0,t.jsx)(VerticalContent,{paragraphs:5})})}),(0,t.jsx)(i.R,{title:"Scroll both axes",children:(0,t.jsx)(s.F,{type:"auto",maxHeight:180,maxWidth:"min(100%, 320px)","aria-label":"Scroll both axes",children:(0,t.jsx)(BothAxesContent,{rows:6,cols:8})})})]})},n={args:{maxHeight:260,maxWidth:400},render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{})})})})},d={render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,maxWidth:400,overflowY:"hidden",children:(0,t.jsx)("div",{style:{padding:"8px 0"},children:(0,t.jsx)(HorizontalContent,{})})})})},c={render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:8},children:(0,t.jsx)(BothAxesContent,{})})})})},p={name:"Type: Always",render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,type:"always",maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{})})})})},m={name:"Type: Scroll",render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,type:"scroll",maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{})})})})},h={name:"Type: Auto",render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,type:"auto",maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{})})})})},u={name:"Variant: Dark",render:e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:24,background:l.G,color:l._3,borderRadius:8},children:(0,t.jsx)(s.F,{...e,variant:"dark",maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:Array.from({length:12},(e,r)=>(0,t.jsx)("p",{style:{margin:"0 0 10px",padding:"8px 12px",background:l.z,borderRadius:4,fontFamily:"monospace",fontSize:13,color:l._3,whiteSpace:"nowrap"},children:`Dark item ${r+1}`},r))})})})},x={name:"Variant: Light",render:e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:24,background:l.G,color:l._3,borderRadius:8,border:`1px solid ${l.o}`},children:(0,t.jsx)(s.F,{...e,variant:"light",maxHeight:260,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{})})})})},g={name:"With maxHeight",render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,maxHeight:180,maxWidth:400,children:(0,t.jsx)("div",{style:{padding:"0 12px"},children:(0,t.jsx)(VerticalContent,{paragraphs:20})})})})},v={name:"With maxWidth",render:e=>(0,t.jsx)("div",{style:{padding:24},children:(0,t.jsx)(s.F,{...e,maxWidth:320,overflowY:"hidden",children:(0,t.jsx)("div",{style:{padding:"8px 0"},children:(0,t.jsx)(HorizontalContent,{columns:30})})})})},y={name:"RTL Direction",render:e=>(0,t.jsx)("div",{style:{padding:24,direction:"rtl"},children:(0,t.jsx)(s.F,{...e,dir:"rtl",maxWidth:400,overflowY:"hidden",children:(0,t.jsx)("div",{style:{padding:"8px 0"},children:(0,t.jsx)(HorizontalContent,{columns:25})})})})},b={name:"Nested Scroll Areas",render:e=>(0,t.jsxs)("div",{style:{padding:24},children:[(0,t.jsx)("p",{children:"Wheel over the inner scrollbar. At its boundary, keep scrolling to move the outer view."}),(0,t.jsx)(s.F,{...e,maxHeight:400,maxWidth:500,"aria-label":"Outer scroll area",children:(0,t.jsxs)("div",{style:{padding:"0 12px"},children:[(0,t.jsx)("p",{style:{margin:"0 0 8px",font:"bold 13px/1 sans-serif"},children:"Outer scroll area"}),(0,t.jsx)(VerticalContent,{paragraphs:4}),(0,t.jsxs)("div",{style:{margin:"12px 0",border:"1px solid #d1d5db",borderRadius:6},children:[(0,t.jsx)("p",{style:{margin:0,padding:"8px 12px",font:"bold 12px/1 sans-serif",borderBottom:"1px solid #e5e7eb"},children:"Inner scroll area"}),(0,t.jsx)(s.F,{type:"always",maxHeight:120,"aria-label":"Inner scroll area",children:(0,t.jsx)("div",{style:{padding:"4px 12px"},children:(0,t.jsx)(VerticalContent,{paragraphs:10})})})]}),(0,t.jsx)(VerticalContent,{paragraphs:8})]})})]})},S={name:"Horizontal track inside vertical content",render:e=>(0,t.jsxs)(s.F,{...e,type:"always",maxHeight:280,maxWidth:420,overflowX:"hidden","aria-label":"Article",children:[(0,t.jsx)(VerticalContent,{paragraphs:3}),(0,t.jsx)("p",{children:"Scroll the row sideways, then use a vertical wheel over its horizontal track."}),(0,t.jsx)(s.F,{type:"always",maxHeight:100,maxWidth:"100%",overflowY:"hidden","aria-label":"Horizontal results",children:(0,t.jsx)(HorizontalContent,{})}),(0,t.jsx)(VerticalContent,{paragraphs:8})]})},f={...n,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},w={...n,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Scrollbar visibility',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Always visible">\r
        <ScrollArea type="always" maxHeight={180} maxWidth="min(100%, 260px)" aria-label="Always visible scrollbars">\r
          <VerticalContent paragraphs={5} />\r
        </ScrollArea>\r
      </Example>\r
      <Example title="Reveal on hover">\r
        <ScrollArea type="hover" maxHeight={180} maxWidth="min(100%, 260px)" aria-label="Reveal scrollbars on hover">\r
          <VerticalContent paragraphs={5} />\r
        </ScrollArea>\r
      </Example>\r
      <Example title="Reveal while scrolling">\r
        <ScrollArea type="scroll" maxHeight={180} maxWidth="min(100%, 260px)" aria-label="Reveal scrollbars while scrolling">\r
          <VerticalContent paragraphs={5} />\r
        </ScrollArea>\r
      </Example>\r
      <Example title="Scroll both axes">\r
        <ScrollArea type="auto" maxHeight={180} maxWidth="min(100%, 320px)" aria-label="Scroll both axes">\r
          <BothAxesContent rows={6} cols={8} />\r
        </ScrollArea>\r
      </Example>\r
    </ExampleGrid>
}`,...o.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    maxHeight: 260,
    maxWidth: 400
  },
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...n.parameters?.docs?.source},description:{story:"Default vertical scroll area. Hover the area to reveal the scrollbar.",...n.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} maxWidth={400} overflowY="hidden">\r
        <div style={{
        padding: '8px 0'
      }}>\r
          <HorizontalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...d.parameters?.docs?.source},description:{story:"Horizontal overflow with a row of content items wider than the container.",...d.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: 8
      }}>\r
          <BothAxesContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...c.parameters?.docs?.source},description:{story:`Both horizontal and vertical overflow. A corner element is shown where\r
the two scrollbars meet.`,...c.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Type: Always',
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} type="always" maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...p.parameters?.docs?.source},description:{story:'`type="always"` — scrollbars are permanently visible whenever the content\r\noverflows, matching the behaviour of a traditional always-on scrollbar.',...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Type: Scroll',
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} type="scroll" maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...m.parameters?.docs?.source},description:{story:'`type="scroll"` — scrollbars appear only while scrolling and then hide\r\nafter the `scrollHideDelay` (default 600ms).',...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Type: Auto',
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} type="auto" maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...h.parameters?.docs?.source},description:{story:'`type="auto"` — visible on hover AND while scrolling.',...h.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Variant: Dark',
  render: args => <div data-theme="dark" style={{
    padding: 24,
    background: colorBackground,
    color: colorTextPrimary,
    borderRadius: 8
  }}>\r
      <ScrollArea {...args} variant="dark" maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          {Array.from({
          length: 12
        }, (_, i) => <p key={i} style={{
          margin: '0 0 10px',
          padding: '8px 12px',
          background: colorSurface,
          borderRadius: 4,
          fontFamily: 'monospace',
          fontSize: 13,
          color: colorTextPrimary,
          whiteSpace: 'nowrap'
        }}>\r
              {\`Dark item $\{i + 1}\`}\r
            </p>)}\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...u.parameters?.docs?.source},description:{story:'`variant="dark"` — white thumbs for use on dark backgrounds.',...u.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Variant: Light',
  render: args => <div data-theme="light" style={{
    padding: 24,
    background: colorBackground,
    color: colorTextPrimary,
    borderRadius: 8,
    border: \`1px solid $\{colorBorder}\`
  }}>\r
      <ScrollArea {...args} variant="light" maxHeight={260} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...x.parameters?.docs?.source},description:{story:'`variant="light"` — contrasting black thumbs for use on light/white backgrounds.',...x.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'With maxHeight',
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} maxHeight={180} maxWidth={400}>\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <VerticalContent paragraphs={20} />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`maxHeight` constrains the scroll area to a pixel height. Content taller\r\nthan this will scroll vertically.",...g.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'With maxWidth',
  render: args => <div style={{
    padding: 24
  }}>\r
      <ScrollArea {...args} maxWidth={320} overflowY="hidden">\r
        <div style={{
        padding: '8px 0'
      }}>\r
          <HorizontalContent columns={30} />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...v.parameters?.docs?.source},description:{story:"`maxWidth` constrains the scroll area to a pixel width. Content wider than\r\nthis will scroll horizontally.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'RTL Direction',
  render: args => <div style={{
    padding: 24,
    direction: 'rtl'
  }}>\r
      <ScrollArea {...args} dir="rtl" maxWidth={400} overflowY="hidden">\r
        <div style={{
        padding: '8px 0'
      }}>\r
          <HorizontalContent columns={25} />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...y.parameters?.docs?.source},description:{story:'`dir="rtl"` — horizontal offset calculations are mirrored for right-to-left\r\ncontent.',...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Nested Scroll Areas',
  render: args => <div style={{
    padding: 24
  }}>\r
      <p>Wheel over the inner scrollbar. At its boundary, keep scrolling to move the outer view.</p>\r
      <ScrollArea {...args} maxHeight={400} maxWidth={500} aria-label="Outer scroll area">\r
        <div style={{
        padding: '0 12px'
      }}>\r
          <p style={{
          margin: '0 0 8px',
          font: 'bold 13px/1 sans-serif'
        }}>Outer scroll area</p>\r
          <VerticalContent paragraphs={4} />\r
\r
          <div style={{
          margin: '12px 0',
          border: '1px solid #d1d5db',
          borderRadius: 6
        }}>\r
            <p style={{
            margin: 0,
            padding: '8px 12px',
            font: 'bold 12px/1 sans-serif',
            borderBottom: '1px solid #e5e7eb'
          }}>\r
              Inner scroll area\r
            </p>\r
            <ScrollArea type="always" maxHeight={120} aria-label="Inner scroll area">\r
              <div style={{
              padding: '4px 12px'
            }}>\r
                <VerticalContent paragraphs={10} />\r
              </div>\r
            </ScrollArea>\r
          </div>\r
\r
          <VerticalContent paragraphs={8} />\r
        </div>\r
      </ScrollArea>\r
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Two nested scroll areas, each with independent overflow tracking.",...b.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Horizontal track inside vertical content',
  render: args => <ScrollArea {...args} type="always" maxHeight={280} maxWidth={420} overflowX="hidden" aria-label="Article">\r
      <VerticalContent paragraphs={3} />\r
      <p>Scroll the row sideways, then use a vertical wheel over its horizontal track.</p>\r
      <ScrollArea type="always" maxHeight={100} maxWidth="100%" overflowY="hidden" aria-label="Horizontal results">\r
        <HorizontalContent />\r
      </ScrollArea>\r
      <VerticalContent paragraphs={8} />\r
    </ScrollArea>
}`,...S.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...f.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...Default,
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
}`,...w.parameters?.docs?.source}}},a.d(r,{},{BothAxes:c,DarkMode:w,Default:n,HorizontalScroll:d,LightMode:f,Nested:b,OrthogonalWheelChaining:S,RTL:y,Showcase:o,TypeAlways:p,TypeAuto:h,TypeScroll:m,VariantDark:u,VariantLight:x,WithMaxHeight:g,WithMaxWidth:v,__namedExportsOrder:["Showcase","Default","HorizontalScroll","BothAxes","TypeAlways","TypeScroll","TypeAuto","VariantDark","VariantLight","WithMaxHeight","WithMaxWidth","RTL","Nested","OrthogonalWheelChaining","LightMode","DarkMode"]})},"../ui-base/src/hooks/bindDocumentPointerListeners.ts"(e,r,a){var t=a("../ui-base/src/utilities/composedTree.ts");function bindDocumentPointerListeners(e,r,a=!1){for(let[l,i]of r)t.L(e,"addEventListener",[l,i,a]);let l=!0;return()=>{if(l)for(let[i,s]of(l=!1,r))t.L(e,"removeEventListener",[i,s,a])}}a.d(r,{},{V:bindDocumentPointerListeners})},"./src/components/ScrollArea/ScrollArea.tsx"(e,r,a){a.d(r,{F:()=>d});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),l=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/forwardRef/index.ts"),s=a("../ui-base/src/utilities/composeRefs/index.ts"),o=a("../ui-base/src/hooks/useScrollArea/useScrollArea.ts");let n=i.R(function BaseScrollAreaRender({ref:e,children:r,type:a="hover",scrollHideDelay:l=600,dir:i="ltr","aria-label":n,overflowX:d="scroll",overflowY:c="scroll",className:p,style:m,viewportClassName:h,viewportRef:u,contentClassName:x,scrollbarXClassName:g,scrollbarYClassName:v,thumbXClassName:y,thumbYClassName:b,cornerClassName:S}){let{rootProps:f,viewportProps:w,scrollbarXProps:j,scrollbarYProps:A,thumbXProps:C,thumbYProps:H,state:k}=o.Q({type:a,scrollHideDelay:l,dir:i,"aria-label":n,overflowX:d,overflowY:c}),W=k.hasOverflowX&&k.hasOverflowY&&"scroll"===d&&"scroll"===c,T=s.s(w.ref,u);return(0,t.jsxs)("div",{ref:e,dir:i,className:p,style:m,...f,"data-scroll-area":"",children:[(0,t.jsx)("div",{className:h,...w,ref:T,children:(0,t.jsx)("div",{className:x,children:r})}),"scroll"===d&&(0,t.jsx)("div",{className:g,...j,children:(0,t.jsx)("div",{className:y,...C})}),"scroll"===c&&(0,t.jsx)("div",{className:v,...A,children:(0,t.jsx)("div",{className:b,...H})}),W&&null!=S&&(0,t.jsx)("div",{className:S})]})});n.__docgenInfo={description:`Unstyled scroll area primitive. Composes \`useScrollArea\` and renders the
required DOM structure for overlay scrollbars. All visual styling is
controlled through consumer classes/root styles and the CSS custom properties
set by the hook.

@see ADR-012 — ScrollArea component design`,methods:[],displayName:"BaseScrollArea",props:{viewportRef:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:"The native scrolling viewport. The ordinary ref identifies the outer root."},children:{required:!0,tsType:{name:"ReactNode"},description:"Content inside the scrollable viewport."},type:{required:!1,tsType:{name:"union",raw:"'hover' | 'scroll' | 'auto' | 'always'",elements:[{name:"literal",value:"'hover'"},{name:"literal",value:"'scroll'"},{name:"literal",value:"'auto'"},{name:"literal",value:"'always'"}]},description:`Scrollbar visibility mode.
@default 'hover'`,defaultValue:{value:"'hover'",computed:!1}},scrollHideDelay:{required:!1,tsType:{name:"number"},description:`Milliseconds before scrollbars auto-hide.
@default 600`,defaultValue:{value:"600",computed:!1}},dir:{required:!1,tsType:{name:"union",raw:"'ltr' | 'rtl'",elements:[{name:"literal",value:"'ltr'"},{name:"literal",value:"'rtl'"}]},description:`Text direction for horizontal axis calculations.
@default 'ltr'`,defaultValue:{value:"'ltr'",computed:!1}},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible name for the scrolling viewport."},overflowX:{required:!1,tsType:{name:"union",raw:"'scroll' | 'hidden'",elements:[{name:"literal",value:"'scroll'"},{name:"literal",value:"'hidden'"}]},description:`Enable/disable horizontal scrolling.
@default 'scroll'`,defaultValue:{value:"'scroll'",computed:!1}},overflowY:{required:!1,tsType:{name:"union",raw:"'scroll' | 'hidden'",elements:[{name:"literal",value:"'scroll'"},{name:"literal",value:"'hidden'"}]},description:`Enable/disable vertical scrolling.
@default 'scroll'`,defaultValue:{value:"'scroll'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"CSS class for the root container."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles for the root container (e.g. CSS custom properties)."},viewportClassName:{required:!1,tsType:{name:"string"},description:"CSS class for the viewport element."},contentClassName:{required:!1,tsType:{name:"string"},description:"CSS class for the content wrapper div."},scrollbarXClassName:{required:!1,tsType:{name:"string"},description:"CSS class for horizontal scrollbar track."},scrollbarYClassName:{required:!1,tsType:{name:"string"},description:"CSS class for vertical scrollbar track."},thumbXClassName:{required:!1,tsType:{name:"string"},description:"CSS class for horizontal thumb."},thumbYClassName:{required:!1,tsType:{name:"string"},description:"CSS class for vertical thumb."},cornerClassName:{required:!1,tsType:{name:"string"},description:"CSS class for the corner element (visible when both scrollbars are shown)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}}};let d=i.R(function ScrollAreaRender({ref:e,variant:r="default",maxHeight:a,maxWidth:i,className:s,children:o,...d}){let c="";"dark"===r?c="variantDark-mSNgM9oK0V":"light"===r&&(c="variantLight-VAvm9cLhoT");let p=l.A("root-cwZcrSteCI",c,s)||void 0,m={};if(null!=a){let e="number"==typeof a?`${a}px`:a;m.height=e,m.maxHeight=e}if(null!=i){let e="number"==typeof i?`${i}px`:i;m.width=e,m.maxWidth=e}return(0,t.jsx)(n,{...d,ref:e,className:p,style:Object.keys(m).length>0?m:void 0,viewportClassName:"viewport-coeoR11WLG",contentClassName:"content-BKgL4Wuxb9",scrollbarXClassName:"scrollbarX-HpAKAD2JxC",scrollbarYClassName:"scrollbarY-hY8_Sin3ul",thumbXClassName:"thumbX-JnXeMzwaMv",thumbYClassName:"thumbY-rSp4Y3cq4I",cornerClassName:"corner-OksHgROER8",children:o})});d.__docgenInfo={description:`Pre-styled scroll area with overlay scrollbars. Wraps \`BaseScrollArea\` and
applies CSS Modules for macOS-like scrollbar visuals with design token
integration.

@see ADR-012 — ScrollArea component design`,methods:[],displayName:"ScrollArea",props:{variant:{required:!1,tsType:{name:"union",raw:"'default' | 'dark' | 'light'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'dark'"},{name:"literal",value:"'light'"}]},description:`Visual variant for theme integration.
@default 'default'`,defaultValue:{value:"'default'",computed:!1}},maxHeight:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"Sets the scroll area's height and maximum height. Excess content scrolls vertically.\nAccepts a number (pixels) or CSS string (e.g. `'80vh'`)."},maxWidth:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"Sets the scroll area's width and maximum width. Excess content scrolls horizontally.\nAccepts a number (pixels) or CSS string (e.g. `'100%'`)."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDivElement"}],raw:"Ref<HTMLDivElement>"},description:""}},composes:["Omit"]}}}]);