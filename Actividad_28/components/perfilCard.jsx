import InfoSection from "./info";
import Bio from "./bio";

export default function ProfileCard({ actor }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", padding: "20px" }}>
      <img 
        src={actor.image} 
        alt={actor.name} 
        style={{ width: "200px", height: "200px", borderRadius: "50%", objectFit: "cover" }} 
      />
      <div>
        <InfoSection
          name={actor.name}
          lastName={actor.lastName}
          age={actor.age}
          nationality={actor.nationality}
          movies={actor.movies}
          education={actor.education}
        />
        <Bio text={actor.bio} />
      </div>
    </div>
  );
}
