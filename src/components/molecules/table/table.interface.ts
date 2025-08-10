import { ReactNode } from "react";

export type TableHeader = string[];

export type TableHeaderItem = {
  id: string;
  label: string;
  className: string;
  hasFilter: boolean;
  onClick?: (id: string) => void;
};
export type HeaderIds<T extends readonly TableHeaderItem[]> = T[number]["id"];

export type TableItem<T extends readonly TableHeaderItem[]> = {
  [K in HeaderIds<T>]: string | number | ReactNode;
};

export interface ITableContext<T extends readonly TableHeaderItem[]> {
  header: T;
  body: TableItem<T>[];
  pageNumber: number;
  perPage: number;
}

export interface TableProps<T extends readonly TableHeaderItem[]>
  extends Required<ITableContext<T>> {
  children: ReactNode;
}
