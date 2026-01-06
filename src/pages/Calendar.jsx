import PageWrapper from "../components/PageWrapper";
import { Calendar as CalendarIcon, Clock, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Calendar() {
  const events = [
    { id: 1, title: "Document Submission", date: "Jan 12, 2026", time: "10:00 AM", type: "Urgent" },
    { id: 2, title: "Verification Call", date: "Jan 15, 2026", time: "2:30 PM", type: "Regular" },
    { id: 3, title: "Final Approval", date: "Jan 20, 2026", time: "11:00 AM", type: "Review" },
  ];

  return (
    <PageWrapper className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">
            Upcoming Deadlines
          </h2>
          <p className="text-text-muted">Stay on top of your government applications</p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-5 py-3 bg-surface border border-white/10 rounded-xl hover:border-primary/50 text-white transition-all shadow-lg hover:shadow-primary/10"
        >
          <CalendarIcon className="w-4 h-4 text-primary" />
          Connect Google Calendar
        </motion.button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-primary/50 hover:to-primary/10 transition-all duration-300"
          >
            <div className="relative h-full p-6 bg-bg-secondary/90 backdrop-blur-xl rounded-xl border border-white/5 group-hover:border-transparent transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-blue-500/10 rounded-lg text-primary ring-1 ring-primary/20">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-text-muted border border-white/5">
                  {event.type}
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-primary transition-colors">
                {event.title}
              </h3>
              <p className="text-gray-400 mb-4">{event.date}</p>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <span className="text-sm text-text-muted/60">{event.time}</span>
                <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  );
}
