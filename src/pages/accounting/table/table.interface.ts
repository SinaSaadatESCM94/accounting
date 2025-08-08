export interface IFetchDataByPage {
  page: number;
  size: number;
}

export type ICategories =
  | "transportation"
  | "cafe"
  | "transportation"
  | "market"
  | "drug"
  | "other"
  | "Painting class"
  | "saving"
  | "health care"
  | "relationship"
  | "therapy"
  | "entertainment"
  | "journey"
  | "loan debt";

export interface ITableItemResponse {
  Date: string;
  Title: string;
  Categories: ICategories;
  Price: string;
}
