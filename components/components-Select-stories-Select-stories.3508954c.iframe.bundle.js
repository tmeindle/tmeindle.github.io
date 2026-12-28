/*! LICENSE: components-Select-stories-Select-stories.3508954c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["vo"],{"./src/components/Select/stories/Select.stories.tsx"(e,o,a){a.r(o);var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("./src/components/FlexLayout/FlexLayout.tsx"),i=a("./stories/support/Examples.tsx"),s=a("../ui-base/src/hooks/useFormField/useFormField.ts"),n=a("./src/components/FormField/FormField.tsx"),d=a("./src/components/Label/Label.tsx"),c=a("./src/components/Select/Select.tsx");o.default={title:"Components/Select",component:c.l,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the select",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the select",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches select to fill its container",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean",description:"Applies invalid styling to the select. Use FormField to compose a status message."}},args:{"aria-label":"Color",id:"select-demo"}};let p={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsx)(i.U,{label:"Delivery method",rowHeading:"State",rows:["optional","required","invalid","disabled"],columns:i.L,cell:(e,o)=>(0,l.jsxs)(c.l,{size:o,"aria-label":"Delivery method",defaultValue:"invalid"===e?"":"standard",required:"required"===e||"invalid"===e,"aria-invalid":"invalid"===e,disabled:"disabled"===e,children:[(0,l.jsx)("option",{value:"",children:"Choose a method"}),(0,l.jsxs)("optgroup",{label:"Delivery",children:[(0,l.jsx)("option",{value:"standard",children:"Standard"}),(0,l.jsx)("option",{value:"express",children:"Express"})]}),(0,l.jsx)("option",{value:"pickup",children:"Pickup"})]})})},u={render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Select a color…"}),(0,l.jsx)("option",{value:"red",children:"Red"}),(0,l.jsx)("option",{value:"green",children:"Green"}),(0,l.jsx)("option",{value:"blue",children:"Blue"})]})},m={name:"With helper text",render:function FieldExample(){let e="Select your country of residence.",o=s.W({id:"story-select-country",helperText:e});return(0,l.jsxs)(t.A,{direction:"column",gap:"3xs",children:[(0,l.jsx)(d.J,{...o.labelProps,children:"Country"}),(0,l.jsxs)(c.l,{...o.controlProps,children:[(0,l.jsx)("option",{value:"",children:"Choose a country…"}),(0,l.jsx)("option",{value:"us",children:"United States"}),(0,l.jsx)("option",{value:"uk",children:"United Kingdom"}),(0,l.jsx)("option",{value:"ca",children:"Canada"})]}),o.helperId&&(0,l.jsx)("span",{...o.helperProps,style:{fontSize:"0.875rem",color:"var(--ui-color-text-secondary)"},children:e})]})}},g={name:"With error message",render:function FieldExample(){return(0,l.jsx)(n.z,{title:()=>"Category",status:()=>(0,l.jsx)("span",{role:"alert",children:"Please select a category."}),statusTone:"error","aria-invalid":!0,control:({controlProps:e})=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Choose..."}),(0,l.jsx)("option",{value:"a",children:"Category A"}),(0,l.jsx)("option",{value:"b",children:"Category B"})]})})}},x={args:{"aria-label":"Locked",disabled:!0},render:e=>(0,l.jsx)(c.l,{...e,children:(0,l.jsx)("option",{value:"locked",children:"Cannot change"})})},h={args:{"aria-label":"Priority",required:!0},render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Select priority…"}),(0,l.jsx)("option",{value:"low",children:"Low"}),(0,l.jsx)("option",{value:"medium",children:"Medium"}),(0,l.jsx)("option",{value:"high",children:"High"})]})},b={name:"With optgroups",args:{"aria-label":"Vehicle"},render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Choose a vehicle…"}),(0,l.jsxs)("optgroup",{label:"Cars",children:[(0,l.jsx)("option",{value:"sedan",children:"Sedan"}),(0,l.jsx)("option",{value:"suv",children:"SUV"})]}),(0,l.jsxs)("optgroup",{label:"Trucks",children:[(0,l.jsx)("option",{value:"pickup",children:"Pickup"}),(0,l.jsx)("option",{value:"semi",children:"Semi"})]})]})},v={args:{size:"sm","aria-label":"Small"},render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]})},f={args:{size:"lg","aria-label":"Large"},render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]})},j={name:"All sizes",render:()=>(0,l.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"280px"},children:[(0,l.jsxs)(c.l,{size:"sm","aria-label":"Small",id:"sizes-sm",children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]}),(0,l.jsxs)(c.l,{size:"md","aria-label":"Medium",id:"sizes-md",children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]}),(0,l.jsxs)(c.l,{size:"lg","aria-label":"Large",id:"sizes-lg",children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]})]})},y={name:"Full width",args:{"aria-label":"Full-width select",fullWidth:!0},render:e=>(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Choose…"}),(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]})},S={name:"Without label (aria-labelledby)",args:{"aria-label":void 0,"aria-labelledby":"external-select-label"},render:e=>(0,l.jsxs)("div",{children:[(0,l.jsx)("span",{id:"external-select-label",style:{display:"block",marginBottom:"0.25rem"},children:"Color"}),(0,l.jsxs)(c.l,{...e,children:[(0,l.jsx)("option",{value:"",children:"Pick a color…"}),(0,l.jsx)("option",{value:"red",children:"Red"}),(0,l.jsx)("option",{value:"green",children:"Green"})]})]})},LightAndDark=()=>(0,l.jsxs)(t.A,{gap:"2xl",wrap:!0,children:[(0,l.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,l.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,l.jsxs)(c.l,{"aria-label":"Default",id:"ld-light-1",children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]}),(0,l.jsxs)(t.A,{direction:"column",gap:"3xs",children:[(0,l.jsx)(c.l,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-2","aria-describedby":"ld-light-2-error",children:(0,l.jsx)("option",{value:"",children:"Choose…"})}),(0,l.jsx)("span",{id:"ld-light-2-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error-text)"},children:"Required"})]}),(0,l.jsx)(c.l,{"aria-label":"Disabled",disabled:!0,id:"ld-light-3",children:(0,l.jsx)("option",{value:"a",children:"Locked"})})]}),(0,l.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,l.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,l.jsxs)(c.l,{"aria-label":"Default",id:"ld-dark-1",children:[(0,l.jsx)("option",{value:"a",children:"Option A"}),(0,l.jsx)("option",{value:"b",children:"Option B"})]}),(0,l.jsxs)(t.A,{direction:"column",gap:"3xs",children:[(0,l.jsx)(c.l,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-2","aria-describedby":"ld-dark-2-error",children:(0,l.jsx)("option",{value:"",children:"Choose…"})}),(0,l.jsx)("span",{id:"ld-dark-2-error",role:"alert",style:{fontSize:"0.875rem",color:"var(--ui-color-error-text)"},children:"Required"})]}),(0,l.jsx)(c.l,{"aria-label":"Disabled",disabled:!0,id:"ld-dark-3",children:(0,l.jsx)("option",{value:"a",children:"Locked"})})]})]});LightAndDark.storyName="Light & Dark";let w={args:u.args,render:u.render,globals:{theme:"light"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},k={args:u.args,render:u.render,globals:{theme:"dark"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Delivery method"
      rowHeading="State"
      rows={['optional', 'required', 'invalid', 'disabled'] as const}
      columns={sizes}
      cell={(state, size) => (
        <Select
          size={size}
          aria-label="Delivery method"
          defaultValue={state === 'invalid' ? '' : 'standard'}
          required={state === 'required' || state === 'invalid'}
          aria-invalid={state === 'invalid'}
          disabled={state === 'disabled'}
        >
          <option value="">Choose a method</option>
          <optgroup label="Delivery">
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </optgroup>
          <option value="pickup">Pickup</option>
        </Select>
      )}
    />
  ),
}`,...p.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Select {...args}>
      <option value="">Select a color…</option>
      <option value="red">Red</option>
      <option value="green">Green</option>
      <option value="blue">Blue</option>
    </Select>
  ),
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'With helper text',
  render: function FieldExample() {
    const helperText = 'Select your country of residence.';
    const field = useFormField({ id: 'story-select-country', helperText });
    return (
      <FlexLayout direction="column" gap="3xs">
        <Label {...field.labelProps}>Country</Label>
        <Select {...field.controlProps}>
          <option value="">Choose a country…</option>
          <option value="us">United States</option>
          <option value="uk">United Kingdom</option>
          <option value="ca">Canada</option>
        </Select>
        {field.helperId && (
          <span {...field.helperProps} style={{ fontSize: '0.875rem', color: 'var(--ui-color-text-secondary)' }}>
            {helperText}
          </span>
        )}
      </FlexLayout>
    );
  },
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'With error message',
  render: function FieldExample() {
    return (
      <FormField
        title={() => 'Category'}
        status={() => <span role="alert">Please select a category.</span>}
        statusTone="error"
        aria-invalid
        control={({ controlProps }) => (
          <Select {...controlProps}>
            <option value="">Choose...</option>
            <option value="a">Category A</option>
            <option value="b">Category B</option>
          </Select>
        )}
      />
    );
  },
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Locked', disabled: true },
  render: (args) => (
    <Select {...args}>
      <option value="locked">Cannot change</option>
    </Select>
  ),
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Priority', required: true },
  render: (args) => (
    <Select {...args}>
      <option value="">Select priority…</option>
      <option value="low">Low</option>
      <option value="medium">Medium</option>
      <option value="high">High</option>
    </Select>
  ),
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'With optgroups',
  args: { 'aria-label': 'Vehicle' },
  render: (args) => (
    <Select {...args}>
      <option value="">Choose a vehicle…</option>
      <optgroup label="Cars">
        <option value="sedan">Sedan</option>
        <option value="suv">SUV</option>
      </optgroup>
      <optgroup label="Trucks">
        <option value="pickup">Pickup</option>
        <option value="semi">Semi</option>
      </optgroup>
    </Select>
  ),
}`,...b.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { size: 'sm', 'aria-label': 'Small' },
  render: (args) => (
    <Select {...args}>
      <option value="a">Option A</option>
      <option value="b">Option B</option>
    </Select>
  ),
}`,...v.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { size: 'lg', 'aria-label': 'Large' },
  render: (args) => (
    <Select {...args}>
      <option value="a">Option A</option>
      <option value="b">Option B</option>
    </Select>
  ),
}`,...f.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '280px' }}>
      <Select size="sm" aria-label="Small" id="sizes-sm">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>
      <Select size="md" aria-label="Medium" id="sizes-md">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>
      <Select size="lg" aria-label="Large" id="sizes-lg">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: { 'aria-label': 'Full-width select', fullWidth: true },
  render: (args) => (
    <Select {...args}>
      <option value="">Choose…</option>
      <option value="a">Option A</option>
      <option value="b">Option B</option>
    </Select>
  ),
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Without label (aria-labelledby)',
  args: { 'aria-label': undefined, 'aria-labelledby': 'external-select-label' },
  render: (args) => (
    <div>
      <span id="external-select-label" style={{ display: 'block', marginBottom: '0.25rem' }}>
        Color
      </span>
      <Select {...args}>
        <option value="">Pick a color…</option>
        <option value="red">Red</option>
        <option value="green">Green</option>
      </Select>
    </div>
  ),
}`,...S.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => (
  <FlexLayout gap="2xl" wrap>
    <div
      data-theme="light"
      style={{
        padding: '2rem',
        background: '#ffffff',
        color: '#111827',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '260px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Light</span>
      <Select aria-label="Default" id="ld-light-1">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>
      <FlexLayout direction="column" gap="3xs">
        <Select aria-label="Error" aria-invalid id="ld-light-2" aria-describedby="ld-light-2-error">
          <option value="">Choose…</option>
        </Select>
        <span id="ld-light-2-error" role="alert" style={{ fontSize: '0.875rem', color: 'var(--ui-color-error-text)' }}>
          Required
        </span>
      </FlexLayout>
      <Select aria-label="Disabled" disabled id="ld-light-3">
        <option value="a">Locked</option>
      </Select>
    </div>
    <div
      data-theme="dark"
      style={{
        padding: '2rem',
        background: '#111827',
        color: '#f9fafb',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        minWidth: '260px',
      }}
    >
      <span style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Dark</span>
      <Select aria-label="Default" id="ld-dark-1">
        <option value="a">Option A</option>
        <option value="b">Option B</option>
      </Select>
      <FlexLayout direction="column" gap="3xs">
        <Select aria-label="Error" aria-invalid id="ld-dark-2" aria-describedby="ld-dark-2-error">
          <option value="">Choose…</option>
        </Select>
        <span id="ld-dark-2-error" role="alert" style={{ fontSize: '0.875rem', color: 'var(--ui-color-error-text)' }}>
          Required
        </span>
      </FlexLayout>
      <Select aria-label="Disabled" disabled id="ld-dark-3">
        <option value="a">Locked</option>
      </Select>
    </div>
  </FlexLayout>
)`,...LightAndDark.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...w.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: Default.args,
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
}`,...k.parameters?.docs?.source}}},a.d(o,{},{AllSizes:j,DarkMode:k,Default:u,Disabled:x,FullWidth:y,Large:f,LightAndDark:LightAndDark,LightMode:w,NoLabel:S,Required:h,Showcase:p,Small:v,WithError:g,WithHelperText:m,WithOptgroups:b,__namedExportsOrder:["Showcase","Default","WithHelperText","WithError","Disabled","Required","WithOptgroups","Small","Large","AllSizes","FullWidth","NoLabel","LightAndDark","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,o){function r(e){var o,a,l="";if("string"==typeof e||"number"==typeof e)l+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(o=0;o<t;o++)e[o]&&(a=r(e[o]))&&(l&&(l+=" "),l+=a)}else for(a in e)e[a]&&(l&&(l+=" "),l+=a);return l}o.A=function clsx(){for(var e,o,a=0,l="",t=arguments.length;a<t;a++)(e=arguments[a])&&(o=r(e))&&(l&&(l+=" "),l+=o);return l}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),i=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,n=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,o,a){var l,i={},c=null,p=null;for(l in void 0!==a&&(c=""+a),void 0!==o.key&&(c=""+o.key),void 0!==o.ref&&(p=o.ref),o)s.call(o,l)&&!d.hasOwnProperty(l)&&(i[l]=o[l]);if(e&&e.defaultProps)for(l in o=e.defaultProps)void 0===i[l]&&(i[l]=o[l]);return{$$typeof:t,type:e,key:c,ref:p,props:i,_owner:n.current}}o.Fragment=i,o.jsx=q,o.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,o,a){e.exports=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,o,a){a.d(o,{y:()=>i});var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:o,children:a,required:i=!1,requiredIndicator:s,description:n,descriptionId:d,id:c,className:p,style:u,"data-part":m}){let g=t.A("label-ABj5ogmAuk",p);return(0,l.jsxs)("label",{ref:e,htmlFor:o,id:c,className:g,style:u,"data-part":m,children:[(0,l.jsxs)("span",{className:"text-CrwPd8JCAc",children:[a,i&&(0,l.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=s?s():"*"})]}),null!=n&&(0,l.jsx)("span",{id:d,className:"description-PlbKciNvs3","data-part":"description",children:n()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:o="neutral",...a}){return(0,l.jsx)("div",{...a,ref:e,"data-part":"status","data-tone":o})});a.d(o,{},{v:t})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:o="description",...a}){return(0,l.jsx)("div",{...a,ref:e,"data-part":o})});a.d(o,{},{c:t})},"../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=a("../ui-base/src/utilities/composeRefs/index.ts");function useAccessibleNameWarning(e,o,{id:a,ariaLabel:i,ariaLabelledby:s,ownedControlRefs:n},d){let c=(0,l.useRef)(null);return t.C(o,()=>c.current,[]),(0,l.useEffect)(function warnOnMissingAccessibleName(){},[e,a,i,s,d,n]),c}a.d(o,{},{T:useAccessibleNameWarning})},"../ui-base/src/hooks/useFormField/useFormField.ts"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function useFormField({id:e,helperText:o,error:a,"aria-describedby":t}){let i=(0,l.useId)(),s=e??i,n=!!a,d="string"==typeof a&&a.length>0?a:void 0,c=null!=d?`${s}-error`:void 0,p=null==o||n?void 0:`${s}-helper`,u=[t,c??p].filter(Boolean),m=u.length>0?u.join(" "):void 0;return{resolvedId:s,hasError:n,errorMessage:d,errorId:c,helperId:p,ariaDescribedby:m,labelProps:{htmlFor:s},groupLabelProps:{id:`${s}-label`},groupProps:{id:s,"aria-labelledby":`${s}-label`,"aria-describedby":m},controlProps:{id:s,"aria-describedby":m,"aria-invalid":!!n||void 0},errorProps:{id:c??`${s}-error`,role:"alert"},helperProps:{id:p??`${s}-helper`}}}a.d(o,{},{W:useFormField})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:o="hidden",...a}){return"text"===o?(0,l.jsx)("input",{...a,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,l.jsx)("input",{...a,ref:e,type:"hidden"})});a.d(o,{},{v:t})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,o,a){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}a.d(o,{},{J:isAriaInvalid})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,o,a){var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,l.isValidElement)(e)||e.type!==l.Fragment||hasSlotContent(e.props.children))}a.d(o,{},{A:hasSlotContent})},"./src/components/FlexLayout/FlexLayout.tsx"(e,o,a){a.d(o,{A:()=>d});var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/forwardRef/index.ts"),s=a("./src/components/FlexLayout/internal/layout.ts"),n={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let d=i.R(function FlexLayoutRender({ref:e,direction:o="row",wrap:a,...i}){let d=t.A("column"===o&&n.column,a&&n.wrap);return(0,l.jsx)("div",{ref:e,...s.B(i,n,d)})})},"./src/components/FormField/FormField.tsx"(e,o,a){a.d(o,{z:()=>b});var l=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=a("../ui-base/src/utilities/forwardRef/index.ts"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("../ui-base/src/internal/forms/hasSlotContent.ts"),d=a("../ui-base/src/internal/forms/SubmissionInput.tsx"),c=a("../ui-base/src/utilities/composeRefs/index.ts"),p=a("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let u=i.R(function FieldLabelRender({ref:e,mode:o,htmlFor:a,required:t,children:i,...s}){let n=c.s(e,void 0);return"aria"===o?(0,l.jsxs)("div",{...s,ref:n,"data-part":"title",children:[i,t&&(0,l.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,l.jsx)(p.y,{...s,ref:n,htmlFor:a,required:t,"data-part":"title",children:i})});var m=a("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),g=a("../ui-base/src/components/FieldText/FieldText.tsx");let x=["title","description","control","helper","status"];function validateOrder(e){let o=new Set(e);if(Array.from(o).some(e=>!x.includes(e)))throw Error("FormField order contains an unknown slot.");if(o.size!==e.length||!o.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let h=i.R(function BaseFormFieldRender({ref:e,title:o,description:a,control:i,helper:c,status:p,order:h=x,labelMode:b="native",statusTone:v="neutral",required:f=!1,disabled:j=!1,readOnly:y=!1,submission:S,id:w,className:k,style:F,"aria-label":_,"aria-labelledby":A,"aria-describedby":D,"aria-invalid":L}){let O,R=(0,s.useId)(),C=`form-field-${R}`;validateOrder(h);let W=new Set(D?.split(/[\t\n\f\r ]+/).filter(Boolean)),z={},B={title:()=>o?.({required:f}),description:a,helper:c,status:p};h.forEach(e=>{if("control"===e)return;let o=B[e]?.();if(!n.A(o))return;let a=`form-field-${e}-${R}`;if("title"===e){O=a,z.title=(0,l.jsx)(u,{..."native"===b?{htmlFor:C}:{mode:"aria"},id:a,required:f,children:o},e);return}W.add(a),z[e]="status"===e?(0,l.jsx)(m.v,{id:a,tone:v,children:o},e):(0,l.jsx)(g.c,{id:a,part:e,children:o},e)}),z.control=(0,l.jsx)("div",{"data-part":"control",children:i({controlProps:{id:C,"aria-label":_,"aria-labelledby":A??("aria"===b?O:void 0),"aria-describedby":Array.from(W).join(" ")||void 0,"aria-invalid":L,disabled:j,readOnly:y}})},"control");let P=new Map,E=S?.entries.map(({name:e,value:o})=>{let a=P.get(e)??0;return P.set(e,a+1),(0,l.jsx)(d.v,{name:e,value:o,form:S.form,disabled:j},JSON.stringify([e,a]))});return(0,l.jsxs)("div",{ref:e,id:w,className:t.A("root-r8gqJ8PgL8",k),style:F,children:[h.map(e=>z[e]),E]})}),b=i.R(function FormFieldRender({ref:e,className:o,...a}){return(0,l.jsx)(h,{ref:e,className:t.A("root-xbWJR_TGgT",o),...a})})}}]);