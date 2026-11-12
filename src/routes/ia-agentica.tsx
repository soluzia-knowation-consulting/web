// Página "IA" del sitio SoluzIA (contenido en src/content/pages/IA.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/IA.html?raw";

const title = "SoluzIA Agéntica · Agentes para su negocio";
const description = "Agentes de IA para soporte, ventas, posventa y experiencia del cliente, conectados al conocimiento, las acciones y los canales de su empresa.";

export const Route = createFileRoute("/ia-agentica")({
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
  component: IaPage,
});

function IaPage() {
  return <SoluziaPage html={html} />;
}
