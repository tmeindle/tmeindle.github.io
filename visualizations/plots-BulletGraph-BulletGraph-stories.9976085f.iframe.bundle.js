"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([[25],{"./src/plots/BulletGraph/BulletGraph.stories.tsx"(e,t,r){r.r(t),r.d(t,{Forecast:()=>w,IndependentColumns:()=>b,IndependentScales:()=>v,LowerIsBetter:()=>C,QuarterlySales:()=>S,SelectMeasure:()=>M,SignedValues:()=>k,TruncatedScale:()=>B,Vertical:()=>y,__namedExportsOrder:()=>$,default:()=>j});var a=r("storybook/actions"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),o=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),n=r("./src/frames/CartesianPlot/index.ts"),i=r("./src/shapes/Bullet/index.ts"),l=r("./src/types/events/events.ts"),c=r("./src/shapes/Axis/index.ts"),d=r("./src/shapes/Label/index.ts"),h=r("./node_modules/.pnpm/d3-scale@4.0.3/node_modules/d3-scale/dist/d3-scale.mjs");let m={horizontal:22,vertical:48};function getLabelSpace(e,t){if("number"==typeof t){if(!Number.isFinite(t)||t<0)throw RangeError("BulletGraph labelSpace must be finite and nonnegative");return t}return e?44:120}function calculateDomains(e){let t=0,r=0;for(let{domain:a,value:s,comparisons:o=[],thresholds:n=[],projection:i}of e)if(!a)for(let e of[s,i??0,...o,...n])t=Math.min(t,e),r=Math.max(r,e);let a=[t,t===r?1:r];return{xDomain:a,yDomain:a}}function useBulletLayout_useBulletLayout(e){let{data:t,vertical:r=!1,config:a}=e,{xScale:s,yScale:o,invertYAxis:i,contentLeft:l,contentTop:c,contentWidth:d,contentHeight:u}=n.j({...e,calculateDomains}),p=a?.paddingInner??8;if(!Number.isFinite(p)||p<0)throw RangeError("BulletGraph paddingInner must be finite and nonnegative");if(!t.length||d<=0||u<=0)return[];let g=t.some(({name:e,units:t})=>e||t)&&a?.labelSpace!=="outside"?getLabelSpace(r,a?.labelSpace):0,f=r?u:d,x=f-g,j=((r?d:u)-p*(t.length-1))/t.length,v=t.some(({domain:e,axis:t})=>e&&!1!==t)?m[r?"vertical":"horizontal"]:0,b=j-v;if(b<=0||x<=0)return[];let S=r?o:s;if(S&&g){let e=S.range().map(e=>e/f*x);S=S.copy().range(e)}let y=S?.domain()??[0,x];return t.flatMap((e,t)=>{let a,s=e.domain??y,o=Number(s[0]),n=Number(s[s.length-1]);if(!Number.isFinite(o)||!Number.isFinite(n))throw RangeError("BulletGraph domains must be finite");if(o===n)return[];let d=e.domain&&h.m().domain(e.domain).range(r&&!i?[x,0]:[0,x]),project=e=>{if(!Number.isFinite(e))throw RangeError("BulletGraph measures must be finite");return d?d(e):S?S(e):r&&i?x-e:e},m=Math.min(o,n),u=Math.max(o,n),f=project(m)>project(u),k=t*(j+p);if(d&&!1!==e.axis){let t=e.axis?.tickCount??Math.max(1,Math.min(5,Math.floor(x/55)));if(!Number.isSafeInteger(t)||t<=0)throw RangeError("BulletGraph tickCount must be a positive integer");a=d.ticks(t).map(e=>({value:e,position:d(e)}))}return{datum:e,index:t,x:l+(r?k+v:g),y:c+(r?g:k),width:r?b:x,height:r?x:b,vertical:r,ticks:a,baseline:m<=0&&u>=0?project(0):null,value:project(e.value),comparisons:e.comparisons?.map(project),thresholds:e.thresholds?.map(project),projection:void 0===e.projection?void 0:project(e.projection),reverseRanges:f!==(e.lowerIsBetter??!1)}})}function getBulletLabelProps(e,{width:t,height:r},a,{left:s=0,top:o=0}={}){let{x:n,y:i,vertical:l}=e;return{x:s+n+(l?(e.width-t)/2:-a-t),y:o+i+(l?-a-r:(e.height-r)/2),width:t,height:r,anchor:l?"bottomCenter":"centerRight"}}function BulletGuides({datum:e,geometry:t,ticks:r,labelSpace:a}){let{x:o,y:n,width:i,height:l,vertical:h}=t,{name:u,units:p,axis:g}=e,f=getLabelSpace(h,a),x=(u||p)&&f>12;if(!x&&!r)return null;let j=h?{width:i,height:f-12}:{width:f-12,height:32},v=!1===g?String:g?.tickFormat??String,b=h?l:i,S=h?m.vertical-8:52;return(0,s.jsxs)("g",{pointerEvents:"none",children:[x&&(0,s.jsx)(d.A,{...getBulletLabelProps(t,j,12),fontSize:13,ellipsis:!0,text:[...u?[{text:u,fontWeight:600}]:[],...p?[{text:u?`
${p}`:p,fontSize:11}]:[]]}),r&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(c.A,{x:o,y:h?n:n+l,length:b,orientation:h?"vertical":"horizontal",tickAnchor:h?"end":"start",tickSize:5,tickValues:r.map(({position:e})=>e),strokeColor:"#aab2ba"}),r.map(({value:e,position:t})=>(0,s.jsx)(d.A,{x:h?o-m.vertical:o+t-S/2,y:h?n+t-8:n+l+6,width:S,height:16,anchor:h?"centerRight":"center",fontSize:11,text:v(e)},e))]})]})}function BulletGraph(e){let{data:t,config:r}=e,a=useBulletLayout_useBulletLayout(e),c=l.G(r,e=>({datum:t[e],index:e}));return(0,s.jsx)(n.A,{...e,children:a.map(({datum:e,index:t,ticks:a,...n})=>(0,s.jsxs)(o.Fragment,{children:[(0,s.jsx)(i.A,{...n,truncatedMarker:e.style?.truncatedMarker??r?.truncatedMarker,fillColor:e.style?.fillColor??r?.fillColor,projectionColor:e.style?.projectionColor??r?.projectionColor,comparisonColors:e.style?.comparisonColors??r?.comparisonColors,comparisonWidth:e.style?.comparisonWidth??r?.comparisonWidth,rangeColors:e.style?.rangeColors??r?.rangeColors,opacity:e.style?.opacity??r?.opacity,className:e.style?.className??r?.className,...l.h(c,t)}),(0,s.jsx)(BulletGuides,{datum:e,geometry:n,ticks:a,labelSpace:r?.labelSpace})]},t))})}var u=r("./node_modules/.pnpm/d3-array@3.2.5/node_modules/d3-array/dist/d3-array.mjs"),p=r("./src/frames/Plot/index.ts"),g=r("./src/stories/index.ts"),f=r("./src/plots/LabelPlot/index.ts");function TickLabels({values:e,vertical:t,left:r=0,top:a=0,height:o=0,...n}){return(0,s.jsx)("g",{pointerEvents:"none","aria-hidden":"true",children:(0,s.jsx)(f.A,{...n,height:o,className:"tick-labels",left:r-(t?56:22),top:a+(t?-9:o+8),data:e.map(e=>({x:t?0:e,y:t?e:0,label:String(e)})),config:{anchor:t?"centerRight":"center",width:44,height:18,fillColor:"#222"}})})}function BulletChart({data:e,min:t,max:r,config:a,vertical:o=!1,width:i=620,height:l=220,title:c,description:d}){let h=u.Ce(t,r,5),m=e.map(({name:e,units:t,value:r,comparisons:a,projection:s,thresholds:o})=>[`${e} ${r}`,t,a?.length&&`comparisons ${a.join(" and ")}`,void 0!==s&&`forecast ${s}`,o?.length&&`thresholds ${o.join(", ")}`].filter(Boolean).join(", ")),p={vertical:o,data:e,config:{paddingInner:o?56:18,labelSpace:"outside",...a}};return(0,s.jsxs)("figure",{style:{margin:0,fontFamily:"Arial, sans-serif",color:"#151a20",width:i},children:[(0,s.jsxs)("figcaption",{style:{marginBottom:16},children:[(0,s.jsx)("strong",{style:{fontSize:19},children:c}),(0,s.jsx)("div",{style:{fontSize:13,marginTop:6,lineHeight:1.45,color:"#49535f"},children:d})]}),(0,s.jsx)("div",{role:"img","aria-label":`${c}. ${m.join(". ")}.`,children:(0,s.jsxs)(n.h,{width:i,height:l,padding:o?[50,26,12,46]:[4,24,24,120],...o?{yMin:t,yMax:r}:{xMin:t,xMax:r},axes:[{position:o?"left":"bottom",tickValues:h,style:{tickSize:6,strokeColor:"#aab2ba",strokeWidth:1}}],children:[(0,s.jsx)(BulletGraph,{...p,className:"bullets"}),(0,s.jsx)(TickLabels,{values:h,vertical:o})]})}),a?.onClick&&(0,s.jsx)(g.r,{label:"Select a measure",items:e.map(({name:e,value:t})=>`${e} ${t}`),onSelect:(t,r)=>a.onClick?.({datum:e[t],index:t,event:r})})]})}let x=[{name:"Revenue",units:"USD thousands",domain:[0,300],value:265,thresholds:[150,225],comparisons:[250]},{name:"Margin",units:"Percent",domain:[0,30],value:22,thresholds:[15,25],comparisons:[27],axis:{tickFormat:e=>`${e}%`}},{name:"Costs",units:"USD thousands",domain:[-120,0],value:-64,thresholds:[-80,-40],comparisons:[-45]},{name:"Orders",units:"Count",domain:[0,2500],value:1650,thresholds:[1250,2e3],comparisons:[2100],axis:{tickFormat:e=>e.toLocaleString("en-US")}},{name:"Satisfaction",units:"Out of 5",domain:[0,5],value:4.6,thresholds:[2.5,4],comparisons:[4.5]}];function IndependentMetrics({vertical:e=!1}){let t=x.map(({name:e,value:t,units:r,comparisons:a,thresholds:s})=>`${e} ${t} ${r}, target ${a?.[0]}, thresholds ${s?.join(" and ")}`);return(0,s.jsxs)("figure",{style:{margin:0,fontFamily:"Arial, sans-serif",color:"#151a20"},children:[(0,s.jsx)("figcaption",{style:{marginBottom:12,fontSize:19,fontWeight:600},children:"Year to date"}),(0,s.jsx)("div",{role:"img","aria-label":t.join(". "),children:(0,s.jsx)(p.A,{width:e?780:576,height:e?340:312,padding:e?[0,4,10,0]:[0,22,0,8],children:(0,s.jsx)(BulletGraph,{data:x,vertical:e,config:{paddingInner:e?22:12}})})})]})}var j={title:"Plots/BulletGraph",component:BulletGraph,parameters:{layout:"centered"},tags:["autodocs"]};let v={render:IndependentMetrics,args:{vertical:!1}},b={render:IndependentMetrics,args:{vertical:!0}},S={render:BulletChart,args:{title:"Quarterly sales ($ thousands)",description:"The black bar shows sales to date. The black line marks the target and the gray line shows last quarter.",min:0,max:500,data:[{name:"North",value:382,comparisons:[425,320],thresholds:[220,350]},{name:"Central",value:348,comparisons:[310,265],thresholds:[180,300]},{name:"South",value:196,comparisons:[350,228],thresholds:[210,310]}]}},y={render:BulletChart,args:{...S.args,vertical:!0,width:410,height:350}},k={render:BulletChart,args:{title:"Operating margin (%)",description:"Losses extend left of zero. The line marks the planned margin.",min:-10,max:20,height:150,data:[{name:"Retail",value:-4,comparisons:[6],thresholds:[0,8]},{name:"Wholesale",value:13,comparisons:[12],thresholds:[0,8]}]}},B={render:BulletChart,args:{title:"On-time deliveries (%)",description:"Dots and crosses show actual rates. The open rings show forecasts and the lines mark targets.",min:90,max:100,height:140,data:[{name:"Local",value:98.6,projection:96.8,comparisons:[98],thresholds:[94,97]},{name:"Regional",value:95.7,projection:97.2,comparisons:[98],thresholds:[94,97],style:{truncatedMarker:"x"}}]}},C={render:BulletChart,args:{title:"Wait time (minutes)",description:"Shorter waits are better. The line marks the limit and the lightest band shows the shortest waits.",min:0,max:30,height:86,data:[{name:"Support",value:12,comparisons:[10],thresholds:[10,20],lowerIsBetter:!0}]}},w={render:BulletChart,args:{title:"Monthly bookings ($ thousands)",description:"A lighter extension shows growth. An open ring marks a lower forecast. Lines mark targets.",min:0,max:500,height:150,data:[{name:"Enterprise",value:285,projection:425,comparisons:[400],thresholds:[200,360]},{name:"Retail",value:370,projection:295,comparisons:[320],thresholds:[160,300]}],config:{fillColor:"#113649",projectionColor:"#48859e",rangeColors:["#b0c9d3","#cedee5","#edf4f7"]}}},M={render:BulletChart,args:{...S.args,config:{onClick:(0,a.action)("Selected measure")}}},$=["IndependentScales","IndependentColumns","QuarterlySales","Vertical","SignedValues","TruncatedScale","LowerIsBetter","Forecast","SelectMeasure"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: IndependentMetrics,
  args: { vertical: false },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: IndependentMetrics,
  args: { vertical: true },
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    title: 'Quarterly sales ($ thousands)',
    description:
      'The black bar shows sales to date. The black line marks the target and the gray line shows last quarter.',
    min: 0,
    max: 500,
    data: [
      { name: 'North', value: 382, comparisons: [425, 320], thresholds: [220, 350] },
      { name: 'Central', value: 348, comparisons: [310, 265], thresholds: [180, 300] },
      { name: 'South', value: 196, comparisons: [350, 228], thresholds: [210, 310] },
    ],
  },
}`,...S.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    ...QuarterlySales.args,
    vertical: true,
    width: 410,
    height: 350,
  },
}`,...y.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    title: 'Operating margin (%)',
    description: 'Losses extend left of zero. The line marks the planned margin.',
    min: -10,
    max: 20,
    height: 150,
    data: [
      { name: 'Retail', value: -4, comparisons: [6], thresholds: [0, 8] },
      { name: 'Wholesale', value: 13, comparisons: [12], thresholds: [0, 8] },
    ],
  },
}`,...k.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    title: 'On-time deliveries (%)',
    description: 'Dots and crosses show actual rates. The open rings show forecasts and the lines mark targets.',
    min: 90,
    max: 100,
    height: 140,
    data: [
      { name: 'Local', value: 98.6, projection: 96.8, comparisons: [98], thresholds: [94, 97] },
      {
        name: 'Regional',
        value: 95.7,
        projection: 97.2,
        comparisons: [98],
        thresholds: [94, 97],
        style: { truncatedMarker: 'x' },
      },
    ],
  },
}`,...B.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    title: 'Wait time (minutes)',
    description: 'Shorter waits are better. The line marks the limit and the lightest band shows the shortest waits.',
    min: 0,
    max: 30,
    height: 86,
    data: [{ name: 'Support', value: 12, comparisons: [10], thresholds: [10, 20], lowerIsBetter: true }],
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: {
    title: 'Monthly bookings ($ thousands)',
    description: 'A lighter extension shows growth. An open ring marks a lower forecast. Lines mark targets.',
    min: 0,
    max: 500,
    height: 150,
    data: [
      { name: 'Enterprise', value: 285, projection: 425, comparisons: [400], thresholds: [200, 360] },
      { name: 'Retail', value: 370, projection: 295, comparisons: [320], thresholds: [160, 300] },
    ],
    config: { fillColor: '#113649', projectionColor: '#48859e', rangeColors: ['#b0c9d3', '#cedee5', '#edf4f7'] },
  },
}`,...w.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: BulletChart,
  args: { ...QuarterlySales.args, config: { onClick: action('Selected measure') } },
}`,...M.parameters?.docs?.source}}}},"./src/helpers/getBarBounds/getBarBounds.ts"(e,t,r){function getBarBounds(e,t,r,a,s){let o=Math.min(a,s),n=Math.abs(s-a);return e?{left:t,top:o,width:r,height:n}:{left:o,top:t,width:n,height:r}}r.d(t,{},{h:getBarBounds})},"./src/shapes/Bullet/index.ts"(e,t,r){r.d(t,{A:()=>c});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),s=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js"),o=r("./src/components/SvgShape/index.ts"),n=r("./src/helpers/getBarBounds/getBarBounds.ts"),i=r("./src/shapes/withOccurrenceKeys/withOccurrenceKeys.ts");let l={2:["#a6a6a6","#e6e6e6"],3:["#999999","#bfbfbf","#e6e6e6"],4:["#808080","#a6a6a6","#cccccc","#e6e6e6"],5:["#808080","#a6a6a6","#cccccc","#e6e6e6","#f7f7f7"]};var c=(0,s.forwardRef)(function BulletShape({x:e=0,y:t=0,width:r,height:s,vertical:c=!1,baseline:d=0,value:h,projection:m,comparisons:u=[],thresholds:p=[],reverseRanges:g=!1,truncatedMarker:f="dot",fillColor:x="#000",projectionColor:j="#666",comparisonColors:v,comparisonWidth:b,rangeColors:S,...y},k){if(p.length>4||u.length>2)throw RangeError("Bullet accepts at most four thresholds and two comparisons");if(![e,t,r,s,d??0,h,m??0,...p,...u].every(Number.isFinite))throw RangeError("Bullet coordinates must be finite");if(r<=0||s<=0)return null;let B=c?s:r,C=c?r:s,w=C/2,M=c?w:h,$=c?h:w,A=C/6,L=null!==d&&void 0!==m&&(m>h&&h>=d||m<h&&h<=d),clamp=e=>Math.max(0,Math.min(B,e)),R=p.length?[...p].sort((e,t)=>e-t).concat(B):[],_=b??Math.min(3,C/10);if(!Number.isFinite(_)||_<0)throw RangeError("Bullet comparisonWidth must be finite and nonnegative");function interval(e,t,r){let a=n.h(c,w-r/2,r,clamp(e),clamp(t));return{x:a.left,y:a.top,width:a.width,height:a.height}}return(0,a.jsxs)("g",{...y,ref:k,transform:`translate(${e}, ${t})`,children:[i.w(R,String).map(({key:e,value:t},r)=>{let s=g?R.length-1-r:r;return(0,a.jsx)(o.A,{as:"rect",...interval(R[r-1]??0,t,C),fill:S?.[s]??l[R.length][s],stroke:"none",shapeRendering:"crispEdges"},e)}),i.w(u,String).map(({key:e,value:t},r)=>t<0||t>B?null:(0,a.jsx)(o.A,{as:"line",x1:c?C/6:t,y1:c?t:C/6,x2:c?5*C/6:t,y2:c?t:5*C/6,stroke:v?.[r]??(0===r?"#000":"#404040"),strokeWidth:_},e)),L&&(0,a.jsx)(o.A,{as:"rect",...interval(h,m,C/3),fill:j,stroke:"none"}),null!==d&&(0,a.jsx)(o.A,{as:"rect",...interval(d,h,C/3),fill:x,stroke:"none"}),void 0!==m&&!L&&m>=0&&m<=B&&(0,a.jsxs)("g",{transform:`translate(${c?w:m}, ${c?m:w})`,children:[(0,a.jsx)(o.A,{as:"circle",r:C/3,fill:"none",stroke:"white",strokeWidth:C/8}),(0,a.jsx)(o.A,{as:"circle",r:C/3,fill:"none",stroke:j,strokeWidth:C/14})]}),null===d&&h>=0&&h<=B&&("x"===f?(0,a.jsx)(o.A,{as:"path",d:`M${M-A},${$-A}L${M+A},${$+A}M${M-A},${$+A}L${M+A},${$-A}`,fill:"none",stroke:x,strokeWidth:C/12}):(0,a.jsx)(o.A,{as:"circle",cx:M,cy:$,r:A,fill:x,stroke:"none"}))]})})},"./src/stories/index.ts"(e,t,r){r.d(t,{r:()=>StoryActions,E:()=>o});var a=r("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js");function StoryActions({label:e,items:t,onSelect:r}){return(0,a.jsxs)("fieldset",{children:[(0,a.jsx)("legend",{children:e}),t.map((e,t)=>(0,a.jsx)("button",{type:"button",onClick:e=>r(t,e),children:e},t))]})}let s={control:"radio",options:["none","circle","arrow"]},o={curveType:{control:"select",options:["linear","basis","monotoneX","cardinal","catmullRom","natural","step"]},startCap:{...s,name:"Section cap"},endCap:{...s,name:"Label cap"},capSize:{control:{type:"range",min:0,max:12,step:1}}}}}]);
//# sourceMappingURL=plots-BulletGraph-BulletGraph-stories.9976085f.iframe.bundle.js.map