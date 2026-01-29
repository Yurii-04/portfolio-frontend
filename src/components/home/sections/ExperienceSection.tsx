import {Card} from "~/components/ui/card";

const experiences = [
  {
    id: 1,
    period: "2024 — Зараз",
    company: "Tech Innovations Inc.",
    position: "Senior Full-Stack Developer",
    description:
      "Керую командою розробників у створенні enterprise SaaS платформи. Впровадив microservices архітектуру, що покращило швидкодію на 40%.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: 2,
    period: "2022 — 2024",
    company: "Digital Solutions Co.",
    position: "Full-Stack Developer",
    description:
      "Розробляв e-commerce платформу з понад 100,000 активних користувачів. Оптимізував продуктивність та впровадив CI/CD процеси.",
    technologies: ["React", "Express", "MongoDB", "Docker", "Redis"],
  },
  {
    id: 3,
    period: "2020 — 2022",
    company: "StartUp Hub",
    position: "Frontend Developer",
    description: "Створював responsive веб-додатки для різних клієнтів. Фокусувався на UX/UI та доступності.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST API"],
  },
]

const ExperienceSection = () => {
  return (
    <section id='experience' className="py-8 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className='container mx-auto px-3'>
        <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-12 lg:mb-16">Work experience</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-3.5'>
          {experiences.map(experience => (
            <Card key={experience.id} className="p-6 lg:p-8 hover:border-primary/50 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="lg:w-48 shrink-0">
                  <p className="text-sm font-mono text-primary">{experience.period}</p>

                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-xl lg:text-2xl font-bold text-foreground">{experience.position}</h3>
                      <p className="text-muted-foreground">{experience.company}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{experience.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-md font-mono">
                        {tech}
                      </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;