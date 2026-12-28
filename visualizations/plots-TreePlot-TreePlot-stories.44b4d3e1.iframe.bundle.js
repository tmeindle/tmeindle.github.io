"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["x"],{"./src/plots/TreePlot/TreePlot.stories.tsx"(r,e,t){t.r(e);var s=t("./src/plots/TreePlot/index.ts"),a=t("./src/plots/TreePlot/stories/index.ts");e.default={title:"Plots/TreePlot",component:s.A,parameters:{layout:"centered"},tags:["autodocs"]};let o={render:a.i,args:{width:580},argTypes:{width:{control:{type:"range",min:380,max:820,step:20}}}},i={...o,args:{...o.args,data:a.Y,title:"Library sections",height:290}},c={...o,args:{...o.args,data:a.J,title:"Routes from Central",height:290,config:{radius:5}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: Orchard,
  args: { width: 580 },
  argTypes: { width: { control: { type: 'range', min: 380, max: 820, step: 20 } } },
}`,...o.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...ByDepth,
  args: { ...ByDepth.args, data: library, title: 'Library sections', height: 290 },
}`,...i.parameters?.docs?.source},description:{story:"Two equal branches use separate colors for fiction and nonfiction.",...i.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  ...ByDepth,
  args: { ...ByDepth.args, data: routes, title: 'Routes from Central', height: 290, config: { radius: 5 } },
}`,...c.parameters?.docs?.source},description:{story:"Market is one stop from Central. The airport terminals are four stops away.",...c.parameters?.docs?.description}}},t.d(e,{},{ByDepth:o,LibrarySections:i,TransitRoutes:c,__namedExportsOrder:["ByDepth","LibrarySections","TransitRoutes"]})}}]);