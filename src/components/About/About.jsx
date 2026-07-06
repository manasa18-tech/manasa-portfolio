function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white flex items-center justify-center px-8 py-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        {/* Heading */}
        <h2 className="text-5xl font-bold text-center mb-20">
          About <span className="text-red-500">Me</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Side */}
          <div className="flex justify-center">
            <img
              src="/images/profile.png"
              alt="Profile"
              className="w-80 h-80 object-cover rounded-3xl border-4 border-red-500 shadow-[0_0_30px_rgba(255,0,0,0.4)]"
            />
          </div>

          {/* Right Side */}
          <div>

            <h3 className="text-4xl font-bold mb-6">
              Front-End Developer & UI/UX Enthusiast
            </h3>

            <p className="text-gray-300 text-lg leading-8 mb-8">
              I'm a passionate Front-End Developer dedicated to building
              modern, responsive, and user-friendly web applications. I enjoy
              creating clean UI designs and transforming ideas into engaging
              digital experiences.
            </p>

            {/* Personal Info */}
            <div className="grid grid-cols-2 gap-6 mb-10">

              <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                <h4 className="text-red-500 font-semibold mb-2">Name</h4>
                <p>Manasa</p>
              </div>

              <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                <h4 className="text-red-500 font-semibold mb-2">Education</h4>
                <p>B.Tech - IT</p>
              </div>

              <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                <h4 className="text-red-500 font-semibold mb-2">Location</h4>
                <p>Hyderabad, India</p>
              </div>

              <div className="bg-zinc-900 rounded-xl p-5 border border-zinc-800">
                <h4 className="text-red-500 font-semibold mb-2">Experience</h4>
                <p>Front-End Projects</p>
              </div>

            </div>

            <div className="mt-8">
  <a
    href="/resume/resume.pdf"
    download
    className="inline-flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-full transition duration-300 shadow-lg hover:scale-105"
  >
    📄 Download Resume
  </a>
</div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;