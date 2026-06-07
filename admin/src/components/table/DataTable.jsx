import StatePanel from "../common/StatePanel";

export default function DataTable({ columns, rows, rowKey = "id", renderCell }) {
  if (!rows.length) return <StatePanel title="Không có dữ liệu" description="Bảng chưa có bản ghi phù hợp." />;

  return (
    <div className="table-scroll">
      <table>
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[rowKey]}>
              {columns.map((column) => <td key={column.key}>{renderCell ? renderCell(row, column) : row[column.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

