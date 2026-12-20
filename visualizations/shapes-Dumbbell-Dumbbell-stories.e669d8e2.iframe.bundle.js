"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[5],{"./src/shapes/Dumbbell/Dumbbell.stories.tsx"(e,r,t){t.r(r),t.d(r,{ColorGradient:()=>p,DashedConnection:()=>n,Default:()=>i,DiagonalDumbbell:()=>c,MultipleDumbbells:()=>u,StyledDumbbell:()=>a,VerticalDumbbell:()=>d,WithTooltip:()=>h,__namedExportsOrder:()=>f,default:()=>l});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./src/shapes/Dumbbell/index.ts");let PixelGrid=({width:e,height:r})=>{let t=Array.from({length:Math.floor(r/10)+1}).map((r,t)=>(0,s.jsx)("line",{x1:0,y1:10*t,x2:e,y2:10*t,stroke:"#eee",strokeWidth:.5},`h${t}`)),o=Array.from({length:Math.floor(e/10)+1}).map((e,t)=>(0,s.jsx)("line",{x1:10*t,y1:0,x2:10*t,y2:r,stroke:"#eee",strokeWidth:.5},`v${t}`));return(0,s.jsxs)("g",{children:[t,o]})};var l={title:"Shapes/Dumbbell",component:o.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cx1:{control:{type:"number",min:0,max:500}},cy1:{control:{type:"number",min:0,max:500}},cx2:{control:{type:"number",min:0,max:500}},cy2:{control:{type:"number",min:0,max:500}}}};let i={args:{cx1:50,cy1:75,cx2:150,cy2:75},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},a={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:15,radius2:20,lineWidth:8,fillColor1:"#ff6b6b",fillColor2:"#ff6b6b",strokeColor:"#d63031",strokeWidth:2}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},n={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:12,radius2:12,lineWidth:6,fillColor1:"#fd79a8",fillColor2:"#fd79a8",strokeColor:"#e84393",strokeWidth:2,strokeDasharray:"8 4"}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},d={args:{cx1:150,cy1:40,cx2:150,cy2:110,style:{radius1:18,radius2:12,lineWidth:10,fillColor1:"#00b894",fillColor2:"#00b894",fillOpacity:.8}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},c={args:{cx1:50,cy1:50,cx2:200,cy2:100,style:{radius1:10,radius2:15,lineWidth:6,fillColor1:"#fdcb6e",fillColor2:"#fdcb6e",strokeColor:"#e17055",strokeWidth:2,strokeOpacity:.7}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},u={render:()=>(0,s.jsxs)("svg",{width:"400",height:"300",children:[(0,s.jsx)(PixelGrid,{width:400,height:300}),(0,s.jsx)(o.A,{cx1:50,cy1:50,cx2:150,cy2:50,style:{radius1:8,radius2:12,lineWidth:4,fillColor1:"#ff7675",fillColor2:"#ff7675"}}),(0,s.jsx)(o.A,{cx1:50,cy1:100,cx2:200,cy2:100,style:{radius1:10,radius2:10,lineWidth:6,fillColor1:"#74b9ff",fillColor2:"#74b9ff"}}),(0,s.jsx)(o.A,{cx1:300,cy1:50,cx2:300,cy2:120,style:{radius1:6,radius2:14,lineWidth:8,fillColor1:"#00b894",fillColor2:"#00b894"}}),(0,s.jsx)(o.A,{cx1:50,cy1:180,cx2:180,cy2:220,style:{radius1:12,radius2:8,lineWidth:4,fillColor1:"#fdcb6e",fillColor2:"#fdcb6e",strokeColor:"#e17055",strokeWidth:1,strokeDasharray:"4 2"}})]})},h={args:{cx1:60,cy1:75,cx2:180,cy2:75,style:{radius1:15,radius2:20,lineWidth:8,fillColor1:"#ff6b6b",fillColor2:"#ff6b6b",strokeColor:"#d63031",strokeWidth:2},tooltipContent:"This is a dumbbell connecting two points",isTooltipActive:!0},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e})]})},p={args:{cx1:40,cy1:40,cx2:80,cy2:40,style:{radius1:10,radius2:10,lineWidth:4,fillColor1:"#3498db",fillColor2:"#e74c3c",strokeColor:"#2c3e50",strokeWidth:1}},render:e=>(0,s.jsxs)("svg",{width:"300",height:"150",children:[(0,s.jsx)(PixelGrid,{width:300,height:150}),(0,s.jsx)(o.A,{...e}),(0,s.jsx)("circle",{cx:40,cy:40,r:9.5,fill:"none",stroke:"#999",strokeWidth:1,strokeDasharray:"2 2"}),(0,s.jsx)("circle",{cx:80,cy:40,r:9.5,fill:"none",stroke:"#999",strokeWidth:1,strokeDasharray:"2 2"})]})},f=["Default","StyledDumbbell","DashedConnection","VerticalDumbbell","DiagonalDumbbell","MultipleDumbbells","WithTooltip","ColorGradient"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
          strokeDasharray: '4 2'
        }}
      />
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
    tooltipContent: "This is a dumbbell connecting two points",
    isTooltipActive: true,
  },
  render: (args) => (
    <svg width="300" height="150">
      <PixelGrid width={300} height={150} />
      <Dumbbell {...args} />
    </svg>
  ),
}`,...h.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>n});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),i=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),a=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:n=null,active:d=!1,overlayHostId:c,overlayId:u="popup-overlay",popupStyle:h,children:p,onMouseEnter:f,onMouseLeave:m,container:x="div",forwardedRef:g}=e,{placement:y="bottom-start",fadeTime:b,fadeIn:v=!0,fadeOut:k=!0,skidding:C=0,offset:j=0,zIndex:w=0,padding:W,backgroundColor:D,borderRadius:M,borderColor:$,borderWidth:O,boxShadow:S,opacity:A,maxWidth:P,maxHeight:_,arrowSize:z}=h??{},G=null!=p&&!1!==p,E=d&&null!==n&&G,{createTarget:T,destroyTarget:R}=((e,r)=>{let[t,s]=(0,o.useState)(null),l=(0,o.useRef)(null),i=(0,o.useRef)(null),a=(0,o.useCallback)(()=>{i.current?.remove(),i.current=null,l.current?.childNodes.length===0&&l.current.remove(),l.current=null,s(null)},[]),n=(0,o.useCallback)((t=0)=>{let o;if(i.current)return i.current.style.zIndex=String(t),i.current;let a=r&&document.getElementById(r)||document.body,n=Array.from(a.querySelectorAll("[id]")).find(r=>r.id===e),d=n??((o=document.createElement("div")).id=e,Object.assign(o.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),o);n||a.appendChild(d);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),d.appendChild(c),l.current=d,i.current=c,s(d),c},[r,e]);return(0,o.useEffect)(()=>a,[a,r,e]),{createTarget:n,destroyTarget:a,overlayElement:t}})(u,c),[V,F]=(0,o.useState)(null),[I,L]=(0,o.useState)(null),N=(0,o.useRef)(null),U=(0,o.useRef)(null),q=(0,o.useCallback)(e=>{if(L(e),"function"==typeof g)if(null===e&&U.current){let e=U.current;U.current=null,e()}else{let r=g(e);U.current="function"==typeof r?r:null}else g&&(g.current=e)},[g]),[{skiddingValue:B,offsetValue:H,fadeTimeValue:K,arrowSizeValue:Q},Y]=(0,o.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,o.useEffect)(()=>{if(E)return void F(T(w));if(!V)return;let release=()=>{R(),F(null)},e=!d&&n&&G&&k?K:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[E,d,n,G,V,T,R,w,k,K]),(0,o.useEffect)(()=>()=>{R(),F(null)},[T,R]);let Z=(0,o.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[B,H]}}]}),[y,B,H]);return((0,o.useEffect)(()=>{if(!I||!n)return;let e=(0,i.n)(n,I,Z);return N.current=e,()=>{e.destroy(),N.current===e&&(N.current=null)}},[n,I]),(0,o.useEffect)(()=>{let e=N.current;e&&(e.setOptions(Z).catch(()=>{}),e.forceUpdate())},[Z,p,n,I]),(0,o.useEffect)(()=>{if(!I)return;let e=window.getComputedStyle(I),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");Y({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[I,z,r,b,j,C]),V&&G)?(0,l.createPortal)((0,s.jsxs)(x,{ref:q,role:t,"aria-hidden":!E||void 0,inert:!E,onMouseEnter:f,onMouseLeave:m,style:{"--viz-popup-background":D,"--viz-popup-opacity":A,"--viz-popup-fade-time":b,"--viz-popup-border-radius":M,"--viz-popup-border-color":$,"--viz-popup-border-width":O,"--viz-popup-box-shadow":S,"--viz-popup-padding":W,"--viz-popup-offset":j,"--viz-popup-skidding":C,"--viz-popup-max-width":P,"--viz-popup-max-height":_,"--viz-popup-arrow-size":z},className:a.A("popup-qWovGzUOlE",E&&"visible-WCevOO_cPD",v&&"fadeIn-hbsbn8HSay",k&&"fadeOut-rgsmh1sPYw",r),children:[Q>0?(0,s.jsx)("div",{"data-popper-arrow":!0}):null,p]}),V):null}let n=(0,o.forwardRef)((e,r)=>(0,s.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>l});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var l=(0,s.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:l,fillOpacity:i,stroke:a,strokeWidth:n,strokeDasharray:d,strokeOpacity:c,opacity:u,pointerEvents:h,cursor:p,transform:f,transformOrigin:m,transition:x,shapeRendering:g,fontFamily:y,fontSize:b,fontWeight:v,textDecoration:k,textAnchor:C,dominantBaseline:j,letterSpacing:w,wordSpacing:W,textTransform:D,fontStyle:M,direction:$,textShadow:O,writingMode:S,userSelect:A,textRendering:P,..._},z){return(0,s.createElement)(e,{ref:z,className:o.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":l,"--svg-shape-fill-opacity":i,"--svg-shape-stroke":a,"--svg-shape-stroke-width":n,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":d,"--svg-shape-opacity":u,"--svg-shape-pointer-events":h,"--svg-shape-cursor":p,"--svg-shape-transform":f,"--svg-shape-transform-origin":m,"--svg-shape-transition":x,"--svg-shape-rendering":g,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(b),"--svg-shape-font-weight":v,"--svg-shape-text-decoration":k,"--svg-shape-text-anchor":C,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(w),"--svg-shape-word-spacing":toCssLength(W),"--svg-shape-text-transform":D,"--svg-shape-font-style":M,"--svg-shape-direction":$,"--svg-shape-text-shadow":O,"--svg-shape-writing-mode":S,"--svg-shape-user-select":A,"--svg-shape-text-rendering":P,...t},..._})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>a,A:()=>n});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./src/components/Popup/index.ts"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:a="tooltip-overlay",children:n,forwardedRef:d,active:c,anchor:u=null,onMouseEnter:h,onMouseLeave:p,...f}=e,[m,x]=(0,o.useState)(!1),[g,y]=(0,o.useState)(!1),b=null!=n&&!1!==n;(0,o.useEffect)(()=>{x(!1),y(!1)},[u,b]),(0,o.useEffect)(()=>{if(!u||!b)return void y(!1);if(c)return void y(!0);let e=setTimeout(()=>y(!1),100);return()=>clearTimeout(e)},[c,u,b]);let v=null!==u&&b&&(c||m||g),k={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,s.jsx)(l.z,{...f,ref:d,className:i.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:a,popupStyle:k,active:v,anchor:u,onMouseEnter:e=>{x(!0),h?.(e)},onMouseLeave:e=>{x(!1),p?.(e)},children:n})}let a=(0,o.forwardRef)((e,r)=>(0,s.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));var n=a},"./src/shapes/Dumbbell/index.ts"(e,r,t){t.d(r,{A:()=>Dumbbell_Dumbbell});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=t("./src/components/Tooltip/index.ts"),i=t("./src/components/SvgShape/index.ts");let createCirclePath=(e,r,t)=>`M ${e} ${r-t} A ${t} ${t} 0 1 0 ${e} ${r+t} A ${t} ${t} 0 1 0 ${e} ${r-t}`;var Dumbbell_Dumbbell=({id:e,cx1:r,cy1:t,cx2:a,cy2:n,style:d={},className:c,tooltipContent:u,isTooltipActive:h,tooltipStyle:p={},onClick:f,onContextMenu:m,onDoubleClick:x,onMouseDown:g,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:W})=>{let D,M,$,O,S,A,P,_,z,G,E,T,R,V,F,I,L,N,U,q,B,H,K,Q,Y,Z,J,X,ee,er,et,es,[eo,el]=(0,o.useState)(null),ei=`dumbbell-gradient-${(0,o.useId)().replace(/:/g,"")}`,ea={radius1:d.radius1??10,radius2:d.radius2??10,lineWidth:d.lineWidth??5,fillColor1:d.fillColor1??"#000",fillColor2:d.fillColor2??"#000",fillOpacity:d.fillOpacity,strokeColor:d.strokeColor??"none",strokeWidth:d.strokeWidth??0,strokeOpacity:d.strokeOpacity,opacity:d.opacity,strokeDasharray:d.strokeDasharray},en=a-r,ed=n-t,ec=Math.sqrt(en*en+ed*ed),eu=ea.strokeWidth,eh=Math.max(0,ea.radius1-eu/2),ep=Math.max(0,ea.radius2-eu/2),ef=ec<eh+ep;if(0===ec)return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("g",{id:e,ref:el,className:c,onClick:f,onContextMenu:m,onDoubleClick:x,onMouseDown:g,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:W,children:(0,s.jsx)(i.A,{as:"path",d:createCirclePath(r,t,eh),fill:ea.fillColor1,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity})}),null!=u&&!1!==u&&(0,s.jsx)(l.m,{active:h,anchor:eo,tooltipStyle:p,children:u})]});if(ef)return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)("g",{id:e,ref:el,className:c,onClick:f,onContextMenu:m,onDoubleClick:x,onMouseDown:g,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:W,children:[(0,s.jsx)(i.A,{as:"path",d:createCirclePath(r,t,eh),fill:ea.fillColor1,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity,shapeRendering:"geometricPrecision"}),(0,s.jsx)(i.A,{as:"path",d:createCirclePath(a,n,ep),fill:ea.fillColor2,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray?.toString(),opacity:ea.opacity,shapeRendering:"geometricPrecision"})]}),null!=u&&!1!==u&&(0,s.jsx)(l.m,{active:h,anchor:eo,tooltipStyle:p,children:u})]});let em=(()=>{if(0===ec)return{x1:0,y1:0,x2:0,y2:0};let e=en/ec,s=ed/ec;return{x1:r+.5*e*eh,y1:t+.5*s*eh,x2:a-.5*e*ep,y2:n-.5*s*ep}})(),ex={start:{offset:"0%",color:ea.fillColor1},end:{offset:"100%",color:ea.fillColor2}};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("defs",{children:(0,s.jsxs)("linearGradient",{id:ei,gradientUnits:"userSpaceOnUse",x1:em.x1,y1:em.y1,x2:em.x2,y2:em.y2,children:[(0,s.jsx)("stop",{offset:ex.start.offset,stopColor:ex.start.color}),(0,s.jsx)("stop",{offset:ex.end.offset,stopColor:ex.end.color})]})}),(0,s.jsx)("g",{id:e,ref:el,className:c,onClick:f,onContextMenu:m,onDoubleClick:x,onMouseDown:g,onMouseUp:y,onMouseEnter:b,onMouseLeave:v,onMouseMove:k,onMouseOver:C,onMouseOut:j,onFocus:w,onBlur:W,children:(0,s.jsx)(i.A,{as:"path",d:((D=ea.lineWidth-eu)<0&&(D=0),$=Math.cos((M=Math.atan2(ed,en))+Math.PI/2),O=Math.sin(M+Math.PI/2),S=D/2,A=en/ec,P=ed/ec,_=r+A*eh,z=t+P*eh,G=a-A*ep,E=n-P*ep,T=z+O*S,R=_+$*S,V=_-$*S,F=z-O*S,I=G+$*S,L=E+O*S,N=G-$*S,U=E-O*S,q=Math.atan2(T-t,R-r),B=Math.atan2(F-t,V-r),H=Math.atan2(U-n,N-a),K=Math.atan2(L-n,I-a),Q=(e,r,t,s)=>({x:e+t*Math.cos(s),y:r+t*Math.sin(s)}),(Y=B-q)<=0&&(Y+=2*Math.PI),J=Q(r,t,eh,q+(Z=Y/3)),X=Q(r,t,eh,q+2*Z),(ee=K-H)<=0&&(ee+=2*Math.PI),et=Q(a,n,ep,H+(er=ee/3)),es=Q(a,n,ep,H+2*er),`M ${R} ${T} A ${eh} ${eh} 0 0 1 ${J.x} ${J.y} A ${eh} ${eh} 0 0 1 ${X.x} ${X.y} A ${eh} ${eh} 0 0 1 ${V} ${F} L ${N} ${U} A ${ep} ${ep} 0 0 1 ${et.x} ${et.y} A ${ep} ${ep} 0 0 1 ${es.x} ${es.y} A ${ep} ${ep} 0 0 1 ${I} ${L} Z`),fill:`url(#${ei})`,fillOpacity:ea.fillOpacity,stroke:ea.strokeColor,strokeWidth:ea.strokeWidth,strokeOpacity:ea.strokeOpacity,strokeDasharray:ea.strokeDasharray,opacity:ea.opacity,shapeRendering:"geometricPrecision"})}),null!=u&&!1!==u&&(0,s.jsx)(l.m,{active:h,anchor:eo,tooltipStyle:p,children:u})]})}}}]);