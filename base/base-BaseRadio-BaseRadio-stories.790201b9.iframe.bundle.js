"use strict";(globalThis.rspackChunkui_base||=[]).push([["gj"],{"./src/base/BaseRadio/BaseRadio.stories.tsx"(e,a,l){l.r(a);var r=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=l("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=l("./src/base/BaseRadio/BaseRadio.tsx");function DeliveryExample({id:e,name:a,...l}){let d=(0,s.useId)(),o=(0,s.useId)();return(0,r.jsxs)("fieldset",{style:{border:"none",padding:0,margin:0},children:[(0,r.jsx)("legend",{children:"Delivery method"}),(0,r.jsxs)("label",{htmlFor:e??d,style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{...l,name:a,id:e??d}),"Standard"]}),(0,r.jsxs)("label",{htmlFor:o,style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{id:o,name:a,value:"express"}),"Express"]})]})}a.default={title:"Base/BaseRadio",component:n.p,tags:["autodocs"],argTypes:{onChange:{description:"Accepted native selection through the input event; cancel activation in onClick."},checked:{control:"boolean",description:"Controlled checked state; pair with onChange. Use defaultChecked for an interactive initial state.",table:{defaultValue:{summary:"false"}}},disabled:{control:"boolean",description:"Disables the radio (sets native disabled + aria-disabled)",table:{defaultValue:{summary:"false"}}},name:{control:"text",description:"Group name — radios with the same name are mutually exclusive"},value:{control:"text",description:"Value submitted when this radio is selected"},"aria-label":{control:"text",description:"Accessible label for the radio"}},render:e=>(0,r.jsx)(DeliveryExample,{...e}),decorators:[e=>(0,r.jsx)("div",{style:{padding:"2rem",background:"var(--ui-color-background)",color:"var(--ui-color-text-primary)"},children:(0,r.jsx)(e,{})})]};let d={args:{name:"default-delivery",value:"standard"}},o={args:{name:"checked-delivery",defaultChecked:!0,value:"standard"}},t={args:{name:"disabled-delivery",disabled:!0,value:"standard"}},i={name:"Uncontrolled group",render:()=>(0,r.jsxs)("fieldset",{style:{border:"none",padding:0,margin:0},children:[(0,r.jsx)("legend",{children:"Choose a color"}),(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",marginTop:"0.5rem"},children:[(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color-uncontrolled",value:"red"}),"Red"]}),(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color-uncontrolled",value:"green",defaultChecked:!0}),"Green (default)"]}),(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color-uncontrolled",value:"blue"}),"Blue"]})]})]})},c={render:()=>(0,r.jsxs)("fieldset",{style:{border:"none",padding:0,margin:0},children:[(0,r.jsx)("legend",{children:"Choose a color"}),(0,r.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",marginTop:"0.5rem"},children:[(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color",value:"red"}),"Red"]}),(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color",value:"green"}),"Green"]}),(0,r.jsxs)("label",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[(0,r.jsx)(n.p,{name:"color",value:"blue"}),"Blue"]})]})]})};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'default-delivery',
    value: 'standard'
  }
}`,...d.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'checked-delivery',
    defaultChecked: true,
    value: 'standard'
  }
}`,...o.parameters?.docs?.source}}},t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'disabled-delivery',
    disabled: true,
    value: 'standard'
  }
}`,...t.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Uncontrolled group',
  render: () => <fieldset style={{
    border: 'none',
    padding: 0,
    margin: 0
  }}>\r
      <legend>Choose a color</legend>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      marginTop: '0.5rem'
    }}>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color-uncontrolled" value="red" />\r
          Red\r
        </label>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color-uncontrolled" value="green" defaultChecked />\r
          Green (default)\r
        </label>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color-uncontrolled" value="blue" />\r
          Blue\r
        </label>\r
      </div>\r
    </fieldset>
}`,...i.parameters?.docs?.source},description:{story:"Uncontrolled group — no `checked` or `onChange` props.\r\n`defaultChecked` sets which radio is initially selected; the browser manages state.",...i.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <fieldset style={{
    border: 'none',
    padding: 0,
    margin: 0
  }}>\r
      <legend>Choose a color</legend>\r
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      marginTop: '0.5rem'
    }}>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color" value="red" />\r
          Red\r
        </label>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color" value="green" />\r
          Green\r
        </label>\r
        {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}\r
        <label style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>\r
          <BaseRadio name="color" value="blue" />\r
          Blue\r
        </label>\r
      </div>\r
    </fieldset>
}`,...c.parameters?.docs?.source},description:{story:"Group of native radios — arrow keys navigate between them.",...c.parameters?.docs?.description}}},l.d(a,{},{Checked:o,Default:d,Disabled:t,Group:c,UncontrolledGroup:i,__namedExportsOrder:["Default","Checked","Disabled","UncontrolledGroup","Group"]})}}]);