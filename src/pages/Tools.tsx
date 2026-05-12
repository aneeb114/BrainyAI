import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, BookOpen, Code, Globe, Database, Cpu, Layers, Sparkles, 
  Search, ArrowRight, Download, Copy, Check, Upload, Trash2
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useDropzone } from 'react-dropzone';
import { generateStudyNotes, explainCode, summarizePDFText } from '../services/gemini';
import { cn } from '../lib/utils';

const tools = [
  { id: 'notes', name: 'AI Notes Generator', icon: FileText, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'pdf', name: 'PDF Summarizer', icon: BookOpen, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'code', name: 'Code Explainer', icon: Code, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'urdu', name: 'Urdu AI Teacher', icon: Globe, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 'sql', name: 'SQL Solver', icon: Database, color: 'text-blue-600', bg: 'bg-blue-600/10' },
  { id: 'dld', name: 'DLD Solver', icon: Cpu, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { id: 'java', name: 'Java Helper', icon: Layers, color: 'text-red-500', bg: 'bg-red-500/10' },
  { id: 'assign', name: 'Assignment Gen', icon: Sparkles, color: 'text-pink-500', bg: 'bg-pink-500/10' },
];

export const Tools = () => {
  const [activeTool, setActiveTool] = useState(tools[0].id);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const onDrop = (acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  } as any);

  const handleRun = async () => {
    if (!input && !file) return;
    setIsLoading(true);
    try {
      let res = '';
      if (activeTool === 'notes') res = await generateStudyNotes(input);
      else if (activeTool === 'code' || activeTool === 'java' || activeTool === 'sql') res = await explainCode(input, activeTool);
      else if (activeTool === 'pdf') res = await summarizePDFText("Demo PDF Content: " + (file?.name || 'Manual Content'));
      else if (activeTool === 'urdu') res = await generateStudyNotes(`Explan this in Urdu: ${input}`);
      else res = await generateStudyNotes(input);
      
      setOutput(res);
    } catch (e) {
      setOutput("Error communicating with AI. Please check your API key.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12 pb-32">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h1 className="text-4xl md:text-5xl mb-2">AI <span className="text-gradient">Power Tools</span></h1>
          <p className="text-gray-400">Select a specialized toolkit to start your project.</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search tools..." 
            className="w-full bg-glass-white border border-glass-border rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-brand-blue"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar Tools List */}
        <div className="lg:col-span-1 space-y-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => {
                setActiveTool(tool.id);
                setOutput('');
              }}
              className={cn(
                "w-full flex items-center gap-3 p-4 rounded-xl transition-all text-left group",
                activeTool === tool.id 
                  ? "glass-card border-brand-blue/30 bg-brand-blue/5" 
                  : "hover:bg-glass-white"
              )}
            >
              <div className={cn("p-2 rounded-lg transition-transform group-hover:scale-110", tool.bg, tool.color)}>
                <tool.icon className="w-5 h-5" />
              </div>
              <span className={cn("font-medium", activeTool === tool.id ? "text-white" : "text-gray-400")}>
                {tool.name}
              </span>
              {activeTool === tool.id && <motion.div layoutId="activeTool" className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-blue" />}
            </button>
          ))}
        </div>

        {/* Main Interface */}
        <div className="lg:col-span-3 space-y-8">
          <motion.div 
            key={activeTool}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8 border-white/5 space-y-6"
          >
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-xl", tools.find(t => t.id === activeTool)?.bg, tools.find(t => t.id === activeTool)?.color)}>
                    {(() => {
                        const Icon = tools.find(t => t.id === activeTool)?.icon || FileText;
                        return <Icon className="w-6 h-6" />;
                    })()}
                  </div>
                  <h2 className="text-2xl font-bold">{tools.find(t => t.id === activeTool)?.name}</h2>
               </div>
               <div className="flex gap-2">
                  <button className="p-2 glass-card hover:bg-glass-white/20 text-gray-400"><Download className="w-4 h-4" /></button>
                  <button className="p-2 glass-card hover:bg-glass-white/20 text-gray-400" onClick={() => {setInput(''); setOutput(''); setFile(null)}}><Trash2 className="w-4 h-4" /></button>
               </div>
            </div>

            <div className="space-y-4">
              {activeTool === 'pdf' ? (
                <div {...getRootProps()} className={cn(
                  "border-2 border-dashed rounded-2xl p-12 text-center transition-all cursor-pointer",
                  isDragActive ? "border-brand-blue bg-brand-blue/5" : "border-glass-border hover:border-brand-blue/50",
                  file ? "border-brand-blue/30 bg-brand-blue/5" : ""
                )}>
                  <input {...getInputProps()} />
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center">
                      <Upload className={cn("w-8 h-8 text-brand-blue", isDragActive && "animate-bounce")} />
                    </div>
                    {file ? (
                      <div className="space-y-1">
                        <p className="font-semibold text-white">{file.name}</p>
                        <p className="text-xs text-brand-blue">Click to replace</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <p className="font-semibold text-gray-300 text-lg">Drag & Drop PDF here</p>
                        <p className="text-sm text-gray-500">Only PDF files are supported for now</p>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <textarea 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={activeTool === 'code' ? 'Paste your code here...' : 'Enter your topic or question here...'}
                  className="w-full min-h-[200px] bg-dark-bg/50 border border-glass-border rounded-2xl p-6 focus:outline-none focus:border-brand-blue resize-none font-mono text-sm leading-relaxed"
                />
              )}

              <button 
                onClick={handleRun}
                disabled={isLoading || (!input && !file)}
                className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing with BrainyAI...
                  </div>
                ) : (
                  <>Generate Result <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </div>
          </motion.div>

          <AnimatePresence>
            {output && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="glass-card border-white/5 overflow-hidden"
              >
                <div className="bg-white/5 px-8 py-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-brand-blue" />
                    <span className="text-sm font-semibold uppercase tracking-wider">BrainyAI Response</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] text-gray-500">English + Urdu Summary Included</span>
                    <button 
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-brand-blue" /> : <Copy className="w-4 h-4" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div className="p-8 prose prose-invert prose-brand max-w-none prose-sm whitespace-pre-wrap leading-relaxed text-gray-300">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
