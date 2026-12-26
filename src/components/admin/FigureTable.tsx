type Props = {
  titles: string[];
  rows: string[][];
  total: string[];
};

export default function FigureTable({ titles, rows, total }: Props) {
  const cellClass = "px-1 py-3 text-right first:text-left sm:px-2.5";

  return (
    <table className="w-full text-[13px] sm:text-sm">
      <thead className="bg-line/60 text-muted">
        <tr>
          {titles.map((title) => (
            <th
              key={title}
              className={`${cellClass} font-semibold first:rounded-l-lg last:rounded-r-lg`}
            >
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-line">
            {row.map((cell, index) => (
              <td
                key={titles[index]}
                className={`${cellClass} first:font-bold first:wrap-anywhere`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
        <tr className="font-bold">
          {total.map((cell, index) => (
            <td key={titles[index]} className={cellClass}>
              {cell}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
}
