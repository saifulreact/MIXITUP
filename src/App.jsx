import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom"
import Home from "./pages/Home/Home"
import Layout from "./Layout/Layout"
import About from "./pages/About/About"


function App() {

  const myroute=createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path="/" element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path="about" element={<About/>}/>
        
        </Route>
      </Route>
    )
  )
  
  return (
    <>
   <RouterProvider router={myroute}/>
    </>
  )
}

export default App
