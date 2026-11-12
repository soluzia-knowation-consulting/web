// Página "Forms" del sitio SoluzIA (contenido en src/content/pages/Forms.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Forms.html?raw";

const title = "SoluzIA Forms · Digitalización de documentos";
const description = "Convierta documentos escaneados, fotografiados o en PDF en datos organizados para los procesos de su empresa.";

export const Route = createFileRoute("/forms")({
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
  component: FormsPage,
});

function FormsPage() {
  return <SoluziaPage html={html} />;
}
