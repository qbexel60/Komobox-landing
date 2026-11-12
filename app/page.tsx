import Channels from '@/components/sections/Channels';
import FAQ from '@/components/sections/FAQ';
import Features from '@/components/sections/Features';
import Footer from '@/components/sections/Footer';
import GetStarted from '@/components/sections/GetStarted';
import Hero from '@/components/sections/Hero';
import InsideAutoMate from '@/components/sections/InsideAutoMate';
import Nav from '@/components/sections/Nav';
import Steps from '@/components/sections/Steps';
import Team from '@/components/sections/Team';
import WithKomoChat from '@/components/sections/WithKomoChat';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Channels />
        <Steps />
        <Features />
        <Team />
        <WithKomoChat />
        <InsideAutoMate />
        <FAQ />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
