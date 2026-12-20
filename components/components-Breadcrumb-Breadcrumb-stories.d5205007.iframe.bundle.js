/*! LICENSE: components-Breadcrumb-Breadcrumb-stories.d5205007.iframe.bundle.js.LICENSE.txt */
"use strict";(globalThis.rspackChunkui_components||=[]).push([["h"],{"./.storybook/Examples.module.scss"(e,a){a.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/components/Breadcrumb/Breadcrumb.stories.tsx"(e,a,t){t.r(a),t.d(a,{CssDirection:()=>v,DarkMode:()=>w,Default:()=>h,LightMode:()=>k,LongTrail:()=>f,NativeTabOrder:()=>y,Showcase:()=>b,SingleItem:()=>x,Sizes:()=>g,TokenOverrides:()=>j,__namedExportsOrder:()=>_,default:()=>u});var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("./.storybook/Examples.tsx"),i=t("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n={list:"list-cS2MPEQcoM",item:"item-KwS2McCdec",separator:"separator-mkGGR0FVuO",link:"link-lWFePeqw4Y"},l=t("../ui-base/src/utilities/forwardRef/index.ts");function DefaultLink({href:e,children:a,className:t,"aria-current":o}){return(0,s.jsx)("a",{href:e,className:t,"aria-current":o,children:a})}let m=l.R(function BaseBreadcrumbRender({ref:e,items:a,"aria-label":t="Breadcrumb",separator:o=()=>"/",linkComponent:l=DefaultLink,className:m,itemClassName:c}){let d=a.findIndex(e=>!0===e.current);return(0,s.jsx)("nav",{ref:e,"aria-label":t,className:i.A(n.nav,m),children:(0,s.jsx)("ol",{className:n.list,children:a.map((e,t)=>{let m=t===a.length-1,p=d>=0?t===d:!1!==e.current&&m;return(0,s.jsxs)("li",{className:i.A(n.item,c),children:[(0,s.jsx)(l,{href:e.href,className:n.link,"aria-current":p?"page":void 0,children:e.label()}),!m&&(0,s.jsx)("span",{className:n.separator,"aria-hidden":"true",children:o()})]},e.name)})})})});m.__docgenInfo={description:`Unstyled, accessible breadcrumb primitive.

Implements the [WAI-ARIA Breadcrumb Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).

Renders a \`<nav>\` landmark containing an ordered list of links.
The first explicitly current item receives \`aria-current="page"\`. Otherwise the last
item receives it unless that item has \`current: false\`.

@example
\`\`\`tsx
<BaseBreadcrumb items={[
  { name: 'home', label: () => 'Home', href: '/' },
  { name: 'products', label: () => 'Products', href: '/products' },
  { name: 'widget', label: () => 'Widget', href: '/products/widget' },
]} />
\`\`\``,methods:[],displayName:"BaseBreadcrumb",props:{"aria-label":{defaultValue:{value:"'Breadcrumb'",computed:!1},required:!1},separator:{defaultValue:{value:"() => '/'",computed:!1},required:!1},linkComponent:{defaultValue:{value:`function DefaultLink({ href, children, className, 'aria-current': ariaCurrent }: BreadcrumbLinkProps) {
  return (
    <a href={href} className={className} aria-current={ariaCurrent}>
      {children}
    </a>
  );
}`,computed:!1},required:!1}}};var c={nav:"nav-wN8mRZ_oxE",item:"item-bI7RXwswEv",separatorIcon:"separatorIcon-FCXQOjNZFw",separatorArtwork:"separatorArtwork-MAfYfF5JN4","size-sm":"size-sm-SVIG5kuL1o",sizeSm:"size-sm-SVIG5kuL1o","size-md":"size-md-JryW2UAyzE",sizeMd:"size-md-JryW2UAyzE","size-lg":"size-lg-DatVkGdujg",sizeLg:"size-lg-DatVkGdujg"};function ChevronSeparator(){return(0,s.jsx)("span",{className:c.separatorIcon,children:(0,s.jsxs)("svg",{viewBox:"0 0 32 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",className:c.separatorArtwork,children:[(0,s.jsx)("path",{d:"M6 4l4 4-4 4"}),(0,s.jsx)("path",{d:"M26 4l-4 4 4 4"})]})})}let d=l.R(function BreadcrumbRender({ref:e,size:a="md",className:t,separator:o=()=>(0,s.jsx)(ChevronSeparator,{}),...n}){let l=i.A(c.nav,c[`size-${a}`],t);return(0,s.jsx)(m,{...n,ref:e,separator:o,className:l,itemClassName:c.item})});d.__docgenInfo={description:`Styled breadcrumb component.

Wraps \`BaseBreadcrumb\` with size styles and a chevron separator.

@example
\`\`\`tsx
<Breadcrumb items={[
  { name: 'home', label: () => 'Home', href: '/' },
  { name: 'products', label: () => 'Products', href: '/products' },
  { name: 'widget', label: () => 'Widget', href: '/products/widget' },
]} />
\`\`\``,methods:[],displayName:"Breadcrumb",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},separator:{defaultValue:{value:"() => <ChevronSeparator />",computed:!1},required:!1}}};let p=[{name:"home",label:()=>"Home",href:"/"},{name:"products",label:()=>"Products",href:"/products"},{name:"widgets",label:()=>"Widgets",href:"/products/widgets"}];var u={title:"Components/Breadcrumb",component:d,tags:["autodocs"],parameters:{docs:{description:{component:"Styled breadcrumb component with chevron separators and size variants. Wraps BaseBreadcrumb."}}},args:{items:p}};let b={name:"Navigation trails",parameters:{controls:{disable:!0}},render:()=>(0,s.jsxs)(o.J,{children:[(0,s.jsx)(o.R,{title:"Section home",children:(0,s.jsx)(d,{size:"sm",items:[{name:"projects",label:()=>"Projects",href:"#project-trail"},{name:"roadmap",label:()=>"Roadmap",href:"#project-trail"}]})}),(0,s.jsx)(o.R,{title:"Nested page",children:(0,s.jsx)(d,{items:[{name:"projects",label:()=>"Projects",href:"#project-trail"},{name:"roadmap",label:()=>"Roadmap",href:"#project-trail"},{name:"milestones",label:()=>"Milestones",href:"#project-trail"}]})}),(0,s.jsxs)(o.R,{title:"Page heading navigation",children:[(0,s.jsx)(d,{size:"lg",items:[{name:"projects",label:()=>"Projects",href:"#project-trail"},{name:"settings",label:()=>"Settings",href:"#project-trail"}]}),(0,s.jsx)("p",{id:"project-trail",children:"Project settings"})]})]})},h={},g={render:()=>(0,s.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:16},children:["sm","md","lg"].map(e=>(0,s.jsxs)("div",{children:[(0,s.jsxs)("strong",{style:{fontSize:"0.75rem",marginBottom:4,display:"block"},children:["Size: ",e]}),(0,s.jsx)(d,{items:p,size:e})]},e))})},f={args:{items:[{name:"home",label:()=>"Home",href:"/"},{name:"cat",label:()=>"Electronics",href:"/electronics"},{name:"sub",label:()=>"Computers",href:"/electronics/computers"},{name:"type",label:()=>"Laptops",href:"/electronics/computers/laptops"},{name:"product",label:()=>'MacBook Pro 16"',href:"/electronics/computers/laptops/macbook-pro-16"}]}},x={args:{items:[{name:"home",label:()=>"Home",href:"/"}]}},j={render:e=>(0,s.jsx)("section",{style:{"--ui-breadcrumb-md-font-size":"var(--ui-font-size-18)","--ui-breadcrumb-md-separator-size":"var(--ui-base-sizing-16)","--ui-breadcrumb-md-separator-margin":"var(--ui-base-spacing-10)","--ui-breadcrumb-current-font-weight":"var(--ui-font-weight-semi-bold)"},children:(0,s.jsx)(d,{...e})})},y={args:{items:p.map(e=>({...e,current:"products"===e.name}))},render:e=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("button",{type:"button",children:"Before trail"}),(0,s.jsx)(d,{...e}),(0,s.jsx)("button",{type:"button",children:"After trail"})]})},v={render:e=>(0,s.jsx)("div",{dir:"ltr",style:{direction:"rtl"},children:(0,s.jsx)(d,{...e})})},k={globals:{theme:"light"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"light",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},w={globals:{theme:"dark"},decorators:[e=>(0,s.jsx)("div",{"data-theme":"dark",style:{padding:"1.5rem",background:"var(--ui-color-background)",borderRadius:"0.5rem"},children:(0,s.jsx)(e,{})})]},_=["Showcase","Default","Sizes","LongTrail","SingleItem","TokenOverrides","NativeTabOrder","CssDirection","LightMode","DarkMode"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Navigation trails',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Section home">\r
        <Breadcrumb size="sm" items={[{
        name: 'projects',
        label: () => 'Projects',
        href: '#project-trail'
      }, {
        name: 'roadmap',
        label: () => 'Roadmap',
        href: '#project-trail'
      }]} />\r
      </Example>\r
      <Example title="Nested page">\r
        <Breadcrumb items={[{
        name: 'projects',
        label: () => 'Projects',
        href: '#project-trail'
      }, {
        name: 'roadmap',
        label: () => 'Roadmap',
        href: '#project-trail'
      }, {
        name: 'milestones',
        label: () => 'Milestones',
        href: '#project-trail'
      }]} />\r
      </Example>\r
      <Example title="Page heading navigation">\r
        <Breadcrumb size="lg" items={[{
        name: 'projects',
        label: () => 'Projects',
        href: '#project-trail'
      }, {
        name: 'settings',
        label: () => 'Settings',
        href: '#project-trail'
      }]} />\r
        <p id="project-trail">Project settings</p>\r
      </Example>\r
    </ExampleGrid>
}`,...b.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:"{}",...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 16
  }}>\r
      {(['sm', 'md', 'lg'] as const).map(size => <div key={size}>\r
          <strong style={{
        fontSize: '0.75rem',
        marginBottom: 4,
        display: 'block'
      }}>Size: {size}</strong>\r
          <Breadcrumb items={sampleItems} size={size} />\r
        </div>)}\r
    </div>
}`,...g.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      name: 'home',
      label: () => 'Home',
      href: '/'
    }, {
      name: 'cat',
      label: () => 'Electronics',
      href: '/electronics'
    }, {
      name: 'sub',
      label: () => 'Computers',
      href: '/electronics/computers'
    }, {
      name: 'type',
      label: () => 'Laptops',
      href: '/electronics/computers/laptops'
    }, {
      name: 'product',
      label: () => 'MacBook Pro 16"',
      href: '/electronics/computers/laptops/macbook-pro-16'
    }]
  }
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      name: 'home',
      label: () => 'Home',
      href: '/'
    }]
  }
}`,...x.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <section style={{
    '--ui-breadcrumb-md-font-size': 'var(--ui-font-size-18)',
    '--ui-breadcrumb-md-separator-size': 'var(--ui-base-sizing-16)',
    '--ui-breadcrumb-md-separator-margin': 'var(--ui-base-spacing-10)',
    '--ui-breadcrumb-current-font-weight': 'var(--ui-font-weight-semi-bold)'
  }}>\r
      <Breadcrumb {...args} />\r
    </section>
}`,...j.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleItems.map(item => ({
      ...item,
      current: item.name === 'products'
    }))
  },
  render: args => <>\r
      <button type="button">Before trail</button>\r
      <Breadcrumb {...args} />\r
      <button type="button">After trail</button>\r
    </>
}`,...y.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <div dir="ltr" style={{
    direction: 'rtl'
  }}>\r
      <Breadcrumb {...args} />\r
    </div>
}`,...v.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'light'
  },
  decorators: [(Story: StoryFn) => <div data-theme="light" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...k.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  globals: {
    theme: 'dark'
  },
  decorators: [(Story: StoryFn) => <div data-theme="dark" style={{
    padding: '1.5rem',
    background: 'var(--ui-color-background)',
    borderRadius: '0.5rem'
  }}>\r
        <Story />\r
      </div>]
}`,...w.parameters?.docs?.source}}}},"../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"(e,a){function r(e){var a,t,s="";if("string"==typeof e||"number"==typeof e)s+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(a=0;a<o;a++)e[a]&&(t=r(e[a]))&&(s&&(s+=" "),s+=t)}else for(t in e)e[t]&&(s&&(s+=" "),s+=t);return s}a.A=function clsx(){for(var e,a,t=0,s="",o=arguments.length;t<o;t++)(e=arguments[t])&&(a=r(e))&&(s&&(s+=" "),s+=a);return s}},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),o=Symbol.for("react.element"),i=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,l=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function q(e,a,t){var s,i={},c=null,d=null;for(s in void 0!==t&&(c=""+t),void 0!==a.key&&(c=""+a.key),void 0!==a.ref&&(d=a.ref),a)n.call(a,s)&&!m.hasOwnProperty(s)&&(i[s]=a[s]);if(e&&e.defaultProps)for(s in a=e.defaultProps)void 0===i[s]&&(i[s]=a[s]);return{$$typeof:o,type:e,key:c,ref:d,props:i,_owner:l.current}}a.Fragment=i,a.jsx=q,a.jsxs=q},"../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"(e,a,t){e.exports=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/cjs/react-jsx-runtime.production.min.js")},"../ui-base/src/utilities/forwardRef/index.ts"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let o=parseInt(s.version.split(".")[0],10)>=19;function forwardRef(e){return o?e:(0,s.forwardRef)((a,t)=>e({...a,ref:t??void 0}))}t.d(a,{},{R:forwardRef})},"./.storybook/Examples.tsx"(e,a,t){var s=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),o=t("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),i=t("./.storybook/Examples.module.scss");let n={sm:"Small",md:"Medium",lg:"Large",xl:"Extra large"};function exampleLabel(e){return n[e]??e.charAt(0).toUpperCase()+e.slice(1)}function ExampleGrid({children:e}){return(0,s.jsx)("div",{className:i.A.grid,children:e})}function Example({title:e,children:a}){return(0,s.jsxs)("section",{className:i.A.example,children:[(0,s.jsx)("h3",{className:i.A.label,children:e}),a]})}function ExampleMatrix({label:e,rowHeading:a,rows:t,columns:n,cell:l}){let m=(0,o.useId)();return(0,s.jsx)("div",{"aria-labelledby":m,className:i.A.matrix,role:"region",tabIndex:0,children:(0,s.jsxs)("table",{children:[(0,s.jsx)("caption",{id:m,children:e}),(0,s.jsx)("thead",{children:(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"col",children:a}),n.map(e=>(0,s.jsx)("th",{scope:"col",children:exampleLabel(e)},e))]})}),(0,s.jsx)("tbody",{children:t.map(e=>(0,s.jsxs)("tr",{children:[(0,s.jsx)("th",{scope:"row",children:exampleLabel(e)}),n.map(a=>(0,s.jsx)("td",{children:l(e,a)},a))]},e))})]})})}ExampleGrid.__docgenInfo={description:"",methods:[],displayName:"ExampleGrid",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}},Example.__docgenInfo={description:"",methods:[],displayName:"Example",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},ExampleMatrix.__docgenInfo={description:"",methods:[],displayName:"ExampleMatrix",props:{label:{required:!0,tsType:{name:"string"},description:""},rowHeading:{required:!0,tsType:{name:"string"},description:""},rows:{required:!0,tsType:{name:"Array",elements:[{name:"Row"}],raw:"readonly Row[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column"}],raw:"readonly Column[]"},description:""},cell:{required:!0,tsType:{name:"signature",type:"function",raw:"(row: Row, column: Column) => ReactNode",signature:{arguments:[{type:{name:"Row"},name:"row"},{type:{name:"Column"},name:"column"}],return:{name:"ReactNode"}}},description:""}}},t.d(a,{},{J:ExampleGrid,L:["sm","md","lg"],R:Example,U:ExampleMatrix,h:exampleLabel})}}]);