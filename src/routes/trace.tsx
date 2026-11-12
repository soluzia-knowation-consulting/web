// Página "Trace" del sitio SoluzIA (contenido en src/content/pages/Trace.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Trace.html?raw";

const title = "SoluzIA Trace · Trazabilidad de alimentos";
const description = "Software de trazabilidad de alimentos y asesoría en FSMA 204 para conectar la información que su operación ya genera y exportar a Estados Unidos con regist";

export const Route = createFileRoute("/trace")({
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
  component: TracePage,
});

function TracePage() {
  return <SoluziaPage html={html} />;
}
