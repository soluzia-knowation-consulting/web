// Página "People" del sitio SoluzIA (contenido en src/content/pages/People.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/People.html?raw";

const title = "SoluzIA People · Gestión de personas";
const description = "Información de las personas conectada con la realidad de la jornada, el punto de trabajo y el proceso operativo.";

export const Route = createFileRoute("/people")({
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
  component: PeoplePage,
});

function PeoplePage() {
  return <SoluziaPage html={html} />;
}
