
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Emploi from "../pages/emploi/page";
import Agriculture from "../pages/agriculture/page";
import Tourisme from "../pages/tourisme/page";
import Admin from "../pages/admin/page";
import Actualites from "../pages/actualites/page";
import ArticleDetail from "../pages/actualites/components/ArticleDetail";
import JobDetail from "../pages/emploi/components/JobDetail";
import ProductDetail from "../pages/agriculture/components/ProductDetail";
import TourismDetail from "../pages/tourisme/components/TourismDetail";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/emploi",
    element: <Emploi />,
  },
  {
    path: "/emploi/:id",
    element: <JobDetail />,
  },
  {
    path: "/agriculture",
    element: <Agriculture />,
  },
  {
    path: "/agriculture/:id",
    element: <ProductDetail />,
  },
  {
    path: "/tourisme",
    element: <Tourisme />,
  },
  {
    path: "/tourisme/:id",
    element: <TourismDetail />,
  },
  {
    path: "/actualites",
    element: <Actualites />,
  },
  {
    path: "/actualites/:id",
    element: <ArticleDetail />,
  },
  {
    path: "/admin",
    element: <Admin />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
