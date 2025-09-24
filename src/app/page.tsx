import React from 'react'

const page = () => {
  return (
    <div>
      <main className="min-h-screen bg-white">
<header className="py-5 px-6 max-w-6xl mx-auto flex justify-between">
<div className="text-xl font-bold">Pulse Tech</div>
<div className="hidden md:block">Cart • Help</div>
</header>


<section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-start">
<div>
<div className="w-full h-96 rounded-lg overflow-hidden shadow-md">
<img src="/" alt="prod" className="w-full h-full object-cover" />
</div>
</div>
<div>
<h1 className="text-3xl font-extrabold">Pulse X1 Portable Speaker</h1>
<p className="mt-3 text-gray-600">360° sound, 24-hour battery, IP67 waterproof.</p>
<ul className="mt-4 space-y-2 list-disc ml-5 text-gray-700">
<li>Bluetooth 5.3</li>
<li>USB-C fast charge</li>
<li>App EQ presets</li>
</ul>
<div className="mt-6 flex items-center gap-4">
<div className="text-2xl font-bold">$149</div>
<button className="px-5 py-2 bg-amber-500 rounded">Buy Now</button>
</div>
</div>
</section>


<footer className="border-t py-8 bg-gray-50">
<div className="max-w-6xl mx-auto px-6 text-sm">Pulse Tech • Support • Warranty</div>
</footer>
</main>
    </div>
  )
}

export default page
