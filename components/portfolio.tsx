"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";
import { Reveal } from "./reveal";

type Project = { src: string; name: string; category: string };
const palette = ["linear-gradient(145deg,#4c3022,#dfb56d)", "linear-gradient(145deg,#274148,#b8d1cf)", "linear-gradient(145deg,#d69a7a,#4c2531)", "linear-gradient(145deg,#a68c60,#f4e1b8)", "linear-gradient(145deg,#2e2434,#aa8bbd)", "linear-gradient(145deg,#353d26,#d3bc70)"];
const projectDetails = [
  { name: "Fernando & Sorocaba", category: "Eventos & entretenimento" },
  { name: "Maringá Futebol Clube", category: "Esporte" },
  { name: "Bruno & Marrone", category: "Eventos & entretenimento" },
  { name: "Empresa de soja", category: "Agronegócio" },
  { name: "Bambina Restaurante", category: "Gastronomia" },
  { name: "Jorge Bischoff", category: "Moda & varejo" }
];

export function Portfolio({ images }: { images: string[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const projects: Project[] = images.length ? images.map((src, i) => ({ src, ...projectDetails[i % projectDetails.length] })) : palette.map((_, i) => ({ src: "", ...projectDetails[i] }));
  return <section id="projetos" className="section bg-ice"><Reveal><div className="flex flex-wrap items-end justify-between gap-8"><div><p className="eyebrow">Projetos selecionados</p><h2 className="display mt-6 text-6xl md:text-8xl">Feito para <i>ficar.</i></h2></div><p className="max-w-xs text-sm leading-7 text-ink/60">Histórias visuais para negócios que escolhem ser lembrados.</p></div></Reveal><div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">{projects.map((project, i) => <Reveal delay={(i % 3) * .08} key={project.name}><button aria-label={`Abrir ${project.name}`} onClick={() => setSelected(project)} className={`group relative block w-full overflow-hidden text-left ${i === 0 || i === 4 ? "aspect-[.78]" : "aspect-[1.1]"}`} style={{ background: project.src ? undefined : palette[i] }}>{project.src && <Image src={project.src} alt={project.name} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width: 768px) 50vw, 33vw"/>}<span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-90"/><span className="absolute bottom-0 left-0 right-0 p-5 text-ice"><small className="text-[9px] font-bold uppercase tracking-[.17em] text-gold">{project.category}</small><span className="mt-1 flex items-center justify-between font-display text-3xl">{project.name}<ArrowUpRight size={17}/></span></span></button></Reveal>)}</div>{selected && <div role="dialog" aria-modal="true" className="fixed inset-0 z-[70] grid place-items-center bg-ink/70 p-5 backdrop-blur-sm" onClick={() => setSelected(null)}><article className="relative grid w-full max-w-3xl overflow-hidden bg-cream md:grid-cols-2" onClick={e => e.stopPropagation()}><button aria-label="Fechar" onClick={() => setSelected(null)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center bg-cream"><X size={17}/></button><div className="relative aspect-square" style={{ background: selected.src ? undefined : palette[0] }}>{selected.src && <Image src={selected.src} alt={selected.name} fill className="object-cover"/>}</div><div className="flex flex-col justify-end p-8"><p className="eyebrow">{selected.category}</p><h3 className="display mt-5 text-6xl">{selected.name}</h3><p className="mt-5 text-sm leading-7 text-ink/65">Uma presença que une conceito, sensibilidade e estratégia para criar conexão real.</p><a className="outline-button mt-8 w-fit" href="#contato">Ver projeto <ArrowUpRight size={15}/></a></div></article></div>}</section>;
}
