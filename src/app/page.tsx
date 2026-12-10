import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { Choice } from "@/components/Choice/Choice";
import { Techniques } from "@/components/Techniques/Techniques";
import { Mistakes } from "@/components/Mistakes/Mistakes";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Choice />
      <main>
        <Techniques />
        <Mistakes />
      </main>
    </>
  );
}
