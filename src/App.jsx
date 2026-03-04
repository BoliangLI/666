
export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-white/30">
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-pulse">
            Hello!
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide">
            欢迎来到你的新应用
          </p>
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
