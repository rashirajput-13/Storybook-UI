import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{R as X,r as b}from"./iframe-D-eDQpsI.js";import{S as A}from"./Separator-CwKElAiX.js";import{B as Z}from"./BottomSheet-Y94t6VBj.js";import{c as o}from"./classNames-BKbzXw1d.js";import{L as ee,a as te}from"./ListItem-CBKeZhTL.js";import{t as v}from"./utils-DeMylK9-.js";import{F as s}from"./infoFlexiColor-CUeClx1u.js";import{g as ae}from"./utils-Bj5k7orJ.js";import{a as se}from"./avatar-B96Xk76-.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B9f_EOT5.js";import"./index-_D1qu5ZM.js";import"./dismiss-QZsymOt9.js";import"./Button-C6Xy9fwd.js";import"./Loader-BB4jwPuL.js";import"./Avatar-BgmvRwA9.js";import"./select_themed-98uQVH49.js";import"./Badge-bD09g5XI.js";import"./Checkbox-BMhjy-Cc.js";import"./checkbox_off-a0lzyD-T.js";import"./checkbox_indeterminate-CbQgUMZC.js";import"./RadioButton-Ggnx6XTS.js";import"./Switch-BHV_z6Kq.js";import"./success_themed-hEotXdY_.js";import"./pending_themed-Gl75S7_h.js";const oe="_sheetContainer_1hk06_5",ie="_sheetItem_1hk06_5",re="_mainSection_1hk06_5",ne="_labelContainer_1hk06_5",ce="_closeSheet_1hk06_5",le="_closeButton_1hk06_5",de="_sheetList_1hk06_40",me="_dynamiceHeight_1hk06_51",pe="_leadingSection_1hk06_69",ue="_leadingIcon_1hk06_76",he="_label_1hk06_5",ge="_separator_1hk06_106",ve="_disabledItem_1hk06_109",be="_destructiveItem_1hk06_118",fe="_bottomSheet_1hk06_145",t={sheetContainer:oe,sheetItem:ie,mainSection:re,labelContainer:ne,closeSheet:ce,closeButton:le,sheetList:de,dynamiceHeight:me,leadingSection:pe,leadingIcon:ue,label:he,separator:ge,disabledItem:ve,destructiveItem:be,bottomSheet:fe},f=({options:a=[],customClass:u="",onClick:p,closeButtonText:M="Close",reserveSpaceForBottomBar:_=!1,active:Y=!0,triggerClose:h,ListItemProps:g,attachToElementID:K})=>{const $=()=>!g||!Object.keys(g||{}).length?null:e.jsxs(b.Fragment,{children:[e.jsx(ee,{children:e.jsx(te,{...g,separator:!1})}),e.jsx(A,{hairline:!0})]}),z=()=>e.jsxs(X.Fragment,{children:[e.jsxs("section",{"data-testid":"action-sheet-container",className:o(t.sheetContainer,u),children:[$(),e.jsx("ul",{role:"menu",className:o(t.sheetList,{[t.dynamiceHeight]:_}),children:a==null?void 0:a.map((S,I)=>{const{id:G,LeadingIcon:y,label:J,type:T="default",disabled:x,separator:Q=!0}=S;return e.jsxs("li",{role:"menuitem",className:o(t.sheetItem,{[t.disabledItem]:x&&T==="default",[t.destructiveItem]:T==="destructive"}),"data-testid":`sheet-item-${I}`,onClick:()=>{x||(v(p,S),v(h))},children:[y&&e.jsx("section",{className:o(t.leadingSection),children:e.jsx("span",{"data-testid":"leading-icon",className:o(t.leadingIcon),children:y})}),e.jsxs("section",{className:t.mainSection,children:[e.jsx("div",{"data-testid":"label-container",className:o(t.labelContainer),children:e.jsx("span",{className:t.label,children:J})}),Q&&I!==a.length-1?e.jsx("div",{className:t.separator,"data-testid":"separator-item",children:e.jsx(A,{hairline:!0})}):null]})]},G)})})]}),e.jsx("section",{role:"button",tabIndex:0,"data-testid":"bottom-cta",className:t.closeSheet,onClick:()=>v(h),children:e.jsx("div",{className:t.closeButton,children:e.jsx("span",{children:M})})})]});return e.jsx(Z,{customClass:t.bottomSheet,showCloseIcon:!1,triggerClose:h,active:Y,reserveSpaceForBottomBar:_,attachToElementID:K,children:z()})};f.__docgenInfo={description:"",methods:[],displayName:"ActionSheet",props:{options:{required:!1,tsType:{name:"Array",elements:[{name:"Option"}],raw:"Option[]"},description:"",defaultValue:{value:"[]",computed:!1}},onClick:{required:!0,tsType:{name:"signature",type:"function",raw:"(item: Option) => void",signature:{arguments:[{type:{name:"Option"},name:"item"}],return:{name:"void"}}},description:""},customClass:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},closeButtonText:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Close'",computed:!1}},reserveSpaceForBottomBar:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},active:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},triggerClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},attachToElementID:{required:!1,tsType:{name:"string"},description:""},ListItemProps:{required:!1,tsType:{name:"ListItemProps"},description:""}}};const{action:_e}=__STORYBOOK_MODULE_ACTIONS__,Ke={title:"PODS Components/ActionSheet",component:f,argTypes:{active:{description:"ActionSheet is a controlled component. Use this prop to control the visibility"},triggerClose:{description:`This function will be called when the user clicks on
      any action / backdrop / bottom cta. You can use this function to set the 'active' prop to 'false'
      so that the ActionSheet gets closed on these events
      `},closeButtonText:{description:"Text to show for the bottom cta to close the action sheet"},reserveSpaceForBottomBar:{description:"Pass true to reserve space for the bottom bar"},onClick:{description:"Callback that will be triggered when any of the items are clicked"},options:{description:`Options Array with the following structure for each object 

      id: string: Unique ID to distinguish each item in the list, 

      label: string: Label text to show, 

      LeadingIcon: optional-React.ReactElement: Icon to be displayed at the left side, 

      disabled: optional-boolean: To show particular action item as disabled, 

      type: optional-string: To show particular action item in destructive mode, 

      separator: optional-boolean: To show / hide separator, 

      `}},parameters:{docs:{story:{inline:!1,height:"400px"},description:{component:ae("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=785-249&m=dev")}}}},i=a=>{const[u,p]=b.useState(a.active);return b.useEffect(()=>{p(a.active)},[a.active]),e.jsx(f,{...a,active:u,triggerClose:()=>{_e("triggerClose")(),p(!1)},attachToElementID:"storybook-root"})},r=i.bind({});r.args={options:[{id:"1",label:"One"},{id:"2",label:"Two"},{id:"3",label:"Three"}]};const n=i.bind({});n.args={options:[{id:"1",label:"One",LeadingIcon:e.jsx(s,{})},{id:"2",label:"Two",LeadingIcon:e.jsx(s,{})},{id:"3",label:"Three",LeadingIcon:e.jsx(s,{})}]};const c=i.bind({});c.args={options:[{id:"1",label:"One",separator:!1},{id:"2",label:"Two",separator:!1},{id:"3",label:"Three",separator:!1}]};const l=i.bind({});l.args={options:[{id:"1",label:"One",type:"destructive"},{id:"2",label:"Two",LeadingIcon:e.jsx(s,{}),type:"destructive"},{id:"3",label:"Three"}]};const d=i.bind({});d.args={options:[{id:"1",label:"One",disabled:!0},{id:"2",label:"Two",LeadingIcon:e.jsx(s,{}),disabled:!0},{id:"3",label:"Three"}]};const m=i.bind({});m.args={options:[{id:"1",label:"One",LeadingIcon:e.jsx(s,{})},{id:"2",label:"Two",LeadingIcon:e.jsx(s,{})},{id:"3",label:"Three",LeadingIcon:e.jsx(s,{})}],ListItemProps:{primary:"Primary",secondary:"Secondary",leading:{type:"avatar",avatar:{type:"profile",avatarProfile:{imageURL:se}}},trailing:{type:"button",button:{label:"Follow here",type:"link",onClick:()=>{}}}}};var C,k,j;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(j=(k=r.parameters)==null?void 0:k.docs)==null?void 0:j.source}}};var L,w,E;n.parameters={...n.parameters,docs:{...(L=n.parameters)==null?void 0:L.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(E=(w=n.parameters)==null?void 0:w.docs)==null?void 0:E.source}}};var O,D,N;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(N=(D=c.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};var q,B,W;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(W=(B=l.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};var R,F,P;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(P=(F=d.parameters)==null?void 0:F.docs)==null?void 0:P.source}}};var H,V,U;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <ActionSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID='storybook-root' />;
}`,...(U=(V=m.parameters)==null?void 0:V.docs)==null?void 0:U.source}}};const $e=["Default","WithLeadingIcon","WithoutSeparator","WithDestructiveAction","WithDisabledAction","WithListItemProps"];export{r as Default,l as WithDestructiveAction,d as WithDisabledAction,n as WithLeadingIcon,m as WithListItemProps,c as WithoutSeparator,$e as __namedExportsOrder,Ke as default};
