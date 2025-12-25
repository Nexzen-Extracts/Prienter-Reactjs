import React, { useState } from "react";
 import { Link } from "react-router-dom";
  const Header = () => { const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
     return ( 
     <header className="bg-gray-900 sticky top-0 z-50 shadow-md">
       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between"> 
        {/* Logo */} 
        <Link to="/" className="text-2xl font-bold text-white hover:text-blue-500 transition" > 
        Prienter </Link>
         {/* Desktop Navigation */} 
         <nav className="hidden md:flex items-center space-x-8">
           <Link to="/" 
           className="text-white font-medium hover:text-blue-500 transition" >
             Home </Link> <Link to="/support" 
             className="text-white font-medium hover:text-blue-500 transition" > 
             Support </Link> <Link to="/features" 
             className="text-white font-medium hover:text-blue-500 transition" > 
             Features </Link> </nav> 
             {} 
             <div className="hidden md:flex items-center gap-4">
               <a href="tel:+1 (877) 419-6726"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition" >
                   +1 (877) 419-6726 </a> 
                   <button 
                   className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition">
                     Chat Now </button> </div> 
                     {}
                      <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                       className="md:hidden text-white focus:outline-none" >
                         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg> 
                            </button>
                             </div> 
                           {}
                            {isMobileMenuOpen && ( <nav className="md:hidden bg-gray-900 px-6 pb-6 space-y-3">
                               <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block text-white font-medium hover:text-blue-500 transition" > 
                               Home </Link> 
                               <Link to="/support" onClick={() => setIsMobileMenuOpen(false)}
                                className="block text-white font-medium hover:text-blue-500 transition" >
                                   Support 
                                   </Link> 
                                   <Link to="/features" onClick={() => setIsMobileMenuOpen(false)} 
                               className="block text-white font-medium hover:text-blue-500 transition" >
                                 Features 
                                 </Link> 
                                 <a href="tel:+1 (877) 419-6726" 
                                 className="block bg-blue-600 text-white text-center py-2 rounded-lg font-semibold hover:bg-blue-700 transition" > 
                                 +1 (877) 419-6726 </a>
                                  <button 
                                  className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition"> 
                                    Chat Now 
                                    </button>
                                     </nav> )} 
                                    </header> ); };
                                     export default Header;



