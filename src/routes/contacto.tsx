// Página "Contacto" del sitio SoluzIA (contenido en src/content/pages/Contacto.html)
import { createFileRoute } from "@tanstack/react-router";
import { SoluziaPage } from "@/components/SoluziaPage";
import html from "@/content/pages/Contacto.html?raw";

const title = "Contacto · SoluzIA";
const description = "Cuéntenos qué necesita resolver y cuál solución le interesa. Una sesión inicial permite identificar el reto y proponer un siguiente paso concreto.";

export const Route = createFileRoute("/contacto")({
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
  component: ContactoPage,
});

function ContactoPage() {
  return <SoluziaPage html={html} />;
}
