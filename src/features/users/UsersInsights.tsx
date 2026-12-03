import { useEffect, useMemo, useState } from 'react';
import { fetchUsers } from './api';
import { transformUsers } from './transformUsers';
import type { DepartmentSummaries } from './types';

export default function UsersInsights() {
  const [summaries, setSummaries] = useState<DepartmentSummaries | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const departments = useMemo(() => summaries ? Object.entries(summaries) : [], [summaries]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchUsers(controller.signal)
      .then((response) => {
        setSummaries(transformUsers(response.users));
        setTotal(response.total);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === 'AbortError') return;
        setError(cause instanceof Error ? cause.message : 'Something went wrong while loading users.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [retryKey]);

  return (
    <section className="panel" aria-labelledby="api-heading">
      <div className="section-heading">
        <div>
          <p className="eyebrow">02 / DATA TRANSFORMATION</p>
          <h2 id="api-heading">Department insights</h2>
          <p className="section-description">Live data from DummyJSON, grouped and summarized by department.</p>
        </div>
        {total > 0 && <span className="count-pill">{total} users</span>}
      </div>

      {loading && <div className="api-state" role="status"><span className="spinner" /> Fetching and transforming users…</div>}
      {error && (
        <div className="api-error" role="alert">
          <p>{error}</p>
          <button className="text-button" onClick={() => setRetryKey((current) => current + 1)} type="button">Try again ↗</button>
        </div>
      )}
      {!loading && !error && (
        <div className="department-grid">
          {departments.map(([department, summary]) => (
            <article className="department-card" key={department}>
              <div className="department-title"><h3>{department}</h3><span>{summary.male + summary.female} users</span></div>
              <div className="metric-row">
                <div><span className="metric-label">Male</span><strong>{summary.male}</strong></div>
                <div><span className="metric-label">Female</span><strong>{summary.female}</strong></div>
                <div><span className="metric-label">Age range</span><strong>{summary.ageRange}</strong></div>
              </div>
              <div className="detail-block">
                <span className="metric-label">Hair colors</span>
                <div className="tag-list">{Object.entries(summary.hair).map(([color, count]) => <span className="data-tag" key={color}>{color} <b>{count}</b></span>)}</div>
              </div>
              <details className="address-details">
                <summary>Postal codes by user <span>{Object.keys(summary.addressUser).length}</span></summary>
                <div className="address-list">
                  {Object.entries(summary.addressUser).map(([name, postalCode]) => (
                    <div key={name}><span>{name}</span><code>{postalCode}</code></div>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>
      )}
      <p className="api-footnote">Aggregation runs in one pass · {departments.length} departments</p>
    </section>
  );
}
