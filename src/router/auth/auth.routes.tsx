import { lazy, useEffect, useState, createContext } from "react";
import { Route, Routes } from "react-router-dom";
import { Api } from "@services";
import { routes } from "@router";
import { Switch, Case, DefaultCase } from "@utils/utility";
import { RoutePage } from "../components";
import { IAuthRoutesContext } from "./auth.interface";

const Login = lazy(() => import("@pages/authentication/login"));
const VerifyOtp = lazy(() => import("@pages/authentication/verifyOtp"));
const NotFound = lazy(() => import("@pages/assets/notFound"));

export const AuthRoutesContext = createContext<IAuthRoutesContext>({
  setIsUpdated: () => {},
});

const AuthRouts = () => {
  const [hasBasicInfo, setHasBasicInfo] = useState<boolean>(false);
  const [isUpdated, setIsUpdated] = useState<boolean>(false);

  useEffect(() => {
    setHasBasicInfo(true);

    if (isUpdated) setIsUpdated(false);
  }, [isUpdated]);

  return (
    <AuthRoutesContext.Provider
      value={{ setIsUpdated: (value) => setIsUpdated(value) }}
    >
      <Routes>
        {/**
         * login
         * 1. accessToken exists, redirect to table
         * 2. basicInfo exists, redirect to verifyOtp
         */}
        <Route
          key="login"
          path={routes.login}
          element={
            <Switch>
              <Case condition={Api.hasToken()}>
                <RoutePage.FallBack fallBackRout="table" />
              </Case>
              <Case condition={hasBasicInfo}>
                <RoutePage.FallBack fallBackRout="verifyOtp" />
              </Case>
              <DefaultCase>
                <RoutePage.Suspense PageName={Login} />
              </DefaultCase>
            </Switch>
          }
        />
        {/**
         * verifyOtp
         * 1. accessToken exist, redirect to table
         * 2. basicInfo doesn't exist, redirect to login page
         */}
        <Route
          key="verify"
          path={routes.verifyOtp}
          element={
            <Switch>
              <Case condition={Api.hasToken()}>
                <RoutePage.FallBack fallBackRout="table" />
              </Case>
              <Case condition={!hasBasicInfo}>
                <RoutePage.FallBack fallBackRout="login" />
              </Case>
              <DefaultCase>
                <RoutePage.Suspense PageName={VerifyOtp} />
              </DefaultCase>
            </Switch>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthRoutesContext.Provider>
  );
};

export default AuthRouts;
