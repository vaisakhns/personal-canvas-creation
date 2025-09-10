import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Twitter, Github, Download, MapPin } from "lucide-react";
import profileImage from "@/assets/profile-avatar.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-primary"></div>
              <span className="text-xl font-bold text-foreground">Vaisakh ns</span>
            </div>
            <div className="flex space-x-4">
              <Button variant="nav" asChild>
                <a href="/">Resume</a>
              </Button>
              <Button variant="nav" asChild>
                <a href="/projects">Projects</a>
              </Button>
              <Button variant="nav" asChild>
                <a href="/contact">Contact</a>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-end order-2 lg:order-1">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-glow">
                  <img
                    src={profileImage}
                    alt="Developer Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-10"></div>
              </div>
            </div>

            {/* Content */}
            <div className="text-center lg:text-left order-1 lg:order-2">
              <h1 className="text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-in">
                Hello
              </h1>
              
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">A Bit About Me</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a passionate full-stack developer with expertise in modern web technologies. 
                  I love creating beautiful, functional applications that solve real-world problems 
                  and provide exceptional user experiences. With a keen eye for design and a strong 
                  foundation in development, I bring ideas to life through code.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <Button variant="hero" size="lg" asChild>
                  <a href="/contact" className="flex items-center space-x-2">
                    <Mail className="w-5 h-5" />
                    <span>Get In Touch</span>
                  </a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="#" className="flex items-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download Resume</span>
                  </a>
                </Button>
              </div>

              {/* Quick Navigation Circles */}
              <div className="flex space-x-6 justify-center lg:justify-start">
                <Button variant="nav" size="lg" className="w-16 h-16 rounded-full" asChild>
                  <a href="#" className="flex flex-col items-center">
                    <span className="text-sm font-medium">Resume</span>
                  </a>
                </Button>
                <Button variant="nav" size="lg" className="w-16 h-16 rounded-full" asChild>
                  <a href="/projects" className="flex flex-col items-center">
                    <span className="text-sm font-medium">Projects</span>
                  </a>
                </Button>
                <Button variant="nav" size="lg" className="w-16 h-16 rounded-full" asChild>
                  <a href="/contact" className="flex flex-col items-center">
                    <span className="text-sm font-medium">Contact</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-6 py-20 bg-card/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-12">Skills & Expertise</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["React", "TypeScript", "Node.js", "Python", "MongoDB", "PostgreSQL", "AWS", "Docker"].map((skill, index) => (
              <Card key={index} className="bg-card/60 backdrop-blur-sm border-border hover:shadow-soft transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <span className="text-lg font-semibold text-foreground">{skill}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {/* Phone */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Phone</h3>
                <p className="text-muted-foreground">+91-6282992380</p>
              </div>

              {/* Email */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Email</h3>
                <p className="text-muted-foreground">vaisakhns2017@gmail.com</p>
              </div>

              {/* Location */}
              <div className="flex flex-col items-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Location</h3>
                <p className="text-muted-foreground">Bangalore, India</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6 mt-8 pt-8 border-t border-border">
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="hover:text-primary transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="hover:text-primary transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="#" className="hover:text-primary transition-colors">
                  <Github className="w-6 h-6" />
                </a>
              </Button>
            </div>

            <div className="text-center mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                © 2024 Vaisakh ns Portfolio. Built with React & Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;