const articles = [
  {
    title: "Understanding React Hooks",
    description: "A deep dive into React Hooks and how to use them effectively.",
    link: "#",
  },
  {
    title: "Tailwind CSS Tips",
    description: "Tips and tricks for building responsive UI quickly with Tailwind.",
    link: "#",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
      className="min-h-screen bg-gray-800 text-white px-6 md:px-20 py-16"
    >
      <h2 className="text-4xl font-bold mb-12 text-center">Blog & Articles</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {articles.map((article, index) => (
          <div
            key={index}
            className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transform transition cursor-pointer"
          >
            <h3 className="text-2xl font-semibold mb-2">{article.title}</h3>
            <p className="text-gray-300 mb-4">{article.description}</p>
            <a
              href={article.link}
              className="text-blue-500 hover:underline"
              target="_blank"
            >
              Read More
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
