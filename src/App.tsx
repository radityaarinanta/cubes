import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.tsx'
import BeginnerLayout from './pages/beginner/BeginnerLayout.tsx'
import BeginnerOverview from './pages/beginner/BeginnerOverview.tsx'
import BeginnerStepPage from './pages/beginner/BeginnerStepPage.tsx'
import CfopLayout from './pages/cfop/CfopLayout.tsx'
import CfopOverview from './pages/cfop/CfopOverview.tsx'
import CfopStagePage from './pages/cfop/CfopStagePage.tsx'
import HomePage from './pages/HomePage.tsx'
import NotationPage from './pages/NotationPage.tsx'
import TimerPage from './pages/TimerPage.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="beginner" element={<BeginnerLayout />}>
          <Route index element={<BeginnerOverview />} />
          <Route path=":step" element={<BeginnerStepPage />} />
        </Route>
        <Route path="cfop" element={<CfopLayout />}>
          <Route index element={<CfopOverview />} />
          <Route path=":stage" element={<CfopStagePage />} />
        </Route>
        <Route path="notation" element={<NotationPage />} />
        <Route path="timer" element={<TimerPage />} />
      </Route>
    </Routes>
  )
}
