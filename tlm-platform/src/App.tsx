import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { RoleSelect } from './pages/RoleSelect'
import { TlmShell } from './pages/tlm/TlmShell'
import { ProfilePage } from './pages/tlm/ProfilePage'
import { SectionPage } from './pages/tlm/SectionPage'
import { DocumentsPage } from './pages/tlm/DocumentsPage'
import { PhotosPage } from './pages/tlm/PhotosPage'
import { SubmitPage } from './pages/tlm/SubmitPage'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { AdminReview } from './pages/admin/AdminReview'

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<RoleSelect />} />
        <Route path="/tlm/:id" element={<TlmShell />}>
          <Route index element={<Navigate to="profil" replace />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="bolim/:sectionId" element={<SectionPage />} />
          <Route path="hujjatlar" element={<DocumentsPage />} />
          <Route path="fotosuratlar" element={<PhotosPage />} />
          <Route path="yuborish" element={<SubmitPage />} />
        </Route>
        <Route path="/vazirlik" element={<AdminDashboard />} />
        <Route path="/vazirlik/tlm/:id" element={<AdminReview />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
