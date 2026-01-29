import {Code2, Database, Globe, Smartphone, Server, PenTool} from "lucide-react";
import {Card} from "~/components/ui/card";

const skillCategories = [
  {
    id: 1,
    icon: Code2,
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", 'Zustand', "React Query"],
  },
  {
    id: 2,
    icon: Server,
    title: "Backend",
    skills: ["Node.js", "Express", "NestJS", "REST API", "GraphQL", "WebSockets"],
  },
  {
    id: 3,
    icon: Database,
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase", "MySQL"],
  },
  {
    id: 4,
    icon: Globe,
    title: "DevOps",
    skills: ["Docker", "AWS", "Vercel", "GitHub Actions", "CI/CD", "Nginx"],
  },
  {
    id: 5,
    icon: Smartphone,
    title: "Mobile",
    skills: ["React Native", "Expo"],
  },
  {
    id: 6,
    icon: PenTool,
    title: "Tools",
    skills: ["Git", "Postman", "Figma", "Jest", "Testing Library"],
  },
]

const SkillsSection = () => {
  return (
    <section id='skills' className='py-8 px-4 sm:px-6 lg:px-8 bg-muted/30'>
      <div className='container mx-auto px-3 '>
        <div className="space-y-3 mb-10">
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground">Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Technologies and tools I work with.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map(category => {
            const Icon = category.icon
            return (
              <Card key={category.id} className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary"/>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;