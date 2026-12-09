function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-950 text-white">
      <h1 className="text-5xl font-bold text-red-500">
        BreepsOfBiz
      </h1>

      <p className="mt-4 text-lg text-gray-300">
        Welcome to our website!
      </p>

      <button className="mt-6 rounded-lg bg-red-600 px-6 py-3 hover:bg-red-700">
        Get Started
      </button>
    </div>
  );
}

export default Home;