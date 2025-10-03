import "./CharacterCard.css";

export default function CharacterCard({ character }) {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} />
      <div className="character-info">
        <h2>{character.name}</h2>
        <p className="italic">{character.alias}</p>
        <p>
          <span>Powers:</span> {character.powers.join(", ")}
        </p>
        <p>
          <span>Location:</span> {character.location}
        </p>
      </div>
    </div>
  );
}
