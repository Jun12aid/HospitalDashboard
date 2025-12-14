import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import DoctorList from "./pages/DoctorList";
import BookAppointment from "./pages/BookAppointment";
import Appointments from "./pages/Appointments";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<DoctorList />} />
          <Route path="/book" element={<BookAppointment />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
