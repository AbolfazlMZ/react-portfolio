import { RouterProvider } from "react-router";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import router from "@/router";

function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

export default App;