import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import BallChargeCalculator from "./pages/BallChargeCalculator";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/ball-charge-calculator",
    Component: BallChargeCalculator,
  },
]);
