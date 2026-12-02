import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "No soy técnico/a. La IA, las automatizaciones... me dan miedo.",
      a: "Este sistema está diseñado precisamente para la persona NO técnica. Te guío con instrucciones literales de 'haz clic aquí, copia esto, pega allá'. Los flujos de automatización los construyes con herramientas visuales arrastrando bloques. Tu trabajo no es programar; es seguir un plano."
    },
    {
      q: "No tengo tiempo. Trabajo a tiempo completo / tengo familia.",
      a: "El sistema completo está pensado para implementarse en 'tandas' de 90 minutos, 2-3 veces por semana. Además, la IA te ahorra cientos de horas de trabajo manual. Es una inversión de tiempo temporal para ganar decenas de horas libres cada mes de forma permanente."
    },
    {
      q: "No tengo un nicho definido. No sé de qué hacer productos.",
      a: "Los Capítulos 1 y 2 están dedicados EXCLUSIVAMENTE a esto. Te llevo por un proceso de autoevaluación y análisis de mercado para encontrar tu 'intersección de autoridad'. No necesitas ser un gurú mundial; necesitas saber un 20% más que alguien que está empezando."
    },
    {
      q: "He comprado otros cursos antes y no funcionaron.",
      a: "Lo entiendo perfectamente. Por eso esto no es un curso. Es un manual de taller. Un curso te da teoría; un manual te dice qué herramienta coger y qué resultado esperar. Además, ofrezco una garantía de 30 días sin preguntas."
    },
    {
      q: "¿Y si el mercado está saturado?",
      a: "El mercado siempre está saturado de productos mediocres y genéricos. Nunca está saturado de autoridad específica y contenido útil. Este sistema te enseña a crear un nuevo mercado donde TÚ estableces las reglas y el precio."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary text-center mb-12">
          "¿Pero yo puedo hacer esto? Mi situación es..."
        </h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b-gray-200">
              <AccordionTrigger className="text-left font-serif text-lg font-medium text-primary py-4 hover:text-secondary hover:no-underline transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 text-base leading-relaxed pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}