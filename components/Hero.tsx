'use client';
export default function Hero() {
  return (
    <section className="w-full py-24 bg-gradient-to-r from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Imaginary Space</h1>
        <p className="text-xl text-gray-600 mb-8">Delivering excellence and innovation</p>
        <button className="px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800">Get Started</button>
      </div>
    </section>
  );
}