"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["x8"],{"./src/components/withPositionProps/withPositionProps.stories.tsx"(e,s,t){t.r(s),t.d(s,{OffsetAxis:()=>c,__namedExportsOrder:()=>l,default:()=>d});var r,o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),i=t("./src/shapes/Axis/index.ts"),n=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");let a=(r=i.A,n.forwardRef(function RenderPositionedComponent(e,s){let{top:t,left:o,...i}=e,a={...i,x:o,y:t};return n.createElement(r,{...a,ref:s})}));var d={title:"Components/withPositionProps",component:a};let c={args:{left:20,top:30,length:160,orientation:"horizontal",tickValues:[0,80,160]},render:e=>(0,o.jsx)("svg",{width:200,height:60,children:(0,o.jsx)(a,{...e})})},l=["OffsetAxis"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { left: 20, top: 30, length: 160, orientation: 'horizontal', tickValues: [0, 80, 160] },
  render: (args) => (
    <svg width={200} height={60}>
      <PositionedAxis {...args} />
    </svg>
  ),
}`,...c.parameters?.docs?.source}}}}}]);