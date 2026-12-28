"use strict";(globalThis.rspackChunkui_components||=[]).push([["5r"],{"./src/components/TextInput/stories/TextInput.stories.tsx"(e,a,r){r.r(a);var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("./src/components/FlexLayout/FlexLayout.tsx"),t=r("./stories/support/Examples.tsx"),o=r("./src/components/FormField/FormField.tsx"),i=r("./src/components/TextInput/TextInput.tsx");a.default={title:"Components/TextInput",component:i.k,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the input",table:{defaultValue:{summary:"md"}}},type:{control:"select",options:["text","email","tel","url","search","password","number"],description:"Native input type",table:{defaultValue:{summary:"text"}}},disabled:{control:"boolean",description:"Disables the input",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Marks the field as required",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Makes the field read-only",table:{defaultValue:{summary:"false"}}},fullWidth:{control:"boolean",description:"Stretches input to fill its container",table:{defaultValue:{summary:"false"}}},"aria-invalid":{control:"boolean"},placeholder:{control:"text",description:"Placeholder text"}},args:{"aria-label":"Label",id:"text-input-demo",placeholder:"Placeholder"}};let n={name:"States and sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsx)(t.U,{label:"Email field comparison",rowHeading:"State",rows:["editable","invalid","read-only","disabled"],columns:t.L,cell:(e,a)=>(0,l.jsx)(i.k,{size:a,type:"email","aria-label":"Email address","aria-invalid":"invalid"===e,disabled:"disabled"===e,readOnly:"read-only"===e,defaultValue:"invalid"===e?"avery@":"avery@example.com"})})},d={args:{"aria-label":"Full name",placeholder:"Jane Doe"}},p={name:"Input-local typography tokens",args:{"aria-label":"Monospace value",placeholder:"Component typography tokens",style:{"--ui-font-family-body":"ui-monospace, SFMono-Regular, Menlo, monospace","--ui-font-weight-body":"600"}}},c={parameters:{controls:{exclude:["id","aria-label"]}},name:"With helper text",args:{placeholder:"jane_doe"},render:e=>(0,l.jsx)(o.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Username",helper:()=>"Only letters, numbers, and underscores.",control:({controlProps:a})=>(0,l.jsx)(i.k,{...e,...a})})},u={parameters:{controls:{exclude:["id","aria-label"]}},name:"With error message",args:{"aria-invalid":!0,type:"email",defaultValue:"not-an-email"},render:e=>(0,l.jsx)(o.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Email",status:()=>"Please enter a valid email address.",statusTone:"error",control:({controlProps:a})=>(0,l.jsx)(i.k,{...e,...a})})},m={parameters:{controls:{exclude:["id","aria-label"]}},name:"Error (styling only)",args:{"aria-invalid":!0,type:"password"},render:e=>(0,l.jsx)(o.z,{disabled:e.disabled,readOnly:e.readOnly,required:e.required,"aria-invalid":e["aria-invalid"],title:()=>"Password",control:({controlProps:a})=>(0,l.jsx)(i.k,{...e,...a})})},g={args:{"aria-label":"Locked field",disabled:!0,defaultValue:"Cannot change this"}},x={args:{"aria-label":"Account ID",readOnly:!0,defaultValue:"USR-00421"}},h={args:{"aria-label":"Email address",required:!0,type:"email",placeholder:"you@example.com"}},b={args:{"aria-label":"Display name",defaultValue:"Jane Doe",placeholder:"Type your name…"}},y={args:{size:"sm","aria-label":"Small",placeholder:"Small input"}},f={args:{size:"md","aria-label":"Medium",placeholder:"Medium input"}},v={args:{size:"lg","aria-label":"Large",placeholder:"Large input"}},w={name:"All sizes",parameters:{controls:{disable:!0}},render:()=>(0,l.jsxs)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"280px"},children:[(0,l.jsx)(i.k,{size:"sm","aria-label":"Small",placeholder:"sm",id:"sizes-sm"}),(0,l.jsx)(i.k,{size:"md","aria-label":"Medium",placeholder:"md",id:"sizes-md"}),(0,l.jsx)(i.k,{size:"lg","aria-label":"Large",placeholder:"lg",id:"sizes-lg"})]})},j={name:"Full width",args:{"aria-label":"Full-width input",fullWidth:!0,placeholder:"Fills its container"}},k={name:"Type: email",args:{type:"email","aria-label":"Email address",placeholder:"you@example.com"}},S={name:"Type: password",args:{type:"password","aria-label":"Password",placeholder:"••••••••"}},F={name:"Type: number",args:{type:"number","aria-label":"Quantity",min:0,max:99,step:1,defaultValue:1}},LightAndDark=()=>(0,l.jsxs)(s.A,{gap:"2xl",wrap:!0,children:[(0,l.jsxs)("div",{"data-theme":"light",style:{padding:"2rem",background:"#ffffff",color:"#111827",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,l.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Light"}),(0,l.jsx)(i.k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-light-1"}),(0,l.jsx)(i.k,{"aria-label":"With helper",id:"ld-light-2",placeholder:"Focus me"}),(0,l.jsx)(i.k,{"aria-label":"Error","aria-invalid":!0,id:"ld-light-3"}),(0,l.jsx)(i.k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-light-4"}),(0,l.jsx)(i.k,{"aria-label":"Read-only",readOnly:!0,defaultValue:"Read only",id:"ld-light-5"})]}),(0,l.jsxs)("div",{"data-theme":"dark",style:{padding:"2rem",background:"#111827",color:"#f9fafb",borderRadius:"8px",display:"flex",flexDirection:"column",gap:"1rem",minWidth:"260px"},children:[(0,l.jsx)("span",{style:{fontWeight:600,marginBottom:"0.5rem"},children:"Dark"}),(0,l.jsx)(i.k,{"aria-label":"Default",placeholder:"Placeholder",id:"ld-dark-1"}),(0,l.jsx)(i.k,{"aria-label":"With helper",id:"ld-dark-2",placeholder:"Focus me"}),(0,l.jsx)(i.k,{"aria-label":"Error","aria-invalid":!0,id:"ld-dark-3"}),(0,l.jsx)(i.k,{"aria-label":"Disabled",disabled:!0,defaultValue:"Cannot edit",id:"ld-dark-4"}),(0,l.jsx)(i.k,{"aria-label":"Read-only",readOnly:!0,defaultValue:"Read only",id:"ld-dark-5"})]})]});LightAndDark.storyName="Light & Dark",LightAndDark.parameters={controls:{disable:!0}};let D={args:d.args,globals:{theme:"light"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]},T={args:d.args,globals:{theme:"dark"},decorators:[e=>(0,l.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,l.jsx)(e,{})})]};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'States and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Email field comparison"
      rowHeading="State"
      rows={['editable', 'invalid', 'read-only', 'disabled'] as const}
      columns={sizes}
      cell={(state, size) => (
        <TextInput
          size={size}
          type="email"
          aria-label="Email address"
          aria-invalid={state === 'invalid'}
          disabled={state === 'disabled'}
          readOnly={state === 'read-only'}
          defaultValue={state === 'invalid' ? 'avery@' : 'avery@example.com'}
        />
      )}
    />
  ),
}`,...n.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Full name',
    placeholder: 'Jane Doe',
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Input-local typography tokens',
  args: {
    'aria-label': 'Monospace value',
    placeholder: 'Component typography tokens',
    style: {
      '--ui-font-family-body': 'ui-monospace, SFMono-Regular, Menlo, monospace',
      '--ui-font-weight-body': '600',
    },
  },
}`,...p.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'With helper text',
  args: { placeholder: 'jane_doe' },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Username'}
      helper={() => 'Only letters, numbers, and underscores.'}
      control={({ controlProps }) => <TextInput {...args} {...controlProps} />}
    />
  ),
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'With error message',
  args: { 'aria-invalid': true, type: 'email', defaultValue: 'not-an-email' },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Email'}
      status={() => 'Please enter a valid email address.'}
      statusTone="error"
      control={({ controlProps }) => <TextInput {...args} {...controlProps} />}
    />
  ),
}`,...u.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: { controls: { exclude: ['id', 'aria-label'] } },
  name: 'Error (styling only)',
  args: { 'aria-invalid': true, type: 'password' },
  render: (args) => (
    <FormField
      disabled={args.disabled}
      readOnly={args.readOnly}
      required={args.required}
      aria-invalid={args['aria-invalid']}
      title={() => 'Password'}
      control={({ controlProps }) => <TextInput {...args} {...controlProps} />}
    />
  ),
}`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locked field',
    disabled: true,
    defaultValue: 'Cannot change this',
  },
}`,...g.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Account ID',
    readOnly: true,
    defaultValue: 'USR-00421',
  },
}`,...x.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Email address',
    required: true,
    type: 'email',
    placeholder: 'you@example.com',
  },
}`,...h.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Display name',
    defaultValue: 'Jane Doe',
    placeholder: 'Type your name…',
  },
}`,...b.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\n`defaultValue` sets the initial value; the browser owns subsequent updates.",...b.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Small',
    placeholder: 'Small input',
  },
}`,...y.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    'aria-label': 'Medium',
    placeholder: 'Medium input',
  },
}`,...f.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Large',
    placeholder: 'Large input',
  },
}`,...v.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'All sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '280px' }}>
      <TextInput size="sm" aria-label="Small" placeholder="sm" id="sizes-sm" />
      <TextInput size="md" aria-label="Medium" placeholder="md" id="sizes-md" />
      <TextInput size="lg" aria-label="Large" placeholder="lg" id="sizes-lg" />
    </div>
  ),
}`,...w.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Full width',
  args: {
    'aria-label': 'Full-width input',
    fullWidth: true,
    placeholder: 'Fills its container',
  },
}`,...j.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Type: email',
  args: {
    type: 'email',
    'aria-label': 'Email address',
    placeholder: 'you@example.com',
  },
}`,...k.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Type: password',
  args: {
    type: 'password',
    'aria-label': 'Password',
    placeholder: '••••••••',
  },
}`,...S.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Type: number',
  args: {
    type: 'number',
    'aria-label': 'Quantity',
    min: 0,
    max: 99,
    step: 1,
    defaultValue: 1,
  },
}`,...F.parameters?.docs?.source}}},LightAndDark.parameters={...LightAndDark.parameters,docs:{...LightAndDark.parameters?.docs,source:{originalSource:`() => (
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
      <TextInput aria-label="Default" placeholder="Placeholder" id="ld-light-1" />
      <TextInput aria-label="With helper" id="ld-light-2" placeholder="Focus me" />
      <TextInput aria-label="Error" aria-invalid id="ld-light-3" />
      <TextInput aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-light-4" />
      <TextInput aria-label="Read-only" readOnly defaultValue="Read only" id="ld-light-5" />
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
      <TextInput aria-label="Default" placeholder="Placeholder" id="ld-dark-1" />
      <TextInput aria-label="With helper" id="ld-dark-2" placeholder="Focus me" />
      <TextInput aria-label="Error" aria-invalid id="ld-dark-3" />
      <TextInput aria-label="Disabled" disabled defaultValue="Cannot edit" id="ld-dark-4" />
      <TextInput aria-label="Read-only" readOnly defaultValue="Read only" id="ld-dark-5" />
    </div>
  </FlexLayout>
)`,...LightAndDark.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},r.d(a,{},{AllSizes:w,DarkMode:T,Default:d,Disabled:g,EmailType:k,ErrorStylingOnly:m,FullWidth:j,InputLocalTypography:p,Large:v,LightAndDark:LightAndDark,LightMode:D,Medium:f,NumberType:F,PasswordType:S,ReadOnly:x,Required:h,Showcase:n,Small:y,Uncontrolled:b,WithError:u,WithHelperText:c,__namedExportsOrder:["Showcase","Default","InputLocalTypography","WithHelperText","WithError","ErrorStylingOnly","Disabled","ReadOnly","Required","Uncontrolled","Small","Medium","Large","AllSizes","FullWidth","EmailType","PasswordType","NumberType","LightAndDark","LightMode","DarkMode"]})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,r){var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...r}){return(0,l.jsx)("div",{...r,ref:e,"data-part":"status","data-tone":a})});r.d(a,{},{v:s})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,r){var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...r}){return(0,l.jsx)("div",{...r,ref:e,"data-part":a})});r.d(a,{},{c:s})},"../ui-base/src/hooks/useFormReset/internal/isNativeResetDispatching.ts"(e,a,r){function isNativeResetDispatching(e){return e.isTrusted&&e.eventPhase!==Event.NONE}r.d(a,{},{d:isNativeResetDispatching})},"../ui-base/src/internal/dom/nativeDomAccess.ts"(e,a,r){var l=r("../ui-base/src/internal/dom/composedTree.ts");function appendActiveFrameDocument(e,a,r){let s;if(e){try{s=l.T(e,"contentDocument")}catch{return}s&&appendFocusCheckpointForTree(s,a,r)}}function appendFocusCheckpointForTree(e,a,r){let s=l._(e);for(;!r.has(s);){r.add(s);let t=l.n(s),o=9===l.c(s)?s:l.S(e),i=!1;try{i=(o?l.L(o,"hasFocus"):void 0)??!1}catch{}a.push({root:s,activeElement:t,ownerDocumentHasFocus:i}),appendActiveFrameDocument(t,a,r);let n=t;for(;n;){let e=l.i(n);if(!e||r.has(e))break;r.add(e);let s=l.n(e),t=!1;try{t=(o?l.L(o,"hasFocus"):void 0)??!1}catch{}a.push({root:e,activeElement:s,ownerDocumentHasFocus:t}),appendActiveFrameDocument(s,a,r),n=s}let d=l.M(s);if(!d)break;s=l._(d)}}function captureNativeFocusCheckpoint(e){let a=[],r=new Set,s=l.S(e);appendFocusCheckpointForTree(e,a,r),s&&!r.has(s)&&appendFocusCheckpointForTree(s,a,r);let t=s,o=new Set(t?[t]:[]);for(;t;){let e=null;try{let a=l.D(t);e=a?l.Z(a,"frameElement")??null:null}catch{break}if(!e)break;let s=l.S(e);if(!s||o.has(s))break;o.add(s),appendFocusCheckpointForTree(e,a,r),t=s}return a}function didNativeFocusCheckpointChange(e,a){return!e||e.length!==a.length||e.some((e,r)=>e.root!==a[r].root||e.activeElement!==a[r].activeElement||e.ownerDocumentHasFocus!==a[r].ownerDocumentHasFocus)}function getNativeEventTargetPrototype(e){let a=Object.getPrototypeOf(e);for(;a;){if(Object.hasOwn(a,"addEventListener")&&Object.hasOwn(a,"removeEventListener")&&Object.hasOwn(a,"dispatchEvent"))return a;a=Object.getPrototypeOf(a)}return EventTarget.prototype}r.d(a,{},{E:captureNativeFocusCheckpoint,j:getNativeEventTargetPrototype,l:didNativeFocusCheckpointChange})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,r){var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=r("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...r}){return"text"===a?(0,l.jsx)("input",{...r,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,l.jsx)("input",{...r,ref:e,type:"hidden"})});r.d(a,{},{v:s})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,r){var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,l.isValidElement)(e)||e.type!==l.Fragment||hasSlotContent(e.props.children))}r.d(a,{},{A:hasSlotContent})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,r){r.d(a,{A:()=>n});var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=r("../ui-base/src/utilities/forwardRef/index.ts"),o=r("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let n=t.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:r,...t}){let n=s.A("column"===a&&i.column,r&&i.wrap);return(0,l.jsx)("div",{ref:e,...o.B(t,i,n)})})},"./src/components/FormField/FormField.tsx"(e,a,r){r.d(a,{z:()=>h});var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=r("../ui-base/src/utilities/forwardRef/index.ts"),o=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=r("../ui-base/src/internal/forms/hasSlotContent.ts"),n=r("../ui-base/src/internal/forms/SubmissionInput.tsx"),d=r("../ui-base/src/utilities/composeRefs/index.ts"),p=r("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let c=t.R(function FieldLabelRender({ref:e,mode:a,htmlFor:r,required:s,children:t,...o}){let i=d.s(e,void 0);return"aria"===a?(0,l.jsxs)("div",{...o,ref:i,"data-part":"title",children:[t,s&&(0,l.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,l.jsx)(p.y,{...o,ref:i,htmlFor:r,required:s,"data-part":"title",children:t})});var u=r("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),m=r("../ui-base/src/components/FieldText/FieldText.tsx");let g=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!g.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let x=t.R(function BaseFormFieldRender({ref:e,title:a,description:r,control:t,helper:d,status:p,order:x=g,labelMode:h="native",statusTone:b="neutral",required:y=!1,disabled:f=!1,readOnly:v=!1,submission:w,id:j,className:k,style:S,"aria-label":F,"aria-labelledby":D,"aria-describedby":T,"aria-invalid":R}){let O,_=(0,o.useId)(),I=`form-field-${_}`;validateOrder(x);let z=new Set(T?.split(/[\t\n\f\r ]+/).filter(Boolean)),L={},E={title:()=>a?.({required:y}),description:r,helper:d,status:p};x.forEach(e=>{if("control"===e)return;let a=E[e]?.();if(!i.A(a))return;let r=`form-field-${e}-${_}`;if("title"===e){O=r,L.title=(0,l.jsx)(c,{..."native"===h?{htmlFor:I}:{mode:"aria"},id:r,required:y,children:a},e);return}z.add(r),L[e]="status"===e?(0,l.jsx)(u.v,{id:r,tone:b,children:a},e):(0,l.jsx)(m.c,{id:r,part:e,children:a},e)}),L.control=(0,l.jsx)("div",{"data-part":"control",children:t({controlProps:{id:I,"aria-label":F,"aria-labelledby":D??("aria"===h?O:void 0),"aria-describedby":Array.from(z).join(" ")||void 0,"aria-invalid":R,disabled:f,readOnly:v}})},"control");let A=new Map,W=w?.entries.map(({name:e,value:a})=>{let r=A.get(e)??0;return A.set(e,r+1),(0,l.jsx)(n.v,{name:e,value:a,form:w.form,disabled:f},JSON.stringify([e,r]))});return(0,l.jsxs)("div",{ref:e,id:j,className:s.A("root-r8gqJ8PgL8",k),style:S,children:[x.map(e=>L[e]),W]})}),h=t.R(function FormFieldRender({ref:e,className:a,...r}){return(0,l.jsx)(x,{ref:e,className:s.A("root-xbWJR_TGgT",a),...r})})},"./src/components/TextInput/TextInput.tsx"(e,a,r){r.d(a,{k:()=>p});var l=r("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=r("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),t=r("../ui-base/src/utilities/forwardRef/index.ts"),o=r("../ui-base/src/hooks/useFormField/internal/useAccessibleNameWarning.ts"),i=r("../ui-base/src/internal/forms/ariaInvalid.ts"),n=r("../ui-base/src/components/BaseInput/BaseInput.tsx"),d={wrapper:"wrapper-cAGcRyLfjg",fullWidth:"fullWidth-st3K2nJs0m","size-sm":"size-sm-bhgkihUcvg",sizeSm:"size-sm-bhgkihUcvg","size-md":"size-md-unE_dkRw_D",sizeMd:"size-md-unE_dkRw_D","size-lg":"size-lg-M7OJ_s4xnP",sizeLg:"size-lg-M7OJ_s4xnP",input:"input-p_cer6TWTD",error:"error-hmG_63awQx","input-sm":"input-sm-BVWi2Y3qKS",inputSm:"input-sm-BVWi2Y3qKS","input-md":"input-md-jMrAI0VG70",inputMd:"input-md-jMrAI0VG70","input-lg":"input-lg-usDqg2n4Py",inputLg:"input-lg-usDqg2n4Py"};let p=t.R(function TextInputRender({ref:e,size:a="md",fullWidth:r=!1,disabled:t=!1,className:p,style:c,"aria-label":u,"aria-labelledby":m,"aria-invalid":g,...x}){let h=o.T("TextInput",e,{id:x.id,ariaLabel:u,ariaLabelledby:m}),b=s.A(d.input,d[`input-${a}`],i.J(g)&&d.error,p);return(0,l.jsx)("div",{className:s.A(d.wrapper,d[`size-${a}`],r&&d.fullWidth),children:(0,l.jsx)(n.a,{ref:h,...x,style:c,disabled:t,className:b,"aria-label":u,"aria-labelledby":m,"aria-invalid":g})})})}}]);