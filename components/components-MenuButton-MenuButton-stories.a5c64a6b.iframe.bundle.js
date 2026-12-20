"use strict";(globalThis.rspackChunkui_components||=[]).push([["p8"],{"./src/components/MenuButton/MenuButton.stories.tsx"(e,r,a){a.r(r);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./.storybook/Examples.tsx"),n=a("./src/components/MenuButton/MenuButton.tsx"),i=a("../ui-base/src/base/BaseMenu/menuUtils.ts"),d=a("./src/components/Menu/menuUtils.ts"),m=a("./src/components/Button/Button.tsx");let c=[i.j({name:"copy",content:"Copy",shortcut:"Ctrl+C"}),i.j({name:"paste",content:"Paste",shortcut:"Ctrl+V"}),d.$(),d._({name:"share",content:"Share",items:[i.j({name:"email",content:"By email"}),i.j({name:"link",content:"Copy link"})]})];function MenuCommandsPreview(){let[e,r]=(0,s.useState)("");return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.I,{items:c,onActivate:r,trigger:({ref:e,...r})=>(0,t.jsx)(m.$,{ref:e,...r,variant:"outline",children:"File actions"})}),(0,t.jsx)("output",{children:e?`Selected: ${e}`:"Choose an action from the menu."})]})}r.default={title:"Components/MenuButton",component:n.I,tags:["autodocs"],args:{items:c}};let l={name:"Triggers and commands",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(o.J,{children:[(0,t.jsx)(o.R,{title:"Nested actions",children:(0,t.jsx)(MenuCommandsPreview,{})}),(0,t.jsx)(o.R,{title:"Changing availability",children:(0,t.jsx)(DynamicCommandsExample,{})})]})},u={args:{trigger:({ref:e,...r})=>(0,t.jsx)(m.$,{ref:e,...r,children:"More"})}};function DynamicCommandsExample(){let[e,r]=(0,s.useState)(!1);return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("label",{children:[(0,t.jsx)("input",{type:"checkbox",checked:e,onChange:e=>r(e.currentTarget.checked)}),"Commands available"]}),(0,t.jsx)(n.I,{items:e?c:[],trigger:({ref:e,...r})=>(0,t.jsx)(m.$,{ref:e,...r,children:"Actions"})}),(0,t.jsx)("input",{"aria-label":"Editor"})]})}let p={render:()=>(0,t.jsx)(DynamicCommandsExample,{}),parameters:{docs:{description:{story:"Toggle availability to compare empty and populated menus with a styled Button trigger. Enter, Space, and ArrowDown enter available commands; Escape and Tab retain the trigger-relative dismissal policy. The editor is an independent focus destination."}}}},g={args:u.args,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},h={args:u.args,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Triggers and commands',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Nested actions">\r
        <MenuCommandsPreview />\r
      </Example>\r
      <Example title="Changing availability">\r
        <DynamicCommandsExample />\r
      </Example>\r
    </ExampleGrid>
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: ({
      ref,
      ...props
    }) => <Button ref={ref} {...props}>\r
        More\r
      </Button>
  }
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <DynamicCommandsExample />,
  parameters: {
    docs: {
      description: {
        story: 'Toggle availability to compare empty and populated menus with a styled Button trigger. Enter, Space, and ArrowDown enter available commands; Escape and Tab retain the trigger-relative dismissal policy. The editor is an independent focus destination.'
      }
    }
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},a.d(r,{},{DarkMode:h,Default:u,DynamicCommands:p,LightMode:g,Showcase:l,__namedExportsOrder:["Showcase","Default","DynamicCommands","LightMode","DarkMode"]})}}]);