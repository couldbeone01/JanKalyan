import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import { ArrowRight, ShieldCheck, Zap, Globe } from "lucide-react";

export default function Home() {
  return (
    <PageWrapper className="relative flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl z-10 flex-1 flex flex-col justify-center"
      >
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
          <span className="bg-gradient-to-b from-white to-blue-100 bg-clip-text text-transparent">
            Speak Freely.
          </span>
          <br />
          <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
            Be Heard.
          </span>
        </h1>

        <p className="text-xl text-text-muted max-w-2xl mx-auto mb-12 leading-relaxed">
          The modern bridge between citizens and services.
          From Words to Action—Seamless Communication, Instantly
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link to="/discover">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300"
            >
              Start Speaking
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </Link>

          <Link to="/about">
            <button className="px-8 py-4 rounded-full font-semibold text-lg text-text-muted hover:text-white border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all">
              Learn More
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Feature Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-20 flex flex-wrap justify-center gap-6"
      >
        {[
          { icon: ShieldCheck, text: "Secure" },
          { icon: Zap, text: "Instant" },
          { icon: Globe, text: "Accessible" }
        ].map(({ icon: Icon, text }, i) => (
          <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-sm text-sm text-text-muted">
            <Icon className="w-4 h-4 text-primary" />
            {text}
          </div>
        ))}
      </motion.div>

      {/* Footer */}
      <footer className="w-full py-6 mt-auto text-center border-t border-white/5 bg-transparent relative z-10">
        <p className="text-sm text-text-muted font-medium tracking-wide">
          © 2026 JanKalyan AI. All rights reserved.
        </p>
      </footer>
    </PageWrapper>
  );
}
