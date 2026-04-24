import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as ut}from"./iframe-D-eDQpsI.js";import{c as w}from"./classNames-BKbzXw1d.js";import{t as gt}from"./utils-DeMylK9-.js";import{F as dt}from"./close-Sjm8AGXN.js";import{B as mt}from"./Button-C6Xy9fwd.js";import{F as s}from"./infoFlexiColor-CUeClx1u.js";import{g as pt}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./Loader-BB4jwPuL.js";const vt="_alertsContainer_1jly0_5",It="_contentSection_1jly0_5",bt="_headings_1jly0_5",Tt="_subTitle_1jly0_5",At="_title_1jly0_5",St="_row_1jly0_16",yt="_col_1jly0_21",ht="_block_1jly0_45",ft="_inline_1jly0_49",xt="_primary_1jly0_55",_t="_negative_1jly0_58",jt="_notice_1jly0_61",Ct="_positive_1jly0_64",Lt="_verticalPadding_1jly0_77",kt="_leadingIcon_1jly0_80",Bt="_large_1jly0_94",Wt="_actionSection_1jly0_115",wt="_actionCta_1jly0_125",Nt="_crossIcon_1jly0_131",r={alertsContainer:vt,contentSection:It,headings:bt,subTitle:Tt,title:At,row:St,col:yt,block:ht,inline:ft,primary:xt,negative:_t,notice:jt,positive:Ct,verticalPadding:Lt,leadingIcon:kt,large:Bt,actionSection:Wt,actionCta:wt,crossIcon:Nt},N=i=>{const{active:B,title:n,subTitle:P,context:rt="primary",layout:it="block",LeadingIcon:q,LargeLeadingIcon:nt,showDismissIcon:E,triggerClose:at,customClass:ot="",action:W}=i;if(!B)return null;const F=D=>typeof D<"u"&&Object.keys(D).length>0,ct=()=>F(W)?e.jsx(mt,{size:"small",...W}):null,lt=()=>!F(W)&&!E?null:e.jsxs("section",{className:r.actionSection,children:[ct(),E?e.jsx("span",{className:r.crossIcon,children:e.jsx(dt,{"data-testid":"close-icon",onClick:()=>{gt(at)}})}):null]});return e.jsxs("div",{role:"alert","data-testid":"alerts-container",className:w(r.alertsContainer,r[it],r[rt],ot),children:[e.jsxs("section",{className:w(r.contentSection,{[r.verticalPadding]:!n}),children:[q?e.jsx("div",{"data-testid":"leading-icon",className:w(r.leadingIcon,{[r.large]:nt}),children:q}):null,e.jsxs("div",{className:r.headings,children:[n?e.jsx("h5",{className:r.title,"data-testid":"title",children:n}):null,P?e.jsx("p",{className:r.subTitle,"data-testid":"sub-title",children:P}):null]})]}),lt()]})};N.__docgenInfo={description:"",methods:[],displayName:"Alerts",props:{context:{required:!0,tsType:{name:"union",raw:'"positive" | "negative" | "notice" | "primary"',elements:[{name:"literal",value:'"positive"'},{name:"literal",value:'"negative"'},{name:"literal",value:'"notice"'},{name:"literal",value:'"primary"'}]},description:""},customClass:{required:!1,tsType:{name:"string"},description:""},title:{required:!1,tsType:{name:"string"},description:""},subTitle:{required:!0,tsType:{name:"string"},description:""},LeadingIcon:{required:!1,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:""},LargeLeadingIcon:{required:!1,tsType:{name:"boolean"},description:""},active:{required:!0,tsType:{name:"boolean"},description:""},showDismissIcon:{required:!1,tsType:{name:"boolean"},description:""},triggerClose:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},layout:{required:!0,tsType:{name:"union",raw:'"inline" | "block"',elements:[{name:"literal",value:'"inline"'},{name:"literal",value:'"block"'}]},description:""},action:{required:!1,tsType:{name:"unknown"},description:""}}};const Ht={title:"PODS Components/Alerts",component:N,argTypes:{layout:{description:"Use this prop to choose the layout of alert from"},context:{description:"Use this prop to choose the type from these four values"},title:{description:"optional: Set the title of the alert"},subTitle:{description:"Set the subTitle of the alert"},LeadingIcon:{description:"optional: Leading Icon to show"},action:{},active:{description:"Controls whether Alert is shown or not"},triggerClose:{description:"Pass a function to trigger when close icon is clicked"}},parameters:{docs:{description:{component:pt("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=958-2384&m=dev")}}}},t=i=>{const[B,n]=ut.useState(!0);return e.jsx(N,{...i,active:B,triggerClose:()=>{n(!1)}})},a=t.bind({});a.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const o=t.bind({});o.args={context:"positive",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const c=t.bind({});c.args={context:"notice",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const l=t.bind({});l.args={context:"negative",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const u=t.bind({});u.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),LargeLeadingIcon:!0};const g=t.bind({});g.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),action:{label:"Label",type:"filled",onClick:function(i){throw new Error("Function not implemented.")}}};const d=t.bind({});d.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),action:{label:"Label",type:"stroke",onClick:function(i){throw new Error("Function not implemented.")}}};const m=t.bind({});m.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),showDismissIcon:!0};const p=t.bind({});p.args={context:"primary",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const v=t.bind({});v.args={context:"primary",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),action:{label:"Label",type:"filled",onClick:function(i){throw new Error("Function not implemented.")}}};const I=t.bind({});I.args={context:"primary",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),showDismissIcon:!0};const b=t.bind({});b.args={context:"primary",title:"Title",subTitle:"SubTitle"};const T=t.bind({});T.args={context:"primary",subTitle:"SubTitle"};const A=t.bind({});A.args={context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),action:{label:"Label",type:"filled",onClick:function(i){throw new Error("Function not implemented.")}},showDismissIcon:!0};const S=t.bind({});S.args={layout:"inline",context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const y=t.bind({});y.args={layout:"inline",context:"positive",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const h=t.bind({});h.args={layout:"inline",context:"notice",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const f=t.bind({});f.args={layout:"inline",context:"negative",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const x=t.bind({});x.args={layout:"inline",context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),LargeLeadingIcon:!0};const _=t.bind({});_.args={layout:"inline",context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),action:{label:"Label",type:"filled",onClick:function(i){throw new Error("Function not implemented.")}}};const j=t.bind({});j.args={layout:"inline",context:"primary",title:"Title",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{}),showDismissIcon:!0};const C=t.bind({});C.args={layout:"inline",context:"primary",subTitle:"SubTitle",LeadingIcon:e.jsx(s,{})};const L=t.bind({});L.args={layout:"inline",context:"primary",title:"Title",subTitle:"SubTitle"};const k=t.bind({});k.args={layout:"inline",context:"primary",subTitle:"SubTitle"};var R,O,M;a.parameters={...a.parameters,docs:{...(R=a.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(M=(O=a.parameters)==null?void 0:O.docs)==null?void 0:M.source}}};var U,z,H;o.parameters={...o.parameters,docs:{...(U=o.parameters)==null?void 0:U.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(H=(z=o.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};var $,G,J;c.parameters={...c.parameters,docs:{...($=c.parameters)==null?void 0:$.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(J=(G=c.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,Q,V;l.parameters={...l.parameters,docs:{...(K=l.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(V=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:V.source}}};var X,Y,Z;u.parameters={...u.parameters,docs:{...(X=u.parameters)==null?void 0:X.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Z=(Y=u.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,te,se;g.parameters={...g.parameters,docs:{...(ee=g.parameters)==null?void 0:ee.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(se=(te=g.parameters)==null?void 0:te.docs)==null?void 0:se.source}}};var re,ie,ne;d.parameters={...d.parameters,docs:{...(re=d.parameters)==null?void 0:re.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(ne=(ie=d.parameters)==null?void 0:ie.docs)==null?void 0:ne.source}}};var ae,oe,ce;m.parameters={...m.parameters,docs:{...(ae=m.parameters)==null?void 0:ae.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(ce=(oe=m.parameters)==null?void 0:oe.docs)==null?void 0:ce.source}}};var le,ue,ge;p.parameters={...p.parameters,docs:{...(le=p.parameters)==null?void 0:le.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(ge=(ue=p.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var de,me,pe;v.parameters={...v.parameters,docs:{...(de=v.parameters)==null?void 0:de.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(pe=(me=v.parameters)==null?void 0:me.docs)==null?void 0:pe.source}}};var ve,Ie,be;I.parameters={...I.parameters,docs:{...(ve=I.parameters)==null?void 0:ve.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(be=(Ie=I.parameters)==null?void 0:Ie.docs)==null?void 0:be.source}}};var Te,Ae,Se;b.parameters={...b.parameters,docs:{...(Te=b.parameters)==null?void 0:Te.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Se=(Ae=b.parameters)==null?void 0:Ae.docs)==null?void 0:Se.source}}};var ye,he,fe;T.parameters={...T.parameters,docs:{...(ye=T.parameters)==null?void 0:ye.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(fe=(he=T.parameters)==null?void 0:he.docs)==null?void 0:fe.source}}};var xe,_e,je;A.parameters={...A.parameters,docs:{...(xe=A.parameters)==null?void 0:xe.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(je=(_e=A.parameters)==null?void 0:_e.docs)==null?void 0:je.source}}};var Ce,Le,ke;S.parameters={...S.parameters,docs:{...(Ce=S.parameters)==null?void 0:Ce.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(ke=(Le=S.parameters)==null?void 0:Le.docs)==null?void 0:ke.source}}};var Be,We,we;y.parameters={...y.parameters,docs:{...(Be=y.parameters)==null?void 0:Be.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(we=(We=y.parameters)==null?void 0:We.docs)==null?void 0:we.source}}};var Ne,Pe,qe;h.parameters={...h.parameters,docs:{...(Ne=h.parameters)==null?void 0:Ne.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(qe=(Pe=h.parameters)==null?void 0:Pe.docs)==null?void 0:qe.source}}};var Ee,Fe,De;f.parameters={...f.parameters,docs:{...(Ee=f.parameters)==null?void 0:Ee.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(De=(Fe=f.parameters)==null?void 0:Fe.docs)==null?void 0:De.source}}};var Re,Oe,Me;x.parameters={...x.parameters,docs:{...(Re=x.parameters)==null?void 0:Re.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Me=(Oe=x.parameters)==null?void 0:Oe.docs)==null?void 0:Me.source}}};var Ue,ze,He;_.parameters={..._.parameters,docs:{...(Ue=_.parameters)==null?void 0:Ue.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(He=(ze=_.parameters)==null?void 0:ze.docs)==null?void 0:He.source}}};var $e,Ge,Je;j.parameters={...j.parameters,docs:{...($e=j.parameters)==null?void 0:$e.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Je=(Ge=j.parameters)==null?void 0:Ge.docs)==null?void 0:Je.source}}};var Ke,Qe,Ve;C.parameters={...C.parameters,docs:{...(Ke=C.parameters)==null?void 0:Ke.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Ve=(Qe=C.parameters)==null?void 0:Qe.docs)==null?void 0:Ve.source}}};var Xe,Ye,Ze;L.parameters={...L.parameters,docs:{...(Xe=L.parameters)==null?void 0:Xe.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(Ze=(Ye=L.parameters)==null?void 0:Ye.docs)==null?void 0:Ze.source}}};var et,tt,st;k.parameters={...k.parameters,docs:{...(et=k.parameters)==null?void 0:et.docs,source:{originalSource:`args => {
  const [active, setIsActive] = useState(true);
  return <Alerts {...args} active={active} triggerClose={() => {
    setIsActive(false);
  }} />;
}`,...(st=(tt=k.parameters)==null?void 0:tt.docs)==null?void 0:st.source}}};const $t=["BlockPrimary","BlockPositive","BlockNotice","BlockNegative","BlockWithLargeLeadingIcon","BlockWithAction","BlockWithAction2","BlockWithCrossIcon","BlockWithoutTitle","BlockWithoutTitleButWithAction","BlockWithoutTitleButWithCross","BlockWithoutIcon","BlockWithoutTitleAndLeadingIcon","BlockWithAll","InlinePrimary","InlinePositive","InlineNotice","InlineNegative","InlineWithLargeLeadingIcon","InlineWithAction","InlineWithCrossIcon","InlineWithoutTitle","InlineWithoutIcon","InlineWithoutTitleAndLeadingIcon"];export{l as BlockNegative,c as BlockNotice,o as BlockPositive,a as BlockPrimary,g as BlockWithAction,d as BlockWithAction2,A as BlockWithAll,m as BlockWithCrossIcon,u as BlockWithLargeLeadingIcon,b as BlockWithoutIcon,p as BlockWithoutTitle,T as BlockWithoutTitleAndLeadingIcon,v as BlockWithoutTitleButWithAction,I as BlockWithoutTitleButWithCross,f as InlineNegative,h as InlineNotice,y as InlinePositive,S as InlinePrimary,_ as InlineWithAction,j as InlineWithCrossIcon,x as InlineWithLargeLeadingIcon,L as InlineWithoutIcon,C as InlineWithoutTitle,k as InlineWithoutTitleAndLeadingIcon,$t as __namedExportsOrder,Ht as default};
