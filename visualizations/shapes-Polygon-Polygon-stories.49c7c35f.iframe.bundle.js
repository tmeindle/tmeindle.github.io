"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["r"],{"./src/shapes/Polygon/Polygon.stories.tsx"(e,r,o){o.r(r),o.d(r,{CenteredPolygons:()=>x,DashedStroke:()=>d,Default:()=>i,DifferentSides:()=>u,RectangularContainer:()=>p,RotationExample:()=>m,Square:()=>a,Triangle:()=>n,WithCustomTooltip:()=>h,WithStroke:()=>c,WithTooltip:()=>g,__namedExportsOrder:()=>f,default:()=>l});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./src/shapes/Polygon/index.ts");function Template(e){return(0,t.jsx)("svg",{width:300,height:150,children:(0,t.jsx)(s.A,{...e})})}var l={title:"Shapes/Polygon",component:s.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cx:{control:{type:"number",min:0,max:500}},cy:{control:{type:"number",min:0,max:500}},r:{control:{type:"number",min:0,max:200}},sides:{control:{type:"number",min:3,max:20}},rotation:{control:{type:"number",min:0,max:360}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},strokeDasharray:{control:"text"}}};let i={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC"},render:Template},n={args:{cx:150,cy:75,r:50,sides:3,rotation:0,fillColor:"#3366CC"},render:Template},a={args:{cx:150,cy:75,r:50,sides:4,rotation:45,fillColor:"#3366CC"},render:Template},c={args:{cx:150,cy:75,r:50,sides:5,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000000",strokeWidth:2},render:Template},d={args:{cx:150,cy:75,r:50,sides:8,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,strokeDasharray:"4 2"},render:Template},p={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC"},render:e=>(0,t.jsxs)("svg",{width:"300",height:"150",children:[(0,t.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,t.jsx)(s.A,{...e})]})},u={render:()=>(0,t.jsxs)("svg",{width:"500",height:"300",children:[(0,t.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,t.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Polygons with Different Sides"}),[{cx:80,sides:3,label:"Triangle"},{cx:180,sides:4,label:"Square"},{cx:280,sides:5,label:"Pentagon"},{cx:380,sides:6,label:"Hexagon"}].map(e=>(0,t.jsxs)("g",{children:[(0,t.jsx)("circle",{cx:e.cx,cy:120,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,t.jsx)(s.A,{cx:e.cx,cy:120,r:40,sides:e.sides,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1}),(0,t.jsx)("text",{x:e.cx,y:180,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},x={render:()=>(0,t.jsxs)("svg",{width:"480",height:"500",children:[(0,t.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:13},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:0,y1:e,x2:480,y2:e},`h${e}`)),Array.from({length:13},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:e,y1:0,x2:e,y2:500},`v${e}`))]}),(0,t.jsxs)("g",{transform:"translate(160, 420)",children:[(0,t.jsx)("rect",{x:0,y:0,width:160,height:60,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,t.jsx)("circle",{cx:15,cy:20,r:3,fill:"red"}),(0,t.jsx)("text",{x:25,y:25,fontSize:"12",fill:"#333",children:"Center point"}),(0,t.jsx)("circle",{cx:20,cy:45,r:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,t.jsx)("text",{x:35,y:50,fontSize:"12",fill:"#333",children:"Radius"})]}),[{row:0,col:0,sides:3,label:"Triangle"},{row:0,col:1,sides:4,label:"Square"},{row:0,col:2,sides:5,label:"Pentagon"},{row:1,col:0,sides:6,label:"Hexagon"},{row:1,col:1,sides:8,label:"Octagon"},{row:1,col:2,sides:10,label:"Decagon"}].map(e=>{let r=80+160*e.col,o=80+160*e.row;return(0,t.jsxs)("g",{children:[(0,t.jsx)("circle",{cx:r,cy:o,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,t.jsx)("circle",{cx:r,cy:o,r:3,fill:"red"}),(0,t.jsx)("text",{x:r,y:o-50,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label}),(0,t.jsx)(s.A,{cx:r,cy:o,r:40,sides:e.sides,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1})]},e.label)})]})},m={render:()=>(0,t.jsxs)("svg",{width:"500",height:"300",children:[(0,t.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:8},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:0,y1:e,x2:500,y2:e},`h${e}`)),Array.from({length:13},(e,r)=>40*r).map(e=>(0,t.jsx)("line",{x1:e,y1:0,x2:e,y2:300},`v${e}`))]}),(0,t.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Polygon Rotation Examples"}),[{cx:80,rotation:0,label:"0°"},{cx:180,rotation:30,label:"30°"},{cx:280,rotation:60,label:"60°"},{cx:380,rotation:90,label:"90°"}].map(e=>(0,t.jsxs)("g",{children:[(0,t.jsx)("circle",{cx:e.cx,cy:120,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,t.jsx)(s.A,{cx:e.cx,cy:120,r:40,sides:5,rotation:e.rotation,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1}),(0,t.jsx)("text",{x:e.cx,y:180,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label})]},e.label))]})},g={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,tooltipContent:"This is a hexagon (6-sided polygon)",isTooltipActive:!0},render:Template},h={args:{cx:150,cy:75,r:50,sides:6,fillColor:"#3366CC",fillOpacity:.6,strokeColor:"#000000",strokeWidth:2,tooltipContent:(0,t.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,t.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Polygon Info"}),(0,t.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,t.jsx)("li",{children:"Sides: 6"}),(0,t.jsx)("li",{children:"Shape: Hexagon"}),(0,t.jsx)("li",{children:"Fill: #3366CC (60% opacity)"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"bottom",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:Template},f=["Default","Triangle","Square","WithStroke","DashedStroke","RectangularContainer","DifferentSides","CenteredPolygons","RotationExample","WithTooltip","WithCustomTooltip"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...i.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 3,
    rotation: 0,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...n.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 4,
    rotation: 45,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...a.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    fillColor: '#3366CC',
    fillOpacity: 0.5,
    strokeColor: '#000000',
    strokeWidth: 2,
  },
  render: Template,
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 8,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    strokeDasharray: '4 2',
  },
  render: Template,
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
  },
  render: (args) => (
    <svg width="300" height="150">
      {/* Show the bounding circle */}
      <circle cx={args.cx} cy={args.cy} r={args.r} fill="none" stroke="#cccccc" strokeWidth={1} strokeDasharray="4 2" />
      <Polygon {...args} />
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Polygons with Different Sides
      </text>

      {[
        { cx: 80, sides: 3, label: 'Triangle' },
        { cx: 180, sides: 4, label: 'Square' },
        { cx: 280, sides: 5, label: 'Pentagon' },
        { cx: 380, sides: 6, label: 'Hexagon' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding circle */}
          <circle cx={item.cx} cy={120} r={40} fill="none" stroke="#cccccc" strokeWidth={1} strokeDasharray="4 2" />

          {/* Polygon */}
          <Polygon
            cx={item.cx}
            cy={120}
            r={40}
            sides={item.sides}
            fillColor="#3366CC"
            fillOpacity={0.5}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.cx} y={180} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...u.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
        <circle cx={20} cy={45} r={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={35} y={50} fontSize="12" fill="#333">
          Radius
        </text>
      </g>

      {/* Grid of different polygons */}
      {[
        // Row 1
        { row: 0, col: 0, sides: 3, label: 'Triangle' },
        { row: 0, col: 1, sides: 4, label: 'Square' },
        { row: 0, col: 2, sides: 5, label: 'Pentagon' },

        // Row 2
        { row: 1, col: 0, sides: 6, label: 'Hexagon' },
        { row: 1, col: 1, sides: 8, label: 'Octagon' },
        { row: 1, col: 2, sides: 10, label: 'Decagon' },
      ].map((config) => {
        // Calculate position in grid to align with the 40px background grid
        const centerX = 80 + config.col * 160;
        const centerY = 80 + config.row * 160;

        return (
          <g key={config.label}>
            <circle cx={centerX} cy={centerY} r={40} fill="none" stroke="#cccccc" strokeWidth={1} />
            <circle cx={centerX} cy={centerY} r={3} fill="red" />
            <text x={centerX} y={centerY - 50} textAnchor="middle" fontSize={12} fill="#333">
              {config.label}
            </text>
            <Polygon
              cx={centerX}
              cy={centerY}
              r={40}
              sides={config.sides}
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
}`,...x.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="500" height="300">
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 8 }, (_, i) => i * 40).map((y) => (
          <line key={\`h$\{y}\`} x1={0} y1={y} x2={500} y2={y} />
        ))}
        {Array.from({ length: 13 }, (_, i) => i * 40).map((x) => (
          <line key={\`v$\{x}\`} x1={x} y1={0} x2={x} y2={300} />
        ))}
      </g>

      <text x={20} y={30} fontSize={16} fontWeight="bold">
        Polygon Rotation Examples
      </text>

      {[
        { cx: 80, rotation: 0, label: '0\xb0' },
        { cx: 180, rotation: 30, label: '30\xb0' },
        { cx: 280, rotation: 60, label: '60\xb0' },
        { cx: 380, rotation: 90, label: '90\xb0' },
      ].map((item) => (
        <g key={item.label}>
          {/* Bounding circle */}
          <circle cx={item.cx} cy={120} r={40} fill="none" stroke="#cccccc" strokeWidth={1} strokeDasharray="4 2" />

          {/* Polygon */}
          <Polygon
            cx={item.cx}
            cy={120}
            r={40}
            sides={5}
            rotation={item.rotation}
            fillColor="#3366CC"
            fillOpacity={0.5}
            strokeColor="#000"
            strokeWidth={1}
          />

          {/* Label */}
          <text x={item.cx} y={180} textAnchor="middle" fontSize={12} fill="#333">
            {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: 'This is a hexagon (6-sided polygon)',
    isTooltipActive: true,
  },
  render: Template,
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 6,
    fillColor: '#3366CC',
    fillOpacity: 0.6,
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Polygon Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Sides: 6</li>
          <li>Shape: Hexagon</li>
          <li>Fill: #3366CC (60% opacity)</li>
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
  render: Template,
}`,...h.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,o){o.d(r,{z:()=>a});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),i=o("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),n=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:o="menu",anchor:a=null,active:c=!1,overlayHostId:d,overlayId:p="popup-overlay",popupStyle:u,children:x,onMouseEnter:m,onMouseLeave:g,container:h="div",forwardedRef:f}=e,{placement:y="bottom-start",fadeTime:v,fadeIn:C=!0,fadeOut:k=!0,skidding:b=0,offset:j=0,zIndex:S=0,padding:w,backgroundColor:T,borderRadius:W,borderColor:z,borderWidth:P,boxShadow:A,opacity:_,maxWidth:O,maxHeight:R,arrowSize:D}=u??{},E=null!=x&&!1!==x,M=c&&null!==a&&E,{createTarget:$,destroyTarget:L}=((e,r)=>{let[o,t]=(0,s.useState)(null),l=(0,s.useRef)(null),i=(0,s.useRef)(null),n=(0,s.useCallback)(()=>{i.current?.remove(),i.current=null,l.current?.childNodes.length===0&&l.current.remove(),l.current=null,t(null)},[]),a=(0,s.useCallback)((o=0)=>{let s;if(i.current)return i.current.style.zIndex=String(o),i.current;let n=r&&document.getElementById(r)||document.body,a=Array.from(n.querySelectorAll("[id]")).find(r=>r.id===e),c=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||n.appendChild(c);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:o}),c.appendChild(d),l.current=c,i.current=d,t(c),d},[r,e]);return(0,s.useEffect)(()=>n,[n,r,e]),{createTarget:a,destroyTarget:n,overlayElement:o}})(p,d),[H,q]=(0,s.useState)(null),[V,F]=(0,s.useState)(null),I=(0,s.useRef)(null),N=(0,s.useRef)(null),Y=(0,s.useCallback)(e=>{if(F(e),"function"==typeof f)if(null===e&&N.current){let e=N.current;N.current=null,e()}else{let r=f(e);N.current="function"==typeof r?r:null}else f&&(f.current=e)},[f]),[B,X]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0}),{skiddingValue:G,offsetValue:U,fadeTimeValue:K,arrowSizeValue:Q}=B;(0,s.useLayoutEffect)(()=>{V?.toggleAttribute("inert",!M)},[V,M]),(0,s.useEffect)(()=>{if(M)return void q($(S));if(!H)return;let release=()=>{L(),q(null)},e=!c&&a&&E&&k?K:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[M,c,a,E,H,$,L,S,k,K]),(0,s.useEffect)(()=>()=>{L(),q(null)},[$,L]);let J=(0,s.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[G,U]}}]}),[y,G,U]);return((0,s.useEffect)(()=>{if(!V||!a)return;let e=(0,i.n)(a,V,J);return I.current=e,()=>{e.destroy(),I.current===e&&(I.current=null)}},[a,V]),(0,s.useEffect)(()=>{let e=I.current;e&&(e.setOptions(J).catch(()=>{}),e.forceUpdate())},[J,x,a,V]),(0,s.useEffect)(()=>{if(!V)return;let e=window.getComputedStyle(V),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");X({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[V,D,r,v,j,b]),H&&E)?(0,l.createPortal)((0,t.jsxs)(h,{ref:Y,role:o,"aria-hidden":!M||void 0,onMouseEnter:m,onMouseLeave:g,style:{"--viz-popup-background":T,"--viz-popup-opacity":_,"--viz-popup-fade-time":v,"--viz-popup-border-radius":W,"--viz-popup-border-color":z,"--viz-popup-border-width":P,"--viz-popup-box-shadow":A,"--viz-popup-padding":w,"--viz-popup-offset":j,"--viz-popup-skidding":b,"--viz-popup-max-width":O,"--viz-popup-max-height":R,"--viz-popup-arrow-size":D},className:n.A("popup-qWovGzUOlE",M&&"visible-WCevOO_cPD",C&&"fadeIn-hbsbn8HSay",k&&"fadeOut-rgsmh1sPYw",r),children:[Q>0?(0,t.jsx)("div",{"data-popper-arrow":!0}):null,x]}),H):null}let a=(0,s.forwardRef)((e,r)=>(0,t.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}));a.displayName="Popup"},"./src/components/SvgShape/index.ts"(e,r,o){o.d(r,{A:()=>l});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var l=(0,t.forwardRef)(function SvgShape({as:e="path",className:r,style:o,fill:l,fillOpacity:i,stroke:n,strokeWidth:a,strokeDasharray:c,strokeOpacity:d,opacity:p,pointerEvents:u,cursor:x,transform:m,transformOrigin:g,transition:h,shapeRendering:f,fontFamily:y,fontSize:v,fontWeight:C,textDecoration:k,textAnchor:b,dominantBaseline:j,letterSpacing:S,wordSpacing:w,textTransform:T,fontStyle:W,direction:z,textShadow:P,writingMode:A,userSelect:_,textRendering:O,...R},D){return(0,t.createElement)(e,{ref:D,className:s.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":l,"--svg-shape-fill-opacity":i,"--svg-shape-stroke":n,"--svg-shape-stroke-width":a,"--svg-shape-stroke-opacity":d,"--svg-shape-stroke-dasharray":c,"--svg-shape-opacity":p,"--svg-shape-pointer-events":u,"--svg-shape-cursor":x,"--svg-shape-transform":m,"--svg-shape-transform-origin":g,"--svg-shape-transition":h,"--svg-shape-rendering":f,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(v),"--svg-shape-font-weight":C,"--svg-shape-text-decoration":k,"--svg-shape-text-anchor":b,"--svg-shape-dominant-baseline":j,"--svg-shape-letter-spacing":toCssLength(S),"--svg-shape-word-spacing":toCssLength(w),"--svg-shape-text-transform":T,"--svg-shape-font-style":W,"--svg-shape-direction":z,"--svg-shape-text-shadow":P,"--svg-shape-writing-mode":A,"--svg-shape-user-select":_,"--svg-shape-text-rendering":O,...o},...R})})},"./src/components/Tooltip/index.ts"(e,r,o){o.d(r,{m:()=>n,A:()=>a});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=o("./src/components/Popup/index.ts");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:o,overlayId:n="tooltip-overlay",children:a,forwardedRef:c,active:d,anchor:p=null,onMouseEnter:u,onMouseLeave:x,...m}=e,g=null!=a&&!1!==a,h=!!(d&&p&&g),[f,y]=(0,s.useState)({anchor:p,hasContent:g,isAnchorActive:h,isHoveringTooltip:!1,isTransferringPointer:h}),v=f.anchor===p&&f.hasContent===g;v&&f.isAnchorActive===h||y({anchor:p,hasContent:g,isAnchorActive:h,isHoveringTooltip:v&&f.isHoveringTooltip,isTransferringPointer:h||v&&f.isTransferringPointer});let{isHoveringTooltip:C,isTransferringPointer:k}=f;(0,s.useEffect)(()=>{if(h||!k)return;let e=setTimeout(()=>y(e=>({...e,isTransferringPointer:!1})),100);return()=>clearTimeout(e)},[h,k]);let b=null!==p&&g&&(d||C||k),j={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...o};return(0,t.jsx)(i.z,{...m,ref:c,className:l.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:n,popupStyle:j,active:b,anchor:p,onMouseEnter:e=>{y(e=>({...e,isHoveringTooltip:!0})),u?.(e)},onMouseLeave:e=>{y(e=>({...e,isHoveringTooltip:!1})),x?.(e)},children:a})}let n=(0,s.forwardRef)((e,r)=>(0,t.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));n.displayName="Tooltip";var a=n},"./src/shapes/Polygon/index.ts"(e,r,o){o.d(r,{A:()=>Polygon_Polygon});var t=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=o("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),l=o("./src/components/SvgShape/index.ts"),i=o("./src/components/Tooltip/index.ts"),Polygon_Polygon=function Polygon({id:e,cx:r=0,cy:o=0,r:n=50,sides:a=6,rotation:c=0,fillColor:d="#000",fillOpacity:p,strokeColor:u="none",strokeWidth:x=0,strokeOpacity:m,opacity:g,strokeDasharray:h,className:f,tooltipContent:y,isTooltipActive:v,tooltipStyle:C={},onClick:k,onContextMenu:b,onDoubleClick:j,onMouseDown:S,onMouseUp:w,onMouseEnter:T,onMouseLeave:W,onMouseMove:z,onMouseOver:P,onMouseOut:A,onFocus:_,onBlur:O}){let[R,D]=(0,s.useState)(null),E=Math.max(3,Math.floor(a)),M=n-x;M<0&&(M=0);let $=[],L=c*Math.PI/180;for(let e=0;e<E;e++){let t=L+2*e*Math.PI/E,s=r+M*Math.sin(t),l=o-M*Math.cos(t);$.push(`${s},${l}`)}let H=$.join(" ");return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.A,{id:e,ref:D,as:"polygon",className:f,points:H,fill:d,fillOpacity:p,stroke:u,strokeWidth:x,strokeOpacity:m,strokeDasharray:h?.toString(),opacity:g,onClick:k,onContextMenu:b,onDoubleClick:j,onMouseDown:S,onMouseUp:w,onMouseEnter:T,onMouseLeave:W,onMouseMove:z,onMouseOver:P,onMouseOut:A,onFocus:_,onBlur:O}),null!=y&&!1!==y&&(0,t.jsx)(i.m,{active:v,anchor:R,tooltipStyle:C,children:y})]})}}}]);