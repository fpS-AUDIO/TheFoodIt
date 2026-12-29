// EXTERNAL LIBRARIES
import { Suspense, lazy } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// REDUX (TOOLKIT)
import { Provider } from "react-redux";
import store from "./store/store";

// CUSTOM PAGE COMPONENTS
import Homepage from "./pages/Homepage/Homepage";

// LAZY LOADING PAGES
const FoodCost = lazy(() => import("./pages/FoodCost/FoodCost"));
const KcalCalculator = lazy(() =>
  import("./pages/KcalCalculator/KcalCalculator")
);
const RecipeScaler = lazy(() => import("./pages/RecipeScaler/RecipeScaler"));
const UnitConverter = lazy(() => import("./pages/UnitConverter/UnitConverter"));
const About = lazy(() => import("./pages/About/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms/Terms"));
const PageNotFound = lazy(() => import("./pages/PageNotFound/PageNotFound"));

// CUSTOM COMPONENTS
import AppLayout from "./components/AppLayout/AppLayout";
import MainContent from "./components/MainContent/MainContent";
import SpinnerFullPage from "./components/SpinnerFullPage/SpinnerFullPage";

// CUSTOM FEATURE COMPONENTS
const KcalStats = lazy(() =>
  import("./features/KcalCalculator/KcalStats/KcalStats")
);
const KcalCalculatorForm = lazy(() =>
  import("./features/KcalCalculator/KcalCalculatorForm/KcalCalculatorForm")
);
const Settings = lazy(() => import("./pages/Settings/Settings"));

// Apply the theme before rendering
document.body.setAttribute(
  "data-theme",
  store.getState().appLayout.darkMode ? "dark" : "light"
);

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        element: <MainContent />,
        children: [
          {
            element: <Homepage />,
            path: "/",
          },
          {
            element: <PrivacyPolicy />,
            path: "/privacypolicy",
          },
          {
            element: <Terms />,
            path: "/terms",
          },
          {
            element: <FoodCost />,
            path: "/foodcost",
          },
          {
            element: <KcalCalculator />,
            path: "/kcalcalculator",
            children: [
              {
                // opening the page shows the form at once
                index: true,
                element: <Navigate to="/kcalcalculator/calculator" replace />,
              },
              {
                element: <KcalStats />,
                path: "/kcalcalculator/stats",
              },
              {
                element: <KcalCalculatorForm />,
                path: "/kcalcalculator/calculator",
              },
            ],
          },
          {
            element: <RecipeScaler />,
            path: "/recipescaler",
          },
          {
            element: <UnitConverter />,
            path: "/unitconverter",
          },
          {
            element: <Settings />,
            path: "/settings",
          },
          {
            element: <About />,
            path: "/about",
          },
          {
            element: <PageNotFound />,
            path: "*",
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    // Redux
    <Provider store={store}>
      <Suspense fallback={<SpinnerFullPage />}>
        {/* React Router */}
        <RouterProvider router={router} />
        {/* Toaster = react-hot-toast */}
        <Toaster
          position="top-center"
          reverseOrder={false}
          gutter={12}
          containerClassName="toasterContainer"
          toastOptions={{
            className: "toast",
            duration: 5000,
          }}
        />
      </Suspense>
    </Provider>
  );
}

export default App;
