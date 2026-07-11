import { AnimatePresence, motion } from "framer-motion";
import { Menu, Upload, Video, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["Features", "features"],
  ["Workflow", "workflow"],
  ["Demo", "demo"],
];

const GITHUB_URL = "https://github.com/ViruTheVirusAnu/CaptionAI";

const go = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-gray-200 bg-white/80 shadow-sm backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* Logo */}
        <button
          onClick={() => go("top")}
          className="flex shrink-0 items-center gap-3"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gray-900 text-white">
            <Video size={22} />
          </div>

          <h1 className="text-xl font-bold text-gray-900">
            CaptionAI
          </h1>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">

          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
            >
              {label}
            </button>
          ))}

          {/* GitHub Repository Link */}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-600 transition hover:text-violet-600"
          >
            GitHub
          </a>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => go("video-upload")}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-violet-700"
          >
            <Upload size={17} />
            Get Started
          </motion.button>

        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-gray-200 bg-white md:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-200 bg-white px-5 pb-5 md:hidden"
          >
            {links.map(([label, id]) => (
              <button
                key={id}
                onClick={() => {
                  go(id);
                  setOpen(false);
                }}
                className="block w-full py-4 text-left text-gray-700"
              >
                {label}
              </button>
            ))}

            {/* Mobile GitHub Repository Link */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="block w-full py-4 text-left text-gray-700"
            >
              GitHub
            </a>

            <button
              onClick={() => {
                go("video-upload");
                setOpen(false);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white"
            >
              <Upload size={18} />
              Get Started
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}