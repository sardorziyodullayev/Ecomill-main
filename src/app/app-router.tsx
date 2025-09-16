import { lazy, LazyExoticComponent } from "react";
import { createBrowserRouter } from "react-router-dom";

type Component = LazyExoticComponent<() => JSX.Element>;

const BaseLayout = lazy(() => import("@/app/layouts/base-layout"));

const Home: Component = lazy(() => import("@/pages/home"));
const About: Component = lazy(() => import("@/pages/about"));
const NotFound: Component = lazy(() => import("@/pages/not-found"));
const Catalog: Component = lazy(() => import("@/pages/catalog"));
const Contact: Component = lazy(() => import("@/pages/contact"));
const Guarantees: Component = lazy(() => import("@/pages/guarantees"));
const Recipe: Component = lazy(() => import("@/pages/recipe"));
const Reviews: Component = lazy(() => import("@/pages/reviews"));
const ProductDetail: Component = lazy(() => import("@/pages/product-detail"));
const AllCatalog: Component = lazy(() => import("@/pages/all-catalog"));
const ShortCatalog: Component = lazy(() => import("@/pages/short-catalog"));
const SmallCatalog: Component = lazy(() => import("@/pages/small-catalog"));

export const Router = () => {
  return createBrowserRouter([
    {
      path: "/",
      element: <BaseLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "catalog",
          element: <Catalog />,
          children: [
            {
              path: "flour",
              element: <AllCatalog />,
            },
            {
              path: "pasta",
              element: <ShortCatalog />,
            },
            {
              path: "others",
              element: <SmallCatalog />,
            },
          ],
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "guarantees",
          element: <Guarantees />,
        },
        {
          path: "recipe",
          element: <Recipe />,
        },
        {
          path: "reviews",
          element: <Reviews />,
        },
        {
          path: "catalog/product-detail/:categoryId/:productId",
          element: <ProductDetail />,
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
};
