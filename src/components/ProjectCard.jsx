export default function ProjectCard({ title, description, image, tech, link }) {
  return (
    <div className="project-card">
      <img src={image} alt={`${title} screenshot`} />
      <h3>{title}</h3>
      <p>{description}</p>
      <p>
        <strong>Tech:</strong> {tech}
      </p>
      {link && (
        <a href={link} target="_blank">
          View Project
        </a>
      )}
    </div>
  );
}
