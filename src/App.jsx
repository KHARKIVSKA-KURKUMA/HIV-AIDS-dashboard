import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import Layout from "./components/Layout/Layout";
import ChartsPage from "./components/pages/ChartsPage";
import { GlobalStyle } from "./GlobalStyles";
import MapPage from "./components/pages/MapPage";
import ForecastingPage from "./components/pages/ForecastingPage";
import UserGuidePage from "./components/pages/UserGuidePage";
import NotFoundPage from "./components/pages/NotFoundPage";


function App() {
  return (
    <>
      <GlobalStyle />
      <BrowserRouter
        basename={import.meta.env.DEV ? "/" : "/HIV-AIDS-dashboard/"}
      >
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="charts" element={<ChartsPage />} />
            <Route path="map" element={<MapPage />} />
            <Route path="forecasting" element={<ForecastingPage />} />
            <Route path="guide" element={<UserGuidePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
