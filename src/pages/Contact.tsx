import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Twitter, Globe, Linkedin } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 pb-32">
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
             <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl">Get in <span className="text-gradient">Touch</span></h1>
                <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
                  Have questions about our AI tools or enterprise solutions? We'd love to hear from you.
                </p>
             </div>

             <div className="space-y-8">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@brainyai.com' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
                  { icon: MapPin, label: 'Office', value: 'Silicon Valley, CA' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-6 group">
                     <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center group-hover:premium-gradient transition-all">
                        <item.icon className="w-6 h-6 text-brand-blue group-hover:text-white transition-colors" />
                     </div>
                     <div>
                        <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">{item.label}</p>
                        <p className="text-xl font-medium">{item.value}</p>
                     </div>
                  </div>
                ))}
             </div>

             <div className="pt-12 border-t border-glass-border">
                <p className="text-sm text-gray-500 mb-6 uppercase tracking-widest font-bold">Follow Us</p>
                <div className="flex gap-4">
                   {[Twitter, Globe, Linkedin, MessageSquare].map((Icon, i) => (
                     <button key={i} className="w-12 h-12 rounded-xl glass-card flex items-center justify-center hover:text-brand-blue transition-colors">
                        <Icon className="w-5 h-5" />
                     </button>
                   ))}
                </div>
             </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-10 md:p-14 border-white/5 space-y-8"
          >
             <h2 className="text-3xl font-display">Send a Message</h2>
             <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-xs text-gray-400 uppercase tracking-widest font-bold ml-1">Full Name</label>
                      <input type="text" placeholder="John Doe" className="w-full bg-dark-bg/50 border border-glass-border rounded-2xl p-4 focus:outline-none focus:border-brand-blue" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs text-gray-400 uppercase tracking-widest font-bold ml-1">Email Address</label>
                      <input type="email" placeholder="john@example.com" className="w-full bg-dark-bg/50 border border-glass-border rounded-2xl p-4 focus:outline-none focus:border-brand-blue" />
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-xs text-gray-400 uppercase tracking-widest font-bold ml-1">Subject</label>
                   <select className="w-full bg-dark-bg/50 border border-glass-border rounded-2xl p-4 focus:outline-none focus:border-brand-blue appearance-none">
                      <option>General Inquiry</option>
                      <option>Pro Support</option>
                      <option>Enterprise</option>
                      <option>Urgent Issue</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-xs text-gray-400 uppercase tracking-widest font-bold ml-1">Message</label>
                   <textarea placeholder="Tell us how we can help..." className="w-full min-h-[150px] bg-dark-bg/50 border border-glass-border rounded-2xl p-4 focus:outline-none focus:border-brand-blue resize-none" />
                </div>
                <button type="submit" className="w-full btn-primary py-5 text-lg">
                  Send Message <Send className="w-5 h-5 ml-2" />
                </button>
             </form>
          </motion.div>
       </div>
    </div>
  );
};
