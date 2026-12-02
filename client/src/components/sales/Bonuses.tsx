import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Bonuses() {
  const bonuses = [
    {
      title: "BONO #1: El Libro Principal (970+ págs)",
      desc: "12 capítulos estructurados como un sistema progresivo. Formatos PDF, EPUB y MOBI con diagramas de flujo.",
      value: "$197"
    },
    {
      title: "BONO #2: Biblioteca de Plantillas y Prompts",
      desc: "Plantilla de evaluación de PLR, colección de prompts IA, flujos Zapier/Make y checklist de lanzamiento.",
      value: "$47"
    },
    {
      title: "BONO #3: Actualizaciones Estratégicas",
      desc: "El mundo cambia y este libro también. Recibirás actualizaciones sobre plataformas e IA sin costo.",
      value: "Invaluable"
    },
    {
      title: "BONO #4: Soporte por Correo",
      desc: "Prioridad en resolución de dudas directas sobre los pasos del libro por mí y mi equipo.",
      value: "$47"
    }
  ];

  return (
    <section className="py-24 bg-primary text-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-secondary">
            Lo que Recibes Hoy (Más allá del Libro)
          </h2>
          <p className="text-xl text-gray-300">
            Todo este ecosistema valorado en <span className="text-white font-bold underline decoration-secondary">más de $291</span> por una mínima inversión.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {bonuses.map((bonus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl relative overflow-hidden group hover:bg-white/10 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Star className="w-20 h-20 text-secondary" />
              </div>
              
              <div className="relative z-10">
                <h3 className="font-serif text-xl font-bold text-secondary mb-3">
                  {bonus.title}
                </h3>
                <p className="text-gray-300 mb-4 h-20">
                  {bonus.desc}
                </p>
                <div className="inline-block bg-secondary/20 px-3 py-1 rounded text-sm font-semibold text-secondary">
                  Valor: {bonus.value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}