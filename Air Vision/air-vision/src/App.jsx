import './App.css'
import { Route, Routes, BrowserRouter } from 'react-router-dom';

import Home from './components/Home/Home';
import Schedule from './components/Schedule/Schedule';
import AirportMap from './components/AirportMap/AirportMap';
import AirlineDesk from './components/AirlineDesk/AirlineDesk';
import PlaneMap from './components/PlaneMap/PlaneMap';
import AirPortAssistant from './components/AirPortAssistant/AirPortAssistant';

function App() {
  // const config = window.RUNTIME_CONFIG;

  return (
    <>
    {/* <div>
      <h1>{config.APP_NAME}</h1>
      <p>Environment: {config.APP_ENV}</p>
      <p>Port: {config.APP_PORT}</p>
    </div> */}
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/schedule' element={<Schedule />}></Route>
        <Route path='/schedule/departures' element={<Schedule type={'departures'} />}></Route>
        <Route path='/schedule/arrivals' element={<Schedule type={'arrivals'} />}></Route>
        <Route path='/airportMap' element={<AirportMap />}/>
        <Route path='/airlineDesk' element={<AirlineDesk />}/>
        <Route path='/planeMap' element={<PlaneMap />}/>
        <Route path='/airportAssist' element={<AirPortAssistant />}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
