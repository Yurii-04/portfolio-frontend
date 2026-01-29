const AboutSection = () => {
  return (
    <section id='about' className='container mx-auto px-3'>
      <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
        <div className='space-y-5'>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">About me</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Hello! I'm a full-stack developer. My passion is
              turning complex problems into simple, beautiful, and intuitive solutions.
            </p>
            <p>
              Throughout my career, I have worked on a variety of projects,
              from startups to large enterprise applications.
              I specialize in building fast, accessible,
              and optimized web applications that users enjoy using.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies,
              contributing to open-source projects, and sharing knowledge with the developer community.
            </p>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm border border-border p-8 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="text-6xl lg:text-8xl">👨‍💻</div>
              <p className="text-muted-foreground font-mono">Building the web, one line at a time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;