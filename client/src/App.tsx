import Navbar       from './components/Navbar'
import HeroSlider   from './components/HeroSlider'
import About        from './components/About'
import Menu         from './components/Menu'
import Gallery      from './components/Gallery'
import Testimonials from './components/Testimonials'
import Reservation  from './components/Reservation'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import Cart         from './components/Cart'
import ScrollProgress  from './components/ScrollProgress'
import WhatsAppButton  from './components/WhatsAppButton'
import CustomCursor    from './components/CustomCursor'

export default function App() {
  return (
    <div className="select-none">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSlider />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <Cart />
      <WhatsAppButton />
    </div>
  )
}
