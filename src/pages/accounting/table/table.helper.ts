import MOCK_DATA from "@assets/mock/my_expence.json";
import { IFetchDataByPage } from "./table.interface";
import { TableHeaderItem } from "@types";

export const fetchDataByPage = ({ page, size }: IFetchDataByPage) =>
  MOCK_DATA.slice((page - 1) * size, page * size);

export const TABLE_HEADER: TableHeaderItem[] = [
  { id: "Date", label: "Date", className: "w-1/5", hasFilter: false },
  { id: "Title", label: "Title", className: "w-2/5", hasFilter: false },
  {
    id: "Categories",
    label: "Categories",
    className: "w-1/5",
    hasFilter: true,
  },
  { id: "Price", label: "Price", className: "w-1/5", hasFilter: false },
];
