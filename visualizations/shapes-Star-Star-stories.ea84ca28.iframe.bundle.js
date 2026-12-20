"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["6t"],{"./src/shapes/Star/Star.stories.tsx"(e,r,t){t.r(r),t.d(r,{DashedStroke:()=>a,Default:()=>n,DifferentInnerRadii:()=>p,DifferentPointCounts:()=>d,RectangularContainer:()=>c,WithCustomTooltip:()=>m,WithStroke:()=>l,WithTooltip:()=>u,__namedExportsOrder:()=>h,default:()=>i});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./src/shapes/Star/index.ts");function Template(e){return(0,o.jsx)("svg",{width:300,height:150,children:(0,o.jsx)(s.A,{...e})})}var i={title:"Shapes/Star",component:s.A,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{cx:{control:{type:"number",min:0,max:500}},cy:{control:{type:"number",min:0,max:500}},r:{control:{type:"number",min:0,max:200}},sides:{control:{type:"number",min:3,max:12,step:1}},innerRadius:{control:{type:"number",min:.2,max:.7,step:.05}},fillColor:{control:"color"},fillOpacity:{control:{type:"number",min:0,max:1,step:.1}},strokeColor:{control:"color"},strokeWidth:{control:{type:"number",min:0,max:10}},strokeOpacity:{control:{type:"number",min:0,max:1,step:.1}},opacity:{control:{type:"number",min:0,max:1,step:.1}},strokeDasharray:{control:"text"}}};let n={args:{cx:150,cy:75,r:50,sides:5,innerRadius:.4,fillColor:"#3366CC"},render:Template},l={args:{cx:150,cy:75,r:50,sides:5,innerRadius:.4,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000000",strokeWidth:2},render:Template},a={args:{cx:150,cy:75,r:50,sides:5,innerRadius:.4,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,className:"dashedStroke-ki8qCj57_g"},render:Template},c={args:{cx:150,cy:100,r:80,sides:5,innerRadius:.4,fillColor:"#3366CC"},render:e=>(0,o.jsxs)("svg",{width:"300",height:"200",children:[(0,o.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,className:"boundingBox-X3ouDwWjGi"}),(0,o.jsx)(s.A,{...e})]})},d={render:()=>(0,o.jsxs)("svg",{width:"480",height:"500",children:[(0,o.jsxs)("g",{className:"gridLine-av_Vi79HyM",children:[Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:0,y1:40*r,x2:480,y2:40*r},`h${r}`)),Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:40*r,y1:0,x2:40*r,y2:500},`v${r}`))]}),(0,o.jsxs)("g",{transform:"translate(160, 420)",children:[(0,o.jsx)("rect",{x:0,y:0,width:160,height:60,fill:"white",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:15,cy:20,r:3,fill:"red"}),(0,o.jsx)("text",{x:25,y:25,fontSize:"12",fill:"#333",children:"Center point"}),(0,o.jsx)("circle",{cx:20,cy:45,r:10,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("text",{x:35,y:50,fontSize:"12",fill:"#333",children:"Radius"})]}),[{row:0,col:0,points:3,label:"3 Points"},{row:0,col:1,points:5,label:"5 Points"},{row:0,col:2,points:8,label:"8 Points"},{row:1,col:0,points:4,label:"4 Points"},{row:1,col:1,points:6,label:"6 Points"},{row:1,col:2,points:12,label:"12 Points"}].map((e,r)=>{let t=80+160*e.col,i=80+160*e.row;return(0,o.jsxs)("g",{children:[(0,o.jsx)("circle",{cx:t,cy:i,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1}),(0,o.jsx)("circle",{cx:t,cy:i,r:3,fill:"red"}),(0,o.jsx)("text",{x:t,y:i-50,textAnchor:"middle",fontSize:12,fill:"#333",children:e.label}),(0,o.jsx)(s.A,{cx:t,cy:i,r:40,sides:e.points,innerRadius:.4,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1})]},r)})]})},p={render:()=>(0,o.jsxs)("svg",{width:"480",height:"240",children:[(0,o.jsxs)("g",{stroke:"#eee",strokeWidth:1,children:[Array.from({length:7}).map((e,r)=>(0,o.jsx)("line",{x1:0,y1:40*r,x2:480,y2:40*r},`h${r}`)),Array.from({length:13}).map((e,r)=>(0,o.jsx)("line",{x1:40*r,y1:0,x2:40*r,y2:240},`v${r}`))]}),(0,o.jsx)("text",{x:20,y:30,fontSize:16,fontWeight:"bold",children:"Stars with Different Inner Radii"}),[{cx:80,innerRadius:.2,label:"0.2"},{cx:180,innerRadius:.4,label:"0.4"},{cx:280,innerRadius:.6,label:"0.6"},{cx:380,innerRadius:.7,label:"0.7"}].map((e,r)=>(0,o.jsxs)("g",{children:[(0,o.jsx)("circle",{cx:e.cx,cy:120,r:40,fill:"none",stroke:"#cccccc",strokeWidth:1,strokeDasharray:"4 2"}),(0,o.jsx)(s.A,{cx:e.cx,cy:120,r:40,sides:5,innerRadius:e.innerRadius,fillColor:"#3366CC",fillOpacity:.5,strokeColor:"#000",strokeWidth:1}),(0,o.jsxs)("text",{x:e.cx,y:180,textAnchor:"middle",fontSize:12,fill:"#333",children:["Inner Radius: ",e.label]})]},r))]})},u={args:{cx:150,cy:75,r:50,sides:5,innerRadius:.4,fillColor:"#3366CC",strokeColor:"#000000",strokeWidth:2,tooltipContent:"This is a star with 5 points",isTooltipActive:!0},render:Template},m={args:{cx:150,cy:75,r:50,sides:5,innerRadius:.4,fillColor:"#3366CC",fillOpacity:.7,strokeColor:"#000000",strokeWidth:2,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Star Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Points: 5"}),(0,o.jsx)("li",{children:"Inner radius: 0.4"}),(0,o.jsx)("li",{children:"Color: #3366CC"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}},render:Template},h=["Default","WithStroke","DashedStroke","RectangularContainer","DifferentPointCounts","DifferentInnerRadii","WithTooltip","WithCustomTooltip"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
  },
  render: Template,
}`,...n.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
    fillOpacity: 0.5,
    strokeColor: '#000000',
    strokeWidth: 2,
  },
  render: Template,
}`,...l.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    className: styles.dashedStroke,
  },
  render: Template,
}`,...a.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 100,
    r: 80,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
  },
  render: (args) => (
    <svg width="300" height="200">
      {/* Show the bounding circle */}
      <circle 
        cx={args.cx} 
        cy={args.cy} 
        r={args.r} 
        className={styles.boundingBox}
      />
      <Star {...args} />
    </svg>
  ),
}`,...c.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <svg width="480" height="500">
      {/* Grid for reference */}
      <g className={styles.gridLine}>
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={500} />
        ))}
      </g>
      
      {/* Legend */}
      <g transform="translate(160, 420)">
        <rect 
          x={0} 
          y={0} 
          width={160} 
          height={60} 
          fill="white" 
          stroke="#cccccc" 
          strokeWidth={1}
        />
        <circle cx={15} cy={20} r={3} fill="red" />
        <text x={25} y={25} fontSize="12" fill="#333">Center point</text>
        <circle cx={20} cy={45} r={10} fill="none" stroke="#cccccc" strokeWidth={1} />
        <text x={35} y={50} fontSize="12" fill="#333">Radius</text>
      </g>
      
      {/* Grid of stars with different point counts */}
      {[
        { row: 0, col: 0, points: 3, label: '3 Points' },
        { row: 0, col: 1, points: 5, label: '5 Points' },
        { row: 0, col: 2, points: 8, label: '8 Points' },
        { row: 1, col: 0, points: 4, label: '4 Points' },
        { row: 1, col: 1, points: 6, label: '6 Points' },
        { row: 1, col: 2, points: 12, label: '12 Points' },
      ].map((config, index) => {
        // Calculate position in grid
        const centerX = 80 + config.col * 160;
        const centerY = 80 + config.row * 160;
        
        return (
          <g key={index}>
            <circle 
              cx={centerX} 
              cy={centerY} 
              r={40} 
              fill="none" 
              stroke="#cccccc" 
              strokeWidth={1}
            />
            <circle cx={centerX} cy={centerY} r={3} fill="red" />
            <text 
              x={centerX} 
              y={centerY - 50} 
              textAnchor="middle" 
              fontSize={12} 
              fill="#333"
            >
              {config.label}
            </text>
            <Star 
              cx={centerX}
              cy={centerY}
              r={40}
              sides={config.points}
              innerRadius={0.4}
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
  render: () => (
    <svg width="480" height="240">
      {/* Grid for reference */}
      <g stroke="#eee" strokeWidth={1}>
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={\`h$\{i}\`} x1={0} y1={i * 40} x2={480} y2={i * 40} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={\`v$\{i}\`} x1={i * 40} y1={0} x2={i * 40} y2={240} />
        ))}
      </g>
      
      <text x={20} y={30} fontSize={16} fontWeight="bold">Stars with Different Inner Radii</text>
      
      {[
        { cx: 80, innerRadius: 0.2, label: "0.2" },
        { cx: 180, innerRadius: 0.4, label: "0.4" },
        { cx: 280, innerRadius: 0.6, label: "0.6" },
        { cx: 380, innerRadius: 0.7, label: "0.7" },
      ].map((item, i) => (
        <g key={i}>
          {/* Bounding circle */}
          <circle 
            cx={item.cx} 
            cy={120} 
            r={40} 
            fill="none" 
            stroke="#cccccc" 
            strokeWidth={1}
            strokeDasharray="4 2"
          />
          
          {/* Star */}
          <Star 
            cx={item.cx}
            cy={120}
            r={40}
            sides={5}
            innerRadius={item.innerRadius}
            fillColor="#3366CC"
            fillOpacity={0.5}
            strokeColor="#000"
            strokeWidth={1}
          />
          
          {/* Label */}
          <text 
            x={item.cx} 
            y={180} 
            textAnchor="middle" 
            fontSize={12} 
            fill="#333"
          >
            Inner Radius: {item.label}
          </text>
        </g>
      ))}
    </svg>
  ),
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: "This is a star with 5 points",
    isTooltipActive: true,
  },
  render: Template,
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    cx: 150,
    cy: 75,
    r: 50,
    sides: 5,
    innerRadius: 0.4,
    fillColor: '#3366CC',
    fillOpacity: 0.7,
    strokeColor: '#000000',
    strokeWidth: 2,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Star Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Points: 5</li>
          <li>Inner radius: 0.4</li>
          <li>Color: #3366CC</li>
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
  render: Template,
}`,...m.parameters?.docs?.source}}}},"./src/components/Popup/index.ts"(e,r,t){t.d(r,{z:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./node_modules/.pnpm/react-dom@19.3.1_react@19.3.1/node_modules/react-dom/index.js"),n=t("./node_modules/.pnpm/@popperjs+core@2.11.8/node_modules/@popperjs/core/lib/popper.js"),l=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function PopupWithForwardRef(e){let{className:r,role:t="menu",anchor:a=null,active:c=!1,overlayHostId:d,overlayId:p="popup-overlay",popupStyle:u,children:m,onMouseEnter:h,onMouseLeave:x,container:f="div",forwardedRef:g}=e,{placement:y="bottom-start",fadeTime:v,fadeIn:C=!0,fadeOut:k=!0,skidding:b=0,offset:S=0,zIndex:j=0,padding:w,backgroundColor:R,borderRadius:W,borderColor:_,borderWidth:z,boxShadow:T,opacity:A,maxWidth:P,maxHeight:M,arrowSize:O}=u??{},E=null!=m&&!1!==m,D=c&&null!==a&&E,{createTarget:I,destroyTarget:L}=((e,r)=>{let[t,o]=(0,s.useState)(null),i=(0,s.useRef)(null),n=(0,s.useRef)(null),l=(0,s.useCallback)(()=>{n.current?.remove(),n.current=null,i.current?.childNodes.length===0&&i.current.remove(),i.current=null,o(null)},[]),a=(0,s.useCallback)((t=0)=>{let s;if(n.current)return n.current.style.zIndex=String(t),n.current;let l=r&&document.getElementById(r)||document.body,a=Array.from(l.querySelectorAll("[id]")).find(r=>r.id===e),c=a??((s=document.createElement("div")).id=e,Object.assign(s.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none"}),s);a||l.appendChild(c);let d=document.createElement("div");return Object.assign(d.style,{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",pointerEvents:"none",zIndex:t}),c.appendChild(d),i.current=c,n.current=d,o(c),d},[r,e]);return(0,s.useEffect)(()=>l,[l,r,e]),{createTarget:a,destroyTarget:l,overlayElement:t}})(p,d),[N,$]=(0,s.useState)(null),[V,F]=(0,s.useState)(null),B=(0,s.useRef)(null),G=(0,s.useRef)(null),X=(0,s.useCallback)(e=>{if(F(e),"function"==typeof g)if(null===e&&G.current){let e=G.current;G.current=null,e()}else{let r=g(e);G.current="function"==typeof r?r:null}else g&&(g.current=e)},[g]),[{skiddingValue:Y,offsetValue:q,fadeTimeValue:U,arrowSizeValue:H},K]=(0,s.useState)({skiddingValue:0,offsetValue:0,fadeTimeValue:0,arrowSizeValue:0});(0,s.useEffect)(()=>{if(D)return void $(I(j));if(!N)return;let release=()=>{L(),$(null)},e=!c&&a&&E&&k?U:0;if(e<=0)return void release();let r=setTimeout(release,e);return()=>clearTimeout(r)},[D,c,a,E,N,I,L,j,k,U]),(0,s.useEffect)(()=>()=>{L(),$(null)},[I,L]);let Q=(0,s.useMemo)(()=>({placement:y,modifiers:[{name:"offset",options:{offset:[Y,q]}}]}),[y,Y,q]);return((0,s.useEffect)(()=>{if(!V||!a)return;let e=(0,n.n)(a,V,Q);return B.current=e,()=>{e.destroy(),B.current===e&&(B.current=null)}},[a,V]),(0,s.useEffect)(()=>{let e=B.current;e&&(e.setOptions(Q).catch(()=>{}),e.forceUpdate())},[Q,m,a,V]),(0,s.useEffect)(()=>{if(!V)return;let e=window.getComputedStyle(V),read=r=>Number.parseFloat(e.getPropertyValue(r))||0,r=read("--viz-popup-arrow-size");K({skiddingValue:read("--viz-popup-skidding"),offsetValue:Math.SQRT2*r/2+read("--viz-popup-offset"),fadeTimeValue:read("--viz-popup-fade-time"),arrowSizeValue:r})},[V,O,r,v,S,b]),N&&E)?(0,i.createPortal)((0,o.jsxs)(f,{ref:X,role:t,"aria-hidden":!D||void 0,inert:!D,onMouseEnter:h,onMouseLeave:x,style:{"--viz-popup-background":R,"--viz-popup-opacity":A,"--viz-popup-fade-time":v,"--viz-popup-border-radius":W,"--viz-popup-border-color":_,"--viz-popup-border-width":z,"--viz-popup-box-shadow":T,"--viz-popup-padding":w,"--viz-popup-offset":S,"--viz-popup-skidding":b,"--viz-popup-max-width":P,"--viz-popup-max-height":M,"--viz-popup-arrow-size":O},className:l.A("popup-qWovGzUOlE",D&&"visible-WCevOO_cPD",C&&"fadeIn-hbsbn8HSay",k&&"fadeOut-rgsmh1sPYw",r),children:[H>0?(0,o.jsx)("div",{"data-popper-arrow":!0}):null,m]}),N):null}let a=(0,s.forwardRef)((e,r)=>(0,o.jsx)(PopupWithForwardRef,{...e,forwardedRef:r}))},"./src/components/SvgShape/index.ts"(e,r,t){t.d(r,{A:()=>i});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function toCssLength(e){return"number"==typeof e?`${e}px`:void 0!==e&&/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e.trim())?`${Number(e)}px`:e}var i=(0,o.forwardRef)(function SvgShape({as:e="path",className:r,style:t,fill:i,fillOpacity:n,stroke:l,strokeWidth:a,strokeDasharray:c,strokeOpacity:d,opacity:p,pointerEvents:u,cursor:m,transform:h,transformOrigin:x,transition:f,shapeRendering:g,fontFamily:y,fontSize:v,fontWeight:C,textDecoration:k,textAnchor:b,dominantBaseline:S,letterSpacing:j,wordSpacing:w,textTransform:R,fontStyle:W,direction:_,textShadow:z,writingMode:T,userSelect:A,textRendering:P,...M},O){return(0,o.createElement)(e,{ref:O,className:s.A("path-WqVvsGx5K8",r),style:{"--svg-shape-fill":i,"--svg-shape-fill-opacity":n,"--svg-shape-stroke":l,"--svg-shape-stroke-width":a,"--svg-shape-stroke-opacity":d,"--svg-shape-stroke-dasharray":c,"--svg-shape-opacity":p,"--svg-shape-pointer-events":u,"--svg-shape-cursor":m,"--svg-shape-transform":h,"--svg-shape-transform-origin":x,"--svg-shape-transition":f,"--svg-shape-rendering":g,"--svg-shape-font-family":y,"--svg-shape-font-size":toCssLength(v),"--svg-shape-font-weight":C,"--svg-shape-text-decoration":k,"--svg-shape-text-anchor":b,"--svg-shape-dominant-baseline":S,"--svg-shape-letter-spacing":toCssLength(j),"--svg-shape-word-spacing":toCssLength(w),"--svg-shape-text-transform":R,"--svg-shape-font-style":W,"--svg-shape-direction":_,"--svg-shape-text-shadow":z,"--svg-shape-writing-mode":T,"--svg-shape-user-select":A,"--svg-shape-text-rendering":P,...t},...M})})},"./src/components/Tooltip/index.ts"(e,r,t){t.d(r,{m:()=>l,A:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./src/components/Popup/index.ts"),n=t("./node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");function TooltipWithForwardRef(e){let{className:r,tooltipStyle:t,overlayId:l="tooltip-overlay",children:a,forwardedRef:c,active:d,anchor:p=null,onMouseEnter:u,onMouseLeave:m,...h}=e,[x,f]=(0,s.useState)(!1),[g,y]=(0,s.useState)(!1),v=null!=a&&!1!==a;(0,s.useEffect)(()=>{f(!1),y(!1)},[p,v]),(0,s.useEffect)(()=>{if(!p||!v)return void y(!1);if(d)return void y(!0);let e=setTimeout(()=>y(!1),100);return()=>clearTimeout(e)},[d,p,v]);let C=null!==p&&v&&(d||x||g),k={placement:"top",arrowSize:8,fadeIn:!0,fadeOut:!0,...t};return(0,o.jsx)(i.z,{...h,ref:c,className:n.A("tooltip-vwsiTuBqrw",r),role:"tooltip",overlayId:l,popupStyle:k,active:C,anchor:p,onMouseEnter:e=>{f(!0),u?.(e)},onMouseLeave:e=>{f(!1),m?.(e)},children:a})}let l=(0,s.forwardRef)((e,r)=>(0,o.jsx)(TooltipWithForwardRef,{...e,forwardedRef:r}));var a=l},"./src/shapes/Star/index.ts"(e,r,t){t.d(r,{A:()=>Star_Star});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),i=t("./src/components/SvgShape/index.ts"),n=t("./src/components/Tooltip/index.ts"),Star_Star=({id:e,cx:r=0,cy:t=0,r:l=50,sides:a=8,innerRadius:c=.4,fillColor:d="#000",fillOpacity:p,strokeColor:u="none",strokeWidth:m=0,strokeOpacity:h,opacity:x,strokeDasharray:f,css:g,className:y,tooltipContent:v,isTooltipActive:C,tooltipStyle:k={},onClick:b,onContextMenu:S,onDoubleClick:j,onMouseDown:w,onMouseUp:R,onMouseEnter:W,onMouseLeave:_,onMouseMove:z,onMouseOver:T,onMouseOut:A,onFocus:P,onBlur:M})=>{let[O,E]=(0,s.useState)(null),D=l-m;if(D<0)return null;let I=D*Math.max(.2,Math.min(.7,c)),L=Math.max(3,Math.floor(a)),N=[];for(let e=0;e<2*L;e++){let o=e%2==0?D:I,s=Math.PI/L*e-Math.PI/2,i=r+o*Math.cos(s),n=t+o*Math.sin(s);N.push(`${i},${n}`)}let $=N.join(" ");return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i.A,{id:e,ref:E,as:"polygon",className:y,points:$,fill:d,fillOpacity:p,stroke:u,strokeWidth:m,strokeOpacity:h,strokeDasharray:f?.toString(),opacity:x,onClick:b,onContextMenu:S,onDoubleClick:j,onMouseDown:w,onMouseUp:R,onMouseEnter:W,onMouseLeave:_,onMouseMove:z,onMouseOver:T,onMouseOut:A,onFocus:P,onBlur:M}),null!=v&&!1!==v&&(0,o.jsx)(n.m,{active:C,anchor:O,tooltipStyle:k,children:v})]})}}}]);