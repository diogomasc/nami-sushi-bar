import { MenuSection } from './menu/MenuSection';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Story } from './sections/Story';
import { Delivery } from './sections/Delivery';
import { Footer } from './sections/Footer';

export function App() {
  return (
    <>
      <a
        className="sr-only z-10 bg-ink p-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        href="#conteudo"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <MenuSection />
        <Story />
        <Delivery />
      </main>
      <Footer />
    </>
  );
}
