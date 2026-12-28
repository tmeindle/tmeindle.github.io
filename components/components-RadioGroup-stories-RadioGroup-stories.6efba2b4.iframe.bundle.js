/*! LICENSE: components-RadioGroup-stories-RadioGroup-stories.6efba2b4.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["2m"],{"./src/components/RadioGroup/stories/RadioGroup.stories.tsx"(e,a,o){o.r(a),o.d(a,{DarkMode:()=>P,Default:()=>z,Disabled:()=>V,EmptyOptions:()=>O,Horizontal:()=>L,Large:()=>W,LightAndDarkSideBySide:()=>N,LightMode:()=>M,ReadOnly:()=>I,Showcase:()=>_,Small:()=>T,Uncontrolled:()=>E,WithDescription:()=>D,WithDisabledOption:()=>A,WithSelection:()=>w,__namedExportsOrder:()=>B,default:()=>F});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("./stories/support/Examples.tsx"),i=o("./src/components/FormField/FormField.tsx"),l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=o("../ui-base/src/utilities/forwardRef/index.ts"),u=o("../ui-base/src/utilities/composeRefs/index.ts");let c=(0,l.createContext)(void 0);var m=o("../ui-base/src/hooks/useFocus/useFocus.ts"),p=o("../ui-base/src/hooks/useFocusVisible/useFocusVisible.ts"),g=o("../ui-base/src/hooks/useHover/useHover.ts"),f=o("../ui-base/src/hooks/useFormReset/useFormReset.ts"),h=o("../ui-base/src/utilities/mergeProps/index.ts"),b=o("../ui-base/src/internal/dom/composedTree.ts");let v=(0,l.createContext)(!1);var x=o("../ui-base/src/components/BaseRadio/internal/useRadioControlledRestore.ts");let y=d.R(function BaseRadioRender({ref:e,checked:a,defaultChecked:o,disabled:s=!1,readOnly:i=!1,className:d,onChange:y,onClick:R,onKeyDown:j,onFocus:k,onBlur:S,onHoverStart:C,onHoverEnd:F,onHoverChange:_,onFocusChange:z,onFocusVisibleChange:w,id:O,name:D,value:L,form:V,formResetRoot:I,tabIndex:A,"aria-label":E,"aria-labelledby":T,"aria-describedby":W}){let N=(0,l.useRef)(null),M=(0,l.useContext)(v),P=i||M,B=(0,l.useContext)(c),G=B?.resetChecked??a,H=I??("u"<typeof document?void 0:document),{identity:U,radioRef:$,defaultCheckedProp:Y,restoreControlledGroup:J,publishClick:K,ownsInput:Z,recordReset:X}=x.R({checked:a,seedChecked:B?.seedChecked,defaultChecked:o,resetChecked:G,getChecked:B?.getChecked,bootstrapRoot:H}),{formResetRef:Q,settlePendingFormResets:ee}=f.F({unattachedTarget:H?{root:H,selector:`input[data-ui-radio-owner=${CSS.escape(U)}]`}:void 0,getForm:()=>N.current?.form,descriptorResolution:"mounted",getControls:(e,a)=>[{input:N.current??a??e.find(e=>"input"in e)?.input,defaultChecked:G,checkedResetPublication:"activation",onResetCapture:X}],onReset:()=>void 0}),{hoverProps:er,isHovered:ea}=g.M({isDisabled:s,onHoverStart:C,onHoverEnd:F,onHoverChange:_}),{focusProps:eo}=m.i({isDisabled:s,onFocusChange:z}),{isFocusVisible:et,isFocused:es,focusVisibleProps:ei,focusVisibleRef:el}=p.Y({isDisabled:s,onFocusVisibleChange:w}),en=u.s(N,$),ed=u.s(en,Q),eu=u.s(ed,el);u.C(e,()=>N.current,[]);let ec={};k&&(ec.onFocus=k),S&&(ec.onBlur=S);let em=h.v(er,eo,ei,ec);return(0,t.jsx)("input",{ref:eu,type:"radio","data-ui-radio-owner":U,defaultChecked:Y,disabled:s,"aria-disabled":s||void 0,className:n.A("reset-LSai9ZLq8d",d),...em,onClickCapture:e=>{P&&e.preventDefault(),K(e)},onInput:e=>{let a=e.currentTarget,o=a.checked;ee({flushReactUpdates:!1}),Z(a)&&(a.checked!==o&&b.u(a,"checked",o),y&&(y(e),ee({flushReactUpdates:!1})),J(a))},onChange:()=>void 0,onClick:R,onKeyDown:e=>{P&&[" ","ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(e.key)&&e.preventDefault(),j?.(e)},"data-hovered":ea||void 0,"data-focused":es||void 0,"data-focus-visible":et||void 0,"data-disabled":s||void 0,id:O,name:D,value:L??"on",form:V,tabIndex:A,"aria-label":E,"aria-labelledby":T,"aria-describedby":W})}),R=d.R(function BaseRadioGroupRender({ref:e,hidden:a,disabled:o=!1,readOnly:s=!1,children:i,className:n,id:d,"data-ui-radio-group-owner":u,"aria-label":c,"aria-labelledby":m,"aria-describedby":p,"aria-invalid":g}){let f=(0,l.useId)(),h=(0,l.useContext)(v)||s;return(0,t.jsx)("fieldset",{ref:e,role:"radiogroup",hidden:a,disabled:o,className:n,id:d??f,"data-ui-radio-group-owner":u,"aria-label":c,"aria-labelledby":m,"aria-describedby":p,"aria-invalid":g,"aria-readonly":h&&!o||void 0,children:(0,t.jsx)(v.Provider,{value:h,children:i})})});var j=o("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),k={fieldset:"fieldset-fYm_o1pjH6",options:"options-E_YZt8I5Pj",vertical:"vertical-h1cG5dXE6g",horizontal:"horizontal-_r0NYaE1uI",option:"option-kxK4dChWvm","option-sm":"option-sm-s1lRnLKzZy",optionSm:"option-sm-s1lRnLKzZy","option-md":"option-md-NE5bIh7dmY",optionMd:"option-md-NE5bIh7dmY","option-lg":"option-lg-dGtXmeezCZ",optionLg:"option-lg-dGtXmeezCZ",radio:"radio-iVvbrIQGiY","radio-sm":"radio-sm-pS1W1n1bb4",radioSm:"radio-sm-pS1W1n1bb4","radio-md":"radio-md-MJC8jJCK3H",radioMd:"radio-md-MJC8jJCK3H","radio-lg":"radio-lg-YulUDz140M",radioLg:"radio-lg-YulUDz140M",label:"label-fFR_bZr4qA"};function createOptionRegistry(){let e=!0,a=new Set,o=new Set;return{ids:new Map,added:a,isInitial:()=>e,subscribe:e=>(o.add(e),()=>o.delete(e)),commit(){if(a.clear(),e)for(let a of(e=!1,o))a()}}}function registerRadioInput(e,a,o){o?e.current.set(a,o):e.current.delete(a)}function RadioGroupOptionItem({option:e,name:a,size:o,disabled:s,checked:i,seedChecked:d,resetChecked:u,selection:m,inputs:p,identities:g,onChange:f,formResetRoot:h}){let b=(0,l.useId)(),v=(0,l.useMemo)(()=>({seedChecked:d,resetChecked:u,getChecked:()=>m.current===e.value}),[e.value,u,d,m]);return(0,l.useInsertionEffect)(function publishAuthoredOptionIdentity(){return g.ids.set(e.value,b),g.added.add(e.value),()=>{g.ids.get(e.value)===b&&(g.ids.delete(e.value),g.added.delete(e.value))}},[g,b,e.value]),(0,t.jsxs)("label",{className:n.A(k.option,k[`option-${o}`]),children:[(0,t.jsx)(c.Provider,{value:v,children:(0,t.jsx)(y,{ref:a=>registerRadioInput(p,e.value,a),id:b,name:a,value:e.value,checked:i,disabled:e.disabled||s,onChange:f,formResetRoot:h,className:n.A(k.radio,k[`radio-${o}`])})}),(0,t.jsx)("span",{className:k.label,children:e.label()})]})}let S=d.R(function RadioGroupRender({ref:e,name:a,value:o,defaultValue:s,options:i,onChange:d,layout:c="vertical",size:m="md",disabled:p=!1,hidden:g,className:h,formResetRoot:b,...v}){let{value:x,onChange:y,reset:S}=j.j({value:o,defaultValue:s}),C=(0,l.useRef)(x),F=(0,l.useRef)([]),pendingResets=()=>{let e=F.current;return e.length&&(F.current=e.filter(e=>e.deref()?.isPending())),F.current},_=(0,l.useRef)(null),z=(0,l.useRef)(null),w=(0,l.useCallback)(e=>{e&&(z.current=e)},[]),O=(0,l.useRef)(new Map),[D]=(0,l.useState)(createOptionRegistry),L=(0,l.useSyncExternalStore)(D.subscribe,D.isInitial,D.isInitial),V=(0,l.useId)(),I=b??("u"<typeof document?void 0:document),A=I?`fieldset[data-ui-radio-group-owner=${CSS.escape(V)}]`:void 0,getOptionInputs=(e,o)=>{let t=_.current??o??(z.current?.isConnected?z.current:null);if(!t)return[];z.current=t;let s=Array.from(t.querySelectorAll('input[type="radio"]'));return i.flatMap(o=>{let i=D.ids.get(o.value),ownsInput=e=>!!e&&!!i&&e.id===i&&e.closest("fieldset")===t&&e.name===a&&e.value===o.value&&e.form===t.form,l=e.find(e=>"input"in e&&ownsInput(e.input)),n=[O.current.get(o.value),l&&"input"in l?l.input:null,...s].find(ownsInput);return n?[n]:[]})};(0,l.useInsertionEffect)(function publishCommittedRadioSelection(){let e,a=pendingResets(),t=a.length?z.current?.form:null;for(let i=a.length-1;i>=0;i--){let l=a[i].deref();l?.event.isTrusted&&l.event.eventPhase!==Event.NONE?l.defaultValue=s:!e&&void 0===o&&t&&l?.form===t&&!l.event.defaultPrevented&&(!l.participants.length||l.participants.some(e=>e()))&&(e=l)}let i=e?e.defaultValue:x;C.current=i;let l=!L&&void 0===o&&void 0!==i&&D.added.has(i);if(D.commit(),!l)return;let n=!z.current&&A?I?.querySelectorAll(A):void 0,d=getOptionInputs([],n?.length===1?n[0]:null);if(d.some(e=>e.checked))return;let u=d.find(e=>e.value===i);u&&(u.checked=!0)});let{formResetRef:E}=f.F({unattachedTarget:I&&A?{root:I,selector:A}:void 0,getForm:()=>(_.current??z.current)?.form,descriptorResolution:"mounted",resetOwnership:"form",getResetContext:(e,a)=>{let o={event:e,form:e.target,isPending:a,defaultValue:s,participants:[]};return pendingResets().push(new WeakRef(o)),o},getControls:(e,a)=>getOptionInputs(e,a).map(e=>({input:e,defaultChecked:e.value===(o??s),checkedResetPublication:"activation",onResetCapture:(e,a,o)=>{let t=F.current.at(-1)?.deref();t?.event===a&&t.participants.push(o)}})),onReset:(e,a)=>{C.current=S(()=>{let o=a.at(-1);return o?o.defaultValue:getOptionInputs(e).find(e=>e.checked)?.value})}}),T=u.s(_,w),W=u.s(T,E);u.C(e,()=>_.current,[]);let handleChange=e=>{let a=e.currentTarget.value;void 0===o&&(C.current=a),y(a),d?.(e)};return(0,t.jsx)(R,{...v,ref:W,"data-ui-radio-group-owner":V,disabled:p,hidden:0===i.length||g,className:n.A(k.fieldset,h),children:(0,t.jsx)("div",{className:n.A(k.options,k[c]),children:i.map(e=>(0,t.jsx)(RadioGroupOptionItem,{option:e,name:a,size:m,disabled:p,checked:x===e.value,seedChecked:(L||void 0!==o)&&x===e.value,resetChecked:(o??s)===e.value,selection:C,inputs:O,identities:D,onChange:handleChange,formResetRoot:b},e.value))})})}),C=[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green"},{value:"blue",label:()=>"Blue"}];function RadioField({title:e="Choose a color",description:a,...o}){return(0,t.jsx)(i.z,{title:()=>e,description:a,labelMode:"aria",disabled:o.disabled,readOnly:o.readOnly,control:({controlProps:e})=>(0,t.jsx)(S,{...e,...o})})}var F={title:"Components/RadioGroup",component:S,tags:["autodocs"],argTypes:{onChange:{description:"Accepted native selection through the input event after click cancellation is final."},layout:{control:"select",options:["vertical","horizontal"],description:"Layout direction of options",table:{defaultValue:{summary:"vertical"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of each radio",table:{defaultValue:{summary:"md"}}},disabled:{control:"boolean",description:"Disables the entire group",table:{defaultValue:{summary:"false"}}},readOnly:{control:"boolean",description:"Keeps the selection focusable and available to the form while blocking user edits."},value:{control:"text",description:"Controlled selected value; pair with onChange. Use defaultValue for an interactive initial selection."},options:{description:"An empty array hides the group while preserving its selection. Render any status outside the group."}},args:{name:"color",options:C},render:e=>(0,t.jsx)(RadioField,{...e})};let _={name:"Layouts and sizes",parameters:{controls:{disable:!0}},render:()=>(0,t.jsx)(s.U,{label:"Radio group comparison",rowHeading:"Layout",rows:["vertical","horizontal"],columns:s.L,cell:(e,a)=>(0,t.jsx)(RadioField,{title:"Delivery speed",name:`${e}-${a}`,options:[{value:"standard",label:()=>"Standard"},{value:"express",label:()=>"Express"}],layout:e,size:a,defaultValue:"lg"===a?"express":"standard"})})},z={args:{name:"default-color"}},w={name:"With selection",args:{name:"selected-color",defaultValue:"green"}},O={name:"Waiting for choices",args:{name:"pending-color",options:[]},render:e=>(0,t.jsxs)(t.Fragment,{children:[0===e.options.length&&(0,t.jsx)("p",{role:"status",children:"Loading colors…"}),(0,t.jsx)(S,{...e,"aria-label":"Choose a color"})]})},D={name:"With description",args:{name:"described-color",id:"color-group"},render:e=>(0,t.jsx)(RadioField,{...e,description:()=>"Select your preferred color for the dashboard theme."})},L={args:{name:"horizontal-color",layout:"horizontal"}},V={args:{name:"disabled-color",disabled:!0,value:"red"}},I={args:{name:"readonly-color",readOnly:!0,defaultValue:"green"}},A={name:"With disabled option",args:{name:"partial-disabled",options:[{value:"red",label:()=>"Red"},{value:"green",label:()=>"Green",disabled:!0},{value:"blue",label:()=>"Blue"}]}},E={args:{name:"uncontrolled-color",defaultValue:"green"}},T={args:{name:"small-color",size:"sm"}},W={args:{name:"large-color",size:"lg"}},N={name:"Light & Dark (side by side)",parameters:{layout:"fullscreen"},render:()=>(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",minHeight:"100vh"},children:[(0,t.jsxs)("div",{"data-theme":"light",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Light Mode"}),(0,t.jsx)(RadioField,{name:"light-color",title:"Vertical",options:C,defaultValue:"green"}),(0,t.jsx)(RadioField,{name:"light-h",title:"Horizontal",options:C,layout:"horizontal",defaultValue:"blue"}),(0,t.jsx)(RadioField,{name:"light-sm",title:"Small",options:C,size:"sm"}),(0,t.jsx)(RadioField,{name:"light-lg",title:"Large",options:C,size:"lg"}),(0,t.jsx)(RadioField,{name:"light-dis",title:"Disabled",options:C,disabled:!0,value:"red"})]}),(0,t.jsxs)("div",{"data-theme":"dark",style:{display:"flex",flexDirection:"column",gap:"1.5rem",padding:"2rem",background:"var(--ui-color-background)"},children:[(0,t.jsx)("p",{style:{color:"var(--ui-color-text-secondary)",fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em",margin:0},children:"Dark Mode"}),(0,t.jsx)(RadioField,{name:"dark-color",title:"Vertical",options:C,defaultValue:"green"}),(0,t.jsx)(RadioField,{name:"dark-h",title:"Horizontal",options:C,layout:"horizontal",defaultValue:"blue"}),(0,t.jsx)(RadioField,{name:"dark-sm",title:"Small",options:C,size:"sm"}),(0,t.jsx)(RadioField,{name:"dark-lg",title:"Large",options:C,size:"lg"}),(0,t.jsx)(RadioField,{name:"dark-dis",title:"Disabled",options:C,disabled:!0,value:"red"})]})]})},M={args:{...z.args,name:"light-mode-color"},globals:{theme:"light"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},P={args:{...z.args,name:"dark-mode-color"},globals:{theme:"dark"},decorators:[e=>(0,t.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,t.jsx)(e,{})})]},B=["Showcase","Default","WithSelection","EmptyOptions","WithDescription","Horizontal","Disabled","ReadOnly","WithDisabledOption","Uncontrolled","Small","Large","LightAndDarkSideBySide","LightMode","DarkMode"];_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'default-color',
  },
}`,...z.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'With selection',
  args: {
    name: 'selected-color',
    defaultValue: 'green',
  },
}`,...w.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Waiting for choices',
  args: { name: 'pending-color', options: [] },
  render: (args) => (
    <>
      {args.options.length === 0 && <p role="status">Loading colors…</p>}
      <RadioGroup {...args} aria-label="Choose a color" />
    </>
  ),
}`,...O.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: 'With description',
  args: {
    name: 'described-color',
    id: 'color-group',
  },
  render: (args) => <RadioField {...args} description={() => 'Select your preferred color for the dashboard theme.'} />,
}`,...D.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'horizontal-color',
    layout: 'horizontal',
  },
}`,...L.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'disabled-color',
    disabled: true,
    value: 'red',
  },
}`,...V.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'readonly-color',
    readOnly: true,
    defaultValue: 'green',
  },
}`,...I.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'With disabled option',
  args: {
    name: 'partial-disabled',
    options: [
      { value: 'red', label: () => 'Red' },
      { value: 'green', label: () => 'Green', disabled: true },
      { value: 'blue', label: () => 'Blue' },
    ],
  },
}`,...A.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'uncontrolled-color',
    defaultValue: 'green',
  },
}`,...E.parameters?.docs?.source},description:{story:"Uncontrolled — no `value` or `onChange` props.\n`defaultValue` initializes one group-owned value, and each radio's checkedness\nfollows that value. The native radios retain browser-managed keyboard navigation.",...E.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'small-color',
    size: 'sm',
  },
}`,...T.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'large-color',
    size: 'lg',
  },
}`,...W.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,o,t="";if("string"==typeof e||"number"==typeof e)t+=e;else if("object"==typeof e)if(Array.isArray(e)){var s=e.length;for(a=0;a<s;a++)e[a]&&(o=r(e[a]))&&(t&&(t+=" "),t+=o)}else for(o in e)e[o]&&(t&&(t+=" "),t+=o);return t}a.A=function clsx(){for(var e,a,o=0,t="",s=arguments.length;o<s;o++)(e=arguments[o])&&(a=r(e))&&(t&&(t+=" "),t+=a);return t}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=Symbol.for("react.element"),i=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,n=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,o){var t,i={},u=null,c=null;for(t in void 0!==o&&(u=""+o),void 0!==a.key&&(u=""+a.key),void 0!==a.ref&&(c=a.ref),a)l.call(a,t)&&!d.hasOwnProperty(t)&&(i[t]=a[t]);if(e&&e.defaultProps)for(t in a=e.defaultProps)void 0===i[t]&&(i[t]=a[t]);return{$$typeof:s,type:e,key:u,ref:c,props:i,_owner:n.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,o){e.exports=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseLabel/BaseLabel.tsx"(e,a,o){o.d(a,{y:()=>i});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs");let i=o("../ui-base/src/utilities/forwardRef/index.ts").R(function BaseLabelRender({ref:e,htmlFor:a,children:o,required:i=!1,requiredIndicator:l,description:n,descriptionId:d,id:u,className:c,style:m,"data-part":p}){let g=s.A("label-ABj5ogmAuk",c);return(0,t.jsxs)("label",{ref:e,htmlFor:a,id:u,className:g,style:m,"data-part":p,children:[(0,t.jsxs)("span",{className:"text-CrwPd8JCAc",children:[o,i&&(0,t.jsx)("span",{className:"requiredIndicator-CtALPwX2ID","data-part":"required-indicator","aria-hidden":"true",children:null!=l?l():"*"})]}),null!=n&&(0,t.jsx)("span",{id:d,className:"description-PlbKciNvs3","data-part":"description",children:n()})]})})},"../ui-base/src/components/FieldStatus/FieldStatus.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldStatusRender({ref:e,tone:a="neutral",...o}){return(0,t.jsx)("div",{...o,ref:e,"data-part":"status","data-tone":a})});o.d(a,{},{v:s})},"../ui-base/src/components/FieldText/FieldText.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function FieldTextRender({ref:e,part:a="description",...o}){return(0,t.jsx)("div",{...o,ref:e,"data-part":a})});o.d(a,{},{c:s})},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),s=o("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:o}=e,i=(0,t.useRef)(void 0!==a);(0,t.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){i.current=void 0!==a});let l=s.R(e),[n,d]=(0,t.useState)(()=>o),u=(0,t.useRef)(o);return{value:void 0!==a?a:n,onChange:(0,t.useCallback)(e=>{let a="function"==typeof e?e(void 0!==l.current.value?l.current.value:u.current):e;void 0===l.current.value&&(u.current=a,d(()=>a)),l.current.isDisabled||l.current.onChange?.(a)},[l]),reset:(0,t.useCallback)(e=>{let a=l.current;if(void 0!==a.value)return a.value;let o=e?e(u.current,a.defaultValue):a.defaultValue;return u.current=o,d(()=>o),o},[l])}}o.d(a,{},{j:useControlledValue})},"../ui-base/src/internal/forms/SubmissionInput.tsx"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js");let s=o("../ui-base/src/utilities/forwardRef/index.ts").R(function SubmissionInputRender({ref:e,type:a="hidden",...o}){return"text"===a?(0,t.jsx)("input",{...o,ref:e,type:"text",hidden:!0,readOnly:!0,tabIndex:-1,"aria-hidden":"true"}):(0,t.jsx)("input",{...o,ref:e,type:"hidden"})});o.d(a,{},{v:s})},"../ui-base/src/internal/forms/hasSlotContent.ts"(e,a,o){var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e&&(Array.isArray(e)?e.some(hasSlotContent):!(0,t.isValidElement)(e)||e.type!==t.Fragment||hasSlotContent(e.props.children))}o.d(a,{},{A:hasSlotContent})},"./src/components/FormField/FormField.tsx"(e,a,o){o.d(a,{z:()=>b});var t=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=o("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),i=o("../ui-base/src/utilities/forwardRef/index.ts"),l=o("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=o("../ui-base/src/internal/forms/hasSlotContent.ts"),d=o("../ui-base/src/internal/forms/SubmissionInput.tsx"),u=o("../ui-base/src/utilities/composeRefs/index.ts"),c=o("../ui-base/src/components/BaseLabel/BaseLabel.tsx");let m=i.R(function FieldLabelRender({ref:e,mode:a,htmlFor:o,required:s,children:i,...l}){let n=u.s(e,void 0);return"aria"===a?(0,t.jsxs)("div",{...l,ref:n,"data-part":"title",children:[i,s&&(0,t.jsx)("span",{"aria-hidden":"true","data-part":"required-indicator",children:"*"})]}):(0,t.jsx)(c.y,{...l,ref:n,htmlFor:o,required:s,"data-part":"title",children:i})});var p=o("../ui-base/src/components/FieldStatus/FieldStatus.tsx"),g=o("../ui-base/src/components/FieldText/FieldText.tsx");let f=["title","description","control","helper","status"];function validateOrder(e){let a=new Set(e);if(Array.from(a).some(e=>!f.includes(e)))throw Error("FormField order contains an unknown slot.");if(a.size!==e.length||!a.has("control"))throw Error("FormField order requires a single control slot and unique slot names.")}let h=i.R(function BaseFormFieldRender({ref:e,title:a,description:o,control:i,helper:u,status:c,order:h=f,labelMode:b="native",statusTone:v="neutral",required:x=!1,disabled:y=!1,readOnly:R=!1,submission:j,id:k,className:S,style:C,"aria-label":F,"aria-labelledby":_,"aria-describedby":z,"aria-invalid":w}){let O,D=(0,l.useId)(),L=`form-field-${D}`;validateOrder(h);let V=new Set(z?.split(/[\t\n\f\r ]+/).filter(Boolean)),I={},A={title:()=>a?.({required:x}),description:o,helper:u,status:c};h.forEach(e=>{if("control"===e)return;let a=A[e]?.();if(!n.A(a))return;let o=`form-field-${e}-${D}`;if("title"===e){O=o,I.title=(0,t.jsx)(m,{..."native"===b?{htmlFor:L}:{mode:"aria"},id:o,required:x,children:a},e);return}V.add(o),I[e]="status"===e?(0,t.jsx)(p.v,{id:o,tone:v,children:a},e):(0,t.jsx)(g.c,{id:o,part:e,children:a},e)}),I.control=(0,t.jsx)("div",{"data-part":"control",children:i({controlProps:{id:L,"aria-label":F,"aria-labelledby":_??("aria"===b?O:void 0),"aria-describedby":Array.from(V).join(" ")||void 0,"aria-invalid":w,disabled:y,readOnly:R}})},"control");let E=new Map,T=j?.entries.map(({name:e,value:a})=>{let o=E.get(e)??0;return E.set(e,o+1),(0,t.jsx)(d.v,{name:e,value:a,form:j.form,disabled:y},JSON.stringify([e,o]))});return(0,t.jsxs)("div",{ref:e,id:k,className:s.A("root-r8gqJ8PgL8",S),style:C,children:[h.map(e=>I[e]),T]})}),b=i.R(function FormFieldRender({ref:e,className:a,...o}){return(0,t.jsx)(h,{ref:e,className:s.A("root-xbWJR_TGgT",a),...o})})}}]);