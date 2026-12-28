"use strict";(globalThis.rspackChunkui_components||=[]).push([["r6"],{"./src/components/Tree/stories/Tree.stories.tsx"(e,t,a){a.r(t);var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./src/components/FlexLayout/FlexLayout.tsx"),o=a("./stories/support/Examples.tsx"),i=a("../ui-base/src/components/BaseTree/strategies/composeStrategies.ts"),d=a("../ui-base/src/components/BaseTree/strategies/keyboardStrategy.ts"),l=a("../ui-base/src/components/BaseTree/strategies/mouseStrategy.ts"),m=a("../ui-base/src/components/BaseTree/strategies/toggleExpansionStrategy.ts"),c=a("../ui-base/src/components/BaseTree/strategies/tooltipStrategy.ts"),p=a("./src/components/Tree/Tree.tsx"),u=a("./src/components/Tree/TreeLink.tsx"),g=a("./src/components/Button/Button.tsx"),x=a("./src/components/Rating/Rating.tsx"),h=a("../ui-base/src/components/BaseTree/treeUtils.ts");let b=[h.o({name:"documents",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📁"})," Documents"]}),items:[h.o({name:"report",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📄"})," Report.docx"]})}),h.o({name:"budget",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📊"})," Budget.xlsx"]})}),h.o({name:"presentations",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📁"})," Presentations"]}),items:[h.o({name:"q1-review",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📄"})," Q1 Review.pptx"]})}),h.o({name:"q2-plan",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📄"})," Q2 Plan.pptx"]})})]})]}),h.o({name:"images",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📁"})," Images"]}),items:[h.o({name:"photo-1",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"🖼️"})," vacation.jpg"]})}),h.o({name:"photo-2",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"🖼️"})," family.png"]})})]}),h.o({name:"readme",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📄"})," README.md"]})}),h.o({name:"license",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📄"})," LICENSE"]})})];function EmbeddedControlExample(){let[e,t]=(0,n.useState)(2),[a,s]=(0,n.useState)(null);return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(p.P,{"aria-label":"Review files",items:[h.o({name:"review",textValue:"Review score",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{children:"Review score"}),(0,r.jsx)(x.G,{"aria-label":"Score",value:e,onChange:t})]})}),h.o({name:"details",content:"Open review details"})],onActivate:s}),(0,r.jsxs)("p",{role:"status",children:["Last row action: ",a??"None"]})]})}t.default={title:"Components/Tree",component:p.P,tags:["autodocs"],argTypes:{rovingFocus:{control:"boolean",table:{defaultValue:{summary:"true"}}}}};let f={name:"Browsing a file tree",parameters:{controls:{disable:!0}},render:()=>(0,r.jsxs)(o.J,{children:[(0,r.jsx)(o.R,{title:"Open a file",children:(0,r.jsx)(TreeActivationExample,{})}),(0,r.jsx)(o.R,{title:"Actions inside rows",children:(0,r.jsx)(EmbeddedControlExample,{})})]})},k={render:()=>(0,r.jsx)(EmbeddedControlExample,{}),parameters:{docs:{description:{story:"The rating owns pointer and keyboard input. Plain row content retains tree activation and navigation."}}}},v={render:e=>(0,r.jsx)(p.P,{...e,items:b,"aria-label":"File browser"})},j={name:"Default expanded",render:e=>(0,r.jsx)(p.P,{...e,items:b,"aria-label":"File browser",defaultExpandedSections:{documents:!0,images:!0}})},S={name:"Deep nesting",render:()=>{let e=[h.o({name:"level-1",content:"Level 1",items:[h.o({name:"level-2",content:"Level 2",items:[h.o({name:"level-3",content:"Level 3",items:[h.o({name:"level-4",content:"Level 4",items:[h.o({name:"leaf",content:"Deeply nested leaf"})]})]})]})]})];return(0,r.jsx)(p.P,{items:e,"aria-label":"Deep tree",defaultExpandedSections:{"level-1":!0,"level-2":!0,"level-3":!0,"level-4":!0}})}},E={name:"With navigation links",render:()=>{let e=[h.o({name:"getting-started",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📖"})," Getting Started"]}),items:[h.o({name:"installation",content:"Installation",itemComponent:u.d,data:{href:"#installation"}}),h.o({name:"quick-start",content:"Quick Start",itemComponent:u.d,data:{href:"#quick-start"}})]}),h.o({name:"api",content:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("span",{"aria-hidden":!0,children:"📖"})," API Reference"]}),items:[h.o({name:"components",content:"Components",itemComponent:u.d,data:{href:"#components"}}),h.o({name:"hooks",content:"Hooks",itemComponent:u.d,data:{href:"#hooks"}})]})];return(0,r.jsx)(p.P,{items:e,"aria-label":"Documentation navigation",defaultExpandedSections:{"getting-started":!0}})}};function ControlledTreeExample(){let[e,t]=(0,n.useState)({documents:!0});return(0,r.jsxs)(s.A,{direction:"column",gap:"md",children:[(0,r.jsxs)(s.A,{gap:"xs",children:[(0,r.jsx)(g.$,{onClick:()=>t({documents:!0,images:!0,presentations:!0}),children:"Expand all"}),(0,r.jsx)(g.$,{onClick:()=>t({}),children:"Collapse all"})]}),(0,r.jsx)(p.P,{items:b,"aria-label":"Controlled file browser",expandedSections:e,onToggleCollapse:(e,a)=>{t(t=>({...t,[e]:a}))}})]})}let y={name:"Controlled expansion",render:()=>(0,r.jsx)(ControlledTreeExample,{})},T={name:"Expand on label click",render:()=>{let e=i.i(d.L(),l.r({expandOnLabelClick:!0}),c.v(),m.B());return(0,r.jsx)(p.P,{items:b,"aria-label":"File browser",strategy:e})}};function TreeActivationExample(){let[e,t]=(0,n.useState)(null);return(0,r.jsxs)(s.A,{direction:"column",gap:"md",children:[(0,r.jsx)(p.P,{items:b,"aria-label":"File browser",defaultExpandedSections:{documents:!0},onActivate:t}),(0,r.jsxs)("p",{children:["Last activated: ",(0,r.jsx)("strong",{children:e??"(none)"})]})]})}let L={name:"With activation callback",render:()=>(0,r.jsx)(TreeActivationExample,{})},I={name:"Flat list (no branches)",render:()=>{let e=[h.o({name:"item-1",content:"Item 1"}),h.o({name:"item-2",content:"Item 2"}),h.o({name:"item-3",content:"Item 3"}),h.o({name:"item-4",content:"Item 4"})];return(0,r.jsx)(p.P,{items:e,"aria-label":"Simple list"})}},LightAndDark=()=>(0,r.jsxs)(s.A,{gap:"2xl",wrap:!0,children:[(0,r.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",minWidth:"280px"},children:[(0,r.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem",display:"block"},children:"Light"}),(0,r.jsx)(p.P,{items:b,"aria-label":"Light tree",defaultExpandedSections:{documents:!0}})]}),(0,r.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",minWidth:"280px"},children:[(0,r.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem",display:"block"},children:"Dark"}),(0,r.jsx)(p.P,{items:b,"aria-label":"Dark tree",defaultExpandedSections:{documents:!0}})]})]});LightAndDark.storyName="Light & Dark";let C={render:v.render,globals:{theme:"light"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]},D={render:v.render,globals:{theme:"dark"},decorators:[e=>(0,r.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,r.jsx)(e,{})})]};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Browsing a file tree',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Open a file">
        <TreeActivationExample />
      </Example>
      <Example title="Actions inside rows">
        <EmbeddedControlExample />
      </Example>
    </ExampleGrid>
  ),
}`,...f.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <EmbeddedControlExample />,
  parameters: {
    docs: {
      description: {
        story: 'The rating owns pointer and keyboard input. Plain row content retains tree activation and navigation.',
      },
    },
  },
}`,...k.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => <Tree {...args} items={fileTreeItems} aria-label="File browser" />,
}`,...v.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Default expanded',
  render: (args) => (
    <Tree
      {...args}
      items={fileTreeItems}
      aria-label="File browser"
      defaultExpandedSections={{ documents: true, images: true }}
    />
  ),
}`,...j.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Deep nesting',
  render: () => {
    const deepItems: TreeItemConfig[] = [
      treeItem({
        name: 'level-1',
        content: 'Level 1',
        items: [
          treeItem({
            name: 'level-2',
            content: 'Level 2',
            items: [
              treeItem({
                name: 'level-3',
                content: 'Level 3',
                items: [
                  treeItem({
                    name: 'level-4',
                    content: 'Level 4',
                    items: [treeItem({ name: 'leaf', content: 'Deeply nested leaf' })],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ];

    return (
      <Tree
        items={deepItems}
        aria-label="Deep tree"
        defaultExpandedSections={{
          'level-1': true,
          'level-2': true,
          'level-3': true,
          'level-4': true,
        }}
      />
    );
  },
}`,...S.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: 'With navigation links',
  render: () => {
    const navItems: TreeItemConfig[] = [
      treeItem({
        name: 'getting-started',
        content: (
          <>
            <span aria-hidden>📖</span> Getting Started
          </>
        ),
        items: [
          treeItem({
            name: 'installation',
            content: 'Installation',
            itemComponent: TreeLink,
            data: { href: '#installation' },
          }),
          treeItem({
            name: 'quick-start',
            content: 'Quick Start',
            itemComponent: TreeLink,
            data: { href: '#quick-start' },
          }),
        ],
      }),
      treeItem({
        name: 'api',
        content: (
          <>
            <span aria-hidden>📖</span> API Reference
          </>
        ),
        items: [
          treeItem({
            name: 'components',
            content: 'Components',
            itemComponent: TreeLink,
            data: { href: '#components' },
          }),
          treeItem({
            name: 'hooks',
            content: 'Hooks',
            itemComponent: TreeLink,
            data: { href: '#hooks' },
          }),
        ],
      }),
    ];

    return (
      <Tree
        items={navItems}
        aria-label="Documentation navigation"
        defaultExpandedSections={{ 'getting-started': true }}
      />
    );
  },
}`,...E.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Controlled expansion',
  render: () => <ControlledTreeExample />,
}`,...y.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Expand on label click',
  render: () => {
    const strategy = composeStrategies(
      keyboardStrategy(),
      mouseStrategy({ expandOnLabelClick: true }),
      tooltipStrategy(),
      toggleExpansionStrategy(),
    );

    return <Tree items={fileTreeItems} aria-label="File browser" strategy={strategy} />;
  },
}`,...T.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'With activation callback',
  render: () => <TreeActivationExample />,
}`,...L.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Flat list (no branches)',
  render: () => {
    const flatItems: TreeItemConfig[] = [
      treeItem({ name: 'item-1', content: 'Item 1' }),
      treeItem({ name: 'item-2', content: 'Item 2' }),
      treeItem({ name: 'item-3', content: 'Item 3' }),
      treeItem({ name: 'item-4', content: 'Item 4' }),
    ];

    return <Tree items={flatItems} aria-label="Simple list" />;
  },
}`,...I.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => (
  <FlexLayout gap="2xl" wrap>
    <div
      data-theme="light"
      style={{
        padding: '2rem',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        minWidth: '280px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>Light</span>
      <Tree items={fileTreeItems} aria-label="Light tree" defaultExpandedSections={{ documents: true }} />
    </div>
    <div
      data-theme="dark"
      style={{
        padding: '2rem',
        background: '#111827',
        color: '#f9fafb',
        borderRadius: '8px',
        minWidth: '280px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem', display: 'block' }}>Dark</span>
      <Tree items={fileTreeItems} aria-label="Dark tree" defaultExpandedSections={{ documents: true }} />
    </div>
  </FlexLayout>
)`,...LightAndDark.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: { theme: 'light' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="light"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...C.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  globals: { theme: 'dark' },
  decorators: [
    (Story: StoryFn) => (
      <div
        data-theme="dark"
        style={{ padding: '1.5rem', background: 'var(--ui-color-background)', borderRadius: '0.5rem' }}
      >
        <Story />
      </div>
    ),
  ],
}`,...D.parameters?.docs?.source}}},a.d(t,{},{Controlled:y,DarkMode:D,DeepNesting:S,Default:v,DefaultExpanded:j,EmbeddedControls:k,ExpandOnLabelClick:T,FlatList:I,LightAndDark:LightAndDark,LightMode:C,Showcase:f,WithActivation:L,WithLinks:E,__namedExportsOrder:["Showcase","EmbeddedControls","Default","DefaultExpanded","DeepNesting","WithLinks","Controlled","ExpandOnLabelClick","WithActivation","FlatList","LightAndDark","LightMode","DarkMode"]})},"../ui-base/src/internal/objects/getOwn.ts"(e,t,a){function getOwn(e,t){return Object.hasOwn(e,t)?e[t]:void 0}a.d(t,{},{N:getOwn})}}]);