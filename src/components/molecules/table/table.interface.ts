import { ReactNode } from "react";

export type TableHeader = string[];

export type TableItem<Header extends readonly string[]> = {
  [K in Header[number]]: string | number | ReactNode;
};

export interface ITableContext<Header extends readonly string[]> {
  header: Header;
  body: TableItem<Header>[];
}

export interface ITableProps<T extends readonly string[]>
  extends Required<ITableContext<T>> {
  children: ReactNode;
}
