import { motion } from "framer-motion";

export function Story() {
  return (
    <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-secondary font-bold tracking-widest uppercase mb-4 block">El Descubrimiento</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
              El Sistema Que Cambió Todo <br/>(Incluyendo Mi Cuenta Bancaria)
            </h2>
          </motion.div>

          <div className="prose prose-lg prose-invert mx-auto">
            <p>
              Me llamo Francisco González, y he estado exactamente donde tú estás ahora. Durante años, operé bajo el mismo paradigma roto.
            </p>
            <p>
              Pensaba que el "secreto" estaba en encontrar el PLR "perfecto". Descargaba, subía, cruzaba los dedos. Resultados: inconsistentes, frustrantes. Mi punto de ruptura llegó mirando una hoja de cálculo con 47 productos lanzados y un ingreso que no pagaba ni mi internet.
            </p>
            
            <div className="my-12 p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
              <h3 className="text-secondary font-serif text-2xl mb-4">El Cambio de Enfoque</h3>
              <p className="italic text-gray-300 mb-6">"Dejé de preguntarme qué PLR comprar y empecé a construir un SISTEMA."</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Un sistema que tomara cualquier PLR y lo transformara en algo único.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Un sistema que automatizara el 80% del trabajo pesado.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Un sistema que no dependiera de mi "inspiración".</span>
                </li>
              </ul>
            </div>

            <p>
              Empecé a aplicar principios de ingeniería de procesos al contenido. A usar herramientas de IA como motores de producción. Y los resultados fueron exponenciales.
            </p>
            <p>
              De un PLR básico de $17, creé un programa certificado de $297 y vendí 89 unidades el primer mes. De un eBook genérico, desarrollé una membresía que generó $4,200 mensuales.
            </p>
            <p className="text-2xl font-bold text-secondary text-center my-8 font-serif">
              Pero el número que más me importa es $27,843.
            </p>
            <p>
              Esa fue mi facturación en un solo mes, trabajando menos de 20 horas a la semana. No fue suerte, fue el resultado predecible de un método refinado.
            </p>
            <p>
              Durante los últimos 14 meses, he volcado cada detalle en un manual de operaciones de 970 páginas. No es un curso, es una línea de montaje industrial para tus infoproductos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}