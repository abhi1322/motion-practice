import { Cannabis, LogIn, User } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

const Navbar = () => {
  const { scrollYProgress } = useScroll();

  const width = useTransform(scrollYProgress, [0, 0.1], ["60%", "55%"]);
  const top = useTransform(scrollYProgress, [0, 0.2], [0, 30]);
  const roundness = useTransform(scrollYProgress, [0, 0.2], [0, 60]);

  const border = useTransform(
    scrollYProgress,
    [0, 0.1],
    ["none", "1px solid #ffffff20"],
  );

  const background = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["transparent", "#ffffff10"],
  );

  const blur = useTransform(
    scrollYProgress,
    [0, 0.1],
    ["blur(0px)", "blur(20px)"],
  );

  return (
    <motion.div
      style={{
        width: width,
        top: top,
        borderRadius: roundness,
        backgroundColor: background,
        border: border,
        backdropFilter: blur,
      }}
      transition={{
        ease: "easeInOut",
      }}
      className="fixed top-5 right-0 left-0 z-50 mx-auto flex h-16  px-8"
    >
      <nav className="flex w-full items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <Cannabis /> <span className="text-xl font-semibold">LeafAi</span>
        </a>

        <ul className="text-md flex gap-6 text-neutral-200 underline">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/">About</a>
          </li>
          <li>
            <a href="/">Contact</a>
          </li>
        </ul>

        <div className="text-md flex items-center gap-4">
          <button className="flex items-center gap-2 rounded-full bg-neutral-900 px-8 py-4 text-sm text-neutral-100">
            <LogIn className="size-5" />
            Login
          </button>
          <button className="flex items-center gap-2 rounded-full bg-neutral-100 px-8 py-4 text-sm text-neutral-900">
            <User className="size-5" />
            Signup
          </button>
        </div>
      </nav>
    </motion.div>
  );
};

export default Navbar;
