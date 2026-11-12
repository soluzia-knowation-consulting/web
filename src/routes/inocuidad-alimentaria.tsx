// Página "FSMA" del sitio SoluzIA (contenido en src/content/pages/FSMA.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/FSMA.html?raw";

const title = "SoluzIA Inocuidad Alimentaria · Consultoría";
const description = "Le acompañamos a entender la regla de trazabilidad de la FDA, identificar brechas y preparar su operación para exportar alimentos a Estados Unidos.";

export const Route = createFileRoute("/inocuidad-alimentaria")({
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
  component: FsmaPage,
});

function FsmaPage() {
  return <SoluziaPage html={html} />;
}
