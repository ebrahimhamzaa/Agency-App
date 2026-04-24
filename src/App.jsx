import { Toaster } from "react-hot-toast"
import Contact from "./components/Contact"
import Hero from "./components/Hero"
import NavBar from "./components/NavBar"
import OurWork from "./components/OurWork"
import Services from "./components/Services"
import Team from "./components/Team"
import TrustedMe from "./components/TrustedMe"
import { useTheme } from "./hooks/useTheme"
import Footer from "./components/Footer"


function App() {
  const {toggleTheme} = useTheme()
 

  return (
    <>
     <Toaster />
        <NavBar />
        <Hero />
        <TrustedMe />
        <Services />
        <OurWork />
        <Team />
        <Contact />
        <Footer />
    </>
  )
}

export default App
