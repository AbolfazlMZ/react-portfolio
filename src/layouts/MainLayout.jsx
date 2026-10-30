import { Outlet, ScrollRestoration } from "react-router";
import Header from "../components/Header/Header";

function MainLayout() {
  return (
    <>
      <ScrollRestoration />

      <Header />

      <main className="px-4 md:container md:px-[5%] lg:px-[10%]">
        <Outlet />
      </main>

      {/* <Footer /> */}
    </>
  );
}

export default MainLayout;
