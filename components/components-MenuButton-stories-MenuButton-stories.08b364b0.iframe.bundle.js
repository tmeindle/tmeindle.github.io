"use strict";(globalThis.rspackChunkui_components||=[]).push([[1],{"./src/components/MenuButton/stories/MenuButton.stories.tsx"(e,r,a){a.r(r);var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=a("./src/components/FlexLayout/FlexLayout.tsx"),n=a("./stories/support/Examples.tsx"),i=a("./src/components/MenuButton/MenuButton.tsx"),d=a("../ui-base/src/components/BaseMenu/menuUtils.ts"),m=a("./src/components/Menu/menuUtils.ts"),c=a("./src/components/Button/Button.tsx"),l=a("./src/components/Checkbox/Checkbox.tsx"),u=a("./src/components/Label/Label.tsx"),p=a("./src/components/TextInput/TextInput.tsx");let g=[d.j({name:"copy",content:"Copy",shortcut:"Ctrl+C"}),d.j({name:"paste",content:"Paste",shortcut:"Ctrl+V"}),m.$(),m._({name:"share",content:"Share",items:[d.j({name:"email",content:"By email"}),d.j({name:"link",content:"Copy link"})]})];function MenuCommandsPreview(){let[e,r]=(0,t.useState)("");return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.I,{items:g,onActivate:r,trigger:({ref:e,...r})=>(0,s.jsx)(c.$,{ref:e,...r,variant:"outline",children:"File actions"})}),(0,s.jsx)("output",{children:e?`Selected: ${e}`:"Choose an action from the menu."})]})}r.default={title:"Components/MenuButton",component:i.I,tags:["autodocs"],args:{items:g}};let x={name:"Triggers and commands",parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(n.J,{children:[(0,s.jsx)(n.R,{title:"Nested actions",children:(0,s.jsx)(MenuCommandsPreview,{})}),(0,s.jsx)(n.R,{title:"Changing availability",children:(0,s.jsx)(DynamicCommandsExample,{})})]})},h={args:{trigger:({ref:e,...r})=>(0,s.jsx)(c.$,{ref:e,...r,children:"More"})}};function ControlledMenuExample(){let[e,r]=(0,t.useState)(!1),[a,n]=(0,t.useState)("");return(0,s.jsxs)(o.A,{gap:"md",align:"center",children:[(0,s.jsx)(i.I,{items:g,open:e,onOpenChange:e=>{r(e),e||n("")},onSubmenuOpenChange:(e,r)=>n(r?e:""),trigger:e=>(0,s.jsx)(c.$,{...e,children:"File actions"})}),(0,s.jsx)("output",{children:e?a||"File actions":"Closed"})]})}let b={render:()=>(0,s.jsx)(ControlledMenuExample,{})};function DynamicCommandsExample(){let e=(0,t.useId)(),[r,a]=(0,t.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(o.A,{align:"center",gap:"xs",children:[(0,s.jsx)(l.S,{id:e,checked:r,onChange:e=>a(e.currentTarget.checked)}),(0,s.jsx)(u.J,{htmlFor:e,children:"Commands available"})]}),(0,s.jsx)(i.I,{items:r?g:[],trigger:({ref:e,...r})=>(0,s.jsx)(c.$,{ref:e,...r,children:"Actions"})}),(0,s.jsx)(p.k,{"aria-label":"Editor"})]})}let j={render:()=>(0,s.jsx)(DynamicCommandsExample,{}),parameters:{docs:{description:{story:"Toggle availability to compare empty and populated menus with a styled Button trigger. Enter, Space, and ArrowDown enter available commands; Escape and Tab retain the trigger-relative dismissal policy. The editor is an independent focus destination."}}}},y={args:h.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},C={args:h.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Triggers and commands',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      <Example title="Nested actions">
        <MenuCommandsPreview />
      </Example>
      <Example title="Changing availability">
        <DynamicCommandsExample />
      </Example>
    </ExampleGrid>
  ),
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: ({ ref, ...props }) => (
      <Button ref={ref} {...props}>
        More
      </Button>
    ),
  },
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:"{ render: () => <ControlledMenuExample /> }",...b.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <DynamicCommandsExample />,
  parameters: {
    docs: {
      description: {
        story:
          'Toggle availability to compare empty and populated menus with a styled Button trigger. Enter, Space, and ArrowDown enter available commands; Escape and Tab retain the trigger-relative dismissal policy. The editor is an independent focus destination.',
      },
    },
  },
}`,...j.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...y.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...C.parameters?.docs?.source}}},a.d(r,{},{Controlled:b,DarkMode:C,Default:h,DynamicCommands:j,LightMode:y,Showcase:x,__namedExportsOrder:["Showcase","Default","Controlled","DynamicCommands","LightMode","DarkMode"]})},"./src/components/Label/Label.tsx"(e,r,a){a.d(r,{J:()=>d});var s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/utilities/forwardRef/index.ts"),n=a("../ui-base/src/components/BaseLabel/BaseLabel.tsx"),i={label:"label-TQerEk4veq","size-sm":"size-sm-WaPKIoLcic",sizeSm:"size-sm-WaPKIoLcic","size-md":"size-md-YWa23V4AXQ",sizeMd:"size-md-YWa23V4AXQ","size-lg":"size-lg-LQQu2O1vIo",sizeLg:"size-lg-LQQu2O1vIo",disabled:"disabled-LMn5zY1TLg",error:"error-na6UAiINQO"};let d=o.R(function LabelRender({ref:e,size:r="md",disabled:a=!1,error:o=!1,className:d,style:m,...c}){let l=t.A(i.label,i[`size-${r}`],a&&i.disabled,o&&i.error,d);return(0,s.jsx)(n.y,{...c,ref:e,className:l,style:m})})}}]);