import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Car,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  Home,
  Plane,
  RefreshCw,
  Shield,
  ShieldAlert,
} from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { insuranceDomainData } from '../data/portfolioData';

const lobIcons = {
  'Motor Insurance': Car,
  'Health Insurance': Activity,
  'Travel Insurance': Plane,
  'Home/Property Insurance': Home,
  'Other Lines of Business (LOBs)': Shield,
};

export function InsuranceKnowledge() {
  return (
    <section id="insurance-domain" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Domain Expertise"
          title={insuranceDomainData.heading}
          subtitle={insuranceDomainData.subtitle}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* General Insurance LOBs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="gradient-border-card rounded-3xl p-6 sm:p-8 glass-card-hover"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/35 flex items-center justify-center text-[#22D3EE]">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                  General Insurance
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  Lines of Business (LOBs) Coverage
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {insuranceDomainData.generalInsuranceLOBs.map((lob) => {
                const Icon = lobIcons[lob] || Shield;
                return (
                  <div
                    key={lob}
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#080D1A]/75 border border-white/10 hover:border-[#22D3EE]/35 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#22D3EE] shrink-0" />
                    <span className="text-sm font-medium text-[#F8FAFC]">{lob}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Claims Knowledge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="gradient-border-card rounded-3xl p-6 sm:p-8 glass-card-hover"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/35 flex items-center justify-center text-[#C4B5FD]">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                  Claims &amp; Policy Servicing
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  End-to-End Operational Knowledge
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {insuranceDomainData.claimsKnowledge.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#080D1A]/75 border border-white/10 hover:border-[#8B5CF6]/40 transition-colors"
                >
                  {idx < 3 ? (
                    <ClipboardCheck className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                  ) : (
                    <RefreshCw className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  )}
                  <span className="text-sm font-medium text-[#F8FAFC]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visual Lifecycles */}
        <div className="space-y-6">
          {/* General Insurance Lifecycle */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-5 h-5 text-[#22D3EE]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                General Insurance Lifecycle
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
              {insuranceDomainData.generalLifecycle.map((stage, idx) => (
                <div key={stage.title} className="relative flex items-center gap-2">
                  <div className="w-full p-4 rounded-2xl bg-[#080D1A]/80 border border-white/10 hover:border-[#22D3EE]/40 transition-colors">
                    <span className="text-[11px] font-bold tracking-wider text-[#22D3EE]">
                      STEP {stage.step}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#F8FAFC]">{stage.title}</p>
                  </div>
                  {idx < insuranceDomainData.generalLifecycle.length - 1 && (
                    <ArrowRight className="hidden md:block w-4 h-4 text-[#94A3B8]/60 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Life Insurance Processes */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="glass-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <HeartHandshake className="w-5 h-5 text-[#8B5CF6]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                Life Insurance Processes
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {insuranceDomainData.lifeProcesses.map((stage) => (
                <div
                  key={stage.title}
                  className="p-4 rounded-2xl bg-[#080D1A]/80 border border-white/10 hover:border-[#8B5CF6]/45 transition-colors flex flex-col justify-between"
                >
                  <span className="text-[11px] font-bold tracking-wider text-[#A78BFA]">
                    STAGE {stage.step}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#F8FAFC]">{stage.title}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
