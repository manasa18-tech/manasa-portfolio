import React from "react";
import { motion } from "framer-motion";

const Skills = () => {
  const skillsData = [
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "SQL", "C"],
    },
    {
      category: "Frontend Development",
      skills: [
        "React",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "Responsive Design",
      ],
    },
    {
      category: "Backend Development",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      category: "AI • Machine Learning • Tools",
      skills: [
        "Machine Learning",
        "Data Analytics",
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Figma",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-red-500 uppercase tracking-[8px] text-sm mb-3">
            Technical Skills
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            My <span className="text-red-500">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Technologies and tools I use to design, build, and deploy
            modern web applications.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillsData.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-red-500 transition-all duration-500"
            >
              <h3 className="text-2xl font-bold mb-8 text-red-500">
                {item.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {item.skills.map((skill, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="px-5 py-2 rounded-full bg-zinc-800 border border-zinc-700 hover:bg-red-500 hover:border-red-500 transition-all duration-300 cursor-pointer"
                  >
                    {skill}
                  </motion.div>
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