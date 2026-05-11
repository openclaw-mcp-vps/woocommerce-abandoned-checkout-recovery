export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          WooCommerce SMS Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Recover Abandoned Checkouts<br />
          <span className="text-[#58a6ff]">with Targeted SMS</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Automatically detect when shoppers abandon your WooCommerce checkout and win them back with personalized SMS messages and discount codes — powered by Twilio.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Recovering Sales — $15/mo
        </a>
        <ul className="mt-8 flex flex-col sm:flex-row justify-center gap-4 text-sm text-[#8b949e]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> WordPress plugin included</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Twilio SMS integration</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> React admin dashboard</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl bg-[#161b22] p-8 max-w-sm mx-auto text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Unlimited abandoned cart tracking</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Automated SMS recovery sequences</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Dynamic discount code generation</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Campaign analytics dashboard</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Twilio account integration</li>
            <li className="flex items-start gap-2"><span className="text-[#58a6ff] mt-0.5">✓</span> Priority email support</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How does the WooCommerce integration work?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">
              Install the WordPress plugin on your WooCommerce store. It hooks into checkout events to capture customer details and cart data when a shopper starts but doesn't complete checkout. No coding required.
            </p>
          </div>
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Do I need a Twilio account?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">
              Yes, you'll need a Twilio account to send SMS messages. You connect your own Twilio credentials in the admin dashboard. SMS costs are billed directly by Twilio — typically $0.0075 per message in the US.
            </p>
          </div>
          <div className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Can I customize the recovery messages?</h3>
            <p className="text-[#8b949e] text-sm leading-relaxed">
              Absolutely. The React admin dashboard lets you create custom SMS templates with personalization tokens like customer name, cart total, and auto-generated discount codes. Set timing delays and multi-step sequences.
            </p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs pt-8 border-t border-[#21262d]">
        © {new Date().getFullYear()} WooCommerce SMS Recovery. All rights reserved.
      </footer>
    </main>
  );
}
