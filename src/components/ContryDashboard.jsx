import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import { logout } from '../features/user/userSlice'

export default function ContryDashboard() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        navigate('/', { replace: true })
    }

    return (
        <div className="mb-4">
            <h1 className="mb-1">Dashboard</h1>
            <p className="text-muted mb-0">Explorez les pays du monde</p>
            <p className="d-flex flex-wrap gap-2">
                <Link
                    to="/countries"
                    className="btn btn-outline-primary"
                >
                    Explorer les pays
                </Link>
                <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={handleLogout}
                >
                    Déconnexion
                </button>
            </p>
        </div>
    )
}
