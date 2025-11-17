function Footer() {
  return (
    <footer className="bg-black text-white py-8 mt-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        {/* Left Section */}
        <div className="text-center md:text-left mb-6 md:mb-0">
          <h2 className="text-2xl font-semibold">Employee Management System</h2>
          <p className="text-gray-300 text-sm mt-2">
            Simplify your workforce management with efficiency and precision.
          </p>
        </div>
{/* Middle Section – Newsletter */}
<div className="text-center md:text-left">
  <h3 className="text-lg font-semibold mb-3">Stay Updated</h3>
  <p className="text-gray-300 text-sm mb-3">Subscribe for the latest updates and announcements.</p>
  <div className="flex items-center justify-center md:justify-start">
   <div className="flex items-center justify-center md:justify-start p-2 rounded-lg shadow-lg w-full max-w-md">
  <input
    type="email"
    placeholder="Enter your email"
    className="flex-1 px-4 py-2 text-sm text-white bg-transparent border border-gray-600 rounded-l-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
  />
  <button className="bg-gradient-to-r from-yellow-400 to-red-500 text-black px-5 py-2 text-sm font-semibold rounded-r-lg hover:from-red-500 hover:to-yellow-400 transition duration-300 animate-blink">
    Subscribe
  </button>
</div>


  </div>
</div>

       

        {/* Right Section – Social Icons */}
        <div className="flex space-x-5 mt-6 md:mt-0">
          <a href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#" className="hover:text-yellow-300 transition">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-gray-400 text-sm mt-6 border-t border-gray-600 pt-4">
        © {new Date().getFullYear()} Employee Management System. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
