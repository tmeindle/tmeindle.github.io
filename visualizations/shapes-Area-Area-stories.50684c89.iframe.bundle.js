"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["y"],{"./src/shapes/Area/Area.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>c,CardinalCurve:()=>m,CustomCSS:()=>h,Interactive:()=>f,SteppedArea:()=>u,WithCurvedLine:()=>d,WithCustomTooltip:()=>v,WithTooltip:()=>g,__namedExportsOrder:()=>x,default:()=>p});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("storybook/actions"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),l=r("./src/shapes/Area/index.ts");let createSampleData=(e,t)=>{let r=[],o=[];for(let s=0;s<=10;s++){let a=s/10*e,l=Math.min(Math.max(.3*t+.2*t*Math.sin(.5*s),0),t),i=Math.min(Math.max(.7*t+.1*t*Math.cos(.5*s),0),t);r.push({x:a,y:l}),o.push({x:a,y:i})}return{top:r,bottom:o}};function Template(e){let{topLinePoints:t=[],bottomLinePoints:r=[]}=e,{top:s,bottom:a}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsx)("svg",{width:600,height:300,children:(0,o.jsx)(l.A,{...e,topLinePoints:s,bottomLinePoints:a})})}var i=r("./src/stories/index.ts"),n=r("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts");function InteractiveTemplate(e){let{topLinePoints:t=[],bottomLinePoints:r=[],onClick:s}=e,{top:a,bottom:p}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:600,height:300,role:"img","aria-label":"Area between two sampled boundaries",children:[(0,o.jsx)("desc",{children:"The filled region joins the two boundaries whose coordinates are listed below."}),(0,o.jsx)(l.A,{...e,topLinePoints:a,bottomLinePoints:p})]}),(0,o.jsx)(i.r,{label:"Area actions",items:["Select area"],onSelect:(e,t)=>s?.(t)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("details",{children:[(0,o.jsx)("summary",{children:"Area boundary coordinates in SVG drawing units"}),(0,o.jsxs)("table",{children:[(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,o.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,o.jsx)("tbody",{children:n.w(a,({x:e,y:t})=>`${e}:${t}`).map(({value:e,key:t},r)=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y}),(0,o.jsx)("td",{children:p[r]?.y??0})]},t))})]})]})})]})}var p={title:"Shapes/Area",component:l.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let c={render:Template,args:{fillColor:"#4cc9f0",fillOpacity:.7,strokeColor:"#4361ee",strokeWidth:1,opacity:1}},d={render:Template,args:{fillColor:"#f72585",fillOpacity:.5,strokeColor:"#b5179e",strokeWidth:2,curve:a.q}},u={render:Template,args:{fillColor:"#b9fbc0",fillOpacity:.6,strokeColor:"#2d6a4f",strokeWidth:1,curve:a.U}},m={render:Template,args:{fillColor:"#ffd60a",fillOpacity:.8,strokeColor:"#ff6f00",strokeWidth:2,curve:a.y}},h={render:Template,args:{fillColor:"#00b4d8",fillOpacity:.6,strokeColor:"#03045e",strokeWidth:1,className:"customShadow-fY7KmgacQg"}},f={render:InteractiveTemplate,args:{fillColor:"#8338ec",fillOpacity:.7,onClick:(0,s.action)("Area clicked")}},g={render:Template,args:{fillColor:"#8338ec",fillOpacity:.7,tooltipContent:"This is an area chart",isTooltipActive:!0}},v={render:Template,args:{fillColor:"#f15bb5",fillOpacity:.6,strokeColor:"#9b5de5",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Area Chart"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Area"}),(0,o.jsx)("li",{children:"Fill: #f15bb5 (60% opacity)"}),(0,o.jsx)("li",{children:"Points: Sample data"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},x=["Basic","WithCurvedLine","SteppedArea","CardinalCurve","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#4cc9f0',
    fillOpacity: 0.7,
    strokeColor: '#4361ee',
    strokeWidth: 1,
    opacity: 1,
  },
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#f72585',
    fillOpacity: 0.5,
    strokeColor: '#b5179e',
    strokeWidth: 2,
    curve: curveBasis,
  },
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#b9fbc0',
    fillOpacity: 0.6,
    strokeColor: '#2d6a4f',
    strokeWidth: 1,
    curve: curveStepAfter,
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#ffd60a',
    fillOpacity: 0.8,
    strokeColor: '#ff6f00',
    strokeWidth: 2,
    curve: curveCardinal,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#00b4d8',
    fillOpacity: 0.6,
    strokeColor: '#03045e',
    strokeWidth: 1,
    className: styles.customShadow,
  },
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    fillColor: '#8338ec',
    fillOpacity: 0.7,
    onClick: action('Area clicked'),
  },
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: '#8338ec',
    fillOpacity: 0.7,
    tooltipContent: 'This is an area chart',
    isTooltipActive: true,
  },
}`,...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,r){r.d(t,{z:()=>n});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),l=r("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:r="menu",anchor:n=null,active:p=!1,overlayHostId:c,overlayId:d="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:f,container:g="div",forwardedRef:v}=e,{placement:x="bottom-start",fadeTime:y,fadeIn:C=!0,fadeOut:b=!0,skidding:j=0,offset:k=0,zIndex:S=0,padding:T,backgroundColor:w,borderRadius:A,borderColor:_,borderWidth:O,boxShadow:z,opacity:W,maxWidth:M,maxHeight:E,arrowSize:P}=u??{},L=null!=m&&!1!==m,R=p&&null!==n&&L,{createTarget:N,destroyTarget:V}=((e,t)=>{let[r,o]=(0,s.useState)(null),a=(0,s.useRef)(null),l=(0,s.useRef)(null),i=(0,s.useCallback)(()=>{l.current?.remove(),l.current=null,a.current?.childNodes.length===0&&a.current.remove(),a.current=null,o(null)},[]),n=(0,s.useCallback)((r=0)=>{let s;if(l.current)return l.current.style.zIndex=String(r),l.current;let i=t&&document.getElementById(t)||document.body,n=Array.from(i.querySelectorAll("[id]")).find(t=>t.id===e),p=n??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);n||i.appendChild(p);let c=document.createElement("div");return Object.assign(c.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:r}),p.appendChild(c),a.current=p,l.current=c,o(p),c},[t,e]);return(0,s.useEffect)(()=>i,[i,t,e]),{createTarget:n,destroyTarget:i,overlayElement:r}})(d,c),[F,I]=(0,s.useState)(null),[K,$]=(0,s.useState)(null),B=(0,s.useRef)(null),D=(0,s.useRef)(null),H=(0,s.useCallback)(e=>{if($(e),"function"==typeof v)if(null===e&&D.current){let e=D.current;D.current=null,e()}else{let t=v(e);D.current="function"==typeof t?t:null}else v&&(v.current=e)},[v]),[q,U]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:Y,offsetValue:G,fadeTimeValue:Q,arrowSizeValue:X}=q;(0,s.useLayoutEffect)(()=>{K?.toggleAttribute("inert",!R)},[K,R]),(0,s.useEffect)(()=>{if(R)return void I(N(S));if(!F)return;let release=()=>{V(),I(null)},e=!p&&n&&L&&b?Q:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[R,p,n,L,F,N,V,S,b,Q]),(0,s.useEffect)(()=>()=>{V(),I(null)},[N,V]);let J=(0,s.useMemo)(()=>({placement:x,modifiers:[{name:"offset",options:{offset:[Y,G]}}]}),[x,Y,G]);return((0,s.useEffect)(()=>{if(!K||!n)return;let e=(0,l.n)(n,K,J);return B.current=e,()=>{e.destroy(),B.current===e&&(B.current=null)}},[n,K]),(0,s.useEffect)(()=>{let e=B.current;e&&(e.setOptions(J).catch(()=>{}),e.forceUpdate())},[J,m,n,K]),(0,s.useEffect)(()=>{if(!K)return;let e=window.getComputedStyle(K),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");U({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[K,P,t,y,k,j]),F&&L)?(0,a.createPortal)((0,o.jsxs)(g,{ref:H,role:r,"aria-hidden":!R||void 0,onMouseEnter:h,onMouseLeave:f,style:{"--viz-popup-background":w,"--viz-popup-opacity":W,"--viz-popup-fade-time":y,"--viz-popup-border-radius":A,"--viz-popup-border-color":_,"--viz-popup-border-width":O,"--viz-popup-box-shadow":z,"--viz-popup-padding":T,"--viz-popup-offset":k,"--viz-popup-skidding":j,"--viz-popup-max-width":M,"--viz-popup-max-height":E,"--viz-popup-arrow-size":P},className:i.A("popup-qWovGzUOlE",R&&"visible-WCevOO_cPD",C&&"fadeIn-hbsbn8HSay",b&&"fadeOut-rgsmh1sPYw",t),children:[X>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,m]}),F):null}let n=(0,s.forwardRef)((e,t)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}));n.displayName="Popup"},"./src/components/SvgShape/index.ts"(e,t,r){r.d(t,{A:()=>a});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var a=(0,o.forwardRef)(function SvgShape({as:e="path",className:t,style:r,fill:a,fillOpacity:l,stroke:i,strokeWidth:n,strokeDasharray:p,strokeOpacity:c,opacity:d,pointerEvents:u,cursor:m,transform:h,transformOrigin:f,transition:g,shapeRendering:v,fontFamily:x,fontSize:y,fontWeight:C,textDecoration:b,textAnchor:j,dominantBaseline:k,letterSpacing:S,wordSpacing:T,textTransform:w,fontStyle:A,direction:_,textShadow:O,writingMode:z,userSelect:W,textRendering:M,...E},P){return(0,o.createElement)(e,{ref:P,className:s.A("path-WqVvsGx5K8",t),style:{"--svg-shape-fill":a,"--svg-shape-fill-opacity":l,"--svg-shape-stroke":i,"--svg-shape-stroke-width":n,"--svg-shape-stroke-opacity":c,"--svg-shape-stroke-dasharray":p,"--svg-shape-opacity":d,"--svg-shape-pointer-events":u,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":f,"--svg-shape-transition":g,"--svg-shape-rendering":v,"--svg-shape-font-family":x,"--svg-shape-font-size":toCssLength(y),"--svg-shape-font-weight":C,"--svg-shape-text-decoration":b,"--svg-shape-text-anchor":j,"--svg-shape-dominant-baseline":k,"--svg-shape-letter-spacing":toCssLength(S),"--svg-shape-word-spacing":toCssLength(T),"--svg-shape-text-transform":w,"--svg-shape-font-style":A,"--svg-shape-direction":_,"--svg-shape-text-shadow":O,"--svg-shape-writing-mode":z,"--svg-shape-user-select":W,"--svg-shape-text-rendering":M,...r},...E})})},"./src/components/Tooltip/index.ts"(e,t,r){r.d(t,{m:()=>i,A:()=>n});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=r("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:r,overlayId:i="tooltip-overlay",children:n,forwardedRef:p,active:c,anchor:d=null,onMouseEnter:u,onMouseLeave:m,...h}=e,f=null!=n&&!1!==n,g=!!(c&&d&&f),[v,x]=(0,s.useState)({anchor:d,hasContent:f,isAnchorActive:g,isHoveringTooltip:!1,isTransferringPointer:g}),y=v.anchor===d&&v.hasContent===f;y&&v.isAnchorActive===g||x({anchor:d,hasContent:f,isAnchorActive:g,isHoveringTooltip:y&&v.isHoveringTooltip,isTransferringPointer:g||y&&v.isTransferringPointer});let{isHoveringTooltip:C,isTransferringPointer:b}=v;(0,s.useEffect)(()=>{if(g||!b)return;let e=setTimeout(()=>x(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[g,b]);let j=null!==d&&f&&(c||C||b),k={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...r};return(0,o.jsx)(l.z,{...h,ref:p,className:a.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:i,popupStyle:k,active:j,anchor:d,onMouseEnter:e=>{x(e=>({...e,isHoveringTooltip:!0})),u?.(e)},onMouseLeave:e=>{x(e=>({...e,isHoveringTooltip:!1})),m?.(e)},children:n})}let i=(0,s.forwardRef)((e,t)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));i.displayName="Tooltip";var n=i},"./src/shapes/Area/index.ts"(e,t,r){r.d(t,{A:()=>Area_Area});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,r=a.l){return e.length&&t.length&&a.W().x(e=>e.x).y0((e,r)=>t[r]?.y??0).y1(e=>e.y).curve(r)(e)||""}var l=r("./src/components/SvgShape/index.ts"),i=r("./src/components/Tooltip/index.ts"),Area_Area=function Area({id:e,topLinePoints:t=[],bottomLinePoints:r=[],curve:n=a.l,fillColor:p="steelblue",fillOpacity:c=1,strokeColor:d="none",strokeWidth:u=0,strokeOpacity:m=1,opacity:h=1,className:f,tooltipContent:g,isTooltipActive:v,tooltipStyle:x={},onClick:y,onContextMenu:C,onDoubleClick:b,onMouseDown:j,onMouseUp:k,onMouseEnter:S,onMouseLeave:T,onMouseMove:w,onMouseOver:A,onMouseOut:_,onFocus:O,onBlur:z}){let[W,M]=(0,s.useState)(null),E=createAreaPath(t,r,n);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(l.A,{id:e,ref:M,className:f,d:E,fill:p,fillOpacity:c,stroke:d,strokeWidth:u,strokeOpacity:m,opacity:h,onClick:y,onContextMenu:C,onDoubleClick:b,onMouseDown:j,onMouseUp:k,onMouseEnter:S,onMouseLeave:T,onMouseMove:w,onMouseOver:A,onMouseOut:_,onFocus:O,onBlur:z}),null!=g&&!1!==g&&(0,o.jsx)(i.m,{active:v,anchor:W,tooltipStyle:x,children:g})]})}},"./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts"(e,t,r){function withOccurrenceKeys(e,t){let r=new Map;return e.map(e=>{let o=t(e),s=r.get(o)??0;return r.set(o,s+1),{value:e,key:`${s}:${o}`}})}r.d(t,{},{w:withOccurrenceKeys})},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions,E:()=>a});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let s={control:"radio",options:["none","circle","arrow"]},a={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...s,name:"Section cap"},endCap:{...s,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);