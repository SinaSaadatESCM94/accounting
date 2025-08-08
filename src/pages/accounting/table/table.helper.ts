import MOCK_DATA from "@assets/mock/my_expence.json";
import { IFetchDataByPage } from "./table.interface";

export const fetchDataByPage = ({ page, size }: IFetchDataByPage) =>
  MOCK_DATA.slice((page - 1) * size, page * size);

export const TABLE_HEADER = ["Date", "Title", "Categories", "Price"];
