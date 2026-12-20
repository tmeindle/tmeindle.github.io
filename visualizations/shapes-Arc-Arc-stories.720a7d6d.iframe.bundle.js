"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["e"],{"./src/shapes/Arc/Arc.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>i,CustomCSS:()=>c,Interactive:()=>u,Transparent:()=>d,WithCornerRadius:()=>l,WithCustomTooltip:()=>m,WithTooltip:()=>p,__namedExportsOrder:()=>g,default:()=>a});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./src/shapes/Arc/index.ts");let Template=e=>(0,s.jsx)("svg",{width:220,height:220,children:(0,s.jsx)(o.A,{...e})});var n=t("./src/stories/index.ts");function InteractiveArc(e){return(0,s.jsxs)("div",{children:[(0,s.jsx)("svg",{width:220,height:220,role:"img","aria-label":`Arc from ${e.startAngle} to ${e.endAngle} degrees, inner radius ${e.innerRadius}, outer radius ${e.outerRadius}.`,children:(0,s.jsx)(o.A,{...e})}),(0,s.jsx)(n.r,{label:"Arc action",items:[`Select arc: ${e.endAngle-e.startAngle} degrees`],onSelect:(r,t)=>e.onClick?.(t)})]})}var a={title:"Shapes/Arc",component:o.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let i={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#4cc9f0",strokeColor:"#4361ee",strokeWidth:2,opacity:1}},l={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:180,cornerRadius:12,fillColor:"#f72585",strokeColor:"#b5179e",strokeWidth:3,opacity:.9}},d={render:Template,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:90,endAngle:360,fillColor:"#b9fbc0",fillOpacity:.3,strokeColor:"#2d6a4f",strokeWidth:2,opacity:.5}},c={render:Template,args:{cx:110,cy:110,innerRadius:40,outerRadius:100,startAngle:0,endAngle:225,fillColor:"#ffd60a",strokeColor:"#ff6f00",strokeWidth:4,className:"customShadow-JarBMQTUbR"}},u={render:InteractiveArc,args:{cx:110,cy:110,innerRadius:60,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#00b4d8",strokeColor:"#03045e",strokeWidth:2,cornerRadius:8,onClick:()=>alert("Arc clicked!")}},p={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,tooltipContent:"This is a 270° arc",isTooltipActive:!0}},m={render:Template,args:{cx:110,cy:110,innerRadius:50,outerRadius:100,startAngle:0,endAngle:270,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,tooltipContent:(0,s.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,s.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Arc Info"}),(0,s.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,s.jsx)("li",{children:"Start Angle: 0°"}),(0,s.jsx)("li",{children:"End Angle: 270°"}),(0,s.jsx)("li",{children:"Inner Radius: 50px"}),(0,s.jsx)("li",{children:"Outer Radius: 100px"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},g=["Basic","WithCornerRadius","Transparent","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270, // 1.5 * 180
    fillColor: "#4cc9f0",
    strokeColor: "#4361ee",
    strokeWidth: 2,
    opacity: 1,
  },
}`,...i.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 180, // Math.PI
    cornerRadius: 12,
    fillColor: "#f72585",
    strokeColor: "#b5179e",
    strokeWidth: 3,
    opacity: 0.9,
  },
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 90, // Math.PI / 2
    endAngle: 360,  // Math.PI * 2
    fillColor: "#b9fbc0",
    fillOpacity: 0.3,
    strokeColor: "#2d6a4f",
    strokeWidth: 2,
    opacity: 0.5,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 40,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 225, // Math.PI * 1.25
    fillColor: "#ffd60a",
    strokeColor: "#ff6f00",
    strokeWidth: 4,
    className: styles.customShadow,
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: InteractiveArc,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 60,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270, // Math.PI * 1.5
    fillColor: "#00b4d8",
    strokeColor: "#03045e",
    strokeWidth: 2,
    cornerRadius: 8,
    onClick: () => alert("Arc clicked!"),
  },
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    cx: 110,
    cy: 110,
    innerRadius: 50,
    outerRadius: 100,
    startAngle: 0,
    endAngle: 270,
    fillColor: "#8338ec",
    strokeColor: "#3a0ca3",
    strokeWidth: 2,
    tooltipContent: "This is a 270\xb0 arc",
    isTooltipActive: true,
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
    fillColor: "#8338ec",
    strokeColor: "#3a0ca3",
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
}`,...m.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>l});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),a=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:l=null,active:d=!1,overlayHostId:c,overlayId:u="popup-overlay",popupStyle:p,children:m,onMouseEnter:g,onMouseLeave:h,container:f="div",forwardedRef:v}=e,{placement:x="bottom-start",fadeTime:A,fadeIn:y=!0,fadeOut:C=!0,skidding:k=0,offset:R=0,zIndex:j=0,padding:b,backgroundColor:S,borderRadius:T,borderColor:_,borderWidth:w,boxShadow:z,opacity:W,maxWidth:M,maxHeight:E,arrowSize:I}=p??{},O=null!=m&&!1!==m,P=d&&null!==l&&O,{createTarget:L,destroyTarget:N}=((e,r)=>{let[t,s]=(0,o.useState)(null),n=(0,o.useRef)(null),a=(0,o.useRef)(null),i=(0,o.useCallback)(()=>{a.current?.remove(),a.current=null,n.current?.childNodes.length===0&&n.current.remove(),n.current=null,s(null)},[]),l=(0,o.useCallback)((t=0)=>{let o;if(a.current)return a.current.style.zIndex=String(t),a.current;let i=r&&document.getElementById(r)||document.body,l=Array.from(i.querySelectorAll("[id]")).find(r=>r.id===e),d=l??((o=document.createElement("div")).id=e,Object.assign(o.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),o);l||i.appendChild(d);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),d.appendChild(c),n.current=d,a.current=c,s(d),c},[r,e]);return(0,o.useEffect)(()=>i,[i,r,e]),{createTarget:l,destroyTarget:i,overlayElement:t}})(u,c),[$,V]=(0,o.useState)(null),[F,B]=(0,o.useState)(null),q=(0,o.useRef)(null),D=(0,o.useRef)(null),U=(0,o.useCallback)(e=>{if(B(e),"function"==typeof v)if(null===e&&D.current){let e=D.current;D.current=null,e()}else{let r=v(e);D.current="function"==typeof r?r:null}else v&&(v.current=e)},[v]),[{skiddingValue:G,offsetValue:J,fadeTimeValue:Q,arrowSizeValue:Z},H]=(0,o.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,o.useEffect)(()=>{if(P)return void V(L(j));if(!$)return;let release=()=>{N(),V(null)},e=!d&&l&&O&&C?Q:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[P,d,l,O,$,L,N,j,C,Q]),(0,o.useEffect)(()=>()=>{N(),V(null)},[L,N]);let K=(0,o.useMemo)(()=>({placement:x,modifiers:[{name:"offset",options:{offset:[G,J]}}]}),[x,G,J]);return((0,o.useEffect)(()=>{if(!F||!l)return;let e=(0,a.n)(l,F,K);return q.current=e,()=>{e.destroy(),q.current===e&&(q.current=null)}},[l,F]),(0,o.useEffect)(()=>{let e=q.current;e&&(e.setOptions(K).catch(()=>{}),e.forceUpdate())},[K,m,l,F]),(0,o.useEffect)(()=>{if(!F)return;let e=window.getComputedStyle(F),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");H({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[F,I,r,A,R,k]),$&&O)?(0,n.createPortal)((0,s.jsxs)(f,{ref:U,role:t,"aria-hidden":!P||void 0,inert:!P,onMouseEnter:g,onMouseLeave:h,style:{"--viz-popup-background":S,"--viz-popup-opacity":W,"--viz-popup-fade-time":A,"--viz-popup-border-radius":T,"--viz-popup-border-color":_,"--viz-popup-border-width":w,"--viz-popup-box-shadow":z,"--viz-popup-padding":b,"--viz-popup-offset":R,"--viz-popup-skidding":k,"--viz-popup-max-width":M,"--viz-popup-max-height":E,"--viz-popup-arrow-size":I},className:i.A("popup-qWovGzUOlE",P&&"visible-WCevOO_cPD",y&&"fadeIn-hbsbn8HSay",C&&"fadeOut-rgsmh1sPYw",r),children:[Z>0?(0,s.jsx)("div",{"data-popper-arrow":!0}):null,m]}),$):null}let l=(0,o.forwardRef)((e,r)=>(0,s.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>n});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var n=(0,s.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:n,fillOpacity:a,stroke:i,strokeWidth:l,strokeDasharray:d,strokeOpacity:c,opacity:u,pointerEvents:p,cursor:m,transform:g,transformOrigin:h,transition:f,shapeRendering:v,fontFamily:x,fontSize:A,fontWeight:y,textDecoration:C,textAnchor:k,dominantBaseline:R,letterSpacing:j,wordSpacing:b,textTransform:S,fontStyle:T,direction:_,textShadow:w,writingMode:z,userSelect:W,textRendering:M,...E},I){return(0,s.createElement)(e,{ref:I,className:o.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":n,"--svg-shape-fill-opacity":a,"--svg-shape-stroke":i,"--svg-shape-stroke-width":l,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":d,"--svg-shape-opacity":u,"--svg-shape-pointer-events":p,"--svg-shape-cursor":m,"--svg-shape-transform":g,"--svg-shape-transform-origin":h,"--svg-shape-transition":f,"--svg-shape-rendering":v,"--svg-shape-font-family":x,"--svg-shape-font-size":toCssLength(A),"--svg-shape-font-weight":y,"--svg-shape-text-decoration":C,"--svg-shape-text-anchor":k,"--svg-shape-dominant-baseline":R,"--svg-shape-letter-spacing":toCssLength(j),"--svg-shape-word-spacing":toCssLength(b),"--svg-shape-text-transform":S,"--svg-shape-font-style":T,"--svg-shape-direction":_,"--svg-shape-text-shadow":w,"--svg-shape-writing-mode":z,"--svg-shape-user-select":W,"--svg-shape-text-rendering":M,...t},...E})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>i,A:()=>l});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./src/components/Popup/index.ts"),a=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:i="tooltip-overlay",children:l,forwardedRef:d,active:c,anchor:u=null,onMouseEnter:p,onMouseLeave:m,...g}=e,[h,f]=(0,o.useState)(!1),[v,x]=(0,o.useState)(!1),A=null!=l&&!1!==l;(0,o.useEffect)(()=>{f(!1),x(!1)},[u,A]),(0,o.useEffect)(()=>{if(!u||!A)return void x(!1);if(c)return void x(!0);let e=setTimeout(()=>x(!1),100);return()=>clearTimeout(e)},[c,u,A]);let y=null!==u&&A&&(c||h||v),C={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,s.jsx)(n.z,{...g,ref:d,className:a.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:i,popupStyle:C,active:y,anchor:u,onMouseEnter:e=>{f(!0),p?.(e)},onMouseLeave:e=>{f(!1),m?.(e)},children:l})}let i=(0,o.forwardRef)((e,r)=>(0,s.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));var l=i},"./src/helpers/angles/angles.ts"(e,r,t){function degreesToRadians(e){return e*Math.PI/180}t.d(r,{},{t:degreesToRadians})},"./src/shapes/Arc/index.ts"(e,r,t){t.d(r,{A:()=>Arc_Arc});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=t("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),a=t("./src/helpers/angles/angles.ts");function createArcPath({startAngle:e,endAngle:r,innerRadius:t,outerRadius:s,cornerRadius:o=0,padAngle:i=0,cx:l=100,cy:d=100}){let c=a.t(e),u=a.t(r),p=a.t(i),m=n.J().cornerRadius(o)({startAngle:c,endAngle:u,innerRadius:t,outerRadius:s,padAngle:p});return m?(m.match(/([a-zA-Z])([^a-zA-Z]*)/g)?.map(e=>{let r=e.substring(0,1),t=e.substring(1).trim();return{command:r,values:t.length>0?t.split(/[\s,]+/).map(Number):void 0}})||[]).map(({command:e,values:r})=>r?"M"===e||"L"===e?{command:e,values:[r[0]+l,r[1]+d]}:"A"===e?{command:e,values:[r[0],r[1],r[2],r[3],r[4],r[5]+l,r[6]+d]}:{command:e,values:r}:{command:e}).map(({command:e,values:r})=>r?`${e} ${r.join(" ")}`:e).join(" ").trim():""}var i=t("./src/components/SvgShape/index.ts"),l=t("./src/components/Tooltip/index.ts"),Arc_Arc=({id:e,cx:r=0,cy:t=0,innerRadius:n,outerRadius:a,startAngle:d,endAngle:c,cornerRadius:u=0,padAngle:p=0,fillColor:m,fillOpacity:g,strokeColor:h="black",strokeWidth:f=0,strokeOpacity:v,strokeDasharray:x,opacity:A,className:y,tooltipContent:C,isTooltipActive:k,tooltipStyle:R={},onClick:j,onContextMenu:b,onDoubleClick:S,onMouseDown:T,onMouseUp:_,onMouseEnter:w,onMouseLeave:z,onMouseMove:W,onMouseOver:M,onMouseOut:E,onFocus:I,onBlur:O})=>{let[P,L]=(0,o.useState)(null),N=createArcPath({startAngle:d,endAngle:c,innerRadius:n,outerRadius:a,cornerRadius:u,padAngle:p,cx:r,cy:t});return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.A,{id:e,ref:L,className:y,d:N,fill:m,fillOpacity:g,stroke:h,strokeWidth:f,strokeOpacity:v,strokeDasharray:x,opacity:A,onClick:j,onContextMenu:b,onDoubleClick:S,onMouseDown:T,onMouseUp:_,onMouseEnter:w,onMouseLeave:z,onMouseMove:W,onMouseOver:M,onMouseOut:E,onFocus:I,onBlur:O}),null!=C&&!1!==C&&(0,s.jsx)(l.m,{active:k,anchor:P,tooltipStyle:R,children:C})]})}},"./src/stories/index.ts"(e,r,t){t.d(r,{r:()=>StoryActions});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:t}){return(0,s.jsxs)("fieldset",{children:[(0,s.jsx)("legend",{children:e}),r.map((e,r)=>(0,s.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}}}]);