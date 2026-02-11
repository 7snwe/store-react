import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
function Navbar() {
const token = useAuthStore((state) => state.accessToken);
const logout = useAuthStore((state) => state.logout);
  const [isOpen, setIsOpen] = useState(false);

  // دالة لتحديد تنسيق الرابط النشط (Active Link)
  const getLinkClass = ({ isActive }) =>
    `block py-2 px-4 transition-all duration-300 font-medium ${
      isActive 
        ? "text-blue-600 opacity-100 border-b-2 border-blue-600" 
        : "text-gray-600 opacity-70 hover:opacity-100"
    }`;
  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center border-b border-gray-100 h-20">

          {/* Logo */}
          <NavLink to="/" className="text-2xl font-black tracking-tighter text-black">
            TECH<span className="text-blue-600">SHOP</span>
          </NavLink>

          {/* Desktop Menu & Search */}
          <div className="hidden md:flex flex-1 justify-center max-w-lg mx-10">
            <div className="relative w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input 
                className="block w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:bg-white transition-all outline-none" 
                placeholder="Search for tech gear..." 
                type="text"
              />
            </div>
          </div>

          {/* Links */}
          <div className="hidden md:flex items-center space-x-2">
            <NavLink to="/" className={getLinkClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={getLinkClass}>
              Shop
            </NavLink>
            
            <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>

            <NavLink to="/cart" className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <img src="/src/assets/shopping-bag (1).png" alt="Cart" className="w-6 h-6" />
              {/* اختيارياً: دائرة عدد المنتجات */}
              <span className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">0</span>
            </NavLink>
            
            {token ? (
            <button onClick={logout} className="text-red-500">
             Logout
            </button>
               ) : (
              <NavLink to="/login">Login</NavLink>
                                                  )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-4 px-4 space-y-2">
          <input 
            className="w-full mb-4 rounded-lg border-none bg-gray-100 py-2 px-4 text-sm" 
            placeholder="Search..." 
            type="text"
          />
          <NavLink to="/" onClick={() => setIsOpen(false)} className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" onClick={() => setIsOpen(false)} className={getLinkClass}>
            Products
          </NavLink>
          <div className="flex justify-around pt-4 border-t border-gray-50">
            <NavLink to="/cart" onClick={() => setIsOpen(false)}>Cart</NavLink>
            <NavLink to="/login" onClick={() => setIsOpen(false)}>Login</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;