/*! LICENSE: components-Statistic-Statistic-stories.83c6ff46.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["pl"],{"./.storybook/Examples.module.scss"(e,t){t.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Statistic/Statistic.stories.tsx"(e,t,s){s.r(t),s.d(t,{DarkMode:()=>R,Default:()=>g,FrenchTrend:()=>S,Large:()=>v,LightMode:()=>w,RichContent:()=>f,Showcase:()=>m,Small:()=>h,TokenOverrides:()=>b,WithTrendDown:()=>x,WithTrendUp:()=>y,__namedExportsOrder:()=>T,default:()=>p});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("./.storybook/Examples.tsx");function storyTrendProps(e,t="en"){let{trend:s,trendValue:a,trendDescription:n,...i}=e;if(null==s)return i;let o="fr"===t?"12 %":"12%",d=(a??o).replace(/^[+-]/,""),l=0===Number.parseFloat(d)?o:d;if("fr"===t){let e={up:"Hausse de 12 pour cent",down:"Baisse de 12 pour cent",neutral:"Aucun changement"}[s];return{...i,trend:s,trendValue:"neutral"===s?"0 %":l,trendDescription:()=>e}}let c="neutral"===s?"0%":`${"up"===s?"+":"-"}${l}`,u=`${{up:"Increase",down:"Decrease",neutral:"No change"}[s]} ${c}`;return{...i,trend:s,trendValue:c,trendDescription:()=>u}}var i=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("../ui-base/src/utilities/forwardRef/index.ts");let d={up:"↑",down:"↓",neutral:"→"},l=o.R(function BaseStatisticRender({ref:e,label:t,value:s,trend:n,trendDescription:o,trendValue:l,className:c,style:u,id:p}){return(0,a.jsxs)("dl",{ref:e,className:i.A("statistic-dLnCSUwKKK",c),style:u,id:p,children:[(0,a.jsx)("dt",{children:t()}),(0,a.jsx)("dd",{className:"value-SE2ov4MYJc",children:s()}),(null!=n||null!=l)&&(0,a.jsxs)("dd",{className:"trend-ZuPqi2tADR",children:[null!=n&&(0,a.jsx)("span",{"aria-hidden":"true",className:"trendIcon-DAiNKRonz1",children:d[n]}),null!=l&&(0,a.jsx)("span",{className:"trendValue-MoMsly43mV","aria-hidden":null!=n||void 0,children:l}),null!=n&&(0,a.jsx)("span",{className:"trendDescription-DgW6v35g7S",children:o()})]})]})});l.__docgenInfo={description:`Unstyled statistic/KPI display primitive.

Uses a \`<dl>\` (description list) structure for semantic label–value pairing.
Authored interactive content retains its native behavior.
Base styling supplies structural layout and visually clips text-only trend narration. Themed typography,
colors, and nonzero spacing belong to the styled Statistic.

Trend indicators are \`aria-hidden="true"\` — the trend information is
conveyed via the caller-localized \`trendDescription\` render function.

@example
\`\`\`tsx
<BaseStatistic label={() => 'Revenue'} value={() => '$12,345'} trend="up" trendValue="+12%" trendDescription={() => 'Up 12 percent'} />
\`\`\``,methods:[],displayName:"BaseStatistic",props:{label:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric label content (e.g., () => 'Revenue')."},value:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric value content (e.g., () => '$12,345')."},trendValue:{required:!1,tsType:{name:"string"},description:'Trend text displayed alongside the indicator (e.g., "+12%").'},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML id attribute."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDListElement"}],raw:"Ref<HTMLDListElement>"},description:""}}};var c={statistic:"statistic-PBVd6zOpoX","trend-up":"trend-up-zSjuyfKkuX",trendUp:"trend-up-zSjuyfKkuX","trend-down":"trend-down-CA8R3f0EkH",trendDown:"trend-down-CA8R3f0EkH","trend-neutral":"trend-neutral-YmnMznkUA4",trendNeutral:"trend-neutral-YmnMznkUA4","size-sm":"size-sm-sJxH43y_fG",sizeSm:"size-sm-sJxH43y_fG","size-md":"size-md-Kr0czvwZig",sizeMd:"size-md-Kr0czvwZig","size-lg":"size-lg-L7dWHlyoQV",sizeLg:"size-lg-L7dWHlyoQV"};let u=o.R(function StatisticRender({ref:e,size:t="md",className:s,style:n,...o}){return(0,a.jsx)(l,{ref:e,className:i.A(c.statistic,c[`size-${t}`],o.trend&&c[`trend-${o.trend}`],s),style:n,...o})});u.__docgenInfo={description:"Styled statistic/KPI display.\n\nWraps `BaseStatistic` with themed visual design and size variants.\n\n@example\n```tsx\n<Statistic label={() => 'Revenue'} value={() => '$12,345'} trend=\"up\" trendValue=\"+12%\" trendDescription={() => 'Up 12 percent'} size=\"lg\" />\n```",methods:[],displayName:"Statistic",props:{label:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric label content (e.g., () => 'Revenue')."},value:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric value content (e.g., () => '$12,345')."},trendValue:{required:!1,tsType:{name:"string"},description:'Trend text displayed alongside the indicator (e.g., "+12%").'},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML id attribute."},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size variant. @default 'md'",defaultValue:{value:"'md'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDListElement"}],raw:"Ref<HTMLDListElement>"},description:""}}};var p={title:"Components/Statistic",component:u,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"]},trend:{control:"select",options:[void 0,"up","down","neutral"]},trendValue:{control:!1},trendDescription:{control:!1}},render:e=>(0,a.jsx)(u,{...storyTrendProps(e)})};let m={name:"Trends and sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(n.U,{label:"Statistic comparison",rowHeading:"Trend",rows:["up","down","neutral"],columns:n.L,cell:(e,t)=>(0,a.jsx)(u,{size:t,trend:e,label:()=>"Weekly orders",value:()=>"128",trendValue:{up:"+8%",down:"−8%",neutral:"0%"}[e],trendDescription:()=>({up:"Increased by 8%",down:"Decreased by 8%",neutral:"No change"})[e]})})},g={args:{label:()=>"Revenue",value:()=>"$12,345",size:"md"}},y={args:{label:()=>"Revenue",value:()=>"$12,345",trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%",size:"md"}},x={args:{label:()=>"Active Users",value:()=>"1,234",trend:"down",trendValue:"-5.3%",trendDescription:()=>"Decrease -5.3%",size:"md"}},h={args:{label:()=>"Conversion",value:()=>"3.2%",trend:"up",trendValue:"+0.5%",trendDescription:()=>"Increase +0.5%",size:"sm"}},v={args:{label:()=>"Total Sales",value:()=>"$1,234,567",trend:"up",trendValue:"+23%",trendDescription:()=>"Increase +23%",size:"lg"}},f={args:{label:()=>(0,a.jsx)("abbr",{title:"Annual recurring revenue",children:"ARR"}),value:()=>(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{children:"$"}),"12,345"]}),trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%",size:"lg"}},b={args:y.args,render:e=>(0,a.jsx)(u,{...storyTrendProps(e),style:{"--ui-statistic-gap":"var(--ui-base-spacing-12)","--ui-statistic-trend-gap":"var(--ui-base-spacing-8)","--ui-statistic-value-font-weight":"var(--ui-font-weight-semi-bold)"}})},S={render:e=>(0,a.jsx)(u,{...storyTrendProps(e,"fr")}),args:{label:()=>"Revenu",value:()=>"100 euros",trend:"up",trendValue:"12 %",trendDescription:()=>"Hausse de 12 pour cent"},decorators:[e=>(0,a.jsx)("section",{lang:"fr",children:(0,a.jsx)(e,{})})]},w={args:g.args,globals:{theme:"light"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},R={args:g.args,globals:{theme:"dark"},decorators:[e=>(0,a.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,a.jsx)(e,{})})]},T=["Showcase","Default","WithTrendUp","WithTrendDown","Small","Large","RichContent","TokenOverrides","FrenchTrend","LightMode","DarkMode"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Trends and sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleMatrix label="Statistic comparison" rowHeading="Trend" rows={['up', 'down', 'neutral'] as const} columns={sizes} cell={(trend, size) => <Statistic size={size} trend={trend} label={() => 'Weekly orders'} value={() => '128'} trendValue={{
    up: '+8%',
    down: '−8%',
    neutral: '0%'
  }[trend]} trendDescription={() => ({
    up: 'Increased by 8%',
    down: 'Decreased by 8%',
    neutral: 'No change'
  })[trend]} />} />
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345',
    size: 'md'
  }
}`,...g.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345',
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%',
    size: 'md'
  }
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Active Users',
    value: () => '1,234',
    trend: 'down',
    trendValue: '-5.3%',
    trendDescription: () => 'Decrease -5.3%',
    size: 'md'
  }
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Conversion',
    value: () => '3.2%',
    trend: 'up',
    trendValue: '+0.5%',
    trendDescription: () => 'Increase +0.5%',
    size: 'sm'
  }
}`,...h.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Total Sales',
    value: () => '$1,234,567',
    trend: 'up',
    trendValue: '+23%',
    trendDescription: () => 'Increase +23%',
    size: 'lg'
  }
}`,...v.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => <abbr title="Annual recurring revenue">ARR</abbr>,
    value: () => <>\r
        <span>$</span>12,345\r
      </>,
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%',
    size: 'lg'
  }
}`,...f.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: WithTrendUp.args,
  render: args => <Statistic {...storyTrendProps(args)} style={{
    '--ui-statistic-gap': 'var(--ui-base-spacing-12)',
    '--ui-statistic-trend-gap': 'var(--ui-base-spacing-8)',
    '--ui-statistic-value-font-weight': 'var(--ui-font-weight-semi-bold)'
  }} />
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <Statistic {...storyTrendProps(args, 'fr')} />,
  args: {
    label: () => 'Revenu',
    value: () => '100 euros',
    trend: 'up',
    trendValue: '12 %',
    trendDescription: () => 'Hausse de 12 pour cent'
  },
  decorators: [(Story: StoryFn) => <section lang="fr">\r
        <Story />\r
      </section>]
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...w.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: Default.args,
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...R.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,s,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(t=0;t<n;t++)e[t]&&(s=r(e[t]))&&(a&&(a+=" "),a+=s)}else for(s in e)e[s]&&(a&&(a+=" "),a+=s);return a}t.A=function clsx(){for(var e,t,s=0,a="",n=arguments.length;s<n;s++)(e=arguments[s])&&(t=r(e))&&(a&&(a+=" "),a+=t);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),i=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,d=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,s){var a,i={},c=null,u=null;for(a in void 0!==s&&(c=""+s),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(u=t.ref),t)o.call(t,a)&&!l.hasOwnProperty(a)&&(i[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps)void 0===i[a]&&(i[a]=t[a]);return{$$typeof:n,type:e,key:c,ref:u,props:i,_owner:d.current}}t.Fragment=i,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,t,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let n=parseInt(a.version.split(".")[0],10)>=19;function forwardRef(e){return n?e:(0,a.forwardRef)((t,s)=>e({...t,ref:s??void 0}))}s.d(t,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,t,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=s("./.storybook/Examples.module.scss");let o={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return o[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,a.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:t}){return(0,a.jsxs)("section",{className:i.A.example,children:[(0,a.jsx)("h3",{className:i.A.label,children:e}),t]})}function ExampleMatrix({label:e,rowHeading:t,rows:s,columns:o,cell:d}){let l=(0,n.useId)();return(0,a.jsx)("div",{"aria-labelledby":l,className:i.A.matrix,role:"region",tabIndex:0,children:(0,a.jsxs)("table",{children:[(0,a.jsx)("caption",{id:l,children:e}),(0,a.jsx)("thead",{children:(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{scope:"col",children:t}),o.map(e=>(0,a.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,a.jsx)("tbody",{children:s.map(e=>(0,a.jsxs)("tr",{children:[(0,a.jsx)("th",{scope:"row",children:exampleLabel(e)}),o.map(t=>(0,a.jsx)("td",{children:d(e,t)},t))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},s.d(t,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);