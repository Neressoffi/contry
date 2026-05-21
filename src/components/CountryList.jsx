import { Row, Col } from 'react-bootstrap'

import CountryCard from './CountryCard'

export default function CountryList({ countries, favoriteSet }) {
    return (
        <Row className="g-3">
            {countries.map((country) => {
                const code = country.cca3 || country.cca2
                return (
                    <Col md={6} lg={4} key={code}>
                        <CountryCard
                            country={country}
                            isFavorite={favoriteSet.has(code)}
                        />
                    </Col>
                )
            })}
        </Row>
    )
}
