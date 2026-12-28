"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[5],{"./src/shapes/Dumbbell/Dumbbell.stories.tsx"(e,r,t){t.r(r),t.d(r,{ColorGradient:()=>h,DashedConnection:()=>n,Default:()=>l,DiagonalDumbbell:()=>c,MultipleDumbbells:()=>u,StyledDumbbell:()=>a,VerticalDumbbell:()=>d,WithTooltip:()=>p,__namedExportsOrder:()=>f,default:()=>i});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./src/shapes/Dumbbell/index.ts");function PixelGrid({width:e,height:r}){let t=Array.from({length:Math.floor(r/10)+1},(e,r)=>10*r).map(r=>(0,s.jsx)("line",{x1:0,y1:r,x2:e,y2:r,stroke:"#eee",strokeWidth:.5},`h${r}`)),o=Array.from({length:Math.floor(e/10)+1},(e,r)=>10*r).map(e=>(0,s.jsx)("line",{x1:e,y1:0,x2:e,y2:r,stroke:"#eee",strokeWidth:.5},`v${e}`));return(0,s.jsxs)("g",{children:[t,o]})}var i={title:"Shapes/Dumbbell",component:o.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cx1:{control:{type:"number",min:0,max:500}},cy1:{control:{type:"number",min:0,max:500}},cx2:{control:{type:"number",min:0,max:500}},cy2:{control:{type:"number",min:0,max:500}}}};let l={args:{cx1:50,cy1:75,cx2:150,cy2:75},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},a={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:15,radius2:20,lineWidth:8,fillColor1:"#ff6b6b",fillColor2:"#ff6b6b",strokeColor:"#d63031",strokeWidth:2}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},n={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:12,radius2:12,lineWidth:6,fillColor1:"#fd79a8",fillColor2:"#fd79a8",strokeColor:"#e84393",strokeWidth:2,strokeDasharray:"8 4"}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},d={args:{cx1:150,cy1:40,cx2:150,cy2:110,style:{radius1:18,radius2:12,lineWidth:10,fillColor1:"#00b894",fillColor2:"#00b894",fillOpacity:.8}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},c={args:{cx1:50,cy1:50,cx2:200,cy2:100,style:{radius1:10,radius2:15,lineWidth:6,fillColor1:"#fdcb6e",fillColor2:"#fdcb6e",strokeColor:"#e17055",strokeWidth:2,strokeOpacity:.7}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},u={render:()=>(0,s.jsxs)("svg",{width:"400",height:"300",children:[(0,s.jsx)(PixelGrid,{width:400,height:300}),(0,s.jsx)(o.A,{cx1:50,cy1:50,cx2:150,cy2:50,style:{radius1:8,radius2:12,lineWidth:4,fillColor1:"#ff7675",fillColor2:"#ff7675"}}),(0,s.jsx)(o.A,{cx1:50,cy1:100,cx2:200,cy2:100,style:{radius1:10,radius2:10,lineWidth:6,fillColor1:"#74b9ff",fillColor2:"#74b9ff"}}),(0,s.jsx)(o.A,{cx1:300,cy1:50,cx2:300,cy2:120,style:{radius1:6,radius2:14,lineWidth:8,fillColor1:"#00b894",fillColor2:"#00b894"}}),(0,s.jsx)(o.A,{cx1:50,cy1:180,cx2:180,cy2:220,style:{radius1:12,radius2:8,lineWidth:4,fillColor1:"#fdcb6e",fillColor2:"#fdcb6e",strokeColor:"#e17055",strokeWidth:1,strokeDasharray:"4 2"}})]})},p={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:15,radius2:20,lineWidth:8,fillColor1:"#ff6b6b",fillColor2:"#ff6b6b",strokeColor:"#d63031",strokeWidth:2},tooltipContent:"This is a dumbbell connecting two points",isTooltipActive:!0},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},h={args:{cx1:40,cy1:40,cx2:80,cy2:40,style:{radius1:10,radius2:10,lineWidth:4,fillColor1:"#3498db",fillColor2:"#e74c3c",strokeColor:"#2c3e50",strokeWidth:1}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e}),(0,s.jsx)("circle",{cx:40,cy:40,r:9.5,fill:"none",stroke:"#999",strokeWidth:1,strokeDasharray:"2 2"}),(0,s.jsx)("circle",{cx:80,cy:40,r:9.5,fill:"none",stroke:"#999",strokeWidth:1,strokeDasharray:"2 2"})]})},f=["Default","StyledDumbbell","DashedConnection","VerticalDumbbell","DiagonalDumbbell","MultipleDumbbells","WithTooltip","ColorGradient"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 50,
    cy1: 75,
    cx2: 150,
    cy2: 75,
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...l.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 60,
    cy1: 75,
    cx2: 180,
    cy2: 75,
    style: {
      radius1: 15,
      radius2: 20,
      lineWidth: 8,
      fillColor1: '#ff6b6b',
      fillColor2: '#ff6b6b',
      strokeColor: '#d63031',
      strokeWidth: 2,
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...a.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 60,
    cy1: 75,
    cx2: 180,
    cy2: 75,
    style: {
      radius1: 12,
      radius2: 12,
      lineWidth: 6,
      fillColor1: '#fd79a8',
      fillColor2: '#fd79a8',
      strokeColor: '#e84393',
      strokeWidth: 2,
      strokeDasharray: '8 4',
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 150,
    cy1: 40,
    cx2: 150,
    cy2: 110,
    style: {
      radius1: 18,
      radius2: 12,
      lineWidth: 10,
      fillColor1: '#00b894',
      fillColor2: '#00b894',
      fillOpacity: 0.8,
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 50,
    cy1: 50,
    cx2: 200,
    cy2: 100,
    style: {
      radius1: 10,
      radius2: 15,
      lineWidth: 6,
      fillColor1: '#fdcb6e',
      fillColor2: '#fdcb6e',
      strokeColor: '#e17055',
      strokeWidth: 2,
      strokeOpacity: 0.7,
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="400" height="300">
      {/* 10px grid for reference */}
      <PixelGrid width={400} height={300} />

      {/* Various dumbbells */}
      <Dumbbell
        cx1={50}
        cy1={50}
        cx2={150}
        cy2={50}
        style={{ radius1: 8, radius2: 12, lineWidth: 4, fillColor1: '#ff7675', fillColor2: '#ff7675' }}
      />

      <Dumbbell
        cx1={50}
        cy1={100}
        cx2={200}
        cy2={100}
        style={{ radius1: 10, radius2: 10, lineWidth: 6, fillColor1: '#74b9ff', fillColor2: '#74b9ff' }}
      />

      <Dumbbell
        cx1={300}
        cy1={50}
        cx2={300}
        cy2={120}
        style={{ radius1: 6, radius2: 14, lineWidth: 8, fillColor1: '#00b894', fillColor2: '#00b894' }}
      />

      <Dumbbell
        cx1={50}
        cy1={180}
        cx2={180}
        cy2={220}
        style={{
          radius1: 12,
          radius2: 8,
          lineWidth: 4,
          fillColor1: '#fdcb6e',
          fillColor2: '#fdcb6e',
          strokeColor: '#e17055',
          strokeWidth: 1,
          strokeDasharray: '4 2',
        }}
      />
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 60,
    cy1: 75,
    cx2: 180,
    cy2: 75,
    style: {
      radius1: 15,
      radius2: 20,
      lineWidth: 8,
      fillColor1: '#ff6b6b',
      fillColor2: '#ff6b6b',
      strokeColor: '#d63031',
      strokeWidth: 2,
    },
    tooltipContent: 'This is a dumbbell connecting two points',
    isTooltipActive: true,
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    cx1: 40,
    cy1: 40,
    cx2: 80,
    cy2: 40,
    style: {
      radius1: 10,
      radius2: 10,
      lineWidth: 4,
      fillColor1: '#3498db',
      fillColor2: '#e74c3c',
      strokeColor: '#2c3e50',
      strokeWidth: 1,
    },
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
      {/* Reference circles with 10px radius on grid points */}
      <circle cx={40} cy={40} r={9.5} fill="none" stroke="#999" strokeWidth={1} strokeDasharray="2 2" />
      <circle cx={80} cy={40} r={9.5} fill="none" stroke="#999" strokeWidth={1} strokeDasharray="2 2" />
    </svg>
  ),
}`,...h.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>n});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),l=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),a=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:n=null,active:d=!1,overlayHostId:c,overlayId:u="popup-overlay",popupStyle:p,children:h,onMouseEnter:f,onMouseLeave:m,container:g="div",forwardedRef:x}=e,{placement:y="bottom-start",fadeTime:b,fadeIn:v=!0,fadeOut:k=!0,skidding:C=0,offset:j=0,zIndex:w=0,padding:D,backgroundColor:W,borderRadius:M,borderColor:$,borderWidth:P,boxShadow:O,opacity:A,maxWidth:S,maxHeight:_,arrowSize:z}=p??{},T=null!=h&&!1!==h,G=d&&null!==n&&T,{createTarget:E,destroyTarget:R}=((e,r)=>{let[t,s]=(0,o.useState)(null),i=(0,o.useRef)(null),l=(0,o.useRef)(null),a=(0,o.useCallback)(()=>{l.current?.remove(),l.current=null,i.current?.childNodes.length===0&&i.current.remove(),i.current=null,s(null)},[]),n=(0,o.useCallback)((t=0)=>{let o;if(l.current)return l.current.style.zIndex=String(t),l.current;let a=r&&document.getElementById(r)||document.body,n=Array.from(a.querySelectorAll("[id]")).find(r=>r.id===e),d=n??((o=document.createElement("div")).id=e,Object.assign(o.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),o);n||a.appendChild(d);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),d.appendChild(c),i.current=d,l.current=c,s(d),c},[r,e]);return(0,o.useEffect)(()=>a,[a,r,e]),{createTarget:n,destroyTarget:a,overlayElement:t}})(u,c),[V,F]=(0,o.useState)(null),[L,N]=(0,o.useState)(null),I=(0,o.useRef)(null),U=(0,o.useRef)(null),H=(0,o.useCallback)(e=>{if(N(e),"function"==typeof x)if(null===e&&U.current){let e=U.current;U.current=null,e()}else{let r=x(e);U.current="function"==typeof r?r:null}else x&&(x.current=e)},[x]),[q,B]=(0,o.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:K,offsetValue:Q,fadeTimeValue:Y,arrowSizeValue:Z}=q;(0,o.useLayoutEffect)(()=>{L?.toggleAttribute("inert",!G)},[L,G]),(0,o.useEffect)(()=>{if(G)return void F(E(w));if(!V)return;let release=()=>{R(),F(null)},e=!d&&n&&T&&k?Y:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[G,d,n,T,V,E,R,w,k,Y]),(0,o.useEffect)(()=>()=>{R(),F(null)},[E,R]);let J=(0,o.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[K,Q]}}]}),[y,K,Q]);return((0,o.useEffect)(()=>{if(!L||!n)return;let e=(0,l.n)(n,L,J);return I.current=e,()=>{e.destroy(),I.current===e&&(I.current=null)}},[n,L]),(0,o.useEffect)(()=>{let e=I.current;e&&(e.setOptions(J).catch(()=>{}),e.forceUpdate())},[J,h,n,L]),(0,o.useEffect)(()=>{if(!L)return;let e=window.getComputedStyle(L),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");B({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[L,z,r,b,j,C]),V&&T)?(0,i.createPortal)((0,s.jsxs)(g,{ref:H,role:t,"aria-hidden":!G||void 0,onMouseEnter:f,onMouseLeave:m,style:{"--viz-popup-background":W,"--viz-popup-opacity":A,"--viz-popup-fade-time":b,"--viz-popup-border-radius":M,"--viz-popup-border-color":$,"--viz-popup-border-width":P,"--viz-popup-box-shadow":O,"--viz-popup-padding":D,"--viz-popup-offset":j,"--viz-popup-skidding":C,"--viz-popup-max-width":S,"--viz-popup-max-height":_,"--viz-popup-arrow-size":z},className:a.A("popup-qWovGzUOlE",G&&"visible-WCevOO_cPD",v&&"fadeIn-hbsbn8HSay",k&&"fadeOut-rgsmh1sPYw",r),children:[Z>0?(0,s.jsx)("div",{"data-popper-arrow":!0}):null,h]}),V):null}let n=(0,o.forwardRef)((e,r)=>(0,s.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}));n.displayName="Popup"},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>i});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var i=(0,s.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:i,fillOpacity:l,stroke:a,strokeWidth:n,strokeDasharray:d,strokeOpacity:c,opacity:u,pointerEvents:p,cursor:h,transform:f,transformOrigin:m,transition:g,shapeRendering:x,fontFamily:y,fontSize:b,fontWeight:v,textDecoration:k,textAnchor:C,dominantBaseline:j,letterSpacing:w,wordSpacing:D,textTransform:W,fontStyle:M,direction:$,textShadow:P,writingMode:O,userSelect:A,textRendering:S,..._},z){return(0,s.createElement)(e,{ref:z,className:o.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":i,"--svg-shape-fill-opacity":l,"--svg-shape-stroke":a,"--svg-shape-stroke-width":n,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":d,"--svg-shape-opacity":u,"--svg-shape-pointer-events":p,"--svg-shape-cursor":h,"--svg-shape-transform":f,"--svg-shape-transform-origin":m,"--svg-shape-transition":g,"--svg-shape-rendering":x,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(b),"--svg-shape-font-weight":v,"--svg-shape-text-decoration":k,"--svg-shape-text-anchor":C,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(w),"--svg-shape-word-spacing":toCssLength(D),"--svg-shape-text-transform":W,"--svg-shape-font-style":M,"--svg-shape-direction":$,"--svg-shape-text-shadow":P,"--svg-shape-writing-mode":O,"--svg-shape-user-select":A,"--svg-shape-text-rendering":S,...t},..._})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>a,A:()=>n});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=t("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:a="tooltip-overlay",children:n,forwardedRef:d,active:c,anchor:u=null,onMouseEnter:p,onMouseLeave:h,...f}=e,m=null!=n&&!1!==n,g=!!(c&&u&&m),[x,y]=(0,o.useState)({anchor:u,hasContent:m,isAnchorActive:g,isHoveringTooltip:!1,isTransferringPointer:g}),b=x.anchor===u&&x.hasContent===m;b&&x.isAnchorActive===g||y({anchor:u,hasContent:m,isAnchorActive:g,isHoveringTooltip:b&&x.isHoveringTooltip,isTransferringPointer:g||b&&x.isTransferringPointer});let{isHoveringTooltip:v,isTransferringPointer:k}=x;(0,o.useEffect)(()=>{if(g||!k)return;let e=setTimeout(()=>y(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[g,k]);let C=null!==u&&m&&(c||v||k),j={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,s.jsx)(l.z,{...f,ref:d,className:i.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:a,popupStyle:j,active:C,anchor:u,onMouseEnter:e=>{y(e=>({...e,isHoveringTooltip:!0})),p?.(e)},onMouseLeave:e=>{y(e=>({...e,isHoveringTooltip:!1})),h?.(e)},children:n})}let a=(0,o.forwardRef)((e,r)=>(0,s.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));a.displayName="Tooltip";var n=a},"./src/shapes/Dumbbell/index.ts"(e,r,t){t.d(r,{A:()=>Dumbbell_Dumbbell});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./src/components/Tooltip/index.ts"),l=t("./src/components/SvgShape/index.ts");let createCirclePath=(e,r,t)=>`M ${e} ${r-t} A ${t} ${t} 0 1 0 ${e} ${r+t} A ${t} ${t} 0 1 0 ${e} ${r-t}`;var Dumbbell_Dumbbell=function Dumbbell({id:e,cx1:r,cy1:t,cx2:a,cy2:n,style:d={},className:c,tooltipContent:u,isTooltipActive:p,tooltipStyle:h={},onClick:f,onContextMenu:m,onDoubleClick:g,onMouseDown:x,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:D}){let W,M,$,P,O,A,S,_,z,T,G,E,R,V,F,L,N,I,U,H,q,B,K,Q,Y,Z,J,X,ee,er,et,es,[eo,ei]=(0,o.useState)(null),el=`dumbbell-gradient-${(0,o.useId)().replace(/:/g,"")}`,ea={radius1:d.radius1??10,radius2:d.radius2??10,lineWidth:d.lineWidth??5,fillColor1:d.fillColor1??"#000",fillColor2:d.fillColor2??"#000",fillOpacity:d.fillOpacity,strokeColor:d.strokeColor??"none",strokeWidth:d.strokeWidth??0,strokeOpacity:d.strokeOpacity,opacity:d.opacity,strokeDasharray:d.strokeDasharray},en=a-r,ed=n-t,ec=Math.sqrt(en*en+ed*ed),{strokeWidth:eu}=ea,ep=Math.max(0,ea.radius1-eu/2),eh=Math.max(0,ea.radius2-eu/2),ef=ec<ep+eh;if(0===ec)return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("g",{id:e,ref:ei,className:c,onClick:f,onContextMenu:m,onDoubleClick:g,onMouseDown:x,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:D,children:(0,s.jsx)(l.A,{as:"path",d:createCirclePath(r,t,ep),fill:ea.fillColor1,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity})}),null!=u&&!1!==u&&(0,s.jsx)(i.m,{active:p,anchor:eo,tooltipStyle:h,children:u})]});if(ef)return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("g",{id:e,ref:ei,className:c,onClick:f,onContextMenu:m,onDoubleClick:g,onMouseDown:x,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:D,children:[(0,s.jsx)(l.A,{as:"path",d:createCirclePath(r,t,ep),fill:ea.fillColor1,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity,shapeRendering:"geometricPrecision"}),(0,s.jsx)(l.A,{as:"path",d:createCirclePath(a,n,eh),fill:ea.fillColor2,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity,shapeRendering:"geometricPrecision"})]}),null!=u&&!1!==u&&(0,s.jsx)(i.m,{active:p,anchor:eo,tooltipStyle:h,children:u})]});let em=(()=>{if(0===ec)return{x1:0,y1:0,x2:0,y2:0};let e=en/ec,s=ed/ec;return{x1:r+.5*e*ep,y1:t+.5*s*ep,x2:a-.5*e*eh,y2:n-.5*s*eh}})(),eg={start:{offset:"0%",color:ea.fillColor1},end:{offset:"100%",color:ea.fillColor2}};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("defs",{children:(0,s.jsxs)("linearGradient",{id:el,gradientUnits:"userSpaceOnUse",x1:em.x1,y1:em.y1,x2:em.x2,y2:em.y2,children:[(0,s.jsx)("stop",{offset:eg.start.offset,stopColor:eg.start.color}),(0,s.jsx)("stop",{offset:eg.end.offset,stopColor:eg.end.color})]})}),(0,s.jsx)("g",{id:e,ref:ei,className:c,onClick:f,onContextMenu:m,onDoubleClick:g,onMouseDown:x,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:D,children:(0,s.jsx)(l.A,{as:"path",d:((W=ea.lineWidth-eu)<0&&(W=0),$=Math.cos((M=Math.atan2(ed,en))+Math.PI/2),P=Math.sin(M+Math.PI/2),O=W/2,A=en/ec,S=ed/ec,_=r+A*ep,z=t+S*ep,T=a-A*eh,G=n-S*eh,E=z+P*O,R=_+$*O,V=_-$*O,F=z-P*O,L=T+$*O,N=G+P*O,I=T-$*O,U=G-P*O,H=Math.atan2(E-t,R-r),q=Math.atan2(F-t,V-r),B=Math.atan2(U-n,I-a),K=Math.atan2(N-n,L-a),Q=(e,r,t,s)=>({x:e+t*Math.cos(s),y:r+t*Math.sin(s)}),(Y=q-H)<=0&&(Y+=2*Math.PI),J=Q(r,t,ep,H+(Z=Y/3)),X=Q(r,t,ep,H+2*Z),(ee=K-B)<=0&&(ee+=2*Math.PI),et=Q(a,n,eh,B+(er=ee/3)),es=Q(a,n,eh,B+2*er),`M ${R} ${E} A ${ep} ${ep} 0 0 1 ${J.x} ${J.y} A ${ep} ${ep} 0 0 1 ${X.x} ${X.y} A ${ep} ${ep} 0 0 1 ${V} ${F} L ${I} ${U} A ${eh} ${eh} 0 0 1 ${et.x} ${et.y} A ${eh} ${eh} 0 0 1 ${es.x} ${es.y} A ${eh} ${eh} 0 0 1 ${L} ${N} Z`),fill:`url(#${el})`,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray,opacity:ea.opacity,shapeRendering:"geometricPrecision"})}),null!=u&&!1!==u&&(0,s.jsx)(i.m,{active:p,anchor:eo,tooltipStyle:h,children:u})]})}}}]);