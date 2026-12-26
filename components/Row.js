import { date } from '../lib/format';

// One guide as a line in a data-sheet index: date · section code · title · picks
export default function Row({ g }) {
  return (
    <a className="row" href={`/guides/${g.slug}/`}>
      <span className="d">{date(g.date)}</span>
      <span className="c">{g.cat?.code}</span>
      <div><h3><span>{g.title}</span></h3><p>{g.dek}</p></div>
      <span className="n">{g.picks.length} picks →</span>
    </a>
  );
}
