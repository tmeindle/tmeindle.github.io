/*! LICENSE: base-BaseStatistic-BaseStatistic-stories.cc4e6fd6.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([[2],{"./src/base/BaseStatistic/BaseStatistic.stories.tsx"(e,t,n){n.r(t),n.d(t,{Default:()=>c,FrenchTrend:()=>g,RichContent:()=>f,WithNeutralTrend:()=>m,WithTrendDown:()=>p,WithTrendUp:()=>u,__namedExportsOrder:()=>v,default:()=>l});var s=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=n("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=n("./src/utilities/forwardRef/index.ts");let i={up:"↑",down:"↓",neutral:"→"},d=o.R(function BaseStatisticRender({ref:e,label:t,value:n,trend:o,trendDescription:d,trendValue:l,className:c,style:u,id:p}){return(0,s.jsxs)("dl",{ref:e,className:a.A("statistic-d9A3mx35Vi",c),style:u,id:p,children:[(0,s.jsx)("dt",{children:t()}),(0,s.jsx)("dd",{className:"value-J6CAsquCFp",children:n()}),(null!=o||null!=l)&&(0,s.jsxs)("dd",{className:"trend-PmoY3tv0NV",children:[null!=o&&(0,s.jsx)("span",{"aria-hidden":"true",className:"trendIcon-rzbVG3Kg48",children:i[o]}),null!=l&&(0,s.jsx)("span",{className:"trendValue-zcu9rHiot8","aria-hidden":null!=o||void 0,children:l}),null!=o&&(0,s.jsx)("span",{className:"trendDescription-JbvcEipdc4",children:d()})]})]})});function storyTrendProps(e,t="en"){let{trend:n,trendValue:s,trendDescription:a,...o}=e;if(null==n)return o;let i="fr"===t?"12 %":"12%",d=(s??i).replace(/^[+-]/,""),l=0===Number.parseFloat(d)?i:d;if("fr"===t){let e={up:"Hausse de 12 pour cent",down:"Baisse de 12 pour cent",neutral:"Aucun changement"}[n];return{...o,trend:n,trendValue:"neutral"===n?"0 %":l,trendDescription:()=>e}}let c="neutral"===n?"0%":`${"up"===n?"+":"-"}${l}`,u=`${{up:"Increase",down:"Decrease",neutral:"No change"}[n]} ${c}`;return{...o,trend:n,trendValue:c,trendDescription:()=>u}}d.__docgenInfo={description:`Unstyled statistic/KPI display primitive.

Uses a \`<dl>\` (description list) structure for semantic label–value pairing.
Authored interactive content retains its native behavior.
Base styling supplies structural layout and visually clips text-only trend narration. Themed typography,
colors, and nonzero spacing belong to the styled Statistic.

Trend indicators are \`aria-hidden="true"\` — the trend information is
conveyed via the caller-localized \`trendDescription\` render function.

@example
\`\`\`tsx
<BaseStatistic label={() => 'Revenue'} value={() => '$12,345'} trend="up" trendValue="+12%" trendDescription={() => 'Up 12 percent'} />
\`\`\``,methods:[],displayName:"BaseStatistic",props:{label:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric label content (e.g., () => 'Revenue')."},value:{required:!0,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Metric value content (e.g., () => '$12,345')."},trendValue:{required:!1,tsType:{name:"string"},description:'Trend text displayed alongside the indicator (e.g., "+12%").'},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles on the root element."},id:{required:!1,tsType:{name:"string"},description:"HTML id attribute."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLDListElement"}],raw:"Ref<HTMLDListElement>"},description:""}}};var l={title:"Base/BaseStatistic",component:d,tags:["autodocs"],argTypes:{trend:{control:"select",options:[void 0,"up","down","neutral"]},trendValue:{control:!1},trendDescription:{control:!1}},render:e=>(0,s.jsx)(d,{...storyTrendProps(e)})};let c={args:{label:()=>"Revenue",value:()=>"$12,345"}},u={args:{label:()=>"Revenue",value:()=>"$12,345",trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%"}},p={args:{label:()=>"Users",value:()=>"1,234",trend:"down",trendValue:"-5.3%",trendDescription:()=>"Decrease -5.3%"}},m={args:{label:()=>"Conversion Rate",value:()=>"3.2%",trend:"neutral",trendValue:"0%",trendDescription:()=>"No change 0%"}},f={args:{label:()=>(0,s.jsx)("abbr",{title:"Annual recurring revenue",children:"ARR"}),value:()=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("span",{children:"$"}),"12,345"]}),trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%"}},g={render:e=>(0,s.jsx)(d,{...storyTrendProps(e,"fr")}),args:{label:()=>"Revenu",value:()=>"100 euros",trend:"up",trendValue:"12 %",trendDescription:()=>"Hausse de 12 pour cent"},decorators:[e=>(0,s.jsx)("section",{lang:"fr",children:(0,s.jsx)(e,{})})]},v=["Default","WithTrendUp","WithTrendDown","WithNeutralTrend","RichContent","FrenchTrend"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345'
  }
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345',
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%'
  }
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Users',
    value: () => '1,234',
    trend: 'down',
    trendValue: '-5.3%',
    trendDescription: () => 'Decrease -5.3%'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Conversion Rate',
    value: () => '3.2%',
    trend: 'neutral',
    trendValue: '0%',
    trendDescription: () => 'No change 0%'
  }
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => <abbr title="Annual recurring revenue">ARR</abbr>,
    value: () => <>\r
        <span>$</span>12,345\r
      </>,
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%'
  }
}`,...f.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <BaseStatistic {...storyTrendProps(args, 'fr')} />,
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
}`,...g.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,n,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=r(e[t]))&&(s&&(s+=" "),s+=n)}else for(n in e)e[n]&&(s&&(s+=" "),s+=n);return s}t.A=function clsx(){for(var e,t,n=0,s="",a=arguments.length;n<a;n++)(e=arguments[n])&&(t=r(e))&&(s&&(s+=" "),s+=t);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,n){var s=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=Symbol.for("react.element"),o=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,n){var s,o={},c=null,u=null;for(s in void 0!==n&&(c=""+n),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(u=t.ref),t)i.call(t,s)&&!l.hasOwnProperty(s)&&(o[s]=t[s]);if(e&&e.defaultProps)for(s in t=e.defaultProps)void 0===o[s]&&(o[s]=t[s]);return{$$typeof:a,type:e,key:c,ref:u,props:o,_owner:d.current}}t.Fragment=o,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,n){e.exports=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,t,n){var s=n("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let a=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return a?e:(0,s.forwardRef)((t,n)=>e({...t,ref:n??void 0}))}n.d(t,{},{R:forwardRef})}}]);