"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["r9"],{"./src/shapes/Line/Line.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>l,Basis:()=>h,Cardinal:()=>x,CatmullRom:()=>g,CustomCSS:()=>c,Dashed:()=>d,Interactive:()=>u,Linear:()=>m,MonotoneX:()=>y,Natural:()=>v,Polyline:()=>p,Step:()=>f,WithCustomTooltip:()=>T,WithTooltip:()=>k,__namedExportsOrder:()=>C,default:()=>i});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./src/shapes/Line/index.ts");let Template=e=>(0,o.jsx)("svg",{width:200,height:120,children:(0,o.jsx)(s.A,{...e})});var a=t("./src/stories/index.ts");function InteractiveTemplate(e){return(0,o.jsxs)("figure",{children:[(0,o.jsxs)("svg",{width:200,height:120,role:"img","aria-label":"Line connecting X and Y samples",children:[(0,o.jsx)("desc",{children:"The line connects the coordinates listed below in sample order."}),(0,o.jsx)(s.A,{...e})]}),(0,o.jsx)(a.r,{label:"Line actions",items:["Select line"],onSelect:(r,t)=>e.onClick?.(t)}),(0,o.jsx)("figcaption",{children:(0,o.jsxs)("table",{children:[(0,o.jsx)("caption",{children:"Line sample coordinates in SVG drawing units"}),(0,o.jsx)("thead",{children:(0,o.jsxs)("tr",{children:[(0,o.jsx)("th",{scope:"col",children:"X"}),(0,o.jsx)("th",{scope:"col",children:"Y"})]})}),(0,o.jsx)("tbody",{children:e.points.map((e,r)=>(0,o.jsxs)("tr",{children:[(0,o.jsx)("td",{children:e.x}),(0,o.jsx)("td",{children:e.y})]},r))})]})})]})}let n=[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}];var i={title:"Shapes/Line",component:s.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let l={render:Template,args:{points:[{x:10,y:10},{x:190,y:10},{x:190,y:110},{x:10,y:110},{x:10,y:10}],strokeColor:"#4361ee",strokeWidth:3,opacity:1}},p={render:Template,args:{points:[{x:20,y:100},{x:60,y:20},{x:100,y:100},{x:140,y:20},{x:180,y:100}],strokeColor:"#f72585",strokeWidth:4,opacity:.8}},d={render:Template,args:{points:[{x:20,y:60},{x:180,y:60}],strokeColor:"#00b4d8",strokeWidth:5,className:"dashed-DcUgOMGXB4",opacity:1}},c={render:Template,args:{points:[{x:20,y:20},{x:180,y:100}],strokeColor:"#ffd60a",strokeWidth:6,className:"dropShadow-tpclaiF8Mk",opacity:.9}},u={render:InteractiveTemplate,args:{points:[{x:30,y:30},{x:170,y:90}],strokeColor:"#b5179e",strokeWidth:4,onClick:()=>alert("Line clicked!")}},m={render:Template,args:{points:n,curveType:"linear",strokeColor:"#4361ee",strokeWidth:3,opacity:1}},h={render:Template,args:{points:n,curveType:"basis",strokeColor:"#f72585",strokeWidth:4,opacity:.8}},f={render:Template,args:{points:n,curveType:"step",strokeColor:"#00b4d8",strokeWidth:5,opacity:1}},x={render:Template,args:{points:n,curveType:"cardinal",strokeColor:"#ffd60a",strokeWidth:6,opacity:.9}},g={render:Template,args:{points:n,curveType:"catmullRom",strokeColor:"#b5179e",strokeWidth:4,opacity:1}},y={render:Template,args:{points:n,curveType:"monotoneX",strokeColor:"#2d6a4f",strokeWidth:4,opacity:1}},v={render:Template,args:{points:n,curveType:"natural",strokeColor:"#ff6f00",strokeWidth:4,opacity:1}},k={render:Template,args:{points:n,curveType:"linear",strokeColor:"#8338ec",strokeWidth:3,tooltipContent:"This is a line chart",isTooltipActive:!0}},T={render:Template,args:{points:n,curveType:"cardinal",strokeColor:"#f15bb5",strokeWidth:4,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Line Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Type: Cardinal curve"}),(0,o.jsx)("li",{children:"Points: 5"}),(0,o.jsx)("li",{children:"Stroke: #f15bb5 (4px)"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"bottom",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},C=["Basic","Polyline","Dashed","CustomCSS","Interactive","Linear","Basis","Step","Cardinal","CatmullRom","MonotoneX","Natural","WithTooltip","WithCustomTooltip"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 10, y: 10 },
      { x: 190, y: 10 },
      { x: 190, y: 110 },
      { x: 10, y: 110 },
      { x: 10, y: 10 },
    ],
    strokeColor: "#4361ee",
    strokeWidth: 3,
    opacity: 1,
  },
}`,...l.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 100 },
      { x: 60, y: 20 },
      { x: 100, y: 100 },
      { x: 140, y: 20 },
      { x: 180, y: 100 },
    ],
    strokeColor: "#f72585",
    strokeWidth: 4,
    opacity: 0.8,
  },
}`,...p.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 60 },
      { x: 180, y: 60 },
    ],
    strokeColor: "#00b4d8",
    strokeWidth: 5,
    className: styles.dashed,
    opacity: 1,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points: [
      { x: 20, y: 20 },
      { x: 180, y: 100 },
    ],
    strokeColor: "#ffd60a",
    strokeWidth: 6,
    className: styles.dropShadow,
    opacity: 0.9,
  },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: InteractiveTemplate,
  args: {
    points: [
      { x: 30, y: 30 },
      { x: 170, y: 90 },
    ],
    strokeColor: "#b5179e",
    strokeWidth: 4,
    onClick: () => alert("Line clicked!"),
  },
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "linear",
    strokeColor: "#4361ee",
    strokeWidth: 3,
    opacity: 1,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "basis",
    strokeColor: "#f72585",
    strokeWidth: 4,
    opacity: 0.8,
  },
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "step",
    strokeColor: "#00b4d8",
    strokeWidth: 5,
    opacity: 1,
  },
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "cardinal",
    strokeColor: "#ffd60a",
    strokeWidth: 6,
    opacity: 0.9,
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "catmullRom",
    strokeColor: "#b5179e",
    strokeWidth: 4,
    opacity: 1,
  },
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "monotoneX",
    strokeColor: "#2d6a4f",
    strokeWidth: 4,
    opacity: 1,
  },
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "natural",
    strokeColor: "#ff6f00",
    strokeWidth: 4,
    opacity: 1,
  },
}`,...v.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "linear",
    strokeColor: "#8338ec",
    strokeWidth: 3,
    tooltipContent: "This is a line chart",
    isTooltipActive: true,
  },
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    points,
    curveType: "cardinal",
    strokeColor: "#f15bb5",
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
}`,...T.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),n=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),i=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:l=null,active:p=!1,overlayHostId:d,overlayId:c="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:f,container:x="div",forwardedRef:g}=e,{placement:y="bottom-start",fadeTime:v,fadeIn:k=!0,fadeOut:T=!0,skidding:C=0,offset:j=0,zIndex:b=0,padding:S,backgroundColor:W,borderRadius:_,borderColor:w,borderWidth:z,boxShadow:L,opacity:E,maxWidth:R,maxHeight:A,arrowSize:M}=u??{},P=null!=m&&!1!==m,N=p&&null!==l&&P,{createTarget:O,destroyTarget:I}=((e,r)=>{let[t,o]=(0,s.useState)(null),a=(0,s.useRef)(null),n=(0,s.useRef)(null),i=(0,s.useCallback)(()=>{n.current?.remove(),n.current=null,a.current?.childNodes.length===0&&a.current.remove(),a.current=null,o(null)},[]),l=(0,s.useCallback)((t=0)=>{let s;if(n.current)return n.current.style.zIndex=String(t),n.current;let i=r&&document.getElementById(r)||document.body,l=Array.from(i.querySelectorAll("[id]")).find(r=>r.id===e),p=l??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);l||i.appendChild(p);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),p.appendChild(d),a.current=p,n.current=d,o(p),d},[r,e]);return(0,s.useEffect)(()=>i,[i,r,e]),{createTarget:l,destroyTarget:i,overlayElement:t}})(c,d),[V,X]=(0,s.useState)(null),[B,F]=(0,s.useState)(null),D=(0,s.useRef)(null),q=(0,s.useRef)(null),G=(0,s.useCallback)(e=>{if(F(e),"function"==typeof g)if(null===e&&q.current){let e=q.current;q.current=null,e()}else{let r=g(e);q.current="function"==typeof r?r:null}else g&&(g.current=e)},[g]),[{skiddingValue:U,offsetValue:Y,fadeTimeValue:$,arrowSizeValue:H},K]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,s.useEffect)(()=>{if(N)return void X(O(b));if(!V)return;let release=()=>{I(),X(null)},e=!p&&l&&P&&T?$:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[N,p,l,P,V,O,I,b,T,$]),(0,s.useEffect)(()=>()=>{I(),X(null)},[O,I]);let Q=(0,s.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[U,Y]}}]}),[y,U,Y]);return((0,s.useEffect)(()=>{if(!B||!l)return;let e=(0,n.n)(l,B,Q);return D.current=e,()=>{e.destroy(),D.current===e&&(D.current=null)}},[l,B]),(0,s.useEffect)(()=>{let e=D.current;e&&(e.setOptions(Q).catch(()=>{}),e.forceUpdate())},[Q,m,l,B]),(0,s.useEffect)(()=>{if(!B)return;let e=window.getComputedStyle(B),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");K({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[B,M,r,v,j,C]),V&&P)?(0,a.createPortal)((0,o.jsxs)(x,{ref:G,role:t,"aria-hidden":!N||void 0,inert:!N,onMouseEnter:h,onMouseLeave:f,style:{"--viz-popup-background":W,"--viz-popup-opacity":E,"--viz-popup-fade-time":v,"--viz-popup-border-radius":_,"--viz-popup-border-color":w,"--viz-popup-border-width":z,"--viz-popup-box-shadow":L,"--viz-popup-padding":S,"--viz-popup-offset":j,"--viz-popup-skidding":C,"--viz-popup-max-width":R,"--viz-popup-max-height":A,"--viz-popup-arrow-size":M},className:i.A("popup-qWovGzUOlE",N&&"visible-WCevOO_cPD",k&&"fadeIn-hbsbn8HSay",T&&"fadeOut-rgsmh1sPYw",r),children:[H>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,m]}),V):null}let l=(0,s.forwardRef)((e,r)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var a=(0,o.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:a,fillOpacity:n,stroke:i,strokeWidth:l,strokeDasharray:p,strokeOpacity:d,opacity:c,pointerEvents:u,cursor:m,transform:h,transformOrigin:f,transition:x,shapeRendering:g,fontFamily:y,fontSize:v,fontWeight:k,textDecoration:T,textAnchor:C,dominantBaseline:j,letterSpacing:b,wordSpacing:S,textTransform:W,fontStyle:_,direction:w,textShadow:z,writingMode:L,userSelect:E,textRendering:R,...A},M){return(0,o.createElement)(e,{ref:M,className:s.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":a,"--svg-shape-fill-opacity":n,"--svg-shape-stroke":i,"--svg-shape-stroke-width":l,"--svg-shape-stroke-opacity":d,"--svg-shape-stroke-dasharray":p,"--svg-shape-opacity":c,"--svg-shape-pointer-events":u,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":f,"--svg-shape-transition":x,"--svg-shape-rendering":g,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(v),"--svg-shape-font-weight":k,"--svg-shape-text-decoration":T,"--svg-shape-text-anchor":C,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(b),"--svg-shape-word-spacing":toCssLength(S),"--svg-shape-text-transform":W,"--svg-shape-font-style":_,"--svg-shape-direction":w,"--svg-shape-text-shadow":z,"--svg-shape-writing-mode":L,"--svg-shape-user-select":E,"--svg-shape-text-rendering":R,...t},...A})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>i,A:()=>l});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./src/components/Popup/index.ts"),n=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:i="tooltip-overlay",children:l,forwardedRef:p,active:d,anchor:c=null,onMouseEnter:u,onMouseLeave:m,...h}=e,[f,x]=(0,s.useState)(!1),[g,y]=(0,s.useState)(!1),v=null!=l&&!1!==l;(0,s.useEffect)(()=>{x(!1),y(!1)},[c,v]),(0,s.useEffect)(()=>{if(!c||!v)return void y(!1);if(d)return void y(!0);let e=setTimeout(()=>y(!1),100);return()=>clearTimeout(e)},[d,c,v]);let k=null!==c&&v&&(d||f||g),T={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,o.jsx)(a.z,{...h,ref:p,className:n.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:i,popupStyle:T,active:k,anchor:c,onMouseEnter:e=>{x(!0),u?.(e)},onMouseLeave:e=>{x(!1),m?.(e)},children:l})}let i=(0,s.forwardRef)((e,r)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));var l=i},"./src/shapes/Line/index.ts"(e,r,t){t.d(r,{A:()=>Line_Line});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),a=t("./node_modules/.pnpm/d3-shape@3.2.1/node_modules/d3-shape/dist/d3-shape.mjs"),n=t("./src/components/Tooltip/index.ts"),i=t("./src/components/SvgShape/index.ts");let l={linear:a.l,basis:a.q,step:a.G,cardinal:a.y,catmullRom:a.X,monotoneX:a.n,natural:a.E};function pointsToPath(e,r){if(!e.length)return"";let t=r?l[r]:a.l;return a.Z().x(e=>e.x).y(e=>e.y).curve(t)(e)||""}var Line_Line=({id:e,points:r,strokeColor:t="black",strokeWidth:a=1,strokeOpacity:l,opacity:p,css:d,className:c,curveType:u="linear",tooltipContent:m,isTooltipActive:h,tooltipStyle:f={},onClick:x,onContextMenu:g,onDoubleClick:y,onMouseDown:v,onMouseUp:k,onMouseEnter:T,onMouseLeave:C,onMouseMove:j,onMouseOver:b,onMouseOut:S,onFocus:W,onBlur:_})=>{let[w,z]=(0,s.useState)(null);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i.A,{as:"path",id:e,ref:z,className:c,d:pointsToPath(r,u),fill:"none",stroke:t,strokeWidth:a,strokeOpacity:l,opacity:p,onClick:x,onContextMenu:g,onDoubleClick:y,onMouseDown:v,onMouseUp:k,onMouseEnter:T,onMouseLeave:C,onMouseMove:j,onMouseOver:b,onMouseOut:S,onFocus:W,onBlur:_}),null!=m&&!1!==m&&(0,o.jsx)(n.m,{active:h,anchor:w,tooltipStyle:f,children:m})]})}},"./src/stories/index.ts"(e,r,t){t.d(r,{r:()=>StoryActions});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:t}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),r.map((e,r)=>(0,o.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}}}]);