const BASE = 'https://restcountries.com/v3.1'

const LIST_FIELDS =
    'name,flags,capital,region,population,cca2,cca3,borders'

const DETAIL_FIELDS =
    'name,flags,capital,region,population,cca2,cca3,borders,subregion,area,languages,currencies'

export async function fetchAllCountries() {
    const res = await fetch(`${BASE}/all?fields=${LIST_FIELDS}`)
    if (!res.ok) {
        throw new Error('Erreur lors du chargement des pays')
    }
    return res.json()
}

export async function fetchCountryByCode(code) {
    const safe = encodeURIComponent(code)
    const res = await fetch(`${BASE}/alpha/${safe}?fields=${DETAIL_FIELDS}`)
    if (!res.ok) {
        throw new Error('Pays introuvable')
    }
    const data = await res.json()
    return Array.isArray(data) ? data[0] : data
}
