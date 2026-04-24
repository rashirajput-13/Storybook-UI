import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{R as h,r as C}from"./iframe-D-eDQpsI.js";import{F as b}from"./chevron_right-zXG4eGZy.js";import{F as w}from"./star_on-Cy00Qwsp.js";import{A as l}from"./Avatar-BgmvRwA9.js";import{C as k}from"./Card-DftyS1bX.js";import{c as d}from"./classNames-BKbzXw1d.js";const q="_initialsAvatar_h0peq_6",_="_label_h0peq_14",j="_root_h0peq_35",x="_card_h0peq_40",A="_inner_h0peq_46",I="_cell_h0peq_59",R="_avatarWrap_h0peq_81",r={initialsAvatar:q,label:_,root:j,card:x,inner:A,cell:I,avatarWrap:R},N="View all contacts",c=({items:m,columnsPerRow:s=4,className:p,cardClassName:v})=>{const g=C.useMemo(()=>({gridTemplateColumns:`repeat(${Math.max(1,s)}, 1fr)`}),[s]),y=e=>e.variant==="profile"?a.jsx(l,{type:"profile",size:"large",avatarProfile:{imageURL:e.imageURL}}):e.variant==="initials"?a.jsx(l,{type:"initials",size:"large",iconType:e.starBadge?"action":void 0,Icon:e.starBadge?a.jsx(w,{"aria-hidden":!0}):void 0,avatarInitials:{initials:e.initials,initialsColor:e.initialsColor},customClass:r.initialsAvatar}):a.jsx(l,{type:"icon",size:"large",avatarIcon:{Icon:a.jsx(b,{"aria-hidden":!0})}}),n=e=>a.jsxs(a.Fragment,{children:[a.jsx("div",{className:r.avatarWrap,children:y(e)}),a.jsx("span",{className:r.label,children:e.label})]}),f=e=>{const i=e.onClick!=null,t=`payments-contact-grid-item-${e.id}`,o=e.variant==="viewAll"&&i?e.ariaLabel??N:i?e.label:void 0;return e.variant==="viewAll"?e.onClick?a.jsx("button",{type:"button",className:r.cell,"data-testid":t,role:"listitem","aria-label":o,onClick:e.onClick,children:n(e)},e.id):a.jsx("div",{className:r.cell,"data-testid":t,role:"listitem",children:n(e)},e.id):i?a.jsx("button",{type:"button",className:r.cell,"data-testid":t,role:"listitem","aria-label":o,onClick:()=>{var u;return(u=e.onClick)==null?void 0:u.call(e)},children:n(e)},e.id):a.jsx("div",{className:r.cell,"data-testid":t,role:"listitem",children:n(e)},e.id)};return a.jsx("div",{className:d(r.root,p),"data-testid":"payments-contact-grid",children:a.jsx(k,{customClass:d(r.card,v),children:a.jsx("div",{className:r.inner,role:"list","aria-label":"Contacts",style:g,children:m.map(e=>f(e))})})})},D=h.memo(c);c.__docgenInfo={description:"",methods:[],displayName:"PaymentsContactGrid",props:{items:{required:!0,tsType:{name:"Array",elements:[{name:"union",raw:`| PaymentsContactGridProfileItem
| PaymentsContactGridInitialsItem
| PaymentsContactGridViewAllItem`,elements:[{name:"signature",type:"object",raw:`{
  id: string;
  variant: "profile";
  label: string;
  imageURL: string;
  /** Optional; when set, cell is a focusable control. */
  onClick?: () => void;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"variant",value:{name:"literal",value:'"profile"',required:!0}},{key:"label",value:{name:"string",required:!0}},{key:"imageURL",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"Optional; when set, cell is a focusable control."}]}},{name:"signature",type:"object",raw:`{
  id: string;
  variant: "initials";
  label: string;
  initials: string;
  initialsColor: InitialsColorType;
  /** Bottom-trailing star (Figma: “Mumma”). */
  starBadge?: boolean;
  onClick?: () => void;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"variant",value:{name:"literal",value:'"initials"',required:!0}},{key:"label",value:{name:"string",required:!0}},{key:"initials",value:{name:"string",required:!0}},{key:"initialsColor",value:{name:"union",raw:`| "lavender"
| "water"
| "pepperMint"
| "frostedMint"
| "sprout"
| "earlyDawn"
| "wheatField"
| "mistyRose"
| "softPeach"
| "lightRose"
| "purpleChalk"
| "plum"
| "random"
| "deterministic"`,elements:[{name:"literal",value:'"lavender"'},{name:"literal",value:'"water"'},{name:"literal",value:'"pepperMint"'},{name:"literal",value:'"frostedMint"'},{name:"literal",value:'"sprout"'},{name:"literal",value:'"earlyDawn"'},{name:"literal",value:'"wheatField"'},{name:"literal",value:'"mistyRose"'},{name:"literal",value:'"softPeach"'},{name:"literal",value:'"lightRose"'},{name:"literal",value:'"purpleChalk"'},{name:"literal",value:'"plum"'},{name:"literal",value:'"random"'},{name:"literal",value:'"deterministic"'}],required:!0}},{key:"starBadge",value:{name:"boolean",required:!1},description:"Bottom-trailing star (Figma: “Mumma”)."},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}},{name:"signature",type:"object",raw:`{
  id: string;
  variant: "viewAll";
  label: string;
  onClick?: () => void;
  /** Defaults to a screen-reader-friendly “view all” phrase when omitted. */
  ariaLabel?: string;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"variant",value:{name:"literal",value:'"viewAll"',required:!0}},{key:"label",value:{name:"string",required:!0}},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}},{key:"ariaLabel",value:{name:"string",required:!1},description:"Defaults to a screen-reader-friendly “view all” phrase when omitted."}]}}]}],raw:"PaymentsContactGridItem[]"},description:""},columnsPerRow:{required:!1,tsType:{name:"number"},description:"How many cells per row (Figma reference uses 4).",defaultValue:{value:"4",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},cardClassName:{required:!1,tsType:{name:"string"},description:""}}};export{D as P};
