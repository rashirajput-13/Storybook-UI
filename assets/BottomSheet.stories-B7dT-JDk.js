import{j as l}from"./jsx-runtime-D_zvdyIk.js";import{r as d}from"./iframe-D-eDQpsI.js";import{B as I}from"./BottomSheet-Y94t6VBj.js";import{O as D}from"./OTP-CWgXXUEi.js";import{g as W}from"./utils-Bj5k7orJ.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B9f_EOT5.js";import"./index-_D1qu5ZM.js";import"./dismiss-QZsymOt9.js";import"./Button-C6Xy9fwd.js";import"./classNames-BKbzXw1d.js";import"./Loader-BB4jwPuL.js";import"./utils-DeMylK9-.js";const{action:e}=__STORYBOOK_MODULE_ACTIONS__,J={title:"PODS Components/BottomSheet",component:I,argTypes:{active:{description:"BottomSheet is a controlled component. Use this prop to control the visibility"},attachToElementID:{description:`BottomSheet uses React portal and attaches by default to the react root element. 
      If you want to change it, pass the id of the element to which it should be attached
      `},children:{description:"Children if provided, will be placed after description"},description:{description:"Description for the sheet"},primaryButton:{description:`Pass the props that need to be forwarded to the Button component in this object. Please check Button component for all the avaialble props.
      Please not that 'size' & 'emphasis' options will not be avaialable since it will be fixed here`},secondaryButton:{description:`Pass the props that need to be forwarded to the Button component in this object. Please check Button component for all the avaialble props.
      Please not that 'size' & 'emphasis' options will not be avaialable since it will be fixed here`},showCloseIcon:{description:"To show / hide the close icon"},showGrabber:{description:"To show / hide the grabber at the top of the sheet"},title:{description:"Title for the sheet"},triggerClose:{description:`This function will be called when the user clicks on 
      close icon / backdrop / secondary button. You can use this function to set the 'active' prop to 'false'
      so that the BottomSheet gets closed on these events
      `},reserveSpaceForBottomBar:{description:"Pass true to reserve space for the bottom bar"}},parameters:{docs:{story:{inline:!1,height:"400px"},description:{component:W("https://www.figma.com/design/rNVXA509yoVaGFQctML3JS/Components?node-id=294-7211&t=gMtSuyyvmS0znmI3-0")}}}},t=o=>{const[O,h]=d.useState(o.active);return d.useEffect(()=>{h(o.active)},[o.active]),l.jsx(I,{...o,active:O,triggerClose:()=>{e("triggerClose")(),h(!1)},attachToElementID:"storybook-root",children:o.children})},r=t.bind({});r.args={active:!0,title:"Title",description:"Contextual description goes here",primaryButton:{label:"Confirm and Proceed",onClick:()=>{e("PrimaryButtonClick")()}},secondaryButton:{label:"Cancel",onClick:()=>{e("SecondaryButtonClick")()}}};const a=t.bind({});a.args={active:!0,title:"Title",description:"Contextual description goes here",primaryButton:{label:"Confirm and Proceed",onClick:()=>{e("PrimaryButtonClick")()}},secondaryButton:{label:"Cancel",onClick:()=>{e("SecondaryButtonClick")()}},showCloseIcon:!1};const s=t.bind({});s.args={active:!0,title:"Title",description:"Contextual description goes here",primaryButton:{label:"Confirm and Proceed",onClick:()=>{e("PrimaryButtonClick")()}},secondaryButton:{label:"Cancel",onClick:()=>{e("SecondaryButtonClick")()}},showGrabber:!0};const i=t.bind({});i.args={active:!0,title:"Title",description:"Contextual description goes here",primaryButton:{label:"Confirm and Proceed",onClick:()=>{e("PrimaryButtonClick")()}},secondaryButton:{label:"Cancel",onClick:()=>{e("SecondaryButtonClick")()}},showGrabber:!0,reserveSpaceForBottomBar:!0};const c=t.bind({});c.args={active:!0,title:"Title",description:"Contextual description goes here",primaryButton:{label:"Confirm and Proceed",onClick:()=>{e("PrimaryButtonClick")()}},secondaryButton:{label:"Cancel",onClick:()=>{e("SecondaryButtonClick")()}},showGrabber:!0,children:l.jsx(D,{customClass:"zero-padding full-width",onChange:()=>{},value:"123456"})};const n=t.bind({});n.args={active:!0,showGrabber:!0,children:l.jsx(D,{customClass:"zero-padding full-width",onChange:()=>{},value:"123456"})};var p,m,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var g,v,C;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(C=(v=a.parameters)==null?void 0:v.docs)==null?void 0:C.source}}};var b,f,B;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(B=(f=s.parameters)==null?void 0:f.docs)==null?void 0:B.source}}};var S,y,k;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(k=(y=i.parameters)==null?void 0:y.docs)==null?void 0:k.source}}};var w,T,A;c.parameters={...c.parameters,docs:{...(w=c.parameters)==null?void 0:w.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(A=(T=c.parameters)==null?void 0:T.docs)==null?void 0:A.source}}};var E,P,x;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`args => {
  const [active, setActive] = useState(args.active);
  useEffect(() => {
    setActive(args.active);
  }, [args.active]);
  return <BottomSheet {...args} active={active} triggerClose={() => {
    action('triggerClose')();
    setActive(false);
  }} attachToElementID="storybook-root"> 
      {args.children}
    </BottomSheet>;
}`,...(x=(P=n.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};const K=["Default","WithoutCloseIcon","WithGrabber","WithBottomBarSpace","WithChildren","OnlyWithChildren"];export{r as Default,n as OnlyWithChildren,i as WithBottomBarSpace,c as WithChildren,s as WithGrabber,a as WithoutCloseIcon,K as __namedExportsOrder,J as default};
