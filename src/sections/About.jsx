import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Terminal } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { TechIcon } from '../components/TechIcon';
import { aboutData } from '../data/portfolioData';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Introduction"
          title={aboutData.heading}
          subtitle={aboutData.subtitle}
        />

        {/* Top Row: About Text Card + Developer Illustration Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-10">
          {/* About Text Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 gradient-border-card rounded-3xl p-7 sm:p-9 flex flex-col justify-center space-y-4"
          >
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#94A3B8] leading-relaxed first:text-[#F8FAFC] first:font-medium"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Developer Visual / Code Architecture Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#2563EB]/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-mono text-[#22D3EE]">developer_profile.py</span>
              </div>

              <pre className="mt-5 text-xs sm:text-[13px] leading-relaxed font-mono text-[#94A3B8] overflow-x-auto">
                <code>
                  <span className="text-[#8B5CF6]">class</span>{' '}
                  <span className="text-[#22D3EE]">FullStackDeveloper</span>:{'\n'}
                  {'  '}
                  <span className="text-[#8B5CF6]">def</span>{' '}
                  <span className="text-[#60A5FA]">__init__</span>(self):{'\n'}
                  {'    '}self.name = <span className="text-emerald-400">&quot;Dhanush Pandi R&quot;</span>
                  {'\n'}
                  {'    '}self.core = [<span className="text-emerald-400">&quot;Python&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;OOP&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;DSA&quot;</span>]{'\n'}
                  {'    '}self.backend = [<span className="text-emerald-400">&quot;Flask&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;Django&quot;</span>,{' '}
                  <span className="text-emerald-400">&quot;Node.js&quot;</span>]{'\n'}
                  {'    '}self.frontend = [<span className="text-emerald-400">&quot;React.js&quot;</span>]{'\n'}
                  {'    '}self.database = <span className="text-emerald-400">&quot;MySQL&quot;</span>
                  {'\n'}
                  {'    '}self.domain = <span className="text-emerald-400">&quot;Insurance&quot;</span>
                </code>
              </pre>
            </div>

            <div className="relative z-10 mt-6 grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
              <div className="p-3 rounded-xl bg-[#080D1A]/75 border border-white/8 text-center">
                <Terminal className="w-4 h-4 text-[#22D3EE] mx-auto mb-1" />
                <span className="text-[11px] text-[#94A3B8] block">REST APIs</span>
              </div>
              <div className="p-3 rounded-xl bg-[#080D1A]/75 border border-white/8 text-center">
                <Code2 className="w-4 h-4 text-[#8B5CF6] mx-auto mb-1" />
                <span className="text-[11px] text-[#94A3B8] block">Clean Code</span>
              </div>
              <div className="p-3 rounded-xl bg-[#080D1A]/75 border border-white/8 text-center">
                <Database className="w-4 h-4 text-[#2563EB] mx-auto mb-1" />
                <span className="text-[11px] text-[#94A3B8] block">MySQL DB</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {aboutData.highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col gap-3.5"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#2563EB]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center">
                {item.iconKey ? (
                  <TechIcon iconKey={item.iconKey} className="w-5 h-5" />
                ) : (
                  <Cpu className="w-5 h-5 text-[#22D3EE]" />
                )}
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-[#F8FAFC]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
