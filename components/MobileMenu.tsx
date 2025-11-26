import React from 'react';

interface MobileMenuProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    navigate: (path: string) => void;
    navItems: { name: string; path: string }[];
    currentRoute: string;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, setIsOpen, navigate, navItems, currentRoute }) => {
    
    const handleNavigate = (path: string) => {
        navigate(path);
        setIsOpen(false);
    };

    return (
        <div 
            className={`fixed inset-0 bg-[#F7F052] z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28">
                <nav className="flex flex-col items-center space-y-6">
                    {navItems.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => handleNavigate(item.path)}
                            className={`text-3xl font-extrabold tracking-tighter p-2 ${currentRoute === item.path ? 'bg-[#FF6AC2]' : ''}`}
                        >
                            {item.name}
                        </button>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default MobileMenu;
