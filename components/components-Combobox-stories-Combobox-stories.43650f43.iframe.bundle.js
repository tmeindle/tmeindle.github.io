"use strict";(globalThis.rspackChunkui_components||=[]).push([["zc"],{"./src/components/Combobox/stories/Combobox.stories.tsx"(e,r,a){a.r(r);var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=a("./src/components/FlexLayout/FlexLayout.tsx"),n=a("./stories/support/Examples.tsx"),l=a("./src/landmarks/Form/Form.tsx"),i=a("../ui-base/src/components/BaseCombobox/comboboxUtils.ts"),d=a("./src/components/Button/Button.tsx"),c=a("./src/components/FormField/FormField.tsx"),m=a("./src/components/Combobox/Combobox.tsx");function createItems(){return[i.x({name:"apple",content:"Apple"}),i.x({name:"banana",content:"Banana"}),i.x({name:"cherry",content:"Cherry"}),i.x({name:"date",content:"Date"}),i.x({name:"elderberry",content:"Elderberry"})]}let u=createItems();function filterFruits(e){if(!e)return u;let r=e.toLowerCase();return u.filter(e=>("content"in e&&"string"==typeof e.content?e.content:"").toLowerCase().includes(r))}function createGroupedItems(){return[i.h({name:"fruits",label:"Fruits",items:[i.x({name:"apple",content:"Apple"}),i.x({name:"banana",content:"Banana"})]}),i.h({name:"vegetables",label:"Vegetables",items:[i.x({name:"carrot",content:"Carrot"}),i.x({name:"spinach",content:"Spinach"})]})]}r.default={title:"Components/Combobox",component:m.G,tags:["autodocs"],args:{"aria-label":"Choose a fruit"},argTypes:{editable:{control:"boolean",table:{defaultValue:{summary:"true"}}},multiSelect:{control:"boolean",table:{defaultValue:{summary:"false"}}}}};let p={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(n.U,{label:"Combobox comparison",rowHeading:"Variant",rows:["default","bordered"],columns:n.L,cell:(e,r)=>(0,t.jsx)(m.G,{items:createItems(),size:r,variant:e,"aria-label":"Choose a fruit",placeholder:"Type or choose a fruit…"})})},x={render:e=>(0,t.jsx)(m.G,{...e,items:createItems(),placeholder:"Type or choose a fruit…"})},g={name:"Select-only",args:{editable:!1},render:e=>(0,t.jsx)(m.G,{...e,items:createItems(),variant:"bordered",placeholder:"Select a fruit…"})};function DeferredOptions(e){let[r,a]=(0,o.useState)(!1),n=new Map([["apple","Apple"],["banana","Banana"]]);return(0,t.jsxs)(s.A,{direction:"column",align:"start",gap:"sm",children:[(0,t.jsx)(m.G,{...e,defaultSelectedKeys:new Set(n.keys()),getSelectedLabel:e=>n.get(e),items:r?u:[],placeholder:"Choose fruits"}),(0,t.jsx)(d.$,{type:"button",onPress:()=>a(e=>!e),children:r?"Unload options":"Load options"})]})}let b={name:"Selected before options load",args:{multiSelect:!0,"aria-label":"Choose fruits"},render:e=>(0,t.jsx)(DeferredOptions,{...e})};function FruitMultiSelect(e){let[r,a]=(0,o.useState)(new Set(["apple"])),[s,n]=(0,o.useState)(""),[l,i]=(0,o.useState)(!1),d=(0,o.useMemo)(()=>filterFruits(s),[s]);return(0,t.jsxs)("div",{children:[(0,t.jsx)(m.G,{...e,items:d,open:l&&d.length>0,onOpenChange:i,selectedKeys:r,onSelectionChange:a,onInputChange:e=>n(e.query),placeholder:"Filter fruits…"}),(0,t.jsx)("span",{role:"status","aria-live":"polite",children:0===d.length&&"No matching fruits"})]})}let h={name:"Filter and select several",args:{multiSelect:!0,autocomplete:"list","aria-label":"Choose fruits"},render:e=>(0,t.jsx)(FruitMultiSelect,{...e})},f={args:{variant:"bordered"},render:e=>(0,t.jsx)(m.G,{...e,items:createItems(),placeholder:"Select a fruit…"})},S={render:()=>(0,t.jsxs)(s.A,{align:"start",gap:"xl",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{children:"Small"}),(0,t.jsx)(m.G,{items:createItems(),size:"sm",variant:"bordered","aria-label":"Small",placeholder:"Select…"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{children:"Medium"}),(0,t.jsx)(m.G,{items:createItems(),size:"md",variant:"bordered","aria-label":"Medium",placeholder:"Select…"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h4",{children:"Large"}),(0,t.jsx)(m.G,{items:createItems(),size:"lg",variant:"bordered","aria-label":"Large",placeholder:"Select…"})]})]})},v={render:e=>(0,t.jsx)(m.G,{...e,items:createGroupedItems(),variant:"bordered","aria-label":"Choose an item",placeholder:"Select…"})};function ControlledTemplate(e){let[r,a]=(0,o.useState)("banana");return(0,t.jsxs)("div",{children:[(0,t.jsx)(m.G,{...e,items:createItems(),variant:"bordered",value:r,onValueChange:a}),(0,t.jsxs)("p",{style:{marginTop:8},children:["Selected: ",r??"none"]})]})}let j={render:e=>(0,t.jsx)(ControlledTemplate,{...e})},w={name:"ground",content:"Standard delivery"},y=[i.x(w),i.x({name:"next-day",content:"Next business day"})];function ShippingFormExample(){let[e,r]=(0,o.useState)(w.name),[a,n]=(0,o.useState)(w.content),[i,u]=(0,o.useState)(null);return(0,t.jsxs)(l.l,{label:"Shipping",style:{gap:12,maxWidth:"24rem"},onSubmit:e=>{e.preventDefault();let r=new FormData(e.currentTarget).get("shippingMethod");u("string"==typeof r?r:null)},onReset:()=>{r(w.name),n(w.content),u(null)},children:[(0,t.jsx)(c.z,{title:()=>"Shipping method",helper:()=>"Choose a shipping method from the list before saving.",submission:{entries:null===e?[]:[{name:"shippingMethod",value:e}]},control:({controlProps:o})=>(0,t.jsx)(m.G,{...o,items:y,value:e,onValueChange:e=>{r(e),u(null)},inputValue:a,onInputChange:({value:e,reason:a})=>{n(e),"selection"!==a&&r(null),u(null)}})}),(0,t.jsxs)(s.A,{gap:"xs",children:[(0,t.jsx)(d.$,{type:"submit",disabled:null===e,children:"Save shipping method"}),(0,t.jsx)(d.$,{type:"reset",variant:"outline",children:"Reset"})]}),null!==i&&(0,t.jsxs)("output",{children:["Submitted shipping method: ",i]})]})}let C={parameters:{docs:{description:{story:"FormField publishes the selected option key under `shippingMethod`."}}},render:()=>(0,t.jsx)(ShippingFormExample,{})};function EditableFilterTemplate(e){let[r,a]=(0,o.useState)(null),[s,n]=(0,o.useState)(""),[l,i]=(0,o.useState)(""),[d,c]=(0,o.useState)(!1),u=(0,o.useMemo)(()=>filterFruits(l),[l]);return(0,t.jsxs)("div",{children:[(0,t.jsx)(m.G,{...e,items:u,open:d&&u.length>0,onOpenChange:c,variant:"bordered",value:r,onValueChange:a,inputValue:s,onInputChange:({value:e,query:r})=>{n(e),i(r)},placeholder:"Type to filter…"}),(0,t.jsx)("span",{role:"status","aria-live":"polite",children:0===u.length&&"No matching fruits"}),(0,t.jsxs)("p",{style:{marginTop:8},children:['Input: "',s,'" | Query: "',l,'" | Selected: ',r??"none"]})]})}let F={name:"Editable with filter",args:{autocomplete:"both"},render:e=>(0,t.jsx)(EditableFilterTemplate,{...e})},I={name:"Disabled option",render:e=>{let r=[i.x({name:"apple",content:"Apple"}),i.x({name:"banana",content:"Banana",disabled:!0}),i.x({name:"cherry",content:"Cherry"})];return(0,t.jsx)(m.G,{...e,items:r,variant:"bordered",placeholder:"Select…"})}},G={name:"Default value",render:e=>(0,t.jsx)(m.G,{...e,items:createItems(),variant:"bordered",defaultValue:"cherry"})},_={name:"Long option labels (text truncation)",parameters:{docs:{description:{story:"Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name."}}},render:e=>{let r=[i.x({name:"short",content:"Short"}),i.x({name:"medium",content:"A moderately long option label"}),i.x({name:"long",content:"An extremely long option label that demonstrates ellipsis truncation within the dropdown list"}),i.x({name:"normal",content:"Normal option"})];return(0,t.jsx)("div",{style:{width:240},children:(0,t.jsx)(m.G,{...e,items:r,variant:"bordered",placeholder:"Select…"})})}},D={render:x.render,globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},A={render:x.render,globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Combobox comparison"
      rowHeading="Variant"
      rows={['default', 'bordered'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <Combobox
          items={createItems()}
          size={size}
          variant={variant}
          aria-label="Choose a fruit"
          placeholder="Type or choose a fruit…"
        />
      )}
    />
  ),
}`,...p.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => <Combobox {...args} items={createItems()} placeholder="Type or choose a fruit…" />,
}`,...x.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Select-only',
  args: { editable: false },
  render: (args) => <Combobox {...args} items={createItems()} variant="bordered" placeholder="Select a fruit…" />,
}`,...g.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Selected before options load',
  args: { multiSelect: true, 'aria-label': 'Choose fruits' },
  render: (args) => <DeferredOptions {...args} />,
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Filter and select several',
  args: { multiSelect: true, autocomplete: 'list', 'aria-label': 'Choose fruits' },
  render: (args) => <FruitMultiSelect {...args} />,
}`,...h.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { variant: 'bordered' },
  render: (args) => <Combobox {...args} items={createItems()} placeholder="Select a fruit…" />,
}`,...f.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FlexLayout align="start" gap="xl">
      <div>
        <h4>Small</h4>
        <Combobox items={createItems()} size="sm" variant="bordered" aria-label="Small" placeholder="Select…" />
      </div>
      <div>
        <h4>Medium</h4>
        <Combobox items={createItems()} size="md" variant="bordered" aria-label="Medium" placeholder="Select…" />
      </div>
      <div>
        <h4>Large</h4>
        <Combobox items={createItems()} size="lg" variant="bordered" aria-label="Large" placeholder="Select…" />
      </div>
    </FlexLayout>
  ),
}`,...S.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Combobox
      {...args}
      items={createGroupedItems()}
      variant="bordered"
      aria-label="Choose an item"
      placeholder="Select…"
    />
  ),
}`,...v.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => <ControlledTemplate {...args} />,
}`,...j.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: { story: 'FormField publishes the selected option key under \`shippingMethod\`.' },
    },
  },
  render: () => <ShippingFormExample />,
}`,...C.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Editable with filter',
  args: { autocomplete: 'both' },
  render: (args) => <EditableFilterTemplate {...args} />,
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Disabled option',
  render: (args) => {
    const items: ComboboxItemConfig[] = [
      comboboxOption({ name: 'apple', content: 'Apple' }),
      comboboxOption({ name: 'banana', content: 'Banana', disabled: true }),
      comboboxOption({ name: 'cherry', content: 'Cherry' }),
    ];
    return <Combobox {...args} items={items} variant="bordered" placeholder="Select…" />;
  },
}`,...I.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Default value',
  render: (args) => <Combobox {...args} items={createItems()} variant="bordered" defaultValue="cherry" />,
}`,...G.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Long option labels (text truncation)',
  parameters: {
    docs: {
      description: {
        story:
          'Option labels truncate with an ellipsis when they exceed the available width. The full text remains accessible as the accessible name.',
      },
    },
  },
  render: (args) => {
    const items = [
      comboboxOption({ name: 'short', content: 'Short' }),
      comboboxOption({ name: 'medium', content: 'A moderately long option label' }),
      comboboxOption({
        name: 'long',
        content: 'An extremely long option label that demonstrates ellipsis truncation within the dropdown list',
      }),
      comboboxOption({ name: 'normal', content: 'Normal option' }),
    ];
    return (
      <div style={{ width: 240 }}>
        <Combobox {...args} items={items} variant="bordered" placeholder="Select…" />
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},a.d(r,{},{Bordered:f,Controlled:j,DarkMode:A,Default:x,EditableWithFilter:F,FieldSubmission:C,Grouped:v,LightMode:D,LongOptionLabels:_,MultiSelect:h,SelectOnly:g,SelectedBeforeLoad:b,Showcase:p,Sizes:S,WithDefaultValue:G,WithDisabledOption:I,__namedExportsOrder:["Showcase","Default","SelectOnly","SelectedBeforeLoad","MultiSelect","Bordered","Sizes","Grouped","Controlled","FieldSubmission","EditableWithFilter","WithDisabledOption","WithDefaultValue","LongOptionLabels","LightMode","DarkMode"]})},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,r,a){a.d(r,{y:()=>s});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let s=a("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:r,children:a,required:s=!1,requiredIndicator:n,description:l,descriptionId:i,id:d,className:c,style:m,"data-part":u}){let p=o.A("label-ABj5ogmAuk",c);return(0,t.jsxs)("label",{ref:e,htmlFor:r,id:d,className:p,style:m,"data-part":u,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[a,s&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=n?n():"*"})]}),null!=l&&(0,t.jsx)("span",{id:i,className:"description-PlbKciNvs3","data-part":"description",children:l()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:r="neutral",...a}){return(0,t.jsx)("div",{...a,ref:e,"data-part":"status","data-tone":r})});a.d(r,{},{v:o})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:r="description",...a}){return(0,t.jsx)("div",{...a,ref:e,"data-part":r})});a.d(r,{},{c:o})},"../ui-base/src/internal/collections/orderedDestination.ts"(e,r,a){function resolveOrderedMovement(e,r,a=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===r){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return a?"next":"previous";if("ArrowRight"===e)return a?"previous":"next"}}function resolveOrderedDestination(e,r,a,t){if(0===e)return -1;if("first"===a)return 0;if("last"===a)return e-1;if(r<0||r>=e)return"next"===a?0:e-1;let o=r+("next"===a?1:-1);return t?(o+e)%e:Math.min(Math.max(o,0),e-1)}a.d(r,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let o=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:r="hidden",...a}){return"text"===r?(0,t.jsx)("input",{...a,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,t.jsx)("input",{...a,ref:e,type:"hidden"})});a.d(r,{},{v:o})},"../ui-base/src/internal/forms/ariaInvalid.ts"(e,r,a){function isAriaInvalid(e){return null!=e&&!1!==e&&"false"!==e}a.d(r,{},{J:isAriaInvalid})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,r,a){var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,t.isValidElement)(e)||e.type!==t.Fragment||hasSlotContent(e.props.children))}a.d(r,{},{A:hasSlotContent})},"../ui-base/src/utilities/encodeIdPart/index.ts"(e,r,a){function encodeIdPart(e){return e.replace(/[%\s\u0000\ud800-\udfff-]/g,e=>`%${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}a.d(r,{},{h:encodeIdPart})},"./src/components/FlexLayout/FlexLayout.tsx"(e,r,a){a.d(r,{A:()=>i});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=a("../ui-base/src/utilities/forwardRef/index.ts"),n=a("./src/components/FlexLayout/internal/layout.ts"),l={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let i=s.R(function FlexLayoutRender({ref:e,direction:r="row",wrap:a,...s}){let i=o.A("column"===r&&l.column,a&&l.wrap);return(0,t.jsx)("div",{ref:e,...n.B(s,l,i)})})},"./src/components/FormField/FormField.tsx"(e,r,a){a.d(r,{z:()=>b});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=a("../ui-base/src/utilities/forwardRef/index.ts"),n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=a("../ui-base/src/internal/forms/hasSlotContent.ts"),i=a("../ui-base/src/internal/forms/SubmissionInput.tsx"),d=a("../ui-base/src/utilities/composeRefs/index.ts"),c=a("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let m=s.R(function FieldLabelRender({ref:e,mode:r,htmlFor:a,required:o,children:s,...n}){let l=d.s(e,void 0);return"aria"===r?(0,t.jsxs)("div",{...n,ref:l,"data-part":"title",children:[s,o&&(0,t.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,t.jsx)(c.y,{...n,ref:l,htmlFor:a,required:o,"data-part":"title",children:s})});var u=a("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),p=a("../ui-base/src/components/FieldText/FieldText.tsx");let x=["title","description","control","helper","status"];function validateOrder(e){let r=new Set(e);if(Array.from(r).some(e=>!x.includes(e)))throw Error("FormField order contains an unknown slot.");if(r.size!==e.length||!r.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let g=s.R(function BaseFormFieldRender({ref:e,title:r,description:a,control:s,helper:d,status:c,order:g=x,labelMode:b="native",statusTone:h="neutral",required:f=!1,disabled:S=!1,readOnly:v=!1,submission:j,id:w,className:y,style:C,"aria-label":F,"aria-labelledby":I,"aria-describedby":G,"aria-invalid":_}){let D,A=(0,n.useId)(),L=`form-field-${A}`;validateOrder(g);let O=new Set(G?.split(/[\t\n\f\r ]+/).filter(Boolean)),R={},k={title:()=>r?.({required:f}),description:a,helper:d,status:c};g.forEach(e=>{if("control"===e)return;let r=k[e]?.();if(!l.A(r))return;let a=`form-field-${e}-${A}`;if("title"===e){D=a,R.title=(0,t.jsx)(m,{..."native"===b?{htmlFor:L}:{mode:"aria"},id:a,required:f,children:r},e);return}O.add(a),R[e]="status"===e?(0,t.jsx)(u.v,{id:a,tone:h,children:r},e):(0,t.jsx)(p.c,{id:a,part:e,children:r},e)}),R.control=(0,t.jsx)("div",{"data-part":"control",children:s({controlProps:{id:L,"aria-label":F,"aria-labelledby":I??("aria"===b?D:void 0),"aria-describedby":Array.from(O).join(" ")||void 0,"aria-invalid":_,disabled:S,readOnly:v}})},"control");let M=new Map,B=j?.entries.map(({name:e,value:r})=>{let a=M.get(e)??0;return M.set(e,a+1),(0,t.jsx)(i.v,{name:e,value:r,form:j.form,disabled:S},JSON.stringify([e,a]))});return(0,t.jsxs)("div",{ref:e,id:w,className:o.A("root-r8gqJ8PgL8",y),style:C,children:[g.map(e=>R[e]),B]})}),b=s.R(function FormFieldRender({ref:e,className:r,...a}){return(0,t.jsx)(g,{ref:e,className:o.A("root-xbWJR_TGgT",r),...a})})},"./src/landmarks/Form/Form.tsx"(e,r,a){a.d(r,{l:()=>n});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),s=a("../ui-base/src/landmarks/BaseLandmarks.tsx");let n=a("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:r="default",className:a,...n}){let l=o.A("form-XsukJBMdQo","card"===r?"formCard-cWMCqD8GSB":"",a);return(0,t.jsx)(s.I,{ref:e,className:l,...n})})}}]);