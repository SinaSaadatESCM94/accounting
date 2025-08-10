import { Table } from "@components";
import { fetchDataByPage, TABLE_HEADER } from "./table.helper";

const AccountingTable = () => {
  const test = fetchDataByPage({ page: 1, size: 10 });
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center p-6">
      <Table header={TABLE_HEADER} body={test} pageNumber={1} perPage={10}>
        <Table.Header />
        <Table.Body />
      </Table>
    </div>
  );
};

export default AccountingTable;
