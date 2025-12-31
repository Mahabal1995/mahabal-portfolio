import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full bg-gray-900 text-white py-20 px-6 flex flex-col items-center"
    >
      <h2 className="text-4xl font-bold mb-4 text-center">
        Let's Connect
      </h2>
      <p className="text-gray-300 text-center max-w-xl mb-8">
        I'm open to freelance work, remote job opportunities, and collaborations.
        Feel free to reach out to me directly or connect on LinkedIn!
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="mailto:mahabalshrivatsa95@gmail.com"
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition"
        >
          📩 Email Me
        </a>

        <a
          href="https://linkedin.com/in/mahabal-shrivatsa-ba93b6179"
          target="_blank"
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-medium transition"
        >
          🔗 LinkedIn Profile
        </a>

        <a
          href="https://github.com/Mahabal1995"
          target="_blank"
          className="bg-gray-700 hover:bg-gray-800 px-6 py-3 rounded-lg font-medium transition"
        >
          🐙 GitHub Profile
        </a>
      </div>
    </section>
  );
};

export default Contact;
