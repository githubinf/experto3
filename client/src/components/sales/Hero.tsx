import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_gold_and_blue_luxury_background.png";

const ebookCover = "https://ik.imagekit.io/ywyqvhnoc/fg-perspectiva/experto-en-plr-premium.png";

export function Hero() {
  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary text-white py-20 lg:py-0">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-30" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/80 to-background"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-block bg-secondary/20 border border-secondary/50 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="text-secondary font-bold tracking-wide text-sm uppercase">Nuevo Sistema Revelado 2026</span>
            </div>
            
            <h1 className="font-serif text-4xl lg:text-6xl font-bold leading-tight">
              El Sistema Paso a Paso para Crear Infoproductos Rentables que <span className="text-secondary italic">Venden</span>.
            </h1>
            
            <p className="text-xl text-gray-200 leading-relaxed font-light">
              Con Herramientas Digitales Actuales 2026. Deja de tratar el PLR como un producto terminado y conviértete en un Arquitecto de Sistemas Digitales.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#pricing"
                className="bg-secondary hover:bg-yellow-400 text-primary font-bold text-lg px-8 py-4 rounded-lg shadow-[0_0_20px_rgba(245,158,11,0.5)] transition-all transform hover:scale-105 active:scale-95 text-center"
              >
                SÍ, QUIERO EL SISTEMA POR SOLO $47
              </a>
            </div>
            
            <p className="text-sm text-gray-400 italic">
              *Oferta de lanzamiento por tiempo limitado
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 flex justify-center perspective-1000"
          >
            <div className="relative w-full max-w-md mx-auto transform transition-transform hover:rotate-y-12 duration-500">
               {/* Glow effect */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-secondary/20 blur-[100px] rounded-full"></div>
               <img 
                src={ebookCover} 
                alt="Experto en PLR eBook" 
                className="relative z-10 w-full drop-shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}