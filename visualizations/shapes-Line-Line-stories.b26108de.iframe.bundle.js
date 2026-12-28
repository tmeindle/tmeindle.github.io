"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["r9"],{"./src/shapes/Line/Line.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>c,Basis:()=>y,CappedCurve:()=>x,Cardinal:()=>v,CatmullRom:()=>k,CustomCSS:()=>m,Dashed:()=>u,Interactive:()=>h,Linear:()=>g,MonotoneX:()=>T,Natural:()=>C,Polyline:()=>d,Step:()=>f,WithCustomTooltip:()=>b,WithTooltip:()=>S,__namedExportsOrder:()=>j,default:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("storybook/actions"),a=t("./src/shapes/Line/index.ts");function Template(e){return(0,o.jsx)("svg",{width:200,height:120,children:(0,o.jsx)(a.A,{...e})})}var n=t("./src/stories/index.ts"),i=t("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts");function InteractiveTemplate(e){let{points:r,onClick:t}=e;return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:200,height:120,role:"img","aria-label":"Line connecting X and Y samples",children:[(0,o.jsx)("desc",{children:"The line connects the coordinates listed below in sample order."}),(0,o.jsx)(a.A,{...e})]}),(0,o.jsx)(n.r,{label:"Line actions",items:["Select line"],onSelect:(e,r)=>t?.(r)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("table",{children:[(0,o.jsx)("caption",{children:"Line sample coordinates in SVG drawing units"}),(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"Y"})]})}),(0,o.jsx)("tbody",{children:i.w(r,({x:e,y:r})=>`${e}:${r}`).map(({value:e,key:r})=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y})]},r))})]})})]})}let p=[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}];var l={title:"Shapes/Line",component:a.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let c={render:Template,args:{points:[{x:10,y:10},{x:190,y:10},{x:190,y:110},{x:10,y:110},{x:10,y:10}],strokeColor:"#4361ee",strokeWidth:3,opacity:1}},d={render:Template,args:{points:[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}],strokeColor:"#f72585",strokeWidth:4,opacity:.8}},u={render:Template,args:{points:[{x:20,y:60},{x:180,y:60}],strokeColor:"#00b4d8",strokeWidth:5,className:"dashed-DcUgOMGXB4",opacity:1}},m={render:Template,args:{points:[{x:20,y:20},{x:180,y:100}],strokeColor:"#ffd60a",strokeWidth:6,className:"dropShadow-tpclaiF8Mk",opacity:.9}},h={render:InteractiveTemplate,args:{points:[{x:30,y:30},{x:170,y:90}],strokeColor:"#b5179e",strokeWidth:4,onClick:(0,s.action)("Line clicked")}},g={render:Template,args:{points:p,curveType:"linear",strokeColor:"#4361ee",strokeWidth:3,opacity:1}},y={render:Template,args:{points:p,curveType:"basis",strokeColor:"#f72585",strokeWidth:4,opacity:.8}},x={render:Template,args:{points:[{x:15,y:95},{x:75,y:8},{x:135,y:67},{x:185,y:32}],curveType:"basis",startCap:"circle",endCap:"arrow",capSize:12,strokeColor:"#2857a4",strokeWidth:2}},f={render:Template,args:{points:p,curveType:"step",strokeColor:"#00b4d8",strokeWidth:5,opacity:1}},v={render:Template,args:{points:p,curveType:"cardinal",strokeColor:"#ffd60a",strokeWidth:6,opacity:.9}},k={render:Template,args:{points:p,curveType:"catmullRom",strokeColor:"#b5179e",strokeWidth:4,opacity:1}},T={render:Template,args:{points:p,curveType:"monotoneX",strokeColor:"#2d6a4f",strokeWidth:4,opacity:1}},C={render:Template,args:{points:p,curveType:"natural",strokeColor:"#ff6f00",strokeWidth:4,opacity:1}},S={render:Template,args:{points:p,curveType:"linear",strokeColor:"#8338ec",strokeWidth:3,tooltipContent:"This is a line chart",isTooltipActive:!0}},b={render:Template,args:{points:p,curveType:"cardinal",strokeColor:"#f15bb5",strokeWidth:4,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Line Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Cardinal curve"}),(0,o.jsx)("li",{children:"Points: 5"}),(0,o.jsx)("li",{children:"Stroke: #f15bb5 (4px)"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"bottom",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},j=["Basic","Polyline","Dashed","CustomCSS","Interactive","Linear","Basis","CappedCurve","Step","Cardinal","CatmullRom","MonotoneX","Natural","WithTooltip","WithCustomTooltip"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'linear',
    strokeColor: '#4361ee',
    strokeWidth: 3,
    opacity: 1,
  },
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'basis',
    strokeColor: '#f72585',
    strokeWidth: 4,
    opacity: 0.8,
  },
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'step',
    strokeColor: '#00b4d8',
    strokeWidth: 5,
    opacity: 1,
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'cardinal',
    strokeColor: '#ffd60a',
    strokeWidth: 6,
    opacity: 0.9,
  },
}`,...v.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'catmullRom',
    strokeColor: '#b5179e',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'monotoneX',
    strokeColor: '#2d6a4f',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...T.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'natural',
    strokeColor: '#ff6f00',
    strokeWidth: 4,
    opacity: 1,
  },
}`,...C.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: 'linear',
    strokeColor: '#8338ec',
    strokeWidth: 3,
    tooltipContent: 'This is a line chart',
    isTooltipActive: true,
  },
}`,...S.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>p});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),n=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:p=null,active:l=!1,overlayHostId:c,overlayId:d="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:g,container:y="div",forwardedRef:x}=e,{placement:f="bottom-start",fadeTime:v,fadeIn:k=!0,fadeOut:T=!0,skidding:C=0,offset:S=0,zIndex:b=0,padding:j,backgroundColor:w,borderRadius:W,borderColor:z,borderWidth:L,boxShadow:_,opacity:M,maxWidth:A,maxHeight:E,arrowSize:R}=u??{},O=null!=m&&!1!==m,P=l&&null!==p&&O,{createTarget:N,destroyTarget:$}=((e,r)=>{let[t,o]=(0,s.useState)(null),a=(0,s.useRef)(null),n=(0,s.useRef)(null),i=(0,s.useCallback)(()=>{n.current?.remove(),n.current=null,a.current?.childNodes.length===0&&a.current.remove(),a.current=null,o(null)},[]),p=(0,s.useCallback)((t=0)=>{let s;if(n.current)return n.current.style.zIndex=String(t),n.current;let i=r&&document.getElementById(r)||document.body,p=Array.from(i.querySelectorAll("[id]")).find(r=>r.id===e),l=p??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);p||i.appendChild(l);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),l.appendChild(c),a.current=l,n.current=c,o(l),c},[r,e]);return(0,s.useEffect)(()=>i,[i,r,e]),{createTarget:p,destroyTarget:i,overlayElement:t}})(d,c),[I,V]=(0,s.useState)(null),[X,B]=(0,s.useState)(null),F=(0,s.useRef)(null),H=(0,s.useRef)(null),K=(0,s.useCallback)(e=>{if(B(e),"function"==typeof x)if(null===e&&H.current){let e=H.current;H.current=null,e()}else{let r=x(e);H.current="function"==typeof r?r:null}else x&&(x.current=e)},[x]),[D,U]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:q,offsetValue:G,fadeTimeValue:Y,arrowSizeValue:Q}=D;(0,s.useLayoutEffect)(()=>{X?.toggleAttribute("inert",!P)},[X,P]),(0,s.useEffect)(()=>{if(P)return void V(N(b));if(!I)return;let release=()=>{$(),V(null)},e=!l&&p&&O&&T?Y:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[P,l,p,O,I,N,$,b,T,Y]),(0,s.useEffect)(()=>()=>{$(),V(null)},[N,$]);let Z=(0,s.useMemo)(()=>({placement:f,modifiers:[{name:"offset",options:{offset:[q,G]}}]}),[f,q,G]);return((0,s.useEffect)(()=>{if(!X||!p)return;let e=(0,n.n)(p,X,Z);return F.current=e,()=>{e.destroy(),F.current===e&&(F.current=null)}},[p,X]),(0,s.useEffect)(()=>{let e=F.current;e&&(e.setOptions(Z).catch(()=>{}),e.forceUpdate())},[Z,m,p,X]),(0,s.useEffect)(()=>{if(!X)return;let e=window.getComputedStyle(X),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");U({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[X,R,r,v,S,C]),I&&O)?(0,a.createPortal)((0,o.jsxs)(y,{ref:K,role:t,"aria-hidden":!P||void 0,onMouseEnter:h,onMouseLeave:g,style:{"--viz-popup-background":w,"--viz-popup-opacity":M,"--viz-popup-fade-time":v,"--viz-popup-border-radius":W,"--viz-popup-border-color":z,"--viz-popup-border-width":L,"--viz-popup-box-shadow":_,"--viz-popup-padding":j,"--viz-popup-offset":S,"--viz-popup-skidding":C,"--viz-popup-max-width":A,"--viz-popup-max-height":E,"--viz-popup-arrow-size":R},className:i.A("popup-qWovGzUOlE",P&&"visible-WCevOO_cPD",k&&"fadeIn-hbsbn8HSay",T&&"fadeOut-rgsmh1sPYw",r),children:[Q>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,m]}),I):null}let p=(0,s.forwardRef)((e,r)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}));p.displayName="Popup"},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var a=(0,o.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:a,fillOpacity:n,stroke:i,strokeWidth:p,strokeDasharray:l,strokeOpacity:c,opacity:d,pointerEvents:u,cursor:m,transform:h,transformOrigin:g,transition:y,shapeRendering:x,fontFamily:f,fontSize:v,fontWeight:k,textDecoration:T,textAnchor:C,dominantBaseline:S,letterSpacing:b,wordSpacing:j,textTransform:w,fontStyle:W,direction:z,textShadow:L,writingMode:_,userSelect:M,textRendering:A,...E},R){return(0,o.createElement)(e,{ref:R,className:s.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":a,"--svg-shape-fill-opacity":n,"--svg-shape-stroke":i,"--svg-shape-stroke-width":p,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":l,"--svg-shape-opacity":d,"--svg-shape-pointer-events":u,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":g,"--svg-shape-transition":y,"--svg-shape-rendering":x,"--svg-shape-font-family":f,"--svg-shape-font-size":toCssLength(v),"--svg-shape-font-weight":k,"--svg-shape-text-decoration":T,"--svg-shape-text-anchor":C,"--svg-shape-dominant-baseline":S,"--svg-shape-letter-spacing":toCssLength(b),"--svg-shape-word-spacing":toCssLength(j),"--svg-shape-text-transform":w,"--svg-shape-font-style":W,"--svg-shape-direction":z,"--svg-shape-text-shadow":L,"--svg-shape-writing-mode":_,"--svg-shape-user-select":M,"--svg-shape-text-rendering":A,...t},...E})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>i,A:()=>p});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=t("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:i="tooltip-overlay",children:p,forwardedRef:l,active:c,anchor:d=null,onMouseEnter:u,onMouseLeave:m,...h}=e,g=null!=p&&!1!==p,y=!!(c&&d&&g),[x,f]=(0,s.useState)({anchor:d,hasContent:g,isAnchorActive:y,isHoveringTooltip:!1,isTransferringPointer:y}),v=x.anchor===d&&x.hasContent===g;v&&x.isAnchorActive===y||f({anchor:d,hasContent:g,isAnchorActive:y,isHoveringTooltip:v&&x.isHoveringTooltip,isTransferringPointer:y||v&&x.isTransferringPointer});let{isHoveringTooltip:k,isTransferringPointer:T}=x;(0,s.useEffect)(()=>{if(y||!T)return;let e=setTimeout(()=>f(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[y,T]);let C=null!==d&&g&&(c||k||T),S={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,o.jsx)(n.z,{...h,ref:l,className:a.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:i,popupStyle:S,active:C,anchor:d,onMouseEnter:e=>{f(e=>({...e,isHoveringTooltip:!0})),u?.(e)},onMouseLeave:e=>{f(e=>({...e,isHoveringTooltip:!1})),m?.(e)},children:p})}let i=(0,s.forwardRef)((e,r)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));i.displayName="Tooltip";var p=i},"./src/helpers/getLineCapSize/getLineCapSize.ts"(e,r,t){function getLineCapSize(e,r){let{capSize:t=6,strokeWidth:o=1}=e,s=e[r];return s&&"none"!==s&&o>0&&Number.isFinite(t)&&t>0?t:0}t.d(r,{},{u:getLineCapSize})},"./src/shapes/Line/index.ts"(e,r,t){t.d(r,{A:()=>Line_Line});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),n=t("./src/components/Tooltip/index.ts"),i=t("./src/components/SvgShape/index.ts"),p=t("./src/helpers/getLineCapSize/getLineCapSize.ts");function LineMarker({id:e,cap:r,size:t,color:s,opacity:a}){return(0,o.jsx)("marker",{id:e,viewBox:"0 0 10 10",markerUnits:"userSpaceOnUse",markerWidth:t,markerHeight:t,refX:"circle"===r?5:10,refY:5,orient:"auto-start-reverse",fill:s,fillOpacity:a,stroke:"none",children:"circle"===r?(0,o.jsx)("circle",{cx:5,cy:5,r:5}):(0,o.jsx)("polygon",{points:"0,0 10,5 0,10"})})}let l={linear:a.l,basis:a.q,step:a.G,cardinal:a.y,catmullRom:a.X,monotoneX:a.n,natural:a.E};function pointsToPath(e,r){if(!e.length)return"";let t=r?l[r]:a.l;return a.Z().x(e=>e.x).y(e=>e.y).curve(t)(e)||""}var Line_Line=function Line({id:e,points:r,strokeColor:t="black",strokeWidth:a=1,strokeOpacity:l,opacity:c,className:d,curveType:u="linear",startCap:m="none",endCap:h="none",capSize:g,tooltipContent:y,isTooltipActive:x,tooltipStyle:f={},onClick:v,onContextMenu:k,onDoubleClick:T,onMouseDown:C,onMouseUp:S,onMouseEnter:b,onMouseLeave:j,onMouseMove:w,onMouseOver:W,onMouseOut:z,onFocus:L,onBlur:_}){let[M,A]=(0,s.useState)(null),E=`line-${(0,s.useId)().replace(/:/g,"")}`,R={startCap:m,endCap:h,capSize:g,strokeWidth:a},O=p.u(R,"startCap"),P=p.u(R,"endCap"),N=r.length>1&&O?`${E}-${m}`:void 0,$=r.length>1&&P?`${E}-${h}`:void 0,I={color:t,opacity:l};return(0,o.jsxs)(o.Fragment,{children:[(N||$)&&(0,o.jsxs)("defs",{children:[N&&(0,o.jsx)(LineMarker,{id:N,cap:m,size:O,...I}),$&&$!==N&&(0,o.jsx)(LineMarker,{id:$,cap:h,size:P,...I})]}),(0,o.jsx)(i.A,{as:"path",id:e,ref:A,className:d,d:pointsToPath(r,u),markerStart:N?`url(#${N})`:void 0,markerEnd:$?`url(#${$})`:void 0,fill:"none",stroke:t,strokeWidth:a,strokeOpacity:l,opacity:c,onClick:v,onContextMenu:k,onDoubleClick:T,onMouseDown:C,onMouseUp:S,onMouseEnter:b,onMouseLeave:j,onMouseMove:w,onMouseOver:W,onMouseOut:z,onFocus:L,onBlur:_}),null!=y&&!1!==y&&(0,o.jsx)(n.m,{active:x,anchor:M,tooltipStyle:f,children:y})]})}},"./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"(e,r,t){function withOccurrenceKeys(e,r){let t=new Map;return e.map(e=>{let o=r(e),s=t.get(o)??0;return t.set(o,s+1),{value:e,key:`${s}:${o}`}})}t.d(r,{},{w:withOccurrenceKeys})},"./src/stories/index.ts"(e,r,t){t.d(r,{r:()=>StoryActions,E:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:t}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),r.map((e,r)=>(0,o.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}let s={control:"radio",options:["none","circle","arrow"]},a={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...s,name:"Section cap"},endCap:{...s,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);