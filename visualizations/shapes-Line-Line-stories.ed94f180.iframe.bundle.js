"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["r9"],{"./src/shapes/Line/Line.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>d,Basis:()=>x,CappedCurve:()=>g,Cardinal:()=>k,CatmullRom:()=>C,CustomCSS:()=>u,Dashed:()=>m,Interactive:()=>h,Linear:()=>y,MonotoneX:()=>b,Natural:()=>v,Polyline:()=>p,Step:()=>f,WithCustomTooltip:()=>T,WithTooltip:()=>S,__namedExportsOrder:()=>j,default:()=>c});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("storybook/actions"),a=t("./src/shapes/Line/index.ts");function Template(e){return(0,o.jsx)("svg",{width:200,height:120,children:(0,o.jsx)(a.A,{...e})})}var i=t("./src/stories/index.ts"),n=t("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts");function InteractiveTemplate(e){let{points:r,onClick:t}=e;return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:200,height:120,role:"img","aria-label":"Line connecting X and Y samples",children:[(0,o.jsx)("desc",{children:"The line connects the coordinates listed below in sample order."}),(0,o.jsx)(a.A,{...e})]}),(0,o.jsx)(i.r,{label:"Line actions",items:["Select line"],onSelect:(e,r)=>t?.(r)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("table",{children:[(0,o.jsx)("caption",{children:"Line sample coordinates in SVG drawing units"}),(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"Y"})]})}),(0,o.jsx)("tbody",{children:n.w(r,({x:e,y:r})=>`${e}:${r}`).map(({value:e,key:r})=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y})]},r))})]})})]})}let l=[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}];var c={title:"Shapes/Line",component:a.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let d={render:Template,args:{points:[{x:10,y:10},{x:190,y:10},{x:190,y:110},{x:10,y:110},{x:10,y:10}],strokeColor:"#4361ee",strokeWidth:3,opacity:1}},p={render:Template,args:{points:[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}],strokeColor:"#f72585",strokeWidth:4,opacity:.8}},m={render:Template,args:{points:[{x:20,y:60},{x:180,y:60}],strokeColor:"#00b4d8",strokeWidth:5,className:"dashed-DcUgOMGXB4",opacity:1}},u={render:Template,args:{points:[{x:20,y:20},{x:180,y:100}],strokeColor:"#ffd60a",strokeWidth:6,className:"dropShadow-tpclaiF8Mk",opacity:.9}},h={render:InteractiveTemplate,args:{points:[{x:30,y:30},{x:170,y:90}],strokeColor:"#b5179e",strokeWidth:4,onClick:(0,s.action)("Line clicked")}},y={render:Template,args:{points:l,curveType:"linear",strokeColor:"#4361ee",strokeWidth:3,opacity:1}},x={render:Template,args:{points:l,curveType:"basis",strokeColor:"#f72585",strokeWidth:4,opacity:.8}},g={render:Template,args:{points:[{x:15,y:95},{x:75,y:8},{x:135,y:67},{x:185,y:32}],curveType:"basis",startCap:"circle",endCap:"arrow",capSize:12,strokeColor:"#2857a4",strokeWidth:2}},f={render:Template,args:{points:l,curveType:"step",strokeColor:"#00b4d8",strokeWidth:5,opacity:1}},k={render:Template,args:{points:l,curveType:"cardinal",strokeColor:"#ffd60a",strokeWidth:6,opacity:.9}},C={render:Template,args:{points:l,curveType:"catmullRom",strokeColor:"#b5179e",strokeWidth:4,opacity:1}},b={render:Template,args:{points:l,curveType:"monotoneX",strokeColor:"#2d6a4f",strokeWidth:4,opacity:1}},v={render:Template,args:{points:l,curveType:"natural",strokeColor:"#ff6f00",strokeWidth:4,opacity:1}},S={render:Template,args:{points:l,curveType:"linear",strokeColor:"#8338ec",strokeWidth:3,tooltipContent:"This is a line chart",isTooltipActive:!0}},T={render:Template,args:{points:l,curveType:"cardinal",strokeColor:"#f15bb5",strokeWidth:4,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Line Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Cardinal curve"}),(0,o.jsx)("li",{children:"Points: 5"}),(0,o.jsx)("li",{children:"Stroke: #f15bb5 (4px)"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"bottom",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},j=["Basic","Polyline","Dashed","CustomCSS","Interactive","Linear","Basis","CappedCurve","Step","Cardinal","CatmullRom","MonotoneX","Natural","WithTooltip","WithCustomTooltip"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 10, y: 10 },
      { x: 190, y: 10 },
      { x: 190, y: 110 },
      { x: 10, y: 110 },
      { x: 10, y: 10 },
    ],
    strokeColor: '#4361ee',
    strokeWidth: 3,
    opacity: 1,
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 100 },
      { x: 60, y: 20 },
      { x: 100, y: 100 },
      { x: 140, y: 20 },
      { x: 180, y: 100 },
    ],
    strokeColor: '#f72585',
    strokeWidth: 4,
    opacity: 0.8,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 60 },
      { x: 180, y: 60 },
    ],
    strokeColor: '#00b4d8',
    strokeWidth: 5,
    className: styles.dashed,
    opacity: 1,
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 20 },
      { x: 180, y: 100 },
    ],
    strokeColor: '#ffd60a',
    strokeWidth: 6,
    className: styles.dropShadow,
    opacity: 0.9,
  },
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    points: [
      { x: 30, y: 30 },
      { x: 170, y: 90 },
    ],
    strokeColor: '#b5179e',
    strokeWidth: 4,
    onClick: action('Line clicked'),
  },
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'linear',
    strokeColor: '#4361ee',
    strokeWidth: 3,
    opacity: 1,
  },
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'basis',
    strokeColor: '#f72585',
    strokeWidth: 4,
    opacity: 0.8,
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 15, y: 95 },
      { x: 75, y: 8 },
      { x: 135, y: 67 },
      { x: 185, y: 32 },
    ],
    curveType: 'basis',
    startCap: 'circle',
    endCap: 'arrow',
    capSize: 12,
    strokeColor: '#2857a4',
    strokeWidth: 2,
  },
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'step',
    strokeColor: '#00b4d8',
    strokeWidth: 5,
    opacity: 1,
  },
}`,...f.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'cardinal',
    strokeColor: '#ffd60a',
    strokeWidth: 6,
    opacity: 0.9,
  },
}`,...k.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'catmullRom',
    strokeColor: '#b5179e',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...C.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'monotoneX',
    strokeColor: '#2d6a4f',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'natural',
    strokeColor: '#ff6f00',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...v.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'linear',
    strokeColor: '#8338ec',
    strokeWidth: 3,
    tooltipContent: 'This is a line chart',
    isTooltipActive: true,
  },
}`,...S.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'cardinal',
    strokeColor: '#f15bb5',
    strokeWidth: 4,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Line Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Type: Cardinal curve</li>
          <li>Points: 5</li>
          <li>Stroke: #f15bb5 (4px)</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'bottom',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
}`,...T.parameters?.docs?.source}}}},"./src/helpers/getLineCapSize/getLineCapSize.ts"(e,r,t){function getLineCapSize(e,r){let{capSize:t=6,strokeWidth:o=1}=e,s=e[r];return s&&"none"!==s&&o>0&&Number.isFinite(t)&&t>0?t:0}t.d(r,{},{u:getLineCapSize})},"./src/helpers/transformPoints/transformPoints.ts"(e,r,t){var o=t("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:r,yScale:t}){let s=o.$(r)?o.w(r,e.x,"x"):null,a=o.$(t)?o.w(t,e.y,"y"):null;return void 0===s||void 0===a?void 0:{x:s,y:a}}function transformCoordinate(e,r,t){let{xScale:s,yScale:a,contentLeft:i,contentTop:n,invertYAxis:l,contentHeight:c}=t,d="x"===e?o.w(s,r,e):o.w(a,r,e);if(void 0!==d)return"x"===e?i+d:n+(!a&&l?c-d:d)}function transformPoint(e,r){let t=getCategoryCenters(e,r);if(!t)return;let o=null===t.x?transformCoordinate("x",e.x,r):r.contentLeft+t.x,s=null===t.y?transformCoordinate("y",e.y,r):r.contentTop+t.y;return void 0===o||void 0===s?void 0:{x:o,y:s}}function transformPoints(e,r){return e.map(e=>transformPoint(e,r))}function getSeriesDomains(e,r={x:!0,y:!0},t){let o=1/0,s=-1/0,a=1/0,i=-1/0;for(let n of e)for(let e of n){let n=!t||void 0!==getCategoryCenters(e,t);n&&r.x&&"number"==typeof e.x&&(o=Math.min(o,e.x),s=Math.max(s,e.x)),n&&r.y&&"number"==typeof e.y&&(a=Math.min(a,e.y),i=Math.max(i,e.y))}return{xDomain:1/0===o?[0,1]:[o,s],yDomain:1/0===a?[0,1]:[a,i]}}t.d(r,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,r,t){t.d(r,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./src/shapes/Label/index.ts"),i=t("./src/types/events/events.ts"),n=t("./src/frames/CartesianPlot/index.ts"),l=t("./src/helpers/scales/scales.ts"),c=t("./src/helpers/transformPoints/transformPoints.ts");let d={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,r){return{width:e?.width??r?.width,height:e?.height??r?.height,padding:e?.padding??r?.padding,minWidth:e?.minWidth??r?.minWidth,maxWidth:e?.maxWidth??r?.maxWidth,minHeight:e?.minHeight??r?.minHeight,maxHeight:e?.maxHeight??r?.maxHeight,fontFamily:e?.fontFamily??r?.fontFamily??d.fontFamily,fontSize:e?.fontSize??r?.fontSize??d.fontSize,fontWeight:e?.fontWeight??r?.fontWeight??d.fontWeight,fontStyle:e?.fontStyle??r?.fontStyle,lineHeight:e?.lineHeight??r?.lineHeight,ellipsis:e?.truncate??r?.truncate}}function resolveLabelStyle(e,r){return{...resolveLabelMetrics(e,r),textDecoration:e?.textDecoration??r?.textDecoration,fillColor:e?.fillColor??r?.fillColor??d.fillColor,strokeColor:e?.strokeColor??r?.strokeColor,strokeWidth:e?.strokeWidth??r?.strokeWidth,anchor:e?.anchor??r?.anchor??d.anchor,backgroundColor:e?.backgroundColor??r?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??r?.backgroundOpacity,borderColor:e?.borderColor??r?.borderColor,borderWidth:e?.borderWidth??r?.borderWidth,borderOpacity:e?.borderOpacity??r?.borderOpacity,borderRadius:e?.borderRadius??r?.borderRadius,opacity:e?.opacity??r?.opacity,fillOpacity:e?.fillOpacity??r?.fillOpacity,strokeOpacity:e?.strokeOpacity??r?.strokeOpacity,rotation:e?.rotation??r?.rotation,className:e?.className??r?.className}}function LabelPlot({data:e,config:r,...t}){let{xScale:d,yScale:p}=t,m=(0,s.useCallback)((e,r)=>c.b([e],r,{xScale:d,yScale:p}),[d,p]),u=n.j({...t,data:e,categorical:"both",calculateDomains:m}),h=a.u(),y=l.$(u.xScale),x=l.$(u.yScale);return(0,o.jsx)(n.A,{...t,children:e.map((e,t)=>{let s=c.v(e,u);if(!s)return null;let n=resolveLabelStyle(e.style,r);if(y||x){let{width:r,height:t}=h({text:e.label,...n}),o=a.v(n.anchor??"center",r,t);y&&(s.x-=o.x),x&&(s.y-=o.y)}return(0,o.jsx)(a.A,{text:e.label,...s,...n,...i.h(r,t)},`label-${t}`)})})}},"./src/shapes/Line/index.ts"(e,r,t){t.d(r,{A:()=>Line_Line});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),i=t("./src/components/Tooltip/index.ts"),n=t("./src/components/SvgShape/index.ts"),l=t("./src/helpers/getLineCapSize/getLineCapSize.ts");function LineMarker({id:e,cap:r,size:t,color:s,opacity:a}){return(0,o.jsx)("marker",{id:e,viewBox:"0 0 10 10",markerUnits:"userSpaceOnUse",markerWidth:t,markerHeight:t,refX:"circle"===r?5:10,refY:5,orient:"auto-start-reverse",fill:s,fillOpacity:a,stroke:"none",children:"circle"===r?(0,o.jsx)("circle",{cx:5,cy:5,r:5}):(0,o.jsx)("polygon",{points:"0,0 10,5 0,10"})})}let c={linear:a.l,basis:a.q,step:a.G,cardinal:a.y,catmullRom:a.X,monotoneX:a.n,natural:a.E};function pointsToPath(e,r){if(!e.length)return"";let t=r?c[r]:a.l;return a.Z().x(e=>e.x).y(e=>e.y).curve(t)(e)||""}var Line_Line=function Line({id:e,points:r,strokeColor:t="black",strokeWidth:a=1,strokeOpacity:c,strokeDasharray:d,opacity:p,className:m,curveType:u="linear",startCap:h="none",endCap:y="none",capSize:x,tooltipContent:g,isTooltipActive:f,tooltipStyle:k={},onClick:C,onContextMenu:b,onDoubleClick:v,onMouseDown:S,onMouseUp:T,onMouseEnter:j,onMouseLeave:W,onMouseMove:L,onMouseOver:w,onMouseOut:M,onFocus:P,onBlur:$}){let[_,O]=(0,s.useState)(null),z=`line-${(0,s.useId)().replace(/:/g,"")}`,A={startCap:h,endCap:y,capSize:x,strokeWidth:a},D=l.u(A,"startCap"),N=l.u(A,"endCap"),R=r.length>1&&D?`${z}-${h}`:void 0,H=r.length>1&&N?`${z}-${y}`:void 0,X={color:t,opacity:c};return(0,o.jsxs)(o.Fragment,{children:[(R||H)&&(0,o.jsxs)("defs",{children:[R&&(0,o.jsx)(LineMarker,{id:R,cap:h,size:D,...X}),H&&H!==R&&(0,o.jsx)(LineMarker,{id:H,cap:y,size:N,...X})]}),(0,o.jsx)(n.A,{as:"path",id:e,ref:O,className:m,d:pointsToPath(r,u),markerStart:R?`url(#${R})`:void 0,markerEnd:H?`url(#${H})`:void 0,fill:"none",stroke:t,strokeWidth:a,strokeOpacity:c,strokeDasharray:d?.toString(),opacity:p,onClick:C,onContextMenu:b,onDoubleClick:v,onMouseDown:S,onMouseUp:T,onMouseEnter:j,onMouseLeave:W,onMouseMove:L,onMouseOver:w,onMouseOut:M,onFocus:P,onBlur:$}),null!=g&&!1!==g&&(0,o.jsx)(i.m,{active:f,anchor:_,tooltipStyle:k,children:g})]})}},"./src/stories/index.ts"(e,r,t){t.d(r,{w:()=>PriceChart,r:()=>StoryActions,E:()=>d,v:()=>usePriceSelection,U:()=>weightedNode});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./src/frames/CartesianPlot/index.ts"),n=t("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,r){let[t,o]=(0,a.useState)();return{current:e.find(e=>e.x===t)??e[e.length-1],onClick:e=>{o(e.datum.x),r?.(e)}}}function describe({x:e,open:r,high:t,low:o,close:s}){return`${e}   Open $${r}   High $${t}   Low $${o}   Close $${s}`}let l=[95,100,105,110,115];function PriceChart({data:e,width:r,height:t,current:a,onClick:c,children:d}){return(0,o.jsxs)("figure",{style:{margin:0,width:r,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,o.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,o.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,o.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:a&&describe(a)}),(0,o.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,o.jsxs)(i.h,{width:r,height:t,xScale:s.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:l,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,o.jsx)(n.A,{xScale:s.m(),left:-48,top:-10,data:l.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),d]})}),(0,o.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,r)=>(0,o.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===a,onClick:t=>c({datum:e,index:r,event:t}),style:{flex:"1 1 0",padding:"8px 0",background:e===a?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===a?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:r,onSelect:t}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),r.map((e,r)=>(0,o.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}let c={control:"radio",options:["none","circle","arrow"]},d={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...c,name:"Section cap"},endCap:{...c,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,r,t){return{id:e,name:e,style:{fillColor:r},labelSize:{width:8*e.length+6,height:20},..."number"==typeof t?{value:t}:{children:t}}}}}]);