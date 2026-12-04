import { profile } from '../data/profile';
import { researchInterests } from '../data/research';
import { PageHeader } from '../components/Layout';
import { Section } from '../components/Section';
import { Portrait } from '../components/Portrait';

export function About() {
  const [lead, ...rest] = profile.intro;

  return (
    <>
      <PageHeader title="About" intro={profile.tagline} />
      <div className="about">
        <Portrait className="about__portrait" />
        <div>
          <p className="about__lead">{lead}</p>
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <div className="page-body">
        <Section id="interests" title="Research interests">
          <ul className="big-list">
            {researchInterests.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
