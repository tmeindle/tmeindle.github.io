"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[3],{"./src/shapes/Rect/Rect.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>n,CustomCSS:()=>h,Interactive:()=>p,Transparent:()=>c,WithBorderRadiusArray:()=>d,WithCustomTooltip:()=>u,WithTooltip:()=>m,__namedExportsOrder:()=>f,default:()=>l});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("storybook/actions"),a=r("./src/shapes/Rect/index.ts"),s=r("./src/stories/index.ts");function Template(e){let{width:t,height:r,onClick:i}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{role:"img","aria-label":`Rectangle, width ${t??0}, height ${r??0}`,width:t,height:r,children:(0,o.jsx)(a.A,{...e})}),i&&(0,o.jsx)(s.r,{label:"Rectangle action",items:[`Select rectangle, width ${t??0}, height ${r??0}`],onSelect:(e,t)=>i(t)})]})}var l={title:"Shapes/Rect",component:a.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let n={render:Template,args:{width:120,height:80,fillColor:"#4cc9f0",strokeColor:"#4361ee",strokeWidth:2,borderRadius:12,opacity:1}},d={render:Template,args:{width:120,height:80,fillColor:"#f72585",strokeColor:"#b5179e",strokeWidth:3,borderRadius:[20,10,30,5],opacity:.9}},c={render:Template,args:{width:120,height:80,fillColor:"#b9fbc0",fillOpacity:.3,strokeColor:"#2d6a4f",strokeWidth:2,opacity:.5}},h={render:Template,args:{width:120,height:80,fillColor:"#ffd60a",strokeColor:"#ff6f00",strokeWidth:4,className:"dropShadow-nYavVBVpbc"}},p={render:Template,args:{width:120,height:80,fillColor:"#00b4d8",strokeColor:"#03045e",strokeWidth:2,borderRadius:8,onClick:(0,i.action)("Rect clicked")}},m={render:Template,args:{width:120,height:80,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,borderRadius:8,tooltipContent:"This is a rectangle with a tooltip",isTooltipActive:!0}},u={render:Template,args:{width:120,height:80,fillColor:"#f15bb5",strokeColor:"#9b5de5",strokeWidth:2,borderRadius:8,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Rectangle Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Width: 120px"}),(0,o.jsx)("li",{children:"Height: 80px"}),(0,o.jsx)("li",{children:"Fill: #f15bb5"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},f=["Basic","WithBorderRadiusArray","Transparent","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#4cc9f0',
    strokeColor: '#4361ee',
    strokeWidth: 2,
    borderRadius: 12,
    opacity: 1,
  },
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#f72585',
    strokeColor: '#b5179e',
    strokeWidth: 3,
    borderRadius: [20, 10, 30, 5],
    opacity: 0.9,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#b9fbc0',
    fillOpacity: 0.3,
    strokeColor: '#2d6a4f',
    strokeWidth: 2,
    opacity: 0.5,
  },
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#ffd60a',
    strokeColor: '#ff6f00',
    strokeWidth: 4,
    className: styles.dropShadow,
  },
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#00b4d8',
    strokeColor: '#03045e',
    strokeWidth: 2,
    borderRadius: 8,
    onClick: action('Rect clicked'),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#8338ec',
    strokeColor: '#3a0ca3',
    strokeWidth: 2,
    borderRadius: 8,
    tooltipContent: 'This is a rectangle with a tooltip',
    isTooltipActive: true,
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#f15bb5',
    strokeColor: '#9b5de5',
    strokeWidth: 2,
    borderRadius: 8,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Rectangle Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Width: 120px</li>
          <li>Height: 80px</li>
          <li>Fill: #f15bb5</li>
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
}`,...u.parameters?.docs?.source}}}},"./src/helpers/transformPoints/transformPoints.ts"(e,t,r){var o=r("./src/helpers/scales/scales.ts");function getCategoryCenters(e,{xScale:t,yScale:r}){let i=o.$(t)?o.w(t,e.x,"x"):null,a=o.$(r)?o.w(r,e.y,"y"):null;return void 0===i||void 0===a?void 0:{x:i,y:a}}function transformCoordinate(e,t,r){let{xScale:i,yScale:a,contentLeft:s,contentTop:l,invertYAxis:n,contentHeight:d}=r,c="x"===e?o.w(i,t,e):o.w(a,t,e);if(void 0!==c)return"x"===e?s+c:l+(!a&&n?d-c:c)}function transformPoint(e,t){let r=getCategoryCenters(e,t);if(!r)return;let o=null===r.x?transformCoordinate("x",e.x,t):t.contentLeft+r.x,i=null===r.y?transformCoordinate("y",e.y,t):t.contentTop+r.y;return void 0===o||void 0===i?void 0:{x:o,y:i}}function transformPoints(e,t){return e.map(e=>transformPoint(e,t))}function getSeriesDomains(e,t={x:!0,y:!0},r){let o=1/0,i=-1/0,a=1/0,s=-1/0;for(let l of e)for(let e of l){let l=!r||void 0!==getCategoryCenters(e,r);l&&t.x&&"number"==typeof e.x&&(o=Math.min(o,e.x),i=Math.max(i,e.x)),l&&t.y&&"number"==typeof e.y&&(a=Math.min(a,e.y),s=Math.max(s,e.y))}return{xDomain:1/0===o?[0,1]:[o,i],yDomain:1/0===a?[0,1]:[a,s]}}r.d(t,{},{_:transformPoints,b:getSeriesDomains,r:transformCoordinate,v:transformPoint})},"./src/plots/LabelPlot/index.ts"(e,t,r){r.d(t,{A:()=>LabelPlot,e:()=>resolveLabelMetrics,O:()=>resolveLabelStyle});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./src/shapes/Label/index.ts"),s=r("./src/types/events/events.ts"),l=r("./src/frames/CartesianPlot/index.ts"),n=r("./src/helpers/scales/scales.ts"),d=r("./src/helpers/transformPoints/transformPoints.ts");let c={fontSize:12,fontFamily:"Arial",fillColor:"#333333",anchor:"center"};function resolveLabelMetrics(e,t){return{width:e?.width??t?.width,height:e?.height??t?.height,padding:e?.padding??t?.padding,minWidth:e?.minWidth??t?.minWidth,maxWidth:e?.maxWidth??t?.maxWidth,minHeight:e?.minHeight??t?.minHeight,maxHeight:e?.maxHeight??t?.maxHeight,fontFamily:e?.fontFamily??t?.fontFamily??c.fontFamily,fontSize:e?.fontSize??t?.fontSize??c.fontSize,fontWeight:e?.fontWeight??t?.fontWeight??c.fontWeight,fontStyle:e?.fontStyle??t?.fontStyle,lineHeight:e?.lineHeight??t?.lineHeight,ellipsis:e?.truncate??t?.truncate}}function resolveLabelStyle(e,t){return{...resolveLabelMetrics(e,t),textDecoration:e?.textDecoration??t?.textDecoration,fillColor:e?.fillColor??t?.fillColor??c.fillColor,strokeColor:e?.strokeColor??t?.strokeColor,strokeWidth:e?.strokeWidth??t?.strokeWidth,anchor:e?.anchor??t?.anchor??c.anchor,backgroundColor:e?.backgroundColor??t?.backgroundColor,backgroundOpacity:e?.backgroundOpacity??t?.backgroundOpacity,borderColor:e?.borderColor??t?.borderColor,borderWidth:e?.borderWidth??t?.borderWidth,borderOpacity:e?.borderOpacity??t?.borderOpacity,borderRadius:e?.borderRadius??t?.borderRadius,opacity:e?.opacity??t?.opacity,fillOpacity:e?.fillOpacity??t?.fillOpacity,strokeOpacity:e?.strokeOpacity??t?.strokeOpacity,rotation:e?.rotation??t?.rotation,className:e?.className??t?.className}}function LabelPlot({data:e,config:t,...r}){let{xScale:c,yScale:h}=r,p=(0,i.useCallback)((e,t)=>d.b([e],t,{xScale:c,yScale:h}),[c,h]),m=l.j({...r,data:e,categorical:"both",calculateDomains:p}),u=a.u(),f=n.$(m.xScale),g=n.$(m.yScale);return(0,o.jsx)(l.A,{...r,children:e.map((e,r)=>{let i=d.v(e,m);if(!i)return null;let l=resolveLabelStyle(e.style,t);if(f||g){let{width:t,height:r}=u({text:e.label,...l}),o=a.v(l.anchor??"center",t,r);f&&(i.x-=o.x),g&&(i.y-=o.y)}return(0,o.jsx)(a.A,{text:e.label,...i,...l,...s.h(t,r)},`label-${r}`)})})}},"./src/shapes/Rect/index.ts"(e,t,r){r.d(t,{A:()=>Rect_Rect});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./src/helpers/propertyUtils/propertyUtils.ts"),s=r("./src/components/SvgShape/index.ts"),l=r("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:r=0,width:n=0,height:d=0,borderRadius:c=0,fillColor:h,fillOpacity:p,strokeColor:m="black",strokeWidth:u=0,strokeOpacity:f,strokeDasharray:g,opacity:x,className:b,tooltipContent:y,isTooltipActive:C,tooltipStyle:k={},onClick:S,onContextMenu:v,onDoubleClick:$,onMouseDown:W,onMouseUp:w,onMouseEnter:j,onMouseLeave:R,onMouseMove:T,onMouseOver:M,onMouseOut:_,onFocus:A,onBlur:O}){let[L,P]=(0,i.useState)(null),z=u;2*u>Math.min(n,d)&&(z=Math.min(n,d)/2);let H={left:t+z/2,top:r+z/2,width:n-z,height:d-z},{borderRadiusTopLeft:D,borderRadiusTopRight:F,borderRadiusBottomLeft:N,borderRadiusBottomRight:B}=a.S(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(s.A,{id:e,ref:P,className:b,d:(({left:e,top:t,width:r,height:o,borderRadiusTopLeft:i,borderRadiusTopRight:a,borderRadiusBottomLeft:s,borderRadiusBottomRight:l})=>{let n=Math.min(.5*r,.5*o),d=Math.min(a,n),c=Math.min(l,n),h=Math.min(s,n),p=Math.min(i,n),m=Math.max(r-d-p,0),u=Math.max(r-h-c,0),f=Math.max(o-p-h,0),g=Math.max(o-d-c,0),x=`M ${e+p} ${t} h ${m} `,b=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",y=`v ${g} `,C=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",k=`h -${u} `,S=h?`a${h} ${h} 0 0 1 -${h} -${h} `:"",v=`v -${f} `,$=p?`a${p} ${p} 0 0 1 ${p} -${p} `:"";return`${x}${b}${y}${C}${k}${S}${v}${$} Z`})({...H,borderRadiusTopLeft:D,borderRadiusTopRight:F,borderRadiusBottomLeft:N,borderRadiusBottomRight:B}),fill:h,fillOpacity:p,stroke:m,strokeWidth:z,strokeOpacity:f,strokeDasharray:g?.toString(),opacity:x,onClick:S,onContextMenu:v,onDoubleClick:$,onMouseDown:W,onMouseUp:w,onMouseEnter:j,onMouseLeave:R,onMouseMove:T,onMouseOver:M,onMouseOut:_,onFocus:A,onBlur:O}),null!=y&&!1!==y&&(0,o.jsx)(l.m,{active:C,anchor:L,tooltipStyle:k,children:y})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{w:()=>PriceChart,r:()=>StoryActions,E:()=>c,v:()=>usePriceSelection,U:()=>weightedNode});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs"),a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/frames/CartesianPlot/index.ts"),l=r("./src/plots/LabelPlot/index.ts");function usePriceSelection(e,t){let[r,o]=(0,a.useState)();return{current:e.find(e=>e.x===r)??e[e.length-1],onClick:e=>{o(e.datum.x),t?.(e)}}}function describe({x:e,open:t,high:r,low:o,close:i}){return`${e}   Open $${t}   High $${r}   Low $${o}   Close $${i}`}let n=[95,100,105,110,115];function PriceChart({data:e,width:t,height:r,current:a,onClick:d,children:c}){return(0,o.jsxs)("figure",{style:{margin:0,width:t,fontFamily:"Arial, sans-serif",color:"#192c40"},children:[(0,o.jsx)("figcaption",{style:{fontSize:22,fontWeight:700},children:"Daily prices"}),(0,o.jsx)("p",{style:{fontSize:14,margin:"6px 0 14px",color:"#425267"},children:"Labels show closing prices. Select a mark or date to inspect the session."}),(0,o.jsx)("output",{style:{fontVariantNumeric:"tabular-nums",whiteSpace:"pre-wrap",fontWeight:600},children:a&&describe(a)}),(0,o.jsx)("div",{role:"img","aria-label":"Example daily prices in dollars. The date buttons provide each session's open, high, low and close.",children:(0,o.jsxs)(s.h,{width:t,height:r,xScale:i.W().domain(e.map(({x:e})=>e)),yMin:95,yMax:115,padding:[32,12,14,48],axes:[{position:"left",tickValues:n,renderAxis:!1,renderGridLines:!0,gridStyle:{strokeColor:"#dbe3e9",strokeWidth:1}}],children:[(0,o.jsx)(l.A,{xScale:i.m(),left:-48,top:-10,data:n.map(e=>({x:0,y:e,label:`$${e}`})),config:{width:38,height:20,anchor:"centerRight",fillColor:"#526174",fontSize:13}}),c]})}),(0,o.jsx)("div",{style:{display:"flex",paddingLeft:48,paddingRight:12},children:e.map((e,t)=>(0,o.jsx)("button",{type:"button","aria-label":describe(e),"aria-pressed":e===a,onClick:r=>d({datum:e,index:t,event:r}),style:{flex:"1 1 0",padding:"8px 0",background:e===a?"#e0edf7":"transparent",border:0,borderRadius:4,color:"#192c40",fontWeight:e===a?700:400,cursor:"pointer"},children:e.x},e.x))})]})}function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let d={control:"radio",options:["none","circle","arrow"]},c={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...d,name:"Section cap"},endCap:{...d,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}};function weightedNode(e,t,r){return{id:e,name:e,style:{fillColor:t},labelSize:{width:8*e.length+6,height:20},..."number"==typeof r?{value:r}:{children:r}}}}}]);