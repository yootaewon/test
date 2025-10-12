import Pagination from "./Pagenation";

export default function Table({
  headers,
  items = [],
  totalPages,
  setCurrentPage,
  currentPage,
  size,
}) {
  const headerKey = headers.map((header) => header.value);

  return (
    <>
      <table className="table table-hover">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header.text}>{header.text}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="text-center">
                테이블 데이터가 없습니다.
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={index}>
                {headerKey.map((key) => (
                  <td key={key + index}>{item[key]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination
        setCurrentPage={setCurrentPage}
        currentPage={currentPage}
        totalPages={totalPages}
        size={size}
      />
    </>
  );
}
