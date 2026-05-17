import { ConsultationForm } from "./components/ConsultationForm";
import { FAQ } from "./components/FAQ";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <ConsultationForm />
      <FAQ />
    </main>
  );
}
