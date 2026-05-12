import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Brain, Mail, Lock, User, ShieldCheck } from 'lucide-react';

export const Register = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md space-y-8"
      >
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 mx-auto">
            <div className="w-12 h-12 premium-gradient rounded-xl flex items-center justify-center shadow-lg">
              <Brain className="text-white w-7 h-7" />
            </div>
          </Link>
          <h1 className="text-4xl font-display">Create <span className="text-gradient">Account</span></h1>
          <p className="text-gray-400">Join BrainyAI today and start learning smarter.</p>
        </div>

        <div className="glass-card p-8 md:p-10 border-white/5 space-y-6">
          <form className="space-y-4">
            <div className="space-y-1">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input type="text" placeholder="Full Name" className="w-full bg-dark-bg/50 border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input type="email" placeholder="Email address" className="w-full bg-dark-bg/50 border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input type="password" placeholder="Create Password" className="w-full bg-dark-bg/50 border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue" />
              </div>
            </div>

            <div className="space-y-4 pt-4">
               <div className="flex items-start gap-3 p-4 rounded-2xl bg-brand-blue/5 border border-brand-blue/10">
                  <ShieldCheck className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    By joining, you agree to our <span className="text-brand-blue underline">Terms of Service</span> and <span className="text-brand-blue underline">Privacy Policy</span>. We handle your data according to world-class security standards.
                  </p>
               </div>
               <button type="submit" className="w-full btn-primary py-4">Create Account</button>
            </div>
          </form>

          <p className="text-center text-sm text-gray-500">
            Already have an account? <Link to="/login" className="text-brand-blue hover:underline font-semibold">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
