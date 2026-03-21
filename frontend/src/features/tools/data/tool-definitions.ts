import type { ToolDefinition } from "../types/tool-definition";

export const toolDefinitions: ToolDefinition[] = [
  {
    id: "split-image",
    title: "Dividir imagen",
    description: "Separa composiciones, páginas escaneadas o sprites en piezas listas para procesar.",
    summary: "Divide una imagen en una grilla uniforme y revisa las piezas generadas localmente.",
    icon: "split",
    href: "/tools/split-image",
    status: "active",
  },
  {
    id: "resize",
    title: "Redimensionar",
    description: "Prepara imágenes para web, catálogos o lotes de exportación con tamaños consistentes.",
    summary: "Ajusta dimensiones y escala desde una base compartida para flujos de edición.",
    icon: "resize",
    href: "/tools/resize",
    status: "coming-soon",
  },
  {
    id: "enhance-quality",
    title: "Mejorar calidad",
    description: "Organiza un espacio para nitidez, limpieza visual y ajustes pensados para resultados más pulidos.",
    summary: "Reserva una superficie para mejoras visuales y configuraciones guiadas.",
    icon: "spark",
    href: "/tools/enhance-quality",
    status: "coming-soon",
  },
  {
    id: "crop",
    title: "Recortar",
    description: "Define un módulo claro para encuadre, recorte libre o formatos exactos para distintos usos.",
    summary: "Prepara un entorno de recorte con presets y controles manuales.",
    icon: "crop",
    href: "/tools/crop",
    status: "coming-soon",
  },
  {
    id: "convert-format",
    title: "Convertir formato",
    description: "Agrupa tareas comunes para pasar entre PNG, JPG, WebP u otros formatos de salida.",
    summary: "Centraliza conversiones y salida por formato en una interfaz consistente.",
    icon: "convert",
    href: "/tools/convert-format",
    status: "coming-soon",
  },
  {
    id: "remove-background",
    title: "Quitar fondo",
    description: "Reserva una entrada simple para aislar productos, retratos o recursos visuales sin distracciones.",
    summary: "Conecta una experiencia guiada para aislar el sujeto principal.",
    icon: "background",
    href: "/tools/remove-background",
    status: "coming-soon",
  },
  {
    id: "compress",
    title: "Comprimir",
    description: "Piensa en optimización de peso y entrega rápida sin perder una presentación cuidada.",
    summary: "Define una salida enfocada en peso, tamaño y calidad percibida.",
    icon: "compress",
    href: "/tools/compress",
    status: "coming-soon",
  },
  {
    id: "adjust-color",
    title: "Ajustar color",
    description: "Deja visible un punto para brillo, contraste y correcciones suaves dentro del flujo visual.",
    summary: "Agrupa ajustes de color con una interfaz coherente para futuras herramientas.",
    icon: "palette",
    href: "/tools/adjust-color",
    status: "coming-soon",
  },
];

export function getToolDefinition(toolId: string) {
  return toolDefinitions.find((tool) => tool.id === toolId);
}
