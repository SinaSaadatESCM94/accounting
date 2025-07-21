import { fetchDataByPage } from "./table.helper";

const AccountingTable = () => {
  const test = fetchDataByPage({ page: 1, size: 10 });
  console.log(test);
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center">
      accounting table
    </div>
  );
};

export default AccountingTable;
