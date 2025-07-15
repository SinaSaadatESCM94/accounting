import { Suspense } from "react";
import { Navigate } from "react-router-dom";
import { navigationRoutes } from "@router";
import Loading from "@pages/assets/loading";
import {
  RoutePageProps,
  PageElementProps,
  FallBackRouteProps,
} from "./routePage.interface";

const RoutePage = ({ children }: RoutePageProps) => <>{children}</>;

const PageElement = ({ PageName }: PageElementProps) => (
  <Suspense fallback={<Loading />}>
    <PageName />
  </Suspense>
);

const FallBackRoute = ({ fallBackRout }: FallBackRouteProps) => (
  <Navigate to={navigationRoutes[fallBackRout]} replace />
);

RoutePage.Suspense = PageElement;
RoutePage.FallBack = FallBackRoute;

export default RoutePage;
