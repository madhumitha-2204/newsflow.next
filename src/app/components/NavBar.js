export default function NavBar() {
  return (
    <nav className="bg-gradient-to-r from-black to-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <h1 className="text-3xl font-extrabold text-cyan-400 tracking-wide">
        NewsFlow
      </h1>

      {/* Menu */}
      <ul className="flex gap-8 text-lg font-medium">
        
        <li className="hover:text-cyan-400 hover:underline underline-offset-8 transition duration-300 cursor-pointer">
          Home
        </li>

        <li className="hover:text-yellow-400 hover:underline underline-offset-8 transition duration-300 cursor-pointer">
          Trending
        </li>

        <li className="hover:text-green-400 hover:underline underline-offset-8 transition duration-300 cursor-pointer">
          Technology
        </li>

        <li className="hover:text-pink-400 hover:underline underline-offset-8 transition duration-300 cursor-pointer">
          Sports
        </li>

      </ul>
    </nav>
  );
}