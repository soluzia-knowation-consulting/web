// Página "Eventos" del sitio SoluzIA (contenido en src/content/pages/Eventos.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Eventos.html?raw";

const title = "Eventos y Blog · SoluzIA | Trazabilidad de alimentos y FSMA 204";
const description = "Grabaciones del webinar FSMA 204, jornadas de mañana y tarde, y artículos sobre trazabilidad de alimentos para exportadores.";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventosPage,
});

function EventosPage() {
  return <SoluziaPage html={html} />;
}
