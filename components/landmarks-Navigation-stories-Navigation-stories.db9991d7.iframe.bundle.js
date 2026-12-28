"use strict";(globalThis.rspackChunkui_components||=[]).push([["ml"],{"./src/landmarks/Navigation/stories/Navigation.stories.tsx"(e,a,r){r.r(a),r.d(a,{ButtonStyledLinks:()=>j,Default:()=>x,Horizontal:()=>v,MultipleNavigations:()=>h,Showcase:()=>d,Vertical:()=>w,__namedExportsOrder:()=>y,default:()=>p});var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("./src/components/FlexLayout/FlexLayout.tsx"),s=r("./src/components/Link/Link.tsx"),n=r("./stories/support/Examples.tsx"),l=r("./src/landmarks/Navigation/Navigation.tsx"),c="action-WqCud9hB6w",p={title:"Landmarks/Navigation",component:l.V,tags:["autodocs"],parameters:{docs:{description:{component:"The Navigation landmark groups navigational links. Multiple navigation landmarks can exist on a page, but each should have a unique label when there are more than one."}}},argTypes:{direction:{control:"radio",options:["horizontal","vertical"],description:"Layout direction for the navigation links",table:{defaultValue:{summary:"horizontal"}}},label:{control:"text",description:"Accessible name for the navigation (required when multiple navs exist)"}}};let d={name:"Directions and current page",parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(n.J,{children:[(0,o.jsx)(n.R,{title:"Horizontal navigation",children:(0,o.jsxs)(l.V,{label:"Workspace",children:[(0,o.jsx)(s.N,{href:"#nav-orders","aria-current":"page",children:"Orders"}),(0,o.jsx)(s.N,{href:"#nav-inventory",children:"Inventory"})]})}),(0,o.jsx)(n.R,{title:"Vertical navigation",children:(0,o.jsxs)(l.V,{label:"Settings",direction:"vertical",children:[(0,o.jsx)(s.N,{href:"#nav-inventory","aria-current":"location",children:"Stock levels"}),(0,o.jsx)(s.N,{href:"#nav-orders",children:"Open orders"})]})}),(0,o.jsxs)("div",{children:[(0,o.jsx)("p",{id:"nav-orders",children:"Orders awaiting pickup"}),(0,o.jsx)("p",{id:"nav-inventory",children:"Inventory available to ship"})]})]})},m=[{title:"Home",description:"Welcome to the workspace."},{title:"About",description:"Meet the team behind the workspace."},{title:"Services",description:"Explore support and consulting options."},{title:"Contact",description:"Reach us during business hours."}],u=[{title:"Products",description:"Browse our catalog."},{title:"Solutions",description:"Find tools for your team."},{title:"Pricing",description:"Compare monthly plans."},{title:"Resources",description:"Read the setup guide."},{title:"Company",description:"Learn about our work."}],g={maxWidth:200,padding:16,background:"#f5f5f5",color:"#111827"};function NavigationExample({destinations:e,sidebar:a,...r}){let i=(0,t.useId)();return(0,o.jsxs)("div",{"data-theme":a?"light":void 0,style:a?g:void 0,children:[(0,o.jsx)(l.V,{...r,style:{flexWrap:"wrap"},children:e.map(({title:e})=>(0,o.jsx)(s.N,{href:`#${i}-${e}`,children:e},e))}),e.map(({title:e,description:a})=>(0,o.jsxs)("section",{children:[(0,o.jsx)("h2",{id:`${i}-${e}`,tabIndex:-1,children:e}),(0,o.jsx)("p",{children:a})]},e))]})}let x={args:{label:"Main"},render:e=>(0,o.jsx)(NavigationExample,{...e,destinations:m})},v={args:{label:"Primary",direction:"horizontal"},render:e=>(0,o.jsx)(NavigationExample,{...e,destinations:u})},w={args:{label:"Sidebar",direction:"vertical"},render:e=>(0,o.jsx)(NavigationExample,{sidebar:!0,...e,destinations:[{title:"Dashboard",description:"Today’s activity"},{title:"Projects",description:"Active work"},{title:"Team",description:"Workspace members"},{title:"Reports",description:"Monthly totals"},{title:"Settings",description:"Workspace preferences"}]})},h={parameters:{controls:{disable:!0}},render:()=>(0,o.jsxs)(i.A,{direction:"column",gap:"xl",children:[(0,o.jsx)(NavigationExample,{label:"Primary",destinations:[m[0],u[0],m[1]]}),(0,o.jsx)(NavigationExample,{label:"Footer",destinations:[{title:"Privacy",description:"How we use your data."},{title:"Terms",description:"Workspace terms of use."},m[3]]}),(0,o.jsx)(NavigationExample,{sidebar:!0,label:"Account",direction:"vertical",destinations:[{title:"Profile",description:"Your account details."},{title:"Settings",description:"Your personal preferences."},{title:"Sign Out",description:"End your session on this device."}]})]})},j={args:{label:"Projects"},render:e=>(0,o.jsxs)(l.V,{...e,style:{flexWrap:"wrap"},children:[(0,o.jsx)(s.N,{href:"/projects/new",className:c,children:"New Project"}),(0,o.jsx)(s.N,{href:"/projects/import",className:c,children:"Import"}),(0,o.jsx)(s.N,{href:"/projects/export",className:c,children:"Export"})]})},y=["Showcase","Default","Horizontal","Vertical","MultipleNavigations","ButtonStyledLinks"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Directions and current page',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Horizontal navigation">
        <Navigation label="Workspace">
          <Link href="#nav-orders" aria-current="page">
            Orders
          </Link>
          <Link href="#nav-inventory">Inventory</Link>
        </Navigation>
      </Example>
      <Example title="Vertical navigation">
        <Navigation label="Settings" direction="vertical">
          <Link href="#nav-inventory" aria-current="location">
            Stock levels
          </Link>
          <Link href="#nav-orders">Open orders</Link>
        </Navigation>
      </Example>
      <div>
        <p id="nav-orders">Orders awaiting pickup</p>
        <p id="nav-inventory">Inventory available to ship</p>
      </div>
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { label: 'Main' },
  render: (args) => <NavigationExample {...args} destinations={home} />,
}`,...x.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { label: 'Primary', direction: 'horizontal' },
  render: (args) => <NavigationExample {...args} destinations={products} />,
}`,...v.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { label: 'Sidebar', direction: 'vertical' },
  render: (args) => (
    <NavigationExample
      sidebar
      {...args}
      destinations={[
        { title: 'Dashboard', description: 'Today’s activity' },
        { title: 'Projects', description: 'Active work' },
        { title: 'Team', description: 'Workspace members' },
        { title: 'Reports', description: 'Monthly totals' },
        { title: 'Settings', description: 'Workspace preferences' },
      ]}
    />
  ),
}`,...w.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { disable: true } },
  render: () => (
    <FlexLayout direction="column" gap="xl">
      <NavigationExample label="Primary" destinations={[home[0], products[0], home[1]]} />
      <NavigationExample
        label="Footer"
        destinations={[
          { title: 'Privacy', description: 'How we use your data.' },
          { title: 'Terms', description: 'Workspace terms of use.' },
          home[3],
        ]}
      />
      <NavigationExample
        sidebar
        label="Account"
        direction="vertical"
        destinations={[
          { title: 'Profile', description: 'Your account details.' },
          { title: 'Settings', description: 'Your personal preferences.' },
          { title: 'Sign Out', description: 'End your session on this device.' },
        ]}
      />
    </FlexLayout>
  ),
}`,...h.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { label: 'Projects' },
  render: (args) => (
    <Navigation {...args} style={{ flexWrap: 'wrap' }}>
      <Link href="/projects/new" className={styles.action}>
        New Project
      </Link>
      <Link href="/projects/import" className={styles.action}>
        Import
      </Link>
      <Link href="/projects/export" className={styles.action}>
        Export
      </Link>
    </Navigation>
  ),
}`,...j.parameters?.docs?.source}}}},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,r){r.d(a,{A:()=>l});var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=r("../ui-base/src/utilities/forwardRef/index.ts"),s=r("./src/components/FlexLayout/internal/layout.ts"),n={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let l=i.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:r,...i}){let l=t.A("column"===a&&n.column,r&&n.wrap);return(0,o.jsx)("div",{ref:e,...s.B(i,n,l)})})},"./src/landmarks/Navigation/Navigation.tsx"(e,a,r){r.d(a,{V:()=>s});var o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=r("../ui-base/src/landmarks/BaseLandmarks.tsx");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function NavigationRender({ref:e,direction:a="horizontal",className:r,...s}){let n=t.A("navigation-lucuSNwIfg","vertical"===a&&"navigationVertical-tcUNcaO6uI",r);return(0,o.jsx)(i.m,{ref:e,className:n,...s})})}}]);