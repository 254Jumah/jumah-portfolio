export default function Portfolio() {
  // Static Data for Projects
  const projects = [
    {
      id: 1,
      title: "Trademark Hospital management system",
      description:
        "This is a hospital management system that allows you to manage your hospital.",
      image: "/images/project1.png",
      link: "https://www.trademarkhms.com/",
    },
    {
      id: 2,
      title: "Agri-yetu E-commerce Platform",
      description:
        "A dynamic e-commerce app powered by React and MongoDB for farmers to use in management of their poultry and sell produce online.",
      image: "/images/project2.jpg",
      link: "https://agriyetu.com/joinus",
    },
    {
      id: 3,
      title: "Care Connect Rise ",
      description:
        "At CareConnect Rise (CCR), we believe that healing begins at home, driven by youth, and sustained by dignity, justice and care.",
      image: "/images/project3.jpg",
      link: "https://ccr-zeta.vercel.app/",
    },
  ];

  // Static Data for Academics
  const academics = [
    {
      id: 1,
      institution: "Laikipia University",
      degree: "Bachelor of Science in Computer Science",
      year: "2015 - 2020",
      description: "Focused on full-stack development and machine learning.",
    },
    {
      id: 2,
      institution: "Esalwa Boys High School",
      degree: "High School ",
      year: "2009 - 2013",
      description:
        "Scored B+, with distinctions in Mathematics, Physics, Chemistry, and Biology.",
    },
    {
      id: 3,
      institution: "Sinaga Primary School",
      degree: "Primary   School ",
      year: "2002 - 2009",
      description:
        "Primary education completed with foundational skills in literacy and numeracy.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900 bg-opacity-90 shadow-lg z-50">
        <div className="container mx-auto px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-500">My Portfolio</h1>
          <ul className="flex space-x-8 text-gray-300">
            <li>
              <a
                href="#about"
                className="hover:text-indigo-400 transition duration-300"
              >
                About Me
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-indigo-400 transition duration-300"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#academics"
                className="hover:text-indigo-400 transition duration-300"
              >
                Academics
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Header Section */}
      <header className="text-center py-16 mt-16">
        <h1 className="text-5xl font-extrabold text-indigo-500">
          My Portfolio
        </h1>
        <p className="text-gray-300 mt-4 text-lg">
          A journey through my skills, projects, and achievements.
        </p>
      </header>

      {/* About Me Section */}
      <section
        id="about"
        className="relative bg-gray-800 py-16 px-8 rounded-lg shadow-lg mb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-bold text-indigo-400 mb-4">
              About Me
            </h2>
            <p className="text-gray-300">
              I am a passionate and dedicated software developer with a strong
              background in Computer Science and hands-on training from ALX,
              where I sharpened my problem-solving and real-world development
              skills. I specialize in building modern, responsive, and
              user-friendly web applications, with a strong focus on clean
              design, performance, and functionality. Through my learning
              journey and practical projects, I have gained experience working
              with modern web technologies and frameworks, allowing me to turn
              ideas into reliable digital solutions. I enjoy solving complex
              problems, learning new technologies, and continuously improving my
              craft. My portfolio reflects my commitment to growth, innovation,
              and quality, showcasing projects that blend aesthetics with
              functionality. I am driven by curiosity, teamwork, and a desire to
              build systems that make a real impact.
            </p>
            <p className="text-gray-300 mt-4">
              My portfolio reflects my dedication to learning and pushing the
              boundaries of design and development.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="/images/tito.JPG" // Replace with your image path
              alt="My Profile"
              className="rounded-full w-48 h-48 object-cover border-4 border-indigo-500 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mb-16">
        <h2 className="text-4xl font-bold text-indigo-400 mb-8 text-center">
          Projects
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-700 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-100">
                  {project.title}
                </h3>
                <p className="text-gray-300 mt-2">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-indigo-500 hover:text-indigo-300 font-medium"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Academics Section */}
      <section id="academics">
        <h2 className="text-4xl font-bold text-indigo-400 mb-8 text-center">
          My Academics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {academics.map((academic) => (
            <div
              key={academic.id}
              className="bg-gray-700 rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-100">
                {academic.degree}
              </h3>
              <p className="text-indigo-400 font-medium mt-1">
                {academic.institution}
              </p>
              <p className="text-gray-400 mt-1">{academic.year}</p>
              <p className="text-gray-300 mt-4">{academic.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
