import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { Container } from 'react-bootstrap'

import CountryDashboard from './components/ContryDashboard'
import HomePage from './pages/HomePage'
import CountriesPage from './pages/CountriesPage'
import CountryDetailsPage from './pages/CountryDetailsPage'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<HomePage />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Container
                                fluid
                                className="bg-light min-vh py-4"
                            >
                                <CountryDashboard />
                            </Container>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/countries"
                    element={
                        <ProtectedRoute>
                            <CountriesPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/country/:code"
                    element={
                        <ProtectedRoute>
                            <CountryDetailsPage />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    )
}
