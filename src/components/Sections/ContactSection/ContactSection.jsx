import { Github, Gmail, Telegram } from "@boxicons/react";

function ContactSection() {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <p className="text-secondary font-medium md:w-1/2">
        Have an idea or want to explore something new? We'd love to hear from
        you! <br /> <br />
        Whether it's a question, feedback, or a fresh idea, feel free to reach
        out anytime.
      </p>

      <div className="w-full md:w-1/2 md:text-right">
        <div className="inline-block w-full md:w-auto p-4 border border-secondary md:text-left">
          <h3 className="font-semibold">Message me here</h3>

          <div className="p-4 flex flex-col gap-4">
            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
              onClick={(e) => e.preventDefault()}
            >
              <Telegram />
              <span>@test</span>
            </a>

            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
              onClick={(e) => e.preventDefault()}
            >
              <Github />
              <span>test</span>
            </a>

            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
              onClick={(e) => e.preventDefault()}
            >
              <Gmail />
              <span>test@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
