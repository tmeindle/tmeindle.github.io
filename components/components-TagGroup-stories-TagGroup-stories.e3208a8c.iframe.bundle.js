/*! LICENSE: components-TagGroup-stories-TagGroup-stories.e3208a8c.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["m"],{"./src/components/TagGroup/stories/TagGroup.stories.tsx"(e,a,t){t.r(a);var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),n=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=t("./stories/support/Examples.tsx"),l=t("./src/components/Button/Button.tsx"),i=t("./src/components/Tag/Tag.tsx"),c=t("./src/components/TagGroup/TagGroup.tsx");a.default={title:"Components/TagGroup",component:c.C,tags:["autodocs"],argTypes:{"aria-label":{control:"text",description:"Selectable groups require aria-label or aria-labelledby."},gap:{control:"select",options:["sm","md","lg"],description:"Gap between tags",table:{defaultValue:{summary:"md"}}}}};let d={name:"Selecting and removing tags",render:e=>(0,s.jsxs)(o.J,{children:[(0,s.jsx)(o.R,{title:"Choose one",children:(0,s.jsx)(SingleSelectTemplate,{...e,"aria-label":"Choose one filter"})}),(0,s.jsx)(o.R,{title:"Choose several",children:(0,s.jsx)(MultiSelectVariantsTemplate,{...e,"aria-label":"Choose multiple filters"})}),(0,s.jsx)(o.R,{title:"Remove tags",children:(0,s.jsx)(RemovableTemplate,{...e,"aria-label":"Active filters"})})]})},u={args:{"aria-label":"Categories",gap:"md",children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i.v,{children:"Frontend"}),(0,s.jsx)(i.v,{children:"Backend"}),(0,s.jsx)(i.v,{children:"Design"})]})}},m={args:{"aria-label":"Status tags"},render:e=>(0,s.jsxs)(c.C,{...e,children:[(0,s.jsx)(i.v,{variant:"default",children:"Default"}),(0,s.jsx)(i.v,{variant:"info",children:"Info"}),(0,s.jsx)(i.v,{variant:"success",children:"Success"}),(0,s.jsx)(i.v,{variant:"warning",children:"Warning"}),(0,s.jsx)(i.v,{variant:"danger",children:"Danger"})]})};function RemovableTemplate(e){let[a,t]=(0,n.useState)(["Frontend","Backend","Design","Infrastructure"]);return(0,s.jsx)(c.C,{...e,"aria-label":"Active filters",children:a.map(e=>(0,s.jsx)(i.v,{onRemove:()=>t(a=>a.filter(a=>a!==e)),removeLabel:`Remove ${e}`,children:e},e))})}let p={render:e=>(0,s.jsx)(RemovableTemplate,{...e})};function RemovableChoice(e){let[a,t]=(0,n.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(c.C,{...e,"aria-label":"Filters",selectionMode:"single",defaultSelectedKeys:new Set(["design"]),children:a&&(0,s.jsx)(i.v,{value:"design",onRemove:()=>t(!1),removeLabel:"Remove Design",children:"Design"})}),(0,s.jsx)(l.$,{onPress:()=>t(!0),children:"Restore Design"})]})}let g={render:e=>(0,s.jsx)(RemovableChoice,{...e})};function RemovableDangerTemplate(e){let[a,t]=(0,n.useState)(["Alpha","Beta","Gamma"]);return(0,s.jsx)(c.C,{...e,"aria-label":"Danger tags",children:a.map(e=>(0,s.jsx)(i.v,{variant:"danger",onRemove:()=>t(a=>a.filter(a=>a!==e)),removeLabel:`Remove ${e}`,children:e},e))})}let v={name:"Removable (danger)",render:e=>(0,s.jsx)(RemovableDangerTemplate,{...e})};function SingleSelectTemplate(e){let[a,t]=(0,n.useState)(new Set);return(0,s.jsxs)(c.C,{...e,"aria-label":"Priority",selectionMode:"single",selectedKeys:a,onSelectionChange:t,children:[(0,s.jsx)(i.v,{value:"low",children:"Low"}),(0,s.jsx)(i.v,{value:"medium",children:"Medium"}),(0,s.jsx)(i.v,{value:"high",children:"High"}),(0,s.jsx)(i.v,{value:"critical",children:"Critical"})]})}let f={render:e=>(0,s.jsx)(SingleSelectTemplate,{...e})};function MultiSelectTemplate(e){let[a,t]=(0,n.useState)(new Set(["frontend"]));return(0,s.jsxs)(c.C,{...e,"aria-label":"Categories",selectionMode:"multiple",selectedKeys:a,onSelectionChange:t,children:[(0,s.jsx)(i.v,{value:"frontend",children:"Frontend"}),(0,s.jsx)(i.v,{value:"backend",children:"Backend"}),(0,s.jsx)(i.v,{value:"design",children:"Design"}),(0,s.jsx)(i.v,{value:"infrastructure",children:"Infrastructure"}),(0,s.jsx)(i.v,{value:"mobile",children:"Mobile"})]})}let h={render:e=>(0,s.jsx)(MultiSelectTemplate,{...e})};function MultiSelectVariantsTemplate(e){let[a,t]=(0,n.useState)(new Set(["info"]));return(0,s.jsxs)(c.C,{...e,"aria-label":"Type",selectionMode:"multiple",selectedKeys:a,onSelectionChange:t,children:[(0,s.jsx)(i.v,{value:"default",variant:"default",children:"Default"}),(0,s.jsx)(i.v,{value:"info",variant:"info",children:"Info"}),(0,s.jsx)(i.v,{value:"success",variant:"success",children:"Success"}),(0,s.jsx)(i.v,{value:"warning",variant:"warning",children:"Warning"}),(0,s.jsx)(i.v,{value:"danger",variant:"danger",children:"Danger"})]})}let x={name:"Multi-select (variants)",render:e=>(0,s.jsx)(MultiSelectVariantsTemplate,{...e})},b={args:u.args,globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},S={args:u.args,globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Selecting and removing tags',
  render: (args) => (
    <ExampleGrid>
      <Example title="Choose one">
        <SingleSelectTemplate {...args} aria-label="Choose one filter" />
      </Example>
      <Example title="Choose several">
        <MultiSelectVariantsTemplate {...args} aria-label="Choose multiple filters" />
      </Example>
      <Example title="Remove tags">
        <RemovableTemplate {...args} aria-label="Active filters" />
      </Example>
    </ExampleGrid>
  ),
}`,...d.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Categories',
    gap: 'md',
    children: (
      <>
        <Tag>Frontend</Tag>
        <Tag>Backend</Tag>
        <Tag>Design</Tag>
      </>
    ),
  },
}`,...u.parameters?.docs?.source},description:{story:"Static category labels use group semantics and do not add a Tab stop.",...u.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Status tags',
  },
  render: (args) => (
    <TagGroup {...args}>
      <Tag variant="default">Default</Tag>
      <Tag variant="info">Info</Tag>
      <Tag variant="success">Success</Tag>
      <Tag variant="warning">Warning</Tag>
      <Tag variant="danger">Danger</Tag>
    </TagGroup>
  ),
}`,...m.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => <RemovableTemplate {...args} />,
}`,...p.parameters?.docs?.source},description:{story:`Keyboard: Tab into a tag's remove button, then use Arrow keys to move
between buttons, and Enter / Space to remove. When a tag is
removed, focus automatically advances to the next tag (or leaves the
group when the last tag is removed).`,...p.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{ render: (args) => <RemovableChoice {...args} /> }",...g.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Removable (danger)',
  render: (args) => <RemovableDangerTemplate {...args} />,
}`,...v.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => <SingleSelectTemplate {...args} />,
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => <MultiSelectTemplate {...args} />,
}`,...h.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Multi-select (variants)',
  render: (args) => <MultiSelectVariantsTemplate {...args} />,
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},t.d(a,{},{DarkMode:S,Default:u,LightMode:b,MultiSelect:h,MultiSelectVariants:x,Removable:p,RemovableDanger:v,RemovableSelection:g,Showcase:d,SingleSelect:f,Variants:m,__namedExportsOrder:["Showcase","Default","Variants","Removable","RemovableSelection","RemovableDanger","SingleSelect","MultiSelect","MultiSelectVariants","LightMode","DarkMode"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var n=e.length;for(a=0;a<n;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",n=arguments.length;t<n;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=Symbol.for("react.element"),o=Symbol.for("react.fragment"),l=Object.prototype.hasOwnProperty,i=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,o={},d=null,u=null;for(s in void 0!==t&&(d=""+t),void 0!==a.key&&(d=""+a.key),void 0!==a.ref&&(u=a.ref),a)l.call(a,s)&&!c.hasOwnProperty(s)&&(o[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===o[s]&&(o[s]=a[s]);return{$$typeof:n,type:e,key:d,ref:u,props:o,_owner:i.current}}a.Fragment=o,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/hooks/useControlledValue/useControlledValue.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=t("../ui-base/src/internal/react/useCommittedRef.ts");function useControlledValue(e){let{value:a,defaultValue:t}=e,o=(0,s.useRef)(void 0!==a);(0,s.useLayoutEffect)(function warnOnControlledToUncontrolledTransition(){o.current=void 0!==a});let l=n.R(e),[i,c]=(0,s.useState)(()=>t),d=(0,s.useRef)(t);return{value:void 0!==a?a:i,onChange:(0,s.useCallback)(e=>{let a="function"==typeof e?e(void 0!==l.current.value?l.current.value:d.current):e;void 0===l.current.value&&(d.current=a,c(()=>a)),l.current.isDisabled||l.current.onChange?.(a)},[l]),reset:(0,s.useCallback)(e=>{let a=l.current;if(void 0!==a.value)return a.value;let t=e?e(d.current,a.defaultValue):a.defaultValue;return d.current=t,c(()=>t),t},[l])}}t.d(a,{},{j:useControlledValue})},"../ui-base/src/internal/collections/orderedDestination.ts"(e,a,t){function resolveOrderedMovement(e,a,t=!1){if("Home"===e)return"first";if("End"===e)return"last";if("vertical"===a){if("ArrowUp"===e)return"previous";if("ArrowDown"===e)return"next"}else{if("ArrowLeft"===e)return t?"next":"previous";if("ArrowRight"===e)return t?"previous":"next"}}function resolveOrderedDestination(e,a,t,s){if(0===e)return -1;if("first"===t)return 0;if("last"===t)return e-1;if(a<0||a>=e)return"next"===t?0:e-1;let n=a+("next"===t?1:-1);return s?(n+e)%e:Math.min(Math.max(n,0),e-1)}t.d(a,{},{Q:resolveOrderedDestination,b:resolveOrderedMovement})},"../ui-base/src/utilities/inertProps/index.ts"(e,a,t){let s=parseInt(t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js").version.split(".")[0],10)>=19||"";function inertProps(e){return e?{inert:s}:{}}t.d(a,{},{D:inertProps})}}]);