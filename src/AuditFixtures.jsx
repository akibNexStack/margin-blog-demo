import React from 'react';

export const fixturePaths = ['/fix-test/missing-h1', '/fix-test/multiple-h1', '/fix-test/duplicate-headings', '/fix-test/broken-image', '/field-notes'];

export function FixtureLinks({ link }) {
  return <section className="test-case">
    <h2>More live audit tests</h2>
    <div className="test-variants">
      <a {...link('/fix-test/missing-h1')}>Missing H1</a>
      <a {...link('/fix-test/multiple-h1')}>Multiple H1</a>
      <a {...link('/fix-test/duplicate-headings')}>Duplicate headings</a>
      <a {...link('/fix-test/broken-image')}>Broken image source</a>
    </div>
    <p>For slower mornings, explore our Field notes on paying attention.</p>
  </section>;
}

function MissingH1() {
  return <><p className="eyebrow">MISSING_H1</p><h2>A slower morning</h2><p>This page deliberately has no H1. Its main heading is an H2.</p><p>Give yourself a little room to notice the light, the quiet, and the beginning of a new day.</p></>;
}

function MultipleH1() {
  return <><p className="eyebrow">MULTIPLE_H1</p><h1>Room for creativity</h1><p>Make space for ideas before the day fills up.</p><section className="test-case"><h1>A daily creative practice</h1><p>This separate section deliberately uses a second H1. A fix should preserve one main H1 and use a suitable level here.</p></section></>;
}

function DuplicateHeadings() {
  return <><p className="eyebrow">DUPLICATE_HEADINGS</p><h1>What we do</h1><section className="test-case"><h2>Our services</h2><p>Editorial design: thoughtful typography, readable layouts, and visual identities for independent publications.</p></section><section className="test-case"><h2>Our services</h2><p>Writing workshops: guided exercises and feedback to help new writers find their voice.</p></section></>;
}

function BrokenImage() {
  return <><p className="eyebrow">IMAGE_SOURCE</p><h1>A quiet landscape</h1><p>The image below deliberately points to a missing file. The correct matching asset is in the repository at public/images/quiet-landscape.svg.</p><img className="fixture-image" src="/images/quiet-landscape-missing.svg" width="960" height="540" alt="Quiet landscape with green hills and a golden sun"/><p>Fix the actual image source to reveal the landscape in the same space.</p></>;
}

function FieldNotes() {
  return <><p className="eyebrow">ORPHAN_PAGE</p><h1>Field notes on paying attention</h1><p>This page is listed in the sitemap but deliberately has no incoming internal link.</p><h2>A slower morning</h2><p>Step outside before opening your inbox. Notice one sound, one colour, and one small change in your familiar street.</p></>;
}

export default function AuditFixtures({ path, link }) {
  const Content = {
    '/fix-test/missing-h1': MissingH1,
    '/fix-test/multiple-h1': MultipleH1,
    '/fix-test/duplicate-headings': DuplicateHeadings,
    '/fix-test/broken-image': BrokenImage,
    '/field-notes': FieldNotes,
  }[path];
  return <main className="fix-test"><a className="back" {...link('/fix-test')}>Back to fix tests</a><article className="fixture-content"><Content/></article></main>;
}
