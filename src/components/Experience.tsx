import { motion } from 'framer-motion';
import { Calendar, ChevronRight, Trophy, Star, Shield, Map } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      type: 'education',
      role: 'B.Sc. in Physics',
      company: 'Palaniandavar College',
      period: '2017 – 2020',
      description: 'Level 1 Complete: Physics Foundation Acquired. CGPA: 6.6',
      xp: '+1000 XP',
      coins: 50,
      skills: ['Physics'],
      badge: 'Scholar'
    },
    {
      id: 2,
      type: 'education',
      role: 'M.Sc. in Physics',
      company: 'Govt Arts College',
      period: '2020 – 2022',
      description: 'Level 2 Complete: Mastered Analytics. CGPA: 7.7',
      xp: '+2000 XP',
      coins: 100,
      skills: ['Analytics', 'Research'],
      badge: 'Master'
    },
    {
      id: 3,
      type: 'work',
      role: 'Online Tutor',
      company: 'FOCUS EDUMATICS',
      period: '2022 - 2024',
      description: 'Mission: Knowledge Transfer. Trained global students effectively.',
      xp: '+3500 XP',
      coins: 300,
      skills: ['Instruction', 'Communication'],
      badge: 'Mentor'
    },
    {
      id: 4,
      type: 'work',
      role: 'Software Developer',
      company: 'Thiran360AI',
      period: 'Present',
      description: 'Current Level: Building the Future. React & Native Specialist.',
      xp: 'In Progress...',
      coins: 500,
      skills: ['React', 'React Native', 'API', 'Git'],
      badge: 'Developer'
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Game Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute left-[10%] top-[20%] w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute right-[10%] bottom-[20%] w-32 h-32 bg-secondary/30 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-yellow-500 font-bold tracking-widest uppercase mb-4">
            <Trophy size={16} /> Adventure Mode
          </div>
          <h2 className="text-4xl font-bold font-heading text-white">
            Career <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Run</span>
          </h2>
        </motion.div>

        <div className="relative max-w-2xl mx-auto">
          {/* Main "Temple Run" Path */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-4 bg-black/40 border-x-2 border-white/10 transform -translate-x-1/2 rounded-full overflow-hidden">
            {/* Path markings */}
            <div className="w-full h-full bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,255,255,0.1)_50%)] bg-[length:100%_40px] animate-none" />
          </div>

          <div className="space-y-24">
            {experiences.map((level, index) => (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
              >
                {/* Level Node (Center of Path) */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-20">
                  <div className={`w-12 h-12 rounded-xl rotate-45 border-4 flex items-center justify-center bg-background shadow-[0_0_20px_rgba(0,0,0,0.5)] ${index === experiences.length - 1
                      ? 'border-yellow-500 text-yellow-500 animate-pulse'
                      : 'border-primary text-primary'
                    }`}>
                    {index === experiences.length - 1 ? (
                      <Star size={20} className="-rotate-45 fill-current" />
                    ) : (
                      <span className="-rotate-45 font-bold font-mono">{index + 1}</span>
                    )}
                  </div>
                </div>

                {/* Content Card (Game HUD Style) */}
                <div className="flex-1 pl-20 md:pl-0">
                  <div className={`
                    relative p-6 bg-black/60 backdrop-blur-md border rounded-2xl overflow-hidden group
                    hover:border-yellow-500/50 transition-all duration-300 hover:scale-105
                    ${index % 2 === 0 ? 'md:text-left border-white/10' : 'md:text-right border-white/10'}
                  `}>
                    {/* "Coin" decoration */}
                    <div className={`absolute top-0 w-20 h-20 bg-gradient-to-br from-yellow-500/10 to-transparent -z-10 rounded-full blur-xl ${index % 2 === 0 ? '-right-10' : '-left-10'}`} />

                    <div className={`flex items-center gap-2 mb-2 text-yellow-400 font-mono text-xs ${index % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                      <Trophy size={14} />
                      <span>LEVEL {level.id} CLEARED</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2 md:inline-flex">
                      {level.role}
                      {index === experiences.length - 1 && <span className="inline-block w-2 h-2 bg-red-500 rounded-full animate-ping" />}
                    </h3>

                    <div className="text-primary font-medium mb-4 flex items-center gap-2 md:inline-flex">
                      <Map size={14} /> {level.company}
                    </div>

                    <div className="bg-white/5 rounded-lg p-3 mb-4 border border-white/5">
                      <p className="text-text-muted text-sm font-mono leading-relaxed">
                        {level.description}
                      </p>
                    </div>

                    {/* Stats / Loot */}
                    <div className={`flex items-center gap-4 ${index % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                      <div className="flex items-center gap-1 text-green-400 font-mono text-sm bg-green-500/10 px-2 py-1 rounded">
                        <span>+</span>
                        <span>{level.coins}</span>
                        <span className="text-[10px]">COINS</span>
                      </div>
                      <div className="flex items-center gap-1 text-blue-400 font-mono text-sm bg-blue-500/10 px-2 py-1 rounded">
                        <Shield size={12} />
                        <span>{level.badge}</span>
                      </div>
                      <div className="text-xs text-text-dim font-mono">
                        {level.period}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}

            {/* End of Path */}
            <div className="absolute left-8 md:left-1/2 bottom-[-50px] transform -translate-x-1/2 flex flex-col items-center gap-2 opactiy-50">
              <div className="w-2 h-2 bg-white/20 rounded-full" />
              <div className="w-2 h-2 bg-white/10 rounded-full" />
              <span className="text-[10px] text-white/30 font-mono">CONTINUE?</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;