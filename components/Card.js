export default function Card({ g }) {
  return (
    <a className="card" href={`/guides/${g.slug}/`}>
      <img src={g.image} alt={g.image_alt || ''} loading="lazy" />
      <div className="kbar"><span className="chip">{g.cat?.code}</span><span className="k">{g.picks.length} picks</span></div>
      <h3><span>{g.title}</span></h3>
      <p>{g.dek}</p>
    </a>
  );
}
