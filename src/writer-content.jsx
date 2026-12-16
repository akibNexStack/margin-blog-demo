import React from 'react';

const files = import.meta.glob('./content/writer/*.json', { eager: true, import: 'default' });
const safeImage = (value) => {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined; }
  catch { return undefined; }
};

// Preview messages are untrusted, even when sent by an authenticated editor.
export function sanitizeArticleHtml(html) {
  const document = new DOMParser().parseFromString(String(html), 'text/html');
  const allowed = new Set('p h2 h3 h4 h5 h6 strong em mark span ul ol li blockquote table caption thead tbody tfoot tr th td a figure figcaption img hr br pre code section'.split(' '));
  for (const element of [...document.body.querySelectorAll('*')].reverse()) {
    if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'TEMPLATE'].includes(element.tagName)) { element.remove(); continue; }
    if (!allowed.has(element.localName)) { element.replaceWith(...element.childNodes); continue; }
    for (const attr of [...element.attributes]) {
      const keep = (['alt', 'title'].includes(attr.name) && element.localName === 'img') ||
        (['rowspan', 'colspan'].includes(attr.name) && ['td', 'th'].includes(element.localName) && /^[1-9]\d{0,2}$/.test(attr.value)) ||
        (attr.name === 'scope' && element.localName === 'th' && ['row', 'col', 'rowgroup', 'colgroup'].includes(attr.value)) ||
        (attr.name === 'dir' && ['auto', 'rtl', 'ltr'].includes(attr.value)) ||
        (attr.name === 'href' && element.localName === 'a') || (attr.name === 'src' && element.localName === 'img');
      if (!keep) element.removeAttribute(attr.name);
    }
    for (const attr of ['href', 'src']) if (element.hasAttribute(attr)) {
      try {
        const url = new URL(element.getAttribute(attr), window.location.origin);
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) element.removeAttribute(attr);
      } catch { element.removeAttribute(attr); }
    }
  }
  return document.body.innerHTML;
}

function validArticle(article) {
  return article?.schemaVersion === 1 && /^[a-f0-9-]{36}$/i.test(article.source?.contentId ?? '') &&
    /^[a-f0-9-]{36}$/i.test(article.source?.versionId ?? '') && typeof article.slug === 'string' &&
    typeof article.title === 'string' && article.title.length <= 1000 && typeof article.bodyHtml === 'string' && article.bodyHtml.length <= 100000;
}

export function asPost(article) {
  return {
    ...article, category: article.category || 'Journal', color: '#eef1e7', writerArticle: true,
    imageUrl: safeImage(article.featuredImageUrl), author: article.author || 'The Margin Journal',
    date: new Date(article.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }),
    time: `${article.readingMinutes || 1} min read`,
  };
}
export const writerPosts = Object.values(files).filter(validArticle).map(asPost)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function useWriterPreview(active) {
  const [article, setArticle] = React.useState(null);
  React.useEffect(() => {
    if (!active) return;
    let editorOrigin;
    try {
      const editor = new URL(new URLSearchParams(window.location.search).get('editorOrigin'));
      if (editor.origin !== editor.href.replace(/\/$/, '') || editor.username || editor.password ||
        !(editor.protocol === 'https:' || (editor.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(editor.hostname)))) return;
      editorOrigin = editor.origin;
    } catch { return; }
    const robots = document.createElement('meta');
    robots.name = 'robots'; robots.content = 'noindex,nofollow,noarchive'; document.head.append(robots);
    function receive(event) {
      if (event.source !== window.parent || window.parent === window || event.data?.type !== 'cmo:writer-preview') return;
      if (event.origin !== editorOrigin || !validArticle(event.data.article)) return;
      setArticle(asPost(event.data.article));
      event.source.postMessage({ type: 'cmo:writer-preview-rendered', versionId: event.data.article.source.versionId }, event.origin);
    }
    window.addEventListener('message', receive);
    window.parent.postMessage({ type: 'cmo:writer-preview-ready' }, editorOrigin);
    return () => { window.removeEventListener('message', receive); robots.remove(); };
  }, [active]);
  return active ? article : null;
}

export function WriterArticle({ post, link, preview = false }) {
  React.useEffect(() => {
    const originalTitle = document.title;
    document.title = post.metaTitle || post.title;
    const meta = document.querySelector('meta[name="description"]') || document.createElement('meta');
    const originalDescription = meta.getAttribute('content'); const hadMeta = !!meta.parentNode;
    meta.name = 'description'; meta.content = post.metaDescription || post.excerpt || ''; if (!hadMeta) document.head.append(meta);
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link');
    const originalCanonical = canonical.getAttribute('href'); const hadCanonical = !!canonical.parentNode;
    if (!preview) { canonical.rel = 'canonical'; canonical.href = safeImage(post.canonicalUrl) || new URL('/blog/' + encodeURIComponent(post.slug), window.location.origin).href; if (!hadCanonical) document.head.append(canonical); }
    return () => { document.title = originalTitle; if (hadMeta) meta.setAttribute('content', originalDescription || ''); else meta.remove(); if (!preview) { if (hadCanonical) canonical.setAttribute('href', originalCanonical || ''); else canonical.remove(); } };
  }, [post, preview]);
  return <main className="article" data-cmo-writer-content={post.source.contentId} data-cmo-writer-version={post.source.versionId}>
    {preview && <p className="writer-preview-banner" role="status">Website preview · Saved version {post.source.version} · Not published</p>}
    <a className="back" {...link('/')}>Back to the journal</a>
    <div className="article-head"><p className="eyebrow">{post.category} · THE MARGIN JOURNAL</p><h1>{post.title}</h1><p className="dek">{post.excerpt}</p><div className="byline"><span className="avatar" aria-hidden="true">M</span><span>{post.author}<small>{post.date} · {post.time}</small></span></div></div>
    {post.imageUrl && <img className="article-hero" src={post.imageUrl} alt={post.featuredImageAlt || post.title} />}
    <div className="prose writer-prose" dir="auto"><div data-cmo-writer-body dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(post.bodyHtml) }} /><div className="article-end">Thanks for reading. <span>✳</span></div><a className="read-link" {...link('/')}>Explore all stories</a></div>
  </main>;
}
