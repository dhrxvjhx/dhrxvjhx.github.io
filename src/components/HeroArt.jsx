// The orbital "D" artwork, first drawn for the old homepage hero.
// The coordinates point at Kattankulathur, Chennai, where SRMIST is.
export default function HeroArt() {
  return (
    <div className="hero-art" role="img" aria-label="Orbital artwork with the letter D">
      <div className="art-grid" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-orbit orbit-three" />
      <div className="art-core">
        <span>D</span>
      </div>
      <div className="art-coordinate coordinate-top">12°48.97' N</div>
      <div className="art-coordinate coordinate-bottom">80°02.45' E</div>
    </div>
  );
}
