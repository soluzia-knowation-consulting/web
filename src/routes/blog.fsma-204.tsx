// Página "Blog-FSMA204" del sitio SoluzIA (contenido en src/content/pages/Blog-FSMA204.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Blog-FSMA204.html?raw";

const title = "FSMA 204: qué es la regla de trazabilidad de la FDA y cómo prepararse | Blog SoluzIA";
const description = "Qué exige FSMA 204, a quién aplica, los eventos CTE y datos KDE, y cómo preparar la trazabilidad para exportar alimentos a Estados Unidos.";

export const Route = createFileRoute("/blog/fsma-204")({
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
  component: BlogFsma204Page,
});

function BlogFsma204Page() {
  return <SoluziaPage html={html} />;
}
