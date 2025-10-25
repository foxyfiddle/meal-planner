export default function Hero() {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Plan Meals Around What&apos;s On Sale
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Save money and reduce food waste by building meal plans based on ingredients
          that are on sale at your local grocery stores.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="px-8 py-4 bg-green-600 text-white text-lg rounded-lg hover:bg-green-700 transition shadow-lg">
            Start Planning
          </button>
          <button className="px-8 py-4 bg-white text-green-600 text-lg rounded-lg hover:bg-gray-50 transition border-2 border-green-600">
            View Demo
          </button>
        </div>
      </div>
    </section>
  );
}
