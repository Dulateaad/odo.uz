import Image from 'next/image';
import Link from 'next/link';
import {
  Briefcase,
  Users,
  PenSquare,
  ArrowRight,
  Code,
  Megaphone,
  Palette,
  Quote,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { ContactForm } from '@/components/landing/contact-form';

function HeroSection() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <section id="home" className="relative h-[calc(100vh-5rem)] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container px-4 md:px-6">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Innovate. Grow. Succeed.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200 md:text-xl">
            ODO.UZ is your dedicated partner in navigating the digital landscape. We deliver excellence and drive results.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#contact">Request a Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
              <Link href="#services">Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about');

  return (
    <section id="about" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto grid items-center gap-8 px-4 md:grid-cols-2 md:gap-16 md:px-6">
        <div className="flex flex-col gap-4">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About ODO.UZ</h2>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Founded with a passion for innovation, ODO.UZ has been committed to helping businesses thrive in the digital age. Our mission is to provide cutting-edge solutions that are not only effective but also tailored to the unique needs of each client.
          </p>
          <p className="text-muted-foreground md:text-xl/relaxed">
            Our values—integrity, excellence, and partnership—are at the core of everything we do. We believe in building long-lasting relationships based on trust and mutual success.
          </p>
          <Button asChild className="mt-4 w-fit">
            <Link href="#team">Meet Our Team <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="relative h-80 w-full overflow-hidden rounded-lg shadow-lg">
          {aboutImage && (
            <Image
              src={aboutImage.imageUrl}
              alt={aboutImage.description}
              fill
              className="object-cover"
              data-ai-hint={aboutImage.imageHint}
            />
          )}
        </div>
      </div>
    </section>
  );
}

const services = [
  { icon: Code, title: "Web Development", description: "Crafting responsive, high-performance websites that captivate your audience." },
  { icon: Palette, title: "UI/UX Design", description: "Designing intuitive and beautiful user interfaces that provide a seamless user experience." },
  { icon: Megaphone, title: "Digital Marketing", description: "Boosting your online presence and driving growth with data-driven marketing strategies." },
  { icon: Briefcase, title: "Business Consulting", description: "Providing expert advice to optimize your operations and business strategy for success." },
];

function ServicesSection() {
  return (
    <section id="services" className="w-full bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Services</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            We offer a comprehensive suite of services to empower your business.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <CardHeader className="items-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4 text-primary">
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const teamMembers = [
  { name: "Jane Doe", role: "CEO & Founder", imageId: "team-member-1" },
  { name: "John Smith", role: "CTO", imageId: "team-member-2" },
  { name: "Emily White", role: "Lead Designer", imageId: "team-member-3" },
  { name: "Michael Brown", role: "Marketing Director", imageId: "team-member-4" },
];

function TeamSection() {
  return (
    <section id="team" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Meet Our Experts</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            The talented individuals driving our success and yours.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => {
            const memberImage = PlaceHolderImages.find((img) => img.id === member.imageId);
            return (
              <Card key={member.name} className="overflow-hidden text-center">
                <CardContent className="p-0">
                  <div className="relative h-64 w-full">
                    {memberImage && (
                      <Image
                        src={memberImage.imageUrl}
                        alt={`Portrait of ${member.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={memberImage.imageHint}
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-headline text-xl font-bold">{member.name}</h3>
                    <p className="text-primary">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Client A", company: "Tech Solutions Inc.", text: "ODO.UZ transformed our online presence. Their team is professional, creative, and delivered beyond our expectations. We've seen a significant increase in engagement since launching our new site.", avatar: "CA" },
  { name: "Client B", company: "Innovate Co.", text: "The UI/UX design service was phenomenal. They took the time to understand our users and created an interface that is both beautiful and incredibly easy to use. Highly recommended!", avatar: "CB" },
  { name: "Client C", company: "Market Leaders LLC", text: "Working with ODO.UZ on our digital marketing strategy was a game-changer. Their insights and execution have led to a substantial ROI. They are true partners in growth.", avatar: "CC" },
];

function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full bg-muted py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Real stories from businesses we've helped succeed.
          </p>
        </div>
        <Carousel className="mt-12" opts={{ loop: true }}>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <Card className="h-full">
                    <CardContent className="flex h-full flex-col justify-between p-6">
                      <Quote className="h-8 w-8 text-primary" />
                      <p className="my-4 flex-grow text-muted-foreground">{testimonial.text}</p>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </div>
    </section>
  );
}

const blogPosts = [
  { id: 1, title: "The Future of Web Design in 2024", category: "Design", imageId: "blog-post-1" },
  { id: 2, title: "5 Marketing Trends to Watch This Year", category: "Marketing", imageId: "blog-post-2" },
  { id: 3, title: "How to Build a Successful Business Strategy", category: "Business", imageId: "blog-post-3" },
];

function BlogSection() {
  return (
    <section id="blog" className="w-full bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">From Our Blog</h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Get the latest insights on technology, design, and business.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const postImage = PlaceHolderImages.find((img) => img.id === post.imageId);
            return (
              <Card key={post.id} className="group overflow-hidden">
                <CardHeader className="p-0">
                  <Link href="#" className="block">
                    <div className="relative h-60 w-full">
                      {postImage && (
                        <Image
                          src={postImage.imageUrl}
                          alt={`Blog post image for ${post.title}`}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={postImage.imageHint}
                        />
                      )}
                    </div>
                  </Link>
                </CardHeader>
                <CardContent className="p-6">
                  <Badge variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">{post.category}</Badge>
                  <CardTitle className="mt-4 font-headline text-xl">
                    <Link href="#" className="hover:text-primary">{post.title}</Link>
                  </CardTitle>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="link" className="p-0 text-primary">
                    <Link href="#">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="w-full bg-muted py-16 md:py-24">
      <div className="container mx-auto grid gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="flex flex-col justify-center gap-6">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Let's Get in Touch</h2>
          <p className="max-w-md text-muted-foreground md:text-xl">
            Have a project in mind or just want to say hello? We'd love to hear from you. Fill out the form or use the contact details below.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <p className="text-lg">info@odo.uz</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <p className="text-lg">+998 12 345 67 89</p>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="h-6 w-6 text-primary" />
              <p className="text-lg">123 Business Ave, Tashkent, Uzbekistan</p>
            </div>
          </div>
        </div>
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Send us a Message</CardTitle>
              <CardDescription>We'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TeamSection />
        <TestimonialsSection />
        <BlogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
