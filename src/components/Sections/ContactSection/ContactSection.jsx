import { Github, Gmail, Telegram } from "@boxicons/react";

function ContactSection() {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <p className="text-secondary font-medium md:w-1/2">
        Have questions, suggestions, or just want to say hi? We’d love to hear
        from you! At Soufi Learn, we’re always ready to help students, learners!{" "}
        <br /> <br />
        Whether it’s about our courses, a technical issue, or collaboration
        opportunities, reach out and we’ll get back to you as soon as possible.
      </p>

      <div className="w-full md:w-1/2 md:text-right">
        <div className="inline-block w-full md:w-auto p-4 border border-secondary md:text-left">
          <h3 className="font-semibold">Message me here</h3>

          <div className="p-4 flex flex-col gap-4">
            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
            >
              <Telegram />
              <span>@soufi_learn</span>
            </a>

            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
            >
              <Github />
              <span>soufi-learn</span>
            </a>

            <a
              href="#"
              className="flex gap-2 transition-[color,translate] duration-300 hover:translate-x-1 text-secondary hover:text-white"
            >
              <Gmail />
              <span>soufilearn@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;
