export default function Navigation() {
  return (
    <nav className="px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
      <div className="text-2xl font-bold text-green-600">MealSaver</div>
      <div className="flex gap-4">
        <button className="px-4 py-2 text-gray-700 hover:text-green-600 transition">
          Sign In
        </button>
        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}
