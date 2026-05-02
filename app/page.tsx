export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Database Visualization
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Visual Query Builder for{' '}
          <span className="text-[#58a6ff]">Complex Joins</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Drag-and-drop SQL query builder with live preview and execution plan visualization.
          Empower junior developers to write production-quality queries without guesswork.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start for $18/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-xs text-[#8b949e]">query-builder.sql</span>
          </div>
          <div className="font-mono text-sm space-y-1">
            <p><span className="text-[#ff7b72]">SELECT</span> <span className="text-[#79c0ff]">u.name</span>, <span className="text-[#79c0ff]">o.total</span>, <span className="text-[#79c0ff]">p.title</span></p>
            <p><span className="text-[#ff7b72]">FROM</span> <span className="text-[#ffa657]">users</span> <span className="text-[#c9d1d9]">u</span></p>
            <p className="pl-4"><span className="text-[#ff7b72]">INNER JOIN</span> <span className="text-[#ffa657]">orders</span> <span className="text-[#c9d1d9]">o</span> <span className="text-[#ff7b72]">ON</span> <span className="text-[#79c0ff]">u.id</span> = <span className="text-[#79c0ff]">o.user_id</span></p>
            <p className="pl-4"><span className="text-[#ff7b72]">LEFT JOIN</span> <span className="text-[#ffa657]">products</span> <span className="text-[#c9d1d9]">p</span> <span className="text-[#ff7b72]">ON</span> <span className="text-[#79c0ff]">o.product_id</span> = <span className="text-[#79c0ff]">p.id</span></p>
            <p><span className="text-[#ff7b72]">WHERE</span> <span className="text-[#79c0ff]">o.created_at</span> &gt; <span className="text-[#a5d6ff]">'2024-01-01'</span></p>
            <p className="mt-2 text-[#3fb950]">-- Execution plan: Index Scan on users (cost=0.29..8.31)</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
          <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
          <div className="text-5xl font-bold text-[#58a6ff] mb-1">$18</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Drag-and-drop visual query builder',
              'Live SQL preview with syntax highlighting',
              'Execution plan visualization',
              'Connect unlimited databases',
              'Secure credential management',
              'Export queries as SQL files',
              'Team collaboration (up to 10 members)'
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#3fb950] mt-0.5">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started — $18/mo
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which databases are supported?',
              a: 'PostgreSQL, MySQL, SQLite, and MS SQL Server are fully supported. More adapters are added regularly based on user demand.'
            },
            {
              q: 'Is my database credential data secure?',
              a: 'Yes. Credentials are encrypted at rest using AES-256 and never logged. Connections are made server-side so credentials never touch the browser.'
            },
            {
              q: 'Can junior developers use this without SQL knowledge?',
              a: 'Absolutely. The drag-and-drop interface generates valid SQL automatically. The live preview and execution plan help developers learn as they build.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Database Query Visualizer. All rights reserved.
      </footer>
    </main>
  )
}
