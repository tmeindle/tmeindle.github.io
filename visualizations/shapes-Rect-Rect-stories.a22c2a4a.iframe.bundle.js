"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[3],{"./src/shapes/Rect/Rect.stories.tsx"(e,r,t){t.r(r),t.d(r,{Basic:()=>l,CustomCSS:()=>h,Interactive:()=>n,Transparent:()=>c,WithBorderRadiusArray:()=>d,WithCustomTooltip:()=>g,WithTooltip:()=>p,__namedExportsOrder:()=>m,default:()=>a});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=t("./src/shapes/Rect/index.ts"),s=t("./src/stories/index.ts");let Template=e=>(0,o.jsxs)("div",{children:[(0,o.jsx)("svg",{role:"img","aria-label":`Rectangle, width ${e.width??0}, height ${e.height??0}`,width:e.width,height:e.height,children:(0,o.jsx)(i.A,{...e})}),e.onClick&&(0,o.jsx)(s.r,{label:"Rectangle action",items:[`Select rectangle, width ${e.width??0}, height ${e.height??0}`],onSelect:(r,t)=>e.onClick?.(t)})]});var a={title:"Shapes/Rect",component:i.A,argTypes:{onClick:{action:"clicked"},onMouseEnter:{action:"mouse entered"}}};let l={render:Template,args:{width:120,height:80,fillColor:"#4cc9f0",strokeColor:"#4361ee",strokeWidth:2,borderRadius:12,opacity:1}},d={render:Template,args:{width:120,height:80,fillColor:"#f72585",strokeColor:"#b5179e",strokeWidth:3,borderRadius:[20,10,30,5],opacity:.9}},c={render:Template,args:{width:120,height:80,fillColor:"#b9fbc0",fillOpacity:.3,strokeColor:"#2d6a4f",strokeWidth:2,opacity:.5}},h={render:Template,args:{width:120,height:80,fillColor:"#ffd60a",strokeColor:"#ff6f00",strokeWidth:4,className:"dropShadow-nYavVBVpbc"}},n={render:Template,args:{width:120,height:80,fillColor:"#00b4d8",strokeColor:"#03045e",strokeWidth:2,borderRadius:8,onClick:()=>alert("Rect clicked!")}},p={render:Template,args:{width:120,height:80,fillColor:"#8338ec",strokeColor:"#3a0ca3",strokeWidth:2,borderRadius:8,tooltipContent:"This is a rectangle with a tooltip",isTooltipActive:!0}},g={render:Template,args:{width:120,height:80,fillColor:"#f15bb5",strokeColor:"#9b5de5",strokeWidth:2,borderRadius:8,tooltipContent:(0,o.jsxs)("div",{style:{textAlign:"left",padding:"2px"},children:[(0,o.jsx)("h4",{style:{margin:"0 0 5px 0"},children:"Rectangle Info"}),(0,o.jsxs)("ul",{style:{margin:0,paddingLeft:15},children:[(0,o.jsx)("li",{children:"Width: 120px"}),(0,o.jsx)("li",{children:"Height: 80px"}),(0,o.jsx)("li",{children:"Fill: #f15bb5"})]})]}),isTooltipActive:!0,tooltipStyle:{placement:"right",backgroundColor:"rgba(0, 0, 0, 0.85)",padding:"10px 14px",borderRadius:"6px"}}},m=["Basic","WithBorderRadiusArray","Transparent","CustomCSS","Interactive","WithTooltip","WithCustomTooltip"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#4cc9f0",
    strokeColor: "#4361ee",
    strokeWidth: 2,
    borderRadius: 12,
    opacity: 1,
  },
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#f72585",
    strokeColor: "#b5179e",
    strokeWidth: 3,
    borderRadius: [20, 10, 30, 5],
    opacity: 0.9,
  },
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#b9fbc0",
    fillOpacity: 0.3,
    strokeColor: "#2d6a4f",
    strokeWidth: 2,
    opacity: 0.5,
  },
}`,...c.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#ffd60a",
    strokeColor: "#ff6f00",
    strokeWidth: 4,
    className: styles.dropShadow,
  },
}`,...h.parameters?.docs?.source}}},n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#00b4d8",
    strokeColor: "#03045e",
    strokeWidth: 2,
    borderRadius: 8,
    onClick: () => alert("Rect clicked!"),
  },
}`,...n.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#8338ec",
    strokeColor: "#3a0ca3",
    strokeWidth: 2,
    borderRadius: 8,
    tooltipContent: "This is a rectangle with a tooltip",
    isTooltipActive: true,
  },
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: Template,
  args: {
    width: 120,
    height: 80,
    fillColor: "#f15bb5",
    strokeColor: "#9b5de5",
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
}`,...g.parameters?.docs?.source}}}},"./src/stories/index.ts"(e,r,t){t.d(r,{r:()=>StoryActions});var o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:r,onSelect:t}){return(0,o.jsxs)("fieldset",{children:[(0,o.jsx)("legend",{children:e}),r.map((e,r)=>(0,o.jsx)("button",{type:"button",onClick:e=>t(r,e),children:e},r))]})}}}]);