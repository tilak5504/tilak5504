import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";

export default function Paused() {
  return (
    <div className="min-h-screen bg-white text-black relative grid place-items-center px-6">
      <div className="fixed inset-0 grid-background opacity-40 pointer-events-none" />
      <motion.div
        className="relative text-center max-w-md"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-green-400 shadow-[0_0_40px_rgba(74,222,128,0.5)]" />
        <h1 className="text-4xl md:text-5xl font-bold mt-8">
          Back <span className="hero-name-highlight">soon</span>
        </h1>
        <p className="text-black/60 mt-4">My portfolio is getting a refresh. Meanwhile, I'm one message away.</p>
        <div className="flex justify-center gap-3 mt-8">
          <a href="https://www.linkedin.com/in/tilakpasupureddy/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 rounded-full border-2 border-black font-semibold hover:bg-green-400 transition-colors">
            <Linkedin className="w-5 h-5" /> LinkedIn
          </a>
          <a href="mailto:pasupureddytilak@gmail.com" className="flex items-center gap-2 px-5 py-3 rounded-full bg-black text-white font-semibold hover:bg-green-400 hover:text-black transition-colors">
            <Mail className="w-5 h-5" /> Email
          </a>
        </div>
      </motion.div>
    </div>
  );
}
