import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getPortfolioData } from "@/lib/getPortfolioData";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <main>
      <Nav profile={data.profile} />
      <Hero profile={data.profile} />
      <Stats profile={data.profile} />
      <About profile={data.profile} />
      <Skills skillGroups={data.skill_groups} />
      <Certifications certifications={data.certifications} achievements={data.achievements} />
      <Experience experience={data.experience} />
      <Projects projects={data.projects} />
      <Services services={data.services} />
      <Contact profile={data.profile} />
      <Footer profile={data.profile} />
    </main>
  );
}
