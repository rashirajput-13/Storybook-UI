import{j as Ie}from"./jsx-runtime-D_zvdyIk.js";import{A as Fe}from"./ActivityTimeline-pHEyptK6.js";import{g as ke}from"./utils-Bj5k7orJ.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";import"./classNames-BKbzXw1d.js";import"./select_themed-98uQVH49.js";import"./success_themed-hEotXdY_.js";import"./pending_themed-Gl75S7_h.js";import"./Button-C6Xy9fwd.js";import"./Loader-BB4jwPuL.js";import"./Separator-CwKElAiX.js";const Ge={title:"PODS Components/ActivityTimeline",component:Fe,argTypes:{options:{description:`VerticalOption schema: 

      id: string: Unique ID to distinguish each item in the list, 

      step: string: User can pass one of the four allowed step (awaited | processing | failed |  completed | completed-brand | loading | warning | number), 

      active: boolean: Optional boolean to show the number step as active or inactive, 

      title: string: Optional title for the step, 

      subtitle: string: Optional subtitle for the step (only in vertical layout), 

      actionProps: { label: string, onClick: () => void }: Optional action button (only in vertical layout) 

      
      
      HorizontalOption schema: 

      id: string: Unique ID to distinguish each item in the list, 

      step: string: User can pass one of the four allowed step (awaited | processing | failed |  completed | completed-brand | loading | warning | number), 

      active: boolean: Optional boolean to show the number step as active or inactive, 

      title: string: Optional title for the step, 

      `},type:{description:"To show the timeline horizontally or vertically. Allowed strings are vertical or horizontal"},alignment:{description:"Only applicable for vertical layout. Allowed strings are top, center"},appearance:{description:"Vertical only: `payment-details` uses body-regular copy and smaller step icons (Gen-AI timeline card)."}},parameters:{docs:{description:{component:ke("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=1165-198&m=dev")}}}},e=xe=>Ie.jsx(Fe,{...xe}),t=e.bind({});t.args={options:[{id:"1",step:"completed"}]};const i=e.bind({});i.args={options:[{id:"1",step:"completed"},{id:"2",step:"awaited"}]};const r=e.bind({});r.args={options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"processing"}]};const s=e.bind({});s.args={options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"processing"},{id:"4",step:"failed"}]};const a=e.bind({});a.args={options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"awaited"},{id:"4",step:"processing"},{id:"5",step:"failed"}]};const o=e.bind({});o.args={options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"awaited"},{id:"4",step:"awaited"},{id:"5",step:"processing"},{id:"6",step:"failed"}]};const n=e.bind({});n.args={options:[{id:"1",step:"completed-brand"},{id:"2",step:"completed"},{id:"3",step:"failed"},{id:"4",step:"warning"},{id:"5",step:"processing"},{id:"6",step:"loading"},{id:"7",step:"awaited"},{id:"8",step:8}]};const p=e.bind({});p.args={options:[{id:"1",step:"completed-brand",title:"Completed"},{id:"2",step:"completed",title:"Completed"},{id:"3",step:"failed",title:"Failed"},{id:"4",step:"warning",title:"Warning"},{id:"5",step:"processing",title:"Processing"},{id:"6",step:"loading",title:"Loading"},{id:"7",step:"awaited",title:"Awaited"},{id:"8",step:8,title:"Number"}]};const c=e.bind({});c.args={options:[{id:"1",step:"completed-brand",active:!1},{id:"2",step:"completed",active:!1},{id:"3",step:"failed",active:!1},{id:"4",step:"warning",active:!1},{id:"5",step:"processing",active:!1},{id:"6",step:"loading",active:!1},{id:"7",step:"awaited",active:!1},{id:"8",step:8,active:!1}]};const d=e.bind({});d.args={type:"vertical",options:[{id:"1",step:"completed"},{id:"2",step:"awaited"}]};const l=e.bind({});l.args={type:"vertical",options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"processing"}]};const m=e.bind({});m.args={type:"vertical",options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"processing"},{id:"4",step:"failed"}]};const g=e.bind({});g.args={type:"vertical",options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"awaited"},{id:"4",step:"processing"},{id:"5",step:"failed"}]};const u=e.bind({});u.args={type:"vertical",options:[{id:"1",step:"completed"},{id:"2",step:"awaited"},{id:"3",step:"awaited"},{id:"4",step:"awaited"},{id:"5",step:"processing"},{id:"6",step:"failed"}]};const b=e.bind({});b.args={type:"vertical",options:[{id:"1",step:"completed",title:"Order Placed",subtitle:"Order #123456 placed successfully"},{id:"2",step:"completed",title:"Payment Confirmed",subtitle:"Payment of ₹1000 received"},{id:"3",step:"processing",title:"Processing",subtitle:"Your order is being processed"},{id:"4",step:"awaited",title:"Shipping",subtitle:"Waiting for shipping"}]};const v=e.bind({});v.args={type:"vertical",options:[{id:"1",step:"completed",title:"Order Placed"},{id:"2",step:"completed",title:"Payment Confirmed"},{id:"3",step:"processing",title:"Processing"},{id:"4",step:"awaited",title:"Shipping"}]};const y=e.bind({});y.args={type:"vertical",options:[{id:"1",step:"completed",subtitle:"Order #123456 placed successfully"},{id:"2",step:"completed",subtitle:"Payment of ₹1000 received"},{id:"3",step:"processing",subtitle:"Your order is being processed"},{id:"4",step:"awaited",subtitle:"Waiting for shipping"}]};const S=e.bind({});S.args={type:"vertical",options:[{id:"1",step:"completed",title:"Order Placed",subtitle:"Order #123456 placed successfully",actionProps:{label:"View Order",onClick:()=>console.log("View Order clicked")}},{id:"2",step:"completed",title:"Payment Confirmed",subtitle:"Payment of ₹1000 received",actionProps:{label:"View Receipt",type:"stroke",onClick:()=>console.log("View Receipt clicked")}},{id:"3",step:"processing",title:"Processing",subtitle:"Your order is being processed"},{id:"4",step:"awaited",title:"Shipping",subtitle:"Waiting for shipping"}]};const f=e.bind({});f.args={type:"vertical",options:[{id:"1",step:"completed-brand",title:"Completed Brand",subtitle:"With brand color"},{id:"2",step:"completed",title:"Completed",subtitle:"Regular completed state"},{id:"3",step:"failed",title:"Failed",subtitle:"Error state"},{id:"4",step:"warning",title:"Warning",subtitle:"Warning state"},{id:"5",step:"processing",title:"Processing",subtitle:"In progress"},{id:"6",step:"loading",title:"Loading",subtitle:"Loading state"},{id:"7",step:"awaited",title:"Awaited",subtitle:"Waiting state"},{id:"8",step:8,title:"Numbered",subtitle:"With number indicator"}]};const w=e.bind({});w.args={type:"vertical",options:[{id:"1",step:"completed",title:"Order Placed",subtitle:"Order #123456 placed successfully",active:!1},{id:"2",step:"completed",title:"Payment Confirmed",subtitle:"Payment of ₹1000 received",active:!1},{id:"3",step:"processing",title:"Processing",subtitle:"Your order is being processed",active:!1},{id:"4",step:4,title:"Shipping",subtitle:"Waiting for shipping",active:!1}]};const h=e.bind({});h.args={type:"vertical",alignment:"center",options:[{id:"1",step:"completed",title:"Order Placed",subtitle:"Order #123456 placed successfully"},{id:"2",step:"completed",title:"Payment Confirmed",subtitle:"Payment of ₹1000 received"},{id:"3",step:"processing",title:"Processing",subtitle:"Your order is being processed"},{id:"4",step:"awaited",title:"Shipping",subtitle:"Waiting for shipping"}]};var T,A,O;t.parameters={...t.parameters,docs:{...(T=t.parameters)==null?void 0:T.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(O=(A=t.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var V,P,W;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(W=(P=i.parameters)==null?void 0:P.docs)==null?void 0:W.source}}};var z,H,C;r.parameters={...r.parameters,docs:{...(z=r.parameters)==null?void 0:z.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(C=(H=r.parameters)==null?void 0:H.docs)==null?void 0:C.source}}};var F,x,I;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(I=(x=s.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var k,N,L;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(L=(N=a.parameters)==null?void 0:N.docs)==null?void 0:L.source}}};var R,Y,q;o.parameters={...o.parameters,docs:{...(R=o.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(q=(Y=o.parameters)==null?void 0:Y.docs)==null?void 0:q.source}}};var D,U,j;n.parameters={...n.parameters,docs:{...(D=n.parameters)==null?void 0:D.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(j=(U=n.parameters)==null?void 0:U.docs)==null?void 0:j.source}}};var E,_,M;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(M=(_=p.parameters)==null?void 0:_.docs)==null?void 0:M.source}}};var B,G,J;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(J=(G=c.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,Q,X;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(X=(Q=d.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,$,ee;l.parameters={...l.parameters,docs:{...(Z=l.parameters)==null?void 0:Z.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(ee=($=l.parameters)==null?void 0:$.docs)==null?void 0:ee.source}}};var te,ie,re;m.parameters={...m.parameters,docs:{...(te=m.parameters)==null?void 0:te.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(re=(ie=m.parameters)==null?void 0:ie.docs)==null?void 0:re.source}}};var se,ae,oe;g.parameters={...g.parameters,docs:{...(se=g.parameters)==null?void 0:se.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(oe=(ae=g.parameters)==null?void 0:ae.docs)==null?void 0:oe.source}}};var ne,pe,ce;u.parameters={...u.parameters,docs:{...(ne=u.parameters)==null?void 0:ne.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(ce=(pe=u.parameters)==null?void 0:pe.docs)==null?void 0:ce.source}}};var de,le,me;b.parameters={...b.parameters,docs:{...(de=b.parameters)==null?void 0:de.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(me=(le=b.parameters)==null?void 0:le.docs)==null?void 0:me.source}}};var ge,ue,be;v.parameters={...v.parameters,docs:{...(ge=v.parameters)==null?void 0:ge.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(be=(ue=v.parameters)==null?void 0:ue.docs)==null?void 0:be.source}}};var ve,ye,Se;y.parameters={...y.parameters,docs:{...(ve=y.parameters)==null?void 0:ve.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(Se=(ye=y.parameters)==null?void 0:ye.docs)==null?void 0:Se.source}}};var fe,we,he;S.parameters={...S.parameters,docs:{...(fe=S.parameters)==null?void 0:fe.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(he=(we=S.parameters)==null?void 0:we.docs)==null?void 0:he.source}}};var Te,Ae,Oe;f.parameters={...f.parameters,docs:{...(Te=f.parameters)==null?void 0:Te.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(Oe=(Ae=f.parameters)==null?void 0:Ae.docs)==null?void 0:Oe.source}}};var Ve,Pe,We;w.parameters={...w.parameters,docs:{...(Ve=w.parameters)==null?void 0:Ve.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(We=(Pe=w.parameters)==null?void 0:Pe.docs)==null?void 0:We.source}}};var ze,He,Ce;h.parameters={...h.parameters,docs:{...(ze=h.parameters)==null?void 0:ze.docs,source:{originalSource:`args => {
  return <ActivityTimeline {...args} />;
}`,...(Ce=(He=h.parameters)==null?void 0:He.docs)==null?void 0:Ce.source}}};const Je=["OneStep","TwoStepHorizontal","ThreeStepHorizontal","FourStepHorizontal","FiveStepHorizontal","SixStepHorizontal","HorizontalAllSteps","HorizontalWithTitle","HorizontalInactiveNumber","TwoStepVertical","ThreeStepVertical","FourStepVertical","FiveStepVertical","SixStepVertical","VerticalWithTitles","VerticalWithOnlyTitle","VerticalWithOnlySubtitle","VerticalWithActions","VerticalAllStates","VerticalInactiveNumber","VerticalWithCenterAlignment"];export{a as FiveStepHorizontal,g as FiveStepVertical,s as FourStepHorizontal,m as FourStepVertical,n as HorizontalAllSteps,c as HorizontalInactiveNumber,p as HorizontalWithTitle,t as OneStep,o as SixStepHorizontal,u as SixStepVertical,r as ThreeStepHorizontal,l as ThreeStepVertical,i as TwoStepHorizontal,d as TwoStepVertical,f as VerticalAllStates,w as VerticalInactiveNumber,S as VerticalWithActions,h as VerticalWithCenterAlignment,y as VerticalWithOnlySubtitle,v as VerticalWithOnlyTitle,b as VerticalWithTitles,Je as __namedExportsOrder,Ge as default};
