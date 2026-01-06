export default function Footer() {
  return (
    <footer className="bg-card border-t border-gray-800 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-400">

        {/* Brand */}
        <div>
          <h2 className="text-lg font-semibold text-primary mb-2">
            JanKalyan
          </h2>
          <p>
            Bridging the gap between citizens and government benefits through
            AI-powered conversational intelligence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-gray-200 font-medium mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>Discover Schemes</li>
            <li>All Schemes</li>
            <li>Deadlines</li>
            <li>About Us</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-gray-200 font-medium mb-3">Resources</h3>
          <ul className="space-y-2">
            <li>Help Center</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-800">
        © {new Date().getFullYear()} JanKalyan AI. Made with ❤️ for India.
      </div>
    </footer>
  );
}
