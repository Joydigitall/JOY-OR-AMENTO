import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { Plans } from "@/components/plans";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { CtaFooter } from "@/components/cta-footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { MobileQuote } from "@/components/mobile-quote";
import { getProjectImages } from "@/lib/projects";

export default async function Home() { const images = await getProjectImages(); const schema = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "JOYDIGITAL", description: "Agência de marketing digital", url: "https://joydigital.com.br", areaServed: "BR" }; return <main className="pb-20 md:pb-0"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}/><SmoothScroll/><Navbar/><Hero/><Services/><Portfolio images={images}/><Plans/><Process/><Testimonials/><CtaFooter/><MobileQuote/></main>; }
