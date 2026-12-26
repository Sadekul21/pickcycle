export type Column<T> = {
  title: string;
  right?: boolean;
  render: (row: T) => React.ReactNode;
};

type Props<T> = {
  rows: T[];
  columns: Column<T>[];
  getKey: (row: T) => string;
  renderBadge?: (row: T) => React.ReactNode;
  renderActions?: (row: T) => React.ReactNode;
};

export default function DataTable<T>({
  rows,
  columns,
  getKey,
  renderBadge,
  renderActions,
}: Props<T>) {
  const [mainColumn, ...otherColumns] = columns;

  return (
    <>
      <table className="hidden w-full text-left text-sm lg:table">
        <thead className="bg-line/60 text-muted">
          <tr className="[&>th]:px-3.5 [&>th]:py-2.5 [&>th]:font-semibold [&>th]:first:rounded-l-lg [&>th]:last:rounded-r-lg">
            {columns.map((column) => (
              <th key={column.title} className={column.right ? "text-right" : ""}>
                {column.title}
              </th>
            ))}
            {renderBadge && <th>Status</th>}
            {renderActions && (
              <th>
                <span className="sr-only">Actions</span>
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={getKey(row)}
              className="border-b border-line last:border-0 [&>td]:px-3.5 [&>td]:py-2"
            >
              {columns.map((column) => (
                <td
                  key={column.title}
                  className={
                    column.right ? "text-right whitespace-nowrap" : ""
                  }
                >
                  {column.render(row)}
                </td>
              ))}
              {renderBadge && <td>{renderBadge(row)}</td>}
              {renderActions && (
                <td>
                  <div className="flex justify-end gap-2">
                    {renderActions(row)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="grid gap-x-8 md:grid-cols-2 lg:hidden">
        {rows.map((row) => (
          <li key={getKey(row)} className="border-t border-line py-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 text-[17px] wrap-anywhere">
                {mainColumn.render(row)}
              </div>
              {renderBadge && (
                <div className="shrink-0">{renderBadge(row)}</div>
              )}
            </div>
            <dl className="mt-2 grid gap-1.5 text-[15px]">
              {otherColumns.map((column) => (
                <div key={column.title} className="flex justify-between gap-4">
                  <dt className="shrink-0 text-muted">{column.title}</dt>
                  <dd className="min-w-0 text-right font-semibold wrap-anywhere">
                    {column.render(row)}
                  </dd>
                </div>
              ))}
            </dl>
            {renderActions && (
              <div className="mt-3 flex gap-2">{renderActions(row)}</div>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
