import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'

import { toggleFavorite } from '../features/countries/countriesSlice'

export default function CountryCard({ country, isFavorite }) {
    const dispatch = useDispatch()
    const code = country.cca3 || country.cca2
    const name = country.name?.common || ''
    const capital = Array.isArray(country.capital)
        ? country.capital.join(', ')
        : ''
    const flag = country.flags?.svg || country.flags?.png
    const linkCode = country.cca3 || country.cca2

    return (
        <Card className="shadow-sm border-0 h-100">
            {flag ? (
                <Card.Img
                    variant="top"
                    src={flag}
                    alt=""
                    style={{ height: 140, objectFit: 'cover' }}
                />
            ) : null}
            <Card.Body className="d-flex flex-column">
                <Card.Title className="h5">{name}</Card.Title>
                <Card.Text className="text-muted small mb-2">
                    {country.region}
                </Card.Text>
                <Card.Text className="small mb-2">{capital}</Card.Text>
                <Card.Text className="small mb-3">
                    Pop.{' '}
                    {country.population != null
                        ? country.population.toLocaleString('fr-FR')
                        : '—'}
                </Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
                    <Button
                        variant={isFavorite ? 'warning' : 'outline-secondary'}
                        size="sm"
                        onClick={() => dispatch(toggleFavorite(code))}
                    >
                        {isFavorite ? 'Favori' : 'Favori +'}
                    </Button>
                    <Link
                        className="btn btn-outline-dark btn-sm"
                        to={`/country/${encodeURIComponent(linkCode)}`}
                    >
                        Détail
                    </Link>
                </div>
            </Card.Body>
        </Card>
    )
}
