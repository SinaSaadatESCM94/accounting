import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { routes } from "@router";
import { RouteGaurd } from "../components";
import { PrivateRoutesList } from "./private.helper";

const NotFound = lazy(() => import("@pages/assets/notFound"));

const PrivateRoutes = () => {
  return (
    <Routes>
      {PrivateRoutesList.map(({ component, link, name }) => (
        <Route
          key={name}
          path={routes[link]}
          element={<RouteGaurd children={component} />}
        />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default PrivateRoutes;
