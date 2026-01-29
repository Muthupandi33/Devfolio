import { motion } from 'framer-motion';
import { ArrowRight, Download, Code2, Terminal, Database, Smartphone } from 'lucide-react';
import resume from '../assets/React_MuthupandiM.pdf';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-1/2 h-1/2 bg-gradient-to-b from-primary/10 to-transparent blur-3xl -z-10 transform translate-x-1/3" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium">
              Available for Hire
            </span>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold font-heading leading-tight mb-6">
            Crafting Digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-shine">
              Experiences
            </span>
          </h1>

          <p className="text-text-muted text-lg leading-relaxed mb-8 max-w-lg">
            I'm <span className="text-white font-semibold">Muthupandi</span>, a Full Stack Developer
            specializing in building exceptional digital products. I transform complex ideas into
            elegant solutions using Java Spring Boot and React Native.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-medium transition-colors shadow-lg shadow-primary/25 flex items-center gap-2"
            >
              View Work <ArrowRight size={18} />
            </a>
            <a
              href={resume}
              download="Muthupandi_Resume.pdf"
              className="px-8 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-colors flex items-center gap-2"
            >
              Download CV <Download size={18} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-1">3+</h3>
              <p className="text-text-muted text-sm">Years Exp</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-1">10+</h3>
              <p className="text-text-muted text-sm">Technologies</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <h3 className="text-3xl font-bold text-white mb-1">20+</h3>
              <p className="text-text-muted text-sm">Projects</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            {/* Animated Code Window */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 backdrop-blur-xl p-6 shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">1</span>
                  <span><span className="text-primary">class</span> <span className="text-yellow-300">Developer</span> {'{'}</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">2</span>
                  <span className="pl-4">skills: [<span className="text-green-400">'Java'</span>, <span className="text-green-400">'React'</span>],</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">3</span>
                  <span className="pl-4">passion: <span className="text-primary">true</span>,</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">4</span>
                  <span className="pl-4"><span className="text-primary">async</span> <span className="text-yellow-300">code</span>() {'{'}</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">5</span>
                  <span className="pl-8"><span className="text-primary">return</span> <span className="text-green-400">'Innovation'</span>;</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">6</span>
                  <span className="pl-4">{'}'}</span>
                </div>
                <div className="flex gap-4 text-text-muted">
                  <span className="w-6 text-right opacity-50">7</span>
                  <span>{'}'}</span>
                </div>
              </div>
            </motion.div>

            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -15, 0], x: [0, 5, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="absolute -top-6 -right-6 p-4 bg-surface border border-white/10 rounded-xl shadow-xl"
            >
              <Code2 className="text-primary w-8 h-8" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 15, 0], x: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-8 -left-4 p-4 bg-surface border border-white/10 rounded-xl shadow-xl"
            >
              <Database className="text-secondary w-8 h-8" />
            </motion.div>
            <motion.div
              animate={{ x: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, delay: 2 }}
              className="absolute top-1/2 -right-12 p-4 bg-surface border border-white/10 rounded-xl shadow-xl"
            >
              <Terminal className="text-accent-color w-8 h-8 text-yellow-500" />
            </motion.div>

          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-text-muted">
        {/* <span className="text-sm">Scroll Down</span> */}
      </div>
    </section>
  );
};

export default Hero;