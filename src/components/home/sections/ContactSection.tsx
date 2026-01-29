import {Card} from "~/components/ui/card";
import ContactForm from "~/components/home/sections/contact/ContactForm";
import {Github, Linkedin, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id='contact' className='container mx-auto px-3'>
      <div className="space-y-4 mb-12 lg:mb-16 text-center">
        <h2 className="text-3xl lg:text-5xl font-bold text-foreground">Contact me</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Do you have a question or suggestion? I am always open to new opportunities and interesting projects.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <Card className='p-6 lg:p-8'>
          <ContactForm />
        </Card>
        <div className="space-y-6">
          <Card className="p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Email</h3>
                <a
                  href="mailto:yuriy.shpak.2017@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  yuriy.shpak.2017@gmail.com
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Location</h3>
                <p className="text-muted-foreground">Lviv, Ukraine</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-foreground">Socials</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="mailto:your@email.com"
                className="p-3 rounded-lg bg-muted hover:bg-primary/10 hover:text-primary transition-colors"
              >
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;