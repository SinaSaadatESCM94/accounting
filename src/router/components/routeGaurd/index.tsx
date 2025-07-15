import { Api } from "@services";
import { Switch, Case, DefaultCase } from "@utils/utility";
import { RoutePage } from "../../components";
import { RouteGuardProps } from "./routeGaurd.interface";

export const RouteGaurd = ({ children }: RouteGuardProps) => {
  return (
    <Switch>
      <Case condition={Api.hasToken()}>
        <RoutePage.FallBack fallBackRout="login" />
      </Case>
      <DefaultCase>
        <RoutePage.Suspense PageName={children} />
      </DefaultCase>
    </Switch>
  );
};
