/*! LICENSE: components-EmptyState-EmptyState-stories.c3e9af1b.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["bd"],{"./src/components/EmptyState/EmptyState.stories.tsx"(e,t,s){s.r(t);var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=s("./.storybook/Examples.tsx"),n=s("./src/components/Button/Button.tsx"),o=s("./src/components/EmptyState/EmptyState.tsx");t.default={title:"Components/EmptyState",component:o.p,tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Size of the empty state layout",table:{defaultValue:{summary:"md"}}}}};let l={name:"Empty state sizes",parameters:{controls:{disable:!0}},render:()=>(0,a.jsx)(i.J,{children:i.L.map(e=>(0,a.jsx)(i.R,{title:i.h(e),children:(0,a.jsx)(o.p,{size:e,"aria-label":"No matching orders",heading:()=>(0,a.jsx)("h4",{children:"No matching orders"}),description:()=>(0,a.jsxs)(a.Fragment,{children:["Choose a wider ",(0,a.jsx)("strong",{children:"date range"})," and try again."]})})},e))})},d={args:{illustration:()=>(0,a.jsx)("span",{"aria-hidden":"true",style:{fontSize:"3rem"},children:"📭"}),heading:()=>(0,a.jsx)("h2",{children:"No results found"}),description:()=>(0,a.jsx)("p",{children:"Try adjusting your search or filter criteria."}),action:()=>(0,a.jsx)("button",{type:"button",children:"Clear filters"}),"aria-label":"No results"}},c={args:{size:"sm",heading:()=>(0,a.jsx)("h3",{children:"No data"}),description:()=>(0,a.jsx)("p",{children:"Nothing to display."}),"aria-label":"No data"}},p={args:{size:"lg",illustration:()=>(0,a.jsxs)("svg",{"aria-hidden":"true",width:"96",height:"96",viewBox:"0 0 96 96",fill:"none",children:[(0,a.jsx)("circle",{cx:"48",cy:"48",r:"44",stroke:"currentColor",strokeWidth:"2"}),(0,a.jsx)("path",{d:"M30 60 Q48 48 66 60",stroke:"currentColor",strokeWidth:"2",fill:"none"}),(0,a.jsx)("circle",{cx:"34",cy:"38",r:"4",fill:"currentColor"}),(0,a.jsx)("circle",{cx:"62",cy:"38",r:"4",fill:"currentColor"})]}),heading:()=>(0,a.jsx)("h2",{children:"Welcome!"}),description:()=>(0,a.jsx)("p",{children:"Get started by creating your first project."}),action:()=>(0,a.jsx)("button",{type:"button",children:"Create project"}),"aria-label":"Welcome"}},m={name:"Heading + Action only",args:{heading:()=>(0,a.jsx)("h2",{children:"No items yet"}),action:()=>(0,a.jsx)("button",{type:"button",children:"Add item"}),"aria-label":"No items"}},u={args:{heading:()=>(0,a.jsx)("h2",{children:"No project yet"}),description:()=>(0,a.jsx)("p",{children:"Create a project or import one to get started."}),action:()=>(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n.$,{type:"button",children:"Create a project"}),(0,a.jsx)(n.$,{type:"button",color:"secondary",variant:"outline",children:"Import project"})]}),"aria-label":"Projects"}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Empty state sizes',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      {sizes.map(size => <Example key={size} title={exampleLabel(size)}>\r
          <EmptyState size={size} aria-label="No matching orders" heading={() => <h4>No matching orders</h4>} description={() => <>\r
                Choose a wider <strong>date range</strong> and try again.\r
              </>} />\r
        </Example>)}\r
    </ExampleGrid>
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    illustration: () => <span aria-hidden="true" style={{
      fontSize: '3rem'
    }}>\r
        📭\r
      </span>,
    heading: () => <h2>No results found</h2>,
    description: () => <p>Try adjusting your search or filter criteria.</p>,
    action: () => <button type="button">Clear filters</button>,
    'aria-label': 'No results'
  }
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm',
    heading: () => <h3>No data</h3>,
    description: () => <p>Nothing to display.</p>,
    'aria-label': 'No data'
  }
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    illustration: () => <svg aria-hidden="true" width="96" height="96" viewBox="0 0 96 96" fill="none">\r
        <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="2" />\r
        <path d="M30 60 Q48 48 66 60" stroke="currentColor" strokeWidth="2" fill="none" />\r
        <circle cx="34" cy="38" r="4" fill="currentColor" />\r
        <circle cx="62" cy="38" r="4" fill="currentColor" />\r
      </svg>,
    heading: () => <h2>Welcome!</h2>,
    description: () => <p>Get started by creating your first project.</p>,
    action: () => <button type="button">Create project</button>,
    'aria-label': 'Welcome'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Heading + Action only',
  args: {
    heading: () => <h2>No items yet</h2>,
    action: () => <button type="button">Add item</button>,
    'aria-label': 'No items'
  }
}`,...m.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    heading: () => <h2>No project yet</h2>,
    description: () => <p>Create a project or import one to get started.</p>,
    action: () => <>\r
        <Button type="button">Create a project</Button>\r
        <Button type="button" color="secondary" variant="outline">\r
          Import project\r
        </Button>\r
      </>,
    'aria-label': 'Projects'
  }
}`,...u.parameters?.docs?.source}}},s.d(t,{},{Default:d,HeadingAndAction:m,Large:p,MultipleActions:u,Showcase:l,Small:c,__namedExportsOrder:["Showcase","Default","Small","Large","HeadingAndAction","MultipleActions"]})},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,t){function r(e){var t,s,a="";if("string"==typeof e||"number"==typeof e)a+=e;else if("object"==typeof e)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(s=r(e[t]))&&(a&&(a+=" "),a+=s)}else for(s in e)e[s]&&(a&&(a+=" "),a+=s);return a}t.A=function clsx(){for(var e,t,s=0,a="",i=arguments.length;s<i;s++)(e=arguments[s])&&(t=r(e))&&(a&&(a+=" "),a+=t);return a}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,t,s){var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=Symbol.for("react.element"),n=Symbol.for("react.fragment"),o=Object.prototype.hasOwnProperty,l=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,d={key:!0,ref:!0,__self:!0,__source:!0};function q(e,t,s){var a,n={},c=null,p=null;for(a in void 0!==s&&(c=""+s),void 0!==t.key&&(c=""+t.key),void 0!==t.ref&&(p=t.ref),t)o.call(t,a)&&!d.hasOwnProperty(a)&&(n[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps)void 0===n[a]&&(n[a]=t[a]);return{$$typeof:i,type:e,key:c,ref:p,props:n,_owner:l.current}}t.Fragment=n,t.jsx=q,t.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,t,s){e.exports=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"./src/components/EmptyState/EmptyState.tsx"(e,t,s){s.d(t,{p:()=>d});var a=s("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),i=s("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=s("../ui-base/src/utilities/forwardRef/index.ts");let o=n.R(function BaseEmptyStateRender({ref:e,illustration:t,heading:s,description:n,action:o,className:l,illustrationClassName:d,headingClassName:c,descriptionClassName:p,actionClassName:m,id:u,style:y,"aria-label":h,"aria-labelledby":g}){let f=t?.(),b=s?.(),x=n?.(),j=o?.();return(0,a.jsxs)("section",{ref:e,id:u,className:i.A("reset-ZnZtrh9Khm",l),style:y,role:"status","aria-label":h,"aria-labelledby":g,children:[hasSlotContent(f)?(0,a.jsx)("div",{className:i.A("illustration-C7NQJyZRVd",d),children:f}):null,hasSlotContent(b)?(0,a.jsx)("div",{className:i.A("heading-JhzNEgo77X",c),children:b}):null,hasSlotContent(x)?(0,a.jsx)("div",{className:i.A("description-euYWLmgyG4",p),children:x}):null,hasSlotContent(j)?(0,a.jsx)("div",{className:i.A("action-r1juy9BeJZ",m),children:j}):null]})});function hasSlotContent(e){return null!=e&&"boolean"!=typeof e&&""!==e}o.__docgenInfo={description:`Unstyled empty-state primitive.

Renders a \`<section>\` element intended for zero-data / no-result displays.
Slots: illustration, heading, description, action — all render functions
following the library's slot convention.

The component exposes polite, atomic status semantics without moving focus.
Keep the status container mounted before updating its message for live updates;
initial-mount speech delivery depends on the browser and assistive technology.

@see ./docs/adr/018-emptystate.md
@see ../../../../ui-components/src/accessibility/Announcements.stories.tsx
@see ../../../accessibility-testing.md`,methods:[],displayName:"BaseEmptyState",props:{illustration:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Illustration above the heading. Direct null/undefined/boolean/empty-string results omit the slot wrapper."},heading:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Heading content; direct empty results omit its wrapper. Callers choose semantic heading markup."},description:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Description below the heading; direct empty results omit its wrapper."},action:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Recovery buttons/links below the description; direct empty results omit its wrapper."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},illustrationClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the illustration wrapper."},headingClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the heading wrapper."},descriptionClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the description wrapper."},actionClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the action wrapper."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root element."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the empty state region."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of element labelling the empty state region."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}};var l={emptyState:"emptyState-BwXf8pGx9F",illustration:"illustration-LrQvHmdfzz",action:"action-FBSvDsLmXk",heading:"heading-V3Y07EoOo5",description:"description-CeSZWgwXc4",sm:"sm-E4plEnZjcW",lg:"lg-W9D3iCKJmU"};let d=n.R(function EmptyStateRender({ref:e,size:t="md",className:s,illustrationClassName:n,headingClassName:d,descriptionClassName:c,actionClassName:p,...m}){let u=i.A(l.emptyState,"md"!==t&&l[t],s);return(0,a.jsx)(o,{ref:e,...m,className:u,illustrationClassName:i.A(l.illustration,n),headingClassName:i.A(l.heading,d),descriptionClassName:i.A(l.description,c),actionClassName:i.A(l.action,p)})});d.__docgenInfo={description:`Styled empty-state component for zero-data / no-result displays.

Provides an illustration + heading + description + CTA layout with
size variants. ARIA logic lives in BaseEmptyState.`,methods:[],displayName:"EmptyState",props:{illustration:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Illustration above the heading. Direct null/undefined/boolean/empty-string results omit the slot wrapper."},heading:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Heading content; direct empty results omit its wrapper. Callers choose semantic heading markup."},description:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Description below the heading; direct empty results omit its wrapper."},action:{required:!1,tsType:{name:"signature",type:"function",raw:"() => ReactNode",signature:{arguments:[],return:{name:"ReactNode"}}},description:"Recovery buttons/links below the description; direct empty results omit its wrapper."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},illustrationClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the illustration wrapper."},headingClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the heading wrapper."},descriptionClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the description wrapper."},actionClassName:{required:!1,tsType:{name:"string"},description:"CSS class applied to the action wrapper."},id:{required:!1,tsType:{name:"string"},description:"HTML `id` attribute."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles applied to the root element."},"aria-label":{required:!1,tsType:{name:"string"},description:"Accessible label for the empty state region."},"aria-labelledby":{required:!1,tsType:{name:"string"},description:"ID of element labelling the empty state region."},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Size of the empty state layout. @default 'md'",defaultValue:{value:"'md'",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}}}}}]);