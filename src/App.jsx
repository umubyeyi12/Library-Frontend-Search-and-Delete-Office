import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


import LibraryButton from './Component/LibraryButton'
import LibraryHeader from './Component/LibraryHeader'
import LibraryFooter from './Component/LibraryFooter'
import LibraryMain from './Component/LibraryMain'
import LibraryLogin from './Component/LibraryLogin'
import Office from './Component/Office'
import { Route, Routes } from 'react-router-dom'
import OfficeList from './Component/OfficeList'


function App() {
   const [count, setCount] = useState(0)

  return (
    <div>
   { /*
    <LibraryHeader />
    <LibraryFooter />
    <LibraryButton />
    <LibraryMain/>
    <LibraryLogin/>
    <Office/>*/}
    <Routes>
    <Route path="/" element={<LibraryLogin/>}/>
    <Route path="/office" element={<Office/>}/>
    <Route path="/main" element={<LibraryMain/>}/>
    <Route path="/officeList" element={<OfficeList/>}/>

    </Routes>

    </div>

  )
    
      
        
  
}

export default App
