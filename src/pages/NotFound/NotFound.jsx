import { Link } from "react-router";

const NotFound = () => {
  return (
    <>
      <title>Portfolio | Not Found</title>

      <div className="min-h-[calc(100dvh-57px)] bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
          <h1 className="text-[120px] md:text-[180px] font-bold leading-none text-primary">
            404
          </h1>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mt-4">
            Page Not Found
          </h2>

          <p className="text-secondary text-base md:text-lg mt-4 leading-relaxed">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>

          <Link
            to="/home"
            className="inline-block mt-8 px-6 py-3 border border-primary bg-background text-white cursor-pointer font-medium transition-colors duration-300 hover:bg-primary/20"
          >
            Back to Home <span className="ml-2">{"<~"}</span>
          </Link>
        </div>
      </div>
    </>
  );
};

export default NotFound;
