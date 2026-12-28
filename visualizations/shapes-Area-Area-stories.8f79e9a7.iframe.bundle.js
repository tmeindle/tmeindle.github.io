"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["y6"],{"./src/shapes/Area/Area.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>d,CardinalCurve:()=>h,CustomCSS:()=>u,Interactive:()=>f,SteppedArea:()=>m,WithCurvedLine:()=>p,WithCustomTooltip:()=>g,WithTooltip:()=>x,__namedExportsOrder:()=>y,default:()=>c});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("storybook/actions"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),s=r("./src/shapes/Area/index.ts");let createSampleData=(e,t)=>{let r=[],o=[];for(let i=0;i<=10;i++){let a=i/10*e,s=Math.min(Math.max(.3*t+.2*t*Math.sin(.5*i),0),t),l=Math.min(Math.max(.7*t+.1*t*Math.cos(.5*i),0),t);r.push({x:a,y:s}),o.push({x:a,y:l})}return{top:r,bottom:o}};function Template(e){let{topLinePoints:t=[],bottomLinePoints:r=[]}=e,{top:i,bottom:a}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsx)("svg",{width:600,height:300,children:(0,o.jsx)(s.A,{...e,topLinePoints:i,bottomLinePoints:a})})}var l=r("./src/stories/index.ts"),n=r("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts");function InteractiveTemplate(e){let{topLinePoints:t=[],bottomLinePoints:r=[],onClick:i}=e,{top:a,bottom:c}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:600,height:300,role:"img","aria-label":"Area between two sampled boundaries",children:[(0,o.jsx)("desc",{children:"The filled region joins the two boundaries whose coordinates are listed below."}),(0,o.jsx)(s.A,{...e,topLinePoints:a,bottomLinePoints:c})]}),(0,o.jsx)(l.r,{label:"Area actions",items:["Select area"],onSelect:(e,t)=>i?.(t)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("details",{children:[(0,o.jsx)("summary",{children:"Area boundary coordinates in SVG drawing units"}),(0,o.jsxs)("table",{children:[(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,o.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,o.jsx)("tbody",{children:n.w(a,({x:e,y:t})=>`${e}:${t}`).map(({value:e,key:t},r)=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y}),(0,o.jsx)("td",{children:c[r]?.y??0})]},t))})]})]})})]})}var c={title:"Shapes/Area",component:s.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let d={render:Template,args:{fillColor:"#4cc9f0",fillOpacity:.7,strokeColor:"#4361ee",strokeWidth:1,opacity:1}},p={render:Template,args:{fillColor:"#f72585",fillOpacity:.5,strokeColor:"#b5179e",strokeWidth:2,curve:a.q}},m={render:Template,args:{fillColor:"#b9fbc0",fillOpacity:.6,strokeColor:"#2d6a4f",strokeWidth:1,curve:a.U}},h={render:Template,args:{fillColor:"#ffd60a",fillOpacity:.8,strokeColor:"#ff6f00",strokeWidth:2,curve:a.y}},u={render:Template,args:{fillColor:"#00b4d8",fillOpacity:.6,strokeColor:"#03045e",strokeWidth:1,className:"customShadow-fY7KmgacQg"}},f={render:InteractiveTemplate,args:{fillColor:"#8338ec",fillOpacity:.7,onClick:(0,i.action)("Area clicked")}},x={render:Template,args:{fillColor:"#8338ec",fillOpacity:.7,tooltipContent:"This is an area chart",isTooltipActive:!0}},g={render:Template,args:{fillColor:"#f15bb5",fillOpacity:.6,strokeColor:"#9b5de5",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Area Chart"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Area"}),(0,o.jsx)("li",{children:"Fill: #f15bb5 (60% opacity)"}),(0,o.jsx)("li",{children:"Points: Sample data"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},y=["Basic","WithCurvedLine","SteppedArea","CardinalCurve","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#4cc9f0',
    fillOpacity: 0.7,
    strokeColor: '#4361ee',
    strokeWidth: 1,
    opacity: 1,
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#f72585',
    fillOpacity: 0.5,
    strokeColor: '#b5179e',
    strokeWidth: 2,
    curve: curveBasis,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#b9fbc0',
    fillOpacity: 0.6,
    strokeColor: '#2d6a4f',
    strokeWidth: 1,
    curve: curveStepAfter,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#ffd60a',
    fillOpacity: 0.8,
    strokeColor: '#ff6f00',
    strokeWidth: 2,
    curve: curveCardinal,
  },
}`,...h.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#00b4d8',
    fillOpacity: 0.6,
    strokeColor: '#03045e',
    strokeWidth: 1,
    className: styles.customShadow,
  },
}`,...u.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    fillColor: '#8338ec',
    fillOpacity: 0.7,
    onClick: action('Area clicked'),
  },
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#8338ec',
    fillOpacity: 0.7,
    tooltipContent: 'This is an area chart',
    isTooltipActive: true,
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#f15bb5',
    fillOpacity: 0.6,
    strokeColor: '#9b5de5',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Area Chart</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Type: Area</li>
          <li>Fill: #f15bb5 (60% opacity)</li>
          <li>Points: Sample data</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'top',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
}`,...g.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,r){var o=r("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:r}){let i=o.$(t)?o.w(t,e.x,"x"):null,a=o.$(r)?o.w(r,e.y,"y"):null;return void 0===i||void 0===a?void 0:{x:i,y:a}}function transformCoordinate(e,t,r){let{xScale:i,yScale:a,contentLeft:s,contentTop:l,invertYAxis:n,contentHeight:c}=r,d="x"===e?o.w(i,t,e):o.w(a,t,e);if(void 0!==d)return"x"===e?s+d:l+(!a&&n?c-d:d)}function transformPoint(e,t){let r=getCategoryCenters(e,t);if(!r)return;let o=null===r.x?transformCoordinate("x",e.x,t):t.contentLeft+r.x,i=null===r.y?transformCoordinate("y",e.y,t):t.contentTop+r.y;return void 0===o||void 0===i?void 0:{x:o,y:i}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},r){let o=1/0,i=-1/0,a=1/0,s=-1/0;for(let l of e)for(let e of l){let l=!r||void 0!==getCategoryCenters(e,r);l&&t.x&&"number"==typeof e.x&&(o=Math.min(o,e.x),i=Math.max(i,e.x)),l&&t.y&&"number"==typeof e.y&&(a=Math.min(a,e.y),s=Math.max(s,e.y))}return{xDomain:1/0===o?[0,1]:[o,i],yDomain:1/0===a?[0,1]:[a,s]}}r.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,t,r){r.d(t,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./src/shapes/Label/index.ts"),s=r("./src/types/events/events.ts"),l=r("./src/frames/CartesianPlot/index.ts"),n=r("./src/helpers/scales/scales.ts"),c=r("./src/helpers/transformPoints/transformPoints.ts");let d={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,t){return{width:e?.width??t?.width,height:e?.height??t?.height,padding:e?.padding??t?.padding,minWidth:e?.minWidth??t?.minWidth,maxWidth:e?.maxWidth??t?.maxWidth,minHeight:e?.minHeight??t?.minHeight,maxHeight:e?.maxHeight??t?.maxHeight,fontFamily:e?.fontFamily??t?.fontFamily??d.fontFamily,fontSize:e?.fontSize??t?.fontSize??d.fontSize,fontWeight:e?.fontWeight??t?.fontWeight??d.fontWeight,fontStyle:e?.fontStyle??t?.fontStyle,lineHeight:e?.lineHeight??t?.lineHeight,ellipsis:e?.truncate??t?.truncate}}function resolveLabelStyle(e,t){return{...resolveLabelMetrics(e,t),textDecoration:e?.textDecoration??t?.textDecoration,fillColor:e?.fillColor??t?.fillColor??d.fillColor,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,anchor:e?.anchor??t?.anchor??d.anchor,backgroundColor:e?.backgroundColor??t?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??t?.backgroundOpacity,borderColor:e?.borderColor??t?.borderColor,borderWidth:e?.borderWidth??t?.borderWidth,borderOpacity:e?.borderOpacity??t?.borderOpacity,borderRadius:e?.borderRadius??t?.borderRadius,opacity:e?.opacity??t?.opacity,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,rotation:e?.rotation??t?.rotation,className:e?.className??t?.className}}function LabelPlot({data:e,config:t,...r}){let{xScale:d,yScale:p}=r,m=(0,i.useCallback)((e,t)=>c.b([e],t,{xScale:d,yScale:p}),[d,p]),h=l.j({...r,data:e,categorical:"both",calculateDomains:m}),u=a.u(),f=n.$(h.xScale),x=n.$(h.yScale);return(0,o.jsx)(l.A,{...r,children:e.map((e,r)=>{let i=c.v(e,h);if(!i)return null;let l=resolveLabelStyle(e.style,t);if(f||x){let{width:t,height:r}=u({text:e.label,...l}),o=a.v(l.anchor??"center",t,r);f&&(i.x-=o.x),x&&(i.y-=o.y)}return(0,o.jsx)(a.A,{text:e.label,...i,...l,...s.h(t,r)},`label-${r}`)})})}},"./src/shapes/Area/index.ts"(e,t,r){r.d(t,{A:()=>Area_Area});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,r=a.l){return e.length&&t.length&&a.W().x(e=>e.x).y0((e,r)=>t[r]?.y??0).y1(e=>e.y).curve(r)(e)||""}var s=r("./src/components/SvgShape/index.ts"),l=r("./src/components/Tooltip/index.ts"),Area_Area=function Area({id:e,topLinePoints:t=[],bottomLinePoints:r=[],curve:n=a.l,fillColor:c="steelblue",fillOpacity:d=1,strokeColor:p="none",strokeWidth:m=0,strokeOpacity:h=1,opacity:u=1,className:f,tooltipContent:x,isTooltipActive:g,tooltipStyle:y={},onClick:b,onContextMenu:C,onDoubleClick:v,onMouseDown:k,onMouseUp:S,onMouseEnter:j,onMouseLeave:A,onMouseMove:W,onMouseOver:O,onMouseOut:T,onFocus:w,onBlur:P}){let[_,L]=(0,i.useState)(null),M=createAreaPath(t,r,n);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(s.A,{id:e,ref:L,className:f,d:M,fill:c,fillOpacity:d,stroke:p,strokeWidth:m,strokeOpacity:h,opacity:u,onClick:b,onContextMenu:C,onDoubleClick:v,onMouseDown:k,onMouseUp:S,onMouseEnter:j,onMouseLeave:A,onMouseMove:W,onMouseOver:O,onMouseOut:T,onFocus:w,onBlur:P}),null!=x&&!1!==x&&(0,o.jsx)(l.m,{active:g,anchor:_,tooltipStyle:y,children:x})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{w:()=>PriceChart,r:()=>StoryActions,E:()=>d,v:()=>usePriceSelection,U:()=>weightedNode});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/frames/CartesianPlot/index.ts"),l=r("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,t){let[r,o]=(0,a.useState)();return{current:e.find(e=>e.x===r)??e[e.length-1],onClick:e=>{o(e.datum.x),t?.(e)}}}function describe({x:e,open:t,high:r,low:o,close:i}){return`${e}   Open $${t}   High $${r}   Low $${o}   Close $${i}`}let n=[95,100,105,110,115];function PriceChart({data:e,width:t,height:r,current:a,onClick:c,children:d}){return(0,o.jsxs)("figure",{style:{margin:0,width:t,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,o.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,o.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,o.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:a&&describe(a)}),(0,o.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,o.jsxs)(s.h,{width:t,height:r,xScale:i.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:n,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,o.jsx)(l.A,{xScale:i.m(),left:-48,top:-10,data:n.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),d]})}),(0,o.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,t)=>(0,o.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===a,onClick:r=>c({datum:e,index:t,event:r}),style:{flex:"1 1 0",padding:"8px 0",background:e===a?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===a?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let c={control:"radio",options:["none","circle","arrow"]},d={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...c,name:"Section cap"},endCap:{...c,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,t,r){return{id:e,name:e,style:{fillColor:t},labelSize:{width:8*e.length+6,height:20},..."number"==typeof r?{value:r}:{children:r}}}}}]);