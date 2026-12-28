"use strict";(globalThis.rspackChunkui_components||=[]).push([["x6"],{"./src/components/TimeRangePicker/stories/TimeRangePicker.stories.tsx"(e,t,a){a.r(t),a.d(t,{Default:()=>M,Disabled:()=>I,ErrorState:()=>V,InlineTokens:()=>W,Large:()=>U,LiveChooserValidation:()=>$,SecondsPrecision:()=>L,Showcase:()=>F,Small:()=>A,WithHelperText:()=>N,__namedExportsOrder:()=>_,default:()=>z});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("./stories/support/Examples.tsx"),n=a("./src/components/FormField/FormField.tsx"),l=a("./src/components/Text/Text.tsx"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/utilities/forwardRef/index.ts"),u=a("../ui-base/src/internal/dom/useScopedPortalTarget/useScopedPortalTarget.ts"),c=a("../ui-base/src/internal/forms/ariaInvalid.ts"),m=a("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),p=a("../ui-base/src/utilities/composeRefs/index.ts"),b=a("../ui-base/src/internal/dom/composedTree.ts"),f=a("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),g=a("../ui-base/src/internal/forms/useNativeSubmit.ts"),h=a("../ui-base/src/internal/dom/useNativeControlAvailability/useNativeControlAvailability.ts"),T="field-tfPpBbUcEx",x="input-sAbEjLuOjq",v="trigger-Ik8QGsE6mj",k=a("../ui-base/src/internal/clockTime.ts"),S=a("../ui-base/src/components/BaseTimePicker/internal/timeUtils.ts"),C=a("../ui-base/src/components/BaseTimePicker/internal/TimeColumns.tsx"),y=a("../ui-base/src/components/BaseTimePicker/internal/useMountedTimeControl.ts"),R=a("../ui-base/src/components/BaseTimePicker/internal/useTimeDraft.ts"),E=a("../ui-base/src/internal/pickers/PickerDialog/internal/usePickerFormReset.ts"),j=a("../ui-base/src/internal/pickers/PickerDialog/PickerDialog.tsx");let D=m.E(["ArrowDown"]),P=d.R(function BaseTimeRangePickerRender({ref:e,startTime:t,endTime:a,defaultStartTime:i,defaultEndTime:n,onChange:l,min:d,max:u,step:c=60,disabled:P=!1,readOnly:O=!1,required:w=!1,startName:z,endName:F,id:M,formResetRoot:N,className:V,inputClassName:A,style:U,popupPortalTarget:I,popupDescription:L,"aria-label":W,"aria-labelledby":$,"aria-describedby":_,"aria-invalid":G,startLabel:B="Start time",endLabel:H="End time"}){let q=(0,s.useId)(),K=M??q,J=(0,s.useId)(),Q=(0,s.useRef)(null),Z=(0,s.useRef)(null),X=(0,s.useRef)(null),Y=(0,s.useRef)(null),ee=(0,s.useRef)(null),et=(0,s.useRef)(new WeakMap),ea=(0,s.useCallback)(e=>{e&&et.current.set(e,"start")},[]),er=(0,s.useCallback)(e=>{e&&et.current.set(e,"end")},[]),[es,ei]=(0,s.useState)(!1),[en,el]=(0,s.useState)("start"),eo=(0,s.useRef)(null),ed=(0,s.useRef)(null),{value:eu,onChange:ec,reset:em}=f.j({value:t,defaultValue:i??"",isDisabled:P}),{value:ep,onChange:eb,reset:ef}=f.j({value:a,defaultValue:n??"",isDisabled:P}),eg=S.T(c),eh=(0,s.useMemo)(()=>S.a(d,u,eg),[d,u,eg]),eT=(0,s.useMemo)(()=>S.s(eh),[eh]),ex=P||O,{text:ev,readText:ek,setText:eS}=R.U(eu??"",ex),{text:eC,readText:ey,setText:eR}=R.U(ep??"",ex),eE=(0,s.useRef)({start:eu??"",end:ep??"",controlledStartTime:t,controlledEndTime:a,min:d,max:u,step:eg,columnData:eT,activeField:en,isOpen:es,onChange:l});(0,s.useInsertionEffect)(function publishCommittedRangeState(){eE.current={start:eu??"",end:ep??"",controlledStartTime:t,controlledEndTime:a,min:d,max:u,step:eg,columnData:eT,activeField:en,isOpen:es,onChange:l}});let ej=(0,s.useCallback)((e,t,a="start"===e?Y.current:ee.current)=>{if(!a)return;let{current:r}=eE;a.value=t,a.setCustomValidity(S.G(t,r.min,r.max,r.step)?"":"Enter an available time.")},[]);es&&ex&&ei(!1);let eD=(0,s.useCallback)((e=Y.current)=>{eE.current.isOpen&&(eE.current.isOpen=!1,ei(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(eS(eE.current.start),ej("start",eE.current.start,e))},[eS,ej]),eP=(0,s.useCallback)((e=ee.current)=>{eE.current.isOpen&&(eE.current.isOpen=!1,ei(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(eR(eE.current.end),ej("end",eE.current.end,e))},[eR,ej]),eO=h.L(Y,eD),ew=h.L(ee,eP),ez=(0,s.useCallback)(()=>eO()||ew(),[eO,ew]),eF=N??("u"<typeof document?void 0:document),eM=`${q}-start`,eN=`${q}-end`,eV=t??i??"",eA=a??n??"",eU=y.m({identity:eM,root:eF,text:ev,acceptedValue:eu??"",baseline:eV,min:d,max:u,step:eg,disabled:P,readOnly:O}),eI=y.m({identity:eN,root:eF,text:eC,acceptedValue:ep??"",baseline:eA,min:d,max:u,step:eg,disabled:P,readOnly:O}),{getMountedInput:eL}=eU,{getMountedInput:eW}=eI,{formResetRef:e$,settlePendingFormResets:e_,settleBeforeProposal:eG,beginOpening:eB,cancelOpening:eH,openingRequest:eq}=E.h({chooserOpen:es&&!ex,unattachedTarget:eF?{root:eF,selector:`fieldset[data-ui-time-range-control=${CSS.escape(q)}]`}:void 0,getForm:()=>Y.current?.form,descriptorResolution:"mounted",getControls:(e,t)=>{let a=e.flatMap(e=>"input"in e&&e.input?[e.input]:[]),resolveEndpoint=(e,r,s)=>{let i=a.find(t=>et.current.get(t)===e),n=t?b.L(t,"querySelector",[`input[data-ui-time-control=${CSS.escape(r)}]`]):null,l=s??i??(b.z(n,"input")?n:void 0);return l&&et.current.set(l,e),l};return[{input:resolveEndpoint("start",eM,Y.current),defaultValue:eV},{input:resolveEndpoint("end",eN,ee.current),defaultValue:eA}]},onReset:e=>{let t=!1;for(let a of e)if("input"in a&&a.input){let e=et.current.get(a.input);if("start"===e){let e=em()??"";eE.current.start=e,eS(e),ej("start",e,a.input),t=!0}else if("end"===e){let e=ef()??"";eE.current.end=e,eR(e),ej("end",e,a.input),t=!0}}t&&eE.current.isOpen&&(eE.current.isOpen=!1,ei(!1))}});g.N({inputs:[Y,ee],retention:"mounted",reconcile:([e,t])=>{e_({flushReactUpdates:!1}),e?.isConnected&&(e.matches(":disabled")||e.readOnly)&&eD(e),t?.isConnected&&(t.matches(":disabled")||t.readOnly)&&eP(t)}});let eK=p.s(eU.controlRef,Y,ea),eJ=p.s(eI.controlRef,ee,er),eQ=p.s(eK,e$),eZ=p.s(eJ,e$),eX=p.s(Q,e$);p.C(e,()=>Q.current,[e]);let eY=(0,s.useCallback)((e,t)=>{let{current:a}=eE;if(!S.G(e,a.min,a.max,a.step))return;let r=void 0===a.controlledStartTime?e:a.start;a.start=r,eS(r),ej("start",r,t),ec(e),a.onChange?.({startTime:e,endTime:a.end})},[ej,ec,eS]),e0=(0,s.useCallback)((e,t)=>{let{current:a}=eE;if(!S.G(e,a.min,a.max,a.step))return;let r=void 0===a.controlledEndTime?e:a.end;a.end=r,eR(r),ej("end",r,t),eb(e),a.onChange?.({startTime:a.start,endTime:e})},[ej,eb,eR]),e1=(0,s.useCallback)((e,t)=>{let a=t.currentTarget,r=a.value;eG();let s="start"===e,i=eL(),n=eW();if(a!==(s?i:n)||!a.isConnected)return;let l=!i?.isConnected||i.matches(":disabled")||i.readOnly,o=!n?.isConnected||n.matches(":disabled")||n.readOnly,{current:d}=eE;if(l||o){l&&eD(i),o&&eP(n),(s?l:o)||ej(e,s?ek():ey(),a);return}S.G(r,d.min,d.max,d.step)?s?eY(r,a):e0(r,a):(s?eS(d.start,r):eR(d.end,r),ej(e,r,a))},[eG,eL,eW,eD,eP,eY,e0,ek,ey,eS,eR,ej]),e9=(0,s.useCallback)(()=>{e_({flushReactUpdates:!1}),eH(),eE.current.isOpen=!1,ei(!1)},[e_,eH]),e3=(0,s.useCallback)((e,t)=>{e_({flushReactUpdates:!1});let a="start"===e?Y.current:ee.current;!eE.current.isOpen&&a===t&&t.matches(":focus")&&(eE.current.activeField=e,el(e))},[e_]),e5=(0,s.useCallback)((e,t)=>{let a=t&&m.L(t,D);if(a?.kind==="ignored"||t?.key==="ArrowDown"&&a?.kind==="unbound")return;e_({flushReactUpdates:!1});let r="start"===e?Y:ee,s=r.current;if(a?.kind==="unbound"||!s||t&&t.currentTarget!==s||ez())return;t?.preventDefault();let i=!!t||e!==eE.current.activeField||!eE.current.isOpen,n=eB(s);s.focus(),!n.isCurrent()||r.current!==s||ez()||(i?(e_({flushReactUpdates:!1}),n.commit()&&(eo.current=s,eE.current.activeField=e,eE.current.isOpen=!0,el(e),ei(!0))):e9())},[e_,ez,eB,e9]),e7=(0,s.useCallback)((e,t)=>{!ez()&&("start"===eE.current.activeField?eY(e):e0(e),t&&e9())},[eY,e0,ez,e9]),e2=eg%60!=0||!!(d?.split(":")[2]||u?.split(":")[2]),e8="^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$",e6=e2?"HH:mm:ss":"HH:mm",e4="start"===en?eu:ep,te=(0,s.useMemo)(()=>S.F(e4??"",eT),[e4,eT]),tt=(0,s.useCallback)(e=>{if(eG(),ez())return;let{current:t}=eE,a="start"===t.activeField?t.start:t.end,r=S.F(a,t.columnData);if(!r)return;let s={...r,...e},i=S.$(s,t.columnData,e);i&&e7(i,!1)},[eG,ez,e7]),ta=(0,s.useCallback)(()=>{if(eG(),ez())return;let{current:e}=eE,t="start"===e.activeField?e.start:e.end,a=S.F(t,e.columnData),r=a?S.$(a,e.columnData):null;r&&k.D(r)!==k.D(t)?e7(r,!0):e9()},[eG,ez,e7,e9]),tr=es&&!ex;return(0,r.jsxs)("fieldset",{ref:eX,id:K,className:o.A("reset-WaNGnRk2DE",V),style:U,role:"group",disabled:P,"aria-label":W,"aria-labelledby":$,"aria-describedby":_,"data-disabled":P||void 0,"data-open":tr||void 0,"data-ui-time-range-control":q,children:[(0,r.jsxs)("div",{className:"row-DOuamSXUgU","data-part":"row",children:[(0,r.jsxs)("div",{ref:Z,className:T,"data-part":"start-field",children:[(0,r.jsx)("input",{ref:eQ,"data-ui-time-control":eM,id:`${K}-start`,type:"text",role:"combobox",defaultValue:eV,inputMode:"numeric",pattern:e8,placeholder:e6,autoComplete:"off",spellCheck:!1,disabled:P,readOnly:O,required:w,name:z,className:o.A(x,A),onInput:e=>e1("start",e),onBlur:()=>{e_({flushReactUpdates:!1}),eS(eE.current.start),ej("start",eE.current.start)},onFocus:e=>e3("start",e.currentTarget),onKeyDown:e=>e5("start",e),"aria-label":B,"aria-invalid":G,"aria-describedby":_,"aria-haspopup":"dialog","aria-expanded":tr&&"start"===en,"aria-controls":tr&&"start"===en?J:void 0}),eU.marker,(0,r.jsx)("button",{type:"button",className:v,"data-part":"trigger","aria-label":`Open ${B} options`,onClick:()=>e5("start"),disabled:P||O,tabIndex:-1,children:"▾"})]}),(0,r.jsx)("span",{className:"separator-Khr0ZKSieI","data-part":"separator","aria-hidden":"true",children:"–"}),(0,r.jsxs)("div",{ref:X,className:T,"data-part":"end-field",children:[(0,r.jsx)("input",{ref:eZ,"data-ui-time-control":eN,id:`${K}-end`,type:"text",role:"combobox",defaultValue:eA,inputMode:"numeric",pattern:e8,placeholder:e6,autoComplete:"off",spellCheck:!1,disabled:P,readOnly:O,required:w,name:F,className:o.A(x,A),onInput:e=>e1("end",e),onBlur:()=>{e_({flushReactUpdates:!1}),eR(eE.current.end),ej("end",eE.current.end)},onFocus:e=>e3("end",e.currentTarget),onKeyDown:e=>e5("end",e),"aria-label":H,"aria-invalid":G,"aria-describedby":_,"aria-haspopup":"dialog","aria-expanded":tr&&"end"===en,"aria-controls":tr&&"end"===en?J:void 0}),eI.marker,(0,r.jsx)("button",{type:"button",className:v,"data-part":"trigger","aria-label":`Open ${H} options`,onClick:()=>e5("end"),disabled:P||O,tabIndex:-1,children:"▾"})]})]}),(0,r.jsxs)(j.P,{anchorRef:eo,fieldRef:"start"===en?Z:X,open:tr,onOpenChange:e9,id:J,label:"Time options",labelLang:"en",description:L,className:"popup-Nuahz0xMyr",ownerClassName:V,portalTarget:I,initialFocusRef:ed,openingRequest:eq,children:[(0,r.jsxs)("div",{className:"popupHeader-nHjDh3qbRD","data-part":"popup-header",children:[(0,r.jsx)("span",{"data-part":"popup-label",children:"start"===en?"Select start time":"Select end time"}),(0,r.jsx)("span",{"data-part":"popup-value",children:e4||e6})]}),(0,r.jsx)(C.z,{data:eT,selection:te,onSelect:tt,onDone:ta,focusRef:ed})]})]})});var O={timeRangePicker:"timeRangePicker-cVPydAQcAj",sm:"sm-JGerQvoNtg",md:"md-b6A5ebRt5x",lg:"lg-SpJD0Zt_xe",fieldset:"fieldset-M7MkGxV7tk",fullWidth:"fullWidth-bwzcuoUNAu",error:"error-VpwpswTdI9",disabled:"disabled-Z0QaD_00st"};let w=d.R(function TimeRangePickerRender({ref:e,size:t="md",fullWidth:a=!1,className:i,style:n,"aria-invalid":l,...d}){let[m,p]=(0,s.useState)(null),b=u.n(m),f=o.A(O.timeRangePicker,O[t],c.J(l)&&O.error,a&&O.fullWidth,d.disabled&&O.disabled,i);return(0,r.jsx)("div",{ref:p,className:f,style:n,children:(0,r.jsx)(P,{ref:e,...d,popupPortalTarget:b??void 0,className:O.fieldset,"aria-invalid":l})})});var z={title:"Components/TimeRangePicker",component:w,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Full width"},disabled:{control:"boolean",description:"Disabled"}}};let F={name:"Time range sizes",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(i.J,{children:i.L.map(e=>(0,r.jsx)(i.R,{title:i.h(e),children:(0,r.jsx)(w,{fullWidth:!0,size:e,"aria-label":"Working hours",defaultStartTime:"09:00",defaultEndTime:"17:00"})},e))})},M={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)(w,{...e}),(0,r.jsx)(l.E,{as:"p",size:"sm",children:"Focus either time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change a value. On Done, press Enter or Space to confirm."})]}),args:{"aria-label":"Working hours",defaultStartTime:"09:00",defaultEndTime:"17:00"}},N={render:()=>(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Availability",helper:()=>"Select your available hours.",control:({controlProps:e})=>(0,r.jsx)(w,{...e,defaultStartTime:"08:00",defaultEndTime:"12:00"})})},V={render:()=>(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Shift hours","aria-invalid":!0,statusTone:"error",status:()=>"End time must be after start time.",control:({controlProps:e})=>(0,r.jsx)(w,{...e,defaultStartTime:"17:00",defaultEndTime:"09:00"})})},A={args:{size:"sm","aria-label":"Time range (small)",defaultStartTime:"10:00",defaultEndTime:"11:00"}},U={args:{size:"lg","aria-label":"Time range (large)",defaultStartTime:"14:00",defaultEndTime:"18:00"}},I={args:{disabled:!0,"aria-label":"Time range (disabled)",defaultStartTime:"09:00",defaultEndTime:"17:00"}},L={args:{"aria-label":"Clip timing",defaultStartTime:"09:00:30",defaultEndTime:"09:10:30",step:30,popupDescription:()=>"The chooser scrolls in a short viewport; both endpoints remain independent."}},W={args:{"aria-label":"Locally themed hours",defaultStartTime:"09:00",defaultEndTime:"17:00",style:{"--ui-time-range-picker-selected-bg":"rgb(3, 63, 83)","--ui-time-range-picker-selected-color":"rgb(255, 255, 255)"}}};function ChooserValidationExample(){let[e,t]=(0,s.useState)({startTime:"09:00",endTime:"17:00"}),{startTime:a,endTime:i}=e,l=!!(a&&i&&i.padEnd(8,":00")<=a.padEnd(8,":00"));return(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Daytime availability",helper:()=>"Select the start and end of your daytime availability.","aria-invalid":l,statusTone:"error",status:l?()=>"End time must be after start time.":void 0,control:({controlProps:a})=>(0,r.jsx)(w,{...a,...e,min:"09:00",max:"17:00",step:1800,popupDescription:()=>"Choose an hour and minute for the active endpoint.",onChange:t})})}let $={render:()=>(0,r.jsx)(ChooserValidationExample,{})},_=["Showcase","Default","WithHelperText","ErrorState","Small","Large","Disabled","SecondsPrecision","InlineTokens","LiveChooserValidation"];F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Time range sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleGrid>
      {sizes.map((size) => (
        <Example key={size} title={exampleLabel(size)}>
          <TimeRangePicker
            fullWidth
            size={size}
            aria-label="Working hours"
            defaultStartTime="09:00"
            defaultEndTime="17:00"
          />
        </Example>
      ))}
    </ExampleGrid>
  ),
}`,...F.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <TimeRangePicker {...args} />
      <Text as="p" size="sm">
        Focus either time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change
        a value. On Done, press Enter or Space to confirm.
      </Text>
    </div>
  ),
  args: {
    'aria-label': 'Working hours',
    defaultStartTime: '09:00',
    defaultEndTime: '17:00',
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      labelMode="aria"
      title={() => 'Availability'}
      helper={() => 'Select your available hours.'}
      control={({ controlProps }) => (
        <TimeRangePicker {...controlProps} defaultStartTime="08:00" defaultEndTime="12:00" />
      )}
    />
  ),
}`,...N.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormField
      labelMode="aria"
      title={() => 'Shift hours'}
      aria-invalid
      statusTone="error"
      status={() => 'End time must be after start time.'}
      control={({ controlProps }) => (
        <TimeRangePicker {...controlProps} defaultStartTime="17:00" defaultEndTime="09:00" />
      )}
    />
  ),
}`,...V.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Time range (small)',
    defaultStartTime: '10:00',
    defaultEndTime: '11:00',
  },
}`,...A.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    'aria-label': 'Time range (large)',
    defaultStartTime: '14:00',
    defaultEndTime: '18:00',
  },
}`,...U.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    'aria-label': 'Time range (disabled)',
    defaultStartTime: '09:00',
    defaultEndTime: '17:00',
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Clip timing',
    defaultStartTime: '09:00:30',
    defaultEndTime: '09:10:30',
    step: 30,
    popupDescription: () => 'The chooser scrolls in a short viewport; both endpoints remain independent.',
  },
}`,...L.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locally themed hours',
    defaultStartTime: '09:00',
    defaultEndTime: '17:00',
    style: {
      '--ui-time-range-picker-selected-bg': 'rgb(3, 63, 83)',
      '--ui-time-range-picker-selected-color': 'rgb(255, 255, 255)',
    },
  },
}`,...W.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <ChooserValidationExample />,
}`,...$.parameters?.docs?.source}}}},"../ui-base/src/internal/dom/observeDomOwnership.ts"(e,t,a){var r=a("../ui-base/src/internal/dom/composedTree.ts");function walkPhysicalAncestry(e,t){let a=e;for(;a;){let e=r.m(a);t(a,e),a=e??r.M(a)}}function createDomOwnershipObserver(e){let t,a,r=new Map;return{update:function update(s,i=MutationObserver){if(a===i&&r.size===s.size){let e=r.entries();if(Array.from(s).every(([t,a])=>{let r=e.next().value;return r?.[0]===t&&r[1]===a}))return!1}t?.disconnect();let n=a===i&&t?t:new i(e);for(let[e,l]of(a=i,r=s,t=n,r))n.observe(e,l);return!0},disconnect:function disconnect(){t?.disconnect(),t=void 0,a=void 0,r=new Map}}}a.d(t,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})}}]);