"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["cl"],{"./src/shapes/Circle/Circle.stories.tsx"(e,t,r){r.r(t),r.d(t,{CenteredCircles:()=>d,DashedStroke:()=>a,Default:()=>l,OvalContainer:()=>c,WithCustomTooltip:()=>h,WithStroke:()=>n,WithTooltip:()=>p,__namedExportsOrder:()=>u,default:()=>s});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./src/shapes/Circle/index.ts");function Template(e){return(0,o.jsx)("svg",{width:300,height:150,children:(0,o.jsx)(i.A,{...e})})}var s={title:"Shapes/Circle",component:i.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{top:{control:{type:"number",min:0,max:500}},left:{control:{type:"number",min:0,max:500}},width:{control:{type:"number",min:0,max:500}},height:{control:{type:"number",min:0,max:500}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},strokeDasharray:{control:"text"}}};let l={args:{top:50,left:50,width:100,height:100,fillColor:"#3366CC"},render:Template},n={args:{top:50,left:50,width:100,height:100,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000000",strokeWidth:2},render:Template},a={args:{top:50,left:50,width:100,height:100,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,strokeDasharray:"4 2"},render:Template},c={args:{top:50,left:50,width:200,height:100,fillColor:"#3366CC"},render:e=>(0,o.jsxs)("svg",{width:"300",height:"150",children:[(0,o.jsx)("rect",{x:e.left,y:e.top,width:e.width,height:e.height,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,o.jsx)(i.A,{...e})]})},d={render:()=>(0,o.jsxs)("svg",{width:"480",height:"500",children:[(0,o.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:13},(e,t)=>40*t).map(e=>(0,o.jsx)("line",{x1:0,y1:e,x2:480,y2:e},`h${e}`)),Array.from({length:13},(e,t)=>40*t).map(e=>(0,o.jsx)("line",{x1:e,y1:0,x2:e,y2:500},`v${e}`))]}),(0,o.jsxs)("g",{transform:"translate(160, 420)",children:[(0,o.jsx)("rect",{x:0,y:0,width:160,height:60,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:15,cy:20,r:3,fill:"red"}),(0,o.jsx)("text",{x:25,y:25,fontSize:"12",fill:"#333",children:"Center point"}),(0,o.jsx)("rect",{x:10,y:40,width:20,height:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("text",{x:35,y:45,fontSize:"12",fill:"#333",children:"Bounding box"})]}),[{row:0,col:0,width:80,height:80,label:"Square: 80×80"},{row:0,col:1,width:120,height:80,label:"Wide: 120×80"},{row:0,col:2,width:80,height:120,label:"Tall: 80×120"}].map(e=>{let t=40+160*e.col,r=40+160*e.row,s=t+e.width/2,l=r+e.height/2;return(0,o.jsxs)("g",{children:[(0,o.jsx)("rect",{x:t,y:r,width:e.width,height:e.height,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:s,cy:l,r:3,fill:"red"}),(0,o.jsx)("text",{x:t+e.width/2,y:r-10,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label}),(0,o.jsx)(i.A,{left:t,top:r,width:e.width,height:e.height,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1})]},e.label)})]})},p={args:{top:50,left:50,width:100,height:100,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,tooltipContent:"This is a circle with radius 50px",isTooltipActive:!0},render:Template},h={args:{top:50,left:50,width:100,height:100,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000000",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Circle Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Radius: 50px"}),(0,o.jsx)("li",{children:"Fill: #3366CC (50% opacity)"}),(0,o.jsx)("li",{children:"Stroke: 2px solid black"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"top",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:Template},u=["Default","WithStroke","DashedStroke","OvalContainer","CenteredCircles","WithTooltip","WithCustomTooltip"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 100,
    height: 100,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...l.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 100,
    height: 100,
    fillColor: '#3366CC',
    fillOpacity: 0.5,
    strokeColor: '#000000',
    strokeWidth: 2,
  },
  render: Template,
}`,...n.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 100,
    height: 100,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    strokeDasharray: '4 2',
  },
  render: Template,
}`,...a.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 200,
    height: 100,
    fillColor: '#3366CC',
  },
  render: (args) => (
    <svg width="300" height="150">
      {/* Show the bounding box */}
      <rect
        x={args.left}
        y={args.top}
        width={args.width}
        height={args.height}
        fill="none"
        stroke="#cccccc"
        strokeWidth={1}
        strokeDasharray="4 2"
      />
      <Circle {...args} />
    </svg>
  ),
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="500">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 13 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={480} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={500} />
        ))}
      </g>

      {/* Legend */}
      <g transform="translate(160, 420)">
        <rect x={0} y={0} width={160} height={60} fill="white" stroke="#cccccc" strokeWidth={1} />
        <circle cx={15} cy={20} r={3} fill="red" />
        <text x={25} y={25} fontSize="12" fill="#333">
          Center point
        </text>
        <rect x={10} y={40} width={20} height={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={35} y={45} fontSize="12" fill="#333">
          Bounding box
        </text>
      </g>

      {/* Grid of different circle sizes */}
      {[
        // Row 1
        { row: 0, col: 0, width: 80, height: 80, label: 'Square: 80\xd780' },
        { row: 0, col: 1, width: 120, height: 80, label: 'Wide: 120\xd780' },
        { row: 0, col: 2, width: 80, height: 120, label: 'Tall: 80\xd7120' },
      ].map((config) => {
        // Calculate position in grid
        const x = 40 + config.col * 160;
        const y = 40 + config.row * 160;

        // Center point
        const centerX = x + config.width / 2;
        const centerY = y + config.height / 2;

        return (
          <g key={config.label}>
            <rect
              x={x}
              y={y}
              width={config.width}
              height={config.height}
              fill="none"
              stroke="#cccccc"
              strokeWidth={1}
            />
            <circle cx={centerX} cy={centerY} r={3} fill="red" />
            <text x={x + config.width / 2} y={y - 10} textAnchor="middle" fontSize={12} fill="#333">
              {config.label}
            </text>
            <Circle
              left={x}
              top={y}
              width={config.width}
              height={config.height}
              fillColor="#3366CC"
              fillOpacity={0.5}
              strokeColor="#000"
              strokeWidth={1}
            />
          </g>
        );
      })}
    </svg>
  ),
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 100,
    height: 100,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: 'This is a circle with radius 50px',
    isTooltipActive: true,
  },
  render: Template,
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    top: 50,
    left: 50,
    width: 100,
    height: 100,
    fillColor: '#3366CC',
    fillOpacity: 0.5,
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Circle Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Radius: 50px</li>
          <li>Fill: #3366CC (50% opacity)</li>
          <li>Stroke: 2px solid black</li>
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
  render: Template,
}`,...h.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,t,r){r.d(t,{z:()=>a});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),l=r("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),n=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:t,role:r="menu",anchor:a=null,active:c=!1,overlayHostId:d,overlayId:p="popup-overlay",popupStyle:h,children:u,onMouseEnter:f,onMouseLeave:m,container:g="div",forwardedRef:x}=e,{placement:y="bottom-start",fadeTime:v,fadeIn:C=!0,fadeOut:w=!0,skidding:k=0,offset:j=0,zIndex:b=0,padding:S,backgroundColor:T,borderRadius:_,borderColor:W,borderWidth:z,boxShadow:A,opacity:R,maxWidth:O,maxHeight:E,arrowSize:$}=h??{},P=null!=u&&!1!==u,D=c&&null!==a&&P,{createTarget:M,destroyTarget:L}=((e,t)=>{let[r,o]=(0,i.useState)(null),s=(0,i.useRef)(null),l=(0,i.useRef)(null),n=(0,i.useCallback)(()=>{l.current?.remove(),l.current=null,s.current?.childNodes.length===0&&s.current.remove(),s.current=null,o(null)},[]),a=(0,i.useCallback)((r=0)=>{let i;if(l.current)return l.current.style.zIndex=String(r),l.current;let n=t&&document.getElementById(t)||document.body,a=Array.from(n.querySelectorAll("[id]")).find(t=>t.id===e),c=a??((i=document.createElement("div")).id=e,Object.assign(i.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),i);a||n.appendChild(c);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:r}),c.appendChild(d),s.current=c,l.current=d,o(c),d},[t,e]);return(0,i.useEffect)(()=>n,[n,t,e]),{createTarget:a,destroyTarget:n,overlayElement:r}})(p,d),[V,F]=(0,i.useState)(null),[N,I]=(0,i.useState)(null),q=(0,i.useRef)(null),H=(0,i.useRef)(null),B=(0,i.useCallback)(e=>{if(I(e),"function"==typeof x)if(null===e&&H.current){let e=H.current;H.current=null,e()}else{let t=x(e);H.current="function"==typeof t?t:null}else x&&(x.current=e)},[x]),[G,Y]=(0,i.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:U,offsetValue:X,fadeTimeValue:K,arrowSizeValue:Q}=G;(0,i.useLayoutEffect)(()=>{N?.toggleAttribute("inert",!D)},[N,D]),(0,i.useEffect)(()=>{if(D)return void F(M(b));if(!V)return;let release=()=>{L(),F(null)},e=!c&&a&&P&&w?K:0;if(e<=0)return void release();let t=setTimeout(release,e);return()=>clearTimeout(t)},[D,c,a,P,V,M,L,b,w,K]),(0,i.useEffect)(()=>()=>{L(),F(null)},[M,L]);let Z=(0,i.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[U,X]}}]}),[y,U,X]);return((0,i.useEffect)(()=>{if(!N||!a)return;let e=(0,l.n)(a,N,Z);return q.current=e,()=>{e.destroy(),q.current===e&&(q.current=null)}},[a,N]),(0,i.useEffect)(()=>{let e=q.current;e&&(e.setOptions(Z).catch(()=>{}),e.forceUpdate())},[Z,u,a,N]),(0,i.useEffect)(()=>{if(!N)return;let e=window.getComputedStyle(N),read=t=>Number.parseFloat(e.getPropertyValue(t))||0,t=read("--viz-popup-arrow-size");Y({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*t/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:t})},[N,$,t,v,j,k]),V&&P)?(0,s.createPortal)((0,o.jsxs)(g,{ref:B,role:r,"aria-hidden":!D||void 0,onMouseEnter:f,onMouseLeave:m,style:{"--viz-popup-background":T,"--viz-popup-opacity":R,"--viz-popup-fade-time":v,"--viz-popup-border-radius":_,"--viz-popup-border-color":W,"--viz-popup-border-width":z,"--viz-popup-box-shadow":A,"--viz-popup-padding":S,"--viz-popup-offset":j,"--viz-popup-skidding":k,"--viz-popup-max-width":O,"--viz-popup-max-height":E,"--viz-popup-arrow-size":$},className:n.A("popup-qWovGzUOlE",D&&"visible-WCevOO_cPD",C&&"fadeIn-hbsbn8HSay",w&&"fadeOut-rgsmh1sPYw",t),children:[Q>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,u]}),V):null}let a=(0,i.forwardRef)((e,t)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:t}));a.displayName="Popup"},"./src/components/ShapeMark/index.ts"(e,t,r){r.d(t,{A:()=>n});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/components/SvgShape/index.ts"),l=r("./src/components/Tooltip/index.ts"),n=(0,i.forwardRef)(function RenderShapeMark({fillColor:e,strokeColor:t,strokeDasharray:r,tooltipContent:n,isTooltipActive:a,tooltipStyle:c,...d},p){let[h,u]=(0,i.useState)(null),f=null!=n&&!1!==n,m=(0,i.useCallback)(e=>{if(u(e),"function"==typeof p)return p(e);p&&Object.assign(p,{current:e})},[p]);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(s.A,{...d,as:"points"in d?"polygon":"path",ref:f?m:p,fill:e,stroke:t,strokeDasharray:r?.toString()}),f&&(0,o.jsx)(l.m,{active:a,anchor:h,tooltipStyle:c,children:n})]})})},"./src/components/SvgShape/index.ts"(e,t,r){r.d(t,{A:()=>s});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var s=(0,o.forwardRef)(function SvgShape({as:e="path",className:t,style:r,fill:s,fillOpacity:l,stroke:n,strokeWidth:a,strokeDasharray:c,strokeOpacity:d,opacity:p,pointerEvents:h,cursor:u,transform:f,transformOrigin:m,transition:g,shapeRendering:x,fontFamily:y,fontSize:v,fontWeight:C,textDecoration:w,textAnchor:k,dominantBaseline:j,letterSpacing:b,wordSpacing:S,textTransform:T,fontStyle:_,direction:W,textShadow:z,writingMode:A,userSelect:R,textRendering:O,...E},$){return(0,o.createElement)(e,{ref:$,className:i.A("path-WqVvsGx5K8",t),style:{"--svg-shape-fill":s,"--svg-shape-fill-opacity":l,"--svg-shape-stroke":n,"--svg-shape-stroke-width":a,"--svg-shape-stroke-opacity":d,"--svg-shape-stroke-dasharray":c,"--svg-shape-opacity":p,"--svg-shape-pointer-events":h,"--svg-shape-cursor":u,"--svg-shape-transform":f,"--svg-shape-transform-origin":m,"--svg-shape-transition":g,"--svg-shape-rendering":x,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(v),"--svg-shape-font-weight":C,"--svg-shape-text-decoration":w,"--svg-shape-text-anchor":k,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(b),"--svg-shape-word-spacing":toCssLength(S),"--svg-shape-text-transform":T,"--svg-shape-font-style":_,"--svg-shape-direction":W,"--svg-shape-text-shadow":z,"--svg-shape-writing-mode":A,"--svg-shape-user-select":R,"--svg-shape-text-rendering":O,...r},...E})})},"./src/components/Tooltip/index.ts"(e,t,r){r.d(t,{m:()=>n,A:()=>a});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=r("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:t,tooltipStyle:r,overlayId:n="tooltip-overlay",children:a,forwardedRef:c,active:d,anchor:p=null,onMouseEnter:h,onMouseLeave:u,...f}=e,m=null!=a&&!1!==a,g=!!(d&&p&&m),[x,y]=(0,i.useState)({anchor:p,hasContent:m,isAnchorActive:g,isHoveringTooltip:!1,isTransferringPointer:g}),v=x.anchor===p&&x.hasContent===m;v&&x.isAnchorActive===g||y({anchor:p,hasContent:m,isAnchorActive:g,isHoveringTooltip:v&&x.isHoveringTooltip,isTransferringPointer:g||v&&x.isTransferringPointer});let{isHoveringTooltip:C,isTransferringPointer:w}=x;(0,i.useEffect)(()=>{if(g||!w)return;let e=setTimeout(()=>y(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[g,w]);let k=null!==p&&m&&(d||C||w),j={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...r};return(0,o.jsx)(l.z,{...f,ref:c,className:s.A("tooltip-vwsiTuBqrw",t),role:"tooltip",overlayId:n,popupStyle:j,active:k,anchor:p,onMouseEnter:e=>{y(e=>({...e,isHoveringTooltip:!0})),h?.(e)},onMouseLeave:e=>{y(e=>({...e,isHoveringTooltip:!1})),u?.(e)},children:a})}let n=(0,i.forwardRef)((e,t)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:t}));n.displayName="Tooltip";var a=n},"./src/shapes/Circle/index.ts"(e,t,r){r.d(t,{A:()=>l});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/components/ShapeMark/index.ts"),l=(0,i.forwardRef)(function RenderCircle({top:e=0,left:t=0,width:r=100,height:i=100,fillColor:l="#000",strokeColor:n="none",strokeWidth:a=0,...c},d){let p,h=Math.min(r,i)/2-a/2;h<0&&(h=0);let u=t+r/2,f=e+i/2;return(0,o.jsx)(s.A,{...c,ref:d,d:(p=u+h,`M ${p} ${f} A ${h} ${h} 0 0 0 ${u-h} ${f} A ${h} ${h} 0 0 0 ${p} ${f} Z`),fillColor:l,strokeColor:n,strokeWidth:a})})}}]);