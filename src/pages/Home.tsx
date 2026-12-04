import { profile } from '../data/profile';
import { publications } from '../data/publications';
import { researchDirection } from '../data/research';
import { results } from '../data/results';
import { Portrait } from '../components/Portrait';
import { ExtLink } from '../components/ExtLink';
import { Authors } from '../components/PublicationList';
import { asset } from '../lib';

export function Home() {
  const latest = publications[0];
  // The chart comparing the four communication strategies, from the latest paper.
  const chart = results[0]?.figures[1];

  return (
    <>
      <section className="hero" aria-labelledby="hero-name">
        <h1 id="hero-name" className="hero__name">
          {profile.name.split(' ').map((word) => (
            <span key={word} className="hero__word">
              {word}{' '}
            </span>
          ))}
        </h1>
        <div className="hero__row">
          <div>
            <p className="hero__line">Machine learning that has to run on small, real hardware.</p>
            <div className="actions">
              <a className="button button--primary" href="research.html">
                View research
              </a>
              {profile.cvUrl && (
                <a className="button" href={asset(profile.cvUrl)} download>
                  Download CV
                </a>
              )}
            </div>
          </div>
          <Portrait className="hero__portrait" />
        </div>
      </section>

      <dl className="figures">
        {profile.glance.map((g) => (
          <div key={g.value}>
            <dt>{g.value}</dt>
            <dd>{g.label}</dd>
          </div>
        ))}
      </dl>

      {latest && (
        <section className="latest" aria-labelledby="latest-title">
          <div>
            <h2 id="latest-title">Latest publication</h2>
            <p className="latest__title">{latest.title}</p>
            <p className="latest__meta">
              <Authors authors={latest.authors} me={profile.name} />
              <br />
              <em>{latest.venue}</em>, {latest.year}
            </p>
            {latest.summary && <p>{latest.summary}</p>}
            <p className="link-row">
              {latest.links?.map((link) => <ExtLink key={link.label} link={link} />)}
              <a className="link" href="publications.html">
                All publications
              </a>
            </p>
          </div>
          {chart && (
            <figure>
              <a className="figure__frame" href="results.html">
                <img src={asset(chart.src)} alt={chart.alt} width={chart.width} height={chart.height} loading="lazy" decoding="async" />
              </a>
            </figure>
          )}
        </section>
      )}

      <section className="next" aria-labelledby="next-title">
        <p className="muted">Where I am heading next</p>
        <h2 id="next-title">{researchDirection.title}</h2>
        <a className="link" href="research.html#direction">
          Read the research direction
        </a>
      </section>

      {profile.availability && (
        <section className="band" aria-label="Availability">
          <p>{profile.availability}</p>
          <a className="button" href="contact.html">
            Get in touch
          </a>
        </section>
      )}
    </>
  );
}
