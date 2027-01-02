import './ui.css';

/**
 * Responsive data table matching the mockup.
 * Use either declarative `columns` + `rows` or composable `<thead>`/`<tbody>` children.
 */
export function Table({
  columns,
  rows = [],
  rowKey = 'id',
  caption,
  emptyMessage = 'No records yet.',
  className,
  children,
}) {
  const tableClasses = ['wp-table', className].filter(Boolean).join(' ');

  if (!columns) {
    return (
      <div className="wp-table-wrap">
        <table className={tableClasses}>
          {caption && <caption className="sr-only">{caption}</caption>}
          {children}
        </table>
      </div>
    );
  }

  return (
    <div className="wp-table-wrap">
      <table className={tableClasses}>
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={col.align === 'right' ? 'wp-table__num' : undefined}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="wp-table__empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, idx) => (
              <tr key={typeof rowKey === 'function' ? rowKey(row, idx) : (row[rowKey] ?? idx)}>
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={col.align === 'right' ? 'wp-table__num' : undefined}
                  >
                    {col.render ? col.render(row) : row[col.key]}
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
