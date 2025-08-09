export default function Home(){
  return (
    <main className="mx-auto max-w-5xl p-8">
      <nav className="flex justify-end gap-6 mb-8 text-sm font-medium text-gray-600">
        <a href="/" className="hover:text-black">Home</a>
        <a href="/pricing" className="hover:text-black">Pricing</a>
        <a href="/login" className="hover:text-black">Login</a>
      </nav>

      <h1 className="text-4xl font-bold">Online Cremation Arrangements</h1>
      <p className="mt-3 text-gray-600">State-aware forms, e-signatures, payments, and automated urn ordering.</p>
      <div className="mt-6 flex gap-3">
        <a className="px-4 py-2 bg-black text-white rounded" href="/login">Log in</a>
        <a className="px-4 py-2 border rounded" href="/arrange/demo-home">Try a demo</a>
      </div>
    </main>
  );
}
