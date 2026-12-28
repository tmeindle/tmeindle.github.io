"use strict";(globalThis.rspackChunkui_components||=[]).push([["x6"],{"./src/components/TimeRangePicker/stories/TimeRangePicker.stories.tsx"(e,t,a){a.r(t),a.d(t,{AvailableSlots:()=>_,Default:()=>M,Disabled:()=>I,ErrorState:()=>A,InlineTokens:()=>L,Large:()=>U,LiveChooserValidation:()=>$,SecondsPrecision:()=>W,Showcase:()=>F,Small:()=>V,WithHelperText:()=>N,__namedExportsOrder:()=>G,default:()=>z});var r=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=a("./stories/support/Examples.tsx"),n=a("./src/components/FormField/FormField.tsx"),l=a("./src/components/Text/Text.tsx"),o=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=a("../ui-base/src/utilities/forwardRef/index.ts"),u=a("../ui-base/src/internal/dom/useScopedPortalTarget/useScopedPortalTarget.ts"),c=a("../ui-base/src/internal/forms/ariaInvalid.ts"),m=a("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),p=a("../ui-base/src/utilities/composeRefs/index.ts"),b=a("../ui-base/src/internal/dom/composedTree.ts"),f=a("../ui-base/src/hooks/useControlledValue/useControlledValue.ts"),h=a("../ui-base/src/internal/forms/useNativeSubmit.ts"),g=a("../ui-base/src/internal/dom/useNativeControlAvailability/useNativeControlAvailability.ts"),T="field-tfPpBbUcEx",x="input-sAbEjLuOjq",v="trigger-Ik8QGsE6mj",S=a("../ui-base/src/internal/clockTime.ts"),k=a("../ui-base/src/components/BaseTimePicker/internal/timeUtils.ts"),C=a("../ui-base/src/components/BaseTimePicker/internal/TimeColumns.tsx"),y=a("../ui-base/src/components/BaseTimePicker/internal/useMountedTimeControl.ts"),E=a("../ui-base/src/components/BaseTimePicker/internal/useTimeDraft.ts"),R=a("../ui-base/src/internal/pickers/PickerDialog/internal/usePickerFormReset.ts"),D=a("../ui-base/src/internal/pickers/PickerDialog/PickerDialog.tsx");let j=m.E(["ArrowDown"]),P=d.R(function BaseTimeRangePickerRender({ref:e,startTime:t,endTime:a,defaultStartTime:i,defaultEndTime:n,onChange:l,min:d,max:u,step:c=60,hourCycle:P=12,isTimeDisabled:O,disabled:w=!1,readOnly:z=!1,required:F=!1,startName:M,endName:N,id:A,formResetRoot:V,className:U,inputClassName:I,style:W,popupPortalTarget:L,popupDescription:$,"aria-label":_,"aria-labelledby":G,"aria-describedby":H,"aria-invalid":B,startLabel:q="Start time",endLabel:K="End time"}){let J=(0,s.useId)(),Q=A??J,Z=(0,s.useId)(),X=(0,s.useRef)(null),Y=(0,s.useRef)(null),ee=(0,s.useRef)(null),et=(0,s.useRef)(null),ea=(0,s.useRef)(null),er=(0,s.useRef)(new WeakMap),es=(0,s.useCallback)(e=>{e&&er.current.set(e,"start")},[]),ei=(0,s.useCallback)(e=>{e&&er.current.set(e,"end")},[]),[en,el]=(0,s.useState)(!1),[eo,ed]=(0,s.useState)("start"),eu=(0,s.useRef)(null),ec=(0,s.useRef)(null),{value:em,onChange:ep,reset:eb}=f.j({value:t,defaultValue:i??"",isDisabled:w}),{value:ef,onChange:eh,reset:eg}=f.j({value:a,defaultValue:n??"",isDisabled:w}),eT=k.T(c),ex=(0,s.useMemo)(()=>k.a(d,u,eT),[d,u,eT]),ev=(0,s.useMemo)(()=>k.s(ex,P,O),[ex,P,O]),eS=w||z,{text:ek,readText:eC,setText:ey}=E.U(em??"",eS),{text:eE,readText:eR,setText:eD}=E.U(ef??"",eS),ej=(0,s.useRef)({start:em??"",end:ef??"",controlledStartTime:t,controlledEndTime:a,min:d,max:u,step:eT,columnData:ev,activeField:eo,isOpen:en,onChange:l});(0,s.useInsertionEffect)(function publishCommittedRangeState(){ej.current={start:em??"",end:ef??"",controlledStartTime:t,controlledEndTime:a,min:d,max:u,step:eT,columnData:ev,activeField:eo,isOpen:en,onChange:l}});let eP=(0,s.useCallback)((e,t,a="start"===e?et.current:ea.current)=>{if(!a)return;let{current:r}=ej;a.value=t,a.setCustomValidity(k.G(t,r.min,r.max,r.step,r.columnData.disabledSlots)?"":"Enter an available time.")},[]);en&&eS&&el(!1);let eO=(0,s.useCallback)((e=et.current)=>{ej.current.isOpen&&(ej.current.isOpen=!1,el(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(ey(ej.current.start),eP("start",ej.current.start,e))},[ey,eP]),ew=(0,s.useCallback)((e=ea.current)=>{ej.current.isOpen&&(ej.current.isOpen=!1,el(!1)),(!e||e.isConnected||e.matches(":disabled")||e.readOnly)&&(eD(ej.current.end),eP("end",ej.current.end,e))},[eD,eP]),ez=g.L(et,eO),eF=g.L(ea,ew),eM=(0,s.useCallback)(()=>ez()||eF(),[ez,eF]),eN=V??("u"<typeof document?void 0:document),eA=`${J}-start`,eV=`${J}-end`,eU=t??i??"",eI=a??n??"",eW=y.m({identity:eA,root:eN,text:ek,acceptedValue:em??"",baseline:eU,min:d,max:u,step:eT,disabledSlots:ev.disabledSlots,disabled:w,readOnly:z}),eL=y.m({identity:eV,root:eN,text:eE,acceptedValue:ef??"",baseline:eI,min:d,max:u,step:eT,disabledSlots:ev.disabledSlots,disabled:w,readOnly:z}),{getMountedInput:e$}=eW,{getMountedInput:e_}=eL,{formResetRef:eG,settlePendingFormResets:eH,settleBeforeProposal:eB,beginOpening:eq,cancelOpening:eK,openingRequest:eJ}=R.h({chooserOpen:en&&!eS,unattachedTarget:eN?{root:eN,selector:`fieldset[data-ui-time-range-control=${CSS.escape(J)}]`}:void 0,getForm:()=>et.current?.form,descriptorResolution:"mounted",getControls:(e,t)=>{let a=e.flatMap(e=>"input"in e&&e.input?[e.input]:[]),resolveEndpoint=(e,r,s)=>{let i=a.find(t=>er.current.get(t)===e),n=t?b.L(t,"querySelector",[`input[data-ui-time-control=${CSS.escape(r)}]`]):null,l=s??i??(b.z(n,"input")?n:void 0);return l&&er.current.set(l,e),l};return[{input:resolveEndpoint("start",eA,et.current),defaultValue:eU},{input:resolveEndpoint("end",eV,ea.current),defaultValue:eI}]},onReset:e=>{let t=!1;for(let a of e)if("input"in a&&a.input){let e=er.current.get(a.input);if("start"===e){let e=eb()??"";ej.current.start=e,ey(e),eP("start",e,a.input),t=!0}else if("end"===e){let e=eg()??"";ej.current.end=e,eD(e),eP("end",e,a.input),t=!0}}t&&ej.current.isOpen&&(ej.current.isOpen=!1,el(!1))}});h.N({inputs:[et,ea],retention:"mounted",reconcile:([e,t])=>{eH({flushReactUpdates:!1}),e?.isConnected&&(e.matches(":disabled")||e.readOnly)&&eO(e),t?.isConnected&&(t.matches(":disabled")||t.readOnly)&&ew(t)}});let eQ=p.s(eW.controlRef,et,es),eZ=p.s(eL.controlRef,ea,ei),eX=p.s(eQ,eG),eY=p.s(eZ,eG),e0=p.s(X,eG);p.C(e,()=>X.current,[e]);let e1=(0,s.useCallback)((e,t)=>{let{current:a}=ej;if(!k.G(e,a.min,a.max,a.step,a.columnData.disabledSlots))return;let r=void 0===a.controlledStartTime?e:a.start;a.start=r,ey(r),eP("start",r,t),ep(e),a.onChange?.({startTime:e,endTime:a.end})},[eP,ep,ey]),e2=(0,s.useCallback)((e,t)=>{let{current:a}=ej;if(!k.G(e,a.min,a.max,a.step,a.columnData.disabledSlots))return;let r=void 0===a.controlledEndTime?e:a.end;a.end=r,eD(r),eP("end",r,t),eh(e),a.onChange?.({startTime:a.start,endTime:e})},[eP,eh,eD]),e9=(0,s.useCallback)((e,t)=>{let a=t.currentTarget,r=a.value;eB();let s="start"===e,i=e$(),n=e_();if(a!==(s?i:n)||!a.isConnected)return;let l=!i?.isConnected||i.matches(":disabled")||i.readOnly,o=!n?.isConnected||n.matches(":disabled")||n.readOnly,{current:d}=ej;if(l||o){l&&eO(i),o&&ew(n),(s?l:o)||eP(e,s?eC():eR(),a);return}k.G(r,d.min,d.max,d.step,d.columnData.disabledSlots)?s?e1(r,a):e2(r,a):(s?ey(d.start,r):eD(d.end,r),eP(e,r,a))},[eB,e$,e_,eO,ew,e1,e2,eC,eR,ey,eD,eP]),e3=(0,s.useCallback)(()=>{eH({flushReactUpdates:!1}),eK(),ej.current.isOpen=!1,el(!1)},[eH,eK]),e5=(0,s.useCallback)((e,t)=>{eH({flushReactUpdates:!1});let a="start"===e?et.current:ea.current;!ej.current.isOpen&&a===t&&t.matches(":focus")&&(ej.current.activeField=e,ed(e))},[eH]),e7=(0,s.useCallback)((e,t)=>{let a=t&&m.L(t,j);if(a?.kind==="ignored"||t?.key==="ArrowDown"&&a?.kind==="unbound")return;eH({flushReactUpdates:!1});let r="start"===e?et:ea,s=r.current;if(a?.kind==="unbound"||!s||t&&t.currentTarget!==s||eM())return;t?.preventDefault();let i=!!t||e!==ej.current.activeField||!ej.current.isOpen,n=eq(s);s.focus(),!n.isCurrent()||r.current!==s||eM()||(i?(eH({flushReactUpdates:!1}),n.commit()&&(eu.current=s,ej.current.activeField=e,ej.current.isOpen=!0,ed(e),el(!0))):e3())},[eH,eM,eq,e3]),e8=(0,s.useCallback)((e,t)=>{!eM()&&("start"===ej.current.activeField?e1(e):e2(e),t&&e3())},[e1,e2,eM,e3]),e4=eT%60!=0||!!(d?.split(":")[2]||u?.split(":")[2]),e6="^([01][0-9]|2[0-3]):[0-5][0-9](:[0-5][0-9])?$",te=e4?"HH:mm:ss":"HH:mm",tt="start"===eo?em:ef,ta=(0,s.useMemo)(()=>k.F(tt??"",ev),[tt,ev]),tr=(0,s.useCallback)(e=>{if(eB(),eM())return;let{current:t}=ej,a="start"===t.activeField?t.start:t.end,r=k.F(a,t.columnData);if(!r)return;let s={...r,...e},i=k.$(s,t.columnData,e);i&&e8(i,!1)},[eB,eM,e8]),ts=(0,s.useCallback)(()=>{if(eB(),eM())return;let{current:e}=ej,t="start"===e.activeField?e.start:e.end,a=k.F(t,e.columnData),r=a?k.$(a,e.columnData):null;r&&S.D(r)!==S.D(t)?e8(r,!0):e3()},[eB,eM,e8,e3]),ti=en&&!eS;return(0,r.jsxs)("fieldset",{ref:e0,id:Q,className:o.A("reset-WaNGnRk2DE",U),style:W,role:"group",disabled:w,"aria-label":_,"aria-labelledby":G,"aria-describedby":H,"data-disabled":w||void 0,"data-open":ti||void 0,"data-ui-time-range-control":J,children:[(0,r.jsxs)("div",{className:"row-DOuamSXUgU","data-part":"row",children:[(0,r.jsxs)("div",{ref:Y,className:T,"data-part":"start-field",children:[(0,r.jsx)("input",{ref:eX,"data-ui-time-control":eA,id:`${Q}-start`,type:"text",role:"combobox",defaultValue:eU,inputMode:"numeric",pattern:e6,placeholder:te,autoComplete:"off",spellCheck:!1,disabled:w,readOnly:z,required:F,name:M,className:o.A(x,I),onInput:e=>e9("start",e),onBlur:()=>{eH({flushReactUpdates:!1}),ey(ej.current.start),eP("start",ej.current.start)},onFocus:e=>e5("start",e.currentTarget),onKeyDown:e=>e7("start",e),"aria-label":q,"aria-invalid":B,"aria-describedby":H,"aria-haspopup":"dialog","aria-expanded":ti&&"start"===eo,"aria-controls":ti&&"start"===eo?Z:void 0}),eW.marker,(0,r.jsx)("button",{type:"button",className:v,"data-part":"trigger","aria-label":`Open ${q} options`,onClick:()=>e7("start"),disabled:w||z,tabIndex:-1,children:"▾"})]}),(0,r.jsx)("span",{className:"separator-Khr0ZKSieI","data-part":"separator","aria-hidden":"true",children:"–"}),(0,r.jsxs)("div",{ref:ee,className:T,"data-part":"end-field",children:[(0,r.jsx)("input",{ref:eY,"data-ui-time-control":eV,id:`${Q}-end`,type:"text",role:"combobox",defaultValue:eI,inputMode:"numeric",pattern:e6,placeholder:te,autoComplete:"off",spellCheck:!1,disabled:w,readOnly:z,required:F,name:N,className:o.A(x,I),onInput:e=>e9("end",e),onBlur:()=>{eH({flushReactUpdates:!1}),eD(ej.current.end),eP("end",ej.current.end)},onFocus:e=>e5("end",e.currentTarget),onKeyDown:e=>e7("end",e),"aria-label":K,"aria-invalid":B,"aria-describedby":H,"aria-haspopup":"dialog","aria-expanded":ti&&"end"===eo,"aria-controls":ti&&"end"===eo?Z:void 0}),eL.marker,(0,r.jsx)("button",{type:"button",className:v,"data-part":"trigger","aria-label":`Open ${K} options`,onClick:()=>e7("end"),disabled:w||z,tabIndex:-1,children:"▾"})]})]}),(0,r.jsxs)(D.P,{anchorRef:eu,fieldRef:"start"===eo?Y:ee,open:ti,onOpenChange:e3,id:Z,label:"Time options",labelLang:"en",description:$,className:"popup-Nuahz0xMyr",ownerClassName:U,portalTarget:L,initialFocusRef:ec,openingRequest:eJ,children:[(0,r.jsxs)("div",{className:"popupHeader-nHjDh3qbRD","data-part":"popup-header",children:[(0,r.jsx)("span",{"data-part":"popup-label",children:"start"===eo?"Select start time":"Select end time"}),(0,r.jsx)("span",{"data-part":"popup-value",children:tt||te})]}),(0,r.jsx)(C.z,{data:ev,selection:ta,onSelect:tr,onDone:ts,focusRef:ec})]})]})});var O={timeRangePicker:"timeRangePicker-cVPydAQcAj",sm:"sm-JGerQvoNtg",md:"md-b6A5ebRt5x",lg:"lg-SpJD0Zt_xe",fieldset:"fieldset-M7MkGxV7tk",fullWidth:"fullWidth-bwzcuoUNAu",error:"error-VpwpswTdI9",disabled:"disabled-Z0QaD_00st"};let w=d.R(function TimeRangePickerRender({ref:e,size:t="md",fullWidth:a=!1,className:i,style:n,"aria-invalid":l,...d}){let[m,p]=(0,s.useState)(null),b=u.n(m),f=o.A(O.timeRangePicker,O[t],c.J(l)&&O.error,a&&O.fullWidth,d.disabled&&O.disabled,i);return(0,r.jsx)("div",{ref:p,className:f,style:n,children:(0,r.jsx)(P,{ref:e,...d,popupPortalTarget:b??void 0,className:O.fieldset,"aria-invalid":l})})});var z={title:"Components/TimeRangePicker",component:w,tags:["autodocs"],argTypes:{hourCycle:{control:"radio",options:[12,24],description:"Hour display in the chooser"},size:{control:"select",options:["sm","md","lg"],description:"Size",table:{defaultValue:{summary:"md"}}},fullWidth:{control:"boolean",description:"Full width"},disabled:{control:"boolean",description:"Disabled"}}};let F={name:"Time range sizes",parameters:{controls:{disable:!0}},render:()=>(0,r.jsx)(i.J,{children:i.L.map(e=>(0,r.jsx)(i.R,{title:i.h(e),children:(0,r.jsx)(w,{fullWidth:!0,size:e,"aria-label":"Working hours",defaultStartTime:"09:00",defaultEndTime:"17:00"})},e))})},M={render:e=>(0,r.jsxs)("div",{children:[(0,r.jsx)(w,{...e}),(0,r.jsx)(l.E,{as:"p",size:"sm",children:"Focus either time field and press ↓ to open. Use ← and → to move between columns and Done. Use ↑ and ↓ to change a value. On Done, press Enter or Space to confirm."})]}),args:{"aria-label":"Working hours",defaultStartTime:"09:00",defaultEndTime:"17:00"}},N={render:()=>(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Availability",helper:()=>"Select your available hours.",control:({controlProps:e})=>(0,r.jsx)(w,{...e,defaultStartTime:"08:00",defaultEndTime:"12:00"})})},A={render:()=>(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Shift hours","aria-invalid":!0,statusTone:"error",status:()=>"End time must be after start time.",control:({controlProps:e})=>(0,r.jsx)(w,{...e,defaultStartTime:"17:00",defaultEndTime:"09:00"})})},V={args:{size:"sm","aria-label":"Time range (small)",defaultStartTime:"10:00",defaultEndTime:"11:00"}},U={args:{size:"lg","aria-label":"Time range (large)",defaultStartTime:"14:00",defaultEndTime:"18:00"}},I={args:{disabled:!0,"aria-label":"Time range (disabled)",defaultStartTime:"09:00",defaultEndTime:"17:00"}},W={args:{"aria-label":"Clip timing",defaultStartTime:"09:00:30",defaultEndTime:"09:10:30",step:30,popupDescription:()=>"The chooser scrolls in a short viewport; both endpoints remain independent."}},L={args:{"aria-label":"Locally themed hours",defaultStartTime:"09:00",defaultEndTime:"17:00",style:{"--ui-time-range-picker-selected-bg":"rgb(3, 63, 83)","--ui-time-range-picker-selected-color":"rgb(255, 255, 255)"}}};function ChooserValidationExample(){let[e,t]=(0,s.useState)({startTime:"09:00",endTime:"17:00"}),{startTime:a,endTime:i}=e,l=!!(a&&i&&i.padEnd(8,":00")<=a.padEnd(8,":00"));return(0,r.jsx)(n.z,{labelMode:"aria",title:()=>"Daytime availability",helper:()=>"Select the start and end of your daytime availability.","aria-invalid":l,statusTone:"error",status:l?()=>"End time must be after start time.":void 0,control:({controlProps:a})=>(0,r.jsx)(w,{...a,...e,min:"09:00",max:"17:00",step:1800,popupDescription:()=>"Choose an hour and minute for the active endpoint.",onChange:t})})}let $={render:()=>(0,r.jsx)(ChooserValidationExample,{})},_={name:"24-hour clock with unavailable slots",args:{"aria-label":"Shift hours",defaultStartTime:"11:30",defaultEndTime:"15:00",hourCycle:24,min:"09:00",max:"17:00",step:1800,isTimeDisabled:e=>e.startsWith("12:"),popupDescription:()=>"The noon hour is unavailable."}},G=["Showcase","Default","WithHelperText","ErrorState","Small","Large","Disabled","SecondsPrecision","InlineTokens","LiveChooserValidation","AvailableSlots"];F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    'aria-label': 'Time range (small)',
    defaultStartTime: '10:00',
    defaultEndTime: '11:00',
  },
}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Clip timing',
    defaultStartTime: '09:00:30',
    defaultEndTime: '09:10:30',
    step: 30,
    popupDescription: () => 'The chooser scrolls in a short viewport; both endpoints remain independent.',
  },
}`,...W.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Locally themed hours',
    defaultStartTime: '09:00',
    defaultEndTime: '17:00',
    style: {
      '--ui-time-range-picker-selected-bg': 'rgb(3, 63, 83)',
      '--ui-time-range-picker-selected-color': 'rgb(255, 255, 255)',
    },
  },
}`,...L.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <ChooserValidationExample />,
}`,...$.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: '24-hour clock with unavailable slots',
  args: {
    'aria-label': 'Shift hours',
    defaultStartTime: '11:30',
    defaultEndTime: '15:00',
    hourCycle: 24,
    min: '09:00',
    max: '17:00',
    step: 1800,
    isTimeDisabled: (time) => time.startsWith('12:'),
    popupDescription: () => 'The noon hour is unavailable.',
  },
}`,..._.parameters?.docs?.source}}}},"../ui-base/src/internal/dom/observeDomOwnership.ts"(e,t,a){var r=a("../ui-base/src/internal/dom/composedTree.ts");function walkPhysicalAncestry(e,t){let a=e;for(;a;){let e=r.m(a);t(a,e),a=e??r.M(a)}}function createDomOwnershipObserver(e){let t,a,r=new Map;return{update:function update(s,i=MutationObserver){if(a===i&&r.size===s.size){let e=r.entries();if(Array.from(s).every(([t,a])=>{let r=e.next().value;return r?.[0]===t&&r[1]===a}))return!1}t?.disconnect();let n=a===i&&t?t:new i(e);for(let[e,l]of(a=i,r=s,t=n,r))n.observe(e,l);return!0},disconnect:function disconnect(){t?.disconnect(),t=void 0,a=void 0,r=new Map}}}a.d(t,{},{I:walkPhysicalAncestry,g:createDomOwnershipObserver})}}]);