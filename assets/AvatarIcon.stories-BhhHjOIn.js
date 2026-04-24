import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{A as s,V as ar}from"./Avatar-BgmvRwA9.js";import{g as or}from"./utils-Bj5k7orJ.js";import{F as r}from"./checkbox_indeterminate-CbQgUMZC.js";import{a as tr}from"./AvatarSBArgTypes-D4BIOXcn.js";import"./iframe-D-eDQpsI.js";import"./preload-helper-Dp1pzeXC.js";import"./select_themed-98uQVH49.js";import"./utils-DeMylK9-.js";import"./classNames-BKbzXw1d.js";const vr={title:"PODS Components/Avatar/Avatar Icon",component:s,argTypes:tr,parameters:{docs:{description:{component:or("https://www.figma.com/design/sy4Mb4t2fmscgq8DTqcO7R/Components-v3.0?node-id=126-155&m=dev")}}}},a=o=>e.jsx(s,{...o}),n=a.bind({});n.args={type:"icon",size:"extra-large",avatarIcon:{Icon:e.jsx(r,{})}};const i=a.bind({});i.args={type:"icon",size:"extra-large",iconType:"status",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const c=a.bind({});c.args={type:"icon",size:"extra-large",iconType:"action",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const l=a.bind({});l.args={type:"icon",size:"extra-large",selected:!0,avatarIcon:{Icon:e.jsx(r,{})}};const d=a.bind({});d.args={type:"icon",size:"large",avatarIcon:{Icon:e.jsx(r,{})}};const p=a.bind({});p.args={type:"icon",size:"large",iconType:"status",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const m=a.bind({});m.args={type:"icon",size:"large",iconType:"action",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const u=a.bind({});u.args={type:"icon",size:"large",selected:!0,avatarIcon:{Icon:e.jsx(r,{})}};const g=a.bind({});g.args={type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconType:"fill"}};const v=a.bind({});v.args={type:"icon",size:"regular",iconType:"status",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const x=a.bind({});x.args={type:"icon",size:"regular",iconType:"action",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const I=a.bind({});I.args={type:"icon",size:"regular",selected:!0,avatarIcon:{Icon:e.jsx(r,{})}};const y=a.bind({});y.args={type:"icon",size:"small",avatarIcon:{Icon:e.jsx(r,{}),iconType:"fill"}};const f=a.bind({});f.args={type:"icon",size:"small",iconType:"status",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const S=a.bind({});S.args={type:"icon",size:"small",iconType:"action",Icon:e.jsx(r,{}),selected:!1,avatarIcon:{Icon:e.jsx(r,{})}};const h=a.bind({});h.args={type:"icon",size:"small",selected:!0,avatarIcon:{Icon:e.jsx(r,{})}};const j=a.bind({});j.args={type:"icon",size:"extra-large",avatarIcon:{Icon:e.jsx(r,{}),outline:!0}};const A=a.bind({});A.args={type:"icon",size:"large",avatarIcon:{Icon:e.jsx(r,{}),outline:!0}};const z=a.bind({});z.args={type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),outline:!0}};const C=a.bind({});C.args={type:"icon",size:"small",avatarIcon:{Icon:e.jsx(r,{}),outline:!0}};const D=a.bind({});D.args={type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{})}};const R=()=>{const o=ar.map(t=>({color:t})).concat([{color:"random"}]);return e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px"},children:o.map(({color:t})=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{marginBottom:"8px",fontSize:"14px",color:"var(--text-neutral-strong-v3)"},children:t}),e.jsx(s,{type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconColor:t}})]},t))})},L=()=>{const o=["user-001","user-002","user-003","user-004","user-005","user-006","user-007","user-008","user-009","user-010","user-011","user-012","user-013","user-014","user-015","user-016"];return e.jsxs("div",{children:[e.jsx("div",{style:{marginBottom:"16px",fontSize:"14px",color:"var(--text-neutral-strong-v3)"},children:"Deterministic colors - Different IDs get different colors from 12 available colors"}),e.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",color:"var(--text-neutral-medium-v3)"},children:"Each unique ID is hashed to one of the 12 colors (lavender, water, pepperMint, frostedMint, sprout, earlyDawn, wheatField, mistyRose, softPeach, lightRose, purpleChalk, plum)"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px"},children:o.map(t=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsxs("div",{style:{marginBottom:"8px",fontSize:"12px",color:"var(--text-neutral-strong-v3)"},children:["ID: ",t]}),e.jsx(s,{type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconColor:"deterministic",id:t}})]},t))})]})},b=()=>{const o="user-123";return e.jsxs("div",{children:[e.jsxs("div",{style:{marginBottom:"16px",fontSize:"14px",color:"var(--text-neutral-strong-v3)"},children:["Same ID (",o,") = Same Color (Deterministic)"]}),e.jsx("div",{style:{display:"flex",gap:"16px",alignItems:"center"},children:[1,2,3,4,5].map(t=>e.jsx("div",{style:{textAlign:"center"},children:e.jsx(s,{type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconColor:"deterministic",id:o}})},t))})]})},T=()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px"},children:ar.slice(0,4).map(o=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsxs("div",{style:{marginBottom:"8px",fontSize:"14px",color:"var(--text-neutral-strong-v3)"},children:[o," (outline)"]}),e.jsx(s,{type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconColor:o,outline:!0}})]},o))}),O=()=>e.jsxs("div",{children:[e.jsx("div",{style:{marginBottom:"16px",fontSize:"14px",color:"var(--text-neutral-strong-v3)"},children:"Random colors - Each avatar gets a random color from the 12 available colors"}),e.jsx("div",{style:{marginBottom:"8px",fontSize:"12px",color:"var(--text-neutral-medium-v3)"},children:"Note: Colors are randomized on each render. Refresh to see different colors."}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:"16px"},children:[1,2,3,4,5,6,7,8,9,10,11,12].map(o=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsxs("div",{style:{marginBottom:"8px",fontSize:"12px",color:"var(--text-neutral-strong-v3)"},children:["Random ",o]}),e.jsx(s,{type:"icon",size:"regular",avatarIcon:{Icon:e.jsx(r,{}),iconColor:"random"}})]},o))})]});R.__docgenInfo={description:"",methods:[],displayName:"IconColorVariants"};L.__docgenInfo={description:"",methods:[],displayName:"DeterministicIconColor"};b.__docgenInfo={description:"",methods:[],displayName:"DeterministicColorConsistency"};T.__docgenInfo={description:"",methods:[],displayName:"IconColorWithOutline"};O.__docgenInfo={description:"",methods:[],displayName:"RandomIconColor"};var W,B,E;n.parameters={...n.parameters,docs:{...(W=n.parameters)==null?void 0:W.docs,source:{originalSource:"args => <Avatar {...args} />",...(E=(B=n.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};var _,w,V;i.parameters={...i.parameters,docs:{...(_=i.parameters)==null?void 0:_.docs,source:{originalSource:"args => <Avatar {...args} />",...(V=(w=i.parameters)==null?void 0:w.docs)==null?void 0:V.source}}};var k,N,M;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:"args => <Avatar {...args} />",...(M=(N=c.parameters)==null?void 0:N.docs)==null?void 0:M.source}}};var F,q,P;l.parameters={...l.parameters,docs:{...(F=l.parameters)==null?void 0:F.docs,source:{originalSource:"args => <Avatar {...args} />",...(P=(q=l.parameters)==null?void 0:q.docs)==null?void 0:P.source}}};var H,U,G;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:"args => <Avatar {...args} />",...(G=(U=d.parameters)==null?void 0:U.docs)==null?void 0:G.source}}};var J,K,Q;p.parameters={...p.parameters,docs:{...(J=p.parameters)==null?void 0:J.docs,source:{originalSource:"args => <Avatar {...args} />",...(Q=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Q.source}}};var X,Y,Z;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:"args => <Avatar {...args} />",...(Z=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var $,ee,re;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:"args => <Avatar {...args} />",...(re=(ee=u.parameters)==null?void 0:ee.docs)==null?void 0:re.source}}};var ae,oe,te;g.parameters={...g.parameters,docs:{...(ae=g.parameters)==null?void 0:ae.docs,source:{originalSource:"args => <Avatar {...args} />",...(te=(oe=g.parameters)==null?void 0:oe.docs)==null?void 0:te.source}}};var se,ne,ie;v.parameters={...v.parameters,docs:{...(se=v.parameters)==null?void 0:se.docs,source:{originalSource:"args => <Avatar {...args} />",...(ie=(ne=v.parameters)==null?void 0:ne.docs)==null?void 0:ie.source}}};var ce,le,de;x.parameters={...x.parameters,docs:{...(ce=x.parameters)==null?void 0:ce.docs,source:{originalSource:"args => <Avatar {...args} />",...(de=(le=x.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var pe,me,ue;I.parameters={...I.parameters,docs:{...(pe=I.parameters)==null?void 0:pe.docs,source:{originalSource:"args => <Avatar {...args} />",...(ue=(me=I.parameters)==null?void 0:me.docs)==null?void 0:ue.source}}};var ge,ve,xe;y.parameters={...y.parameters,docs:{...(ge=y.parameters)==null?void 0:ge.docs,source:{originalSource:"args => <Avatar {...args} />",...(xe=(ve=y.parameters)==null?void 0:ve.docs)==null?void 0:xe.source}}};var Ie,ye,fe;f.parameters={...f.parameters,docs:{...(Ie=f.parameters)==null?void 0:Ie.docs,source:{originalSource:"args => <Avatar {...args} />",...(fe=(ye=f.parameters)==null?void 0:ye.docs)==null?void 0:fe.source}}};var Se,he,je;S.parameters={...S.parameters,docs:{...(Se=S.parameters)==null?void 0:Se.docs,source:{originalSource:"args => <Avatar {...args} />",...(je=(he=S.parameters)==null?void 0:he.docs)==null?void 0:je.source}}};var Ae,ze,Ce;h.parameters={...h.parameters,docs:{...(Ae=h.parameters)==null?void 0:Ae.docs,source:{originalSource:"args => <Avatar {...args} />",...(Ce=(ze=h.parameters)==null?void 0:ze.docs)==null?void 0:Ce.source}}};var De,Re,Le;j.parameters={...j.parameters,docs:{...(De=j.parameters)==null?void 0:De.docs,source:{originalSource:"args => <Avatar {...args} />",...(Le=(Re=j.parameters)==null?void 0:Re.docs)==null?void 0:Le.source}}};var be,Te,Oe;A.parameters={...A.parameters,docs:{...(be=A.parameters)==null?void 0:be.docs,source:{originalSource:"args => <Avatar {...args} />",...(Oe=(Te=A.parameters)==null?void 0:Te.docs)==null?void 0:Oe.source}}};var We,Be,Ee;z.parameters={...z.parameters,docs:{...(We=z.parameters)==null?void 0:We.docs,source:{originalSource:"args => <Avatar {...args} />",...(Ee=(Be=z.parameters)==null?void 0:Be.docs)==null?void 0:Ee.source}}};var _e,we,Ve;C.parameters={...C.parameters,docs:{...(_e=C.parameters)==null?void 0:_e.docs,source:{originalSource:"args => <Avatar {...args} />",...(Ve=(we=C.parameters)==null?void 0:we.docs)==null?void 0:Ve.source}}};var ke,Ne,Me;D.parameters={...D.parameters,docs:{...(ke=D.parameters)==null?void 0:ke.docs,source:{originalSource:"args => <Avatar {...args} />",...(Me=(Ne=D.parameters)==null?void 0:Ne.docs)==null?void 0:Me.source}}};var Fe,qe,Pe;R.parameters={...R.parameters,docs:{...(Fe=R.parameters)==null?void 0:Fe.docs,source:{originalSource:`() => {
  const colorVariants = VALID_COLORS.map(color => ({
    color
  })).concat([{
    color: "random"
  }]);
  return <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px"
  }}>
      {colorVariants.map(({
      color
    }) => <div key={color} style={{
      textAlign: "center"
    }}>
          <div style={{
        marginBottom: "8px",
        fontSize: "14px",
        color: "var(--text-neutral-strong-v3)"
      }}>
            {color}
          </div>
          <Avatar type="icon" size="regular" avatarIcon={{
        Icon: <StatusIntermediate />,
        iconColor: color as InitialsColorType
      }} />
        </div>)}
    </div>;
}`,...(Pe=(qe=R.parameters)==null?void 0:qe.docs)==null?void 0:Pe.source}}};var He,Ue,Ge;L.parameters={...L.parameters,docs:{...(He=L.parameters)==null?void 0:He.docs,source:{originalSource:`() => {
  // Using varied IDs to demonstrate different IDs get different colors from the 12 available colors
  const ids = ["user-001", "user-002", "user-003", "user-004", "user-005", "user-006", "user-007", "user-008", "user-009", "user-010", "user-011", "user-012", "user-013", "user-014", "user-015", "user-016"];
  return <div>
      <div style={{
      marginBottom: "16px",
      fontSize: "14px",
      color: "var(--text-neutral-strong-v3)"
    }}>
        Deterministic colors - Different IDs get different colors from 12 available colors
      </div>
      <div style={{
      marginBottom: "8px",
      fontSize: "12px",
      color: "var(--text-neutral-medium-v3)"
    }}>
        Each unique ID is hashed to one of the 12 colors (lavender, water, pepperMint, frostedMint, sprout, earlyDawn, wheatField, mistyRose, softPeach, lightRose, purpleChalk, plum)
      </div>
      <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "16px"
    }}>
        {ids.map(id => <div key={id} style={{
        textAlign: "center"
      }}>
            <div style={{
          marginBottom: "8px",
          fontSize: "12px",
          color: "var(--text-neutral-strong-v3)"
        }}>
              ID: {id}
            </div>
            <Avatar type="icon" size="regular" avatarIcon={{
          Icon: <StatusIntermediate />,
          iconColor: "deterministic",
          id: id
        }} />
          </div>)}
      </div>
    </div>;
}`,...(Ge=(Ue=L.parameters)==null?void 0:Ue.docs)==null?void 0:Ge.source}}};var Je,Ke,Qe;b.parameters={...b.parameters,docs:{...(Je=b.parameters)==null?void 0:Je.docs,source:{originalSource:`() => {
  const sameId = "user-123";
  return <div>
      <div style={{
      marginBottom: "16px",
      fontSize: "14px",
      color: "var(--text-neutral-strong-v3)"
    }}>
        Same ID ({sameId}) = Same Color (Deterministic)
      </div>
      <div style={{
      display: "flex",
      gap: "16px",
      alignItems: "center"
    }}>
        {[1, 2, 3, 4, 5].map(index => <div key={index} style={{
        textAlign: "center"
      }}>
            <Avatar type="icon" size="regular" avatarIcon={{
          Icon: <StatusIntermediate />,
          iconColor: "deterministic",
          id: sameId
        }} />
          </div>)}
      </div>
    </div>;
}`,...(Qe=(Ke=b.parameters)==null?void 0:Ke.docs)==null?void 0:Qe.source}}};var Xe,Ye,Ze;T.parameters={...T.parameters,docs:{...(Xe=T.parameters)==null?void 0:Xe.docs,source:{originalSource:`() => {
  return <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "16px"
  }}>
      {VALID_COLORS.slice(0, 4).map(color => <div key={color} style={{
      textAlign: "center"
    }}>
          <div style={{
        marginBottom: "8px",
        fontSize: "14px",
        color: "var(--text-neutral-strong-v3)"
      }}>
            {color} (outline)
          </div>
          <Avatar type="icon" size="regular" avatarIcon={{
        Icon: <StatusIntermediate />,
        iconColor: color as InitialsColorType,
        outline: true
      }} />
        </div>)}
    </div>;
}`,...(Ze=(Ye=T.parameters)==null?void 0:Ye.docs)==null?void 0:Ze.source}}};var $e,er,rr;O.parameters={...O.parameters,docs:{...($e=O.parameters)==null?void 0:$e.docs,source:{originalSource:`() => {
  return <div>
      <div style={{
      marginBottom: "16px",
      fontSize: "14px",
      color: "var(--text-neutral-strong-v3)"
    }}>
        Random colors - Each avatar gets a random color from the 12 available colors
      </div>
      <div style={{
      marginBottom: "8px",
      fontSize: "12px",
      color: "var(--text-neutral-medium-v3)"
    }}>
        Note: Colors are randomized on each render. Refresh to see different colors.
      </div>
      <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "16px"
    }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(index => <div key={index} style={{
        textAlign: "center"
      }}>
            <div style={{
          marginBottom: "8px",
          fontSize: "12px",
          color: "var(--text-neutral-strong-v3)"
        }}>
              Random {index}
            </div>
            <Avatar type="icon" size="regular" avatarIcon={{
          Icon: <StatusIntermediate />,
          iconColor: "random"
        }} />
          </div>)}
      </div>
    </div>;
}`,...(rr=(er=O.parameters)==null?void 0:er.docs)==null?void 0:rr.source}}};const xr=["ExtraLarge","ExtraLargeWithStatusIcon","ExtraLargeWithActionIcon","ExtraLargeSelected","Large","LargeWithStatusIcon","LargeWithActionIcon","LargeSelected","Regular","RegularWithStatusIcon","RegularWithActionIcon","RegularSelected","Small","SmallWithStatusIcon","SmallWithActionIcon","SmallSelected","ExtraLargeOutline","LargeOutline","RegularOutline","SmallOutline","DefaultColor","IconColorVariants","DeterministicIconColor","DeterministicColorConsistency","IconColorWithOutline","RandomIconColor"];export{D as DefaultColor,b as DeterministicColorConsistency,L as DeterministicIconColor,n as ExtraLarge,j as ExtraLargeOutline,l as ExtraLargeSelected,c as ExtraLargeWithActionIcon,i as ExtraLargeWithStatusIcon,R as IconColorVariants,T as IconColorWithOutline,d as Large,A as LargeOutline,u as LargeSelected,m as LargeWithActionIcon,p as LargeWithStatusIcon,O as RandomIconColor,g as Regular,z as RegularOutline,I as RegularSelected,x as RegularWithActionIcon,v as RegularWithStatusIcon,y as Small,C as SmallOutline,h as SmallSelected,S as SmallWithActionIcon,f as SmallWithStatusIcon,xr as __namedExportsOrder,vr as default};
