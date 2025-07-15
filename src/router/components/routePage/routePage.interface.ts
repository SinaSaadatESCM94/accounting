import { ComponentType, ReactNode } from "react";
import { RoutesList } from "src/router/routes";

export interface RoutePageProps {
  children: ReactNode;
}

export interface PageElementProps {
  PageName: ComponentType;
}

export interface FallBackRouteProps {
  fallBackRout: RoutesList;
}
