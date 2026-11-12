// Página "Blog-Trazabilidad" del sitio SoluzIA (contenido en src/content/pages/Blog-Trazabilidad.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-Trazabilidad.html?raw";

const title = "Trazabilidad de alimentos por lote con SoluzIA Trace | Blog SoluzIA";
const description = "Cómo SoluzIA Trace organiza la historia de cada lote, desde la recepción hasta el despacho, para consultar registros y preparar auditorías.";

export const Route = createFileRoute("/blog/trazabilidad")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogTrazabilidadPage,
});

function BlogTrazabilidadPage() {
  return <SoluziaPage html={html} />;
}
