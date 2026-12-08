import React, { useMemo, useState, useCallback } from 'react';
import { ChevronDownIcon, AlertCircleIcon, CheckCircleIcon } from './icons';
import type { ImportPreviewRow } from '../../lib/schemas';

interface Props {
  rows: ImportPreviewRow[];
  onRowSelect?: (rowIndex: number, selected: boolean) => void;
  selectedRows?: Set<number>;
}

export const ImportPreviewTable: React.FC<Props> = ({
  rows,
  onRowSelect,
  selectedRows = new Set(),
}) => {
  const [sorting, setSorting] = useState<{ id: string; desc: boolean }[]>([]);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});

  const handleSort = useCallback((columnId: string) => {
    setSorting((prev) => {
      const existing = prev.find((s) => s.id === columnId);
      if (existing) {
        if (existing.desc) {
          return prev.filter((s) => s.id !== columnId);
        }
        return prev.map((s) => (s.id === columnId ? { ...s, desc: true } : s));
      }
      return [...prev, { id: columnId, desc: false }];
    });
  }, []);

  const handleRowSelect = useCallback(
    (rowIndex: number, selected: boolean) => {
      onRowSelect?.(rowIndex, selected);
    },
    [onRowSelect]
  );

  const handleToggleAllRows = useCallback(
    (selected: boolean) => {
      rows.forEach((_, index) => {
        const row = rows[index];
        if (row?.isValid) {
          handleRowSelect(index, selected);
        }
      });
    },
    [rows, handleRowSelect]
  );

  const handleExpandRow = useCallback((rowId: string) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  }, []);

  const sortedRows = useMemo(() => {
    if (sorting.length === 0) return rows;
    return [...rows].sort((a, b) => {
      for (const sort of sorting) {
        const aObj = a as unknown as Record<string, unknown>;
        const bObj = b as unknown as Record<string, unknown>;
        let aVal: string | number = '';
        let bVal: string | number = '';

        const rawA = aObj[sort.id];
        const rawB = bObj[sort.id];

        if (typeof rawA === 'string') aVal = rawA.toLowerCase();
        else if (typeof rawA === 'number') aVal = rawA;
        if (typeof rawB === 'string') bVal = rawB.toLowerCase();
        else if (typeof rawB === 'number') bVal = rawB;

        if (aVal < bVal) return sort.desc ? 1 : -1;
        if (aVal > bVal) return sort.desc ? -1 : 1;
      }
      return 0;
    });
  }, [rows, sorting]);

  const allValidSelected =
    sortedRows.length > 0 &&
    sortedRows.filter((r) => r.isValid).every((_, i) => selectedRows.has(i));

  const columns = [
    { id: 'select', header: 'Seleccionar', width: 48, sortable: false },
    { id: 'rowNumber', header: 'N°', width: 60, sortable: true },
    { id: 'date', header: 'Fecha', width: 120, sortable: true },
    { id: 'modality', header: 'Modalidad', width: 130, sortable: true },
    { id: 'tradicional', header: 'Tradicional', width: 150, sortable: false },
    { id: 'laSegunda', header: 'La Segunda', width: 150, sortable: false },
    { id: 'revancha', header: 'Revancha', width: 150, sortable: false },
    { id: 'siempreSale', header: 'Siempre Sale', width: 150, sortable: false },
    { id: 'reintegro', header: 'Reintegro', width: 80, sortable: false },
    { id: 'status', header: 'Estado', width: 100, sortable: false },
    { id: 'expand', header: 'Acciones', width: 48, sortable: false },
  ];

  return (
    <div
      className="overflow-x-auto rounded-lg border border-border"
      data-testid="import-preview"
    >
      <table className="w-full text-sm" role="grid">
        <thead className="bg-surface/50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.id}
                className={`px-3 py-2 text-left font-medium text-text-secondary ${
                  col.sortable
                    ? 'cursor-pointer select-none hover:bg-surface'
                    : ''
                }`}
                style={{ width: col.width }}
                onClick={() => col.sortable && handleSort(col.id)}
                aria-sort={
                  sorting.find((s) => s.id === col.id)?.desc === true
                    ? 'descending'
                    : sorting.find((s) => s.id === col.id)
                      ? 'ascending'
                      : 'none'
                }
                scope="col"
              >
                <div className="flex items-center gap-1">
                  {col.header}
                  {col.sortable && sorting.find((s) => s.id === col.id) && (
                    <span className="text-primary-600" aria-hidden="true">
                      {sorting.find((s) => s.id === col.id)?.desc ? '↓' : '↑'}
                    </span>
                  )}
                  {col.id === 'select' && (
                    <input
                      type="checkbox"
                      checked={allValidSelected}
                      onChange={(e) => handleToggleAllRows(e.target.checked)}
                      className="size-4 rounded border-border text-primary-500 focus:ring-2 focus:ring-primary-500"
                      aria-label="Seleccionar todas las filas válidas"
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {sortedRows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-8 text-center text-neutral-500 dark:text-neutral-400"
              >
                No hay datos para mostrar
              </td>
            </tr>
          ) : (
            sortedRows.map((row, index) => (
              <React.Fragment key={row.rowNumber}>
                <tr
                  className={`transition-colors ${
                    row.isValid ? '' : 'bg-error-50 dark:bg-error-900/10'
                  }`}
                >
                  <td className="px-3 py-2 text-text-primary">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(index)}
                      onChange={(e) => handleRowSelect(index, e.target.checked)}
                      className="size-4 rounded border-border text-primary-500 focus:ring-2 focus:ring-primary-500"
                      aria-label={`Seleccionar fila ${index + 1}`}
                      disabled={!row.isValid}
                    />
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.rowNumber}
                  </td>
                  <td className="px-3 py-2 text-text-primary">{row.date}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center rounded-full bg-primary-100 px-2 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                      {row.modality}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.tradicional?.join(' - ') ?? '-'}
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.laSegunda?.join(' - ') ?? '-'}
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.revancha?.join(' - ') ?? '-'}
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.siempreSale?.join(' - ') ?? '-'}
                  </td>
                  <td className="px-3 py-2 text-text-primary">
                    {row.reintegro?.toString() ?? '-'}
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${
                        row.isValid
                          ? 'bg-success-50 text-success-600 dark:bg-success-900/20 dark:text-success-400'
                          : 'bg-error-50 text-error-600 dark:bg-error-900/20 dark:text-error-400'
                      }`}
                    >
                      {row.isValid ? (
                        <>
                          <CheckCircleIcon className="size-3.5" aria-hidden={true} />
                          Válido
                        </>
                      ) : (
                        <>
                          <AlertCircleIcon className="size-3.5" aria-hidden={true} />
                          Inválido
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => handleExpandRow(String(row.rowNumber))}
                      className="rounded p-1 transition-colors hover:bg-surface-elevated"
                      aria-label={
                        expandedRows[String(row.rowNumber)]
                          ? 'Contraer detalles'
                          : 'Expandir detalles'
                      }
                      aria-expanded={expandedRows[String(row.rowNumber)]}
                    >
                      <ChevronDownIcon
                        className={`size-4 text-text-muted transition-transform ${expandedRows[String(row.rowNumber)] ? 'rotate-180' : ''}`}
                        aria-hidden={true}
                      />
                    </button>
                  </td>
                </tr>
                {expandedRows[String(row.rowNumber)] && row.errors.length > 0 && (
                  <tr className="bg-surface/50">
                    <td colSpan={columns.length} className="px-4 py-3">
                      <div className="ml-12 space-y-2 border-l-2 border-border pl-4">
                        <p className="text-sm font-medium text-error-500">
                          Errores en fila {row.rowNumber}:
                        </p>
                        <ul className="space-y-1">
                          {row.errors.map((error, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-text-secondary"
                            >
                              <span className="font-mono text-error-500">
                                {error.field}:{' '}
                              </span>
                              {error.message}
                              {error.rawValue !== undefined && (
                                <span className="ml-2 font-mono text-xs text-text-muted">
                                  (valor: {String(error.rawValue)})
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ImportPreviewTable;
