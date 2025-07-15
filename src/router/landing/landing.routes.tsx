import { lazy, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Api } from "@services";
import { navigationRoutes } from "@router";
import { Switch, Case, DefaultCase } from "@utils/utility";
import { RoutePage } from "../components";

const Landing = lazy(() => import("@pages/landing"));

const LandingRoutes = () => {
  const [hasBasicInfo, setHasBasicInfo] = useState<boolean>(false);

  useEffect(() => {
    setHasBasicInfo(true);
  });

  return (
    <Routes>
      {/**
       * landing
       * 1. accessToken exists, redirect to table
       * 2. basicInfo exists, redirect to verifyOtp
       */}
      <Route
        key="landing"
        path={navigationRoutes.landing}
        element={
          <Switch>
            <Case condition={Api.hasToken()}>
              <RoutePage.FallBack fallBackRout="table" />
            </Case>
            <Case condition={hasBasicInfo}>
              <RoutePage.FallBack fallBackRout="verifyOtp" />
            </Case>
            <DefaultCase>
              <RoutePage.Suspense PageName={Landing} />
            </DefaultCase>
          </Switch>
        }
      />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
};
export default LandingRoutes;
