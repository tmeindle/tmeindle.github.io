"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[3],{"./src/shapes/Rect/Rect.stories.tsx"(e,t,r){r.r(t),r.d(t,{Basic:()=>n,CustomCSS:()=>p,Interactive:()=>h,Transparent:()=>c,WithBorderRadiusArray:()=>d,WithCustomTooltip:()=>u,WithTooltip:()=>m,__namedExportsOrder:()=>g,default:()=>l});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("storybook/actions"),s=r("./src/shapes/Rect/index.ts"),a=r("./src/stories/index.ts");function Template(e){let{width:t,height:r,onClick:i}=e;return(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{role:"img","aria-label":`Rectangle, width ${t??0}, height ${r??0}`,width:t,height:r,children:(0,o.jsx)(s.A,{...e})}),i&&(0,o.jsx)(a.r,{label:"Rectangle action",items:[`Select rectangle, width ${t??0}, height ${r??0}`],onSelect:(e,t)=>i(t)})]})}var l={title:"Shapes/Rect",component:s.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let n={render:Template,args:{width:120,height:80,fillColor:"#4cc9f0",strokeColor:"#4361ee",strokeWidth:2,borderRadius:12,opacity:1}},d={render:Template,args:{width:120,height:80,fillColor:"#f72585",strokeColor:"#b5179e",strokeWidth:3,borderRadius:[20,10,30,5],opacity:.9}},c={render:Template,args:{width:120,height:80,fillColor:"#b9fbc0",fillOpacity:.3,strokeColor:"#2d6a4f",strokeWidth:2,opacity:.5}},p={render:Template,args:{width:120,height:80,fillColor:"#ffd60a",strokeColor:"#ff6f00",strokeWidth:4,className:"dropShadow-nYavVBVpbc"}},h={render:Template,args:{width:120,height:80,fillColor:"#00b4d8",strokeColor:"#03045e",strokeWidth:2,borderRadius:8,onClick:(0,i.action)("Rect clicked")}},m={render:Template,args:{width:120,height:80,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,borderRadius:8,tooltipContent:"This is a rectangle with a tooltip",isTooltipActive:!0}},u={render:Template,args:{width:120,height:80,fillColor:"#f15bb5",strokeColor:"#9b5de5",strokeWidth:2,borderRadius:8,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Rectangle Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Width: 120px"}),(0,o.jsx)("li",{children:"Height: 80px"}),(0,o.jsx)("li",{children:"Fill: #f15bb5"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},g=["Basic","WithBorderRadiusArray","Transparent","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#4cc9f0',
    strokeColor: '#4361ee',
    strokeWidth: 2,
    borderRadius: 12,
    opacity: 1,
  },
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#f72585',
    strokeColor: '#b5179e',
    strokeWidth: 3,
    borderRadius: [20, 10, 30, 5],
    opacity: 0.9,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#b9fbc0',
    fillOpacity: 0.3,
    strokeColor: '#2d6a4f',
    strokeWidth: 2,
    opacity: 0.5,
  },
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#ffd60a',
    strokeColor: '#ff6f00',
    strokeWidth: 4,
    className: styles.dropShadow,
  },
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#00b4d8',
    strokeColor: '#03045e',
    strokeWidth: 2,
    borderRadius: 8,
    onClick: action('Rect clicked'),
  },
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#8338ec',
    strokeColor: '#3a0ca3',
    strokeWidth: 2,
    borderRadius: 8,
    tooltipContent: 'This is a rectangle with a tooltip',
    isTooltipActive: true,
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: '#f15bb5',
    strokeColor: '#9b5de5',
    strokeWidth: 2,
    borderRadius: 8,
    tooltipContent: (
      <div style={{ textAlign: 'left', padding: '2px' }}>
        <h4 style={{ margin: '0 0 5px 0' }}>Rectangle Info</h4>
        <ul style={{ margin: 0, paddingLeft: 15 }}>
          <li>Width: 120px</li>
          <li>Height: 80px</li>
          <li>Fill: #f15bb5</li>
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
}`,...u.parameters?.docs?.source}}}},"./src/shapes/Rect/index.ts"(e,t,r){r.d(t,{A:()=>Rect_Rect});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),s=r("./src/helpers/propertyUtils/propertyUtils.ts"),a=r("./src/components/SvgShape/index.ts"),l=r("./src/components/Tooltip/index.ts"),Rect_Rect=function Rect({id:e,x:t=0,y:r=0,width:n=0,height:d=0,borderRadius:c=0,fillColor:p,fillOpacity:h,strokeColor:m="black",strokeWidth:u=0,strokeOpacity:g,strokeDasharray:f,opacity:C,className:x,tooltipContent:k,isTooltipActive:b,tooltipStyle:$={},onClick:y,onContextMenu:R,onDoubleClick:T,onMouseDown:S,onMouseUp:v,onMouseEnter:w,onMouseLeave:j,onMouseMove:W,onMouseOver:M,onMouseOut:A,onFocus:_,onBlur:O}){let[B,E]=(0,i.useState)(null),F=u;2*u>Math.min(n,d)&&(F=Math.min(n,d)/2);let I={left:t+F/2,top:r+F/2,width:n-F,height:d-F},{borderRadiusTopLeft:L,borderRadiusTopRight:z,borderRadiusBottomLeft:D,borderRadiusBottomRight:N}=s.S(c);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(a.A,{id:e,ref:E,className:x,d:(({left:e,top:t,width:r,height:o,borderRadiusTopLeft:i,borderRadiusTopRight:s,borderRadiusBottomLeft:a,borderRadiusBottomRight:l})=>{let n=Math.min(.5*r,.5*o),d=Math.min(s,n),c=Math.min(l,n),p=Math.min(a,n),h=Math.min(i,n),m=Math.max(r-d-h,0),u=Math.max(r-p-c,0),g=Math.max(o-h-p,0),f=Math.max(o-d-c,0),C=`M ${e+h} ${t} h ${m} `,x=d?`a${d} ${d} 0 0 1 ${d} ${d} `:"",k=`v ${f} `,b=c?`a${c} ${c} 0 0 1 -${c} ${c} `:"",$=`h -${u} `,y=p?`a${p} ${p} 0 0 1 -${p} -${p} `:"",R=`v -${g} `,T=h?`a${h} ${h} 0 0 1 ${h} -${h} `:"";return`${C}${x}${k}${b}${$}${y}${R}${T} Z`})({...I,borderRadiusTopLeft:L,borderRadiusTopRight:z,borderRadiusBottomLeft:D,borderRadiusBottomRight:N}),fill:p,fillOpacity:h,stroke:m,strokeWidth:F,strokeOpacity:g,strokeDasharray:f?.toString(),opacity:C,onClick:y,onContextMenu:R,onDoubleClick:T,onMouseDown:S,onMouseUp:v,onMouseEnter:w,onMouseLeave:j,onMouseMove:W,onMouseOver:M,onMouseOut:A,onFocus:_,onBlur:O}),null!=k&&!1!==k&&(0,o.jsx)(l.m,{active:b,anchor:B,tooltipStyle:$,children:k})]})}},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions,E:()=>s});var o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),t.map((e,t)=>(0,o.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let i={control:"radio",options:["none","circle","arrow"]},s={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...i,name:"Section cap"},endCap:{...i,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);