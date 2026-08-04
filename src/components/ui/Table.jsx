import { classNames } from '@/lib/utils';

export default function Table({ columns, rows, emptyMessage = 'No records found.', className }) {
  return (
    <div className={classNames('w-full overflow-x-auto', className)}>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left">
            {columns.map((c) => (
              <th
                key={c.key}
                className={classNames('py-3 px-4 font-semibold text-sub text-xs uppercase tracking-wide whitespace-nowrap', c.className)}
                style={c.width ? { width: c.width } : undefined}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="py-10 px-4 text-center text-sub">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={row.id || i} className="border-b border-line last:border-0 hover:bg-surface/60 transition-colors">
                {columns.map((c) => (
                  <td key={c.key} className={classNames('py-3.5 px-4 text-ink align-middle', c.cellClassName)}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
