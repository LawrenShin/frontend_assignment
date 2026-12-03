import { useState } from 'react';
import { fetchUsers } from './api';
import { transformUsers } from './transformUsers';
import type { DepartmentSummaries } from './types';

type Action = 'fetch' | 'transform' | 'summary';

function formatDepartmentSummary(summaries: DepartmentSummaries): string {
  return Object.entries(summaries)
    .map(([department, summary]) => {
      const hair = Object.entries(summary.hair)
        .map(([color, count]) => `${color}: ${count}`)
        .join(', ');

      return [
        `${department}`,
        `  Male: ${summary.male}`,
        `  Female: ${summary.female}`,
        `  Age range: ${summary.ageRange}`,
        `  Hair: ${hair || 'None'}`,
      ].join('\n');
    })
    .join('\n\n');
}

export default function UsersApiActions() {
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState<Action | null>(null);
  const [error, setError] = useState('');

  async function runAction(action: Action) {
    setLoading(action);
    setError('');
    setOutput('');

    try {
      const response = await fetchUsers();

      if (action === 'fetch') {
        setOutput(JSON.stringify(response, null, 2));
      } else {
        const transformed = transformUsers(response.users);
        setOutput(
          action === 'transform'
            ? JSON.stringify(transformed, null, 2)
            : formatDepartmentSummary(transformed),
        );
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong.');
    } finally {
      setLoading(null);
    }
  }

  return (
    <section className="api-actions" aria-label="Users API actions">
      <div className="api-buttons">
        <button type="button" onClick={() => void runAction('fetch')} disabled={loading !== null}>
          {loading === 'fetch' ? 'Fetching…' : 'Fetch Users'}
        </button>
        <button type="button" onClick={() => void runAction('transform')} disabled={loading !== null}>
          {loading === 'transform' ? 'Transforming…' : 'Transform Data'}
        </button>
        <button type="button" onClick={() => void runAction('summary')} disabled={loading !== null}>
          {loading === 'summary' ? 'Loading…' : 'Department Summary'}
        </button>
      </div>

      {error && <p className="api-error" role="alert">{error}</p>}
      {loading && <p className="api-status" role="status">Loading users from DummyJSON…</p>}
      {output && (
        <pre className="api-output" aria-label="API output" tabIndex={0}>
          {output}
        </pre>
      )}
    </section>
  );
}
