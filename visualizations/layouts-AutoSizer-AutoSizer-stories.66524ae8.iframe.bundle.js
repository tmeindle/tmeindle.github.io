/*! LICENSE: layouts-AutoSizer-AutoSizer-stories.66524ae8.iframe.bundle.js.LICENSE.txt */
"use strict";(self.rspackChunkreact_visualizations=self.rspackChunkreact_visualizations||[]).push([["nh"],{"./src/layouts/AutoSizer/AutoSizer.stories.tsx"(e,i,t){let r;t.r(i),t.d(i,{CustomTagName:()=>y,Default:()=>m,DoNotBailOut:()=>S,HeightOnly:()=>z,MultipleInstances:()=>C,ResizableDemo:()=>w,WidthOnly:()=>f,WithCustomStyles:()=>b,WithDefaults:()=>_,WithPadding:()=>x,__namedExportsOrder:()=>R,default:()=>u});var s=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"),n=t("storybook/actions"),o=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/index.js");r="u">typeof window?window:"u">typeof self?self:t.g;let a=null,d=null,l=r.clearTimeout,h=r.setTimeout,c=r.cancelAnimationFrame||r.mozCancelAnimationFrame||r.webkitCancelAnimationFrame,g=r.requestAnimationFrame||r.mozRequestAnimationFrame||r.webkitRequestAnimationFrame;function createDetectElementResize(){let e,i,t,s="u">typeof document&&document.attachEvent;if(!s){i=function(e){let i=e.__resizeTriggers__,t=i.firstElementChild,r=i.lastElementChild,s=t.firstElementChild;r.scrollLeft=r.scrollWidth,r.scrollTop=r.scrollHeight;let n=t.offsetWidth+1,o=t.offsetHeight+1;s.style.setProperty("--expand-child-trigger-width",n+"px"),s.style.setProperty("--expand-child-trigger-height",o+"px"),t.scrollLeft=t.scrollWidth,t.scrollTop=t.scrollHeight},t=function(e){if(!this.__resizeTriggers__)return;let t=e.target;if(t.className&&"function"==typeof t.className.indexOf&&0>t.className.indexOf("contract-trigger")&&0>t.className.indexOf("expand-trigger"))return;let r=this;i(this),void 0!==this.__resizeRAF__&&a(this.__resizeRAF__),this.__resizeRAF__=d(function animationFrame(){(r.__resizeRAF__=void 0,r.__resizeTriggers__&&r.__resizeListeners__)&&(r.offsetWidth!==r.__resizeLast__.width||r.offsetHeight!==r.__resizeLast__.height)&&(r.__resizeLast__.width=r.offsetWidth,r.__resizeLast__.height=r.offsetHeight,r.__resizeListeners__.forEach(function forEachResizeListener(e){e.call(r)}))})};let r=!1;e="animationstart";let s="Webkit Moz O ms".split(" "),n="webkitAnimationStart animationstart oAnimationStart MSAnimationStart".split(" ");{let i=document.createElement("fakeelement");if(void 0!==i.style.animationName&&(r=!0),!1===r){for(let t=0;t<s.length;t++)if(void 0!==i.style[s[t]+"AnimationName"]){e=n[t],r=!0;break}}}}return{addResizeListener:function(n,o){if(s)n.attachEvent("onresize",o);else{if(!n.__resizeTriggers__){let s=n.ownerDocument,o=r.getComputedStyle(n);o&&"static"===o.position&&n.classList.add("element-relative-position"),n.__resizeLast__={width:0,height:0},n.__resizeListeners__=[],(n.__resizeTriggers__=s.createElement("div")).className="resize-triggers with-animation";let a=s.createElement("div");a.className="expand-trigger";let d=s.createElement("div");d.className="expand-child-trigger",a.appendChild(d);let l=s.createElement("div");l.className="contract-trigger",n.__resizeTriggers__.appendChild(a),n.__resizeTriggers__.appendChild(l),n.appendChild(n.__resizeTriggers__),i(n),n.__resizeScrollListener__=t,n.addEventListener("scroll",t,!0),e&&(n.__resizeAnimationStartEvent__=e,n.__resizeTriggers__.__animationListener__=function animationListener(e){"resizeanim"===e.animationName&&i(n)},n.__resizeTriggers__.addEventListener(e,n.__resizeTriggers__.__animationListener__))}n.__resizeListeners__.push(o)}},removeResizeListener:function(e,i){if(s)e.detachEvent("onresize",i);else{let t=e.__resizeListeners__,r=t?.indexOf(i)??-1;if(!t||r<0)return;if(t.splice(r,1),!e.__resizeListeners__.length){e.removeEventListener("scroll",e.__resizeScrollListener__,!0),e.__resizeScrollListener__=void 0,void 0!==e.__resizeRAF__&&(a(e.__resizeRAF__),e.__resizeRAF__=void 0),e.__resizeTriggers__?.__animationListener__&&(e.__resizeTriggers__.removeEventListener(e.__resizeAnimationStartEvent__,e.__resizeTriggers__.__animationListener__),e.__resizeTriggers__.__animationListener__=void 0);try{e.removeChild(e.__resizeTriggers__)}catch(e){}e.__resizeTriggers__=void 0,e.__resizeListeners__=void 0,e.__resizeLast__=void 0,e.__resizeAnimationStartEvent__=void 0}}}}}null==c||null==g?(a=l,d=function requestAnimationFrameViaSetTimeout(e){return h(e,20)}):(a=function cancelFrame([e,i]){c(e),l(i)},d=function requestAnimationFrameWithSetTimeoutFallback(e){let i=g(function animationFrameCallback(){l(t),e()}),t=h(function timeoutCallback(){c(i),e()},20);return[i,t]});let p=class AutoSizer extends o.Component{state={height:this.props.defaultHeight||0,width:this.props.defaultWidth||0};_autoSizer=null;_detectElementResize=null;_didLogDeprecationWarning=!1;_parentNode=null;_resizeObserver=null;_timeoutId=null;componentDidMount(){let e=this._autoSizer?this._autoSizer.parentNode:null;if(null!=e&&e.ownerDocument&&e.ownerDocument.defaultView&&e instanceof e.ownerDocument.defaultView.HTMLElement){this._parentNode=e;let i=e.ownerDocument.defaultView.ResizeObserver;null!=i?(this._resizeObserver=new i(()=>{this._parentNode&&null===this._timeoutId&&(this._timeoutId=setTimeout(()=>{this._timeoutId=null,this._onResize()},0))}),this._resizeObserver.observe(e)):(this._detectElementResize=createDetectElementResize(),this._detectElementResize.addResizeListener(e,this._onResize)),this._onResize()}}componentDidUpdate(e){(e.disableHeight&&!this.props.disableHeight||e.disableWidth&&!this.props.disableWidth)&&this._onResize()}componentWillUnmount(){this._parentNode&&this._detectElementResize&&this._detectElementResize.removeResizeListener(this._parentNode,this._onResize),this._parentNode=null,null!==this._timeoutId&&(clearTimeout(this._timeoutId),this._timeoutId=null),this._resizeObserver?.disconnect(),this._resizeObserver=null,this._detectElementResize=null}render(){let{children:e,defaultHeight:i,defaultWidth:t,disableHeight:r=!1,disableWidth:s=!1,doNotBailOutOnEmptyChildren:n=!1,onResize:a,style:d={},tagName:l="div",...h}=this.props,{height:c,width:g}=this.state,p={overflow:"visible"},u={},m=!1;return r||(0===c&&(m=!0),p.height=0,u.height=c,u.scaledHeight=c),s||(0===g&&(m=!0),p.width=0,u.width=g,u.scaledWidth=g),n&&(m=!1),(0,o.createElement)(l,{ref:this._setRef,style:{...p,...d},...h},!m&&e(u))}_onResize=()=>{let{disableHeight:e,disableWidth:i,onResize:t}=this.props;if(this._parentNode){let r=this._parentNode.ownerDocument.defaultView.getComputedStyle(this._parentNode),s=parseFloat(r.paddingLeft||"0"),n=parseFloat(r.paddingRight||"0"),o=parseFloat(r.paddingTop||"0"),a=parseFloat(r.paddingBottom||"0"),d=parseFloat(r.borderLeftWidth||"0"),l=parseFloat(r.borderRightWidth||"0"),h=parseFloat(r.borderTopWidth||"0"),c=parseFloat(r.borderBottomWidth||"0"),g=this._parentNode.getBoundingClientRect(),p=Math.max(0,g.height-o-a-h-c),u=Math.max(0,g.width-s-n-d-l);if(!e&&this.state.height!==p||!i&&this.state.width!==u){this.setState({height:p,width:u});let maybeLogDeprecationWarning=()=>{this._didLogDeprecationWarning||(this._didLogDeprecationWarning=!0,console.warn("scaledWidth and scaledHeight parameters have been deprecated; use width and height instead"))};if("function"==typeof t){let r={};e||(r.height=p,Object.defineProperty(r,"scaledHeight",{enumerable:!0,get:()=>(maybeLogDeprecationWarning(),p)})),i||(r.width=u,Object.defineProperty(r,"scaledWidth",{enumerable:!0,get:()=>(maybeLogDeprecationWarning(),u)})),t(r)}}}};_setRef=e=>{this._autoSizer=e}};let Container=({children:e,height:i=400,width:t=600,padding:r=0,backgroundColor:n="#f0f0f0",border:o="2px solid #ccc"})=>(0,s.jsx)("div",{style:{height:i,width:t,padding:r,backgroundColor:n,border:o,borderRadius:8,margin:20,boxSizing:"border-box"},children:e}),SizeDisplay=({height:e,width:i,title:t="AutoSizer Child",showDimensions:r=!0})=>(0,s.jsxs)("div",{style:{backgroundColor:"#e3f2fd",border:"1px solid #2196f3",borderRadius:4,padding:16,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",width:i?`${i}px`:"100%",height:e?`${e}px`:"100%",boxSizing:"border-box"},children:[(0,s.jsx)("h3",{style:{margin:"0 0 8px 0",color:"#1976d2"},children:t}),r&&(0,s.jsxs)("div",{style:{fontSize:14,color:"#666"},children:[void 0!==i&&(0,s.jsxs)("div",{children:["Width: ",i,"px"]}),void 0!==e&&(0,s.jsxs)("div",{children:["Height: ",e,"px"]})]})]});function ResizableContainer(e){let[i,t]=(0,o.useState)({width:600,height:400});return(0,s.jsxs)("div",{style:{padding:20},children:[(0,s.jsxs)("div",{style:{marginBottom:16},children:[(0,s.jsx)("h3",{children:"Resize Controls"}),(0,s.jsx)("button",{onClick:()=>t({width:400,height:300}),style:{marginRight:8,padding:"4px 8px"},children:"Small (400×300)"}),(0,s.jsx)("button",{onClick:()=>t({width:600,height:400}),style:{marginRight:8,padding:"4px 8px"},children:"Medium (600×400)"}),(0,s.jsx)("button",{onClick:()=>t({width:800,height:500}),style:{marginRight:8,padding:"4px 8px"},children:"Large (800×500)"})]}),(0,s.jsx)(Container,{width:i.width,height:i.height,backgroundColor:"#e8f5e8",border:"2px solid #4caf50",children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Resizable Container"})})})]})}var u={title:"Layouts/AutoSizer",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"AutoSizer automatically adjusts the width and height of a single child component to fill its parent container."}}},argTypes:{children:{control:!1,description:"Function that receives size parameters and returns ReactNode"},defaultHeight:{control:{type:"number",min:0},description:"Default height when component first mounts"},defaultWidth:{control:{type:"number",min:0},description:"Default width when component first mounts"},disableHeight:{control:"boolean",description:"Disable height tracking"},disableWidth:{control:"boolean",description:"Disable width tracking"},doNotBailOutOnEmptyChildren:{control:"boolean",description:"Render children even when dimensions are 0"},onResize:{action:"resized",description:"Callback fired when size changes"},tagName:{control:"text",description:"HTML tag name for the wrapper element"}}};let m={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i})})}),args:{onResize:(0,n.action)("onResize")}},_={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(console.log("AutoSizer dimensions:",{height:e,width:i}),(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"With Default Dimensions"}))})}),args:{defaultHeight:200,defaultWidth:300,onResize:(0,n.action)("onResize")}},z={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({height:e})=>(0,s.jsx)(SizeDisplay,{height:e,title:"Height Only"})})}),args:{disableWidth:!0,onResize:(0,n.action)("onResize")}},f={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({width:e})=>(0,s.jsx)(SizeDisplay,{width:e,title:"Width Only"})})}),args:{disableHeight:!0,onResize:(0,n.action)("onResize")}},x={render:e=>(0,s.jsx)(Container,{padding:40,backgroundColor:"#fff3e0",border:"2px solid #ff9800",children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Container with Padding"})})}),args:{onResize:(0,n.action)("onResize")},parameters:{docs:{description:{story:"AutoSizer correctly accounts for parent container padding when calculating available space."}}}},y={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Custom Tag (section)"})})}),args:{tagName:"section",onResize:(0,n.action)("onResize")}},S={render:e=>(0,s.jsx)(Container,{height:0,width:0,children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Zero Dimensions"})})}),args:{doNotBailOutOnEmptyChildren:!0,onResize:(0,n.action)("onResize")},parameters:{docs:{description:{story:"When doNotBailOutOnEmptyChildren is true, children are rendered even when dimensions are 0."}}}},w={render:e=>(0,s.jsx)(ResizableContainer,{...e}),args:{onResize:(0,n.action)("onResize")},parameters:{docs:{description:{story:"Interactive demo showing how AutoSizer responds to container size changes."}}}},b={render:e=>(0,s.jsx)(Container,{children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)("div",{style:{height:"100%",width:"100%",background:"linear-gradient(45deg, #ff6b6b, #4ecdc4)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:18,fontWeight:"bold",textShadow:"0 2px 4px rgba(0,0,0,0.3)"},children:(0,s.jsxs)("div",{style:{textAlign:"center"},children:[(0,s.jsx)("div",{children:"Custom Styled Content"}),(0,s.jsxs)("div",{style:{fontSize:14,marginTop:8},children:[i," × ",e]})]})})})}),args:{className:"custom-autosizer",style:{border:"3px solid #333"},onResize:(0,n.action)("onResize")},parameters:{docs:{description:{story:"AutoSizer with custom styling and CSS classes applied."}}}},C={render:e=>(0,s.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,padding:20},children:[(0,s.jsx)(Container,{height:300,width:400,backgroundColor:"#ffebee",border:"2px solid #f44336",children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Instance 1"})})}),(0,s.jsx)(Container,{height:300,width:400,backgroundColor:"#e3f2fd",border:"2px solid #2196f3",children:(0,s.jsx)(p,{...e,children:({height:e,width:i})=>(0,s.jsx)(SizeDisplay,{height:e,width:i,title:"Instance 2"})})})]}),args:{onResize:(0,n.action)("onResize")},parameters:{docs:{description:{story:"Multiple AutoSizer instances working independently."}}}},R=["Default","WithDefaults","HeightOnly","WidthOnly","WithPadding","CustomTagName","DoNotBailOut","ResizableDemo","WithCustomStyles","MultipleInstances"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ height, width }: Size) => (
          <SizeDisplay height={height} width={width} />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    onResize: action('onResize'),
  },
}`,...m.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ height, width }: Size) => {
          console.log('AutoSizer dimensions:', { height, width }) 
          return <SizeDisplay height={height} width={width} title="With Default Dimensions" />
        }}
      </AutoSizer>
    </Container>
  ),
  args: {
    defaultHeight: 200,
    defaultWidth: 300,
    onResize: action('onResize'),
  },
}`,..._.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ height }: Size) => (
          <SizeDisplay height={height} title="Height Only" />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    disableWidth: true,
    onResize: action('onResize'),
  },
}`,...z.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ width }: Size) => (
          <SizeDisplay width={width} title="Width Only" />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    disableHeight: true,
    onResize: action('onResize'),
  },
}`,...f.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container padding={40} backgroundColor="#fff3e0" border="2px solid #ff9800">
      <AutoSizer {...args}>
        {({ height, width }: Size) => (
          <SizeDisplay 
            height={height} 
            width={width} 
            title="Container with Padding"
          />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    onResize: action('onResize'),
  },
  parameters: {
    docs: {
      description: {
        story: 'AutoSizer correctly accounts for parent container padding when calculating available space.',
      },
    },
  },
}`,...x.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ height, width }: Size) => (
          <SizeDisplay 
            height={height} 
            width={width} 
            title="Custom Tag (section)"
          />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    tagName: 'section',
    onResize: action('onResize'),
  },
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container height={0} width={0}>
      <AutoSizer {...args}>
        {({ height, width }: Size) => (
          <SizeDisplay 
            height={height} 
            width={width} 
            title="Zero Dimensions"
          />
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    doNotBailOutOnEmptyChildren: true,
    onResize: action('onResize'),
  },
  parameters: {
    docs: {
      description: {
        story: 'When doNotBailOutOnEmptyChildren is true, children are rendered even when dimensions are 0.',
      },
    },
  },
}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args) => <ResizableContainer {...args} />,
  args: {
    onResize: action('onResize'),
  },
  parameters: {
    docs: {
      description: {
        story: 'Interactive demo showing how AutoSizer responds to container size changes.',
      },
    },
  },
}`,...w.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <Container>
      <AutoSizer {...args}>
        {({ height, width }: Size) => (
          <div
            style={{
              height: '100%',
              width: '100%',
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 18,
              fontWeight: 'bold',
              textShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div>Custom Styled Content</div>
              <div style={{ fontSize: 14, marginTop: 8 }}>
                {width} \xd7 {height}
              </div>
            </div>
          </div>
        )}
      </AutoSizer>
    </Container>
  ),
  args: {
    className: 'custom-autosizer',
    style: { border: '3px solid #333' },
    onResize: action('onResize'),
  },
  parameters: {
    docs: {
      description: {
        story: 'AutoSizer with custom styling and CSS classes applied.',
      },
    },
  },
}`,...b.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, padding: 20 }}>
      <Container height={300} width={400} backgroundColor="#ffebee" border="2px solid #f44336">
        <AutoSizer {...args}>
          {({ height, width }: Size) => (
            <SizeDisplay 
              height={height} 
              width={width} 
              title="Instance 1"
            />
          )}
        </AutoSizer>
      </Container>
      <Container height={300} width={400} backgroundColor="#e3f2fd" border="2px solid #2196f3">
        <AutoSizer {...args}>
          {({ height, width }: Size) => (
            <SizeDisplay 
              height={height} 
              width={width} 
              title="Instance 2"
            />
          )}
        </AutoSizer>
      </Container>
    </div>
  ),
  args: {
    onResize: action('onResize'),
  },
  parameters: {
    docs: {
      description: {
        story: 'Multiple AutoSizer instances working independently.',
      },
    },
  },
}`,...C.parameters?.docs?.source}}}},"./node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js"(e,i){var t=Symbol.for("react.transitional.element");function jsxProd(e,i,r){var s=null;if(void 0!==r&&(s=""+r),void 0!==i.key&&(s=""+i.key),"key"in i)for(var n in r={},i)"key"!==n&&(r[n]=i[n]);else r=i;return{$$typeof:t,type:e,key:s,ref:void 0!==(i=r.ref)?i:null,props:r}}i.Fragment=Symbol.for("react.fragment"),i.jsx=jsxProd,i.jsxs=jsxProd},"./node_modules/.pnpm/react@19.3.1/node_modules/react/jsx-runtime.js"(e,i,t){e.exports=t("./node_modules/.pnpm/react@19.3.1/node_modules/react/cjs/react-jsx-runtime.production.js")}}]);