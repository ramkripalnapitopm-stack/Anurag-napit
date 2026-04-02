import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Shield, Image as ImageIcon, ArrowRight, Play, CheckCircle2, Star, Layers, Cpu, Maximize } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { cn } from '../lib/utils';

import { ImageGallery } from '../components/ImageGallery';

const FeatureCard = ({ icon: Icon, title, description, className }: { icon: any, title: string, description: string, className?: string }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={cn("glass-card group", className)}
  >
    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
      <Icon className="text-accent w-6 h-6" />
    </div>
    <h3 className="text-xl font-display font-bold mb-3 text-white">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

export const LandingPage = () => {
  return (
    <div className="pt-24 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full -z-10" />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-8">
              <Sparkles className="w-3 h-3" />
              Next-Gen AI Upscaling
            </div>
            <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 text-white">
              Transform Pixels into <span className="gradient-text">Masterpieces</span>
            </h1>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-xl">
              Chitrakar AI uses state-of-the-art neural networks to upscale, enhance, and restore your images with breathtaking clarity. Proudly built in India for the world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-2 text-lg px-8">
                Start Creating
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="btn-secondary flex items-center justify-center gap-2 text-lg px-8">
                <Play className="w-5 h-5 fill-current" />
                Watch Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1 text-yellow-500 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-slate-400"><span className="text-white font-bold">10k+</span> creators trust Chitrakar</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-blue-500/20 blur-2xl rounded-[2rem] -z-10" />
            <BeforeAfterSlider
              beforeImage="https://picsum.photos/seed/nature-low/1200/800?blur=4"
              afterImage="https://picsum.photos/seed/nature-low/1200/800"
              className="shadow-2xl shadow-black/50 aspect-[4/3]"
            />
            
            {/* Floating Stats */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glass p-4 flex items-center gap-4 shadow-xl"
            >
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Zap className="text-green-500 w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Processing Speed</p>
                <p className="text-lg font-display font-bold text-white">0.4s / Image</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl mb-6">The Alchemist's <span className="gradient-text">Toolkit</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Everything you need to transform your visual content with the power of advanced artificial intelligence.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={Maximize}
            title="8K Upscaling"
            description="Upscale images up to 8x their original resolution without losing a single detail or introducing artifacts."
            className="md:col-span-2"
          />
          <FeatureCard
            icon={Layers}
            title="Texture Recovery"
            description="Intelligently reconstruct skin textures, hair, and fabric patterns that were lost in compression."
          />
          <FeatureCard
            icon={Shield}
            title="Noise Reduction"
            description="Remove ISO noise and digital grain while preserving sharp edges and vibrant colors."
          />
          <FeatureCard
            icon={Cpu}
            title="Neural Restoration"
            description="Breathe life into old, scanned photographs by fixing scratches, tears, and color fading automatically."
            className="md:col-span-2"
          />
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-20">
          <h2 className="text-3xl lg:text-5xl mb-6">Built with <span className="gradient-text">Chitrakar</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Explore high-quality enhancements created by our community. Hover to preview, click to enlarge.</p>
        </div>
        
        <ImageGallery />
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="glass-card relative overflow-hidden p-12 lg:p-20 text-center">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-accent/10 via-transparent to-blue-500/10 -z-10" />
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl mb-8">Ready to <span className="gradient-text">Create?</span></h2>
            <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
              Join thousands of photographers, designers, and creators who are already using Chitrakar AI to perfect their work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="btn-primary text-lg px-10">Get Started Free</Link>
              <Link to="/pricing" className="btn-secondary text-lg px-10">View Pricing</Link>
            </div>
            <div className="mt-12 flex items-center justify-center gap-8 text-slate-500 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                10 free credits monthly
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
