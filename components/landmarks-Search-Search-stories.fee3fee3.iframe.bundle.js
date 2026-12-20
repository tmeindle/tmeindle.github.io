"use strict";(globalThis.rspackChunkui_components||=[]).push([["6d"],{"./src/landmarks/Search/Search.stories.tsx"(e,r,a){a.r(r),a.d(r,{Default:()=>m,Expanded:()=>x,InHeader:()=>b,Showcase:()=>h,WithIcon:()=>y,__namedExportsOrder:()=>f,default:()=>p});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),n=a("../ui-base/src/utilities/mergeProps/index.ts"),l=a("./.storybook/Examples.tsx"),i=a("./src/components/Button/Button.tsx"),d=a("./src/components/SearchInput/SearchInput.tsx"),c=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),o=a("../ui-base/src/base/BaseLandmarks/BaseLandmarks.tsx");let u=a("../ui-base/src/utilities/forwardRef/index.ts").R(function SearchRender({ref:e,expanded:r=!1,className:a,...s}){let n=c.A("search-TuePMb23jY",r?"searchExpanded-fqjbtIxMkQ":"",a);return(0,t.jsx)(o.E,{ref:e,className:n,...s})});u.__docgenInfo={description:`Styled search landmark for search functionality.

Renders a native \`<search>\` landmark containing a native form.
Customize via CSS custom properties:
- \`--landmark-search-gap\`
- \`--landmark-search-max-width\` (when expanded)

@example
<Search label="Site" onSubmit={handleSearch}>
  <label htmlFor="site-search-query">Search the site</label>
  <input id="site-search-query" type="search" name="q" placeholder="Search..." />
  <button type="submit">Search</button>
</Search>`,methods:[],displayName:"Search",props:{label:{required:!1,tsType:{name:"string"},description:`Accessible label for the landmark (aria-label).
Use when no visible heading exists for the landmark.
Do NOT include the landmark role in the label (screen readers announce it).`},labelledBy:{required:!1,tsType:{name:"string"},description:"ID of element providing the accessible name (aria-labelledby).\nPreferred over `label` when a visible heading exists.\nCan reference multiple IDs separated by spaces for compound labels."},className:{required:!1,tsType:{name:"string"},description:"CSS class applied to the root element."},style:{required:!1,tsType:{name:"CSSProperties"},description:"Inline styles."},children:{required:!1,tsType:{name:"ReactNode"},description:"Child content."},dangerouslySetInnerHTML:{required:!1,tsType:{name:"never"},description:"Search owns the form child. Supply its controls through children."},onSubmit:{required:!1,tsType:{name:"FormEventHandler",elements:[{name:"HTMLFormElement"}],raw:"FormEventHandler<HTMLFormElement>"},description:"Form submission handler."},action:{required:!1,tsType:{name:"string"},description:"Form action URL (for non-JS form submission)."},method:{required:!1,tsType:{name:"union",raw:"'get' | 'post'",elements:[{name:"literal",value:"'get'"},{name:"literal",value:"'post'"}]},description:`Form method.
@default 'get'`},expanded:{required:!1,tsType:{name:"boolean"},description:`Whether the search should expand to fill available space.
@default false`,defaultValue:{value:"false",computed:!1}},ref:{required:!1,tsType:{name:"Ref",elements:[{name:"HTMLElement"}],raw:"Ref<HTMLElement>"},description:""}},composes:["Omit"]};var p={title:"Landmarks/Search",component:u,tags:["autodocs"],parameters:{docs:{description:{component:"The Search landmark contains search functionality. Its native `<search>` element supplies the landmark role, and the inner form handles submission."}}},argTypes:{expanded:{control:"boolean",description:"Whether the search should expand to fill available space",table:{defaultValue:{summary:"false"}}},label:{control:"text",description:"Accessible name for the search landmark"}}};function SearchExample({children:e,style:r,...a}){let[l,i]=(0,s.useState)(null);return(0,t.jsxs)(u,{...n.v({onSubmit:e=>{e.preventDefault();let r=new FormData(e.currentTarget).get("query");"string"==typeof r&&i(r.trim())}},a),style:{flexWrap:"wrap",...r},children:[e,(0,t.jsx)("output",{style:{overflowWrap:"anywhere"},children:null!==l&&(l?`Query: ${l}`:"Empty query")})]})}function LandmarkSearchPreview({expanded:e}){let r=(0,s.useId)(),a=e?"All orders":"Open orders";return(0,t.jsxs)(SearchExample,{label:a,expanded:e,children:[(0,t.jsx)("label",{htmlFor:r,children:a}),(0,t.jsx)(d.D,{id:r,name:"query",placeholder:"Order reference",searchLandmark:!1}),(0,t.jsx)(i.$,{type:"submit",size:"sm",children:"Search"})]})}let h={name:"Compact and expanded search",parameters:{controls:{disable:!0}},render:()=>(0,t.jsxs)(l.J,{children:[(0,t.jsx)(l.R,{title:"Compact search",children:(0,t.jsx)(LandmarkSearchPreview,{expanded:!1})}),(0,t.jsx)(l.R,{title:"Expanded search",children:(0,t.jsx)(LandmarkSearchPreview,{expanded:!0})})]})},m={args:{label:"Site"},render:e=>(0,t.jsxs)(SearchExample,{...e,children:[(0,t.jsx)("label",{htmlFor:"default-search-query",children:"Search the site"}),(0,t.jsx)("input",{id:"default-search-query",name:"query",type:"search",placeholder:"Search...",style:{padding:"8px",borderRadius:"4px",border:"1px solid #ccc"}}),(0,t.jsx)("button",{type:"submit",style:{padding:"8px 16px"},children:"Search"})]})},x={args:{label:"Site search",expanded:!0},render:e=>(0,t.jsxs)("div",{style:{display:"flex",padding:"16px",background:"#f5f5f5",color:"#111827",colorScheme:"light"},children:[(0,t.jsx)("span",{style:{marginRight:"16px"},children:"Logo"}),(0,t.jsxs)(SearchExample,{...e,children:[(0,t.jsx)("label",{htmlFor:"expanded-search-query",children:"Search everything"}),(0,t.jsx)("input",{id:"expanded-search-query",name:"query",type:"search",placeholder:"Search everything...",style:{flex:1,padding:"8px",borderRadius:"4px",border:"1px solid #ccc"}}),(0,t.jsx)("button",{type:"submit",style:{padding:"8px 16px"},children:"Go"})]}),(0,t.jsx)("button",{type:"button",style:{marginLeft:"16px"},children:"Sign In"})]})},b={render:()=>(0,t.jsxs)("header",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px",background:"#fff",color:"#111827",colorScheme:"light",borderBottom:"1px solid #e0e0e0"},children:[(0,t.jsx)("span",{style:{fontWeight:700,fontSize:"1.25rem"},children:"Acme"}),(0,t.jsxs)("nav",{style:{display:"flex",gap:"16px"},children:[(0,t.jsx)("a",{href:"#",children:"Products"}),(0,t.jsx)("a",{href:"#",children:"Docs"}),(0,t.jsx)("a",{href:"#",children:"Blog"})]}),(0,t.jsxs)(SearchExample,{label:"Site",children:[(0,t.jsx)("label",{htmlFor:"header-search-query",children:"Search the site"}),(0,t.jsx)("input",{id:"header-search-query",name:"query",type:"search",placeholder:"Search...",style:{padding:"6px 12px",borderRadius:"4px",border:"1px solid #ccc",width:"200px"}})]})]})},y={args:{label:"Search products"},render:e=>(0,t.jsxs)(SearchExample,{...e,children:[(0,t.jsx)("label",{htmlFor:"product-search-query",children:"Product keywords"}),(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",background:"#fff",color:"#111827",colorScheme:"light",border:"1px solid #ccc",borderRadius:"4px",paddingLeft:"8px"},children:[(0,t.jsx)("span",{children:"🔍"}),(0,t.jsx)("input",{id:"product-search-query",name:"query",type:"search",placeholder:"Search products...",style:{padding:"8px",border:"none"}})]}),(0,t.jsx)("button",{type:"submit",style:{padding:"8px 16px"},children:"Search"})]})},f=["Showcase","Default","Expanded","InHeader","WithIcon"];h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: 'Compact and expanded search',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ExampleGrid>\r
      <Example title="Compact search">\r
        <LandmarkSearchPreview expanded={false} />\r
      </Example>\r
      <Example title="Expanded search">\r
        <LandmarkSearchPreview expanded />\r
      </Example>\r
    </ExampleGrid>
}`,...h.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Site'
  },
  render: args => <SearchExample {...args}>\r
      <label htmlFor="default-search-query">Search the site</label>\r
      <input id="default-search-query" name="query" type="search" placeholder="Search..." style={{
      padding: '8px',
      borderRadius: '4px',
      border: '1px solid #ccc'
    }} />\r
      <button type="submit" style={{
      padding: '8px 16px'
    }}>\r
        Search\r
      </button>\r
    </SearchExample>
}`,...m.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Site search',
    expanded: true
  },
  render: args => <div style={{
    display: 'flex',
    padding: '16px',
    background: '#f5f5f5',
    color: '#111827',
    colorScheme: 'light'
  }}>\r
      <span style={{
      marginRight: '16px'
    }}>Logo</span>\r
      <SearchExample {...args}>\r
        <label htmlFor="expanded-search-query">Search everything</label>\r
        <input id="expanded-search-query" name="query" type="search" placeholder="Search everything..." style={{
        flex: 1,
        padding: '8px',
        borderRadius: '4px',
        border: '1px solid #ccc'
      }} />\r
        <button type="submit" style={{
        padding: '8px 16px'
      }}>\r
          Go\r
        </button>\r
      </SearchExample>\r
      <button type="button" style={{
      marginLeft: '16px'
    }}>\r
        Sign In\r
      </button>\r
    </div>
}`,...x.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <header style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px',
    background: '#fff',
    color: '#111827',
    colorScheme: 'light',
    borderBottom: '1px solid #e0e0e0'
  }}>\r
      <span style={{
      fontWeight: 700,
      fontSize: '1.25rem'
    }}>Acme</span>\r
      <nav style={{
      display: 'flex',
      gap: '16px'
    }}>\r
        {/* eslint-disable jsx-a11y/anchor-is-valid */}\r
        <a href="#">Products</a>\r
        <a href="#">Docs</a>\r
        <a href="#">Blog</a>\r
        {/* eslint-enable jsx-a11y/anchor-is-valid */}\r
      </nav>\r
      <SearchExample label="Site">\r
        <label htmlFor="header-search-query">Search the site</label>\r
        <input id="header-search-query" name="query" type="search" placeholder="Search..." style={{
        padding: '6px 12px',
        borderRadius: '4px',
        border: '1px solid #ccc',
        width: '200px'
      }} />\r
      </SearchExample>\r
    </header>
}`,...b.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search products'
  },
  render: args => <SearchExample {...args}>\r
      <label htmlFor="product-search-query">Product keywords</label>\r
      <div style={{
      display: 'flex',
      alignItems: 'center',
      background: '#fff',
      color: '#111827',
      colorScheme: 'light',
      border: '1px solid #ccc',
      borderRadius: '4px',
      paddingLeft: '8px'
    }}>\r
        <span>🔍</span>\r
        <input id="product-search-query" name="query" type="search" placeholder="Search products..." style={{
        padding: '8px',
        border: 'none'
      }} />\r
      </div>\r
      <button type="submit" style={{
      padding: '8px 16px'
    }}>\r
        Search\r
      </button>\r
    </SearchExample>
}`,...y.parameters?.docs?.source}}}},"./src/components/SearchInput/SearchInput.tsx"(e,r,a){a.d(r,{D:()=>S});var t=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/jsx-runtime.js"),s=a("../../common/temp/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs"),n=a("../ui-base/src/utilities/forwardRef/index.ts"),l=a("../ui-base/src/utilities/ariaInvalid.ts"),i=a("../../common/temp/node_modules/.pnpm/react@18.3.1/node_modules/react/index.js"),d=a("../ui-base/src/utilities/resolveKeyboardCommand.ts"),c=a("../ui-base/src/utilities/composeRefs/index.ts"),o=a("../ui-base/src/hooks/useFormField/useAccessibleNameWarning.ts"),u=a("../ui-base/src/hooks/useFormReset/useFormReset.ts"),p=a("../ui-base/src/hooks/useNativeTextEdit.ts"),h=a("../ui-base/src/hooks/nativeDomAccess.ts"),m=a("../ui-base/src/utilities/composedTree.ts"),x=a("../ui-base/src/utilities/focusability.ts"),b=a("../ui-base/src/base/BaseInput/BaseInput.tsx");let y=new WeakSet;function normalizeSearchValue(e){return e.replace(/[\r\n]/g,"")}function hasSearchValue(e){return null!=e&&normalizeSearchValue(String(e)).length>0}function getEditorAvailability(e){if(e.getAttribute("hidden")?.toLowerCase()==="until-found")return"hidden";let r=m.D(e.ownerDocument)?.getComputedStyle(e);return r&&("none"===r.display||"visible"!==r.visibility)?"hidden":x.f(e,r)?"inert":"available"}let f=n.R(function BaseSearchInputRender({ref:e,searchLandmark:r=!0,onClear:a,icon:s,clearIcon:n,rootClassName:l,fieldClassName:x,iconClassName:f,clearButtonClassName:g,disabled:S=!1,readOnly:v=!1,id:E,value:j,defaultValue:k,placeholder:I="Search…",onInputCapture:q,onInput:w,onChangeCapture:C,onChange:B,onKeyDown:R,"aria-label":F,"aria-labelledby":L,"aria-describedby":T,"aria-invalid":N,...P}){let D=(0,i.useId)(),V=E??D,W=o.T("BaseSearchInput",e,{id:V,ariaLabel:F,ariaLabelledby:L}),_=(0,i.useRef)(0),[A,z]=(0,i.useState)(P.hidden?"hidden":"available"),H="hidden"!==A,M=r&&H,[K,O]=(0,i.useState)(()=>hasSearchValue(k)),G=void 0!==j,J="available"===A&&!S&&!v&&(G?hasSearchValue(j):K),U=F?.trim()?F:void 0,X=/[^\t\n\f\r ]/.test(L??"")?L:void 0,Y=(0,i.useRef)(()=>void 0),Z=(0,i.useRef)(G),$=(0,i.useCallback)(()=>Y.current({flushReactUpdates:!1}),[]),Q=(0,i.useCallback)((e,r,a)=>{"range"!==r||Z.current||O(hasSearchValue(a()))},[]),{pristineRef:ee,beginEdit:er,getResetContext:ea,acceptReset:et,reconcileDefault:es}=p.a("input",{settle:$,normalize:normalizeSearchValue,onEdit:Q}),{formResetRef:en,settlePendingFormResets:el}=u.F({getForm:()=>W.current?.form,getResetContext:ea,getControls:()=>[{input:W.current}],onReset:(e,r)=>{if(G)return;let a=e.find(e=>"input"in e)?.input;a&&(et(a,r),O(hasSearchValue(a.value)))}});(0,i.useInsertionEffect)(function publishSearchOptions(){Y.current=el,Z.current=G},[G,el]);let ei=c.s(W,ee,en);function deliverEdit(e,r,a){let t=e.currentTarget;a?"input"!==e.type&&"input"===e.nativeEvent.type||y.has(e.nativeEvent)||er(t,e.nativeEvent):el();try{r?.(e)}finally{G||W.current!==t||O(hasSearchValue(t.value))}}function handleClear({beforeClear:e,trigger:r}={}){el();let t=W.current;if(!t?.isConnected||"available"!==getEditorAvailability(t)||t.matches(":disabled")||t.readOnly||!hasSearchValue(t.value))return;let s=m.j(t);if(!s)return;let n=Object.getOwnPropertyDescriptor(s.HTMLInputElement.prototype,"value")?.set;if(!n)return;e?.();let l=h.E(t),i=_.current,d=t.value;t.value=d,n.call(t,""),er(t);let c=new s.Event("input",{bubbles:!0,composed:!0});y.add(c);try{t.dispatchEvent(c)}finally{y.delete(c)}let o=h.E(t),u=r&&!r.isConnected&&i===_.current&&l.some(e=>e.activeElement===r)&&o.every(e=>{let r=l.find(r=>r.root===e.root);return r&&r.ownerDocumentHasFocus===e.ownerDocumentHasFocus&&(r.activeElement===e.activeElement||null===e.activeElement||9===m.c(e.root)&&e.activeElement===m.T(e.root,"body"))});W.current!==t||!t.isConnected||"available"!==getEditorAvailability(t)||t.matches(":disabled")||t.readOnly||h.l(l,o)&&!u||t.focus(),G||O(hasSearchValue(t.value)),a?.()}function handleKeyDown(e){"command"===d.L(e,d.m).kind&&handleClear({beforeClear:()=>e.preventDefault()}),R?.(e)}return(0,i.useLayoutEffect)(function observeEditorAvailability(){let e=W.current;if(!e)return;let update=()=>z(getEditorAvailability(e));update();let r=new MutationObserver(update);return r.observe(e,{attributes:!0,attributeFilter:["hidden","inert","style","class"]}),()=>r.disconnect()},[W]),(0,i.useLayoutEffect)(function synchronizeCommittedSearchPresence(){let e=W.current;!G&&e&&(es(e,e.defaultValue),O(hasSearchValue(e.value)))},[k,W,G,es]),(0,t.jsx)("div",{role:M?"search":void 0,"aria-label":M?U??"Search":void 0,"aria-labelledby":M?X:void 0,className:l,children:(0,t.jsxs)("div",{className:x,children:[H&&s&&(0,t.jsx)("span",{"aria-hidden":"true",className:f,children:s()}),(0,t.jsx)(b.a,{...P,ref:ei,type:"search",disabled:S,readOnly:v,id:V,...void 0===j?{}:{value:j},defaultValue:k,placeholder:I,onInputCapture:e=>deliverEdit(e,q,!0),onInput:e=>deliverEdit(e,w,!1),onChangeCapture:e=>deliverEdit(e,C,!0),onChange:e=>deliverEdit(e,B,!1),onKeyDown:handleKeyDown,"aria-label":F,"aria-labelledby":L,"aria-describedby":T,"aria-invalid":N,"data-clearable":J||void 0}),J&&(0,t.jsx)("button",{type:"button","aria-label":"Clear search",tabIndex:-1,className:g,onClick:e=>handleClear({trigger:e.currentTarget}),onBlur:()=>{_.current+=1},children:n?(0,t.jsx)("span",{"aria-hidden":"true",children:n()}):"Clear search"})]})})});f.__docgenInfo={description:"Theme-free native search field with a shared clear transaction.",methods:[],displayName:"BaseSearchInput",props:{searchLandmark:{defaultValue:{value:"true",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1},readOnly:{defaultValue:{value:"false",computed:!1},required:!1},placeholder:{defaultValue:{value:"'Search…'",computed:!1},required:!1}}};var g={wrapper:"wrapper-lhara8Zpvz",fullWidth:"fullWidth-Ho9vzknkon",fieldWrapper:"fieldWrapper-dLFi45htB7",searchIcon:"searchIcon-l3xEXZx30w","searchIcon-sm":"searchIcon-sm-FskPdWmZEo",searchIconSm:"searchIcon-sm-FskPdWmZEo","searchIcon-md":"searchIcon-md-qx7kzoeJSa",searchIconMd:"searchIcon-md-qx7kzoeJSa","searchIcon-lg":"searchIcon-lg-caPEYi0two",searchIconLg:"searchIcon-lg-caPEYi0two",input:"input-PBbZT1tNqn",error:"error-fdDXVfKXzU","input-sm":"input-sm-epJI1vlxG5",inputSm:"input-sm-epJI1vlxG5","input-md":"input-md-RvkvtN8smk",inputMd:"input-md-RvkvtN8smk","input-lg":"input-lg-UKNrKdxJsm",inputLg:"input-lg-UKNrKdxJsm",clearButton:"clearButton-RSNnNvgKhK","clearButton-sm":"clearButton-sm-GFHYPtwyWP",clearButtonSm:"clearButton-sm-GFHYPtwyWP","clearButton-md":"clearButton-md-AvqGEFcTKo",clearButtonMd:"clearButton-md-AvqGEFcTKo","clearButton-lg":"clearButton-lg-hID7yQttrX",clearButtonLg:"clearButton-lg-hID7yQttrX"};let S=n.R(function SearchInputRender({ref:e,size:r="md",fullWidth:a=!1,className:n,...i}){return(0,t.jsx)(f,{...i,ref:e,className:s.A(g.input,g[`input-${r}`],l.J(i["aria-invalid"])&&g.error,n),rootClassName:s.A(g.wrapper,a&&g.fullWidth),fieldClassName:g.fieldWrapper,iconClassName:s.A(g.searchIcon,g[`searchIcon-${r}`]),clearButtonClassName:s.A(g.clearButton,g[`clearButton-${r}`]),icon:()=>(0,t.jsxs)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",width:"100%",height:"100%",children:[(0,t.jsx)("circle",{cx:"6.5",cy:"6.5",r:"4"}),(0,t.jsx)("path",{d:"M11 11l2.5 2.5"})]}),clearIcon:()=>(0,t.jsx)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",width:"10",height:"10",children:(0,t.jsx)("path",{d:"M4 4l8 8M12 4l-8 8"})})})});S.__docgenInfo={description:"Styled search field. BaseSearchInput owns native editing, semantics, reset, and clearing.",methods:[],displayName:"SearchInput",props:{size:{defaultValue:{value:"'md'",computed:!1},required:!1},fullWidth:{defaultValue:{value:"false",computed:!1},required:!1}}}}}]);