import React from 'react';
import { FixtureLinks } from './AuditFixtures';

// Intentionally broken fixtures: compare actual source fixes, not simulated states.
export default function FixTestPage({ link }) {
  React.useEffect(() => {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${window.location.origin}/wrong-test-page`;
    document.head.appendChild(canonical);
    return () => canonical.remove();
  }, []);

  return <main className="fix-test">
    <a className="back" {...link('/')}>Back to the journal</a>
    <section className="test-intro">
      <p className="eyebrow">MARGIN · LIVE AUDIT FIXTURE</p>
      <h1>Fix testing ground</h1>
      <p>এই পেজে ইচ্ছাকৃত ভুল আছে। Audit ও Before screenshot নিন, তারপর আসল source fix চালিয়ে একই URL ও viewport-এ After যাচাই করুন। কোনো simulated fix নেই।</p>
    </section>
    <FixtureLinks link={link}/>
    <section className="test-case" id="duplicate-headings">
      <p className="eyebrow">01 / DUPLICATE HEADINGS</p>
      <h1>A little room for good ideas</h1>
      <h1>A little room for good ideas</h1>
      <p>একই H1 দুইবার আছে। Duplicate সরালে দৃশ্যমান পরিবর্তন হবে। শুধু heading level বদলালে DOM-ও যাচাই করুন।</p>
    </section>
    <section className="test-case" id="responsive-images">
      <p className="eyebrow">02 / RESPONSIVE IMAGES</p>
      <h2>A forest that does not fit</h2>
      <p>960px fixed width; srcSet ও sizes নেই। 390px viewport-এ overflow দেখুন। Fixer-এর জন্য নিচে একই ছবির variant URL আছে।</p>
      <img className="test-broken-image" src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=85" width="960" height="540" alt="Sunlight filtering through a green forest" />
      <div className="test-variants">
        <a href="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=480&q=85">Forest image · 480px variant</a>
        <a href="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=960&q=85">Forest image · 960px variant</a>
        <a href="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=85">Forest image · 1920px variant</a>
      </div>
      <p>শুধু srcSet/sizes যোগ হলে screenshot একই থাকতে পারে। Network panel-এ loaded image ও mobile overflow যাচাই করুন। Remote images-এর জন্য internet প্রয়োজন।</p>
    </section>
    <section className="test-case" id="link-text">
      <p className="eyebrow">03 / LINK TEXT</p>
      <h2>Links without a clear destination</h2>
      <p>Our story about paying attention: <a className="read-link" {...link('/blog/the-art-of-paying-attention')}>Click here</a></p>
      <p>Our story about simpler design: <a className="read-link" {...link('/blog/designing-for-a-little-less')}>Read more</a></p>
      <p>বর্ণনামূলক link text দিলে নতুন লেখা দেখা যাবে। আপনার audit এই issue report করেছে কি না আগে দেখুন।</p>
    </section>
    <section className="test-case" id="canonical">
      <p className="eyebrow">04 / CANONICAL METADATA</p>
      <h2>A deliberately incorrect canonical</h2>
      <p>Canonical ইচ্ছাকৃতভাবে <code>/wrong-test-page</code> করা আছে। সঠিক destination: <code>/fix-test</code>।</p>
      <p>এই fix শুধু document head বদলায়; screenshot একই থাকবে। DevTools → Elements → head → link[rel="canonical"] দেখে যাচাই করুন।</p>
    </section>
  </main>;
}
