import Navbar       from '@/components/Navbar';
import Hero         from '@/components/Hero';
import Problema     from '@/components/Problema';
import Ciencia      from '@/components/Ciencia';
import Pilares      from '@/components/Pilares';
import Metodologia  from '@/components/Metodologia';
import Niveles      from '@/components/Niveles';
import Comparativa  from '@/components/Comparativa';
import Testimonios  from '@/components/Testimonios';
import Inversion    from '@/components/Inversion';
import Logos        from '@/components/Logos';
import CtaFinal     from '@/components/CtaFinal';
import Footer       from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problema />
        <Ciencia />
        <Pilares />
        <Metodologia />
        <Niveles />
        <Comparativa />
        <Testimonios />
        <Inversion />
        <Logos />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
