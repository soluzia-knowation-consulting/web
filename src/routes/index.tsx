// Página "Main" del sitio SoluzIA (contenido en src/content/pages/Main.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Main.html?raw";

const title = "SoluzIA · Tecnología que potencia los resultados de su operación";
const description = "Consultoría en procesos, trazabilidad e inocuidad alimentaria, software, IoT e inteligencia artificial para empresas en Colombia y Estados Unidos.";

export const Route = createFileRoute("/")({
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
  component: MainPage,
});

function MainPage() {
  return <SoluziaPage html={html} />;
}
