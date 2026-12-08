import React, { useState } from 'react';
import { NumberInput } from '../draws/NumberInput';
import { NumberBall } from '../draws/NumberBall';
import { MODALITY_LABELS } from '../../lib/schemas';
import type { ExactSearchResponse, Modality } from '../../lib/schemas';
import { trackEvent } from '../../lib/analytics';

// Updated modality colors per new design
const MODALITY_COLORS: Record<Modality, 'primary' | 'secondary' | 'violet' | 'orange'> = {
  TRADICIONAL: 'primary',
  LA_SEGUNDA: 'secondary',
  REVANCHA: 'violet',
  SIEMPRE_SALE: 'orange',
};

function formatLongDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Argentina/Buenos_Aires',
  });
}

export interface SearchFormProps {
  apiBaseUrl?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({ apiBaseUrl }) => {
  const [numbers, setNumbers] = useState<(number | null)[]>(Array(6).fill(null));
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<ExactSearchResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [errorRequestId, setErrorRequestId] = useState('');

  const filledNumbers = numbers.filter((n): n is number => n !== null);
  const isComplete = filledNumbers.length === 6;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isComplete) {
      setStatus('error');
      setErrorMessage('Debe ingresar exactamente 6 números únicos entre 0 y 45.');
      return;
    }

    if (!apiBaseUrl) {
      setStatus('error');
      setErrorMessage('La API no está configurada. Intente más tarde.');
      return;
    }

    setStatus('loading');
    setResult(null);
    setErrorMessage('');
    setErrorRequestId('');

    void (async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/search/exact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ numbers: filledNumbers }),
        });

        if (!response.ok) {
          const payload = (await response.json().catch(() => null)) as {
            message?: string;
            requestId?: string;
          } | null;
          setErrorMessage(payload?.message ?? `Error ${response.status}`);
          setErrorRequestId(payload?.requestId ?? '');
          setStatus('error');
          return;
        }

        const resultData = (await response.json()) as ExactSearchResponse;
        setResult(resultData);
        setStatus('success');

        // Track search_combination event
        trackEvent('search_combination', {
          numbers: filledNumbers.map((n) => n.toString().padStart(2, '0')).join(','),
          hasResults: resultData.matches.length > 0,
          totalMatches: resultData.totalMatches,
        });
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Error inesperado');
        setStatus('error');
      }
    })();
  };

  const handleClear = () => {
    setNumbers(Array(6).fill(null));
    setResult(null);
    setStatus('idle');
    setErrorMessage('');
    setErrorRequestId('');
  };

  return (
    <div>
      <form
        className="rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 p-6 text-white md:p-8"
        onSubmit={handleSubmit}
        noValidate
        data-testid="search-form"
      >
        <div className="mb-6">
          <p className="mb-3 block text-sm font-medium text-white/80">Sus 6 números</p>
          <NumberInput value={numbers} onChange={(value) => setNumbers(value)} autoAdvance={true} />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="rounded-lg border border-white/30 bg-transparent px-4 py-2 font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-700"
            onClick={handleClear}
          >
            Limpiar
          </button>
          <button
            type="submit"
            data-testid="search-button"
            className="rounded-lg bg-accent-500 px-4 py-2 font-medium text-neutral-900 transition-colors hover:bg-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Buscando...' : 'Buscar combinación'}
          </button>
        </div>
      </form>

      <section className="mt-8" aria-live="polite">
        {status === 'loading' && (
          <div className="card-elevated p-12 text-center" role="status">
            <svg
              className="mx-auto size-8 animate-spin text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <p className="mt-4 text-text-secondary">Buscando combinación...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="card-elevated p-8 text-center" role="alert" data-testid="search-error">
            <h3 className="mb-2 font-sans text-heading-md text-text-primary">
              No pudimos realizar la búsqueda
            </h3>
            <p className="mb-4 text-text-secondary">
              {errorMessage}
              {errorRequestId ? ` (ID: ${errorRequestId})` : ''}
            </p>
          </div>
        )}

        {status === 'success' && result && result.matches.length > 0 && (
          <div data-testid="search-results">
            <p className="mb-6 text-text-secondary">
              Se encontraron <strong>{result.totalMatches}</strong> coincidencia
              {result.totalMatches !== 1 ? 's' : ''}.
            </p>

            <div className="space-y-4" role="list" aria-label="Resultados de la búsqueda">
              {result.matches.map((match) => (
                <article
                  key={`${match.officialNumber}-${match.modality}`}
                  className="card-elevated p-6"
                  role="listitem"
                >
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-text-primary">
                        Sorteo Nº {match.officialNumber}
                      </p>
                      <p className="text-text-secondary">{formatLongDate(match.drawDate)}</p>
                    </div>
                    <span className="dark:bg-primary-900/30 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600 dark:text-primary-400">
                      {MODALITY_LABELS[match.modality as Modality] ?? match.modality}
                    </span>
                  </div>
                  <div
                    className="flex flex-wrap justify-center gap-1.5"
                    role="img"
                    aria-label={`Números: ${match.numbers.map((n) => n.toString().padStart(2, '0')).join(', ')}`}
                  >
                    {match.numbers.map((num) => (
                      <NumberBall
                        key={num}
                        number={num}
                        size="md"
                        variant={MODALITY_COLORS[match.modality as Modality] ?? 'primary'}
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {status === 'success' && result && result.matches.length === 0 && (
          <div className="card-elevated p-8 text-center" role="status" data-testid="no-results">
            <h3 className="mb-2 font-sans text-heading-md text-text-primary">
              No encontramos esta combinación
            </h3>
            <p className="mb-4 text-text-secondary">
              Los números{' '}
              <strong>{filledNumbers.map((n) => n.toString().padStart(2, '0')).join(', ')}</strong>{' '}
              no han salido juntos en ningún sorteo registrado.
            </p>
            <p className="text-sm text-text-secondary">
              Intente con otra combinación o revise el historial completo.
            </p>
          </div>
        )}

        {status === 'idle' && (
          <div className="card-elevated p-8 text-center">
            <p className="text-text-secondary">
              Ingrese sus 6 números arriba y pulse &quot;Buscar combinación&quot; para ver los
              resultados.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default SearchForm;
