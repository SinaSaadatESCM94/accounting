import { ComponentType } from "react";

export interface RouerInterface<T> {
  name: string;
  link: T;
  component: ComponentType;
}

export type LandingRouteList = "landing";
export type AuthRoutesList = "login" | "verifyOtp";
export type AccountingRoutesList = "table" | "form";

export type RoutesList =
  | LandingRouteList
  | AuthRoutesList
  | AccountingRoutesList;

export const routes: { [key in RoutesList]: string } = {
  landing: "/",
  login: "/",
  verifyOtp: "/verify-otp",
  table: "/",
  form: "/insert",
};

export const navigationRoutes: { [key in RoutesList]: string } = {
  landing: "/",
  login: "/auth",
  verifyOtp: "/auth/verify-otp",

  table: "/accounting",
  form: "/accounting/insert",
};
