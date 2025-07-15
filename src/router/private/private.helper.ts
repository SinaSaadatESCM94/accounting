import { lazy } from "react";
import { RouerInterface, AccountingRoutesList } from "@router";

const AccountingTable = lazy(() => import("@pages/accounting/table"));
const AccountingForm = lazy(() => import("@pages/accounting/form"));

export const PrivateRoutesList: RouerInterface<AccountingRoutesList>[] = [
  {
    name: "table",
    link: "table",
    component: AccountingTable,
  },
  {
    name: "form",
    link: "form",
    component: AccountingForm,
  },
];
