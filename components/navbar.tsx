"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [["Sobre", "#sobre"], ["Projetos", "#projetos"], ["Planos", "#planos"], ["Processo", "#processo"], ["Contato", "#contato"]];
const quoteUrl = "https://wa.me/5518997959872?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20plano%20de%20marketing";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const change = () => setScrolled(window.scrollY > 24); change(); window.addEventListener("scroll", change, { passive: true }); return () => window.removeEventListener("scroll", change); }, []);
  return <header style={{ background: scrolled ? "rgba(245,239,231,.9)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", borderBottom: scrolled ? "1px solid rgba(45,29,23,.08)" : "1px solid transparent" }} className="fixed inset-x-0 top-0 z-50 transition-all duration-500"><nav className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-6"><a href="#top" aria-label="JOYDIGITAL — início" className="relative block h-12 w-32 mix-blend-multiply md:w-36"><Image src="/joy-logo.png" alt="JOY" fill className="object-contain object-left" sizes="144px" priority/></a><div className="hidden items-center gap-7 md:flex">{links.map(([label, href]) => <a className="text-[10px] font-bold uppercase tracking-[.14em] transition-colors hover:text-[#a6813d]" key={href} href={href}>{label}</a>)}<a href={quoteUrl} target="_blank" rel="noreferrer" className="gold-button !px-4 !py-3 !text-[9px]">Orçamento</a></div><button aria-label={open ? "Fechar menu" : "Abrir menu"} className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></nav>{open && <div className="border-t border-black/5 bg-cream px-6 pb-6 md:hidden">{links.map(([label, href]) => <a onClick={() => setOpen(false)} className="block border-b border-black/5 py-4 text-sm font-bold" key={href} href={href}>{label}</a>)}<a target="_blank" rel="noreferrer" href={quoteUrl} className="gold-button mt-5">Pedir orçamento</a></div>}</header>;
}
