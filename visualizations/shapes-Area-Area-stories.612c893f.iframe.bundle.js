"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["y"],{"./src/shapes/Area/Area.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>n,CardinalCurve:()=>c,CustomCSS:()=>u,Interactive:()=>m,SteppedArea:()=>p,WithCurvedLine:()=>d,WithCustomTooltip:()=>f,WithTooltip:()=>h,__namedExportsOrder:()=>g,default:()=>i});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./src/shapes/Area/index.ts"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");let createSampleData=(e,t)=>{let r=[],o=[];for(let s=0;s<=10;s++){let a=s/10*e,l=Math.min(Math.max(.3*t+.2*t*Math.sin(.5*s),0),t),i=Math.min(Math.max(.7*t+.1*t*Math.cos(.5*s),0),t);r.push({x:a,y:l}),o.push({x:a,y:i})}return{top:r,bottom:o}},Template=e=>{let{topLinePoints:t=[],bottomLinePoints:r=[]}=e,{top:a,bottom:l}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsx)("svg",{width:600,height:300,children:(0,o.jsx)(s.A,{...e,topLinePoints:a,bottomLinePoints:l})})};var l=r("./src/stories/index.ts");function InteractiveTemplate(e){let{topLinePoints:t=[],bottomLinePoints:r=[]}=e,{top:a,bottom:i}=0===t.length||0===r.length?createSampleData(600,300):{top:t,bottom:r};return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:600,height:300,role:"img","aria-label":"Area between two sampled boundaries",children:[(0,o.jsx)("desc",{children:"The filled region joins the two boundaries whose coordinates are listed below."}),(0,o.jsx)(s.A,{...e,topLinePoints:a,bottomLinePoints:i})]}),(0,o.jsx)(l.r,{label:"Area actions",items:["Select area"],onSelect:(t,r)=>e.onClick?.(r)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("details",{children:[(0,o.jsx)("summary",{children:"Area boundary coordinates in SVG drawing units"}),(0,o.jsxs)("table",{children:[(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"First boundary Y"}),(0,o.jsx)("th",{scope:"col",children:"Second boundary Y"})]})}),(0,o.jsx)("tbody",{children:a.map((e,t)=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y}),(0,o.jsx)("td",{children:i[t]?.y??0})]},t))})]})]})})]})}var i={title:"Shapes/Area",component:s.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let n={render:Template,args:{fillColor:"#4cc9f0",fillOpacity:.7,strokeColor:"#4361ee",strokeWidth:1,opacity:1}},d={render:Template,args:{fillColor:"#f72585",fillOpacity:.5,strokeColor:"#b5179e",strokeWidth:2,curve:a.q}},p={render:Template,args:{fillColor:"#b9fbc0",fillOpacity:.6,strokeColor:"#2d6a4f",strokeWidth:1,curve:a.U}},c={render:Template,args:{fillColor:"#ffd60a",fillOpacity:.8,strokeColor:"#ff6f00",strokeWidth:2,curve:a.y}},u={render:Template,args:{fillColor:"#00b4d8",fillOpacity:.6,strokeColor:"#03045e",strokeWidth:1,className:"customShadow-fY7KmgacQg"}},m={render:InteractiveTemplate,args:{fillColor:"#8338ec",fillOpacity:.7,onClick:()=>alert("Area clicked!")}},h={render:Template,args:{fillColor:"#8338ec",fillOpacity:.7,tooltipContent:"This is an area chart",isTooltipActive:!0}},f={render:Template,args:{fillColor:"#f15bb5",fillOpacity:.6,strokeColor:"#9b5de5",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Area Chart"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Area"}),(0,o.jsx)("li",{children:"Fill: #f15bb5 (60% opacity)"}),(0,o.jsx)("li",{children:"Points: Sample data"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},g=["Basic","WithCurvedLine","SteppedArea","CardinalCurve","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#4cc9f0",
    fillOpacity: 0.7,
    strokeColor: "#4361ee",
    strokeWidth: 1,
    opacity: 1,
  },
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#f72585",
    fillOpacity: 0.5,
    strokeColor: "#b5179e",
    strokeWidth: 2,
    curve: curveBasis,
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#b9fbc0",
    fillOpacity: 0.6,
    strokeColor: "#2d6a4f",
    strokeWidth: 1,
    curve: curveStepAfter,
  },
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#ffd60a",
    fillOpacity: 0.8,
    strokeColor: "#ff6f00",
    strokeWidth: 2,
    curve: curveCardinal,
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#00b4d8",
    fillOpacity: 0.6,
    strokeColor: "#03045e",
    strokeWidth: 1,
    className: styles.customShadow,
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    fillColor: "#8338ec",
    fillOpacity: 0.7,
    onClick: () => alert("Area clicked!"),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#8338ec",
    fillOpacity: 0.7,
    tooltipContent: "This is an area chart",
    isTooltipActive: true,
  },
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    fillColor: "#f15bb5",
    fillOpacity: 0.6,
    strokeColor: "#9b5de5",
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
}`,...f.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,r){r.d(t,{z:()=>n});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),l=r("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:r="menu",anchor:n=null,active:d=!1,overlayHostId:p,overlayId:c="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:f,container:g="div",forwardedRef:v}=e,{placement:x="bottom-start",fadeTime:y,fadeIn:C=!0,fadeOut:b=!0,skidding:j=0,offset:k=0,zIndex:S=0,padding:T,backgroundColor:A,borderRadius:w,borderColor:_,borderWidth:O,boxShadow:z,opacity:W,maxWidth:M,maxHeight:E,arrowSize:P}=u??{},R=null!=m&&!1!==m,L=d&&null!==n&&R,{createTarget:F,destroyTarget:I}=((e,t)=>{let[r,o]=(0,s.useState)(null),a=(0,s.useRef)(null),l=(0,s.useRef)(null),i=(0,s.useCallback)(()=>{l.current?.remove(),l.current=null,a.current?.childNodes.length===0&&a.current.remove(),a.current=null,o(null)},[]),n=(0,s.useCallback)((r=0)=>{let s;if(l.current)return l.current.style.zIndex=String(r),l.current;let i=t&&document.getElementById(t)||document.body,n=Array.from(i.querySelectorAll("[id]")).find(t=>t.id===e),d=n??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);n||i.appendChild(d);let p=document.createElement("div");return Object.assign(p.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:r}),d.appendChild(p),a.current=d,l.current=p,o(d),p},[t,e]);return(0,s.useEffect)(()=>i,[i,t,e]),{createTarget:n,destroyTarget:i,overlayElement:r}})(c,p),[V,N]=(0,s.useState)(null),[B,D]=(0,s.useState)(null),q=(0,s.useRef)(null),U=(0,s.useRef)(null),Y=(0,s.useCallback)(e=>{if(D(e),"function"==typeof v)if(null===e&&U.current){let e=U.current;U.current=null,e()}else{let t=v(e);U.current="function"==typeof t?t:null}else v&&(v.current=e)},[v]),[{skiddingValue:G,offsetValue:$,fadeTimeValue:K,arrowSizeValue:Q},H]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,s.useEffect)(()=>{if(L)return void N(F(S));if(!V)return;let release=()=>{I(),N(null)},e=!d&&n&&R&&b?K:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[L,d,n,R,V,F,I,S,b,K]),(0,s.useEffect)(()=>()=>{I(),N(null)},[F,I]);let X=(0,s.useMemo)(()=>({placement:x,modifiers:[{name:"offset",options:{offset:[G,$]}}]}),[x,G,$]);return((0,s.useEffect)(()=>{if(!B||!n)return;let e=(0,l.n)(n,B,X);return q.current=e,()=>{e.destroy(),q.current===e&&(q.current=null)}},[n,B]),(0,s.useEffect)(()=>{let e=q.current;e&&(e.setOptions(X).catch(()=>{}),e.forceUpdate())},[X,m,n,B]),(0,s.useEffect)(()=>{if(!B)return;let e=window.getComputedStyle(B),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");H({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[B,P,t,y,k,j]),V&&R)?(0,a.createPortal)((0,o.jsxs)(g,{ref:Y,role:r,"aria-hidden":!L||void 0,inert:!L,onMouseEnter:h,onMouseLeave:f,style:{"--viz-popup-background":A,"--viz-popup-opacity":W,"--viz-popup-fade-time":y,"--viz-popup-border-radius":w,"--viz-popup-border-color":_,"--viz-popup-border-width":O,"--viz-popup-box-shadow":z,"--viz-popup-padding":T,"--viz-popup-offset":k,"--viz-popup-skidding":j,"--viz-popup-max-width":M,"--viz-popup-max-height":E,"--viz-popup-arrow-size":P},className:i.A("popup-qWovGzUOlE",L&&"visible-WCevOO_cPD",C&&"fadeIn-hbsbn8HSay",b&&"fadeOut-rgsmh1sPYw",t),children:[Q>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,m]}),V):null}let n=(0,s.forwardRef)((e,t)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}))},"./src/components/SvgShape/index.ts"(e,t,r){r.d(t,{A:()=>a});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var a=(0,o.forwardRef)(function SvgShape({as:e="path",className:t,style:r,fill:a,fillOpacity:l,stroke:i,strokeWidth:n,strokeDasharray:d,strokeOpacity:p,opacity:c,pointerEvents:u,cursor:m,transform:h,transformOrigin:f,transition:g,shapeRendering:v,fontFamily:x,fontSize:y,fontWeight:C,textDecoration:b,textAnchor:j,dominantBaseline:k,letterSpacing:S,wordSpacing:T,textTransform:A,fontStyle:w,direction:_,textShadow:O,writingMode:z,userSelect:W,textRendering:M,...E},P){return(0,o.createElement)(e,{ref:P,className:s.A("path-WqVvsGx5K8",t),style:{"--svg-shape-fill":a,"--svg-shape-fill-opacity":l,"--svg-shape-stroke":i,"--svg-shape-stroke-width":n,"--svg-shape-stroke-opacity":p,"--svg-shape-stroke-dasharray":d,"--svg-shape-opacity":c,"--svg-shape-pointer-events":u,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":f,"--svg-shape-transition":g,"--svg-shape-rendering":v,"--svg-shape-font-family":x,"--svg-shape-font-size":toCssLength(y),"--svg-shape-font-weight":C,"--svg-shape-text-decoration":b,"--svg-shape-text-anchor":j,"--svg-shape-dominant-baseline":k,"--svg-shape-letter-spacing":toCssLength(S),"--svg-shape-word-spacing":toCssLength(T),"--svg-shape-text-transform":A,"--svg-shape-font-style":w,"--svg-shape-direction":_,"--svg-shape-text-shadow":O,"--svg-shape-writing-mode":z,"--svg-shape-user-select":W,"--svg-shape-text-rendering":M,...r},...E})})},"./src/components/Tooltip/index.ts"(e,t,r){r.d(t,{m:()=>i,A:()=>n});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./src/components/Popup/index.ts"),l=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:r,overlayId:i="tooltip-overlay",children:n,forwardedRef:d,active:p,anchor:c=null,onMouseEnter:u,onMouseLeave:m,...h}=e,[f,g]=(0,s.useState)(!1),[v,x]=(0,s.useState)(!1),y=null!=n&&!1!==n;(0,s.useEffect)(()=>{g(!1),x(!1)},[c,y]),(0,s.useEffect)(()=>{if(!c||!y)return void x(!1);if(p)return void x(!0);let e=setTimeout(()=>x(!1),100);return()=>clearTimeout(e)},[p,c,y]);let C=null!==c&&y&&(p||f||v),b={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...r};return(0,o.jsx)(a.z,{...h,ref:d,className:l.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:i,popupStyle:b,active:C,anchor:c,onMouseEnter:e=>{g(!0),u?.(e)},onMouseLeave:e=>{g(!1),m?.(e)},children:n})}let i=(0,s.forwardRef)((e,t)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));var n=i},"./src/shapes/Area/index.ts"(e,t,r){r.d(t,{A:()=>Area_Area});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=r("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs");function createAreaPath(e,t,r=a.l){return e.length&&t.length&&a.W().x(e=>e.x).y0((e,r)=>t[r]?.y??0).y1(e=>e.y).curve(r)(e)||""}var l=r("./src/components/SvgShape/index.ts"),i=r("./src/components/Tooltip/index.ts"),Area_Area=({id:e,topLinePoints:t=[],bottomLinePoints:r=[],curve:n=a.l,fillColor:d="steelblue",fillOpacity:p=1,strokeColor:c="none",strokeWidth:u=0,strokeOpacity:m=1,opacity:h=1,className:f,tooltipContent:g,isTooltipActive:v,tooltipStyle:x={},onClick:y,onContextMenu:C,onDoubleClick:b,onMouseDown:j,onMouseUp:k,onMouseEnter:S,onMouseLeave:T,onMouseMove:A,onMouseOver:w,onMouseOut:_,onFocus:O,onBlur:z})=>{let[W,M]=(0,s.useState)(null),E=createAreaPath(t,r,n);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(l.A,{id:e,ref:M,className:f,d:E,fill:d,fillOpacity:p,stroke:c,strokeWidth:u,strokeOpacity:m,opacity:h,onClick:y,onContextMenu:C,onDoubleClick:b,onMouseDown:j,onMouseUp:k,onMouseEnter:S,onMouseLeave:T,onMouseMove:A,onMouseOver:w,onMouseOut:_,onFocus:O,onBlur:z}),null!=g&&!1!==g&&(0,o.jsx)(i.m,{active:v,anchor:W,tooltipStyle:x,children:g})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}}}]);