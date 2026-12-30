// EXTERNAL LIBRARIES
import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// REDUX (TOOLKIT)
import { Provider } from "react-redux";
import store from "./store/store";
import { startTheme } from "./store/theme";

// CUSTOM PAGE COMPONENTS
import Homepage from "./pages/Homepage/Homepage";

// LAZY LOADING PAGES
const FoodCost = lazy(() => import("./pages/FoodCost/FoodCost"));
const BeverageCost = lazy(() => import("./pages/BeverageCost/BeverageCost"));
const Quote = lazy(() => import("./pages/Quote/Quote"));
const MeatCuts = lazy(() => import("./pages/MeatCuts/MeatCuts"));
const RecipeScaler = lazy(() => import("./pages/RecipeScaler/RecipeScaler"));
const About = lazy(() => import("./pages/About/About"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy/PrivacyPolicy"));
const Terms = lazy(() => import("./pages/Terms/Terms"));
const PageNotFound = lazy(() => import("./pages/PageNotFound/PageNotFound"));

// CUSTOM COMPONENTS
import AppLayout from "./components/AppLayout/AppLayout";
import MainContent from "./components/MainContent/MainContent";
import SpinnerFullPage from "./components/SpinnerFullPage/SpinnerFullPage";

// CUSTOM FEATURE COMPONENTS
const Settings = lazy(() => import("./pages/Settings/Settings"));

// Apply the theme before rendering
startTheme();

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
            element: <BeverageCost />,
            path: "/beverage-cost",
          },
          {
            element: <Quote />,
            path: "/preventivi",
          },
          {
            element: <MeatCuts />,
            path: "/tagli-di-carne",
          },
          {
            element: <RecipeScaler />,
            path: "/recipescaler",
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
