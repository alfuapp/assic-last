const sermons = [
  { language: 'Arabia', audio: 'khutbah-arabic.mp3', pdf: 'khutbah-ara.pdf' },
  { language: 'Englanti', audio: 'khutbah-english-1.mp3', pdf: 'khutbah-eng.pdf' },
  { language: 'Suomi', audio: 'khutbah-finnish.mp3', pdf: 'khutbah-finn.pdf' },
];

export default function Sermons() {
  return (
    <section className="entries" aria-label="Perjantaisaarnat">
      {sermons.map(({ language, audio, pdf }) => (
        <article className="card entry" key={audio}>
          <h3>{language}</h3>
          <audio controls preload="none" aria-label={language}
            src={`/assets/audio/${audio}`} />
          <p>
            <a href={`/assets/audio/${audio}`} download={audio}>Lataa MP3</a>
            {' · '}
            <a href={`/assets/audio/pdf/${pdf}`} download={pdf}>Lataa PDF</a>
          </p>
        </article>
      ))}
    </section>
  );
}
