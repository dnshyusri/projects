import '../styles/Skills.css'

export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "Responsive Design"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "Python", "REST APIs"]
    },
    {
      category: "Tools & Others",
      skills: ["Git", "Docker", "Webpack", "npm", "VS Code"]
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="skill-category">
              <h3>{cat.category}</h3>
              <ul>
                {cat.skills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
