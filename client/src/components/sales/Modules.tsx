import { motion } from "framer-motion";
import { BookOpen, Target, PenTool, Layout, ShoppingCart, Globe, Gift, TrendingUp, BarChart, Clock } from "lucide-react";

const modules = [
  {
    icon: BookOpen,
    title: "FASE 1: Los Cimientos Actualizados",
    desc: "El nuevo ecosistema PLR para 2026. Tu mapa de ruta digital personalizado para ser autoridad en un nicho."
  },
  {
    icon: PenTool,
    title: "FASE 2: El Taller de Transformación con IA",
    desc: "Usa ChatGPT para expandir y profundizar (Prompt de los 5 Ángulos). Contenido multiformato y diseño sin Photoshop."
  },
  {
    icon: ShoppingCart,
    title: "FASE 3: Estrategia de Monetización",
    desc: "Amazon KDP estratégico, plataformas de afiliados y la guía definitiva para crear tu propia plataforma."
  },
  {
    icon: TrendingUp,
    title: "FASE 4: El Motor de Marketing Automatizado",
    desc: "Tráfico SEO 2026, automatización de marketing y creación de comunidades con ventas recurrentes."
  },
  {
    icon: BarChart,
    title: "FASE 5: Escalabilidad y Análisis",
    desc: "De creador a CEO digital. Las 3 capas de métricas, dashboards y modelos de franquicia digital."
  }
];

export function Modules() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-widest uppercase mb-4 block text-sm">El Sistema</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4">
            Tu Línea de Producción de Infoproductos
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Olvídate de cursos con 50 módulos de teoría. Este libro de 970 páginas está estructurado como una línea de montaje industrial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-secondary/30 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-secondary transition-colors text-primary">
                  <module.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {module.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}