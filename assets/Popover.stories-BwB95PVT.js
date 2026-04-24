import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{R as Z,r as C}from"./iframe-D-eDQpsI.js";import{c as lt}from"./classNames-BKbzXw1d.js";import{o as pt}from"./utils-DeMylK9-.js";import{u as dt,a as ut,C as gt,M as mt}from"./MenuItem-CBH8XE2Z.js";import{B as I}from"./Button-C6Xy9fwd.js";import{g as ht}from"./utils-Bj5k7orJ.js";import{F as ft}from"./info-Bg5kwL-3.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B9f_EOT5.js";import"./index-_D1qu5ZM.js";import"./Loader-BB4jwPuL.js";const vt="_popover_3ve3d_5",Pt="_popoverContent_3ve3d_54",yt="_caret_3ve3d_59",y={popover:vt,popoverContent:Pt,caret:yt},xt=12,tt=({caretPosition:n="bottom-right",children:m=null,customClass:h="",content:x=null,initialOpen:f=!1,portal:nt=!1,customProps:ot={}})=>{var O;const[z,v]=dt({transition:!0,initialMounted:!0}),rt=ut(z.state,v),b=C.useRef(null),S=C.useRef(null),w=()=>{const[t,i]=n.split("-");return{verticalPosition:t,horizontalPositon:i}},it=t=>t==="center"?t:t==="trailing"?"end":"start",at=()=>{const{verticalPosition:t,horizontalPositon:i}=w();return{direction:t==="bottom"?"top":"bottom",align:it(i)}},st=t=>{const{verticalPosition:i}=w();if(i==="top")return t;const P=parseInt(t.replace("px",""),10);return Number.isNaN(P)?t:`${P+xt}px`},ct=()=>{var j;const t=(((j=S.current)==null?void 0:j.getElementsByClassName("szh-menu__arrow"))||[])[0];if(!t)return{};const{left:i,top:P}=getComputedStyle(t);return{transformOrigin:`${i} ${st(P)}`}};return C.useEffect(()=>{b.current&&f&&v(!0)},[]),(O=Z.Children.toArray(m))!=null&&O.length?e.jsxs("div",{"data-testid":"popover-container",className:lt(y.popoverContainer,h),children:[e.jsx("div",{role:"button",tabIndex:0,"aria-label":"open popover","aria-haspopup":"dialog","data-testid":"trigger-container",ref:b,onKeyUp:t=>{pt(t,v)},...rt,children:m}),e.jsx(gt,{...z,...at(),containerProps:{"data-testid":"popover"},ref:S,menuClassName:y.popover,arrowProps:{className:y.caret},menuStyle:ct(),position:"auto",viewScroll:"close",arrow:!0,anchorRef:b,onClose:()=>{v(!1)},portal:nt,...ot,children:e.jsx(mt,{className:y.popoverContent,children:x})})]}):null},et=Z.memo(tt);tt.__docgenInfo={description:"",methods:[],displayName:"Popover",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"",defaultValue:{value:"null",computed:!1}},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},caretPosition:{required:!1,tsType:{name:"union",raw:'"top-leading" | "bottom-leading" | "top-trailing" | "bottom-trailing" | "top-center" | "bottom-center"',elements:[{name:"literal",value:'"top-leading"'},{name:"literal",value:'"bottom-leading"'},{name:"literal",value:'"top-trailing"'},{name:"literal",value:'"bottom-trailing"'},{name:"literal",value:'"top-center"'},{name:"literal",value:'"bottom-center"'}]},description:"",defaultValue:{value:'"bottom-right"',computed:!1}},content:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"",defaultValue:{value:"null",computed:!1}},initialOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},portal:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},customProps:{required:!1,tsType:{name:"Record",elements:[{name:"any"},{name:"any"}],raw:"Record<any, any>"},description:"",defaultValue:{value:"{}",computed:!1}}}};const bt=""+new URL("sampleImage1-DglkYv37.png",import.meta.url).href,Bt={title:"PODS Components/Popover",component:et,argTypes:{caretPosition:{description:"Position of the caret. Possible values are"},children:{description:"Pass the component as children, clicking on which the Popover should open"},content:{description:"Content of the popover. Could be a string or a component"},initialOpen:{description:"Inital open state of the Popover"},portal:{description:"Use this prop to render the Popover using Portal",defaultValue:!1},customProps:{description:"You can use this prop to pass props from https://szhsin.github.io/react-menu/docs#menu for some custom functionalities. Please note that such customizations should be fully owned by verticals"}},parameters:{docs:{story:{inline:!1,height:"200px"},description:{component:ht("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=1233-159&m=dev")}}}},o=()=>e.jsx("div",{style:{color:getComputedStyle(document.documentElement).getPropertyValue("--icon-neutral-weak")},children:e.jsx(ft,{})}),Ct={leading:"left",trailing:"right",center:"center"},r=n=>{var f;const[m,h]=(f=n.caretPosition)==null?void 0:f.split("-"),x=()=>typeof n.content=="object"||h==="center"?{top:"20%",left:"20%"}:{[m]:"32px",[Ct[h]]:"32px"};return e.jsx("div",{style:{width:"24px",height:"24px",position:"fixed",...x()},children:e.jsx(et,{content:n.content,caretPosition:n.caretPosition,initialOpen:n.initialOpen,children:n.children})})},a=r.bind({});a.args={content:"Popover description copy goes here",children:o(),caretPosition:"top-leading"};const s=r.bind({});s.args={content:"Popover description copy goes here",children:o(),caretPosition:"top-trailing"};const c=r.bind({});c.args={content:"Popover description copy goes here",children:o(),caretPosition:"top-center"};const l=r.bind({});l.args={content:"Popover description copy goes here",children:o(),caretPosition:"bottom-trailing"};const p=r.bind({});p.args={content:"Popover description copy goes here",children:o(),caretPosition:"bottom-leading"};const d=r.bind({});d.args={content:"Popover description copy goes here",children:o(),caretPosition:"bottom-center"};const u=r.bind({});u.args={content:"Popover description copy goes here",children:o(),caretPosition:"bottom-leading",initialOpen:!0};const g=r.bind({});g.args={content:e.jsxs("div",{style:{display:"flex",flexDirection:"column",width:"246px"},children:[e.jsx("label",{style:{fontWeight:600,fontSize:"14px",lineHeight:"20px",marginBottom:"8px"},children:"Hi there, this is our new home page. Would you like to take a tour ?"}),e.jsx("img",{style:{width:"100%",height:"100%"},src:bt}),e.jsxs("div",{style:{marginTop:"8px",display:"flex",justifyContent:"center",gap:"8px"},children:[e.jsx(I,{type:"filled",size:"medium",onClick:()=>{},label:"Start tour"}),e.jsx(I,{type:"stroke",size:"medium",onClick:()=>{},label:"Later"})]})]}),children:o(),caretPosition:"top-leading"};var T,R,_;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(_=(R=a.parameters)==null?void 0:R.docs)==null?void 0:_.source}}};var M,A,N;s.parameters={...s.parameters,docs:{...(M=s.parameters)==null?void 0:M.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(N=(A=s.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};var B,k,E;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(E=(k=c.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};var V,q,L;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(L=(q=l.parameters)==null?void 0:q.docs)==null?void 0:L.source}}};var D,H,$;p.parameters={...p.parameters,docs:{...(D=p.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...($=(H=p.parameters)==null?void 0:H.docs)==null?void 0:$.source}}};var F,U,W;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(W=(U=d.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var Y,G,K;u.parameters={...u.parameters,docs:{...(Y=u.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(K=(G=u.parameters)==null?void 0:G.docs)==null?void 0:K.source}}};var J,Q,X;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`args => {
  const [vertical, horizontal] = args.caretPosition?.split("-");
  const getIconPositionStyles = () => {
    if (typeof args.content === "object" || horizontal === "center") {
      return {
        top: "20%",
        left: "20%"
      };
    }
    return {
      [vertical]: "32px",
      [horizontalMap[horizontal]]: "32px"
    };
  };
  return <div style={{
    width: "24px",
    height: "24px",
    position: "fixed",
    ...getIconPositionStyles()
  }}>
      <Popover content={args.content} caretPosition={args.caretPosition} initialOpen={args.initialOpen}>
        {args.children}
      </Popover>
    </div>;
}`,...(X=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const kt=["CaretAtTopLeading","CaretAtTopTrailing","CaretAtTopCenter","CaretAtBottomTrailing","CaretAtBottomLeading","CaretAtBottomCenter","OpenByDefault","CustomContent"];export{d as CaretAtBottomCenter,p as CaretAtBottomLeading,l as CaretAtBottomTrailing,c as CaretAtTopCenter,a as CaretAtTopLeading,s as CaretAtTopTrailing,g as CustomContent,u as OpenByDefault,kt as __namedExportsOrder,Bt as default};
