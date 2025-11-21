const logos = [
  {src:"/logos/airbnb.svg", alt:"Airbnb"},
  {src:"/logos/apple.svg", alt:"Apple"},
  {src:"/logos/anthropic.svg", alt:"Anthropic"},
  {src:"/logos/google.svg", alt:"Google"},
  {src:"/logos/marriot.svg", alt:"Marriot"},
  {src:"/logos/openai.svg", alt:"OpenAI"},
  {src:"/logos/shopify.svg", alt:"Shopify"}
]

import Image from "next/image";

export default function LogoCloud () {
  return (
    <section className="border-t border-slate-900/80">
      <div className="flex flex-col items-center gap-4">
        <div className="mt-10 text-sm text-slate-400">
          Trusted by modern teams around the world
        </div>
        <div className="flex flex-wrap justify-center gap-6 pointer-events-none select-none">
          {logos.map(
            (logo) => (
              <Image key={logo.alt} src={logo.src} alt={logo.alt} width={80} height={40} className="text-white"/>
            )
          )}
        </div>
      </div>
    </section>
  );
}