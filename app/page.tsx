'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  ShieldCheck, 
  Check, 
  ArrowRight, 
  Globe, 
  Building2, 
  User as UserIcon,
  Crown
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useDashboardStore } from '@/lib/store';
import Button from '@/components/ui/Button';

type Segment = 'Individual' | 'Enterprise' | 'Government';

export default function PricingPage() {
  const [segment, setSegment] = useState<Segment>('Individual');
  const router = useRouter();
  const { setSelectedPlan, setDashboardMode } = useDashboardStore();

  const handleSelectPlan = (plan: Segment) => {
    setSelectedPlan(plan);
    setDashboardMode(plan === 'Government' ? 'government' : 'standard');
    router.push('/dashboard');
  };

  const pricingData = {
    Individual: [
      { 
        name: 'Starter', 
        price: '₹999', 
        features: ['1 Admin Seat', '3 Accounts Connected', '10,000 Scans/mo', 'Basic Fraud Alerts', 'Email Support'],
        icon: Zap 
      },
      { 
        name: 'Pro', 
        price: '₹2,999', 
        features: ['3 Seats', '10 Accounts Connected', '50,000 Scans/mo', 'Deepfake Image Scanning', 'Priority Support'],
        icon: Shield,
        popular: true 
      },
      { 
        name: 'Elite', 
        price: '₹5,999', 
        features: ['10 Seats', 'Unlimited Accounts', '200,000 Scans/mo', 'Brand Safety Manager', '24/7 Support'],
        icon: Crown 
      },
    ],
    Enterprise: [
      { 
        name: 'Business', 
        price: '₹14,999', 
        features: ['20 Seats', 'SSO & IAM Integration', 'Unlimited Scans', 'API Access', 'Account Manager'],
        icon: Building2 
      },
      { 
        name: 'Corporate', 
        price: '₹49,999', 
        features: ['100 Seats', 'Custom Model Training', 'Legal Compliance Suite', 'On-premise Options', '24/7 Dedicated Support'],
        icon: Globe,
        popular: true 
      },
      { 
        name: 'Global', 
        price: 'Custom', 
        features: ['Unlimited Scale', 'Multi-tenant Support', 'SLA Guarantees', 'Intelligence Feed', 'White Labeling'],
        icon: ShieldCheck 
      },
    ],
    Government: [
      { 
        name: 'Agency', 
        price: 'Contact Us', 
        features: ['National Command Access', 'Encrypted Evidence Locker', 'Audit Trail Integrity', 'Cross-agency Sync', 'Standard AI Models'],
        icon: ShieldCheck 
      },
      { 
        name: 'Defense', 
        price: 'Contact Us', 
        features: ['Air-gapped Deployment', 'Military Grade Encryption', 'Custom Threat Library', 'Real-time Crisis Control', 'L3 Authority Level'],
        icon: Crown,
        popular: true 
      },
      { 
        name: 'National', 
        price: 'Contact Us', 
        features: ['Full Sovereignty Stack', 'Infrastructure Hardening', 'Citizen Safety Shield', '24/7 Command Center', 'Unlimited Scans'],
        icon: Shield 
      },
    ],
  };

  return (
    <div className="min-h-screen bg-bg-section font-sans selection:bg-accent/20">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-high/5 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-display font-bold text-text-head mb-6 tracking-tight"
          >
            Plans & pricing
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-muted max-w-2xl mx-auto leading-relaxed"
          >
            Pick your segment and tier, then continue to a dashboard scoped to that plan — Enterprise for business, Government for agencies, Individual for creators and personal safety.
          </motion.p>
        </div>

        {/* Segmented Control */}
        <div className="flex justify-center mb-16">
          <div className="bg-white p-1 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-1">
            {(['Individual', 'Enterprise', 'Government'] as Segment[]).map((seg) => (
              <button
                key={seg}
                onClick={() => setSegment(seg)}
                className={`relative px-8 py-2 rounded-xl text-sm font-bold transition-all ${
                  segment === seg ? 'text-white' : 'text-text-muted hover:text-text-head'
                }`}
              >
                {segment === seg && (
                  <motion.div 
                    layoutId="segment-pill"
                    className="absolute inset-0 bg-navy rounded-xl"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {seg === 'Individual' && <UserIcon className="w-4 h-4" />}
                  {seg === 'Enterprise' && <Building2 className="w-4 h-4" />}
                  {seg === 'Government' && <Globe className="w-4 h-4" />}
                  {seg}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {pricingData[segment].map((plan, i) => (
              <motion.div
                key={`${segment}-${plan.name}`}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ delay: i * 0.1 }}
                className={`relative bg-white rounded-3xl border p-8 flex flex-col shadow-xl hover:shadow-2xl transition-all duration-500 group h-full ${
                  plan.popular ? 'border-accent shadow-accent/5 ring-1 ring-accent/20' : 'border-slate-100'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg z-20">
                    Most Popular
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h3 className="text-xl font-display font-bold text-text-head mb-1">{plan.name}</h3>
                    <p className="text-xs text-text-muted">Targeted moderation suite</p>
                  </div>
                  <div className={`p-3 rounded-2xl ${plan.popular ? 'bg-accent/10 text-accent' : 'bg-slate-50 text-slate-400'} group-hover:scale-110 transition-transform`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold text-navy">{plan.price}</span>
                    {plan.price.startsWith('₹') && <span className="text-text-muted font-bold text-sm">/mo</span>}
                  </div>
                </div>

                <div className="flex-1 space-y-4 mb-10">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="p-0.5 bg-low/10 rounded-full text-low">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm text-text-body font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto">
                  <Button 
                    variant={plan.popular ? 'primary' : 'ghost'} 
                    size="lg" 
                    className={`w-full py-4 text-sm font-bold tracking-tight rounded-2xl border-slate-200 ${
                      plan.popular ? 'shadow-lg shadow-accent/20' : 'hover:bg-slate-50'
                    }`}
                    onClick={() => handleSelectPlan(segment)}
                  >
                    Get Started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-20 text-center text-xs text-text-muted font-medium">
          Need a custom solution? <a href="#" className="text-accent hover:underline">Talk with Us</a>
        </p>
      </main>
    </div>
  );
}
