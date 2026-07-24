import { setRequestLocale } from 'next-intl/server';
import JsonLd from '@/components/JsonLd';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import StatBar from '@/components/StatBar';
import Story from '@/components/Story';
import Signature from '@/components/Signature';
import MenuSection from '@/components/MenuSection';
import Kitchen from '@/components/Kitchen';
import Gallery from '@/components/Gallery';
import Rules from '@/components/Rules';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import Visit from '@/components/Visit';
import Footer from '@/components/Footer';
import StickyCta from '@/components/StickyCta';

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <StatBar />
        <Story />
        <Signature />
        <MenuSection />
        <Kitchen />
        <Gallery />
        <Rules />
        <Reviews />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <StickyCta />
    </>
  );
}
