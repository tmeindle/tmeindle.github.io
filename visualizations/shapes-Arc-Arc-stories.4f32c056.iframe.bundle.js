"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["el"],{"./src/shapes/Arc/Arc.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>l,CustomCSS:()=>u,Interactive:()=>p,Transparent:()=>c,WithCornerRadius:()=>d,WithCustomTooltip:()=>h,WithTooltip:()=>m,__namedExportsOrder:()=>g,default:()=>i});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("storybook/actions"),n=t("./src/shapes/Arc/index.ts");function Template(e){return(0,o.jsx)("svg",{width:220,height:220,children:(0,o.jsx)(n.A,{...e})})}var a=t("./src/stories/index.ts");function InteractiveArc(e){let{startAngle:r,endAngle:t,innerRadius:s,outerRadius:i,onClick:l}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{width:220,height:220,role:"img","aria-label":`Arc from ${r} to ${t} degrees, inner radius ${s}, outer radius ${i}.`,children:(0,o.jsx)(n.A,{...e})}),(0,o.jsx)(a.r,{label:"Arc action",items:[`Select arc: ${t-r} degrees`],onSelect:(e,r)=>l?.(r)})]})}var i={title:"Shapes/Arc",component:n.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let l={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#4cc9f0",strokeColor:"#4361ee",strokeWidth:2,opacity:1}},d={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:180,cornerRadius:12,fillColor:"#f72585",strokeColor:"#b5179e",strokeWidth:3,opacity:.9}},c={render:Template,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:90,endAngle:360,fillColor:"#b9fbc0",fillOpacity:.3,strokeColor:"#2d6a4f",strokeWidth:2,opacity:.5}},u={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,startAngle:0,endAngle:225,fillColor:"#ffd60a",strokeColor:"#ff6f00",strokeWidth:4,className:"customShadow-JarBMQTUbR"}},p={render:InteractiveArc,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#00b4d8",strokeColor:"#03045e",strokeWidth:2,cornerRadius:8,onClick:(0,s.action)("Arc clicked")}},m={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,tooltipContent:"This is a 270° arc",isTooltipActive:!0}},h={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Arc Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Start Angle: 0°"}),(0,o.jsx)("li",{children:"End Angle: 270°"}),(0,o.jsx)("li",{children:"Inner Radius: 50px"}),(0,o.jsx)("li",{children:"Outer Radius: 100px"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},g=["Basic","WithCornerRadius","Transparent","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270, // 1.5 * 180
    fillColor: '#4cc9f0',
    strokeColor: '#4361ee',
    strokeWidth: 2,
    opacity: 1,
  },
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 180, // Math.PI
    cornerRadius: 12,
    fillColor: '#f72585',
    strokeColor: '#b5179e',
    strokeWidth: 3,
    opacity: 0.9,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 90, // Math.PI / 2
    endAngle: 360, // Math.PI * 2
    fillColor: '#b9fbc0',
    fillOpacity: 0.3,
    strokeColor: '#2d6a4f',
    strokeWidth: 2,
    opacity: 0.5,
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 225, // Math.PI * 1.25
    fillColor: '#ffd60a',
    strokeColor: '#ff6f00',
    strokeWidth: 4,
    className: styles.customShadow,
  },
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: InteractiveArc,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270, // Math.PI * 1.5
    fillColor: '#00b4d8',
    strokeColor: '#03045e',
    strokeWidth: 2,
    cornerRadius: 8,
    onClick: action('Arc clicked'),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270,
    fillColor: '#8338ec',
    strokeColor: '#3a0ca3',
    strokeWidth: 2,
    tooltipContent: 'This is a 270\xb0 arc',
    isTooltipActive: true,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270,
    fillColor: '#8338ec',
    strokeColor: '#3a0ca3',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Arc Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Start Angle: 0\xb0</li>
          <li>End Angle: 270\xb0</li>
          <li>Inner Radius: 50px</li>
          <li>Outer Radius: 100px</li>
        </ul>
      </div>
    ),
    isTooltipActive: true,
    tooltipStyle: {
      placement: 'right',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      padding: '10px 14px',
      borderRadius: '6px',
    },
  },
}`,...h.parameters?.docs?.source}}}},"./src/components/ShapeMark/index.ts"(e,r,t){t.d(r,{A:()=>i});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./src/components/SvgShape/index.ts"),a=t("./src/components/Tooltip/index.ts"),i=(0,s.forwardRef)(function RenderShapeMark({fillColor:e,strokeColor:r,strokeDasharray:t,tooltipContent:i,isTooltipActive:l,tooltipStyle:d,...c},u){let[p,m]=(0,s.useState)(null),h=null!=i&&!1!==i,g=(0,s.useCallback)(e=>{if(m(e),"function"==typeof u)return u(e);u&&Object.assign(u,{current:e})},[u]);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n.A,{...c,as:"points"in c?"polygon":"path",ref:h?g:u,fill:e,stroke:r,strokeDasharray:t?.toString()}),h&&(0,o.jsx)(a.m,{active:l,anchor:p,tooltipStyle:d,children:i})]})})},"./src/helpers/angles/angles.ts"(e,r,t){function degreesToRadians(e){return e*Math.PI/180}function radiansToDegrees(e){return 180*e/Math.PI}t.d(r,{},{n:radiansToDegrees,t:degreesToRadians})},"./src/helpers/transformPoints/transformPoints.ts"(e,r,t){var o=t("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:r,yScale:t}){let s=o.$(r)?o.w(r,e.x,"x"):null,n=o.$(t)?o.w(t,e.y,"y"):null;return void 0===s||void 0===n?void 0:{x:s,y:n}}function transformCoordinate(e,r,t){let{xScale:s,yScale:n,contentLeft:a,contentTop:i,invertYAxis:l,contentHeight:d}=t,c="x"===e?o.w(s,r,e):o.w(n,r,e);if(void 0!==c)return"x"===e?a+c:i+(!n&&l?d-c:c)}function transformPoint(e,r){let t=getCategoryCenters(e,r);if(!t)return;let o=null===t.x?transformCoordinate("x",e.x,r):r.contentLeft+t.x,s=null===t.y?transformCoordinate("y",e.y,r):r.contentTop+t.y;return void 0===o||void 0===s?void 0:{x:o,y:s}}function transformPoints(e,r){return e.map(e=>transformPoint(e,r))}function getSeriesDomains(e,r={x:!0,y:!0},t){let o=1/0,s=-1/0,n=1/0,a=-1/0;for(let i of e)for(let e of i){let i=!t||void 0!==getCategoryCenters(e,t);i&&r.x&&"number"==typeof e.x&&(o=Math.min(o,e.x),s=Math.max(s,e.x)),i&&r.y&&"number"==typeof e.y&&(n=Math.min(n,e.y),a=Math.max(a,e.y))}return{xDomain:1/0===o?[0,1]:[o,s],yDomain:1/0===n?[0,1]:[n,a]}}t.d(r,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,r,t){t.d(r,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./src/shapes/Label/index.ts"),a=t("./src/types/events/events.ts"),i=t("./src/frames/CartesianPlot/index.ts"),l=t("./src/helpers/scales/scales.ts"),d=t("./src/helpers/transformPoints/transformPoints.ts");let c={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,r){return{width:e?.width??r?.width,height:e?.height??r?.height,padding:e?.padding??r?.padding,minWidth:e?.minWidth??r?.minWidth,maxWidth:e?.maxWidth??r?.maxWidth,minHeight:e?.minHeight??r?.minHeight,maxHeight:e?.maxHeight??r?.maxHeight,fontFamily:e?.fontFamily??r?.fontFamily??c.fontFamily,fontSize:e?.fontSize??r?.fontSize??c.fontSize,fontWeight:e?.fontWeight??r?.fontWeight??c.fontWeight,fontStyle:e?.fontStyle??r?.fontStyle,lineHeight:e?.lineHeight??r?.lineHeight,ellipsis:e?.truncate??r?.truncate}}function resolveLabelStyle(e,r){return{...resolveLabelMetrics(e,r),textDecoration:e?.textDecoration??r?.textDecoration,fillColor:e?.fillColor??r?.fillColor??c.fillColor,strokeColor:e?.strokeColor??r?.strokeColor,strokeWidth:e?.strokeWidth??r?.strokeWidth,anchor:e?.anchor??r?.anchor??c.anchor,backgroundColor:e?.backgroundColor??r?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??r?.backgroundOpacity,borderColor:e?.borderColor??r?.borderColor,borderWidth:e?.borderWidth??r?.borderWidth,borderOpacity:e?.borderOpacity??r?.borderOpacity,borderRadius:e?.borderRadius??r?.borderRadius,opacity:e?.opacity??r?.opacity,fillOpacity:e?.fillOpacity??r?.fillOpacity,strokeOpacity:e?.strokeOpacity??r?.strokeOpacity,rotation:e?.rotation??r?.rotation,className:e?.className??r?.className}}function LabelPlot({data:e,config:r,...t}){let{xScale:c,yScale:u}=t,p=(0,s.useCallback)((e,r)=>d.b([e],r,{xScale:c,yScale:u}),[c,u]),m=i.j({...t,data:e,categorical:"both",calculateDomains:p}),h=n.u(),g=l.$(m.xScale),f=l.$(m.yScale);return(0,o.jsx)(i.A,{...t,children:e.map((e,t)=>{let s=d.v(e,m);if(!s)return null;let i=resolveLabelStyle(e.style,r);if(g||f){let{width:r,height:t}=h({text:e.label,...i}),o=n.v(i.anchor??"center",r,t);g&&(s.x-=o.x),f&&(s.y-=o.y)}return(0,o.jsx)(n.A,{text:e.label,...s,...i,...a.h(r,t)},`label-${t}`)})})}},"./src/shapes/Arc/index.ts"(e,r,t){t.d(r,{A:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./src/components/ShapeMark/index.ts"),a=t("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),i=t("./src/helpers/angles/angles.ts");function createArcPath({startAngle:e,endAngle:r,innerRadius:t,outerRadius:o,cornerRadius:s=0,padAngle:n=0,cx:l=100,cy:d=100}){let c=i.t(e),u=i.t(r),p=i.t(n),m=a.J().cornerRadius(s)({startAngle:c,endAngle:u,innerRadius:t,outerRadius:o,padAngle:p});return m?(m.match(/([a-zA-Z])([^a-zA-Z]*)/g)?.map(e=>{let r=e.substring(0,1),t=e.substring(1).trim();return{command:r,values:t.length>0?t.split(/[\s,]+/).map(Number):void 0}})||[]).map(({command:e,values:r})=>r?"M"===e||"L"===e?{command:e,values:[r[0]+l,r[1]+d]}:"A"===e?{command:e,values:[r[0],r[1],r[2],r[3],r[4],r[5]+l,r[6]+d]}:{command:e,values:r}:{command:e}).map(({command:e,values:r})=>r?`${e} ${r.join(" ")}`:e).join(" ").trim():""}var l=(0,s.forwardRef)(function RenderArc({cx:e=0,cy:r=0,innerRadius:t,outerRadius:s,startAngle:a,endAngle:i,cornerRadius:l=0,padAngle:d=0,fillColor:c,strokeColor:u="black",strokeWidth:p=0,...m},h){let g=createArcPath({startAngle:a,endAngle:i,innerRadius:t,outerRadius:s,cornerRadius:l,padAngle:d,cx:e,cy:r});return(0,o.jsx)(n.A,{...m,ref:h,d:g,fillColor:c,strokeColor:u,strokeWidth:p})})},"./src/stories/index.ts"(e,r,t){t.d(r,{w:()=>PriceChart,r:()=>StoryActions,E:()=>c,v:()=>usePriceSelection,U:()=>weightedNode});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),n=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./src/frames/CartesianPlot/index.ts"),i=t("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,r){let[t,o]=(0,n.useState)();return{current:e.find(e=>e.x===t)??e[e.length-1],onClick:e=>{o(e.datum.x),r?.(e)}}}function describe({x:e,open:r,high:t,low:o,close:s}){return`${e}   Open $${r}   High $${t}   Low $${o}   Close $${s}`}let l=[95,100,105,110,115];function PriceChart({data:e,width:r,height:t,current:n,onClick:d,children:c}){return(0,o.jsxs)("figure",{style:{margin:0,width:r,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,o.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,o.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,o.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:n&&describe(n)}),(0,o.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,o.jsxs)(a.h,{width:r,height:t,xScale:s.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:l,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,o.jsx)(i.A,{xScale:s.m(),left:-48,top:-10,data:l.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),c]})}),(0,o.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,r)=>(0,o.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===n,onClick:t=>d({datum:e,index:r,event:t}),style:{flex:"1 1 0",padding:"8px 0",background:e===n?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===n?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:r,onSelect:t}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),r.map((e,r)=>(0,o.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}let d={control:"radio",options:["none","circle","arrow"]},c={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...d,name:"Section cap"},endCap:{...d,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,r,t){return{id:e,name:e,style:{fillColor:r},labelSize:{width:8*e.length+6,height:20},..."number"==typeof t?{value:t}:{children:t}}}}}]);