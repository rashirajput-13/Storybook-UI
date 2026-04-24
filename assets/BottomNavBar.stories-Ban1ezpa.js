const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Badge-bD09g5XI.js","./jsx-runtime-D_zvdyIk.js","./classNames-BKbzXw1d.js","./Badge--YUdyRrL.css"])))=>i.map(i=>d[i]);
import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{_ as K}from"./preload-helper-Dp1pzeXC.js";import{R as Q}from"./iframe-D-eDQpsI.js";import{c as h}from"./classNames-BKbzXw1d.js";import{t as X}from"./utils-DeMylK9-.js";import{g as Y}from"./utils-Bj5k7orJ.js";import{F as a}from"./infoFlexiColor-CUeClx1u.js";import{F as u}from"./filter-CJS63RxE.js";const Z="_bottomNavBarContainer_clhj3_5",ee="_navBarItem_clhj3_5",ae="_label_clhj3_5",te="_active_clhj3_10",oe="_row_clhj3_17",ne="_col_clhj3_22",re="_iconContainer_clhj3_61",se="_icon_clhj3_61",ie="_badge_clhj3_84",ce="_count_clhj3_90",le="_normal_clhj3_90",de="_dot_clhj3_97",t={bottomNavBarContainer:Z,navBarItem:ee,label:ae,active:te,row:oe,col:ne,iconContainer:re,icon:se,badge:ie,count:ce,normal:le,dot:de},pe=Q.lazy(()=>K(()=>import("./Badge-bD09g5XI.js"),__vite__mapDeps([0,1,2,3]),import.meta.url)),b=({customClass:g="",options:v=[],onClick:M})=>e.jsx("ul",{role:"navigation","data-testid":"bottom-nav-bar-container",className:h(t.bottomNavBarContainer,g),children:v.map((x,z)=>{const{icon:H,label:U="",id:G,active:J,badgeProps:n}=x;return e.jsxs("li",{role:"presentation","data-testid":`nav-bar-item-${z}`,className:h(t.navBarItem,{[t.active]:J}),onClick:()=>{X(M,x)},style:{maxWidth:`${100/v.length}%`},children:[e.jsxs("span",{"data-testid":"icon",className:t.iconContainer,children:[e.jsx("span",{className:t.icon,children:H}),n&&Object.keys(n).length>0?e.jsx(pe,{...n,customClass:h(t.badge,n.shape&&t[n.shape],n.customClass),shape:n.shape}):null]}),e.jsx("p",{"data-testid":"label",className:t.label,children:U})]},G)})});b.__docgenInfo={description:"",methods:[],displayName:"BottomNavBar",props:{customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},options:{required:!1,tsType:{name:"Array",elements:[{name:"Option"}],raw:"Option[]"},description:"",defaultValue:{value:"[]",computed:!1}},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: Option) => void",signature:{arguments:[{type:{name:"Option"},name:"item"}],return:{name:"void"}}},description:""}}};const _e={title:"PODS Components/BottomNavBar",component:b,argTypes:{onClick:{description:"Callback that will be triggered when any of the items are clicked"},options:{description:`Options Array with the following structure for each object 

      id: string: Unique ID to distinguish each item in the list, 

      label: string: Label text to show, 

      icon: React.ReactElement: Icon to be displayed at the left side, 

      badgeProps: optional-object: Pass an object with the below shape, 

      {
        label: string: Text to show in the badge
      } 

      active: optional-boolean: To show particular action as active, 

      `}},parameters:{docs:{description:{component:Y("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=336-404&m=dev")}}}},o=g=>e.jsx("div",{style:{height:"200px",backgroundColor:"#DAFAF1"},children:e.jsx("div",{style:{padding:"16px",height:"100%"},children:e.jsx(b,{...g})})}),r=o.bind({});r.args={options:[{id:"1",label:"One",icon:e.jsx(a,{})},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})}]};const s=o.bind({});s.args={options:[{id:"1",label:"One",icon:e.jsx(a,{})},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})},{id:"4",label:"Four",icon:e.jsx(a,{})}]};const i=o.bind({});i.args={options:[{id:"1",label:"One",icon:e.jsx(a,{})},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})},{id:"4",label:"Four",icon:e.jsx(a,{})},{id:"5",label:"Five",icon:e.jsx(a,{})}]};const c=o.bind({});c.args={options:[{id:"1",label:"One",icon:e.jsx(a,{}),active:!0},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})}]};const l=o.bind({});l.args={options:[{id:"1",label:"One",icon:e.jsx(a,{}),active:!0},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})},{id:"4",label:"Four",icon:e.jsx(a,{})}]};const d=o.bind({});d.args={options:[{id:"1",label:"One",icon:e.jsx(a,{}),active:!0},{id:"2",label:"Two",icon:e.jsx(a,{})},{id:"3",label:"Three",icon:e.jsx(a,{})},{id:"4",label:"Four",icon:e.jsx(a,{})},{id:"5",label:"Five",icon:e.jsx(a,{})}]};const p=o.bind({});p.args={options:[{id:"1",label:"One",icon:e.jsx(u,{}),badgeProps:{label:"2",type:"primary",shape:"count"}},{id:"2",label:"Two",icon:e.jsx(u,{}),badgeProps:{label:"3",type:"positive",shape:"count"}},{id:"3",label:"Three",icon:e.jsx(u,{}),badgeProps:{label:"4",type:"notice",shape:"count"}}]};const m=o.bind({});m.args={options:[{id:"1",label:"One",icon:e.jsx(a,{}),badgeProps:{label:"2",context:"primary",shape:"count"},active:!0},{id:"2",label:"Two",icon:e.jsx(a,{}),badgeProps:{label:"3",context:"positive",shape:"count"},active:!0},{id:"3",label:"Three",icon:e.jsx(a,{}),badgeProps:{label:"2",context:"notice",shape:"count"},active:!0},{id:"4",label:"four",icon:e.jsx(a,{}),badgeProps:{label:"",context:"notice",shape:"dot"},active:!0}]};var j,_,y;r.parameters={...r.parameters,docs:{...(j=r.parameters)==null?void 0:j.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(y=(_=r.parameters)==null?void 0:_.docs)==null?void 0:y.source}}};var B,F,T;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(T=(F=s.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var A,w,C;i.parameters={...i.parameters,docs:{...(A=i.parameters)==null?void 0:A.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(C=(w=i.parameters)==null?void 0:w.docs)==null?void 0:C.source}}};var f,I,N;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(N=(I=c.parameters)==null?void 0:I.docs)==null?void 0:N.source}}};var O,k,D;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(D=(k=l.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var P,R,S;d.parameters={...d.parameters,docs:{...(P=d.parameters)==null?void 0:P.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(S=(R=d.parameters)==null?void 0:R.docs)==null?void 0:S.source}}};var q,E,W;p.parameters={...p.parameters,docs:{...(q=p.parameters)==null?void 0:q.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...(W=(E=p.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var L,V,$;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`args => {
  return <div style={{
    height: '200px',
    backgroundColor: '#DAFAF1'
  }}>
      <div style={{
      padding: '16px',
      height: '100%'
    }}>
        <BottomNavBar {...args} />
      </div>
    </div>;
}`,...($=(V=m.parameters)==null?void 0:V.docs)==null?void 0:$.source}}};const ye=["ThreeItems","FourItems","FiveItems","ActiveInThreeItems","ActiveInFourItems","ActiveInFiveItems","WithBadge","WithActiveBadge"];export{d as ActiveInFiveItems,l as ActiveInFourItems,c as ActiveInThreeItems,i as FiveItems,s as FourItems,r as ThreeItems,m as WithActiveBadge,p as WithBadge,ye as __namedExportsOrder,_e as default};
