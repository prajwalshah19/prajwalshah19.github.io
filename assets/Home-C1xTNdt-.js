import"./chunk-BEqpzyXh.js";import{d as e,t}from"./jsx-runtime-CJGOq7vC.js";import{n,r,t as i}from"./useRequest-k_F1FF-d.js";import{t as a}from"./InlineArrow-dxslHKRd.js";import{t as o}from"./RequestError-BGow_IGI.js";import{t as s}from"./dist-DAgowvkw.js";import{t as c}from"./ExperienceList-ML52k1aS.js";e();var l=async()=>n.fetch(`*[_type == "richText" && label == "about"][0]{
      _id,
      label,
      content
    }`),u=async()=>n.fetch(`*[_type == "plainText" && label == "githubLink"][0]{
      _id,
      label,
      content
    }`),d=async()=>n.fetch(`*[_type == "plainText" && label == "linkedinLink"][0]{
      _id,
      label,
      content
    }`),f=async()=>n.fetch(`*[_type == "plainText" && label == "xLink"][0]{
      _id,
      label,
      content
    }`),p=t(),m={block:{normal:({children:e})=>Array.isArray(e)&&e.length===1&&typeof e[0]==`string`&&e[0].trim()===``?(0,p.jsx)(`div`,{className:`h-2`}):(0,p.jsx)(`p`,{className:`mb-4`,children:e})},marks:{link:({value:e,children:t})=>(0,p.jsxs)(`a`,{href:e?.href,target:`_blank`,rel:`noopener noreferrer`,className:`underline underline-offset-2 hover:opacity-70 transition-opacity`,children:[t,(0,p.jsx)(a,{})]})}},h=()=>{let e=i(`about`,l),t=i(`github`,u),n=i(`linkedin`,d),a=i(`x`,f),h=e.status===`ready`?e.data:null,g=t.status===`ready`?t.data:null,_=n.status===`ready`?n.data:null,v=a.status===`ready`?a.data:null,y=[{label:`GitHub`,url:g?.content},{label:`LinkedIn`,url:_?.content},{label:`X`,url:v?.content}].filter(e=>e.url);return(0,p.jsx)(p.Fragment,{children:(0,p.jsxs)(`div`,{className:`w-full max-w-2xl mx-auto px-6 pb-24`,children:[e.status===`loading`&&(0,p.jsx)(`p`,{role:`status`,children:`Loading about…`}),e.status===`error`&&(0,p.jsx)(o,{label:`the about section`}),e.status===`ready`&&!h?.content?.length&&(0,p.jsx)(`p`,{role:`status`,children:`About information is not available yet.`}),(t.status===`error`||n.status===`error`||a.status===`error`)&&(0,p.jsx)(o,{label:`some social links`}),(0,p.jsx)(`div`,{className:`text-sm text-primary dark:text-secondary leading-relaxed`,children:h?.content&&(0,p.jsx)(s,{value:h.content,components:m})}),y.length>0&&(0,p.jsx)(`div`,{className:`flex gap-4 mt-2 mb-4`,children:y.map(e=>(0,p.jsxs)(`a`,{href:e.url||void 0,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1 text-sm text-primary dark:text-secondary opacity-70 hover:opacity-100 hover:underline underline-offset-4 transition-opacity`,children:[e.label,(0,p.jsx)(r,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})]},e.label))}),(0,p.jsx)(`h2`,{className:`text-sm font-semibold text-primary dark:text-secondary mt-12 mb-2`,children:`Experience`}),(0,p.jsx)(c,{})]})})};export{h as default};