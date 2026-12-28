/*! LICENSE: components-RadioGroup-stories-RadioGroup-stories.b45f815a.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["2m"],{"./src/components/RadioGroup/stories/RadioGroup.stories.tsx"(e,a,o){o.r(a),o.d(a,{DarkMode:()=>K,Default:()=>O,Disabled:()=>E,EmptyOptions:()=>V,Horizontal:()=>G,Large:()=>N,LightAndDarkSideBySide:()=>P,LightMode:()=>T,ReadOnly:()=>W,RequiredExternalForm:()=>I,Showcase:()=>z,Small:()=>M,Uncontrolled:()=>B,WithDescription:()=>A,WithDisabledOption:()=>X,WithSelection:()=>L,__namedExportsOrder:()=>Y,default:()=>D});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),l=o("./stories/support/Examples.tsx"),n=o("./src/landmarks/Form/Form.tsx"),i=o("./src/components/Button/Button.tsx"),d=o("./src/components/FlexLayout/FlexLayout.tsx"),u=o("./src/components/FormField/FormField.tsx"),c=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),m=o("../ui-base/src/utilities/forwardRef/index.ts"),p=o("../ui-base/src/utilities/composeRefs/index.ts");let g=(0,s.createContext)(void 0);var f=o("../ui-base/src/hooks/useFocus/useFocus.ts"),x=o("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),h=o("../ui-base/src/hooks/useHover/useHover.ts"),b=o("../ui-base/src/hooks/useFormReset/useFormReset.ts"),v=o("../ui-base/src/utilities/mergeProps/index.ts"),y=o("../ui-base/src/internal/dom/composedTree.ts");let R=(0,s.createContext)({});var j=o("../ui-base/src/components/BaseRadio/internal/useRadioControlledRestore.ts");let w=m.R(function BaseRadioRender({ref:e,checked:a,defaultChecked:o,disabled:l=!1,required:n=!1,readOnly:i=!1,className:d,onChange:u,onClick:m,onKeyDown:w,onFocus:S,onBlur:k,onHoverStart:F,onHoverEnd:C,onHoverChange:_,onFocusChange:D,onFocusVisibleChange:z,id:O,name:I,value:L,form:V,formResetRoot:A,tabIndex:G,"aria-label":E,"aria-labelledby":W,"aria-describedby":X}){let B=(0,s.useRef)(null),M=(0,s.useContext)(R),N=i||M.readOnly,P=(0,s.useContext)(g),T=P?.resetChecked??a,K=A??("u"<typeof document?void 0:document),{identity:Y,radioRef:H,defaultCheckedProp:J,restoreControlledGroup:U,publishClick:Z,ownsInput:$,recordReset:Q}=j.R({checked:a,seedChecked:P?.seedChecked,defaultChecked:o,resetChecked:T,getChecked:P?.getChecked,bootstrapRoot:K}),{formResetRef:ee,settlePendingFormResets:er}=b.F({unattachedTarget:K?{root:K,selector:`input[data-ui-radio-owner=${CSS.escape(Y)}]`}:void 0,getForm:()=>B.current?.form,descriptorResolution:"mounted",getControls:(e,a)=>[{input:B.current??a??e.find(e=>"input"in e)?.input,defaultChecked:T,checkedResetPublication:"activation",onResetCapture:Q}],onReset:()=>void 0}),{hoverProps:ea,isHovered:eo}=h.M({isDisabled:l,onHoverStart:F,onHoverEnd:C,onHoverChange:_}),{focusProps:et}=f.i({isDisabled:l,onFocusChange:D}),{isFocusVisible:es,isFocused:el,focusVisibleProps:en,focusVisibleRef:ei}=x.Y({isDisabled:l,onFocusVisibleChange:z}),ed=p.s(B,H),eu=p.s(ed,ee),ec=p.s(eu,ei);p.C(e,()=>B.current,[]);let em={};S&&(em.onFocus=S),k&&(em.onBlur=k);let ep=v.v(ea,et,en,em);return(0,t.jsx)("input",{ref:ec,type:"radio","data-ui-radio-owner":Y,defaultChecked:J,disabled:l,required:n||M.required,"aria-disabled":l||void 0,className:c.A("reset-LSai9ZLq8d",d),...ep,onClickCapture:e=>{N&&e.preventDefault(),Z(e)},onInput:e=>{let a=e.currentTarget,o=a.checked;er({flushReactUpdates:!1}),$(a)&&(a.checked!==o&&y.u(a,"checked",o),u&&(u(e),er({flushReactUpdates:!1})),U(a))},onChange:()=>void 0,onClick:m,onKeyDown:e=>{N&&[" ","ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(e.key)&&e.preventDefault(),w?.(e)},"data-hovered":eo||void 0,"data-focused":el||void 0,"data-focus-visible":es||void 0,"data-disabled":l||void 0,id:O,name:I,value:L??"on",form:V??M.form,tabIndex:G,"aria-label":E,"aria-labelledby":W,"aria-describedby":X})}),S=m.R(function BaseRadioGroupRender({ref:e,hidden:a,disabled:o=!1,required:l=!1,form:n,readOnly:i=!1,children:d,className:u,id:c,"data-ui-radio-group-owner":m,"aria-label":p,"aria-labelledby":g,"aria-describedby":f,"aria-invalid":x}){let h=(0,s.useId)(),b=(0,s.useContext)(R),v=i||b.readOnly,y=l||b.required,j=n??b.form,w=(0,s.useMemo)(()=>({readOnly:v,required:y,form:j}),[v,y,j]);return(0,t.jsx)("fieldset",{ref:e,role:"radiogroup",hidden:a,disabled:o,form:j,className:u,id:c??h,"data-ui-radio-group-owner":m,"aria-label":p,"aria-labelledby":g,"aria-describedby":f,"aria-invalid":x,"aria-required":y||void 0,"aria-readonly":v&&!o||void 0,children:(0,t.jsx)(R.Provider,{value:w,children:d})})});var k=o("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),F={fieldset:"fieldset-fYm_o1pjH6",options:"options-E_YZt8I5Pj",vertical:"vertical-h1cG5dXE6g",horizontal:"horizontal-_r0NYaE1uI",option:"option-kxK4dChWvm","option-sm":"option-sm-s1lRnLKzZy",optionSm:"option-sm-s1lRnLKzZy","option-md":"option-md-NE5bIh7dmY",optionMd:"option-md-NE5bIh7dmY","option-lg":"option-lg-dGtXmeezCZ",optionLg:"option-lg-dGtXmeezCZ",radio:"radio-iVvbrIQGiY","radio-sm":"radio-sm-pS1W1n1bb4",radioSm:"radio-sm-pS1W1n1bb4","radio-md":"radio-md-MJC8jJCK3H",radioMd:"radio-md-MJC8jJCK3H","radio-lg":"radio-lg-YulUDz140M",radioLg:"radio-lg-YulUDz140M",label:"label-fFR_bZr4qA"};function createOptionRegistry(){let e=!0,a=new Set,o=new Set;return{ids:new Map,added:a,isInitial:()=>e,subscribe:e=>(o.add(e),()=>o.delete(e)),commit(){if(a.clear(),e)for(let a of(e=!1,o))a()}}}function registerRadioInput(e,a,o){o?e.current.set(a,o):e.current.delete(a)}function RadioGroupOptionItem({option:e,name:a,size:o,disabled:l,checked:n,seedChecked:i,resetChecked:d,selection:u,inputs:m,identities:p,onChange:f,formResetRoot:x}){let h=(0,s.useId)(),b=(0,s.useMemo)(()=>({seedChecked:i,resetChecked:d,getChecked:()=>u.current===e.value}),[e.value,d,i,u]);return(0,s.useInsertionEffect)(function publishAuthoredOptionIdentity(){return p.ids.set(e.value,h),p.added.add(e.value),()=>{p.ids.get(e.value)===h&&(p.ids.delete(e.value),p.added.delete(e.value))}},[p,h,e.value]),(0,t.jsxs)("label",{className:c.A(F.option,F[`option-${o}`]),children:[(0,t.jsx)(g.Provider,{value:b,children:(0,t.jsx)(w,{ref:a=>registerRadioInput(m,e.value,a),id:h,name:a,value:e.value,checked:n,disabled:e.disabled||l,onChange:f,formResetRoot:x,className:c.A(F.radio,F[`radio-${o}`])})}),(0,t.jsx)("span",{className:F.label,children:e.label()})]})}let C=m.R(function RadioGroupRender({ref:e,name:a,value:o,defaultValue:l,options:n,onChange:i,layout:d="vertical",size:u="md",disabled:m=!1,hidden:g,className:f,formResetRoot:x,...h}){let{value:v,onChange:y,reset:R}=k.j({value:o,defaultValue:l}),j=(0,s.useRef)(v),w=(0,s.useRef)([]),pendingResets=()=>{let e=w.current;return e.length&&(w.current=e.filter(e=>e.deref()?.isPending())),w.current},C=(0,s.useRef)(null),_=(0,s.useRef)(null),D=(0,s.useCallback)(e=>{e&&(_.current=e)},[]),z=(0,s.useRef)(new Map),[O]=(0,s.useState)(createOptionRegistry),I=(0,s.useSyncExternalStore)(O.subscribe,O.isInitial,O.isInitial),L=(0,s.useId)(),V=x??("u"<typeof document?void 0:document),A=V?`fieldset[data-ui-radio-group-owner=${CSS.escape(L)}]`:void 0,getOptionInputs=(e,o)=>{let t=C.current??o??(_.current?.isConnected?_.current:null);if(!t)return[];_.current=t;let s=Array.from(t.querySelectorAll('input[type="radio"]'));return n.flatMap(o=>{let l=O.ids.get(o.value),ownsInput=e=>!!e&&!!l&&e.id===l&&e.closest("fieldset")===t&&e.name===a&&e.value===o.value&&e.form===t.form,n=e.find(e=>"input"in e&&ownsInput(e.input)),i=[z.current.get(o.value),n&&"input"in n?n.input:null,...s].find(ownsInput);return i?[i]:[]})};(0,s.useInsertionEffect)(function publishCommittedRadioSelection(){let e,a=pendingResets(),t=a.length?_.current?.form:null;for(let s=a.length-1;s>=0;s--){let n=a[s].deref();n?.event.isTrusted&&n.event.eventPhase!==Event.NONE?n.defaultValue=l:!e&&void 0===o&&t&&n?.form===t&&!n.event.defaultPrevented&&(!n.participants.length||n.participants.some(e=>e()))&&(e=n)}let s=e?e.defaultValue:v;j.current=s;let n=!I&&void 0===o&&void 0!==s&&O.added.has(s);if(O.commit(),!n)return;let i=!_.current&&A?V?.querySelectorAll(A):void 0,d=getOptionInputs([],i?.length===1?i[0]:null);if(d.some(e=>e.checked))return;let u=d.find(e=>e.value===s);u&&(u.checked=!0)});let{formResetRef:G}=b.F({unattachedTarget:V&&A?{root:V,selector:A}:void 0,getForm:()=>(C.current??_.current)?.form,descriptorResolution:"mounted",resetOwnership:"form",getResetContext:(e,a)=>{let o={event:e,form:e.target,isPending:a,defaultValue:l,participants:[]};return pendingResets().push(new WeakRef(o)),o},getControls:(e,a)=>getOptionInputs(e,a).map(e=>({input:e,defaultChecked:e.value===(o??l),checkedResetPublication:"activation",onResetCapture:(e,a,o)=>{let t=w.current.at(-1)?.deref();t?.event===a&&t.participants.push(o)}})),onReset:(e,a)=>{j.current=R(()=>{let o=a.at(-1);return o?o.defaultValue:getOptionInputs(e).find(e=>e.checked)?.value})}}),E=p.s(C,D),W=p.s(E,G);p.C(e,()=>C.current,[]);let handleChange=e=>{let a=e.currentTarget.value;void 0===o&&(j.current=a),y(a),i?.(e)};return(0,t.jsx)(S,{...h,ref:W,"data-ui-radio-group-owner":L,disabled:m,hidden:0===n.length||g,className:c.A(F.fieldset,f),children:(0,t.jsx)("div",{className:c.A(F.options,F[d]),children:n.map(e=>(0,t.jsx)(RadioGroupOptionItem,{option:e,name:a,size:u,disabled:m,checked:v===e.value,seedChecked:(I||void 0!==o)&&v===e.value,resetChecked:(o??l)===e.value,selection:j,inputs:z,identities:O,onChange:handleChange,formResetRoot:x},e.value))})})}),_=[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green"},{value:"blue",label:()=>"Blue"}];function RadioField({title:e="Choose a color",description:a,...o}){return(0,t.jsx)(u.z,{title:()=>e,description:a,labelMode:"aria",disabled:o.disabled,required:o.required,readOnly:o.readOnly,control:({controlProps:e})=>(0,t.jsx)(C,{...e,...o})})}function ExternalFormExample({name:e,...a}){let o=(0,s.useId)(),[l,u]=(0,s.useState)(null);return(0,t.jsxs)(d.A,{direction:"column",gap:"md",align:"start",children:[(0,t.jsx)(RadioField,{...a,name:e,form:o}),(0,t.jsxs)(n.l,{id:o,onSubmit:a=>{a.preventDefault();let o=new FormData(a.currentTarget).get(e);u("string"==typeof o?o:null)},onReset:()=>u(null),children:[(0,t.jsxs)(d.A,{gap:"xs",children:[(0,t.jsx)(i.$,{type:"submit",children:"Confirm color"}),(0,t.jsx)(i.$,{type:"reset",children:"Reset"})]}),null!==l&&(0,t.jsxs)("output",{children:["Selected color: ",l]})]})]})}var D={title:"Components/RadioGroup",component:C,tags:["autodocs"],argTypes:{onChange:{description:"Accepted native selection through the input event after click cancellation is final."},layout:{control:"select",options:["vertical","horizontal"],description:"Layout direction of options",table:{defaultValue:{summary:"vertical"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of each radio",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the entire group",table:{defaultValue:{summary:"false"}}},required:{control:"boolean",description:"Requires a selection before native form submission."},readOnly:{control:"boolean",description:"Keeps the selection focusable and available to the form while blocking user edits."},value:{control:"text",description:"Controlled selected value; pair with onChange. Use defaultValue for an interactive initial selection."},options:{description:"An empty array hides the group while preserving its selection. Render any status outside the group."}},args:{name:"color",options:_},render:e=>(0,t.jsx)(RadioField,{...e})};let z={name:"Layouts and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(l.U,{label:"Radio group comparison",rowHeading:"Layout",rows:["vertical","horizontal"],columns:l.L,cell:(e,a)=>(0,t.jsx)(RadioField,{title:"Delivery speed",name:`${e}-${a}`,options:[{value:"standard",label:()=>"Standard"},{value:"express",label:()=>"Express"}],layout:e,size:a,defaultValue:"lg"===a?"express":"standard"})})},O={args:{name:"default-color"}},I={name:"Required selection with an external form",args:{name:"required-color",required:!0},render:e=>(0,t.jsx)(ExternalFormExample,{...e})},L={name:"With selection",args:{name:"selected-color",defaultValue:"green"}},V={name:"Waiting for choices",args:{name:"pending-color",options:[]},render:e=>(0,t.jsxs)(t.Fragment,{children:[0===e.options.length&&(0,t.jsx)("p",{role:"status",children:"Loading colors…"}),(0,t.jsx)(C,{...e,"aria-label":"Choose a color"})]})},A={name:"With description",args:{name:"described-color",id:"color-group"},render:e=>(0,t.jsx)(RadioField,{...e,description:()=>"Select your preferred color for the dashboard theme."})},G={args:{name:"horizontal-color",layout:"horizontal"}},E={args:{name:"disabled-color",disabled:!0,value:"red"}},W={args:{name:"readonly-color",readOnly:!0,defaultValue:"green"}},X={name:"With disabled option",args:{name:"partial-disabled",options:[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green",disabled:!0},{value:"blue",label:()=>"Blue"}]}},B={args:{name:"uncontrolled-color",defaultValue:"green"}},M={args:{name:"small-color",size:"sm"}},N={args:{name:"large-color",size:"lg"}},P={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,t.jsx)(RadioField,{name:"light-color",title:"Vertical",options:_,defaultValue:"green"}),(0,t.jsx)(RadioField,{name:"light-h",title:"Horizontal",options:_,layout:"horizontal",defaultValue:"blue"}),(0,t.jsx)(RadioField,{name:"light-sm",title:"Small",options:_,size:"sm"}),(0,t.jsx)(RadioField,{name:"light-lg",title:"Large",options:_,size:"lg"}),(0,t.jsx)(RadioField,{name:"light-dis",title:"Disabled",options:_,disabled:!0,value:"red"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,t.jsx)(RadioField,{name:"dark-color",title:"Vertical",options:_,defaultValue:"green"}),(0,t.jsx)(RadioField,{name:"dark-h",title:"Horizontal",options:_,layout:"horizontal",defaultValue:"blue"}),(0,t.jsx)(RadioField,{name:"dark-sm",title:"Small",options:_,size:"sm"}),(0,t.jsx)(RadioField,{name:"dark-lg",title:"Large",options:_,size:"lg"}),(0,t.jsx)(RadioField,{name:"dark-dis",title:"Disabled",options:_,disabled:!0,value:"red"})]})]})},T={args:{...O.args,name:"light-mode-color"},globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},K={args:{...O.args,name:"dark-mode-color"},globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},Y=["Showcase","Default","RequiredExternalForm","WithSelection","EmptyOptions","WithDescription","Horizontal","Disabled","ReadOnly","WithDisabledOption","Uncontrolled","Small","Large","LightAndDarkSideBySide","LightMode","DarkMode"];z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Layouts and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Radio group comparison"
      rowHeading="Layout"
      rows={['vertical', 'horizontal'] as const}
      columns={sizes}
      cell={(layout, size) => (
        <RadioField
          title="Delivery speed"
          name={\`$\{layout}-$\{size}\`}
          options={[
            { value: 'standard', label: () => 'Standard' },
            { value: 'express', label: () => 'Express' },
          ]}
          layout={layout}
          size={size}
          defaultValue={size === 'lg' ? 'express' : 'standard'}
        />
      )}
    />
  ),
}`,...z.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'default-color',
  },
}`,...O.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Required selection with an external form',
  args: { name: 'required-color', required: true },
  render: (args) => <ExternalFormExample {...args} />,
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'With selection',
  args: {
    name: 'selected-color',
    defaultValue: 'green',
  },
}`,...L.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Waiting for choices',
  args: { name: 'pending-color', options: [] },
  render: (args) => (
    <>
      {args.options.length === 0 && <p role="status">Loading colors…</p>}
      <RadioGroup {...args} aria-label="Choose a color" />
    </>
  ),
}`,...V.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'With description',
  args: {
    name: 'described-color',
    id: 'color-group',
  },
  render: (args) => <RadioField {...args} description={() => 'Select your preferred color for the dashboard theme.'} />,
}`,...A.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'horizontal-color',
    layout: 'horizontal',
  },
}`,...G.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'disabled-color',
    disabled: true,
    value: 'red',
  },
}`,...E.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'readonly-color',
    readOnly: true,
    defaultValue: 'green',
  },
}`,...W.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'With disabled option',
  args: {
    name: 'partial-disabled',
    options: [
      { value: 'red', label: () => 'Red' },
      { value: 'green', label: () => 'Green', disabled: true },
      { value: 'blue', label: () => 'Blue' },
    ],
  },
}`,...X.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'uncontrolled-color',
    defaultValue: 'green',
  },
}`,...B.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\n`defaultValue` initializes one group-owned value, and each radio's checkedness\nfollows that value. The native radios retain browser-managed keyboard navigation.",...B.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'small-color',
    size: 'sm',
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'large-color',
    size: 'lg',
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Light & Dark (side by side)',
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '100vh' }}>
      <div
        data-theme="light"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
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
        <RadioField name="light-color" title="Vertical" options={colorOptions} defaultValue="green" />
        <RadioField name="light-h" title="Horizontal" options={colorOptions} layout="horizontal" defaultValue="blue" />
        <RadioField name="light-sm" title="Small" options={colorOptions} size="sm" />
        <RadioField name="light-lg" title="Large" options={colorOptions} size="lg" />
        <RadioField name="light-dis" title="Disabled" options={colorOptions} disabled value="red" />
      </div>
      <div
        data-theme="dark"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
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
        <RadioField name="dark-color" title="Vertical" options={colorOptions} defaultValue="green" />
        <RadioField name="dark-h" title="Horizontal" options={colorOptions} layout="horizontal" defaultValue="blue" />
        <RadioField name="dark-sm" title="Small" options={colorOptions} size="sm" />
        <RadioField name="dark-lg" title="Large" options={colorOptions} size="lg" />
        <RadioField name="dark-dis" title="Disabled" options={colorOptions} disabled value="red" />
      </div>
    </div>
  ),
}`,...P.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'light-mode-color',
  },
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
}`,...T.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'dark-mode-color',
  },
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
}`,...K.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,o,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(o=r(e[a]))&&(t&&(t+=" "),t+=o)}else for(o in e)e[o]&&(t&&(t+=" "),t+=o);return t}a.A=function clsx(){for(var e,a,o=0,t="",s=arguments.length;o<s;o++)(e=arguments[o])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),l=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,i=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,o){var t,l={},u=null,c=null;for(t in void 0!==o&&(u=""+o),void 0!==a.key&&(u=""+a.key),void 0!==a.ref&&(c=a.ref),a)n.call(a,t)&&!d.hasOwnProperty(t)&&(l[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===l[t]&&(l[t]=a[t]);return{$$typeof:s,type:e,key:u,ref:c,props:l,_owner:i.current}}a.Fragment=l,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,o){o.d(a,{y:()=>l});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let l=o("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:o,required:l=!1,requiredIndicator:n,description:i,descriptionId:d,id:u,className:c,style:m,"data-part":p}){let g=s.A("label-ABj5ogmAuk",c);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:u,className:g,style:m,"data-part":p,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[o,l&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=n?n():"*"})]}),null!=i&&(0,t.jsx)("span",{id:d,className:"description-PlbKciNvs3","data-part":"description",children:i()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...o}){return(0,t.jsx)("div",{...o,ref:e,"data-part":"status","data-tone":a})});o.d(a,{},{v:s})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...o}){return(0,t.jsx)("div",{...o,ref:e,"data-part":a})});o.d(a,{},{c:s})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:o}=e,l=(0,t.useRef)(void 0!==a);(0,t.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){l.current=void 0!==a});let n=s.R(e),[i,d]=(0,t.useState)(()=>o),u=(0,t.useRef)(o);return{value:void 0!==a?a:i,onChange:(0,t.useCallback)(e=>{let a="function"==typeof e?e(void 0!==n.current.value?n.current.value:u.current):e;void 0===n.current.value&&(u.current=a,d(()=>a)),n.current.isDisabled||n.current.onChange?.(a)},[n]),reset:(0,t.useCallback)(e=>{let a=n.current;if(void 0!==a.value)return a.value;let o=e?e(u.current,a.defaultValue):a.defaultValue;return u.current=o,d(()=>o),o},[n])}}o.d(a,{},{j:useControlledValue})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...o}){return"text"===a?(0,t.jsx)("input",{...o,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,t.jsx)("input",{...o,ref:e,type:"hidden"})});o.d(a,{},{v:s})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,t.isValidElement)(e)||e.type!==t.Fragment||hasSlotContent(e.props.children))}o.d(a,{},{A:hasSlotContent})},"./src/components/FlexLayout/FlexLayout.tsx"(e,a,o){o.d(a,{A:()=>d});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("./src/components/FlexLayout/internal/layout.ts"),i={root:"root-voPzDou4dG",fullWidth:"fullWidth-i9yNiuqyVI","row-gap-none":"row-gap-none-sqpsaN943U",rowGapNone:"row-gap-none-sqpsaN943U","column-gap-none":"column-gap-none-HRmed2jZ_m",columnGapNone:"column-gap-none-HRmed2jZ_m","row-gap-5xs":"row-gap-5xs-Vj83v5zldc",rowGap5Xs:"row-gap-5xs-Vj83v5zldc","column-gap-5xs":"column-gap-5xs-T__4mu9DW0",columnGap5Xs:"column-gap-5xs-T__4mu9DW0","row-gap-4xs":"row-gap-4xs-YUaV4wNWVH",rowGap4Xs:"row-gap-4xs-YUaV4wNWVH","column-gap-4xs":"column-gap-4xs-vsfd3sMKkw",columnGap4Xs:"column-gap-4xs-vsfd3sMKkw","row-gap-3xs":"row-gap-3xs-uZvajOiX6Q",rowGap3Xs:"row-gap-3xs-uZvajOiX6Q","column-gap-3xs":"column-gap-3xs-wVnTfzp3qo",columnGap3Xs:"column-gap-3xs-wVnTfzp3qo","row-gap-2xs":"row-gap-2xs-K4IERvMOvc",rowGap2Xs:"row-gap-2xs-K4IERvMOvc","column-gap-2xs":"column-gap-2xs-o4IpnOeNdU",columnGap2Xs:"column-gap-2xs-o4IpnOeNdU","row-gap-xs":"row-gap-xs-uz7Ms8bxDo",rowGapXs:"row-gap-xs-uz7Ms8bxDo","column-gap-xs":"column-gap-xs-edQrL1zmgV",columnGapXs:"column-gap-xs-edQrL1zmgV","row-gap-sm":"row-gap-sm-CEagrpZIp6",rowGapSm:"row-gap-sm-CEagrpZIp6","column-gap-sm":"column-gap-sm-s7b1mK089w",columnGapSm:"column-gap-sm-s7b1mK089w","row-gap-md":"row-gap-md-Z7Y7Jm4cWo",rowGapMd:"row-gap-md-Z7Y7Jm4cWo","column-gap-md":"column-gap-md-qbCZocegb4",columnGapMd:"column-gap-md-qbCZocegb4","row-gap-lg":"row-gap-lg-IH99NBbaic",rowGapLg:"row-gap-lg-IH99NBbaic","column-gap-lg":"column-gap-lg-Z4A1PqEb05",columnGapLg:"column-gap-lg-Z4A1PqEb05","row-gap-xl":"row-gap-xl-X3DsR_6O8D",rowGapXl:"row-gap-xl-X3DsR_6O8D","column-gap-xl":"column-gap-xl-J0F1LWDJxa",columnGapXl:"column-gap-xl-J0F1LWDJxa","row-gap-2xl":"row-gap-2xl-GLraiV2495",rowGap2Xl:"row-gap-2xl-GLraiV2495","column-gap-2xl":"column-gap-2xl-KY2OUa48Wq",columnGap2Xl:"column-gap-2xl-KY2OUa48Wq","row-gap-3xl":"row-gap-3xl-oPeRvyS2i7",rowGap3Xl:"row-gap-3xl-oPeRvyS2i7","column-gap-3xl":"column-gap-3xl-xS7aHP_Xtq",columnGap3Xl:"column-gap-3xl-xS7aHP_Xtq","row-gap-4xl":"row-gap-4xl-iYkpKu8mww",rowGap4Xl:"row-gap-4xl-iYkpKu8mww","column-gap-4xl":"column-gap-4xl-B37cx4O01u",columnGap4Xl:"column-gap-4xl-B37cx4O01u","row-gap-5xl":"row-gap-5xl-Qh8dU5IE1I",rowGap5Xl:"row-gap-5xl-Qh8dU5IE1I","column-gap-5xl":"column-gap-5xl-tDrWlCWSDw",columnGap5Xl:"column-gap-5xl-tDrWlCWSDw","align-start":"align-start-XiDlhmpie8",alignStart:"align-start-XiDlhmpie8","align-center":"align-center-XsDQjgfxGi",alignCenter:"align-center-XsDQjgfxGi","align-end":"align-end-mIJYJpAImi",alignEnd:"align-end-mIJYJpAImi","align-stretch":"align-stretch-KKOmaplJA8",alignStretch:"align-stretch-KKOmaplJA8","align-baseline":"align-baseline-BgYO61HS7_",alignBaseline:"align-baseline-BgYO61HS7_","justify-start":"justify-start-V5hdoMAPKY",justifyStart:"justify-start-V5hdoMAPKY","justify-center":"justify-center-DZ7QvS_99z",justifyCenter:"justify-center-DZ7QvS_99z","justify-end":"justify-end-K9wdCu_4lo",justifyEnd:"justify-end-K9wdCu_4lo","justify-space-between":"justify-space-between-DCsIkaBLPA",justifySpaceBetween:"justify-space-between-DCsIkaBLPA","justify-space-around":"justify-space-around-OYkkD_Ak5a",justifySpaceAround:"justify-space-around-OYkkD_Ak5a","justify-space-evenly":"justify-space-evenly-pv_0P8_J4v",justifySpaceEvenly:"justify-space-evenly-pv_0P8_J4v",inline:"inline-JRaqdnI8Bc",column:"column-Jr1Fh_ERqZ",wrap:"wrap-xgSD2X5xru"};let d=l.R(function FlexLayoutRender({ref:e,direction:a="row",wrap:o,...l}){let d=s.A("column"===a&&i.column,o&&i.wrap);return(0,t.jsx)("div",{ref:e,...n.B(l,i,d)})})},"./src/components/FormField/FormField.tsx"(e,a,o){o.d(a,{z:()=>h});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=o("../ui-base/src/utilities/forwardRef/index.ts"),n=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=o("../ui-base/src/internal/forms/hasSlotContent.ts"),d=o("../ui-base/src/internal/forms/SubmissionInput.tsx"),u=o("../ui-base/src/utilities/composeRefs/index.ts"),c=o("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let m=l.R(function FieldLabelRender({ref:e,mode:a,htmlFor:o,required:s,children:l,...n}){let i=u.s(e,void 0);return"aria"===a?(0,t.jsxs)("div",{...n,ref:i,"data-part":"title",children:[l,s&&(0,t.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,t.jsx)(c.y,{...n,ref:i,htmlFor:o,required:s,"data-part":"title",children:l})});var p=o("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),g=o("../ui-base/src/components/FieldText/FieldText.tsx");let f=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!f.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let x=l.R(function BaseFormFieldRender({ref:e,title:a,description:o,control:l,helper:u,status:c,order:x=f,labelMode:h="native",statusTone:b="neutral",required:v=!1,disabled:y=!1,readOnly:R=!1,submission:j,id:w,className:S,style:k,"aria-label":F,"aria-labelledby":C,"aria-describedby":_,"aria-invalid":D}){let z,O=(0,n.useId)(),I=`form-field-${O}`;validateOrder(x);let L=new Set(_?.split(/[\t\n\f\r ]+/).filter(Boolean)),V={},A={title:()=>a?.({required:v}),description:o,helper:u,status:c};x.forEach(e=>{if("control"===e)return;let a=A[e]?.();if(!i.A(a))return;let o=`form-field-${e}-${O}`;if("title"===e){z=o,V.title=(0,t.jsx)(m,{..."native"===h?{htmlFor:I}:{mode:"aria"},id:o,required:v,children:a},e);return}L.add(o),V[e]="status"===e?(0,t.jsx)(p.v,{id:o,tone:b,children:a},e):(0,t.jsx)(g.c,{id:o,part:e,children:a},e)}),V.control=(0,t.jsx)("div",{"data-part":"control",children:l({controlProps:{id:I,"aria-label":F,"aria-labelledby":C??("aria"===h?z:void 0),"aria-describedby":Array.from(L).join(" ")||void 0,"aria-invalid":D,disabled:y,readOnly:R}})},"control");let G=new Map,E=j?.entries.map(({name:e,value:a})=>{let o=G.get(e)??0;return G.set(e,o+1),(0,t.jsx)(d.v,{name:e,value:a,form:j.form,disabled:y},JSON.stringify([e,o]))});return(0,t.jsxs)("div",{ref:e,id:w,className:s.A("root-r8gqJ8PgL8",S),style:k,children:[x.map(e=>V[e]),E]})}),h=l.R(function FormFieldRender({ref:e,className:a,...o}){return(0,t.jsx)(x,{ref:e,className:s.A("root-xbWJR_TGgT",a),...o})})},"./src/landmarks/Form/Form.tsx"(e,a,o){o.d(a,{l:()=>n});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),l=o("../ui-base/src/landmarks/BaseLandmarks.tsx");let n=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FormRender({ref:e,variant:a="default",className:o,...n}){let i=s.A("form-XsukJBMdQo","card"===a?"formCard-cWMCqD8GSB":"",o);return(0,t.jsx)(l.I,{ref:e,className:i,...n})})}}]);