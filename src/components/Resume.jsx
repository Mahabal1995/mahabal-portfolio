export default function Resume() {
  return (
    <section
      id="resume"
      className="min-h-screen bg-gray-900 text-white px-6 md:px-20 py-16 flex flex-col items-center justify-center"
    >
      <h2 className="text-4xl font-bold mb-8 text-center">Resume</h2>
      <p className="text-gray-300 text-center mb-8 max-w-2xl">
        You can download my full resume here to check out my work experience,
        skills, and achievements.
      </p>
      <a
        href="/resume.pdf" // Put your resume PDF in the public folder
        download
        className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-500 transition"
      >
        Download Resume
      </a>
    </section>
  );
}
