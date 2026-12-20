"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["nx"],{"./src/plots/ArcPlot/ArcPlot.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>m,CustomAngles:()=>v,InStackLayout:()=>h,Interactive:()=>g,WithCornerRadius:()=>y,__namedExportsOrder:()=>f,default:()=>p});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");var a=r("./src/shapes/Arc/index.ts"),o=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),l=r("./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts"),n=r("./src/types/events/events.ts"),i=r("./src/plots/Plot/index.ts"),ArcPlot_ArcPlot=({cx:e,cy:t,innerRadius:r=0,outerRadius:c,startAngle:d=0,endAngle:u=360,padAngle:p=0,data:m,className:h,config:y,...v})=>{let g=l.a(v),f=c??g?.radius??0,x=o.r().value(e=>e.value).startAngle(d*Math.PI/180).endAngle(u*Math.PI/180).padAngle(p*Math.PI/180).sort(null),A=f>0&&(!g||g.radius>0)?x(m):[];return(0,s.jsx)(i.A,{left:g?.x,top:g?.y,width:g?.width,height:g?.height,className:h,renderContent:()=>A.map((o,l)=>{let i=m[l];return(0,s.jsx)(a.A,{cx:e??g?.cx??100,cy:t??g?.cy??100,innerRadius:g?Math.min(r,f):r,outerRadius:f,startAngle:180*o.startAngle/Math.PI,endAngle:180*o.endAngle/Math.PI,padAngle:p,fillColor:i.style?.fillColor??y?.fillColor??"red",strokeColor:i.style?.strokeColor??y?.strokeColor??"black",strokeWidth:i.style?.strokeWidth??y?.strokeWidth??1,cornerRadius:i.style?.cornerRadius??y?.cornerRadius,opacity:i.style?.opacity??y?.opacity,fillOpacity:i.style?.fillOpacity??y?.fillOpacity,strokeOpacity:i.style?.strokeOpacity??y?.strokeOpacity,strokeDasharray:i.style?.strokeDasharray??y?.strokeDasharray,className:i.style?.className??y?.className,...n.h(y,l)},`arc-${l}`)})})},c="interactive-VjKYpP9ODA";let Template=e=>(0,s.jsx)("svg",{width:220,height:220,children:(0,s.jsx)(ArcPlot_ArcPlot,{...e})});var d=r("./src/stories/index.ts");function InteractiveArcPlot(e){return(0,s.jsxs)("div",{children:[(0,s.jsx)("svg",{width:220,height:220,role:"img","aria-label":`Sectors compare values ${e.data.map(e=>e.value).join(", ")}. Select a sector using the actions below.`,children:(0,s.jsx)(ArcPlot_ArcPlot,{...e})}),(0,s.jsx)(d.r,{label:"Sector actions",items:e.data.map((e,t)=>`Select sector ${t+1}: value ${e.value}`),onSelect:(t,r)=>e.config?.onClick?.({index:t,event:r})})]})}var u=r("./src/layouts/StackLayout/index.ts"),p={title:"Plots/ArcPlot",component:ArcPlot_ArcPlot};let m={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,data:[{value:30,style:{fillColor:"#4cc9f0"}},{value:50,style:{fillColor:"#f72585"}},{value:20,style:{fillColor:"#ffd60a"}}]}},h={render:e=>(0,s.jsx)(u.A,{width:280,height:220,padding:[16,24,20,12],children:(0,s.jsx)(ArcPlot_ArcPlot,{...e})}),args:{innerRadius:40,data:m.args.data}},y={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,padAngle:3,data:[{value:1,style:{fillColor:"#b5179e",cornerRadius:12}},{value:2,style:{fillColor:"#7209b7",cornerRadius:12}},{value:3,style:{fillColor:"#560bad",cornerRadius:12}}]}},v={render:Template,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:90,endAngle:270,data:[{value:1,style:{fillColor:"#b9fbc0"}},{value:2,style:{fillColor:"#2d6a4f"}},{value:1,style:{fillColor:"#40916c"}}]}},g={render:InteractiveArcPlot,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,data:[{value:2,style:{fillColor:"#00b4d8",className:c}},{value:3,style:{fillColor:"#48cae4",className:c}},{value:1,style:{fillColor:"#90e0ef",className:c}}],config:{onClick:({index:e})=>alert(`Arc ${e+1} clicked!`),onMouseEnter:({event:e})=>{e.target.style.transform="scale(1.05)"},onMouseLeave:({event:e})=>{e.target.style.transform="scale(1)"}}}},f=["Basic","InStackLayout","WithCornerRadius","CustomAngles","Interactive"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    data: [
      { value: 30, style: { fillColor: "#4cc9f0" } },
      { value: 50, style: { fillColor: "#f72585" } },
      { value: 20, style: { fillColor: "#ffd60a" } },
    ],
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => (
    <StackLayout width={280} height={220} padding={[16, 24, 20, 12]}>
      <ArcPlot {...args} />
    </StackLayout>
  ),
  args: { innerRadius: 40, data: Basic.args!.data },
}`,...h.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    padAngle: 3,
    data: [
      { value: 1, style: { fillColor: "#b5179e", cornerRadius: 12 } },
      { value: 2, style: { fillColor: "#7209b7", cornerRadius: 12 } },
      { value: 3, style: { fillColor: "#560bad", cornerRadius: 12 } },
    ],
  },
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 90,
    endAngle: 270,
    data: [
      { value: 1, style: { fillColor: "#b9fbc0" } },
      { value: 2, style: { fillColor: "#2d6a4f" } },
      { value: 1, style: { fillColor: "#40916c" } },
    ],
  },
}`,...v.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: InteractiveArcPlot,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    data: [
      { value: 2, style: { fillColor: "#00b4d8", className: styles.interactive } },
      { value: 3, style: { fillColor: "#48cae4", className: styles.interactive } },
      { value: 1, style: { fillColor: "#90e0ef", className: styles.interactive } },
    ],
    config: {
      onClick: ({index}) => alert(\`Arc $\{index+1} clicked!\`),
      onMouseEnter: ({event}) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1.05)';
      },
      onMouseLeave: ({event}) => {
        const target = event.target as SVGPathElement;
        target.style.transform = 'scale(1)';
      }
    }
  },
}`,...g.parameters?.docs?.source}}}},"./src/helpers/angles/angles.ts"(e,t,r){function degreesToRadians(e){return e*Math.PI/180}r.d(t,{},{t:degreesToRadians})},"./src/helpers/resolveRadialPlotBox/resolveRadialPlotBox.ts"(e,t,r){function resolveRadialPlotBox({left:e,top:t,width:r,height:s}){if(void 0===e&&void 0===t&&void 0===r&&void 0===s)return;let a=Math.max(0,r??0),o=Math.max(0,s??0);return{x:e??0,y:t??0,width:a,height:o,cx:a/2,cy:o/2,radius:Math.min(a,o)/2}}r.d(t,{},{a:resolveRadialPlotBox})},"./src/layouts/StackLayout/index.ts"(e,t,r){r.d(t,{A:()=>StackLayout_StackLayout});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./src/helpers/propertyUtils/propertyUtils.ts"),l=r("./src/components/Tooltip/index.ts"),StackLayout_StackLayout=({id:e,top:t=0,left:r=0,width:n=0,height:i=0,padding:c,allowOverflow:d=!0,opacity:u,tooltipContent:p,isTooltipActive:m,tooltipStyle:h={},onClick:y,onContextMenu:v,onDoubleClick:g,onMouseDown:f,onMouseUp:x,onMouseEnter:A,onMouseLeave:C,onMouseMove:k,onMouseOver:R,onMouseOut:j,onFocus:P,onBlur:M,children:_})=>{let[S,b]=(0,a.useState)(null),[L,I,w,O]=o.f(c),B=Math.max(0,n-O-I),N=Math.max(0,i-L-w),T=[...a.Children.toArray(_).filter(Boolean).map((e,t)=>a.cloneElement(e,{left:(e.props.left??0)+O,top:(e.props.top??0)+L,width:e.props.width??B,height:e.props.height??N}))].sort((e,t)=>{let r=e?.props?.zIndex??0,s=t?.props?.zIndex??0;return r<s?-1:+(r>s)});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("svg",{id:e??"Layout",ref:b,x:r,y:t,width:n,height:i,style:{opacity:u,overflow:d?"visible":"hidden"},onClick:y,onContextMenu:v,onDoubleClick:g,onMouseDown:f,onMouseUp:x,onMouseEnter:A,onMouseLeave:C,onMouseMove:k,onMouseOver:R,onMouseOut:j,onFocus:P,onBlur:M,children:T}),(0,s.jsx)(l.A,{anchor:S,active:m,tooltipStyle:h,children:p},"tooltip")]})}},"./src/shapes/Arc/index.ts"(e,t,r){r.d(t,{A:()=>Arc_Arc});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),l=r("./src/helpers/angles/angles.ts");function createArcPath({startAngle:e,endAngle:t,innerRadius:r,outerRadius:s,cornerRadius:a=0,padAngle:n=0,cx:i=100,cy:c=100}){let d=l.t(e),u=l.t(t),p=l.t(n),m=o.J().cornerRadius(a)({startAngle:d,endAngle:u,innerRadius:r,outerRadius:s,padAngle:p});return m?(m.match(/([a-zA-Z])([^a-zA-Z]*)/g)?.map(e=>{let t=e.substring(0,1),r=e.substring(1).trim();return{command:t,values:r.length>0?r.split(/[\s,]+/).map(Number):void 0}})||[]).map(({command:e,values:t})=>t?"M"===e||"L"===e?{command:e,values:[t[0]+i,t[1]+c]}:"A"===e?{command:e,values:[t[0],t[1],t[2],t[3],t[4],t[5]+i,t[6]+c]}:{command:e,values:t}:{command:e}).map(({command:e,values:t})=>t?`${e} ${t.join(" ")}`:e).join(" ").trim():""}var n=r("./src/components/SvgShape/index.ts"),i=r("./src/components/Tooltip/index.ts"),Arc_Arc=({id:e,cx:t=0,cy:r=0,innerRadius:o,outerRadius:l,startAngle:c,endAngle:d,cornerRadius:u=0,padAngle:p=0,fillColor:m,fillOpacity:h,strokeColor:y="black",strokeWidth:v=0,strokeOpacity:g,strokeDasharray:f,opacity:x,className:A,tooltipContent:C,isTooltipActive:k,tooltipStyle:R={},onClick:j,onContextMenu:P,onDoubleClick:M,onMouseDown:_,onMouseUp:S,onMouseEnter:b,onMouseLeave:L,onMouseMove:I,onMouseOver:w,onMouseOut:O,onFocus:B,onBlur:N})=>{let[T,D]=(0,a.useState)(null),E=createArcPath({startAngle:c,endAngle:d,innerRadius:o,outerRadius:l,cornerRadius:u,padAngle:p,cx:t,cy:r});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n.A,{id:e,ref:D,className:A,d:E,fill:m,fillOpacity:h,stroke:y,strokeWidth:v,strokeOpacity:g,strokeDasharray:f,opacity:x,onClick:j,onContextMenu:P,onDoubleClick:M,onMouseDown:_,onMouseUp:S,onMouseEnter:b,onMouseLeave:L,onMouseMove:I,onMouseOver:w,onMouseOut:O,onFocus:B,onBlur:N}),null!=C&&!1!==C&&(0,s.jsx)(i.m,{active:k,anchor:T,tooltipStyle:R,children:C})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions});var s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,s.jsxs)("fieldset",{children:[(0,s.jsx)("legend",{children:e}),t.map((e,t)=>(0,s.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}}}]);