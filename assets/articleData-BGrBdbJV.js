import{n as e}from"./useRequest-k_F1FF-d.js";var t=[`but-what-about-the-consumer`,`interaction-models-financial-streams`],n=[`bootleggers-and-baptists`],r=`_type == "article" && !(slug.current in ${JSON.stringify(t)})`,i=`${r} && !(slug.current in ${JSON.stringify(n)})`,a=async()=>{let t=`*[${i} && defined(slug.current)] | order(date desc, _id asc) {
    _id, title, slug, excerpt, date, comingSoon
  }`;return await e.fetch(t)},o=async t=>{let n=`*[${r} && slug.current == $slug][0] {
      _id,
      title,
      slug,
      excerpt,
      date,
      link,
      comingSoon,
      content
    }`;return await e.fetch(n,{slug:t})};export{a as n,i as r,o as t};