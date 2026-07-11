import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Upload, Video, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["Features", "features"],
  ["Workflow", "workflow"],
  ["Demo", "demo"],
  ["GitHub", "github"],
];

const go = (id: string) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });

export default function Navbar() {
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="section-shell flex h-20 items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => go("top")}
          className="flex items-center gap-3"
        >
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-600 text-white">
            <Video size={22} />
          </div>

          <div className="text-left">
            <h1 className="text-xl font-bold text-gray-900">
              CaptionAI
            </h1>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="text-sm font-medium text-gray-600 hover:text-violet-600 transition"
            >
              {label}
            </button>
          ))}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => go("upload")}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-violet-700"
          >
            Get Started
            <ArrowUpRight size={16} />
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-gray-200 bg-white md:hidden"
        >
          {open ? <X /> : <Menu />}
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

            <button
              onClick={() => {
                go("upload");
                setOpen(false);
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-white font-semibold"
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