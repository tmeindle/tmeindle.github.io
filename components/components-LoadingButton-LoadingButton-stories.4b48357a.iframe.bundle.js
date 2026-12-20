/*! LICENSE: components-LoadingButton-LoadingButton-stories.4b48357a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([[6],{"./src/components/LoadingButton/LoadingButton.stories.tsx"(e,o,a){a.r(o),a.d(o,{DarkMode:()=>f,Default:()=>m,LightMode:()=>b,Loading:()=>g,LoadingError:()=>h,LoadingSecondary:()=>p,LoadingTertiary:()=>y,Showcase:()=>u,__namedExportsOrder:()=>L,default:()=>c});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("./.storybook/Examples.tsx"),i=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/utilities/forwardRef/index.ts"),s=a("./src/components/Button/Button.tsx");let l=d.R(function LoadingButtonRender({ref:e,loading:o=!1,loadingLabel:a="Loading…",icon:t,iconEnd:d,children:l,...c}){return(0,n.jsxs)(s.$,{ref:e,...c,className:i.A(c.className,o&&"loading-f9zaMRH2C6"),icon:o?void 0:t,iconEnd:o?void 0:d,"aria-busy":o||void 0,"aria-disabled":o||c["aria-disabled"],children:[o?(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)("span",{"aria-hidden":"true",className:"spinner-A4RBvTgwm4"}),(0,n.jsx)("span",{className:"srOnly-tpCHjJuySj",children:a})]}):null,l]})});l.__docgenInfo={description:`Styled button with a built-in loading state.
Composed on top of Button with its color, treatment, size, and icon props.

When \`loading\` is true:
- A spinner replaces any icons and is rendered before the label.
- An sr-only span provides \`loadingLabel\` as accessible text.
- \`aria-busy="true"\` is set on the underlying button element.
- BaseButton suppresses activation while the button remains the pointer hit target.`,methods:[],displayName:"LoadingButton",props:{loading:{defaultValue:{value:"false",computed:!1},required:!1},loadingLabel:{defaultValue:{value:"'Loading…'",computed:!1},required:!1}}};var c={title:"Components/LoadingButton",component:l,tags:["autodocs"],argTypes:{loading:{control:"boolean",description:"Shows a spinner and marks the button as aria-busy",table:{defaultValue:{summary:"false"}}},loadingLabel:{control:"text",description:"Hidden accessible context rendered while loading"},color:{control:"select",options:["primary","secondary","tertiary","success","warning","error","info"],description:"Semantic color role",table:{defaultValue:{summary:"primary"}}},variant:{control:"select",options:["solid","subtle","outline","ghost"],description:"Visual treatment",table:{defaultValue:{summary:"solid"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the button",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the button",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches button to fill its container",table:{defaultValue:{summary:"false"}}},children:{control:"text",description:"Button label"}},args:{children:"Save",loadingLabel:"Saving…"}};let u={name:"Loading button sizes",parameters:{controls:{disable:!0}},render:()=>(0,n.jsx)(t.J,{children:t.L.map(e=>(0,n.jsx)(t.R,{title:t.h(e),children:(0,n.jsx)(l,{size:e,loading:!0,loadingLabel:"Saving…",children:"Save changes"})},e))})},m={args:{loading:!1,children:"Save"}},g={args:{loading:!0,children:"Save"}},p={name:"Loading – Secondary",args:{loading:!0,color:"secondary",variant:"outline",children:"Uploading",loadingLabel:"Uploading file…"}},y={name:"Loading – Tertiary",args:{loading:!0,color:"tertiary",variant:"ghost",children:"Continue",loadingLabel:"Continuing…"}},h={name:"Loading – Error",args:{loading:!0,color:"error",children:"Deleting",loadingLabel:"Deleting record…"}},b={decorators:[e=>(0,n.jsx)("div",{"data-theme":"light",style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})],render:()=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l,{color:"primary",children:"Save"}),(0,n.jsx)(l,{color:"primary",loading:!0,children:"Save"}),(0,n.jsx)(l,{color:"secondary",variant:"outline",loading:!0,children:"Upload"}),(0,n.jsx)(l,{color:"tertiary",loading:!0,children:"Continue"}),(0,n.jsx)(l,{color:"error",loading:!0,children:"Delete"})]})},f={decorators:[e=>(0,n.jsx)("div",{"data-theme":"dark",style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,n.jsx)(e,{})})],render:()=>(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(l,{color:"primary",children:"Save"}),(0,n.jsx)(l,{color:"primary",loading:!0,children:"Save"}),(0,n.jsx)(l,{color:"secondary",variant:"outline",loading:!0,children:"Upload"}),(0,n.jsx)(l,{color:"tertiary",loading:!0,children:"Continue"}),(0,n.jsx)(l,{color:"error",loading:!0,children:"Delete"})]})},L=["Showcase","Default","Loading","LoadingSecondary","LoadingTertiary","LoadingError","LightMode","DarkMode"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Loading button sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <LoadingButton size={size} loading loadingLabel="Saving…">\r
            Save changes\r
          </LoadingButton>\r
        </Example>)}\r
    </ExampleGrid>
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    loading: false,
    children: 'Save'
  }
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true,
    children: 'Save'
  }
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Loading – Secondary',
  args: {
    loading: true,
    color: 'secondary',
    variant: 'outline',
    children: 'Uploading',
    loadingLabel: 'Uploading file…'
  }
}`,...p.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Loading – Tertiary',
  args: {
    loading: true,
    color: 'tertiary',
    variant: 'ghost',
    children: 'Continue',
    loadingLabel: 'Continuing…'
  }
}`,...y.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Loading – Error',
  args: {
    loading: true,
    color: 'error',
    children: 'Deleting',
    loadingLabel: 'Deleting record…'
  }
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>],
  render: () => <>\r
      <LoadingButton color="primary">Save</LoadingButton>\r
      <LoadingButton color="primary" loading>\r
        Save\r
      </LoadingButton>\r
      <LoadingButton color="secondary" variant="outline" loading>\r
        Upload\r
      </LoadingButton>\r
      <LoadingButton color="tertiary" loading>\r
        Continue\r
      </LoadingButton>\r
      <LoadingButton color="error" loading>\r
        Delete\r
      </LoadingButton>\r
    </>
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.75rem',
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>],
  render: () => <>\r
      <LoadingButton color="primary">Save</LoadingButton>\r
      <LoadingButton color="primary" loading>\r
        Save\r
      </LoadingButton>\r
      <LoadingButton color="secondary" variant="outline" loading>\r
        Upload\r
      </LoadingButton>\r
      <LoadingButton color="tertiary" loading>\r
        Continue\r
      </LoadingButton>\r
      <LoadingButton color="error" loading>\r
        Delete\r
      </LoadingButton>\r
    </>
}`,...f.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,o){function r(e){var o,a,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(o=0;o<t;o++)e[o]&&(a=r(e[o]))&&(n&&(n+=" "),n+=a)}else for(a in e)e[a]&&(n&&(n+=" "),n+=a);return n}o.A=function clsx(){for(var e,o,a=0,n="",t=arguments.length;a<t;a++)(e=arguments[a])&&(o=r(e))&&(n&&(n+=" "),n+=o);return n}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,o,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),i=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,s=n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function q(e,o,a){var n,i={},c=null,u=null;for(n in void 0!==a&&(c=""+a),void 0!==o.key&&(c=""+o.key),void 0!==o.ref&&(u=o.ref),o)d.call(o,n)&&!l.hasOwnProperty(n)&&(i[n]=o[n]);if(e&&e.defaultProps)for(n in o=e.defaultProps)void 0===i[n]&&(i[n]=o[n]);return{$$typeof:t,type:e,key:c,ref:u,props:i,_owner:s.current}}o.Fragment=i,o.jsx=q,o.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,o,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")}}]);