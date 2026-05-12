import { motion } from 'motion/react';
import { Brain, Sparkles, Zap, Shield, ChevronRight, Play, Cpu, Code, Database, BookOpen, Globe, FileText, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: "AI Notes Generator",
    desc: "Transforms any topic into organized, high-quality study notes instantly.",
    icon: FileText,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "PDF Summarizer",
    desc: "Upload heavy PDFs and get summaries, key points, and QAs in seconds.",
    icon: BookOpen,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Code Explainer",
    desc: "Understand complex code line by line. Supports Java, Python, C++, and more.",
    icon: Code,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Urdu AI Teacher",
    desc: "Translate difficult English concepts into easy-to-understand Urdu.",
    icon: Globe,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "SQL Solver",
    desc: "Master databases with instant SQL query solutions and explanations.",
    icon: Database,
    color: "from-blue-600 to-indigo-600"
  },
  {
    title: "DLD Solver",
    desc: "Solve Digital Logic Design problems and circuit logic errors easily.",
    icon: Cpu,
    color: "from-yellow-500 to-amber-500"
  },
  {
    title: "Java Helper",
    desc: "Debug Java questions and understand OOP concepts with AI assistance.",
    icon: Layers,
    color: "from-red-600 to-rose-600"
  },
  {
    title: "Assignment Generator",
    desc: "Get creative ideas and structures for your university assignments.",
    icon: Sparkles,
    color: "from-pink-600 to-purple-600"
  }
];

export const Home = () => {
  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Hero Section */}
      <section className="relative px-4 pt-12 md:pt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Left Side: Copy */}
          <div className="md:col-span-7 lg:col-span-6 text-left space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-2 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now supporting Urdu & DLD Problems
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-white"
            >
              Your Personal <br />
              <span className="text-gradient">AI Study Assistant</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg md:text-xl max-w-lg leading-relaxed"
            >
              Generate notes, summarize PDFs, solve programming problems, and learn smarter using our state-of-the-art AI engine designed for students.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-4"
            >
              <Link to="/tools" className="btn-primary w-full sm:w-auto text-lg py-4 px-10 group">
                Try AI Tools <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/dashboard" className="btn-secondary w-full sm:w-auto text-lg py-4 px-10">
                Upload PDF
              </Link>
            </motion.div>
          </div>

          {/* Right Side: Interactive Widget */}
          <div className="md:col-span-5 lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-full max-w-lg aspect-square bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-xl p-8 shadow-2xl relative group overflow-hidden"
            >
               {/* Decorative Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/40"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono ml-4 uppercase tracking-widest">AI Code Explainer • main.java</div>
              </div>

              <div className="font-mono text-sm leading-7 mb-6 text-slate-300">
                <div className="flex gap-4">
                  <span className="text-slate-600">01</span>
                  <span className="text-blue-400">public class</span> <span className="text-purple-400">BrainyApp</span> {'{'}
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">02</span>
                  <span className="ml-4 text-blue-400">public static void</span> <span className="text-emerald-400">main</span>(String[] args) {'{'}
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">03</span>
                  <span className="ml-8 text-slate-300">System.out.println(</span><span className="text-amber-200">"Learn Smarter"</span><span className="text-slate-300">);</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">04</span>
                  <span className="ml-4">{'}'}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-slate-600">05</span>
                  <span>{'}'}</span>
                </div>
              </div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5 mt-4"
              >
                <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4" />
                  BrainyAI Analysis
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  This Java class defines a simple entry point. I've detected that you could optimize your build path. Would you like a line-by-line breakdown in <span className="text-purple-400 font-bold">Urdu</span>?
                </p>
              </motion.div>

              {/* Floating Mini Stats */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-8 bg-slate-900 border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4 z-20"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                   <Shield className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Status Checks</div>
                  <div className="text-sm font-bold text-white">Logic Verified</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl">Powerful Features for <br /><span className="text-gradient">Every Student</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              From coding assignments to exam prep, BrainyAI has the perfect tool to help you succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative p-8 glass-card border-white/5 hover:border-brand-blue/30 transition-all cursor-pointer overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-3xl transition-opacity`} />
                
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <feature.icon className="text-white w-7 h-7" />
                </div>
                
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-4 py-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-display">Premium Plans</h2>
            <p className="text-gray-400">Choose the best plan for your academic journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
             {/* Free Plan */}
            <div className="p-8 glass-card border-white/5 flex flex-col gap-8">
              <div className="space-y-2">
                <h3 className="text-xl">Free Tier</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-gray-500">/mo</span>
                </div>
              </div>
              <ul className="flex-1 space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-blue" /> 10 AI Notes / Day</li>
                <li className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-blue" /> Basic PDF Summary</li>
                <li className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-brand-blue" /> Community Support</li>
              </ul>
              <button className="btn-secondary w-full">Start Free</button>
            </div>

            {/* Pro Plan */}
            <div className="p-8 glass-card border-brand-blue/50 ring-1 ring-brand-blue/30 relative flex flex-col gap-8 transform md:scale-110 bg-brand-blue/5">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full premium-gradient text-[10px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
              <div className="space-y-2">
                <h3 className="text-xl italic">Scholar Pro</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$12</span>
                  <span className="text-gray-500">/mo</span>
                </div>
              </div>
              <ul className="flex-1 space-y-4 text-sm text-gray-300">
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-brand-blue" /> Unlimited AI Notes</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-brand-blue" /> Advanced PDF Analysis</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-brand-blue" /> All Subject Solvers</li>
                <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-brand-blue" /> Priority Support</li>
              </ul>
              <button className="btn-primary w-full">Upgrade to Pro</button>
            </div>

            {/* Elite Plan */}
            <div className="p-8 glass-card border-white/5 flex flex-col gap-8">
              <div className="space-y-2">
                <h3 className="text-xl font-display">Elite Genius</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$29</span>
                  <span className="text-gray-500">/mo</span>
                </div>
              </div>
              <ul className="flex-1 space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-brand-purple" /> Everything in Pro</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-brand-purple" /> One-on-One AI Mentoring</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-brand-purple" /> API Access</li>
                <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-brand-purple" /> Custom Training</li>
              </ul>
              <button className="btn-secondary w-full">Go Elite</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 py-20 space-y-12">
        <h2 className="text-4xl text-center">Frequently Asked <span className="text-gradient">Questions</span></h2>
        <div className="space-y-4">
          {[
            { q: "How accurate is the Code Explainer?", a: "Our AI model is trained on billions of lines of high-quality code. It provides deep logic analysis and typically has a 95%+ accuracy rate for documentation." },
            { q: "Does BrainyAI support Urdu fully?", a: "Yes! BrainyAI is designed to bridge the language gap. You can get explanations for complex STEM concepts in Urdu with native-level fluency." },
            { q: "Can I cancel my subscription any time?", a: "Absolutely. We offer a no-questions-asked cancellation policy. Your premium features will remain active until the end of your billing cycle." }
          ].map((item, idx) => (
            <div key={idx} className="p-6 glass-card border-white/5 hover:border-white/10 transition-colors">
              <h4 className="text-lg font-semibold mb-2">{item.q}</h4>
              <p className="text-gray-500 text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-4 text-center">
        <div className="max-w-5xl mx-auto p-16 glass-card premium-gradient space-y-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] -mr-32 -mt-32" />
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 blur-[100px] -ml-32 -mb-32" />
           
           <h2 className="text-4xl md:text-5xl text-white">Ready to Boost Your Grades?</h2>
           <p className="text-white/80 max-w-xl mx-auto">Join over 50,000+ students and developers who use BrainyAI to master their subjects faster than ever before.</p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <Link to="/register" className="bg-white text-brand-blue px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform w-full sm:w-auto">Get Started Free</Link>
             <Link to="/contact" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-all w-full sm:w-auto">Contact Sales</Link>
           </div>
        </div>
      </section>
    </div>
  );
};
