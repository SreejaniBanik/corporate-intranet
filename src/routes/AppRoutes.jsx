import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout/Layout";
import { routeConfig } from "./routeConfig";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {routeConfig.map(({ path, element }) => (
            <Route
              key={path}
              path={path}
              element={element}
            />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;