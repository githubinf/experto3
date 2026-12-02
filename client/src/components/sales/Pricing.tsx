import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Price Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-secondary relative"
          >
            {/* Ribbon */}
            <div className="absolute top-0 right-0">
              <div className="bg-secondary text-primary text-xs font-bold px-8 py-2 transform rotate-45 translate-x-8 translate-y-4 shadow-md">
                OFERTA LANZAMIENTO
              </div>
            </div>

            <div className="p-10 md:p-16 text-center">
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-2">
                Experto en PLR
              </h2>
              <p className="text-gray-500 mb-8">El Manual de Operaciones + Plantillas y Soporte</p>

              <div className="flex justify-center items-end gap-2 mb-8">
                <span className="text-2xl text-gray-400 line-through decoration-red-500 decoration-2 mb-4">$97</span>
                <span className="text-7xl font-bold text-primary">$47</span>
                <span className="text-xl text-gray-500 mb-4">USD</span>
              </div>

              <div className="flex justify-center mb-6">
                <a href="https://www.jvzoo.com/b/0/433073/2" className="transition-transform hover:scale-105 inline-block">
                  <img src="https://i.jvzoo.com/0/433073/2" alt="Experto en PLR" className="mx-auto" />
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm text-red-600 font-medium bg-red-50 p-3 rounded-lg border border-red-100 mb-8">
                <AlertTriangle className="w-4 h-4" />
                <span>Oferta de lanzamiento limitada</span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-left max-w-lg mx-auto">
                {[
                  "Libro Principal (970+ págs)",
                  "Plantillas y Prompts de IA",
                  "Flujos de Automatización",
                  "Actualizaciones Estratégicas",
                  "Soporte Directo por Email",
                  "Acceso Inmediato",
                  "Garantía de 30 Días"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Guarantee Section */}
            <div className="bg-gray-100 p-8 text-center border-t border-gray-200">
              <div className="flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 bg-primary text-secondary rounded-full flex items-center justify-center font-bold text-xl border-4 border-secondary">
                  30
                </div>
                <div>
                  <h4 className="font-bold text-primary text-lg">Garantía "Rendimiento o Reembolso"</h4>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Aplica los primeros 3 capítulos en 30 días. Si no ves cómo multiplicar por 10 el valor de un PLR, te devuelvo tu dinero.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}