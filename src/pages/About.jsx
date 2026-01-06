import PageWrapper from "../components/PageWrapper";
import { motion } from "framer-motion";
import { Bot, FileText, Globe, Code2 } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "Vertex AI",
      desc: "Natural language understanding powered by Google's state-of-the-art models."
    },
    {
      icon: <FileText className="w-8 h-8 text-purple-400" />,
      title: "Document AI",
      desc: "Automated processing of identity documents and forms with high accuracy."
    },
    {
      icon: <Code2 className="w-8 h-8 text-emerald-400" />,
      title: "Modern Stack",
      desc: "Built with React, Tailwind, and Motion for a fluid, responsive experience."
    }
  ];

  return (
    <PageWrapper className="p-6 max-w-6xl mx-auto">
      <div className="text-center mb-20 mt-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold mb-6"
        >
          About <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">Jankalyan</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed"
        >
          Simplifying government interactions through intelligent conversation.
          We believe technology should be a bridge, not a barrier.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="group p-8 rounded-3xl bg-surface/50 backdrop-blur-sm border border-white/5 hover:border-primary/20 hover:bg-surface transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              {card.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">{card.title}</h3>
            <p className="text-text-muted leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Privacy & Safety Statement */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 mb-12 p-8 rounded-3xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-white/5 backdrop-blur-sm"
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4 text-white">Your Privacy Matters</h2>
          <p className="text-text-muted mb-6">
            This platform is safe, read-only, and designed with your security in mind.
            We do not store, save, or track any personal data. Your interactions are private and transient.
          </p>
          <div className="flex justify-center gap-4 text-sm text-sky-400/80 uppercase tracking-wider font-semibold">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Secure
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Private
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              Transient
            </span>
          </div>
        </div>
      </motion.div>
    </PageWrapper>
  );
}
