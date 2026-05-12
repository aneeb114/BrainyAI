import { motion } from 'motion/react';
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react';

const posts = [
  {
    title: "Mastering SQL with BrainyAI: From SELECT to JOINs",
    excerpt: "Learn how to use our SQL Solver to master complex database queries in half the time.",
    image: "https://images.unsplash.com/photo-1544383335-51206d20f924?q=80&w=1000&auto=format&fit=crop",
    category: "Tutorials",
    author: "Brainy Team",
    date: "Oct 12, 2024"
  },
  {
    title: "Studying in Urdu: Bridging the Language Gap in Tech",
    excerpt: "Why we built the Urdu AI Teacher and how it's helping thousands of students.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop",
    category: "Community",
    author: "Zain Ali",
    date: "Oct 10, 2024"
  },
  {
    title: "Understanding Digital Logic Design (DLD)",
    excerpt: "A deep dive into gates, latches, and flip-flops with the help of AI visualizations.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop",
    category: "Engineering",
    author: "Professor AI",
    date: "Oct 08, 2024"
  },
  {
    title: "The Future of AI in Education",
    excerpt: "How tools like BrainyAI are redefining what it means to be a student in 2024.",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop",
    category: "Future",
    author: "CEO BrainyAI",
    date: "Oct 05, 2024"
  }
];

export const Blog = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-20 pb-32">
       <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-7xl">Explore the <span className="text-gradient">BrainyAI Blog</span></h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Latest insights, tutorials, and success stories from the world of AI-powered education.
          </p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
          {posts.map((post, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group cursor-pointer space-y-6"
            >
               <div className="aspect-[16/9] rounded-3xl overflow-hidden glass-card border-white/10 ring-1 ring-white/5 shadow-2xl">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
               </div>
               <div className="space-y-4 px-2">
                  <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    <span className="bg-brand-blue/10 px-3 py-1 rounded-full">{post.category}</span>
                    <span className="text-gray-500">{post.date}</span>
                  </div>
                  <h2 className="text-3xl font-display group-hover:text-brand-blue transition-colors leading-tight">{post.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{post.excerpt}</p>
                  <button className="flex items-center gap-2 text-sm font-bold group/btn">
                    Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
               </div>
            </motion.div>
          ))}
       </div>

       {/* Newsletter Section */}
       <div className="glass-card p-12 md:p-20 text-center space-y-8 relative overflow-hidden border-white/5 bg-white/[0.01]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-blue" />
          <h2 className="text-4xl">Never Miss an Update</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Get monthly study guides and AI tips delivered directly to your inbox.</p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
             <input type="email" placeholder="Enter your email" className="flex-1 bg-dark-bg border border-glass-border rounded-full px-6 py-4 focus:outline-none focus:border-brand-blue" />
             <button className="btn-primary px-8">Subscribe</button>
          </div>
       </div>
    </div>
  );
};
