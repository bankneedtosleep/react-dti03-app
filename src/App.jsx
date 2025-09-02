
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./screens/Home"
import About from "./screens/About"
import Contact from "./screens/Contact"
import Gallery from "./screens/Gallery"
import Register from "./screens/Register"
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sau/iot/gallery" element={<Gallery />} />
          <Route path="/user/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App