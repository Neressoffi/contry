import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
    Container,
    Row,
    Col,
    Form,
    InputGroup,
    Pagination,
} from 'react-bootstrap'

import {
    fetchCountries,
    setSearchQuery,
    setRegionFilter,
    setSortBy,
    setPage,
    loadFavoritesFromStorage,
    clearError,
} from '../features/countries/countriesSlice'
import CountryList from '../components/CountryList'
import LoadingMessage from '../components/LoadingMessage'
import ErrorAlert from '../components/ErrorAlert'

export default function CountriesPage() {
    const dispatch = useDispatch()
    const items = useSelector((state) => state.countries.items)
    const listLoading = useSelector((state) => state.countries.listLoading)
    const error = useSelector((state) => state.countries.error)
    const searchQuery = useSelector((state) => state.countries.searchQuery)
    const regionFilter = useSelector((state) => state.countries.regionFilter)
    const sortBy = useSelector((state) => state.countries.sortBy)
    const page = useSelector((state) => state.countries.page)
    const pageSize = useSelector((state) => state.countries.pageSize)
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

    const favoriteSet = useMemo(
        () => new Set(favorites),
        [favorites]
    )

    const regions = useMemo(() => {
        const set = new Set()
        items.forEach((c) => {
            if (c.region) set.add(c.region)
        })
        return Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'))
    }, [items])

    const filtered = useMemo(() => {
        let list = items
        const q = searchQuery.trim().toLowerCase()
        if (q) {
            list = list.filter((c) =>
                (c.name?.common || '').toLowerCase().includes(q)
            )
        }
        if (regionFilter) {
            list = list.filter((c) => c.region === regionFilter)
        }
        const sorted = [...list]
        if (sortBy === 'population') {
            sorted.sort((a, b) => (b.population || 0) - (a.population || 0))
        } else {
            sorted.sort((a, b) =>
                (a.name?.common || '').localeCompare(
                    b.name?.common || '',
                    'fr'
                )
            )
        }
        return sorted
    }, [items, searchQuery, regionFilter, sortBy])

    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
    const currentPage = Math.min(page, totalPages)
    const start = (currentPage - 1) * pageSize
    const pageItems = filtered.slice(start, start + pageSize)

    useEffect(() => {
        if (page !== currentPage) {
            dispatch(setPage(currentPage))
        }
    }, [page, currentPage, dispatch])

    return (
        <Container fluid className="bg-light min-vh-100 py-4">
            <div className="mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
                <div>
                    <h1 className="mb-1">Pays du monde</h1>
                    <p className="text-muted mb-0">
                        {filtered.length} pays affichés
                    </p>
                </div>
                <Link to="/dashboard" className="btn btn-outline-secondary">
                    Retour au tableau de bord
                </Link>
            </div>

            <ErrorAlert message={error} />

            {listLoading ? (
                <LoadingMessage text="Chargement des pays..." />
            ) : null}

            {!listLoading ? (
                <>
                    <Row className="g-3 mb-4">
                        <Col md={4}>
                            <InputGroup>
                                <Form.Control
                                    type="search"
                                    placeholder="Rechercher un pays"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        dispatch(
                                            setSearchQuery(e.target.value)
                                        )
                                    }
                                />
                            </InputGroup>
                        </Col>
                        <Col md={4}>
                            <Form.Select
                                value={regionFilter}
                                onChange={(e) =>
                                    dispatch(
                                        setRegionFilter(e.target.value)
                                    )
                                }
                            >
                                <option value="">Toutes les régions</option>
                                {regions.map((r) => (
                                    <option key={r} value={r}>
                                        {r}
                                    </option>
                                ))}
                            </Form.Select>
                        </Col>
                        <Col md={4}>
                            <Form.Select
                                value={sortBy}
                                onChange={(e) =>
                                    dispatch(setSortBy(e.target.value))
                                }
                            >
                                <option value="name">
                                    Tri alphabétique (A → Z)
                                </option>
                                <option value="population">
                                    Tri par population
                                </option>
                            </Form.Select>
                        </Col>
                    </Row>

                    <CountryList
                        countries={pageItems}
                        favoriteSet={favoriteSet}
                    />

                    {totalPages > 1 ? (
                        <div className="d-flex flex-column align-items-center gap-2 mt-4">
                            <span className="text-muted small">
                                Page {currentPage} sur {totalPages}
                            </span>
                            <Pagination className="mb-0">
                                <Pagination.Prev
                                    disabled={currentPage <= 1}
                                    onClick={() =>
                                        dispatch(
                                            setPage(Math.max(1, currentPage - 1))
                                        )
                                    }
                                />
                                <Pagination.Next
                                    disabled={currentPage >= totalPages}
                                    onClick={() =>
                                        dispatch(
                                            setPage(
                                                Math.min(
                                                    totalPages,
                                                    currentPage + 1
                                                )
                                            )
                                        )
                                    }
                                />
                            </Pagination>
                        </div>
                    ) : null}
                </>
            ) : null}
        </Container>
    )
}
