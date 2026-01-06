import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home" },
    { path: "/discover", label: "Discover" },
    { path: "/calendar", label: "Calendar" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-bg-primary/70 border-b border-white/5 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary to-blue-300 bg-clip-text text-transparent">
              Jankalyan
            </span>
          </Link>

          <div className="flex space-x-10">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-sm font-medium text-text-muted hover:text-white transition-colors duration-200"
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-8 h-[2px] bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
