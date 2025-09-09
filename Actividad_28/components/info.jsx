export default function InfoSection({ name, lastName, age, nationality, movies, education }) {
  return (
    <div style={{ marginLeft: "20px" }}>
      <h3>Informacion Personal:</h3>
      <p><b>Nombre:</b> {name}</p>
      <p><b>Apellido:</b> {lastName}</p>
      <p><b>Edad:</b> {age}</p>
      <p><b>Nacionalidad:</b> {nationality}</p>

      <h3>Experiencia en peliculas:</h3>
      <ul>
        {movies.map((movie, index) => <li key={index}>{movie}</li>)}
      </ul>

      <h3>Educacion:</h3>
      <ul>
        {education.map((ed, index) => <li key={index}>{ed}</li>)}
      </ul>
    </div>
  );
}
