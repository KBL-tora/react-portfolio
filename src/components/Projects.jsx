import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "CMS Proposal",
      description: "A project to re-design a boutique shop for rebrand, updating their look and goals.",
      image: "/proposal.png",
      tech: "Css, HTML, Microsoft suites",
    },
    {
      title: "UX Foundation:Research",
      description: "A course of completion for user foundations.",
      image: "/UX.png",
      tech: "UX Research, User Expeience",
    },
    {
      title: "Vue & Node Authentication",
      description: "My completion of impleting the Vue & Node foundations from this course.",
      image: "/vue.png",
      tech: "Vue.js, Node.js, Digital Authentication",
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((p, index) => (
          <ProjectCard key={index} {...p} />
        ))}
      </div>
    </section>
  );
}
