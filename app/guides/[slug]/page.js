import Card from '../../../components/Card';
import Glance from '../../../components/Glance';
import ProductImage from '../../../components/ProductImage';
import { guides, guideMap, guidesIn, SITE } from '../../../lib/data';
import { date } from '../../../lib/format';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(g => ({ slug: g.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params; const g = guideMap[slug];
  return { title: g.title, description: g.dek, alternates: { canonical: `/guides/${g.slug}/` },
    openGraph: { images: [g.image], type: 'article' } };
}

export default async function Guide({ params }) {
  const { slug } = await params; const g = guideMap[slug];
  const more = guidesIn(g.category).filter(x => x.slug !== g.slug).slice(0, 3);
  const keys = (g.spec_keys || []).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.dek, datePublished: g.date,
    image: `${SITE.url}${g.image}`, publisher: { '@type': 'Organization', name: 'Solar Tools & Gadgets' },
    mainEntity: { '@type': 'ItemList', itemListElement: g.picks.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name })) } };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="ghead">
        <div className="w meta">
          <span>Section <a href={`/category/${g.category}/`}><b>{g.cat?.code}</b> {g.cat?.name}</a></span>
          <span>Picks {String(g.picks.length).padStart(2, '0')}</span>
          <span>Updated {date(g.date)}</span>
        </div>
        <div className="w grid">
          <div className="txt">
            <h1 className={g.title.length > 40 ? 'long' : ''}>{g.title}</h1>
            <p className="dek">{g.dek}</p>
          </div>
          <figure><img src={g.image} alt={g.image_alt || ''} fetchPriority="high" /><figcaption><span>Fig. 01</span><span>{g.image_alt}</span></figcaption></figure>
        </div>
      </section>

      <div className="w gbody">
        <div>
          <p className="disc">We pick products on our own. When you buy through links on this page we may earn a commission at no extra cost to you. Prices as of {date(g.date)}; specs as listed by the maker.</p>
          <div className="intro">{g.intro.map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="glance"><h2>At a glance</h2><Glance g={g} /></div>
        </div>
        <aside className="aside"><h4>In this guide</h4><ol>{g.picks.map((p, i) => <li key={i}><a href={`#pick-${i + 1}`}><b>{p.best_for}</b><br />{p.name}</a></li>)}</ol></aside>
      </div>

      <div className="w picks">
        {g.picks.map((p, i) => (
          <article key={i} id={`pick-${i + 1}`} className="pick">
            <ProductImage p={p} n={i + 1} big />
            <div>
              <span className="bf">{p.best_for}</span>
              <h3>{p.name}</h3>
              <div className="by">{[p.brand, p.rating && `${p.rating} ★ · ${Number(p.reviews || 0).toLocaleString('en-US')} ratings`].filter(Boolean).join(' · ')}</div>
              {keys.length > 0 && <dl className="specs">{keys.map(k => (
                <div key={k}><dt>{k}</dt><dd>{(p.specs || []).find(s => s.k === k)?.v || '—'}</dd></div>))}</dl>}
              <p>{p.why}</p>
              <div className="buy">
                {p.price && <span className="price">{p.price}</span>}
                <a className="btn" href={p.url} rel="sponsored nofollow noopener" target="_blank">Check price{p.merchant ? ` at ${p.merchant}` : ''} →</a>
              </div>
            </div>
          </article>))}
      </div>

      {more.length > 0 && <section className="sec"><div className="w">
        <div className="sec-h"><h2>More {g.cat?.name}</h2><a href={`/category/${g.category}/`}>All guides →</a></div>
        <div className="cards">{more.map(x => <Card key={x.slug} g={x} />)}</div>
      </div></section>}
    </main>
  );
}
