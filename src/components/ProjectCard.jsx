/* ProjectCard.jsx */
const ProjectCard = ({
  title,
  description,
  tech,
  status,
  github,
  privateProject,
}) => {
  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transition-all duration-300">
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300 mb-3">{description}</p>

      <p className="text-sm text-purple-300 font-semibold mb-3">
        Tech: {tech}
      </p>

      <span
        className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
          status.includes("Confidential")
            ? "bg-red-500/20 text-red-300"
            : status.includes("In Development")
            ? "bg-yellow-500/20 text-yellow-300"
            : "bg-green-500/20 text-green-300"
        }`}
      >
        {status}
      </span>

      {/* Links */}
      <div>
        {github && (
          <a
            href={github}
            target="_blank"
            className="text-blue-300 underline mr-4 hover:text-blue-400"
          >
            GitHub
          </a>
        )}
        {privateProject && (
          <span className="text-gray-400 italic">(Private Repo)</span>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
