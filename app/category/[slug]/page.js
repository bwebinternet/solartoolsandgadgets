import Row from '../../../components/Row';
import { categories, catMap, guidesIn } from '../../../lib/data';

export const dynamicParams = false;
export const generateStaticParams = () => categories.map(c => ({ slug: c.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params; const c = catMap[slug];
  return { title: `${c.name}: buying guides`, description: `${c.dek} Compared by capacity, output, weight and price.`, alternates: { canonical: `/category/${slug}/` } };
}

export default async function Category({ params }) {
  const { slug } = await params; const c = catMap[slug]; const gs = guidesIn(slug);
  return (
    <main>
      <section className="chead"><div className="w grid">
        <div className="txt">
          <span className="big">{c.code}</span>
          <h1>{c.name}</h1><p>{c.dek}</p>
          <p className="k" style={{ marginTop: 22 }}>{gs.length} guide{gs.length === 1 ? '' : 's'}</p>
        </div>
        <figure><img src={c.image} alt="" /></figure>
      </div></section>
      <section className="sec"><div className="w">
        {gs.length ? <div className="rows">{gs.map(g => <Row key={g.slug} g={g} />)}</div> : <p>First guides are on the way.</p>}
      </div></section>
    </main>
  );
}
