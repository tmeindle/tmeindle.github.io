/*! LICENSE: components-Checkbox-stories-Checkbox-stories.bbfdbf94.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["v"],{"./src/components/Checkbox/stories/Checkbox.stories.tsx"(e,a,o){o.r(a);var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("./src/components/FlexLayout/FlexLayout.tsx"),i=o("./stories/support/Examples.tsx"),d=o("./src/components/FormField/FormField.tsx"),n=o("./src/components/Checkbox/Checkbox.tsx");function CheckboxField({"aria-label":e,disabled:a,readOnly:o,...t}){return(0,l.jsx)(d.z,{title:e?()=>e:void 0,disabled:a,readOnly:o,control:({controlProps:e})=>(0,l.jsx)(n.S,{...t,...e})})}a.default={title:"Components/Checkbox",component:n.S,tags:["autodocs"],argTypes:{checked:{control:"select",options:[!1,!0,"indeterminate"],description:"Controlled checked state; pair with onChange. Use defaultChecked for an interactive initial state.",table:{defaultValue:{summary:"false"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the checkbox",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the checkbox",table:{defaultValue:{summary:"false"}}}},render:e=>(0,l.jsx)(CheckboxField,{...e}),args:{"aria-label":"Checkbox label"}};let c={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsx)(i.U,{label:"Checkbox comparison",rowHeading:"State",rows:["unchecked","checked","mixed","disabled"],columns:i.L,cell:(e,a)=>"mixed"===e?(0,l.jsx)(InteractiveCheckbox,{size:a,checked:"indeterminate","aria-label":"Some orders selected"}):(0,l.jsx)(CheckboxField,{size:a,defaultChecked:"checked"===e,disabled:"disabled"===e,"aria-label":"Select orders"})})},m={args:{"aria-label":"Accept terms and conditions"}},u={args:{defaultChecked:!0,"aria-label":"Accepted"}};function InteractiveCheckbox({defaultChecked:e=!1,checked:a=e,onChange:o,...s}){let[i,d]=(0,t.useState)(a),[n,c]=(0,t.useState)(a);function handleChange(e){d(e.currentTarget.checked),o?.(e)}return Object.is(n,a)||(c(a),d(a)),(0,l.jsx)(CheckboxField,{...s,checked:i,onChange:handleChange})}let p={args:{checked:"indeterminate","aria-label":"Select all (partial)"},render:e=>(0,l.jsx)(InteractiveCheckbox,{...e})},x={args:{disabled:!0,"aria-label":"Unavailable option"}},g={name:"Disabled (checked)",args:{checked:!0,disabled:!0,"aria-label":"Locked selection"}},b={args:{size:"sm","aria-label":"Small checkbox"}},h={args:{size:"md","aria-label":"Medium checkbox"}},k={args:{size:"lg","aria-label":"Large checkbox"}},f={render:e=>(0,l.jsx)(n.S,{...e}),name:"Without label (aria-label)",args:{"aria-label":"Toggle feature"}},y={render:()=>(0,l.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:"3rem",padding:"2rem"},children:[["horizontal-tb","vertical-rl","vertical-lr"].map(e=>(0,l.jsxs)("section",{style:{writingMode:e,direction:"rtl",display:"flex",gap:"1rem"},children:[(0,l.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":`${e} checked`}),(0,l.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":`${e} partial`})]},e)),(0,l.jsxs)("section",{style:{display:"grid",gap:"1rem","--ui-checkbox-md-size":"30px","--ui-checkbox-border-width":"4px"},children:[(0,l.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Custom size and border"}),(0,l.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Custom partial selection"})]})]})},j={render:()=>(0,l.jsxs)(s.A,{direction:"column",gap:"xs",children:[(0,l.jsx)(CheckboxField,{"aria-label":"Initially unchecked (uncontrolled)",defaultChecked:!1}),(0,l.jsx)(CheckboxField,{"aria-label":"Initially checked (uncontrolled)",defaultChecked:!0})]})},w={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,l.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,l.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,l.jsx)(CheckboxField,{"aria-label":"Unchecked"}),(0,l.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Checked"}),(0,l.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Indeterminate"}),(0,l.jsx)(CheckboxField,{disabled:!0,"aria-label":"Disabled"}),(0,l.jsx)(CheckboxField,{checked:!0,disabled:!0,"aria-label":"Disabled checked"}),(0,l.jsx)(CheckboxField,{size:"sm","aria-label":"Small"}),(0,l.jsx)(CheckboxField,{size:"lg","aria-label":"Large"})]}),(0,l.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"0.75rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,l.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,l.jsx)(CheckboxField,{"aria-label":"Unchecked"}),(0,l.jsx)(CheckboxField,{defaultChecked:!0,"aria-label":"Checked"}),(0,l.jsx)(InteractiveCheckbox,{checked:"indeterminate","aria-label":"Indeterminate"}),(0,l.jsx)(CheckboxField,{disabled:!0,"aria-label":"Disabled"}),(0,l.jsx)(CheckboxField,{checked:!0,disabled:!0,"aria-label":"Disabled checked"}),(0,l.jsx)(CheckboxField,{size:"sm","aria-label":"Small"}),(0,l.jsx)(CheckboxField,{size:"lg","aria-label":"Large"})]})]})},C={args:m.args,globals:{theme:"light"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},v={args:m.args,globals:{theme:"dark"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Checkbox comparison"
      rowHeading="State"
      rows={['unchecked', 'checked', 'mixed', 'disabled'] as const}
      columns={sizes}
      cell={(state, size) =>
        state === 'mixed' ? (
          <InteractiveCheckbox size={size} checked="indeterminate" aria-label="Some orders selected" />
        ) : (
          <CheckboxField
            size={size}
            defaultChecked={state === 'checked'}
            disabled={state === 'disabled'}
            aria-label="Select orders"
          />
        )
      }
    />
  ),
}`,...c.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Accept terms and conditions',
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    'aria-label': 'Accepted',
  },
}`,...u.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    checked: 'indeterminate',
    'aria-label': 'Select all (partial)',
  },
  render: (args) => <InteractiveCheckbox {...args} />,
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Unavailable option',
  },
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Disabled (checked)',
  args: {
    checked: true,
    disabled: true,
    'aria-label': 'Locked selection',
  },
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small checkbox',
  },
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium checkbox',
  },
}`,...h.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large checkbox',
  },
}`,...k.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => <Checkbox {...args} />,
  name: 'Without label (aria-label)',
  args: {
    'aria-label': 'Toggle feature',
  },
}`,...f.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', padding: '2rem' }}>
      {(['horizontal-tb', 'vertical-rl', 'vertical-lr'] as const).map((writingMode) => (
        <section key={writingMode} style={{ writingMode, direction: 'rtl', display: 'flex', gap: '1rem' }}>
          <CheckboxField defaultChecked aria-label={\`$\{writingMode} checked\`} />
          <InteractiveCheckbox checked="indeterminate" aria-label={\`$\{writingMode} partial\`} />
        </section>
      ))}
      <section
        style={{
          display: 'grid',
          gap: '1rem',
          '--ui-checkbox-md-size': '30px',
          '--ui-checkbox-border-width': '4px',
        }}
      >
        <CheckboxField defaultChecked aria-label="Custom size and border" />
        <InteractiveCheckbox checked="indeterminate" aria-label="Custom partial selection" />
      </section>
    </div>
  ),
}`,...y.parameters?.docs?.source},description:{story:"Native labels follow the surrounding text flow while state marks stay in their own frame.",...y.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout direction="column" gap="xs">
      <CheckboxField aria-label="Initially unchecked (uncontrolled)" defaultChecked={false} />
      <CheckboxField aria-label="Initially checked (uncontrolled)" defaultChecked />
    </FlexLayout>
  ),
}`,...j.parameters?.docs?.source},description:{story:"Uncontrolled — no `checked` or `onChange` props.\n`defaultChecked` sets the initial state; interaction works without any handler.",...j.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Light Mode
        </p>
        <CheckboxField aria-label="Unchecked" />
        <CheckboxField defaultChecked aria-label="Checked" />
        <InteractiveCheckbox checked="indeterminate" aria-label="Indeterminate" />
        <CheckboxField disabled aria-label="Disabled" />
        <CheckboxField checked disabled aria-label="Disabled checked" />
        <CheckboxField size="sm" aria-label="Small" />
        <CheckboxField size="lg" aria-label="Large" />
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          padding: '2rem',
          background: 'var(--ui-color-background)',
        }}
      >
        <p
          style={{
            color: 'var(--ui-color-text-secondary)',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            margin: 0,
          }}
        >
          Dark Mode
        </p>
        <CheckboxField aria-label="Unchecked" />
        <CheckboxField defaultChecked aria-label="Checked" />
        <InteractiveCheckbox checked="indeterminate" aria-label="Indeterminate" />
        <CheckboxField disabled aria-label="Disabled" />
        <CheckboxField checked disabled aria-label="Disabled checked" />
        <CheckboxField size="sm" aria-label="Small" />
        <CheckboxField size="lg" aria-label="Large" />
      </div>
    </div>
  ),
}`,...w.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},o.d(a,{},{Checked:u,DarkMode:v,Default:m,Disabled:x,DisabledChecked:g,FlowAndTokens:y,Indeterminate:p,Large:k,LightAndDarkSideBySide:w,LightMode:C,Medium:h,Showcase:c,Small:b,Uncontrolled:j,WithoutLabel:f,__namedExportsOrder:["Showcase","Default","Checked","Indeterminate","Disabled","DisabledChecked","Small","Medium","Large","WithoutLabel","FlowAndTokens","Uncontrolled","LightAndDarkSideBySide","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,o,l="";if("string"==typeof e||"number"==typeof e)l+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(o=r(e[a]))&&(l&&(l+=" "),l+=o)}else for(o in e)e[o]&&(l&&(l+=" "),l+=o);return l}a.A=function clsx(){for(var e,a,o=0,l="",t=arguments.length;o<t;o++)(e=arguments[o])&&(a=r(e))&&(l&&(l+=" "),l+=a);return l}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,o){var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),s=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,d=l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,o){var l,s={},c=null,m=null;for(l in void 0!==o&&(c=""+o),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(m=a.ref),a)i.call(a,l)&&!n.hasOwnProperty(l)&&(s[l]=a[l]);if(e&&e.defaultProps)for(l in a=e.defaultProps)void 0===s[l]&&(s[l]=a[l]);return{$$typeof:t,type:e,key:c,ref:m,props:s,_owner:d.current}}a.Fragment=s,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,o){var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...o}){return(0,l.jsx)("div",{...o,ref:e,"data-part":"status","data-tone":a})});o.d(a,{},{v:t})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,o){var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...o}){return(0,l.jsx)("div",{...o,ref:e,"data-part":a})});o.d(a,{},{c:t})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,o){var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let t=o("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...o}){return"text"===a?(0,l.jsx)("input",{...o,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,l.jsx)("input",{...o,ref:e,type:"hidden"})});o.d(a,{},{v:t})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,o){var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,l.isValidElement)(e)||e.type!==l.Fragment||hasSlotContent(e.props.children))}o.d(a,{},{A:hasSlotContent})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,o){o.d(a,{A:()=>n});var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),i=o("./src/components/FlexLayout/internal/layout.ts"),d={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let n=s.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:o,...s}){let n=t.A("column"===a&&d.column,o&&d.wrap);return(0,l.jsx)("div",{ref:e,...i.B(s,d,n)})})},"./src/components/FormField/FormField.tsx"(e,a,o){o.d(a,{z:()=>h});var l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=o("../ui-base/src/utilities/forwardRef/index.ts"),i=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=o("../ui-base/src/internal/forms/hasSlotContent.ts"),n=o("../ui-base/src/internal/forms/SubmissionInput.tsx"),c=o("../ui-base/src/utilities/composeRefs/index.ts"),m=o("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let u=s.R(function FieldLabelRender({ref:e,mode:a,htmlFor:o,required:t,children:s,...i}){let d=c.s(e,void 0);return"aria"===a?(0,l.jsxs)("div",{...i,ref:d,"data-part":"title",children:[s,t&&(0,l.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,l.jsx)(m.y,{...i,ref:d,htmlFor:o,required:t,"data-part":"title",children:s})});var p=o("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),x=o("../ui-base/src/components/FieldText/FieldText.tsx");let g=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!g.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let b=s.R(function BaseFormFieldRender({ref:e,title:a,description:o,control:s,helper:c,status:m,order:b=g,labelMode:h="native",statusTone:k="neutral",required:f=!1,disabled:y=!1,readOnly:j=!1,submission:w,id:C,className:v,style:S,"aria-label":F,"aria-labelledby":_,"aria-describedby":D,"aria-invalid":I}){let z,L=(0,i.useId)(),R=`form-field-${L}`;validateOrder(b);let A=new Set(D?.split(/[\t\n\f\r ]+/).filter(Boolean)),G={},O={title:()=>a?.({required:f}),description:o,helper:c,status:m};b.forEach(e=>{if("control"===e)return;let a=O[e]?.();if(!d.A(a))return;let o=`form-field-${e}-${L}`;if("title"===e){z=o,G.title=(0,l.jsx)(u,{..."native"===h?{htmlFor:R}:{mode:"aria"},id:o,required:f,children:a},e);return}A.add(o),G[e]="status"===e?(0,l.jsx)(p.v,{id:o,tone:k,children:a},e):(0,l.jsx)(x.c,{id:o,part:e,children:a},e)}),G.control=(0,l.jsx)("div",{"data-part":"control",children:s({controlProps:{id:R,"aria-label":F,"aria-labelledby":_??("aria"===h?z:void 0),"aria-describedby":Array.from(A).join(" ")||void 0,"aria-invalid":I,disabled:y,readOnly:j}})},"control");let X=new Map,M=w?.entries.map(({name:e,value:a})=>{let o=X.get(e)??0;return X.set(e,o+1),(0,l.jsx)(n.v,{name:e,value:a,form:w.form,disabled:y},JSON.stringify([e,o]))});return(0,l.jsxs)("div",{ref:e,id:C,className:t.A("root-r8gqJ8PgL8",v),style:S,children:[b.map(e=>G[e]),M]})}),h=s.R(function FormFieldRender({ref:e,className:a,...o}){return(0,l.jsx)(b,{ref:e,className:t.A("root-xbWJR_TGgT",a),...o})})}}]);