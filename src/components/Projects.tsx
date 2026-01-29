import { motion } from 'framer-motion';
import { Github, ExternalLink, Users, Smartphone, ShoppingBag, Database, Layout } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'POS (Point of Sale) Billing System',
      description: 'Developed the React.js frontend for a POS billing system, contributing to a 3.76% increase in company revenue. Created reusable React components and managed application state for billing, product management, and sales dashboards.',
      tags: ['React.js', 'State Management', 'Dashboard', 'UI Design'],
      links: {
        live: 'https://pos.thiran360ai.com/',
      },
      icon: Users,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      title: 'KOVAIS Booking App',
      description: 'Built a React Native real-time booking application supporting hotel, spa, gym, and barbershop services. Implemented modular navigation and REST API integrations for seamless booking and confirmation flows.',
      tags: ['React Native', 'JavaScript', 'REST APIs', 'Android Studio'],
      links: {
        live: null, // No link provided for this specific app in the resume block, but keeping structure
      },
      icon: Smartphone,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'QR-Based Customer Data Collection',
      description: 'Designed and implemented a customer data collection form using Google Sheets for structured data capture. Enabled QR-based access, simplifying digital form submission for customers.',
      tags: ['Google Sheets', 'Forms', 'QR Code', 'Data Collection'],
      links: {
        live: 'https://store.rubywellnesscenter.com/demo/',
      },
      icon: Database,
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Production Support & Enhancements',
      description: 'Supported live production applications by identifying and fixing frontend bugs. Implemented UI and functional updates based on client requirements.',
      tags: ['Debugging', 'UI Updates', 'Maintenance'],
      links: {
        live: 'https://ecom.thiran360ai.com/',
      },
      icon: Layout,
      color: 'from-green-500 to-teal-500',
    },
    {
      title: 'Own Live Web Applications',
      description: 'Designed and deployed live websites focused on performance and usability. Built lightweight e-commerce solutions and QR generator tools.',
      tags: ['React', 'E-commerce', 'Capacitor', 'Web Apps'],
      links: {
        live: 'https://js-luxe-aarnam.vercel.app/',
      },
      icon: ShoppingBag,
      color: 'from-pink-500 to-rose-500',
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-medium tracking-wider uppercase">Portfolio</span>
          <h2 className="text-4xl font-bold font-heading mt-2">Featured Projects</h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />

              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-6 flex items-start justify-between">
                  <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors`}>
                    <project.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex gap-3">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 text-text-muted hover:text-white transition-colors"
                      >
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-text-muted mb-6 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-text-light border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;