export function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <span className="text-2xl font-bold text-white tracking-tight">
              High4<span className="text-primary">Tech</span>
            </span>
            <p className="text-gray-400 mt-2 text-sm max-w-sm">
              Crafting modern, user-focused digital experiences. Elevate your brand with our premium design and development services.
            </p>
          </div>
          
          <div className="flex space-x-6">
            {/* Placeholder for social links */}
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-primary transition-colors">Dribbble</a>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} High4Tech. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
