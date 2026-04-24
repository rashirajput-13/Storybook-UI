import{j as t}from"./jsx-runtime-D_zvdyIk.js";import{R as bt,r as N}from"./iframe-D-eDQpsI.js";import{t as E}from"./utils-DeMylK9-.js";import{c as V}from"./classNames-BKbzXw1d.js";import{B as vt}from"./Button-C6Xy9fwd.js";import{F as n}from"./infoFlexiColor-CUeClx1u.js";import{g as kt}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./Loader-BB4jwPuL.js";const ft="_snackbar_13omo_5",yt="_label_13omo_5",St="_row_13omo_13",Mt="_col_13omo_18",Tt="_showSnackbar_13omo_1",_t="_icon_13omo_58",wt="_actionButton_13omo_68",jt="_leftAlign_13omo_72",Ct="_floating_13omo_75",Ft="_showFloatingSnackbar_13omo_1",It="_clamp_13omo_83",At="_hide_13omo_97",Bt="_hideSnackbar_13omo_1",Wt="_hideFloatingSnackbar_13omo_1",Nt="_extraMarginBottom_13omo_107",Lt="_extraPaddingTop_13omo_110",Ht="_positive_13omo_113",qt="_negative_13omo_116",Rt="_notice_13omo_119",Pt="_neutral_13omo_122",Et="_brand_13omo_125",a={snackbar:ft,label:yt,row:St,col:Mt,showSnackbar:Tt,icon:_t,actionButton:wt,leftAlign:jt,floating:Ct,showFloatingSnackbar:Ft,clamp:It,hide:At,hideSnackbar:Bt,hideFloatingSnackbar:Wt,extraMarginBottom:Nt,extraPaddingTop:Lt,positive:Ht,negative:qt,notice:Rt,neutral:Pt,brand:Et},lt=({text:r="",context:dt="positive",autoHide:L=!1,autoHideAfter:H=5e3,reserveSpaceForStatusBar:ut=!1,TrailingIcon:q,customClass:pt="",onHide:B,noClamp:ht,position:R="fixed",reserveSpaceForBottomBar:mt=!1,LeadingIcon:W,actionButton:I})=>{const[xt,P]=N.useState(!0);return N.useEffect(()=>{if(L){const A=setTimeout(()=>{P(!1),E(B)},H);return()=>clearTimeout(A)}},[L,H,B]),N.useEffect(()=>{const A=!!r;P(A),A||E(B)},[r]),t.jsxs("div",{role:"alert","data-testid":"snackbar-container",className:V(a.snackbar,`${a[dt]}`,`${a[R]}`,{[a.hide]:!xt,[a.extraPaddingTop]:ut,[a.extraMarginBottom]:mt,[a.clamp]:!ht,[a.leftAlign]:I||R==="floating"},pt),children:[W&&t.jsx("span",{"data-testid":"leading-icon",className:a.icon,children:W}),t.jsx("span",{className:a.label,"data-testid":"label",children:r}),!W&&q&&t.jsx("span",{"data-testid":"trailing-icon",className:a.icon,children:q}),I&&t.jsx(vt,{type:"stroke",customClass:V(a.actionButton,I.customClass),size:"small",...I})]})},gt=bt.memo(lt);lt.__docgenInfo={description:"",methods:[],displayName:"Snackbar",props:{context:{required:!1,tsType:{name:"union",raw:'"positive" | "negative" | "notice" | "neutral" | "brand"',elements:[{name:"literal",value:'"positive"'},{name:"literal",value:'"negative"'},{name:"literal",value:'"notice"'},{name:"literal",value:'"neutral"'},{name:"literal",value:'"brand"'}]},description:"",defaultValue:{value:'"positive"',computed:!1}},text:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},TrailingIcon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},LeadingIcon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},reserveSpaceForStatusBar:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},autoHide:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},autoHideAfter:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5000",computed:!1}},onHide:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},noClamp:{required:!1,tsType:{name:"boolean"},description:""},position:{required:!1,tsType:{name:"union",raw:'"fixed" | "floating"',elements:[{name:"literal",value:'"fixed"'},{name:"literal",value:'"floating"'}]},description:"",defaultValue:{value:'"fixed"',computed:!1}},reserveSpaceForBottomBar:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},actionButton:{required:!1,tsType:{name:"unknown"},description:""}}};const Gt={title:"PODS Components/Snackbar",component:gt,argTypes:{text:{description:"Text to be shown"},TrailingIcon:{description:"Icon to be shown"},autoHide:{description:"Pass true to auto hide the Snackbar after the default interval"},autoHideAfter:{description:"Use this prop to pass custom interval for autoHide"},reserveSpaceForStatusBar:{description:"To show / hide extra padding at the top for status bar"},context:{description:"Theme in which the Snackbar should be shown. Available values are"},onHide:{description:"Callback that will get triggered when snackbar hides"},noClamp:{description:"By default, Snackbar will clamp the number of lines to two. You can override that behaviour using this prop"}},parameters:{docs:{description:{component:kt("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=390-107&p=f&t=6adt4QAZcNl83MRU-0")},story:{inline:!1,height:"100px"}}}},e=r=>t.jsx("div",{style:{display:"flex",justifyContent:"center",paddingTop:"10px",width:"100%",background:r.context==="neutral"?"lightgray":"var(--background-neutral-inverse)",height:"100vh"},children:t.jsx(gt,{...r})}),i=e.bind({});i.args={context:"positive",text:"Multiline snackbar text goes here"};const s=e.bind({});s.args={context:"negative",text:"Multiline snackbar text goes here"};const o=e.bind({});o.args={context:"notice",text:"Multiline snackbar text goes here"};const c=e.bind({});c.args={context:"neutral",text:"Multiline snackbar text goes here"};const l=e.bind({});l.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{})};const g=e.bind({});g.args={context:"positive",text:"Multiline snackbar text goes here",LeadingIcon:t.jsx(n,{})};const d=e.bind({});d.args={context:"positive",text:"Multiline snackbar text goes here",LeadingIcon:t.jsx(n,{}),actionButton:{emphasis:"low",label:"Label",onClick:()=>{}}};const u=e.bind({});u.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),autoHide:!0};const p=e.bind({});p.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),autoHide:!0,autoHideAfter:1e3};const h=e.bind({});h.args={context:"positive",text:`Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. `,TrailingIcon:t.jsx(n,{})};const m=e.bind({});m.args={context:"positive",text:`Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. `,TrailingIcon:t.jsx(n,{}),noClamp:!0};const x=e.bind({});x.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),reserveSpaceForStatusBar:!0};const b=e.bind({});b.args={context:"positive",text:"Multiline snackbar text goes here",position:"floating"};const v=e.bind({});v.args={context:"negative",text:"Multiline snackbar text goes here",position:"floating"};const k=e.bind({});k.args={context:"notice",text:"Multiline snackbar text goes here",position:"floating"};const f=e.bind({});f.args={context:"neutral",text:"Multiline snackbar text goes here",position:"floating"};const y=e.bind({});y.args={context:"brand",text:"Multiline snackbar text goes here",position:"floating"};const S=e.bind({});S.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),position:"floating"};const M=e.bind({});M.args={context:"positive",text:"Multiline snackbar text goes here",LeadingIcon:t.jsx(n,{}),position:"floating"};const T=e.bind({});T.args={context:"positive",text:"Multiline snackbar text goes here",LeadingIcon:t.jsx(n,{}),actionButton:{emphasis:"low",label:"Label",onClick:()=>{}},position:"floating"};const _=e.bind({});_.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),autoHide:!0,position:"floating"};const w=e.bind({});w.args={context:"positive",text:"Multiline snackbar text goes here",TrailingIcon:t.jsx(n,{}),autoHide:!0,autoHideAfter:1e3,position:"floating"};const j=e.bind({});j.args={context:"positive",text:`Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. `,TrailingIcon:t.jsx(n,{}),position:"floating"};const C=e.bind({});C.args={context:"positive",text:`Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. 
  Multiline snackbar text goes here. Multiline snackbar text goes here. `,TrailingIcon:t.jsx(n,{}),noClamp:!0,position:"floating"};const F=e.bind({});F.args={context:"positive",text:"Multiline snackbar text goes here",position:"floating",reserveSpaceForBottomBar:!0};var O,$,D;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(D=($=i.parameters)==null?void 0:$.docs)==null?void 0:D.source}}};var U,z,Q;s.parameters={...s.parameters,docs:{...(U=s.parameters)==null?void 0:U.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Q=(z=s.parameters)==null?void 0:z.docs)==null?void 0:Q.source}}};var Y,Z,G;o.parameters={...o.parameters,docs:{...(Y=o.parameters)==null?void 0:Y.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(G=(Z=o.parameters)==null?void 0:Z.docs)==null?void 0:G.source}}};var J,K,X;c.parameters={...c.parameters,docs:{...(J=c.parameters)==null?void 0:J.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(X=(K=c.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};var ee,te,ne;l.parameters={...l.parameters,docs:{...(ee=l.parameters)==null?void 0:ee.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(ne=(te=l.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var ae,re,ie;g.parameters={...g.parameters,docs:{...(ae=g.parameters)==null?void 0:ae.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(ie=(re=g.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var se,oe,ce;d.parameters={...d.parameters,docs:{...(se=d.parameters)==null?void 0:se.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(ce=(oe=d.parameters)==null?void 0:oe.docs)==null?void 0:ce.source}}};var le,ge,de;u.parameters={...u.parameters,docs:{...(le=u.parameters)==null?void 0:le.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(de=(ge=u.parameters)==null?void 0:ge.docs)==null?void 0:de.source}}};var ue,pe,he;p.parameters={...p.parameters,docs:{...(ue=p.parameters)==null?void 0:ue.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(he=(pe=p.parameters)==null?void 0:pe.docs)==null?void 0:he.source}}};var me,xe,be;h.parameters={...h.parameters,docs:{...(me=h.parameters)==null?void 0:me.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(be=(xe=h.parameters)==null?void 0:xe.docs)==null?void 0:be.source}}};var ve,ke,fe;m.parameters={...m.parameters,docs:{...(ve=m.parameters)==null?void 0:ve.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(fe=(ke=m.parameters)==null?void 0:ke.docs)==null?void 0:fe.source}}};var ye,Se,Me;x.parameters={...x.parameters,docs:{...(ye=x.parameters)==null?void 0:ye.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Me=(Se=x.parameters)==null?void 0:Se.docs)==null?void 0:Me.source}}};var Te,_e,we;b.parameters={...b.parameters,docs:{...(Te=b.parameters)==null?void 0:Te.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(we=(_e=b.parameters)==null?void 0:_e.docs)==null?void 0:we.source}}};var je,Ce,Fe;v.parameters={...v.parameters,docs:{...(je=v.parameters)==null?void 0:je.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Fe=(Ce=v.parameters)==null?void 0:Ce.docs)==null?void 0:Fe.source}}};var Ie,Ae,Be;k.parameters={...k.parameters,docs:{...(Ie=k.parameters)==null?void 0:Ie.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Be=(Ae=k.parameters)==null?void 0:Ae.docs)==null?void 0:Be.source}}};var We,Ne,Le;f.parameters={...f.parameters,docs:{...(We=f.parameters)==null?void 0:We.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Le=(Ne=f.parameters)==null?void 0:Ne.docs)==null?void 0:Le.source}}};var He,qe,Re;y.parameters={...y.parameters,docs:{...(He=y.parameters)==null?void 0:He.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Re=(qe=y.parameters)==null?void 0:qe.docs)==null?void 0:Re.source}}};var Pe,Ee,Ve;S.parameters={...S.parameters,docs:{...(Pe=S.parameters)==null?void 0:Pe.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Ve=(Ee=S.parameters)==null?void 0:Ee.docs)==null?void 0:Ve.source}}};var Oe,$e,De;M.parameters={...M.parameters,docs:{...(Oe=M.parameters)==null?void 0:Oe.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(De=($e=M.parameters)==null?void 0:$e.docs)==null?void 0:De.source}}};var Ue,ze,Qe;T.parameters={...T.parameters,docs:{...(Ue=T.parameters)==null?void 0:Ue.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Qe=(ze=T.parameters)==null?void 0:ze.docs)==null?void 0:Qe.source}}};var Ye,Ze,Ge;_.parameters={..._.parameters,docs:{...(Ye=_.parameters)==null?void 0:Ye.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Ge=(Ze=_.parameters)==null?void 0:Ze.docs)==null?void 0:Ge.source}}};var Je,Ke,Xe;w.parameters={...w.parameters,docs:{...(Je=w.parameters)==null?void 0:Je.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(Xe=(Ke=w.parameters)==null?void 0:Ke.docs)==null?void 0:Xe.source}}};var et,tt,nt;j.parameters={...j.parameters,docs:{...(et=j.parameters)==null?void 0:et.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(nt=(tt=j.parameters)==null?void 0:tt.docs)==null?void 0:nt.source}}};var at,rt,it;C.parameters={...C.parameters,docs:{...(at=C.parameters)==null?void 0:at.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(it=(rt=C.parameters)==null?void 0:rt.docs)==null?void 0:it.source}}};var st,ot,ct;F.parameters={...F.parameters,docs:{...(st=F.parameters)==null?void 0:st.docs,source:{originalSource:`args => {
  return <div style={{
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px",
    width: "100%",
    background: args.context === "neutral" ? "lightgray" : "var(--background-neutral-inverse)",
    height: "100vh"
  }}>
      <Snackbar {...args} />
    </div>;
}`,...(ct=(ot=F.parameters)==null?void 0:ot.docs)==null?void 0:ct.source}}};const Jt=["Positive","Negative","Notice","Neutral","WithTrailingIcon","WithLeadingIcon","WithAction","AutoHide","AutoHideAfter","MultiLineWithClamping","MultiLineWithNoClamping","WithStatusbarSpace","FloatingPositive","FloatingNegative","FloatingNotice","FloatingNeutral","FloatingBrand","FloatingWithTrailingIcon","FloatingWithLeadingIcon","FloatingWithAction","FloatingAutoHide","FloatingAutoHideAfter","FloatingMultiLineWithClamping","FloatingMultiLineWithNoClamping","FloatingWithBottomBarSpace"];export{u as AutoHide,p as AutoHideAfter,_ as FloatingAutoHide,w as FloatingAutoHideAfter,y as FloatingBrand,j as FloatingMultiLineWithClamping,C as FloatingMultiLineWithNoClamping,v as FloatingNegative,f as FloatingNeutral,k as FloatingNotice,b as FloatingPositive,T as FloatingWithAction,F as FloatingWithBottomBarSpace,M as FloatingWithLeadingIcon,S as FloatingWithTrailingIcon,h as MultiLineWithClamping,m as MultiLineWithNoClamping,s as Negative,c as Neutral,o as Notice,i as Positive,d as WithAction,g as WithLeadingIcon,x as WithStatusbarSpace,l as WithTrailingIcon,Jt as __namedExportsOrder,Gt as default};
