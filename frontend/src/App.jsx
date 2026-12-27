import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Scan from './pages/Scan.jsx'
import Confirm from './pages/Confirm.jsx'
import Result from './pages/Result.jsx'
import MedicineDetails from './pages/MedicineDetails.jsx'
import AddSchedule from './pages/AddSchedule.jsx'
import Reminders from './pages/Reminders.jsx'
import Caregivers from './pages/Caregivers.jsx'
import Report from './pages/Report.jsx'
import { startingDoses } from './data/sample.js'

export default function App() {
  const [doses, setDoses] = useState(startingDoses)
  const [photo, setPhoto] = useState(null)

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home doses={doses} />} />
        <Route path="/scan" element={<Scan onPhoto={setPhoto} />} />
        <Route path="/confirm" element={<Confirm photo={photo} />} />
        <Route path="/result" element={<Result />} />
        <Route path="/medicine" element={<MedicineDetails />} />
        <Route path="/reminders" element={<Reminders doses={doses} setDoses={setDoses} />} />
        <Route path="/reminders/new" element={<AddSchedule setDoses={setDoses} />} />
        <Route path="/caregivers" element={<Caregivers />} />
        <Route path="/report" element={<Report />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
