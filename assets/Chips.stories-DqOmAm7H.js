import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{r as fe}from"./iframe-D-eDQpsI.js";import{g as el}from"./utils-Bj5k7orJ.js";import{F as l}from"./infoFlexiColor-CUeClx1u.js";import{o as sl,t as tl}from"./utils-DeMylK9-.js";import{c as Ce}from"./classNames-BKbzXw1d.js";import ll from"./Badge-bD09g5XI.js";import"./preload-helper-Dp1pzeXC.js";const al="_chips_qzc7c_5",rl="_offset_qzc7c_5",cl="_selected_qzc7c_5",nl="_disabled_qzc7c_5",ol="_normal_qzc7c_5",dl="_regular_qzc7c_5",il="_small_qzc7c_16",gl="_row_qzc7c_27",ul="_col_qzc7c_32",pl="_labelContainer_qzc7c_56",ml="_label_qzc7c_56",bl="_title_qzc7c_72",fl="_leadingIcon_qzc7c_78",Cl="_trailingIcon_qzc7c_78",Sl="_badge_qzc7c_97",hl="_hasLeadingElements_qzc7c_101",kl="_hasTrailingElements_qzc7c_104",yl="_dotted_qzc7c_157",a={chips:al,offset:rl,selected:cl,disabled:nl,normal:ol,regular:dl,small:il,row:gl,col:ul,labelContainer:pl,label:ml,title:bl,leadingIcon:fl,trailingIcon:Cl,badge:Sl,hasLeadingElements:hl,hasTrailingElements:kl,dotted:yl},re=r=>{const{type:d="normal",customClass:te="",size:ce="regular",dottedOutline:le=!1,enabled:o=!0,selected:ae=!1,label:oe="",title:de,LeadingIcon:ne,TrailingIcon:ie,badgeProps:ge,itemLayoutProps:c,borderRadius:ue}=r,pe=()=>{o&&tl(r.onClick,r.label)},me=t=>Object.keys(t||{}).length,Gt=t=>me(t)?s.jsx(ll,{...t,shape:"count",customClass:Ce(t==null?void 0:t.customClass,a.badge)}):null,Jt=(t,be)=>t?Gt(t):be?s.jsx("span",{className:a.trailingIcon,"data-testid":"trailing-icon",children:be}):null,Qt=()=>{const t={};return c&&!ae&&(c.bg_color&&(t.backgroundColor=c.bg_color),c.border_color&&(t.border=`1px solid ${c.border_color}`)),ue&&(t.borderRadius=ue),t},Vt=()=>ae||!(c!=null&&c.label_text_color)?{}:{color:c.label_text_color},Xt=()=>ae||!(c!=null&&c.title_text_color)?{}:{color:c.title_text_color},Zt=()=>s.jsxs(s.Fragment,{children:[ne&&s.jsx("span",{className:a.leadingIcon,"data-testid":"leading-icon",children:ne}),oe&&s.jsxs("span",{className:a.labelContainer,"data-testid":"label-container",children:[s.jsx("span",{className:a.label,"data-testid":"label",style:Vt(),children:oe}),de&&s.jsx("span",{className:a.title,"data-testid":"title",style:Xt(),children:de})]}),Jt(ge,ie)]});return s.jsx("div",{role:"button",tabIndex:o?0:-1,"data-testid":d,className:Ce(a.chips,a[d],a[ce],{[a.dotted]:le,[a.disabled]:!o,[a.selected]:ae,[a.hasLeadingElements]:ne,[a.hasTrailingElements]:ie||me(ge)},te),style:Qt(),onClick:pe,onKeyUp:t=>{sl(t,pe)},children:Zt()})};re.__docgenInfo={description:"",methods:[],displayName:"Chips",props:{label:{required:!0,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"string"},description:""},type:{required:!0,tsType:{name:"union",raw:"'normal' | 'offset'",elements:[{name:"literal",value:"'normal'"},{name:"literal",value:"'offset'"}]},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},size:{required:!1,tsType:{name:"union",raw:"'regular' | 'small'",elements:[{name:"literal",value:"'regular'"},{name:"literal",value:"'small'"}]},description:""},badgeProps:{required:!1,tsType:{name:"Omit",elements:[{name:"BadgeProps"},{name:"literal",value:'"shape"'}],raw:'Omit<BadgeProps, "shape">'},description:""},LeadingIcon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},TrailingIcon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},itemLayoutProps:{required:!1,tsType:{name:"ItemLayoutProps"},description:""},dottedOutline:{required:!1,tsType:{name:"boolean"},description:""},enabled:{required:!1,tsType:{name:"boolean"},description:""},customClass:{required:!1,tsType:{name:"string"},description:""},borderRadius:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(label: string) => void",signature:{arguments:[{type:{name:"string"},name:"label"}],return:{name:"void"}}},description:""}}};const{action:_l}=__STORYBOOK_MODULE_ACTIONS__,Nl={title:"PODS Components/Chips",component:re,argTypes:{type:{control:"select",options:["normal","offset"],description:"Base visual type"},selected:{control:"boolean",description:"Whether the chip is selected"},label:{control:"text",description:"Text label for the chip"},enabled:{control:"boolean",description:"Whether the chip is interactive"},dottedOutline:{control:"boolean",description:"Whether to show a dotted border"},size:{control:"select",options:["regular","small"],description:"Size variant of the chip"},customClass:{control:"text",description:"Additional CSS class names"},title:{control:"text",description:"Title text displayed next to label with 4px gap"},itemLayoutProps:{control:"object",description:"Custom layout properties: bg_color, border_color, label_text_color, title_text_color"},borderRadius:{control:"text",description:'Custom border radius (e.g., "8px"). Default uses theme border-radius.'}},parameters:{docs:{description:{component:el("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=414-58&p=f&t=hPY7xrn2UWbNA7y0-0")}}}},n=r=>s.jsx(re,{...r}),e=r=>{const[d,te]=fe.useState(r.selected);fe.useEffect(()=>{te(r.selected)},[r.selected]);const ce=le=>{var o;te(!d),_l("onClick")(le),(o=r.onClick)==null||o.call(r,le)};return s.jsx(re,{...r,selected:d,onClick:ce})},i=e.bind({});i.args={type:"normal",selected:!1,label:"label",size:"regular"};const g=n.bind({});g.args={type:"normal",selected:!1,label:"label",enabled:!1,size:"regular"};const u=e.bind({});u.args={type:"normal",selected:!1,label:"label",LeadingIcon:s.jsx(l,{}),size:"regular"};const p=e.bind({});p.args={type:"normal",selected:!1,label:"label",TrailingIcon:s.jsx(l,{}),size:"regular"};const m=e.bind({});m.args={type:"normal",selected:!1,label:"label",badgeProps:{label:"3",type:"primary"},size:"regular"};const b=n.bind({});b.args={type:"normal",selected:!1,label:"label",enabled:!1,badgeProps:{label:"3",type:"primary"},size:"regular"};const f=e.bind({});f.args={type:"normal",selected:!1,label:"label",LeadingIcon:s.jsx(l,{}),badgeProps:{label:"3",type:"primary"},size:"regular"};const C=e.bind({});C.args={type:"normal",selected:!1,label:"label",dottedOutline:!0,size:"regular"};const S=e.bind({});S.args={type:"normal",selected:!0,label:"label",size:"regular"};const h=n.bind({});h.args={type:"normal",selected:!0,label:"label",enabled:!1,size:"regular"};const k=e.bind({});k.args={type:"normal",selected:!0,label:"label",LeadingIcon:s.jsx(l,{}),size:"regular"};const y=e.bind({});y.args={type:"normal",selected:!0,label:"label",TrailingIcon:s.jsx(l,{}),size:"regular"};const _=e.bind({});_.args={type:"normal",selected:!0,label:"label",badgeProps:{label:"3",type:"primary"},size:"regular"};const I=n.bind({});I.args={type:"normal",selected:!0,label:"label",enabled:!1,badgeProps:{label:"3",type:"primary"},size:"regular"};const E=e.bind({});E.args={type:"normal",selected:!0,label:"label",LeadingIcon:s.jsx(l,{}),badgeProps:{label:"3",type:"primary"},size:"regular"};const z=e.bind({});z.args={type:"normal",selected:!0,label:"label",dottedOutline:!0,size:"regular"};const W=e.bind({});W.args={type:"normal",selected:!1,label:"Label:",title:"Title",size:"regular"};const L=e.bind({});L.args={type:"normal",selected:!1,label:"Label:",title:"Title",LeadingIcon:s.jsx(l,{}),size:"regular"};const x=e.bind({});x.args={type:"normal",selected:!1,label:"Label",size:"regular",itemLayoutProps:{bg_color:"#E8F5E9",border_color:"#4CAF50",label_text_color:"#2E7D32",title_text_color:"#66BB6A"}};const O=e.bind({});O.args={type:"normal",selected:!1,label:"Label:",title:"Title",size:"regular",itemLayoutProps:{bg_color:"#E3F2FD",border_color:"#2196F3",label_text_color:"#1565C0",title_text_color:"#42A5F5"}};const T=e.bind({});T.args={type:"normal",selected:!1,label:"Label",LeadingIcon:s.jsx(l,{}),size:"regular",itemLayoutProps:{bg_color:"#FFF3E0",border_color:"#FF9800",label_text_color:"#E65100"}};const N=e.bind({});N.args={type:"normal",selected:!0,label:"Label:",title:"Title",size:"regular",itemLayoutProps:{bg_color:"#FFEBEE",border_color:"#F44336",label_text_color:"#C62828",title_text_color:"#EF5350"}};const B=e.bind({});B.args={type:"offset",selected:!1,label:"label",size:"regular"};const P=n.bind({});P.args={type:"offset",selected:!1,label:"label",enabled:!1,size:"regular"};const q=e.bind({});q.args={type:"offset",selected:!1,label:"label",LeadingIcon:s.jsx(l,{}),size:"regular"};const j=e.bind({});j.args={type:"offset",selected:!1,label:"label",TrailingIcon:s.jsx(l,{}),size:"regular"};const D=e.bind({});D.args={type:"offset",selected:!1,label:"label",badgeProps:{label:"3",type:"primary"},size:"regular"};const F=n.bind({});F.args={type:"offset",selected:!1,label:"label",enabled:!1,badgeProps:{label:"3",type:"primary"},size:"regular"};const A=e.bind({});A.args={type:"offset",selected:!1,label:"label",LeadingIcon:s.jsx(l,{}),badgeProps:{label:"3",type:"primary"},size:"regular"};const R=e.bind({});R.args={type:"offset",selected:!1,label:"label",dottedOutline:!0,size:"regular"};const w=e.bind({});w.args={type:"offset",selected:!0,label:"label",size:"regular"};const v=n.bind({});v.args={type:"offset",selected:!0,label:"label",enabled:!1,size:"regular"};const M=e.bind({});M.args={type:"offset",selected:!0,label:"label",LeadingIcon:s.jsx(l,{}),size:"regular"};const U=e.bind({});U.args={type:"offset",selected:!0,label:"label",TrailingIcon:s.jsx(l,{}),size:"regular"};const K=e.bind({});K.args={type:"offset",selected:!0,label:"label",badgeProps:{label:"3",type:"primary"},size:"regular"};const Y=n.bind({});Y.args={type:"offset",selected:!0,label:"label",enabled:!1,badgeProps:{label:"3",type:"primary"},size:"regular"};const H=e.bind({});H.args={type:"offset",selected:!0,label:"label",LeadingIcon:s.jsx(l,{}),badgeProps:{label:"3",type:"primary"},size:"regular"};const $=e.bind({});$.args={type:"offset",selected:!0,label:"label",dottedOutline:!0,size:"regular"};const G=e.bind({});G.args={type:"offset",selected:!1,label:"Label:",title:"Title",size:"regular"};const J=e.bind({});J.args={type:"offset",selected:!1,label:"Label:",title:"Title",LeadingIcon:s.jsx(l,{}),size:"regular"};const Q=e.bind({});Q.args={type:"offset",selected:!1,label:"Label",size:"regular",itemLayoutProps:{bg_color:"#F3E5F5",border_color:"#9C27B0",label_text_color:"#6A1B9A",title_text_color:"#BA68C8"}};const V=e.bind({});V.args={type:"offset",selected:!1,label:"Label:",title:"Title",size:"regular",itemLayoutProps:{bg_color:"#FCE4EC",border_color:"#E91E63",label_text_color:"#C2185B",title_text_color:"#F48FB1"}};const X=e.bind({});X.args={type:"offset",selected:!1,label:"Label",LeadingIcon:s.jsx(l,{}),size:"regular",itemLayoutProps:{bg_color:"#E0F2F1",border_color:"#009688",label_text_color:"#00695C"}};const Z=e.bind({});Z.args={type:"normal",selected:!1,label:"label",borderRadius:"18px",size:"regular"};const ee=e.bind({});ee.args={type:"offset",selected:!1,label:"label",borderRadius:"18px",size:"regular"};const se=e.bind({});se.args={type:"offset",selected:!0,label:"Label:",title:"Title",size:"regular",itemLayoutProps:{bg_color:"#FFEBEE",border_color:"#F44336",label_text_color:"#C62828",title_text_color:"#EF5350"}};var Se,he,ke;i.parameters={...i.parameters,docs:{...(Se=i.parameters)==null?void 0:Se.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ke=(he=i.parameters)==null?void 0:he.docs)==null?void 0:ke.source}}};var ye,_e,Ie;g.parameters={...g.parameters,docs:{...(ye=g.parameters)==null?void 0:ye.docs,source:{originalSource:"args => <Chips {...args} />",...(Ie=(_e=g.parameters)==null?void 0:_e.docs)==null?void 0:Ie.source}}};var Ee,ze,We;u.parameters={...u.parameters,docs:{...(Ee=u.parameters)==null?void 0:Ee.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(We=(ze=u.parameters)==null?void 0:ze.docs)==null?void 0:We.source}}};var Le,xe,Oe;p.parameters={...p.parameters,docs:{...(Le=p.parameters)==null?void 0:Le.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Oe=(xe=p.parameters)==null?void 0:xe.docs)==null?void 0:Oe.source}}};var Te,Ne,Be;m.parameters={...m.parameters,docs:{...(Te=m.parameters)==null?void 0:Te.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Be=(Ne=m.parameters)==null?void 0:Ne.docs)==null?void 0:Be.source}}};var Pe,qe,je;b.parameters={...b.parameters,docs:{...(Pe=b.parameters)==null?void 0:Pe.docs,source:{originalSource:"args => <Chips {...args} />",...(je=(qe=b.parameters)==null?void 0:qe.docs)==null?void 0:je.source}}};var De,Fe,Ae;f.parameters={...f.parameters,docs:{...(De=f.parameters)==null?void 0:De.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ae=(Fe=f.parameters)==null?void 0:Fe.docs)==null?void 0:Ae.source}}};var Re,we,ve;C.parameters={...C.parameters,docs:{...(Re=C.parameters)==null?void 0:Re.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ve=(we=C.parameters)==null?void 0:we.docs)==null?void 0:ve.source}}};var Me,Ue,Ke;S.parameters={...S.parameters,docs:{...(Me=S.parameters)==null?void 0:Me.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ke=(Ue=S.parameters)==null?void 0:Ue.docs)==null?void 0:Ke.source}}};var Ye,He,$e;h.parameters={...h.parameters,docs:{...(Ye=h.parameters)==null?void 0:Ye.docs,source:{originalSource:"args => <Chips {...args} />",...($e=(He=h.parameters)==null?void 0:He.docs)==null?void 0:$e.source}}};var Ge,Je,Qe;k.parameters={...k.parameters,docs:{...(Ge=k.parameters)==null?void 0:Ge.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Qe=(Je=k.parameters)==null?void 0:Je.docs)==null?void 0:Qe.source}}};var Ve,Xe,Ze;y.parameters={...y.parameters,docs:{...(Ve=y.parameters)==null?void 0:Ve.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ze=(Xe=y.parameters)==null?void 0:Xe.docs)==null?void 0:Ze.source}}};var es,ss,ts;_.parameters={..._.parameters,docs:{...(es=_.parameters)==null?void 0:es.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ts=(ss=_.parameters)==null?void 0:ss.docs)==null?void 0:ts.source}}};var ls,as,rs;I.parameters={...I.parameters,docs:{...(ls=I.parameters)==null?void 0:ls.docs,source:{originalSource:"args => <Chips {...args} />",...(rs=(as=I.parameters)==null?void 0:as.docs)==null?void 0:rs.source}}};var cs,ns,os;E.parameters={...E.parameters,docs:{...(cs=E.parameters)==null?void 0:cs.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(os=(ns=E.parameters)==null?void 0:ns.docs)==null?void 0:os.source}}};var ds,is,gs;z.parameters={...z.parameters,docs:{...(ds=z.parameters)==null?void 0:ds.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(gs=(is=z.parameters)==null?void 0:is.docs)==null?void 0:gs.source}}};var us,ps,ms;W.parameters={...W.parameters,docs:{...(us=W.parameters)==null?void 0:us.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ms=(ps=W.parameters)==null?void 0:ps.docs)==null?void 0:ms.source}}};var bs,fs,Cs;L.parameters={...L.parameters,docs:{...(bs=L.parameters)==null?void 0:bs.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Cs=(fs=L.parameters)==null?void 0:fs.docs)==null?void 0:Cs.source}}};var Ss,hs,ks;x.parameters={...x.parameters,docs:{...(Ss=x.parameters)==null?void 0:Ss.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ks=(hs=x.parameters)==null?void 0:hs.docs)==null?void 0:ks.source}}};var ys,_s,Is;O.parameters={...O.parameters,docs:{...(ys=O.parameters)==null?void 0:ys.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Is=(_s=O.parameters)==null?void 0:_s.docs)==null?void 0:Is.source}}};var Es,zs,Ws;T.parameters={...T.parameters,docs:{...(Es=T.parameters)==null?void 0:Es.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ws=(zs=T.parameters)==null?void 0:zs.docs)==null?void 0:Ws.source}}};var Ls,xs,Os;N.parameters={...N.parameters,docs:{...(Ls=N.parameters)==null?void 0:Ls.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Os=(xs=N.parameters)==null?void 0:xs.docs)==null?void 0:Os.source}}};var Ts,Ns,Bs;B.parameters={...B.parameters,docs:{...(Ts=B.parameters)==null?void 0:Ts.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Bs=(Ns=B.parameters)==null?void 0:Ns.docs)==null?void 0:Bs.source}}};var Ps,qs,js;P.parameters={...P.parameters,docs:{...(Ps=P.parameters)==null?void 0:Ps.docs,source:{originalSource:"args => <Chips {...args} />",...(js=(qs=P.parameters)==null?void 0:qs.docs)==null?void 0:js.source}}};var Ds,Fs,As;q.parameters={...q.parameters,docs:{...(Ds=q.parameters)==null?void 0:Ds.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(As=(Fs=q.parameters)==null?void 0:Fs.docs)==null?void 0:As.source}}};var Rs,ws,vs;j.parameters={...j.parameters,docs:{...(Rs=j.parameters)==null?void 0:Rs.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(vs=(ws=j.parameters)==null?void 0:ws.docs)==null?void 0:vs.source}}};var Ms,Us,Ks;D.parameters={...D.parameters,docs:{...(Ms=D.parameters)==null?void 0:Ms.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ks=(Us=D.parameters)==null?void 0:Us.docs)==null?void 0:Ks.source}}};var Ys,Hs,$s;F.parameters={...F.parameters,docs:{...(Ys=F.parameters)==null?void 0:Ys.docs,source:{originalSource:"args => <Chips {...args} />",...($s=(Hs=F.parameters)==null?void 0:Hs.docs)==null?void 0:$s.source}}};var Gs,Js,Qs;A.parameters={...A.parameters,docs:{...(Gs=A.parameters)==null?void 0:Gs.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Qs=(Js=A.parameters)==null?void 0:Js.docs)==null?void 0:Qs.source}}};var Vs,Xs,Zs;R.parameters={...R.parameters,docs:{...(Vs=R.parameters)==null?void 0:Vs.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Zs=(Xs=R.parameters)==null?void 0:Xs.docs)==null?void 0:Zs.source}}};var et,st,tt;w.parameters={...w.parameters,docs:{...(et=w.parameters)==null?void 0:et.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(tt=(st=w.parameters)==null?void 0:st.docs)==null?void 0:tt.source}}};var lt,at,rt;v.parameters={...v.parameters,docs:{...(lt=v.parameters)==null?void 0:lt.docs,source:{originalSource:"args => <Chips {...args} />",...(rt=(at=v.parameters)==null?void 0:at.docs)==null?void 0:rt.source}}};var ct,nt,ot;M.parameters={...M.parameters,docs:{...(ct=M.parameters)==null?void 0:ct.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(ot=(nt=M.parameters)==null?void 0:nt.docs)==null?void 0:ot.source}}};var dt,it,gt;U.parameters={...U.parameters,docs:{...(dt=U.parameters)==null?void 0:dt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(gt=(it=U.parameters)==null?void 0:it.docs)==null?void 0:gt.source}}};var ut,pt,mt;K.parameters={...K.parameters,docs:{...(ut=K.parameters)==null?void 0:ut.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(mt=(pt=K.parameters)==null?void 0:pt.docs)==null?void 0:mt.source}}};var bt,ft,Ct;Y.parameters={...Y.parameters,docs:{...(bt=Y.parameters)==null?void 0:bt.docs,source:{originalSource:"args => <Chips {...args} />",...(Ct=(ft=Y.parameters)==null?void 0:ft.docs)==null?void 0:Ct.source}}};var St,ht,kt;H.parameters={...H.parameters,docs:{...(St=H.parameters)==null?void 0:St.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(kt=(ht=H.parameters)==null?void 0:ht.docs)==null?void 0:kt.source}}};var yt,_t,It;$.parameters={...$.parameters,docs:{...(yt=$.parameters)==null?void 0:yt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(It=(_t=$.parameters)==null?void 0:_t.docs)==null?void 0:It.source}}};var Et,zt,Wt;G.parameters={...G.parameters,docs:{...(Et=G.parameters)==null?void 0:Et.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Wt=(zt=G.parameters)==null?void 0:zt.docs)==null?void 0:Wt.source}}};var Lt,xt,Ot;J.parameters={...J.parameters,docs:{...(Lt=J.parameters)==null?void 0:Lt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Ot=(xt=J.parameters)==null?void 0:xt.docs)==null?void 0:Ot.source}}};var Tt,Nt,Bt;Q.parameters={...Q.parameters,docs:{...(Tt=Q.parameters)==null?void 0:Tt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Bt=(Nt=Q.parameters)==null?void 0:Nt.docs)==null?void 0:Bt.source}}};var Pt,qt,jt;V.parameters={...V.parameters,docs:{...(Pt=V.parameters)==null?void 0:Pt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(jt=(qt=V.parameters)==null?void 0:qt.docs)==null?void 0:jt.source}}};var Dt,Ft,At;X.parameters={...X.parameters,docs:{...(Dt=X.parameters)==null?void 0:Dt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(At=(Ft=X.parameters)==null?void 0:Ft.docs)==null?void 0:At.source}}};var Rt,wt,vt;Z.parameters={...Z.parameters,docs:{...(Rt=Z.parameters)==null?void 0:Rt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(vt=(wt=Z.parameters)==null?void 0:wt.docs)==null?void 0:vt.source}}};var Mt,Ut,Kt;ee.parameters={...ee.parameters,docs:{...(Mt=ee.parameters)==null?void 0:Mt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...(Kt=(Ut=ee.parameters)==null?void 0:Ut.docs)==null?void 0:Kt.source}}};var Yt,Ht,$t;se.parameters={...se.parameters,docs:{...(Yt=se.parameters)==null?void 0:Yt.docs,source:{originalSource:`args => {
  const [selected, setSelected] = useState(args.selected);
  useEffect(() => {
    setSelected(args.selected);
  }, [args.selected]);
  const handleClick = (label: string) => {
    setSelected(!selected);
    action('onClick')(label);
    args.onClick?.(label);
  };
  return <Chips {...args} selected={selected} onClick={handleClick} />;
}`,...($t=(Ht=se.parameters)==null?void 0:Ht.docs)==null?void 0:$t.source}}};const Bl=["Normal","NormalDisabled","NormalWithLeadingIcon","NormalWithTrailingIcon","NormalWithBadge","NormalDisabledWithBadge","NormalWithIconAndBadge","NormalDotted","NormalSelected","NormalSelectedDisabled","NormalSelectedWithLeadingIcon","NormalSelectedWithTrailingIcon","NormalSelectedWithBadge","NormalSelectedDisabledWithBadge","NormalSelectedWithIconAndBadge","NormalSelectedDotted","NormalWithTitle","NormalWithTitleAndIcon","NormalWithItemLayoutProps","NormalWithItemLayoutPropsAndTitle","NormalWithItemLayoutPropsAndIcon","NormalSelectedIgnoresItemLayoutProps","Offset","OffsetDisabled","OffsetWithLeadingIcon","OffsetWithTrailingIcon","OffsetWithBadge","OffsetDisabledWithBadge","OffsetWithIconAndBadge","OffsetDotted","OffsetSelected","OffsetSelectedDisabled","OffsetSelectedWithLeadingIcon","OffsetSelectedWithTrailingIcon","OffsetSelectedWithBadge","OffsetSelectedDisabledWithBadge","OffsetSelectedWithIconAndBadge","OffsetSelectedDotted","OffsetWithTitle","OffsetWithTitleAndIcon","OffsetWithItemLayoutProps","OffsetWithItemLayoutPropsAndTitle","OffsetWithItemLayoutPropsAndIcon","NormalWithBorderRadius","OffsetWithBorderRadius","OffsetSelectedIgnoresItemLayoutProps"];export{i as Normal,g as NormalDisabled,b as NormalDisabledWithBadge,C as NormalDotted,S as NormalSelected,h as NormalSelectedDisabled,I as NormalSelectedDisabledWithBadge,z as NormalSelectedDotted,N as NormalSelectedIgnoresItemLayoutProps,_ as NormalSelectedWithBadge,E as NormalSelectedWithIconAndBadge,k as NormalSelectedWithLeadingIcon,y as NormalSelectedWithTrailingIcon,m as NormalWithBadge,Z as NormalWithBorderRadius,f as NormalWithIconAndBadge,x as NormalWithItemLayoutProps,T as NormalWithItemLayoutPropsAndIcon,O as NormalWithItemLayoutPropsAndTitle,u as NormalWithLeadingIcon,W as NormalWithTitle,L as NormalWithTitleAndIcon,p as NormalWithTrailingIcon,B as Offset,P as OffsetDisabled,F as OffsetDisabledWithBadge,R as OffsetDotted,w as OffsetSelected,v as OffsetSelectedDisabled,Y as OffsetSelectedDisabledWithBadge,$ as OffsetSelectedDotted,se as OffsetSelectedIgnoresItemLayoutProps,K as OffsetSelectedWithBadge,H as OffsetSelectedWithIconAndBadge,M as OffsetSelectedWithLeadingIcon,U as OffsetSelectedWithTrailingIcon,D as OffsetWithBadge,ee as OffsetWithBorderRadius,A as OffsetWithIconAndBadge,Q as OffsetWithItemLayoutProps,X as OffsetWithItemLayoutPropsAndIcon,V as OffsetWithItemLayoutPropsAndTitle,q as OffsetWithLeadingIcon,G as OffsetWithTitle,J as OffsetWithTitleAndIcon,j as OffsetWithTrailingIcon,Bl as __namedExportsOrder,Nl as default};
