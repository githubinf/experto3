import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

export function Problem() {
  const problems = [
    "Descargaste un PLR, ibas a personalizarlo, pero al abrirlo viste que era contenido genérico y vacío.",
    "Has gastado dinero contratando freelancers para reescribir contenido y recibiste más de lo mismo.",
    "Subiste el producto tal cual a una plataforma, revisaste las estadísticas, y tuviste cero ventas.",
    "Estás gastando fortunas en crear contenido desde cero porque no tienes el tiempo ni el presupuesto.",
    "Sientes que seguir subiendo material genérico daña tu reputación y te condena a competir por centavos.",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-bold tracking-widest uppercase mb-4 block">LA TRAMPA QUE TE TIENE ATRAPADO</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-6">
              ¿Alguna vez has sentido esto?
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto"></div>
          </motion.div>

          <div className="space-y-6">
            {problems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <X className="w-6 h-6 text-red-600" />
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-12 p-8 bg-blue-50 border-l-4 border-primary rounded-r-xl"
          >
            <p className="text-primary font-medium text-lg italic mb-4">
              "Cada intento te ha costado algo más valioso que el dinero: te ha costado confianza en que puedes crear algo que alguien esté dispuesto a pagar."
            </p>
            <p className="text-gray-700 text-lg font-semibold">
              ¿Qué pasaría si el problema NUNCA fueron los productos PLR, sino la falta de un SISTEMA para transformarlos?
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}