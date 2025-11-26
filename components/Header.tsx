import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { XIcon } from "./icons";

interface MobileMenuProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  navItems: { name: string; path: string }[];
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  setIsOpen,
  navItems,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false); // Close menu on navigation
  };

  return (
    <div
      className={`fixed top-0 left-0 w-full h-full bg-[#F7F052] border-b-4 border-[#1E1E1E] z-50 transform transition-transform duration-300
      ${isOpen ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="flex justify-end p-6">
        <button
          onClick={() => setIsOpen(false)}
          className="border-2 border-[#1E1E1E] p-2 bg-white shadow-[2px_2px_0px_#1E1E1E]"
        >
          <XIcon className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col items-center space-y-6 mt-10">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => handleNavigation(item.path)}
            className={`text-2xl font-extrabold border-4 border-[#1E1E1E] px-6 py-3 transition-all duration-200 
            ${
              location.pathname === item.path
                ? "bg-[#FF6AC2]"
                : "bg-white hover:bg-[#FF6AC2]"
            }
            shadow-[4px_4px_0px_#1E1E1E]`}
          >
            {item.name}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default MobileMenu;
