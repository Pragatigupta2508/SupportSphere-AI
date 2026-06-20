import CustomerChatbot from "../components/CustomerChatbot";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute left-[-200px] top-[-100px] h-[600px] w-[600px] rounded-full bg-purple-600/20 blur-[180px]" />

        <div className="absolute right-[-200px] bottom-[-100px] h-[600px] w-[600px] rounded-full bg-fuchsia-600/20 blur-[180px]" />

        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[140px]" />
      </div>

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-8">
        <div className="flex flex-col items-center">
          <div className="mb-6 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm backdrop-blur-xl">
            ✨ Gemini AI + NLP Powered Customer Support Platform
          </div>

          <h1 className="mb-6 text-center text-5xl font-black tracking-tight md:text-8xl">
            SupportSphere{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-violet-300 bg-clip-text text-transparent">
              AI
            </span>
          </h1>

          <p className="mb-10 max-w-3xl text-center text-lg text-zinc-400">
            A modern customer support assistant powered by NLP intent
            classification and AI-driven automation. Instantly answer
            customer questions about orders, returns, shipping,
            payments, and support requests.
          </p>

          {/* Stats */}
          <div className="mb-14 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <h3 className="text-3xl font-bold text-purple-400">
                95%
              </h3>
              <p className="text-sm text-zinc-400">
                Query Accuracy
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <h3 className="text-3xl font-bold text-fuchsia-400">
                24/7
              </h3>
              <p className="text-sm text-zinc-400">
                Availability
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <h3 className="text-3xl font-bold text-violet-400">
                NLP
              </h3>
              <p className="text-sm text-zinc-400">
                Intent Detection
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
              <h3 className="text-3xl font-bold text-purple-400">
                AI
              </h3>
              <p className="text-sm text-zinc-400">
                Smart Responses
              </p>
            </div>
          </div>
        </div>

        {/* Chat Dashboard */}
        <div className="relative mx-auto max-w-6xl">
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-purple-500/20 via-fuchsia-500/10 to-violet-500/20 blur-3xl" />

          <div className="relative rounded-[40px] border border-white/10 bg-white/[0.03] p-4 shadow-2xl backdrop-blur-2xl">
            <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-4">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />

              <span className="ml-4 text-sm text-zinc-400">
                SupportSphere Dashboard
              </span>
            </div>

            <CustomerChatbot />
          </div>
        </div>
      </section>
    </main>
  );
}