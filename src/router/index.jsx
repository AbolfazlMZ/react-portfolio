import { Suspense, lazy } from "react";
import {
  Link,
  createBrowserRouter,
  isRouteErrorResponse,
  Navigate,
  useRouteError,
} from "react-router";

import RootLayout from "@/layouts/RootLayout";

const Home = lazy(() => import("@/pages/Home"));
const Projects = lazy(() => import("@/pages/Projects"));
const About = lazy(() => import("@/pages/About"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const page = (node) => (
  <Suspense
    fallback={
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-secondary">
        Loading…
      </div>
    }
  >
    {node}
  </Suspense>
);

function RouteError() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <div className="container-x flex min-h-dvh flex-col items-center justify-center gap-3 text-center">
      <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
        {notFound ? "Error 404" : "Error"}
      </p>
      <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
        {notFound ? "Page not found" : "Something went wrong"}
      </h1>
      <p className="max-w-md text-secondary">
        {notFound
          ? "Sorry, the page you are looking for does not exist or has been moved."
          : "Please refresh the page or go back home."}
      </p>
      <Link
        to="/home"
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-primary hover:text-primary"
      >
        Back to home
      </Link>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: page(<Home />) },
      { path: "projects", element: page(<Projects />) },
      { path: "about", element: page(<About />) },
      { path: "contact", element: page(<Contact />) },
      { path: "*", element: page(<NotFound />) },
    ],
  },
]);

export default router;
