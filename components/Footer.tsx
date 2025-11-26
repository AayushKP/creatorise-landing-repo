import React, { type ReactNode } from "react";
import { TwitterIcon, DribbbleIcon } from "./icons";
import { useNavigate } from "react-router-dom";

// Social Links Button
const SocialButton = ({
  children,
  href,
}: {
  children?: ReactNode;
  href: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-14 h-14 bg-white border-2 border-[#1E1E1E] flex items-center justify-center 
      transition-all duration-200 shadow-[2px_2px_0px_#1E1E1E] 
      hover:shadow-[3px_3px_0px_#1E1E1E] hover:bg-[#FF6AC2] 
      active:shadow-[1px_1px_0px_#1E1E1E] active:translate-x-px active:translate-y-px"
  >
    {children}
  </a>
);

// Footer navigation link using Router navigation
const FooterLink = ({ path, name }: { path: string; name: string }) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(path)}
      className="font-bold hover:underline"
    >
      {name}
    </button>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#F7F052] text-[#1E1E1E] border-t-4 border-[#1E1E1E]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          {/* Logo */}
          <h2 className="text-2xl font-extrabold tracking-tighter">
            Creatorise.
          </h2>

          {/* Internal Navigation */}
          <div className="flex justify-center space-x-6 font-bold">
            <FooterLink path="/showcase" name="Showcase" />
            <FooterLink path="/tools" name="Tools" />
            <FooterLink path="/community" name="Community" />
          </div>

          {/* Social Section */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex space-x-4">
              <SocialButton href="#">
                <TwitterIcon className="w-7 h-7" />
              </SocialButton>

              <SocialButton href="#">
                <DribbbleIcon className="w-7 h-7" />
              </SocialButton>
            </div>

            <p className="font-medium">
              &copy; {new Date().getFullYear()} Creatorise Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
