import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import { Container, Row, Col, Card, ListGroup, Button } from 'react-bootstrap'

import {
    fetchCountries,
    fetchCountryDetail,
    clearDetail,
    toggleFavorite,
    loadFavoritesFromStorage,
    clearError,
} from '../features/countries/countriesSlice'
import LoadingMessage from '../components/LoadingMessage'
import ErrorAlert from '../components/ErrorAlert'

function formatLanguages(languages) {
    if (!languages || typeof languages !== 'object') return '—'
    return Object.values(languages).join(', ')
}

function formatCurrencies(currencies) {
    if (!currencies || typeof currencies !== 'object') return '—'
    return Object.values(currencies)
        .map((c) => c.name)
        .filter(Boolean)
        .join(', ')
}

export default function CountryDetailsPage() {
    const { code } = useParams()
    const dispatch = useDispatch()
    const items = useSelector((state) => state.countries.items)
    const detail = useSelector((state) => state.countries.detail)
    const detailLoading = useSelector((state) => state.countries.detailLoading)
    const error = useSelector((state) => state.countries.error)
    const favorites = useSelector((state) => state.countries.favorites)

    useEffect(() => {
        dispatch(loadFavoritesFromStorage())
        dispatch(clearError())
    }, [dispatch])

    useEffect(() => {
        if (items.length === 0) {
            dispatch(fetchCountries())
        }
    }, [dispatch, items.length])

    useEffect(() => {
        if (code) {
            dispatch(fetchCountryDetail(decodeURIComponent(code)))
        }
        return () => {
            dispatch(clearDetail())
        }
    }, [dispatch, code])

    const byCca3 = useMemo(() => {
        const map = new Map()
        items.forEach((c) => {
            if (c.cca3) map.set(c.cca3, c)
        })
        return map
    }, [items])

    const country = detail
    const countryCode = country
        ? country.cca3 || country.cca2
        : ''
    const isFavorite = countryCode
        ? favorites.includes(countryCode)
        : false

    const borderLinks = useMemo(() => {
        if (!country || !Array.isArray(country.borders)) return []
        return country.borders.map((b) => {
            const neighbor = byCca3.get(b)
            const label = neighbor?.name?.common || b
            return { code: b, label }
        })
    }, [country, byCca3])

    if (detailLoading && !country) {
        return (
            <Container fluid className="bg-light min-vh-100 py-4">
                <LoadingMessage text="Chargement du pays..." />
            </Container>
        )
    }

    if (!country && !detailLoading) {
        return (
            <Container fluid className="bg-light min-vh-100 py-4">
                <ErrorAlert message={error} />
                <p>Pays introuvable.</p>
                <Link to="/countries">Retour à la liste</Link>
            </Container>
        )
    }

    if (!country) {
        return null
    }

    const flag = country.flags?.svg || country.flags?.png
    const capital = Array.isArray(country.capital)
        ? country.capital.join(', ')
        : '—'

    return (
        <Container fluid className="bg-light min-vh-100 py-4">
            <div className="mb-3">
                <Link
                    to="/countries"
                    className="btn btn-outline-secondary btn-sm"
                >
                    Retour à la liste
                </Link>
            </div>

            <ErrorAlert message={error} />

            {detailLoading ? (
                <LoadingMessage text="Chargement du pays..." />
            ) : null}

            <Row className="g-4">
                <Col lg={4}>
                    <Card className="shadow-sm border-0">
                        {flag ? (
                            <Card.Img variant="top" src={flag} alt="" />
                        ) : null}
                        <Card.Body>
                            <Card.Title className="h3">
                                {country.name?.common}
                            </Card.Title>
                            <Button
                                variant={
                                    isFavorite ? 'warning' : 'outline-secondary'
                                }
                                size="sm"
                                className="mb-2"
                                onClick={() =>
                                    dispatch(toggleFavorite(countryCode))
                                }
                            >
                                {isFavorite ? 'Retirer des favoris' : 'Favori +'}
                            </Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col lg={8}>
                    <Card className="shadow-sm border-0">
                        <Card.Body>
                            <ListGroup variant="flush">
                                <ListGroup.Item>
                                    <strong>Capitale</strong> : {capital}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Région</strong> :{' '}
                                    {country.region || '—'}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Sous-région</strong> :{' '}
                                    {country.subregion || '—'}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Population</strong> :{' '}
                                    {country.population != null
                                        ? country.population.toLocaleString(
                                              'fr-FR'
                                          )
                                        : '—'}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Superficie</strong> :{' '}
                                    {country.area != null
                                        ? `${country.area.toLocaleString(
                                              'fr-FR'
                                          )} km²`
                                        : '—'}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Langues</strong> :{' '}
                                    {formatLanguages(country.languages)}
                                </ListGroup.Item>
                                <ListGroup.Item>
                                    <strong>Devises</strong> :{' '}
                                    {formatCurrencies(country.currencies)}
                                </ListGroup.Item>
                            </ListGroup>
                            <div className="mt-3">
                                <strong>Pays frontaliers</strong>
                                {borderLinks.length === 0 ? (
                                    <p className="mb-0 text-muted">
                                        Aucune frontière terrestre listée.
                                    </p>
                                ) : (
                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                        {borderLinks.map((b) => (
                                            <Link
                                                key={b.code}
                                                className="btn btn-outline-dark btn-sm"
                                                to={`/country/${encodeURIComponent(
                                                    b.code
                                                )}`}
                                            >
                                                {b.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}
