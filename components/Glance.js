import { usedKeys } from '../lib/data';

// Comparison table: one row per pick, columns = the guide's key specs.
export default function Glance({ g, compact }) {
  const keys = usedKeys(g).slice(0, compact ? 1 : 3);
  const val = (p, k) => (p.specs || []).find(s => s.k === k)?.v || '—';
  return (
    <div className="scroll"><table className="spec">
      <thead><tr><th>#</th><th>Best for</th>{!compact && <th>Product</th>}{keys.map(k => <th key={k}>{k}</th>)}<th>Price</th></tr></thead>
      <tbody>{g.picks.map((p, i) => (
        <tr key={i}>
          <td className="n">{String(i + 1).padStart(2, '0')}</td>
          <td><a className="bf-t" href={`/guides/${g.slug}/#pick-${i + 1}`}><span className="bfx">{p.best_for}</span></a>{compact && <div style={{ fontSize: 14, color: '#5f6368' }}>{p.name}</div>}</td>
          {!compact && <td><a href={`#pick-${i + 1}`}>{p.name}</a></td>}
          {keys.map(k => <td key={k} className="v">{val(p, k)}</td>)}
          <td className="p">{p.price || '—'}</td>
        </tr>))}
      </tbody>
    </table></div>
  );
}
