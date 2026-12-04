import { results } from '../data/results';
import { PageHeader } from '../components/Layout';
import { Results as ResultsList } from '../components/Results';
import { SignalTrace } from '../components/SignalTrace';

export function Results() {
  return (
    <>
      <PageHeader title="Results" intro="Figures and tables from my published paper and my thesis manuscript." />
      <ResultsList
        items={results}
        after={{
          'tinyml-results': (
            <figure className="trace-figure">
              <SignalTrace />
              <figcaption>
                An illustration of value-aware sensing, not data: a dot is placed only where the signal has moved enough
                since the last one.
              </figcaption>
            </figure>
          ),
        }}
      />
    </>
  );
}
