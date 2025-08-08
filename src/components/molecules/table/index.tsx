import { createContext, useContext } from "react";
import {
  TableAtom,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@components";
import { ITableContext, ITableProps } from "./table.interface";
import { twClassNames } from "@utils/utility";

const TableContext = createContext<ITableContext<readonly string[]>>({
  header: [],
  body: [],
});

const Table = <T extends readonly string[]>({
  children,
  header,
  body,
}: ITableProps<T>) => {
  return (
    <TableContext.Provider value={{ header, body }}>
      <TableAtom>{children}</TableAtom>
    </TableContext.Provider>
  );
};

const Header = () => {
  const { header } = useContext(TableContext);
  return (
    <TableHeader>
      <TableRow>
        {header.map((item) => (
          <TableHead
            key={`table-head-${item}`}
            className="text-md !font-bold text-primary"
          >
            {item}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

const Body = () => {
  const { body } = useContext(TableContext);
  return (
    <TableBody>
      {body.map((item, index) => (
        <TableRow
          key={`table-row-${index}`}
          className={twClassNames(
            "border-0",
            index % 2 === 0 ? "bg-white" : "bg-neutral-30"
          )}
        >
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
