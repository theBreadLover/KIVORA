import {mockData} from "./lib/mockdata.ts";
import ProfileList from "./components/ProfileList.tsx";
import { Route, Routes } from "react-router";
import {BrowserRouter} from "react-router-dom";
import DeviceDetailsPage from "./pages/DeviceDetailsPage.tsx";


function Home () {
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">Profiles</h1>

      <ProfileList data={mockData} />
    </div>
  )
}

export default function App () {
 return (
   <BrowserRouter>
     <main id="App" className="min-h-screen bg-app-background px-6 py-6 text-app-text">
         <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/profile/:id" element={<DeviceDetailsPage />} />
         </Routes>
       </main>
   </BrowserRouter>

 )
}