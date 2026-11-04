import { Outlet, ScrollRestoration } from "react-router";

import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import BackToTopButton from "../components/BackToTopButton/BackToTopButton";

function MainLayout() {
  return (
    <>
      <ScrollRestoration />

      <Header />

      <main className="px-4 md:container md:px-[5%]">
        <Outlet />
      </main>

      <Footer />

      <BackToTopButton />
    </>
  );
}

export default MainLayout;
