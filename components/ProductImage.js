// Product photo on a white tile with its index number; without a photo the number stands in.
export default function ProductImage({ p, n }) {
  const num = String(n).padStart(2, '0');
  return (
    <div className="pi">
      <span className="num">{num}</span>
      {p.image ? <img src={p.image} alt={p.name} loading="lazy" /> : <b>{num}</b>}
    </div>
  );
}
