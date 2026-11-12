// Página "IoT" del sitio SoluzIA (contenido en src/content/pages/IoT.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/IoT.html?raw";

const title = "SoluzIA IoT · Flotas, activos y personal";
const description = "Geolocalización, sensores y personal en terreno conectados a una plataforma escalable.";

export const Route = createFileRoute("/iot")({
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
  component: IotPage,
});

function IotPage() {
  return <SoluziaPage html={html} />;
}
