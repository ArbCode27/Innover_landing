import Header from "@/components/landing-page/header"
import StartProject from "@/components/landing-page/start-project"
import Footer from "@/components/landing-page/footer"

export const metadata = {
  title: "Contacto | Innover",
  description:
    "Cuéntanos qué producto o solución tecnológica necesitas. El equipo de Innover te responde.",
};

export default function StartPage() {
  return (
    <main className="min-h-screen mesh-bg">
      <Header />
      <StartProject />
      <Footer />
    </main>
  );
}
