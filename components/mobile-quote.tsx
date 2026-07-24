import { MessageCircle } from "lucide-react";

const quoteUrl = "https://wa.me/5518997959872?text=Ol%C3%A1%2C%20tenho%20interesse%20no%20plano%20de%20marketing";
export function MobileQuote() { return <a href={quoteUrl} target="_blank" rel="noreferrer" className="fixed bottom-4 left-4 right-4 z-50 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-4 text-[11px] font-extrabold uppercase tracking-[.13em] text-ink shadow-[0_12px_30px_rgba(45,29,23,.3)] md:hidden"><MessageCircle size={17}/>Fazer orçamento</a>; }
