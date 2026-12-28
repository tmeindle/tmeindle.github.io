/*! LICENSE: components-Tag-stories-Tag-stories.83c991da.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([[48],{"./src/components/Tag/stories/Tag.stories.tsx"(e,a,s){s.r(a),s.d(a,{Danger:()=>v,DarkMode:()=>_,Default:()=>m,Info:()=>u,Large:()=>h,LightMode:()=>R,Medium:()=>f,Removable:()=>x,RemovableDanger:()=>T,Showcase:()=>l,Small:()=>b,Success:()=>g,Warning:()=>p,__namedExportsOrder:()=>j,default:()=>c});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("./stories/support/Examples.tsx"),n=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");function RemovableTagDemo({renderTag:e,renderRestore:a}){let[s,t]=(0,n.useState)("initial"),d=(0,n.useRef)(null);return(0,n.useLayoutEffect)(function focusReplacement(){"initial"!==s&&d.current?.querySelector("button")?.focus()},[s]),(0,o.jsx)("span",{ref:d,children:"removed"===s?a(()=>t("restored")):e(()=>t("removed"))})}var d=s("./src/components/Button/Button.tsx"),i=s("./src/components/Tag/Tag.tsx"),c={title:"Components/Tag",component:i.v,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","info","success","warning","danger"],description:"Color variant",table:{defaultValue:{summary:"default"}}},size:{control:"select",options:["sm","md","lg"],description:"Size of the tag",table:{defaultValue:{summary:"md"}}},children:{control:"text",description:"Tag label content"},removeLabel:{control:"text",description:"Accessible label for the remove button"}},args:{children:"Tag"}};let l={name:"Variants and sizes",parameters:{controls:{disable:!0}},render:()=>(0,o.jsx)(t.U,{label:"Tag comparison",rowHeading:"Variant",rows:["default","info","success","warning","danger"],columns:t.L,cell:(e,a)=>(0,o.jsx)(i.v,{variant:e,size:a,children:{default:"Design",info:"Research",success:"Approved",warning:"Needs review",danger:"Blocked"}[e]})})},m={args:{variant:"default",children:"Default"}},u={args:{variant:"info",children:"Info"}},g={args:{variant:"success",children:"Complete"}},p={args:{variant:"warning",children:"Pending"}},v={args:{variant:"danger",children:"Urgent"}},b={args:{size:"sm",children:"Small"}},f={args:{size:"md",children:"Medium"}},h={args:{size:"lg",children:"Large"}},x={args:{children:"Frontend",removeLabel:"Remove Frontend"},render:e=>(0,o.jsx)(RemovableTagDemo,{renderTag:a=>(0,o.jsx)(i.v,{...e,onSelect:void 0,selectionRole:void 0,onRemove:a,removeLabel:e.removeLabel??"Remove tag"}),renderRestore:e=>(0,o.jsx)(d.$,{onClick:e,children:"Restore tag"})})},T={...x,name:"Removable (danger)",args:{variant:"danger",children:"Urgent",removeLabel:"Remove Urgent"}},R={globals:{theme:"light"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},_={globals:{theme:"dark"},decorators:[e=>(0,o.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,o.jsx)(e,{})})]},j=["Showcase","Default","Info","Success","Warning","Danger","Small","Medium","Large","Removable","RemovableDanger","LightMode","DarkMode"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Variants and sizes',
  parameters: { controls: { disable: true } },
  render: () => (
    <ExampleMatrix
      label="Tag comparison"
      rowHeading="Variant"
      rows={['default', 'info', 'success', 'warning', 'danger'] as const}
      columns={sizes}
      cell={(variant, size) => (
        <Tag variant={variant} size={size}>
          {
            { default: 'Design', info: 'Research', success: 'Approved', warning: 'Needs review', danger: 'Blocked' }[
              variant
            ]
          }
        </Tag>
      )}
    />
  ),
}`,...l.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    children: 'Default',
  },
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'info',
    children: 'Info',
  },
}`,...u.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'success',
    children: 'Complete',
  },
}`,...g.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'warning',
    children: 'Pending',
  },
}`,...p.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'danger',
    children: 'Urgent',
  },
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    children: 'Small',
  },
}`,...b.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md',
    children: 'Medium',
  },
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    children: 'Large',
  },
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Frontend',
    removeLabel: 'Remove Frontend',
  },
  render: (args) => (
    <RemovableTagDemo
      renderTag={(remove) => (
        <Tag
          {...args}
          onSelect={undefined}
          selectionRole={undefined}
          onRemove={remove}
          removeLabel={args.removeLabel ?? 'Remove tag'}
        />
      )}
      renderRestore={(restore) => <Button onClick={restore}>Restore tag</Button>}
    />
  ),
}`,...x.parameters?.docs?.source},description:{story:"Tag with a dismiss button. The remove button has its own accessible label.",...x.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...Removable,
  name: 'Removable (danger)',
  args: {
    variant: 'danger',
    children: 'Urgent',
    removeLabel: 'Remove Urgent',
  },
}`,...T.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,s,o="";if("string"==typeof e||"number"==typeof e)o+=e;else if("object"==typeof e)if(Array.isArray(e)){var t=e.length;for(a=0;a<t;a++)e[a]&&(s=r(e[a]))&&(o&&(o+=" "),o+=s)}else for(s in e)e[s]&&(o&&(o+=" "),o+=s);return o}a.A=function clsx(){for(var e,a,s=0,o="",t=arguments.length;s<t;s++)(e=arguments[s])&&(a=r(e))&&(o&&(o+=" "),o+=a);return o}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,s){var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),t=Symbol.for("react.element"),n=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,i=o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,s){var o,n={},l=null,m=null;for(o in void 0!==s&&(l=""+s),void 0!==a.key&&(l=""+a.key),void 0!==a.ref&&(m=a.ref),a)d.call(a,o)&&!c.hasOwnProperty(o)&&(n[o]=a[o]);if(e&&e.defaultProps)for(o in a=e.defaultProps)void 0===n[o]&&(n[o]=a[o]);return{$$typeof:t,type:e,key:l,ref:m,props:n,_owner:i.current}}a.Fragment=n,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/components/BaseTag/BaseTag.tsx"(e,a,s){s.d(a,{e:()=>p});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),d=s("../ui-base/src/utilities/forwardRef/index.ts"),i=s("../ui-base/src/utilities/inertProps/index.ts"),c=s("../ui-base/src/components/BaseTagGroup/internal/TagGroupContext.ts"),l=s("../ui-base/src/internal/react/useCommittedRef.ts"),m=s("../ui-base/src/internal/dom/resolveKeyboardCommand.ts"),u=s("../ui-base/src/internal/dom/composedTree.ts"),g=s("../ui-base/src/internal/dom/focusability.ts");function ownsClick(e,a){for(let s of a.composedPath()){if(s===e)return!0;if(u.R(s)&&u.L(s,"matches",["[data-tag-selectable], [data-tag-remove], [data-tag-group]"]))break}return!1}function useTagSelection(e){let a=l.R(e);return{selectionProps:{onClick:(0,t.useCallback)(e=>{let{isDisabled:s,onSelect:o}=a.current,t=e.nativeEvent??e;!e.defaultPrevented&&!t.defaultPrevented&&!s&&"true"!==e.currentTarget.getAttribute("aria-disabled")&&g.K(e.currentTarget)&&u.R(e.target)&&u.W(e.currentTarget,e.target)&&ownsClick(e.currentTarget,t)&&o?.(e)},[a]),onKeyDown:(0,t.useCallback)(e=>{let{isDisabled:s,onSelect:o}=a.current;e.target===e.currentTarget&&!s&&"true"!==e.currentTarget.getAttribute("aria-disabled")&&g.K(e.currentTarget)&&"command"===m.L(e,m.j).kind&&(e.preventDefault(),e.repeat||o?.(e))},[a])}}}let p=d.R(function BaseTagRender({ref:e,children:a,className:s,id:d,style:l,value:m,isSelected:u,isDisabled:g,onSelect:p,tabIndex:v,selectionRole:b,onRemove:f,removeLabel:h,"aria-label":x,"aria-hidden":T}){let R,_=n.A("reset-j1M6l0sf9i",s),j=(0,t.useContext)(c.t),S=null!=b||null!=p,[y,k]=(0,t.useState)(!1),w=(0,t.useCallback)(e=>{e&&k(e.closest("[data-tag-group]")?.getAttribute("role")!=="grid")},[]),C="gridcell"===b||null!=f&&(S||j&&!y),L=C&&S,{selectionProps:D}=useTagSelection({isDisabled:g,onSelect:p});return C?R="row":S?R="option":x&&(R=f?"group":"img"),(0,o.jsxs)("span",{ref:e,id:d,className:_,style:l,"aria-label":x,"aria-hidden":T,...i.D(!0===T||"true"===T),"data-tag":"",role:R,"aria-selected":S?u??!1:void 0,"aria-disabled":!!g&&"option"===R||void 0,"data-tag-disabled":g?"":void 0,tabIndex:S&&!C?v??-1:void 0,"data-tag-selectable":S&&!C?"":void 0,...S&&!C?D:{},children:[(0,o.jsx)("span",{className:"label-f3mBYzT2S0",role:C?L?"gridcell":"rowheader":void 0,"aria-label":C?x:void 0,"aria-selected":L?u??!1:void 0,tabIndex:L?v??-1:void 0,"data-tag-selectable":L?"":void 0,...L?D:{},children:a}),null!=f?(0,o.jsx)("span",{role:C?"gridcell":void 0,children:(0,o.jsx)("button",{ref:j&&!S?w:void 0,type:"button",className:"removeButton-sbjs5Lhzaw",disabled:g,"data-tag-remove":"",onClick:e=>{e.stopPropagation(),f()},"aria-label":h,children:"×"})}):null]})})},"../ui-base/src/components/BaseTagGroup/internal/TagGroupContext.ts"(e,a,s){function getTagGroupRole(e,a){return e?a?"grid":"listbox":a?"toolbar":"group"}let o=(0,s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js").createContext)(!1);s.d(a,{},{G:getTagGroupRole,t:o})},"../ui-base/src/utilities/inertProps/index.ts"(e,a,s){let o=parseInt(s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js").version.split(".")[0],10)>=19||"";function inertProps(e){return e?{inert:o}:{}}s.d(a,{},{D:inertProps})},"./src/components/Tag/Tag.tsx"(e,a,s){s.d(a,{v:()=>c});var o=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),t=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=s("../ui-base/src/utilities/forwardRef/index.ts"),d=s("../ui-base/src/components/BaseTag/BaseTag.tsx"),i={tag:"tag-IWbezHGokQ",sm:"sm-rBmqOH2uAS",md:"md-gxvg7bzjvu",lg:"lg-kL1AZpUpPA",default:"default-a1wOUZpmME",info:"info-taFEAQrxsM",success:"success-TVAb7w21CX",warning:"warning-SEyT3EyCI4",danger:"danger-RA5oqMGjvm",selected:"selected-E30DD_ZmkE"};let c=n.R(function TagRender({ref:e,variant:a="default",size:s="md",className:n,isSelected:c,...l}){let m=t.A(i.tag,i[a],i[s],c&&i.selected,n);return(0,o.jsx)(d.e,{ref:e,...l,isSelected:c,className:m})})}}]);