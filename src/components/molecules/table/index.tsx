import { createContext, useContext } from "react";
import {
  TableAtom,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@components";
import { ITableContext, TableProps, TableHeaderItem } from "./table.interface";
import { colors, Conditional, twClassNames } from "@utils/utility";
import { FilterIcon } from "@assets/svgs";

const TableContext = createContext<ITableContext<readonly TableHeaderItem[]>>({
  header: [],
  body: [],
  pageNumber: 1,
  perPage: 10,
});

const Table = <T extends readonly TableHeaderItem[]>({
  children,
  header,
  body,
  pageNumber,
  perPage,
}: TableProps<T>) => {
  return (
    <TableContext.Provider value={{ header, body, pageNumber, perPage }}>
      <TableAtom>{children}</TableAtom>
    </TableContext.Provider>
  );
};

const Header = () => {
  const { header } = useContext(TableContext);
  return (
    <TableHeader>
      <TableRow>
        <TableHead className="select-none" />
        {header.map(({ className, id, label, hasFilter, onClick }) => (
          <TableHead
            key={`table-head-${id}`}
            className={twClassNames(
              "text-md !font-bold text-primary select-none",
              className,
              hasFilter && "cursor-pointer"
            )}
            onClick={() => {
              if (!hasFilter || !onClick) return;
              onClick(id);
            }}
          >
            <div className="w-full flex items-center gap-4">
              <>{label}</>
              <Conditional render={!!hasFilter}>
                <FilterIcon color={colors.primary} />
              </Conditional>
            </div>
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

const Body = () => {
  const { body, pageNumber, perPage } = useContext(TableContext);
  return (
    <TableBody>
      {body.map((item, index) => (
        <TableRow
          key={`table-row-${index}`}
          className={twClassNames(
            "border-0 hover:bg-primary-1",
            index % 2 === 0 ? "bg-white" : "bg-neutral-30"
          )}
        >
          <TableCell className="select-none">
            <span className="pr-4">
              {(pageNumber - 1) * perPage + index + 1}
            </span>
          </TableCell>
          {Object.values(item).map((value, idx) => (
            <TableCell key={`table-cell-${index}-${idx}`}>{value}</TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};

Table.Header = Header;
Table.Body = Body;
export default Table;
