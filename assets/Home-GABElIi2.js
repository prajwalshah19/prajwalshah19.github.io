import"./chunk-BEqpzyXh.js";import{d as e,t}from"./jsx-runtime-CJGOq7vC.js";import{n,r,t as i}from"./useRequest-k_F1FF-d.js";import{t as a}from"./InlineArrow-dxslHKRd.js";import{t as o}from"./RequestError-BGow_IGI.js";import{r as s}from"./articleData-BGrBdbJV.js";import{n as c,t as l}from"./dist-DAgowvkw.js";import{n as u,t as d}from"./CollectionRow-BUFBBcvC.js";e();var f=async()=>n.fetch(`*[defined(slug.current) && defined(date) && (_type == "project" || (${s} && comingSoon != true))] | order(date desc, _id asc)[0...3] {
    _id, _type, date,
    "title": coalesce(title, name),
    "slug": slug.current,
    "summary": coalesce(excerpt, description)
  }`),p=t(),m={project:{label:`Project`,path:`/projects`},article:{label:`Writing`,path:`/articles`}},h=new Intl.DateTimeFormat(`en-US`,{month:`short`,year:`numeric`,timeZone:`UTC`}),g=()=>(0,p.jsx)(u,{load:f,label:`recent work`,allHref:`/projects`,renderItem:e=>(0,p.jsx)(d,{title:e.title,date:`${m[e._type].label} · ${h.format(new Date(e.date))}`,href:`${m[e._type].path}/${e.slug}`,summary:e.summary&&c(e.summary),compact:!0},e._id)}),_=async()=>n.fetch(`*[_type == "richText" && label == "about"][0]{
      _id,
      label,
      content
    }`),v=async()=>n.fetch(`*[_type == "plainText" && label == "githubLink"][0]{
      _id,
      label,
      content
    }`),y=async()=>n.fetch(`*[_type == "plainText" && label == "linkedinLink"][0]{
      _id,
      label,
      content
    }`),b=async()=>n.fetch(`*[_type == "plainText" && label == "xLink"][0]{
      _id,
      label,
      content
    }`),x={block:{normal:({children:e})=>Array.isArray(e)&&e.length===1&&typeof e[0]==`string`&&e[0].trim()===``?(0,p.jsx)(`div`,{className:`h-2`}):(0,p.jsx)(`p`,{className:`mb-4`,children:e})},marks:{link:({value:e,children:t})=>(0,p.jsxs)(`a`,{href:e?.href,target:`_blank`,rel:`noopener noreferrer`,className:`underline underline-offset-2 hover:opacity-70 transition-opacity`,children:[t,(0,p.jsx)(a,{})]})}},S=()=>{let e=i(`about`,_),t=i(`github`,v),n=i(`linkedin`,y),a=i(`x`,b),s=e.status===`ready`?e.data:null,c=t.status===`ready`?t.data:null,u=n.status===`ready`?n.data:null,d=a.status===`ready`?a.data:null,f=[{label:`GitHub`,url:c?.content},{label:`LinkedIn`,url:u?.content},{label:`X`,url:d?.content}].filter(e=>e.url);return(0,p.jsx)(p.Fragment,{children:(0,p.jsxs)(`div`,{className:`w-full max-w-2xl mx-auto px-6 pb-24`,children:[e.status===`loading`&&(0,p.jsx)(`p`,{role:`status`,children:`Loading about…`}),e.status===`error`&&(0,p.jsx)(o,{label:`the about section`}),e.status===`ready`&&!s?.content?.length&&(0,p.jsx)(`p`,{role:`status`,children:`About information is not available yet.`}),(t.status===`error`||n.status===`error`||a.status===`error`)&&(0,p.jsx)(o,{label:`some social links`}),(0,p.jsx)(`div`,{className:`text-sm text-primary dark:text-secondary leading-relaxed`,children:s?.content&&(0,p.jsx)(l,{value:s.content,components:x})}),f.length>0&&(0,p.jsx)(`div`,{className:`flex gap-4 mt-2 mb-4`,children:f.map(e=>(0,p.jsxs)(`a`,{href:e.url||void 0,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1 text-sm text-primary dark:text-secondary opacity-70 hover:opacity-100 hover:underline underline-offset-4 transition-opacity`,children:[e.label,(0,p.jsx)(r,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})]},e.label))}),(0,p.jsx)(`h2`,{className:`text-sm font-semibold text-primary dark:text-secondary mt-12 mb-2`,children:`Recent`}),(0,p.jsx)(g,{})]})})};export{S as default};