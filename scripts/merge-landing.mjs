// One-off codemod: turns app/{features,recruiters,candidates}/page.tsx into
// components/sections/*Section.tsx (landing-page sections) and applies the "AI" -> "Automation" wording.
// Run from the repo root:  node scripts/merge-landing.mjs
import fs from 'node:fs';
import path from 'node:path';

const PAGES = [
  { from: 'app/features/page.tsx', to: 'components/sections/FeaturesSection.tsx', name: 'FeaturesSection', id: 'features' },
  { from: 'app/recruiters/page.tsx', to: 'components/sections/RecruitersSection.tsx', name: 'RecruitersSection', id: 'recruiters' },
  { from: 'app/candidates/page.tsx', to: 'components/sections/CandidatesSection.tsx', name: 'CandidatesSection', id: 'candidates' },
];

// [find, replace] applied in order
const WORDING = [
  ['Advanced AI algorithms designed to remove friction and bias', 'Advanced automation designed to remove friction and bias'],
  ['through AI-enhanced profiles', 'through intelligently enhanced profiles'],
  ['by AI.', 'by Automation.'],
  ['AI Match Score', 'Match Score'],
  ['AI Precision', 'Automated Precision'],
  ['AI Insights. Human Decisions.', 'Automated Insights. Human Decisions.'],
  ['AI helps you process information faster', 'Automation helps you process information faster'],
  ['Ethical AI Philosophy', 'Ethical Automation Philosophy'],
  ['Ethical AI Standard', 'Ethical Automation Standard'],
  ['synthesized AI-generated insights', 'synthesized, automatically generated insights'],
  ['AI Interview Questions', 'Automated Interview Questions'],
  ['AI Job Description Studio', 'Job Description Studio'],
  ['Hire smarter with AI.', 'Hire smarter with automation.'],
];

export function transform(src, { name, id }) {
  let s = src.replace(/\r\n/g, '\n');
  s = s.replace(/import Header from '@\/components\/Header';\n/, '');
  s = s.replace(/import Footer from '@\/components\/Footer';\n/, '');
  s = s.replace(/export default function \w+\(\)/, `export default function ${name}()`);
  s = s.replace(
    /<div className="flex min-h-screen flex-col bg-white text-\[#14141f\]">/,
    `<div id="${id}" className="scroll-mt-20 bg-white text-[#14141f]">`
  );
  s = s.replace(/\n\s*\{\/\* Header \*\/\}\n\s*<Header[^>]*\/>\n/, '\n');
  s = s.replace(/\n\s*\{\/\* Footer \*\/\}\n\s*<Footer \/>\n/, '\n');
  s = s.replace('<main className="flex-1">', '<div>').replace('</main>', '</div>');
  s = s.replaceAll('<h1', '<h2').replaceAll('</h1>', '</h2>'); // only the Home hero keeps the h1
  for (const [a, b] of WORDING) s = s.replaceAll(a, b);
  return s;
}

if (process.argv[1] && process.argv[1].endsWith('merge-landing.mjs')) {
  for (const p of PAGES) {
    if (!fs.existsSync(p.from)) { console.warn(`skip (not found): ${p.from}`); continue; }
    const out = transform(fs.readFileSync(p.from, 'utf8'), p);
    fs.mkdirSync(path.dirname(p.to), { recursive: true });
    fs.writeFileSync(p.to, out);
    console.log(`wrote ${p.to}`);
    out.split('\n').forEach((line, i) => {
      if (/\bAI\b|artificial|machine learning|neural/i.test(line)) console.warn(`  check wording ${p.to}:${i + 1}: ${line.trim()}`);
    });
  }
  console.log('\nDone. You can now delete app/{features,recruiters,candidates,pricing}/ and the old PricingContent.tsx.');
}
