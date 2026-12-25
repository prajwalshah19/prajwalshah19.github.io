import{n as e}from"./useRequest-k_F1FF-d.js";var t=`_type == "article" && !(slug.current in ${JSON.stringify([`but-what-about-the-consumer`,`interaction-models-financial-streams`])})`,n=async()=>{let n=`*[${t} && defined(slug.current)] | order(date desc, _id asc) {
    _id, title, slug, excerpt, date, comingSoon
  }`;return await e.fetch(n)},r=async n=>{let r=`*[${t} && slug.current == $slug][0] {
      _id,
      title,
      slug,
      excerpt,
      date,
      link,
      comingSoon,
      content
    }`;return await e.fetch(r,{slug:n})};export{n,t as r,r as t};