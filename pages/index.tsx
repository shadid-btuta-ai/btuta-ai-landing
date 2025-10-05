
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const emailValid = useMemo(
    () => /.+@.+\..+/.test(email),
    [email]
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    if (!name.trim()) return setStatus({ ok: false, msg: "Please enter your name" });
    if (!emailValid) return setStatus({ ok: false, msg: "Invalid email address" });
    try {
      setLoading(true);
      await new Promise((r) => setTimeout(r, 900));
      setStatus({ ok: true, msg: "You're on the list! Welcome aboard." });
      setName("");
      setEmail("");
    } catch (err) {
      setStatus({ ok: false, msg: "Unexpected error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white flex flex-col items-center justify-center">
      <motion.span
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-300/40 bg-yellow-300/10 px-4 py-1 text-sm text-yellow-200 backdrop-blur"
      >
        <Sparkles className="h-4 w-4 text-yellow-300" /> COMING SOON
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05, duration: 0.8 }}
        className="mb-6 text-6xl md:text-8xl font-extrabold tracking-tight text-center"
      >
        <span className="bg-gradient-to-b from-white to-yellow-300 bg-clip-text text-transparent">
          Yallah Btuta
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="mx-auto mb-12 max-w-xl text-lg text-gray-300 text-center"
      >
        Your AI Travel Companion
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="relative mx-auto w-full max-w-md rounded-xl border border-yellow-300/40 bg-black/70 p-6 text-left shadow-lg backdrop-blur-xl"
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className="w-full rounded-md border border-yellow-300/30 bg-black/60 px-4 py-3 text-white placeholder:text-gray-500 focus:border-yellow-200 focus:outline-none"
          />
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-md border border-yellow-300/30 bg-black/60 px-4 py-3 text-white placeholder:text-gray-500 focus:border-yellow-200 focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-md bg-gradient-to-r from-yellow-200 to-yellow-400 px-6 py-3 font-semibold text-black shadow transition hover:scale-105 disabled:opacity-60"
          >
            {loading ? "Processing…" : "Join Waitlist"}
          </button>
          {status && (
            <p className={`text-sm ${status.ok ? "text-yellow-200" : "text-red-400"}`}>
              {status.msg}
            </p>
          )}
        </form>
      </motion.div>

      <footer className="mt-16 text-xs text-gray-500">
        © {new Date().getFullYear()} btuta.ai — All rights reserved.
      </footer>
    </main>
  );
}
