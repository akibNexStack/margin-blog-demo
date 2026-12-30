import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import FixTestPage from './FixTestPage';
import AuditFixtures, { fixturePaths } from './AuditFixtures';
import { writerPosts, useWriterPreview, WriterArticle } from './writer-content';

const demoPosts = [
  {slug:'the-art-of-paying-attention',category:'Life',title:'The art of paying attention',excerpt:'A slower morning. An unfamiliar street. Sometimes the best ideas arrive when we stop looking for them.',image:'photo-1441974231531-c6227db76b6e',date:'December 12, 2026',time:'5 min read',color:'#e4e9db'},
  {slug:'designing-for-a-little-less',category:'Design',title:'Designing for a little less',excerpt:'Why making something simpler often means thinking a little harder.',image:'photo-1494438639946-1ebd1d20bf85',date:'December 10, 2026',time:'4 min read',color:'#eee4d8'},
  {slug:'a-more-human-internet',category:'Technology',title:'A more human internet',excerpt:'Small corners of the web are reminding us what connection can feel like.',image:'photo-1499750310107-5fef28a66643',date:'December 8, 2026',time:'6 min read',color:'#e4e8ed'},
  {slug:'take-the-scenic-route',category:'Life',title:'Take the scenic route',excerpt:'On getting a little lost, finding perspective, and leaving room for the unexpected.',image:'photo-1470770841072-f978cf4d019e',date:'December 5, 2026',time:'3 min read',color:'#e2e8dc'}
];
const posts = [...writerPosts, ...demoPosts];
const photo = (id,w=1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;
function App(){
 const [path,setPath]=useState(window.location.pathname);
 const [category,setCategory]=useState('All stories');
 const [search,setSearch]=useState('');
 const previewPost=useWriterPreview(path==='/writer-preview');
 React.useEffect(()=>{const fn=()=>{setPath(window.location.pathname);window.scrollTo(0,0)};window.addEventListener('popstate',fn);return()=>window.removeEventListener('popstate',fn)},[]);
 function go(event,url){if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;event.preventDefault();history.pushState({},'',url);setPath(url);window.scrollTo(0,0)}
 const link=(url)=>({href:url,onClick:e=>go(e,url)});
 const post=posts.find(p=>path===`/blog/${encodeURIComponent(p.slug)}`);
 const visible=posts.filter(p=>(category==='All stories'||p.category===category)&&`${p.title} ${p.excerpt}`.toLowerCase().includes(search.toLowerCase()));
 
 /* cmo:route-title:%2Ffield-notes:start */
 React.useEffect(() => {
   if (path !== "/field-notes") return;
   const previousTitle = document.title;
   document.title = "Field Notes on Paying Attention | Margin";
   return () => { if (document.title === "Field Notes on Paying Attention | Margin") document.title = previousTitle; };
 }, [path]);
 /* cmo:route-title:%2Ffield-notes:end */
 
 /* cmo:route-title:%2F:start */
 React.useEffect(() => {
   if (path !== "/") return;
   const previousTitle = document.title;
   document.title = "Margin Journal | Design, Technology & Everyday Life";
   return () => { if (document.title === "Margin Journal | Design, Technology & Everyday Life") document.title = previousTitle; };
 }, [path]);
 /* cmo:route-title:%2F:end */
 
 React.useEffect(() => {
   if (path !== "/wrong-test-page") return;
   const existing = document.head.querySelector('link[rel="canonical"]');
   if (existing) return;
   const link = document.createElement('link');
   link.rel = 'canonical';
   link.href = "https://test-project-lemon-seven.vercel.app/wrong-test-page";
   link.setAttribute('data-cmo-canonical', 'true');
   document.head.appendChild(link);
   return () => link.remove();
 }, [path]);
 return <><header><a className="logo" {...link('/')}>margin<span>✳</span></a><nav aria-label="Main navigation"><a {...link('/')} className={path==='/'?'active':''}>The journal</a><a {...link('/blog/the-art-of-paying-attention')}>Featured story</a><a {...link('/fix-test')} className={path.startsWith('/fix-test')?'active':''}>Fix test</a></nav><span className="header-note">An independent journal</span></header>
 {path==='/writer-preview'?(previewPost?<WriterArticle post={previewPost} link={link} preview/>:<main className="not-found"><p role="status">Waiting for your saved Writer article…</p></main>):fixturePaths.includes(path)?<AuditFixtures key={path} path={path} link={link}/>:path==='/fix-test'?<FixTestPage link={link}/>:path==='/'?<main><section className="intro"><p className="eyebrow">IDEAS WORTH MAKING ROOM FOR</p><h1>A little room<br/>for <em>good ideas.</em></h1><p className="intro-copy"><a href="https://test-project-lemon-seven.vercel.app/field-notes">Notes on design, technology, and the everyday.</a><br/>For curious minds who like to look a little closer.</p><span className="intro-mark" aria-hidden="true">✳</span></section>
 <a className="featured" {...link(`/blog/${demoPosts[0].slug}`)}><div className="feature-image"><img src={photo(demoPosts[0].image)} alt="Sunlight filtering through a quiet green forest"/><span className="image-label">THE EDITOR'S PICK</span></div><div className="feature-copy"><p className="eyebrow">LIFE & PERSPECTIVE</p><h2>{demoPosts[0].title}</h2><p>{demoPosts[0].excerpt}</p><div className="byline"><span className="avatar">AK</span><span>Alex Kim<small>{demoPosts[0].date} · {demoPosts[0].time}</small></span></div><span className="read-link">Read the story</span></div></a>
 <section className="stories"><div className="section-heading"><h2>The latest stories<span> / {String(posts.length).padStart(2,'0')}</span></h2><label className="search"><span aria-hidden="true">⌕</span><input aria-label="Search stories" placeholder="Find a story…" value={search} onChange={e=>setSearch(e.target.value)}/></label></div><div className="filters" aria-label="Filter stories">{['All stories',...new Set(posts.map(p=>p.category))].map(c=><button key={c} className={category===c?'selected':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="grid">{visible.map(p=><a className="card" key={p.slug} {...link(`/blog/${encodeURIComponent(p.slug)}`)}><div className="card-image" style={{background:p.color}}>{p.writerArticle?(p.imageUrl?<img src={p.imageUrl} alt={p.featuredImageAlt||p.title} loading="lazy"/>:<span className="writer-card-fallback" aria-hidden="true">✳</span>):<img src={photo(p.image,700)} alt={p.title} loading="lazy"/>}</div><p className="eyebrow">{p.category}</p><h3>{p.title}</h3><p>{p.excerpt}</p><small>{p.date} <span>·</span> {p.time}</small></a>)}</div>{!visible.length&&<p className="empty">No stories found. Try a different search or category.</p>}</section><section className="closing"><span>✳</span><h2>Stay curious.<br/>There’s always more to notice.</h2><p>A small collection of stories. A fresh perspective.</p></section></main>
 :post?.writerArticle?<WriterArticle post={post} link={link}/>:post?<main className="article"><a className="back" {...link('/')}>Back to the journal</a><div className="article-head"><p className="eyebrow">{post.category} · THE MARGIN JOURNAL</p><h1>{post.title}</h1><p className="dek">{post.excerpt}</p><div className="byline"><span className="avatar">AK</span><span>Alex Kim<small>{post.date} · {post.time}</small></span></div></div><img className="article-hero" src={photo(post.image,1600)} alt={post.title}/><div className="prose"><p>There is a particular kind of clarity that comes when we give ourselves a little room. Room to pause, to look around, and to consider something beyond the next thing on our list.</p><p>We spend so much of our day moving from one task to another that the spaces in between can start to feel like wasted time. But those spaces are often where the interesting things happen.</p><h2>{post.category==='Design'?'Start with what matters':post.category==='Technology'?'Make space for connection':'Notice the small things'}</h2><p>A good place to begin is with a simple question: what have I been overlooking? It might be the light coming through a window, a conversation you have been meaning to have, or a familiar problem that deserves a different approach.</p><blockquote>“Attention is a small act that can change the shape of an ordinary day.”</blockquote><p>This is not a prescription for a perfect routine. It is an invitation to experiment. Put the phone away for ten minutes. Walk a different way home. Make something without deciding beforehand whether it will be useful.</p><h2>A little practice, every day</h2><p>Try choosing one thing to pay closer attention to this week. Keep a few notes. You do not need an elaborate system; a sentence at the end of the day is enough. Over time, the small observations begin to add up.</p><p>The world has no shortage of things worth noticing. Sometimes all we need is a little margin.</p><div className="article-end">Thanks for reading. <span>✳</span><p>This is a sample article for the demo blog.</p></div><a className="read-link" {...link('/')}>Explore all stories</a></div></main>
 :<main className="not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>A little off the page.</h1><p>Let’s find you something good to read.</p><a className="read-link" {...link('/')}>Back to the journal</a></main>}
 <footer><a className="logo" {...link('/')}>margin<span>✳</span></a><p>A little room for good ideas.</p><small>© 2026 Margin · A demo journal, made with care.</small></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
