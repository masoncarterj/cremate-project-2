export default function PricingPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          We believe funeral homes and crematories should only pay for the tools they actually use.
          That’s why we charge <strong>no setup fees, no monthly subscriptions</strong> — just a
          small percentage per completed transaction.
        </p>
      </section>

      <section className="bg-white rounded-2xl shadow p-8 max-w-2xl mx-auto border">
        <h2 className="text-3xl font-bold text-center">3% Per Transaction</h2>
        <p className="mt-4 text-gray-700 text-center">
          Every cremation arrangement processed through our platform is subject to a flat
          <strong> 3% processing fee</strong>.
        </p>
        <ul className="mt-6 space-y-4 text-gray-600">
          <li>✔️ No upfront cost to join</li>
          <li>✔️ No monthly subscription</li>
          <li>✔️ Only pay when you process an arrangement</li>
          <li>✔️ All payment processing and paperwork included</li>
        </ul>
      </section>

      <section className="mt-12 text-center">
        <p className="text-lg text-gray-600">
          Focus on serving families — we’ll handle the secure forms, payments, and compliance.
        </p>
        <a
          href="/login"
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-900"
        >
          Get Started
        </a>
      </section>
    </main>
  );
}
