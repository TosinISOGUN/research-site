import type { Software } from '../types';
import { ExtLink } from './ExtLink';

/** Open-source projects, laid out like the publication lists. */
export function SoftwareList({ items }: { items: Software[] }) {
  return (
    <ol className="pubs">
      {items.map((s) => (
        <li key={s.id} className="pub">
          <p className="pub__year">{s.year}</p>
          <div className="pub__body">
            <h3 className="pub__title">{s.name}</h3>
            {s.accompanies && (
              <p className="pub__authors">
                Code for <em>“{s.accompanies.title}”</em> ({s.accompanies.venue})
              </p>
            )}
            <p className="pub__venue">
              {s.meta.join(' · ')}
              <span className="tag tag--published">Released</span>
            </p>
            <p className="pub__note">{s.description}</p>
            <p className="link-row">
              {s.links.map((link) => (
                <ExtLink key={link.label} link={link} />
              ))}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
