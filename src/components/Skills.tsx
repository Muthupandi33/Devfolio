import { motion } from 'framer-motion';
import { Code2, Database, Layout, Smartphone, Server, GitBranch, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code2,
      color: 'text-blue-400',
      skills: [
        { name: 'Core Java', level: 85 },
        { name: 'SQL', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'J2EE', level: 75 },
      ],
    },
    {
      title: 'Web Technologies',
      icon: Layout,
      color: 'text-pink-400',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'React.js', level: 90 },
        { name: 'Responsive Design', level: 95 },
      ],
    },
    {
      title: 'Frameworks',
      icon: Server,
      color: 'text-green-400',
      skills: [
        { name: 'Spring Boot', level: 80 },
        { name: 'Spring', level: 75 },
        { name: 'Hibernate (JPA)', level: 75 },
        { name: 'React JS', level: 90 },
      ],
    },
    {
      title: 'Database & Tools',
      icon: Database,
      color: 'text-yellow-400',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'Oracle', level: 75 },
        { name: 'Git/GitHub', level: 85 },
        { name: 'Postman', level: 90 },
      ],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-20 bg-surface/30 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-wider uppercase">My Expertise</span>
          <h2 className="text-4xl font-bold font-heading mt-2">Technical Skills</h2>
          <p className="text-text-muted mt-4 max-w-2xl mx-auto">
            A comprehensive toolset for building robust applications, from backend logic to frontend experience.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={item}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-lg bg-white/5 ${category.color}`}>
                  <category.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-text-muted group-hover:text-white transition-colors">{skill.name}</span>
                      <span className="text-primary font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;