import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import MobileMenu from "./MobileMenu";
import { MenuIcon, XIcon } from "./icons";

interface NavItem {
  name: string;
  path: string;
}

const navItems: NavItem[] = [
  { name: "Showcase", path: "/showcase" },
  { name: "Tools", path: "/tools" },
  { name: "Community", path: "/community" },
];

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const NavLink: React.FC<NavItem> = ({ name, path }) => (
    <button
      onClick={() => navigate(path)}
      className={`text-lg font-bold border-2 border-[#1E1E1E] px-4 py-2 transition-all duration-200 
        bg-white shadow-[2px_2px_0px_#1E1E1E]
        hover:shadow-[3px_3px_0px_#1E1E1E]
        active:shadow-[1px_1px_0px_#1E1E1E] active:translate-x-px active:translate-y-px
        ${location.pathname === path ? "bg-[#FF6AC2]" : "hover:bg-[#FF6AC2]"}
      `}
    >
      {name}
    </button>
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#F7F052] border-b-4 border-[#1E1E1E]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => navigate("/")}
              className="text-3xl font-extrabold tracking-tighter"
            >
              Creatorise.
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex md:items-center md:space-x-4">
              {navItems.map((item) => (
                <NavLink key={item.path} {...item} />
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden text-lg font-bold border-2 border-[#1E1E1E] bg-white p-2 
              shadow-[2px_2px_0px_#1E1E1E]
              active:shadow-[1px_1px_0px_#1E1E1E] active:translate-x-px active:translate-y-px"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? (
                <XIcon className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        setIsOpen={setIsMenuOpen}
        navItems={navItems}
      />
    </>
  );
};

export default Header;
