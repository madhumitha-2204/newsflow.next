import NavBar from "./components/NavBar";

export default function Home(){
  return (
    <div>
      <NavBar />
      {/*Main Content*/}
      <div className="text-center px-6 py-10">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent mb-4">Welcome to NewsFlow</h1>
        <p className="text-gray-400 text-lg italic mb-6">Discover trending news from around the world</p>
        <button className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600 transition">Get Started</button>
        {/* Image */}
        <img
      src="https://images.unsplash.com/photo-1504711434969-e33886168f5c"
          alt="News"
          className="mx-auto w-x-[600px] mt-10 rounded-xl shadow-xl"
          />
      </div>
    </div>
  );
}