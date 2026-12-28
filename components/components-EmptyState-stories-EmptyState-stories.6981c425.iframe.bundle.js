/*! LICENSE: components-EmptyState-stories-EmptyState-stories.6981c425.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["kh"],{"./src/components/EmptyState/stories/EmptyState.stories.tsx"(e,a,t){t.r(a);var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=t("./src/components/FlexLayout/FlexLayout.tsx"),n=t("./stories/support/Examples.tsx"),i=t("./src/components/Button/Button.tsx"),c=t("./src/components/EmptyState/EmptyState.tsx");a.default={title:"Components/EmptyState",component:c.p,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the empty state layout",table:{defaultValue:{summary:"md"}}}}};let p={name:"Empty state sizes",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(n.J,{children:n.L.map(e=>(0,o.jsx)(n.R,{title:n.h(e),children:(0,o.jsx)(c.p,{size:e,"aria-label":"No matching orders",heading:()=>(0,o.jsx)("h4",{children:"No matching orders"}),description:()=>(0,o.jsxs)(o.Fragment,{children:["Choose a wider ",(0,o.jsx)("strong",{children:"date range"})," and try again."]})})},e))})};function ExampleActions({actions:e}){let[a,t]=(0,s.useState)("");return(0,o.jsxs)("div",{children:[(0,o.jsxs)(l.A,{justify:"center",gap:"xs",wrap:!0,children:[e.map(({label:e,result:a},s)=>(0,o.jsx)(i.$,{variant:0===s?"solid":"outline",onPress:()=>t(a),children:e},e)),(0,o.jsx)(i.$,{variant:"ghost","aria-disabled":!a,onPress:()=>t(""),children:"Reset"})]}),(0,o.jsx)("div",{children:a})]})}let m={args:{illustration:()=>(0,o.jsx)("span",{"aria-hidden":"true",style:{fontSize:"3rem"},children:"📭"}),heading:()=>(0,o.jsx)("h2",{children:"No results found"}),description:()=>(0,o.jsx)("p",{children:"Try adjusting your search or filter criteria."}),action:()=>(0,o.jsx)(ExampleActions,{actions:[{label:"Clear filters",result:"Filters cleared. Showing all results."}]}),"aria-label":"No results"}},d={args:{size:"sm",heading:()=>(0,o.jsx)("h3",{children:"No data"}),description:()=>(0,o.jsx)("p",{children:"Nothing to display."}),"aria-label":"No data"}},u={args:{size:"lg",illustration:()=>(0,o.jsxs)("svg",{"aria-hidden":"true",width:"96",height:"96",viewBox:"0 0 96 96",fill:"none",children:[(0,o.jsx)("circle",{cx:"48",cy:"48",r:"44",stroke:"currentColor",strokeWidth:"2"}),(0,o.jsx)("path",{d:"M30 60 Q48 48 66 60",stroke:"currentColor",strokeWidth:"2",fill:"none"}),(0,o.jsx)("circle",{cx:"34",cy:"38",r:"4",fill:"currentColor"}),(0,o.jsx)("circle",{cx:"62",cy:"38",r:"4",fill:"currentColor"})]}),heading:()=>(0,o.jsx)("h2",{children:"Welcome!"}),description:()=>(0,o.jsx)("p",{children:"Get started by creating your first project."}),action:()=>(0,o.jsx)(ExampleActions,{actions:[{label:"Create project",result:"Created a project named Untitled."}]}),"aria-label":"Welcome"}},g={name:"Heading + Action only",args:{heading:()=>(0,o.jsx)("h2",{children:"No items yet"}),action:()=>(0,o.jsx)(ExampleActions,{actions:[{label:"Add item",result:"Added a new item to your list."}]}),"aria-label":"No items"}},x={args:{heading:()=>(0,o.jsx)("h2",{children:"No project yet"}),description:()=>(0,o.jsx)("p",{children:"Create a project or import one to get started."}),action:()=>(0,o.jsx)(ExampleActions,{actions:[{label:"Create a project",result:"Created a project named Untitled."},{label:"Import project",result:"Imported the sample project."}]}),"aria-label":"Projects"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Empty state sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <EmptyState
            size={size}
            aria-label="No matching orders"
            heading={() => <h4>No matching orders</h4>}
            description={() => (
              <>
                Choose a wider <strong>date range</strong> and try again.
              </>
            )}
          />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    illustration: () => (
      <span aria-hidden="true" style={{ fontSize: '3rem' }}>
        📭
      </span>
    ),
    heading: () => <h2>No results found</h2>,
    description: () => <p>Try adjusting your search or filter criteria.</p>,
    action: () => (
      <ExampleActions actions={[{ label: 'Clear filters', result: 'Filters cleared. Showing all results.' }]} />
    ),
    'aria-label': 'No results',
  },
}`,...m.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: () => <h3>No data</h3>,
    description: () => <p>Nothing to display.</p>,
    'aria-label': 'No data',
  },
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    illustration: () => (
      <svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96" fill="none">
        <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="2" />
        <path d="M30 60 Q48 48 66 60" stroke="currentColor" strokeWidth="2" fill="none" />
        <circle cx="34" cy="38" r="4" fill="currentColor" />
        <circle cx="62" cy="38" r="4" fill="currentColor" />
      </svg>
    ),
    heading: () => <h2>Welcome!</h2>,
    description: () => <p>Get started by creating your first project.</p>,
    action: () => (
      <ExampleActions actions={[{ label: 'Create project', result: 'Created a project named Untitled.' }]} />
    ),
    'aria-label': 'Welcome',
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Heading + Action only',
  args: {
    heading: () => <h2>No items yet</h2>,
    action: () => <ExampleActions actions={[{ label: 'Add item', result: 'Added a new item to your list.' }]} />,
    'aria-label': 'No items',
  },
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    heading: () => <h2>No project yet</h2>,
    description: () => <p>Create a project or import one to get started.</p>,
    action: () => (
      <ExampleActions
        actions={[
          { label: 'Create a project', result: 'Created a project named Untitled.' },
          { label: 'Import project', result: 'Imported the sample project.' },
        ]}
      />
    ),
    'aria-label': 'Projects',
  },
}`,...x.parameters?.docs?.source}}},t.d(a,{},{Default:m,HeadingAndAction:g,Large:u,MultipleActions:x,Showcase:p,Small:d,__namedExportsOrder:["Showcase","Default","Small","Large","HeadingAndAction","MultipleActions"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(t=r(e[a]))&&(o&&(o+=" "),o+=t)}else for(t in e)e[t]&&(o&&(o+=" "),o+=t);return o}a.A=function clsx(){for(var e,a,t=0,o="",s=arguments.length;t<s;t++)(e=arguments[t])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),l=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var o,l={},p=null,m=null;for(o in void 0!==t&&(p=""+t),void 0!==a.key&&(p=""+a.key),void 0!==a.ref&&(m=a.ref),a)n.call(a,o)&&!c.hasOwnProperty(o)&&(l[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===l[o]&&(l[o]=a[o]);return{$$typeof:s,type:e,key:p,ref:m,props:l,_owner:i.current}}a.Fragment=l,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/EmptyState/EmptyState.tsx"(e,a,t){t.d(a,{p:()=>c});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=t("../ui-base/src/utilities/forwardRef/index.ts");let n=l.R(function BaseEmptyStateRender({ref:e,illustration:a,heading:t,description:l,action:n,className:i,illustrationClassName:c,headingClassName:p,descriptionClassName:m,actionClassName:d,id:u,style:g,"aria-label":x,"aria-labelledby":h}){let j=a?.(),y=t?.(),w=l?.(),f=n?.();return(0,o.jsxs)("section",{ref:e,id:u,className:s.A("reset-PvoBAImvzv",i),style:g,role:"status","aria-label":x,"aria-labelledby":h,children:[hasSlotContent(j)?(0,o.jsx)("div",{className:s.A("illustration-OhefaLnbo8",c),children:j}):null,hasSlotContent(y)?(0,o.jsx)("div",{className:s.A("heading-eBi0n8ObpD",p),children:y}):null,hasSlotContent(w)?(0,o.jsx)("div",{className:s.A("description-tkgbcZlA0X",m),children:w}):null,hasSlotContent(f)?(0,o.jsx)("div",{className:s.A("action-TXO1AC5dKD",d),children:f}):null]})});function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}var i={emptyState:"emptyState-BwXf8pGx9F",illustration:"illustration-LrQvHmdfzz",action:"action-FBSvDsLmXk",heading:"heading-V3Y07EoOo5",description:"description-CeSZWgwXc4",sm:"sm-E4plEnZjcW",lg:"lg-W9D3iCKJmU"};let c=l.R(function EmptyStateRender({ref:e,size:a="md",className:t,illustrationClassName:l,headingClassName:c,descriptionClassName:p,actionClassName:m,...d}){let u=s.A(i.emptyState,"md"!==a&&i[a],t);return(0,o.jsx)(n,{ref:e,...d,className:u,illustrationClassName:s.A(i.illustration,l),headingClassName:s.A(i.heading,c),descriptionClassName:s.A(i.description,p),actionClassName:s.A(i.action,m)})})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,t){t.d(a,{A:()=>c});var o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=t("../ui-base/src/utilities/forwardRef/index.ts"),n=t("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let c=l.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:t,...l}){let c=s.A("column"===a&&i.column,t&&i.wrap);return(0,o.jsx)("div",{ref:e,...n.B(l,i,c)})})}}]);