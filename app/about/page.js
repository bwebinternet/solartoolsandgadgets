import { Mail } from '../../lib/contact';

export const metadata = { title: 'How we pick', description: 'How Solar Tools & Gadgets chooses and compares the products in its guides.' };

export default function About() {
  return (
    <main className="prose">
      <div className="k">About</div>
      <h1>Numbers first. Hype last.</h1>
      <p>Solar Tools &amp; Gadgets compares solar chargers, power stations, lights and small solar gadgets for US buyers. Solar products are sold on big claims, so every guide starts from the spec sheet: how much energy a product stores, how much it puts out, how fast the sun refills it, what it weighs and what it costs.</p>
      <h2>How we pick</h2>
      <p>Each guide starts with a real use – a weekend hike, a power cut, a dark garden path. We look at products that are widely available in the US, line up the numbers that matter for that use and favour gear with a long record of good owner reviews. Every pick says who it is for.</p>
      <h2>Where the numbers come from</h2>
      <p>Specs come from the maker's listing. We do not invent test results, and where real-world output is usually lower than the label (solar panels almost always deliver less than their rated watts), we say so in the guide.</p>
      <h2>What we don't do</h2>
      <p>Brands cannot pay to be included. Prices change often, so we always link to the current offer.</p>
      <h2>Who is behind it</h2>
      <p>Solar Tools &amp; Gadgets is published by b.web.de Internet Solutions UG in Munich, Germany. Corrections and tips: <Mail />.</p>
    </main>
  );
}
