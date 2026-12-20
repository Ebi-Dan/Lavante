import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function SiteFooter() {
  return <footer className="bg-[#171717] text-white">
    <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 lg:grid-cols-[1.6fr_repeat(3,1fr)] lg:px-10">
      <div><Link href="/" className="flex items-center gap-3"><Image src="/images/Logo.jpg" alt="Lavante" width={44} height={44} className="rounded-full" /><span className="text-xl font-black tracking-[0.18em]">LAVANTE</span></Link><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Thoughtful cosmetics and grooming for your everyday rituals, with a curated footwear collection to complete the look.</p><div className="mt-5 flex gap-4"><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">Facebook</a></div></div>
      <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c7ad73]">Shop Lavante</h3>{[['Cosmetics & Grooming','/cosmetics'],['Footwear Collection','/footwear'],['Shop All','/shop']].map(([n,h])=> <Link className="mb-3 block text-sm text-white/70" href={h} key={h}>{n}</Link>)}</div>
      <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c7ad73]">Customer Care</h3>{[['Shipping','/help'],['Returns','/help'],['FAQs','/help'],['Track Order','/track'],['Size Guide','/help']].map(([n,h])=> <Link className="mb-3 block text-sm text-white/70" href={h} key={n}>{n}</Link>)}</div>
      <div><h3 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c7ad73]">Stay in the know</h3><p className="mb-4 text-sm text-white/65">New drops and private offers.</p><form className="flex border-b border-white/30"><input aria-label="Email address" placeholder="Email address" className="w-full bg-transparent py-3 text-sm outline-none"/><button aria-label="Subscribe"><ArrowRight size={18}/></button></form></div>
    </div>
    <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-white/50">© 2026 Lavante. Lagos, Nigeria.</div>
  </footer>
}
