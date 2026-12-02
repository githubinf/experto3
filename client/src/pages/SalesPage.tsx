import { Hero } from "@/components/sales/Hero";
import { Problem } from "@/components/sales/Problem";
import { Story } from "@/components/sales/Story";
import { Modules } from "@/components/sales/Modules";
import { Bonuses } from "@/components/sales/Bonuses";
import { Pricing } from "@/components/sales/Pricing";
import { FAQ } from "@/components/sales/FAQ";

export default function SalesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Hero />
      <Problem />
      <Story />
      <Modules />
      <Bonuses />
      <Pricing />
      <FAQ />
      
      <footer className="bg-primary text-gray-400 py-12 text-center text-sm border-t border-white/10">
        <div className="container mx-auto px-4 max-w-4xl">
          <p>© {new Date().getFullYear()} Francisco González. Todos los derechos reservados.</p>
          <p className="mt-2 mb-8">Este producto es para uso personal. No está permitida su distribución sin autorización.</p>
          
          <div className="pt-8 border-t border-white/5 text-gray-500 text-xs leading-relaxed space-y-4">
            <p>
              Aviso legal: Tenga en cuenta que este producto no garantiza ingresos o éxito. Los resultados obtenidos por el product owner o cualquier otra persona mencionada no indican el éxito o los beneficios futuros. Este sitio web no está afiliado a Facebook ni a ninguna de sus entidades asociadas. Una vez que dejas Facebook, la responsabilidad del contenido y su uso recae únicamente en el usuario. Todo el contenido de este sitio web, incluyendo pero no limitándose a texto, imágenes y multimedia, está protegido por la ley de derechos de autor y la Ley de Derechos de Autor del Milenio Digital. La copia, duplicación, modificación o robo no autorizados, ya sea intencionado o no, está estrictamente prohibido. Los infractores serán procesados con todo el peso de la ley.
            </p>
            <p>
              Queremos aclarar que JVZoo actúa como minorista de los productos que aparecen en este sitio. JVZoo® es una marca registrada de BBC Systems Inc., una sociedad de Florida ubicada en 1809 E. Broadway Street, Suite 125, Oviedo, FL 32765, EE. UU., y se utiliza con permiso. El papel de JVZoo como minorista no constituye un respaldo, aprobación ni revisión de estos productos ni de ninguna afirmación, declaración u opinión utilizada en su promoción.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}