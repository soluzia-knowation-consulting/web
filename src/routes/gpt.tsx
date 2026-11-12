// Página "GPT" del sitio SoluzIA (contenido en src/content/pages/GPT.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/GPT.html?raw";

const title = "SoluzIA GPT · Gestión de producción y trazabilidad";
const description = "Digitalización de la producción, etiquetado y trazabilidad de alimentos, desde la cosecha y transformación hasta la distribución.";

export const Route = createFileRoute("/gpt")({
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
  component: GPTPage,
});

function GPTPage() {
  return <SoluziaPage html={html} />;
}
