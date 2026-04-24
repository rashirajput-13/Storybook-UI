import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{b as C}from"./HeaderSBArgTypes-BF0PxVVI.js";import{g as b}from"./utils-Bj5k7orJ.js";import{F as x}from"./infoFlexiColor-CUeClx1u.js";import{F as S}from"./arrow_with_tail_left-Cmhz88c5.js";import{S as w}from"./Search-WeIdb91X.js";import{t as g,o as I}from"./utils-DeMylK9-.js";import{c as h}from"./classNames-BKbzXw1d.js";import{H as k}from"./HeaderWrapper-1tBDj7GY.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";import"./search-Di9ToDqA.js";import"./dismiss-QZsymOt9.js";const R="_headerSearchContainer_1j3yn_17",T="_search_1j3yn_31",o={headerSearchContainer:R,search:T},H=({onBackClick:e})=>a.jsx("span",{"data-testid":"back-button",className:h(o.icon,o.backArrow),onClick:()=>{g(e)},onKeyUp:n=>{I(n,e)},children:a.jsx(S,{})}),i=function({onBackClick:e,searchProps:n,customClass:f="",reserveSpaceForStatusBar:y}){return a.jsx(k,{customClass:f,reserveSpaceForStatusBar:y,children:a.jsx("div",{"data-testid":"header-search",className:o.headerSearchContainer,children:a.jsx(w,{...n,LeadingIcon:a.jsx(H,{onBackClick:()=>{g(e)}}),customClass:h(o.search,n==null?void 0:n.customClass)})})})};i.__docgenInfo={description:"",methods:[],displayName:"HeaderSearch",props:{searchProps:{required:!0,tsType:{name:"signature",type:"object",raw:`{
  label?: string;
  debounceInterval?: number;
  onChange?: (value: string) => void;
  onClear?: () => void;
  TrailingIcon?: React.ReactNode;
  customClass?: string;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  showDismissIcon?: boolean;
  LeadingIcon?: React.ReactNode;
  stroke?: boolean;
  defaultInputMode?: 'text' | 'numeric';
  onInputModeChange?: (mode: 'text' | 'numeric') => void;
  showInputModeSwitch?: boolean;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!1}},{key:"debounceInterval",value:{name:"number",required:!1}},{key:"onChange",value:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}},required:!1}},{key:"onClear",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}},{key:"TrailingIcon",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"customClass",value:{name:"string",required:!1}},{key:"inputProps",value:{name:"ReactInputHTMLAttributes",raw:"React.InputHTMLAttributes<HTMLInputElement>",elements:[{name:"HTMLInputElement"}],required:!1}},{key:"showDismissIcon",value:{name:"boolean",required:!1}},{key:"LeadingIcon",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"stroke",value:{name:"boolean",required:!1}},{key:"defaultInputMode",value:{name:"union",raw:"'text' | 'numeric'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'numeric'"}],required:!1}},{key:"onInputModeChange",value:{name:"signature",type:"function",raw:"(mode: 'text' | 'numeric') => void",signature:{arguments:[{type:{name:"union",raw:"'text' | 'numeric'",elements:[{name:"literal",value:"'text'"},{name:"literal",value:"'numeric'"}]},name:"mode"}],return:{name:"void"}},required:!1}},{key:"showInputModeSwitch",value:{name:"boolean",required:!1}}]}},description:""},customClass:{defaultValue:{value:"''",computed:!1},required:!1}},composes:["Omit"]};const{action:s}=__STORYBOOK_MODULE_ACTIONS__,K={title:"PODS Components/Header/Header Search",component:i,argTypes:C,parameters:{docs:{description:{component:b("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=258-8165&m=dev")}}}},v=e=>a.jsx("div",{style:{width:"100%",height:"100vh",background:"lightgray",display:"flex",justifyContent:"center",paddingTop:"10px"},children:a.jsx(i,{...e})}),r=v.bind({});r.args={searchProps:{onChange:e=>{s("onChange")(e)},onClear:()=>{s("onClear")()}}};const t=v.bind({});t.args={reserveSpaceForStatusBar:!0,TrailingIcons:[a.jsx(x,{})],searchProps:{onChange:e=>{s("onChange")(e)},onClear:()=>{s("onClear")()}}};var c,u,d;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`args => {
  return <div style={{
    width: "100%",
    height: "100vh",
    background: "lightgray",
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px"
  }}>
      <Header {...args} />
    </div>;
}`,...(d=(u=r.parameters)==null?void 0:u.docs)==null?void 0:d.source}}};var l,m,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`args => {
  return <div style={{
    width: "100%",
    height: "100vh",
    background: "lightgray",
    display: "flex",
    justifyContent: "center",
    paddingTop: "10px"
  }}>
      <Header {...args} />
    </div>;
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const U=["HeaderSearch","WithStatusbarSpace"];export{r as HeaderSearch,t as WithStatusbarSpace,U as __namedExportsOrder,K as default};
