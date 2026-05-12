import { Link } from 'react-router-dom';
import { Brain, Twitter, Github, Linkedin, Send } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative z-10 bg-dark-bg/50 border-t border-glass-border pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 premium-gradient rounded flex items-center justify-center">
              <Brain className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold">BrainyAI</span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            The next generation AI study assistant. Learn faster, solve better, and scale your education with BrainyAI.
          </p>
          <div className="flex items-center gap-4">
            <Twitter className="w-5 h-5 text-gray-400 hover:text-brand-blue cursor-pointer transition-colors" />
            <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            <Linkedin className="w-5 h-5 text-gray-400 hover:text-brand-blue cursor-pointer transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6">Product</h4>
          <ul className="flex flex-col gap-4 text-sm text-gray-400">
            <li className="hover:text-brand-blue cursor-pointer transition-colors">AI Features</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Integrations</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Pricing</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Enterprise</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6">Support</h4>
          <ul className="flex flex-col gap-4 text-sm text-gray-400">
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Documentation</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Help Center</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Community</li>
            <li className="hover:text-brand-blue cursor-pointer transition-colors">Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-6">Stay Updated</h4>
          <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest AI study tips.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Email address"
              className="w-full bg-glass-white border border-glass-border rounded-full py-3 px-5 text-sm focus:outline-none focus:border-brand-blue transition-colors"
            />
            <button className="absolute right-2 top-2 p-1.5 rounded-full premium-gradient">
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-20 pt-8 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2024 BrainyAI. All rights reserved.</p>
        <div className="flex gap-8">
          <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
          <span className="hover:text-gray-300 cursor-pointer">Cookie Settings</span>
        </div>
      </div>
    </footer>
  );
};
