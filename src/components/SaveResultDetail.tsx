import React from 'react';

interface SaveResult {
  keyName: string;
  status: 'ok' | 'error';
  message: string;
}

interface SaveResultDetailProps {
  results: SaveResult[];
}

const statusColors = {
  ok: 'text-green-600',
  error: 'text-red-600',
};

const SaveResultDetail: React.FC<SaveResultDetailProps> = ({ results }) => {
  if (!results.length) return null;
  return (
    <div
      className="mt-6 p-6 rounded-2xl border-2 shadow-lg max-w-xl mx-auto"
      style={{
        borderColor: 'var(--cca-cyan-border)',
        background: 'var(--cca-panel-bg)',
      }}
    >
      <h3
        className="text-lg font-extrabold mb-4 tracking-wide text-center uppercase"
        style={{ color: 'var(--cca-cyan-border)' }}
      >
        Resultado de la operación
      </h3>
      <ul className="space-y-4">
        {results.map((r, i) => (
          <li
            key={i}
            className="flex flex-col gap-1 p-4 rounded-xl border"
            style={{
              background: r.status === 'ok' ? 'var(--cca-soft-cyan-bg)' : 'rgba(255, 68, 68, 0.07)',
              borderColor: r.status === 'ok' ? 'var(--cca-soft-cyan-border)' : 'rgba(255, 68, 68, 0.18)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="font-bold" style={{ color: 'var(--cca-text-primary)' }}>Nombre:</span>
              <span className="font-semibold" style={{ color: 'var(--cca-blue)' }}>{r.keyName}</span>
            </div>
            {r.status === 'error' && (
              <div className="flex items-center gap-2 mt-1">
                <span className="font-bold" style={{ color: '#e53935' }}>Causa:</span>
                <span className="text-sm" style={{ color: '#e53935' }}>{r.message}</span>
              </div>
            )}
            {r.status === 'ok' && (
              <div className="flex items-center gap-2 mt-1">
                <span className="font-bold" style={{ color: '#009688' }}>Detalle:</span>
                <span className="text-sm" style={{ color: '#009688' }}>{r.message}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export type { SaveResult };
export default SaveResultDetail;
