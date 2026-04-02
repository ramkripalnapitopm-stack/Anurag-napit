import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Star, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const PricingCard = ({ 
  tier, 
  price, 
  description, 
  features, 
  recommended, 
  icon: Icon 
}: { 
  tier: string, 
  price: string, 
  description: string, 
  features: string[], 
  recommended?: boolean,
  icon: any
}) => (
  <motion.div
    whileHover={{ y: -10 }}
    className={cn(
      "glass-card relative flex flex-col p-8 lg:p-10 transition-all duration-300",
      recommended ? "border-accent/50 bg-accent/5 shadow-2xl shadow-accent/10" : "border-white/10"
    )}
  >
    {recommended && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent rounded-full text-[10px] font-bold uppercase tracking-widest text-white shadow-lg shadow-accent/20">
        Most Popular
      </div>
    )}
    
    <div className="mb-8">
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
        recommended ? "bg-accent text-white" : "bg-white/5 text-slate-400"
      )}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-2xl font-display font-bold text-white mb-2">{tier}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>

    <div className="mb-8">
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-display font-bold text-white">{price}</span>
        {price !== "Free" && <span className="text-slate-500 text-sm">/month</span>}
      </div>
    </div>

    <div className="flex-grow space-y-4 mb-10">
      {features.map((feature, i) => (
        <div key={i} className="flex items-start gap-3">
          <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Check className="w-3 h-3 text-green-500" />
          </div>
          <span className="text-sm text-slate-300">{feature}</span>
        </div>
      ))}
    </div>

    <Link 
      to="/dashboard" 
      className={cn(
        "w-full py-4 rounded-xl font-bold text-sm transition-all duration-200 text-center",
        recommended 
          ? "bg-accent hover:bg-accent-hover text-white shadow-lg shadow-accent/20" 
          : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
      )}
    >
      {tier === "Starter" ? "Get Started" : "Upgrade Now"}
    </Link>
  </motion.div>
);

export const PricingPage = () => {
  return (
    <div className="pt-32 pb-24 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-accent/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl lg:text-6xl mb-6">Simple, Transparent <span className="gradient-text">Pricing</span></h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Choose the perfect plan for your creative needs. From individual creators to professional studios.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          <PricingCard
            tier="Starter"
            price="Free"
            description="Perfect for casual users and testing the waters."
            icon={Zap}
            features={[
              "10 free credits monthly",
              "Up to 2K upscaling",
              "Basic noise reduction",
              "Standard processing speed",
              "Community support"
            ]}
          />
          <PricingCard
            tier="Professional"
            price="$24"
            description="Ideal for photographers and digital artists."
            recommended
            icon={Star}
            features={[
              "500 credits monthly",
              "Up to 8K upscaling",
              "Advanced neural restoration",
              "Priority processing speed",
              "Batch processing (up to 20)",
              "Email support"
            ]}
          />
          <PricingCard
            tier="Business"
            price="$89"
            description="For studios and high-volume creative agencies."
            icon={Shield}
            features={[
              "Unlimited credits",
              "Custom AI model training",
              "API access",
              "Real-time collaboration",
              "Dedicated account manager",
              "24/7 priority support"
            ]}
          />
        </div>

        {/* FAQ Preview */}
        <div className="mt-32 glass-card p-12 text-center max-w-4xl mx-auto">
          <Sparkles className="w-10 h-10 text-accent mx-auto mb-6" />
          <h2 className="text-3xl mb-6">Need a custom solution?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            We offer enterprise-grade infrastructure and custom AI models for large-scale operations. Contact our sales team for a tailored quote.
          </p>
          <button className="btn-secondary px-10">Contact Sales</button>
        </div>
      </div>
    </div>
  );
};
