import Image from "next/image";

export default function AboutPage() {
  return <><section className="relative h-[430px]"><Image src="/images/IMG-20261203-WA0011.jpg" alt="About Lavante" fill className="object-cover"/><div className="absolute inset-0 bg-black/55"/><div className="relative flex h-full items-center justify-center text-white"><h1 className="text-5xl font-semibold">About Lavante</h1></div></section><section className="mx-auto max-w-3xl px-5 py-16 text-center"><p className="text-xs font-bold uppercase tracking-[.22em] text-[#9a8050]">Our standard</p><h2 className="mt-4 text-3xl font-semibold">Style for men who move with purpose.</h2><p className="mt-6 leading-8 text-black/60">Lavante is a Lagos-based brand created to make premium men's footwear and grooming feel accessible, considered and confidently modern. From a sharp loafer to a complete grooming ritual, every choice is made for presence.</p></section></>;
}
