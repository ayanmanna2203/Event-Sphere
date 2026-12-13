import { Route, Routes } from "react-router"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import NotFound from "./pages/NotFound"
import { House } from "lucide-react"
import HomePages from "./pages/HomePages"


function App() {
 
  return (
   <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">
    
    <Navbar/>
    <div className="flex-1">
        <Routes>
      <Route path="/" element = {<HomePages/>}/>
      <Route path="*" element = {<NotFound/>}/>
    </Routes>
    </div>

    <Footer/>
   </div>
  )
}

export default App
