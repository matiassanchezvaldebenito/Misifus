import { SectionCard } from "../shared/ui/section-card";

const tools = [
  {
    title: "Dividir imagen",
    body: "Separa composiciones, páginas escaneadas o sprites en piezas listas para procesar.",
    icon: "split" as const,
  },
  {
    title: "Redimensionar",
    body: "Prepara imágenes para web, catálogos o lotes de exportación con tamaños consistentes.",
    icon: "resize" as const,
  },
  {
    title: "Mejorar calidad",
    body: "Organiza un espacio para nitidez, limpieza visual y ajustes pensados para resultados más pulidos.",
    icon: "spark" as const,
  },
  {
    title: "Recortar",
    body: "Define un módulo claro para encuadre, recorte libre o formatos exactos para distintos usos.",
    icon: "crop" as const,
  },
  {
    title: "Convertir formato",
    body: "Agrupa tareas comunes para pasar entre PNG, JPG, WebP u otros formatos de salida.",
    icon: "convert" as const,
  },
  {
    title: "Quitar fondo",
    body: "Reserva una entrada simple para aislar productos, retratos o recursos visuales sin distracciones.",
    icon: "background" as const,
  },
  {
    title: "Comprimir",
    body: "Piensa en optimización de peso y entrega rápida sin perder una presentación cuidada.",
    icon: "compress" as const,
  },
  {
    title: "Ajustar color",
    body: "Deja visible un punto para brillo, contraste y correcciones suaves dentro del flujo visual.",
    icon: "palette" as const,
  },
];

export function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Misifus v3</p>
        <h1>Herramientas simples para editar imágenes</h1>
        <p className="hero-text">
          Una portada clara para reunir utilidades locales de imagen como dividir, redimensionar,
          mejorar calidad, recortar y preparar archivos para distintos flujos.
        </p>
      </section>

      <section className="tools-grid" aria-label="Catálogo de herramientas">
        {tools.map((tool) => (
          <SectionCard key={tool.title} title={tool.title} body={tool.body} icon={tool.icon} />
        ))}
      </section>
    </main>
  );
}
