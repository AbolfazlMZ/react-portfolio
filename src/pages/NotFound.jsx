import { Link } from "react-router";
import { ArrowRight } from "@boxicons/react";

function NotFound() {
  return (
    <>
      <title>Portfolio | Not Found</title>

      <div className="container-x flex min-h-[70vh] flex-col items-center justify-center text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
          Error 404
        </p>
        <h1 className="mt-4 text-7xl font-bold tracking-tight md:text-8xl lg:text-9xl">404</h1>
        <p className="mt-4 max-w-md text-secondary">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/home"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-primary hover:text-primary"
        >
          Back to home
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </>
  );
}

export default NotFound;