import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Brain, Github, Mail, Globe, Lock, User } from 'lucide-react';

export const Login = () => {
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
          <h1 className="text-4xl font-display">Welcome <span className="text-gradient">Back</span></h1>
          <p className="text-gray-400">Continue your learning journey with BrainyAI.</p>
        </div>

        <div className="glass-card p-8 md:p-10 border-white/5 space-y-6">
          <div className="space-y-4">
            <button className="w-full flex items-center justify-center gap-3 glass-card border-white/5 hover:bg-white/5 py-3 transition-colors">
              <Github className="w-5 h-5" />
              <span>Continue with Github</span>
            </button>
            <button className="w-full flex items-center justify-center gap-3 glass-card border-white/5 hover:bg-white/5 py-3 transition-colors">
              <Globe className="w-5 h-5 text-brand-blue" />
              <span>Continue with Google</span>
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-glass-border" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-dark-bg/50 backdrop-blur px-2 text-gray-500">Or continue with email</span></div>
          </div>

          <form className="space-y-4">
            <div className="space-y-1">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input type="email" placeholder="Email address" className="w-full bg-dark-bg/50 border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input type="password" placeholder="Password" className="w-full bg-dark-bg/50 border border-glass-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue" />
              </div>
            </div>
            <div className="flex justify-between text-xs px-1">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500 hover:text-gray-400">
                <input type="checkbox" className="rounded bg-dark-bg border-glass-border" />
                Remember me
              </label>
              <a href="#" className="text-brand-blue hover:underline">Forgot password?</a>
            </div>
            <button type="submit" className="w-full btn-primary py-4 mt-2">Log in</button>
          </form>

          <p className="text-center text-sm text-gray-500">
            Don't have an account? <Link to="/register" className="text-brand-blue hover:underline font-semibold">Sign up for free</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};
