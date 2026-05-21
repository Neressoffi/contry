import Spinner from 'react-bootstrap/Spinner'

export default function LoadingMessage({
    text = 'Chargement des tâches...',
}) {
    return (
        <div className="text-center py-5">
            <Spinner animation="border" />
            <p>{text}</p>
        </div>
    )
}
