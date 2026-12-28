/*! LICENSE: components-BaseStatistic-stories-BaseStatistic-stories.1e5a7f48.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_base||=[]).push([["v"],{"./src/components/BaseStatistic/stories/BaseStatistic.stories.tsx"(e,n,s){s.r(n),s.d(n,{Default:()=>u,FrenchTrend:()=>v,RichContent:()=>f,WithNeutralTrend:()=>m,WithTrendDown:()=>p,WithTrendUp:()=>i,__namedExportsOrder:()=>g,default:()=>c});var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),a=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=s("./src/utilities/forwardRef/index.ts");let d={up:"↑",down:"↓",neutral:"→"},l=o.R(function BaseStatisticRender({ref:e,label:n,value:s,trend:o,trendDescription:l,trendValue:c,className:u,style:i,id:p}){return(0,t.jsxs)("dl",{ref:e,className:a.A("statistic-xfq9zXpM89",u),style:i,id:p,children:[(0,t.jsx)("dt",{children:n()}),(0,t.jsx)("dd",{className:"value-BZUU1bCTfQ",children:s()}),(null!=o||null!=c)&&(0,t.jsxs)("dd",{className:"trend-FE0Ku4i9Ee",children:[null!=o&&(0,t.jsx)("span",{"aria-hidden":"true",className:"trendIcon-s9gSWcfKL0",children:d[o]}),null!=c&&(0,t.jsx)("span",{className:"trendValue-St1fpz3fyn","aria-hidden":null!=o||void 0,children:c}),null!=o&&(0,t.jsx)("span",{className:"trendDescription-vUwhwzqx3F",children:l()})]})]})});function storyTrendProps(e,n="en"){let{trend:s,trendValue:t,trendDescription:a,...o}=e;if(null==s)return o;let d="fr"===n?"12 %":"12%",l=(t??d).replace(/^[+-]/,""),c=0===Number.parseFloat(l)?d:l;if("fr"===n){let e={up:"Hausse de 12 pour cent",down:"Baisse de 12 pour cent",neutral:"Aucun changement"}[s];return{...o,trend:s,trendValue:"neutral"===s?"0 %":c,trendDescription:()=>e}}let u="neutral"===s?"0%":`${"up"===s?"+":"-"}${c}`,i=`${{up:"Increase",down:"Decrease",neutral:"No change"}[s]} ${u}`;return{...o,trend:s,trendValue:u,trendDescription:()=>i}}var c={title:"Base/BaseStatistic",component:l,tags:["autodocs"],argTypes:{trend:{control:"select",options:[void 0,"up","down","neutral"]},trendValue:{control:!1},trendDescription:{control:!1}},render:e=>(0,t.jsx)(l,{...storyTrendProps(e)})};let u={args:{label:()=>"Revenue",value:()=>"$12,345"}},i={args:{label:()=>"Revenue",value:()=>"$12,345",trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%"}},p={args:{label:()=>"Users",value:()=>"1,234",trend:"down",trendValue:"-5.3%",trendDescription:()=>"Decrease -5.3%"}},m={args:{label:()=>"Conversion Rate",value:()=>"3.2%",trend:"neutral",trendValue:"0%",trendDescription:()=>"No change 0%"}},f={args:{label:()=>(0,t.jsx)("abbr",{title:"Annual recurring revenue",children:"ARR"}),value:()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("span",{children:"$"}),"12,345"]}),trend:"up",trendValue:"+12%",trendDescription:()=>"Increase +12%"}},v={render:e=>(0,t.jsx)(l,{...storyTrendProps(e,"fr")}),args:{label:()=>"Revenu",value:()=>"100 euros",trend:"up",trendValue:"12 %",trendDescription:()=>"Hausse de 12 pour cent"},decorators:[e=>(0,t.jsx)("section",{lang:"fr",children:(0,t.jsx)(e,{})})]},g=["Default","WithTrendUp","WithTrendDown","WithNeutralTrend","RichContent","FrenchTrend"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345',
  },
}`,...u.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Revenue',
    value: () => '$12,345',
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%',
  },
}`,...i.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Users',
    value: () => '1,234',
    trend: 'down',
    trendValue: '-5.3%',
    trendDescription: () => 'Decrease -5.3%',
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => 'Conversion Rate',
    value: () => '3.2%',
    trend: 'neutral',
    trendValue: '0%',
    trendDescription: () => 'No change 0%',
  },
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: () => <abbr title="Annual recurring revenue">ARR</abbr>,
    value: () => (
      <>
        <span>$</span>12,345
      </>
    ),
    trend: 'up',
    trendValue: '+12%',
    trendDescription: () => 'Increase +12%',
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => <BaseStatistic {...storyTrendProps(args, 'fr')} />,
  args: {
    label: () => 'Revenu',
    value: () => '100 euros',
    trend: 'up',
    trendValue: '12 %',
    trendDescription: () => 'Hausse de 12 pour cent',
  },
  decorators: [
    (Story: StoryFn) => (
      <section lang="fr">
        <Story />
      </section>
    ),
  ],
}`,...v.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,n){function r(e){var n,s,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(n=0;n<a;n++)e[n]&&(s=r(e[n]))&&(t&&(t+=" "),t+=s)}else for(s in e)e[s]&&(t&&(t+=" "),t+=s);return t}n.A=function clsx(){for(var e,n,s=0,t="",a=arguments.length;s<a;s++)(e=arguments[s])&&(n=r(e))&&(t&&(t+=" "),t+=n);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,n,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),a=Symbol.for("react.element"),o=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,l=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,n,s){var t,o={},u=null,i=null;for(t in void 0!==s&&(u=""+s),void 0!==n.key&&(u=""+n.key),void 0!==n.ref&&(i=n.ref),n)d.call(n,t)&&!c.hasOwnProperty(t)&&(o[t]=n[t]);if(e&&e.defaultProps)for(t in n=e.defaultProps)void 0===o[t]&&(o[t]=n[t]);return{$$typeof:a,type:e,key:u,ref:i,props:o,_owner:l.current}}n.Fragment=o,n.jsx=q,n.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,n,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/utilities/forwardRef/index.ts"(e,n,s){var t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let a=parseInt(t.version.split(".")[0],10)>=19;function forwardRef(e){return a?e:(0,t.forwardRef)((n,s)=>e({...n,ref:s??void 0}))}s.d(n,{},{R:forwardRef})}}]);