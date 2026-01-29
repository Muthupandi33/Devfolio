import { motion } from 'framer-motion';
import { User, MapPin, Calendar, Award, BookOpen, Coffee } from 'lucide-react';
import profileImage from '../assets/profile.jpg';

const About = () => {
  const stats = [
    { icon: Award, label: 'Experience', value: '10+ Months' },
    { icon: BookOpen, label: 'Projects', value: '10+' },
    { icon: Coffee, label: 'Dedication', value: '100%' },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-medium tracking-wider uppercase">Introduction</span>
          <h2 className="text-4xl font-bold font-heading mt-2">About Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface mb-6 relative group">
                {/* Placeholder for Profile Image */}
                <div className="absolute inset-0 flex items-center justify-center bg-indigo-900/30 group-hover:bg-indigo-900/40 transition-colors">
                  <User size={64} className="text-white/50" />
                </div>
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Muthupandi M</h3>
                <p className="text-primary font-medium">React.js Developer</p>

                <div className="flex items-center justify-center gap-2 mt-4 text-text-muted text-sm">
                  <MapPin size={16} />
                  <span>Dindigul, India</span>
                </div>
              </div>
            </div>

            {/* Decor elements */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-primary/20 rounded-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-full h-full border-2 border-secondary/20 rounded-3xl -z-10" />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Creating user-friendly interfaces with <span className="text-primary">React.js</span>
            </h3>

            <p className="text-text-muted leading-relaxed mb-6">
              React.js Developer with 10 months of experience, having a strong base in web technologies and a genuine interest in creating user-friendly interfaces. Skilled in core React concepts such as components, hooks, state management, and routing.
            </p>

            <p className="text-text-muted leading-relaxed mb-8">
              Experienced in building responsive UI components and connecting applications with REST APIs through hands-on projects. A quick learner and team-oriented developer, looking to contribute to meaningful web applications in a collaborative work environment.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:bg-white/10 transition-colors">
                  <stat.icon className="w-6 h-6 text-secondary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-text-muted uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-2 rounded-lg mt-1">
                  <Calendar size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Frontend Development</h4>
                  <p className="text-text-muted text-sm mt-1">Specializing in building responsive and interactive web applications using React.js.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-2 rounded-lg mt-1">
                  <Award size={20} className="text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">Continuous Growth</h4>
                  <p className="text-text-muted text-sm mt-1">Committed to learning new technologies and improving code quality.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;