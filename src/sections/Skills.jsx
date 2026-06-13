import '../styles/Skills.css';

// Updated data array with your specific skills
const skillData = [
  { name: "CANVA", iconPath: "/skills/canva.jpg" },
  { name: "FIGMA", iconPath: "/skills/figma.png" },
  { name: "CAPCUT", iconPath: "/skills/capcut.jpg" },
  { name: "HTML", iconPath: "/skills/html.png" },
  { name: "CSS", iconPath: "/skills/css.png" },
  { name: "JAVASCRIPT", iconPath: "/skills/js.png" },
   { name: "REACT", iconPath: "/skills/react.png" },
    { name: "BOOTSTRAP", iconPath: "/skills/bootstrap.jpg" },
  { name: "AI TOOLS", iconPath: "/skills/ai.jpg" },

  { name: "MS OFFICE", iconPath: "/skills/msoffice.jpg" },
  
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section-simple">
      <div className="skills-container-simple">
        
        {/* Bordered Title */}
        <div className="skills-title-wrapper">
          <h2 className="skills-title">SKILLS</h2>
        </div>

        {/* 4-Column Grid */}
        <div className="skills-grid-simple">
          {skillData.map((skill, index) => (
            <div className="skill-item-simple" key={index}>
              <img src={skill.iconPath} alt={skill.name} className="skill-icon-simple" />
              <p className="skill-name-simple">{skill.name}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}