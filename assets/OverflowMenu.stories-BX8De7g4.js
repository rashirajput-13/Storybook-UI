import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{R as Z,r as ce}from"./iframe-D-eDQpsI.js";import{c as z}from"./classNames-BKbzXw1d.js";import{o as pe,t as de}from"./utils-DeMylK9-.js";import{u as ue,a as me,C as ge,M as he}from"./MenuItem-CBH8XE2Z.js";import{g as fe}from"./utils-Bj5k7orJ.js";import{F as ve}from"./info-Bg5kwL-3.js";import{F as xe}from"./search-Di9ToDqA.js";import{a as ye,F as we}from"./checkbox_off-a0lzyD-T.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B9f_EOT5.js";import"./index-_D1qu5ZM.js";const Pe="_overflow_1vduc_5",Me="_menuItem_1vduc_5",Ie="_name_1vduc_5",be="_primary_1vduc_46",ze="_caret_1vduc_50",Oe="_icon_1vduc_54",a={overflow:Pe,menuItem:Me,name:Ie,primary:be,caret:ze,icon:Oe},ee=({caretPosition:i="bottom-trailing",type:y="standard",children:f=null,customClass:v="",menuItems:x=[],initialOpen:te=!1,onClick:oe,customProps:re={}})=>{var b;const[M,w]=ue({transition:!0,initialOpen:te}),ae=me(M.state,w),I=ce.useRef(null),ie=()=>{const[e,P]=i.split("-");return{verticalPosition:e,horizontalPositon:P}},se=e=>e==="center"?e:e==="trailing"?"end":"start",le=()=>{const{verticalPosition:e,horizontalPositon:P}=ie();return{direction:e==="bottom"?"top":"bottom",align:se(P)}};return(b=Z.Children.toArray(f))!=null&&b.length?n.jsxs("div",{"data-testid":"overflow-container",className:z(a.overflowContainer,v),children:[n.jsx("div",{role:"button",tabIndex:0,"aria-label":"open overflow menu","aria-haspopup":"menu","data-testid":"trigger-container",ref:I,onKeyUp:e=>{pe(e,w)},...ae,children:f}),n.jsx(ge,{...M,...le(),containerProps:{"data-testid":"overflow"},menuClassName:z(a.overflow,{[a.primary]:y==="primary"}),arrowProps:{className:a.caret},position:"auto",viewScroll:"close",arrow:!0,anchorRef:I,onClose:()=>{w(!1)},portal:!0,...re,children:x.map(e=>n.jsxs(he,{onClick:()=>{de(oe,e)},className:a.menuItem,children:[e.LeadingIcon&&n.jsx("span",{"data-testid":"icon",className:a.icon,children:e.LeadingIcon}),n.jsx("span",{"data-testid":"name",className:a.name,children:e.label})]},e.label))})]}):null},ne=Z.memo(ee);ee.__docgenInfo={description:"",methods:[],displayName:"OverflowMenu",props:{children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"",defaultValue:{value:"null",computed:!1}},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},type:{required:!1,tsType:{name:"union",raw:'"primary" | "standard"',elements:[{name:"literal",value:'"primary"'},{name:"literal",value:'"standard"'}]},description:"",defaultValue:{value:'"standard"',computed:!1}},caretPosition:{required:!1,tsType:{name:"union",raw:'"top-leading" | "bottom-leading" | "top-trailing" | "bottom-trailing" | "top-center" | "bottom-center"',elements:[{name:"literal",value:'"top-leading"'},{name:"literal",value:'"bottom-leading"'},{name:"literal",value:'"top-trailing"'},{name:"literal",value:'"bottom-trailing"'},{name:"literal",value:'"top-center"'},{name:"literal",value:'"bottom-center"'}]},description:"",defaultValue:{value:'"bottom-trailing"',computed:!1}},menuItems:{required:!1,tsType:{name:"Array",elements:[{name:"Menu"}],raw:"Menu[]"},description:"",defaultValue:{value:"[]",computed:!1}},initialOpen:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(menu: Menu) => void",signature:{arguments:[{type:{name:"Menu"},name:"menu"}],return:{name:"void"}}},description:""},customProps:{required:!1,tsType:{name:"Record",elements:[{name:"any"},{name:"any"}],raw:"Record<any, any>"},description:"",defaultValue:{value:"{}",computed:!1}}}};const Ve={title:"PODS Components/OverflowMenu",component:ne,argTypes:{caretPosition:{description:"Position of the caret. Possible values are"},children:{description:"Pass the component as children, clicking on which the OverflowMenu should open"},initialOpen:{description:"Inital open state of the OverflowMenu"},menuItems:{description:`Pass the array of menu items in this props. Each item should be an object of below shape

      {
        label: string: Name of the menu item
        LeadingIcon?: React.ReactElement
      }`,table:{type:""}},onClick:{description:"Callback that will be triggered when a menu item is clicked"},customProps:{description:"You can use this prop to pass props from https://szhsin.github.io/react-menu/docs#menu for some custom functionalities. Please note that such customizations should be fully owned by verticals"}},parameters:{docs:{story:{inline:!1,height:"300px"},description:{component:fe("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=1211-286&m=dev")}}}},t=()=>n.jsx("div",{style:{color:"var(--icon-neutral-strong-v3)"},children:n.jsx(ve,{})}),r=[{label:"Menu 1",LeadingIcon:n.jsx(xe,{})},{label:"Menu 2",LeadingIcon:n.jsx(ye,{})},{label:"Menu 3",LeadingIcon:n.jsx(we,{})}],Ce=[{label:"Menu 1"},{label:"Menu 2"},{label:"Menu 3"}],Se={leading:"left",trailing:"right",center:"center"},o=i=>{const y=()=>{var x;const[f,v]=(x=i.caretPosition)==null?void 0:x.split("-");return v==="center"?{top:"50%",left:"50%"}:{[f]:"32px",[Se[v]]:"32px"}};return n.jsx("div",{style:{width:"24px",height:"24px",position:"fixed",...y()},children:n.jsx(ne,{...i,children:i.children})})},s=o.bind({});s.args={children:t(),caretPosition:"top-leading",menuItems:r};const l=o.bind({});l.args={children:t(),caretPosition:"top-trailing",menuItems:r};const c=o.bind({});c.args={children:t(),caretPosition:"bottom-trailing",menuItems:r};const p=o.bind({});p.args={children:t(),caretPosition:"bottom-leading",menuItems:r};const d=o.bind({});d.args={children:t(),caretPosition:"top-center",menuItems:r};const u=o.bind({});u.args={children:t(),caretPosition:"bottom-center",menuItems:r};const m=o.bind({});m.args={children:t(),caretPosition:"top-leading",menuItems:r,type:"primary"};const g=o.bind({});g.args={children:t(),caretPosition:"bottom-leading",initialOpen:!0,menuItems:r};const h=o.bind({});h.args={children:t(),caretPosition:"bottom-leading",menuItems:Ce};var O,C,S;s.parameters={...s.parameters,docs:{...(O=s.parameters)==null?void 0:O.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(S=(C=s.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var _,T,R;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(R=(T=l.parameters)==null?void 0:T.docs)==null?void 0:R.source}}};var j,N,A;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(A=(N=c.parameters)==null?void 0:N.docs)==null?void 0:A.source}}};var L,q,E;p.parameters={...p.parameters,docs:{...(L=p.parameters)==null?void 0:L.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(E=(q=p.parameters)==null?void 0:q.docs)==null?void 0:E.source}}};var k,F,B;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(B=(F=d.parameters)==null?void 0:F.docs)==null?void 0:B.source}}};var V,D,H;u.parameters={...u.parameters,docs:{...(V=u.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(H=(D=u.parameters)==null?void 0:D.docs)==null?void 0:H.source}}};var U,W,$;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...($=(W=m.parameters)==null?void 0:W.docs)==null?void 0:$.source}}};var K,Y,G;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(G=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:G.source}}};var J,Q,X;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`args => {
  const getIconPositionStyles = () => {
    const [vertical, horizontal] = args.caretPosition?.split("-");
    if (horizontal === "center") {
      return {
        top: "50%",
        left: "50%"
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
      <OverflowMenu {...args}>
        {args.children}
      </OverflowMenu>
    </div>;
}`,...(X=(Q=h.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};const De=["CaretAtTopLeading","CaretAtTopTrailing","CaretAtBottomTrailing","CaretAtBottomLeading","CaretAtTopCenter","CaretAtBottomCenter","Primary","OpenByDefault","WithoutIcon"];export{u as CaretAtBottomCenter,p as CaretAtBottomLeading,c as CaretAtBottomTrailing,d as CaretAtTopCenter,s as CaretAtTopLeading,l as CaretAtTopTrailing,g as OpenByDefault,m as Primary,h as WithoutIcon,De as __namedExportsOrder,Ve as default};
