import LogoBrand from "../LogoBrand/LogoBrand";

function Footer() {
  return (
    <footer className="border-t border-secondary">
      <div className="md:container md:px-[5%] pt-8 pb-12 px-4 flex flex-col items-center md:items-start">
        <LogoBrand />

        <p className="mt-4 mb-8">Where learning is more interesting than fun</p>

        <p className="text-secondary text-center w-full">
          © Copyright 2026. Made by SoufiLearn
        </p>
      </div>
    </footer>
  );
}

export default Footer;
