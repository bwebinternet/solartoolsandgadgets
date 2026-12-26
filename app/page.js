import Card from '../components/Card';
import Row from '../components/Row';
import Glance from '../components/Glance';
import { guides, categories, guidesIn } from '../lib/data';
import { date } from '../lib/format';

export default function Home() {
  const [lead, ...rest] = guides;
  const picks = guides.reduce((n, g) => n + g.picks.length, 0);
  return (
    <main>
      {lead && <section className="hero"><div className="w">
        <div className="txt">
          <div className="kbar"><span className="chip sun">Latest</span><span className="chip">{lead.cat?.code}</span><span className="k">{lead.cat?.name} · {date(lead.date)}</span></div>
          <h1 className={lead.title.length > 40 ? 'long' : ''}><a href={`/guides/${lead.slug}/`}>{lead.title}</a></h1>
          <p className="dek">{lead.dek}</p>
          <Glance g={{ ...lead, picks: lead.picks.slice(0, 4) }} compact />
          <div style={{ marginTop: 28 }}><a className="btn" href={`/guides/${lead.slug}/`}>All {lead.picks.length} picks →</a></div>
        </div>
        <figure>
          <img src={lead.image} alt={lead.image_alt || ''} fetchPriority="high" />
          <figcaption><span>Fig. 01 — {lead.cat?.name}</span><span>{lead.picks.length} picks</span></figcaption>
        </figure>
      </div></section>}

      <section className="sec"><div className="w">
        <div className="sec-h"><h2>Sections</h2><span className="k">{categories.length} sections · {guides.length} guides</span></div>
        <div className="cats">{categories.map(c => (
          <a key={c.slug} className="cat" href={`/category/${c.slug}/`}>
            <img src={c.image} alt="" loading="lazy" />
            <div><span className="code">{c.code}</span> <span className="k">{guidesIn(c.slug).length} guide{guidesIn(c.slug).length === 1 ? '' : 's'}</span><h3>{c.name}</h3><p>{c.dek}</p></div>
          </a>))}</div>
      </div></section>

      {rest.length > 0 && <section className="sec" style={{ paddingTop: 0 }}><div className="w">
        <div className="sec-h"><h2>New guides</h2></div>
        <div className="cards">{rest.slice(0, 3).map(g => <Card key={g.slug} g={g} />)}</div>
      </div></section>}

      <section className="band"><div className="w">
        <h2>Numbers first.<br />Hype last.</h2>
        <div>
          <p>Solar gear is sold on big claims. We compare what the spec sheet actually says – capacity, output, weight, price – and tell you which number matters for your use.</p>
          <p><a href="/about/">How we pick →</a></p>
          <dl><dt>Guides</dt><dd>{guides.length}</dd><dt>Products compared</dt><dd>{picks}</dd><dt>Sections</dt><dd>{categories.length}</dd></dl>
        </div>
      </div></section>

      {rest.length > 3 && <section className="sec"><div className="w">
        <div className="sec-h"><h2>Index</h2><span className="k">All guides, newest first</span></div>
        <div className="rows">{rest.slice(3, 30).map(g => <Row key={g.slug} g={g} />)}</div>
      </div></section>}
    </main>
  );
}
