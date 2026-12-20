"use strict";(globalThis.rspackChunkui_components||=[]).push([["6e"],{"./.storybook/Examples.module.scss"(e,r){r.A={grid:"grid-ivWUWQbQfl",example:"example-SWZfugahQT",matrix:"matrix-hcOamQxNhy",label:"label-QywK5amAgd"}},"./src/landmarks/ContentInfo/ContentInfo.stories.tsx"(e,r,a){a.r(r),a.d(r,{CustomStyled:()=>f,Default:()=>c,Minimal:()=>m,Showcase:()=>d,WithSocialLinks:()=>p,__namedExportsOrder:()=>h,default:()=>l});var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./src/landmarks/stories/LandmarkExample.tsx"),t=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let i=a("../ui-base/src/utilities/forwardRef/index.ts").R(function ContentInfoRender({ref:e,className:r,...a}){let s=t.A("contentInfo-rGyrcF7Xux",r);return(0,n.jsx)(o.n,{ref:e,className:s,...a})});i.__docgenInfo={description:`Styled contentinfo landmark for site footers.

Renders a \`<footer>\` element with flex layout, muted colors, and top border.
Customize via CSS custom properties:
- \`--landmark-contentinfo-min-height\`
- \`--landmark-contentinfo-padding\`
- \`--landmark-contentinfo-bg\`
- \`--landmark-contentinfo-border\`
- \`--landmark-contentinfo-font-size\`
- \`--landmark-contentinfo-color\`

@example
<ContentInfo>
  <p>\xa9 2026 Company Name</p>
  <nav>
    <a href="/privacy">Privacy</a>
    <a href="/terms">Terms</a>
  </nav>
</ContentInfo>`,methods:[],displayName:"ContentInfo",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var l={title:"Landmarks/ContentInfo",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"The ContentInfo landmark represents the site footer, typically containing copyright, privacy links, and contact information. There should be only one contentinfo per page."}}},decorators:[e=>(0,n.jsx)("div",{style:{minHeight:"200px",display:"flex",flexDirection:"column",justifyContent:"flex-end"},children:(0,n.jsx)(e,{})})]};let d={name:"Footer navigation",parameters:{controls:{disable:!0}},render:()=>(0,n.jsxs)(s.z,{title:"Workspace footer",children:[(0,n.jsxs)(i,{label:"Shipping desk",children:[(0,n.jsx)("strong",{children:"Shipping desk"}),(0,n.jsx)("nav",{"aria-label":"Help and policies",children:(0,n.jsxs)("ul",{style:{margin:0,paddingInlineStart:"1.1rem"},children:[(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:"#footer-help",children:"Help center"})}),(0,n.jsx)("li",{children:(0,n.jsx)("a",{href:"#footer-policies",children:"Shipping policies"})})]})}),(0,n.jsx)("small",{children:"Warehouse operations"})]}),(0,n.jsx)("p",{id:"footer-help",children:"Desk support is available on business days."}),(0,n.jsx)("p",{id:"footer-policies",children:"Orders placed by noon ship the same day."})]})},c={render:()=>(0,n.jsxs)(i,{children:[(0,n.jsx)("p",{style:{margin:0},children:"© 2026 Acme Corp. All rights reserved."}),(0,n.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/privacy",children:"Privacy"}),(0,n.jsx)("a",{href:"/terms",children:"Terms"}),(0,n.jsx)("a",{href:"/contact",children:"Contact"})]})]})},p={render:()=>(0,n.jsxs)(i,{children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("p",{style:{margin:0},children:"© 2026 Example Inc."}),(0,n.jsx)("p",{style:{margin:"4px 0 0"},children:"Made with ♥ in NYC"})]}),(0,n.jsxs)("nav",{"aria-label":"Social",style:{display:"flex",gap:"12px"},children:[(0,n.jsx)("a",{href:"https://twitter.com",children:"Twitter"}),(0,n.jsx)("a",{href:"https://github.com",children:"GitHub"}),(0,n.jsx)("a",{href:"https://linkedin.com",children:"LinkedIn"})]}),(0,n.jsxs)("nav",{"aria-label":"Legal",style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/privacy-policy",children:"Privacy Policy"}),(0,n.jsx)("a",{href:"/terms-of-service",children:"Terms of Service"}),(0,n.jsx)("a",{href:"/cookies",children:"Cookies"})]})]})},m={render:()=>(0,n.jsx)(i,{children:(0,n.jsx)("p",{style:{margin:0,width:"100%",textAlign:"center"},children:"© 2026 Company Name"})})},f={render:()=>(0,n.jsxs)(i,{style:{"--landmark-contentinfo-bg":"#1a1a2e","--landmark-contentinfo-color":"#fff","--landmark-contentinfo-border":"none"},children:[(0,n.jsx)("p",{style:{margin:0},children:"© 2026 Dark Mode Corp"}),(0,n.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,n.jsx)("a",{href:"/privacy",style:{color:"#aaa"},children:"Privacy"}),(0,n.jsx)("a",{href:"/terms",style:{color:"#aaa"},children:"Terms"})]})]})},h=["Showcase","Default","WithSocialLinks","Minimal","CustomStyled"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Footer navigation',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <LandmarkExample title="Workspace footer">\r
      <ContentInfo label="Shipping desk">\r
        <strong>Shipping desk</strong>\r
        <nav aria-label="Help and policies">\r
          <ul style={{
          margin: 0,
          paddingInlineStart: '1.1rem'
        }}>\r
            <li>\r
              <a href="#footer-help">Help center</a>\r
            </li>\r
            <li>\r
              <a href="#footer-policies">Shipping policies</a>\r
            </li>\r
          </ul>\r
        </nav>\r
        <small>Warehouse operations</small>\r
      </ContentInfo>\r
      <p id="footer-help">Desk support is available on business days.</p>\r
      <p id="footer-policies">Orders placed by noon ship the same day.</p>\r
    </LandmarkExample>
}`,...d.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => <ContentInfo>\r
      <p style={{
      margin: 0
    }}>\xa9 2026 Acme Corp. All rights reserved.</p>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/privacy">Privacy</a>\r
        <a href="/terms">Terms</a>\r
        <a href="/contact">Contact</a>\r
      </nav>\r
    </ContentInfo>
}`,...c.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <ContentInfo>\r
      <div>\r
        <p style={{
        margin: 0
      }}>\xa9 2026 Example Inc.</p>\r
        <p style={{
        margin: '4px 0 0'
      }}>Made with ♥ in NYC</p>\r
      </div>\r
      <nav aria-label="Social" style={{
      display: 'flex',
      gap: '12px'
    }}>\r
        <a href="https://twitter.com">Twitter</a>\r
        <a href="https://github.com">GitHub</a>\r
        <a href="https://linkedin.com">LinkedIn</a>\r
      </nav>\r
      <nav aria-label="Legal" style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/privacy-policy">Privacy Policy</a>\r
        <a href="/terms-of-service">Terms of Service</a>\r
        <a href="/cookies">Cookies</a>\r
      </nav>\r
    </ContentInfo>
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <ContentInfo>\r
      <p style={{
      margin: 0,
      width: '100%',
      textAlign: 'center'
    }}>\xa9 2026 Company Name</p>\r
    </ContentInfo>
}`,...m.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <ContentInfo style={{
    '--landmark-contentinfo-bg': '#1a1a2e',
    '--landmark-contentinfo-color': '#fff',
    '--landmark-contentinfo-border': 'none'
  }}>\r
      <p style={{
      margin: 0
    }}>\xa9 2026 Dark Mode Corp</p>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        <a href="/privacy" style={{
        color: '#aaa'
      }}>\r
          Privacy\r
        </a>\r
        <a href="/terms" style={{
        color: '#aaa'
      }}>\r
          Terms\r
        </a>\r
      </nav>\r
    </ContentInfo>
}`,...f.parameters?.docs?.source}}}},"../ui-base/src/utilities/composeRefs/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version,10)>=19,t=0;function isCallbackRefDeliveryActive(){return t>0}function deliverCallbackRef(e,r){t+=1;try{return e(r)}finally{t-=1}}function assignRef(e,r){if("function"==typeof e)return deliverCallbackRef(e,r);e&&(e.current=r)}function composeRefs(...e){let r;return a=>{if(r?.(),null===a)return;let n=e.map(e=>{let r=assignRef(e,a);return"function"==typeof r?r:()=>assignRef(e,null)}),o=!0,cleanup=()=>{if(o){o=!1,r=void 0,t+=1;try{n.reverse().forEach(e=>e())}finally{t-=1}}};return r=cleanup,s?cleanup:void 0}}function useComposedRefs(e,r,a){return(0,n.useMemo)(()=>composeRefs(e,r,a),[e,r,a])}function useComposedImperativeHandle(e,r,a){let s=useComposedRefs(e,void 0);(0,n.useImperativeHandle)(s,r,a)}a.d(r,{},{C:useComposedImperativeHandle,D:isCallbackRefDeliveryActive,s:useComposedRefs,t:composeRefs})},"../ui-base/src/utilities/forwardRef/index.ts"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js");let s=parseInt(n.version.split(".")[0],10)>=19;function forwardRef(e){return s?e:(0,n.forwardRef)((r,a)=>e({...r,ref:a??void 0}))}a.d(r,{},{R:forwardRef})},"./src/landmarks/stories/LandmarkExample.tsx"(e,r,a){var n=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("./.storybook/Examples.module.scss");function LandmarkExample({title:e,children:r}){return(0,n.jsxs)("div",{className:s.A.example,children:[(0,n.jsx)("h3",{className:s.A.label,children:e}),r]})}LandmarkExample.__docgenInfo={description:"Page landmarks need a neutral ancestor to retain their native semantics.",methods:[],displayName:"LandmarkExample",props:{title:{required:!0,tsType:{name:"string"},description:""},children:{required:!0,tsType:{name:"ReactNode"},description:""}}},a.d(r,{},{z:LandmarkExample})}}]);