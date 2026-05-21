import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

import {
    fetchAllCountries,
    fetchCountryByCode,
} from '../../services/countriesApi'

const FAVORITES_KEY = 'countries-favorites'

export const fetchCountries = createAsyncThunk(
    'countries/fetchCountries',
    async () => {
        return fetchAllCountries()
    }
)

export const fetchCountryDetail = createAsyncThunk(
    'countries/fetchCountryDetail',
    async (code) => {
        return fetchCountryByCode(code)
    }
)

const initialState = {
    items: [],
    detail: null,
    listLoading: false,
    detailLoading: false,
    error: null,
    favorites: [],
    searchQuery: '',
    regionFilter: '',
    sortBy: 'name',
    page: 1,
    pageSize: 12,
}

const countriesSlice = createSlice({
    name: 'countries',
    initialState,
    reducers: {
        clearDetail: (state) => {
            state.detail = null
        },
        clearError: (state) => {
            state.error = null
        },
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload
            state.page = 1
        },
        setRegionFilter: (state, action) => {
            state.regionFilter = action.payload
            state.page = 1
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload
            state.page = 1
        },
        setPage: (state, action) => {
            state.page = action.payload
        },
        toggleFavorite: (state, action) => {
            const code = action.payload
            const i = state.favorites.indexOf(code)
            if (i === -1) {
                state.favorites.push(code)
            } else {
                state.favorites.splice(i, 1)
            }
            try {
                localStorage.setItem(
                    FAVORITES_KEY,
                    JSON.stringify(state.favorites)
                )
            } catch {
                void 0
            }
        },
        loadFavoritesFromStorage: (state) => {
            try {
                const raw = localStorage.getItem(FAVORITES_KEY)
                if (raw) {
                    const parsed = JSON.parse(raw)
                    if (Array.isArray(parsed)) {
                        state.favorites = parsed
                    }
                }
            } catch {
                void 0
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCountries.pending, (state) => {
                state.listLoading = true
                state.error = null
            })
            .addCase(fetchCountries.fulfilled, (state, action) => {
                state.listLoading = false
                state.items = action.payload
                state.error = null
            })
            .addCase(fetchCountries.rejected, (state) => {
                state.listLoading = false
                state.error = 'Impossible de charger la liste des pays'
            })
            .addCase(fetchCountryDetail.pending, (state) => {
                state.detailLoading = true
                state.error = null
                state.detail = null
            })
            .addCase(fetchCountryDetail.fulfilled, (state, action) => {
                state.detailLoading = false
                state.detail = action.payload
                state.error = null
            })
            .addCase(fetchCountryDetail.rejected, (state) => {
                state.detailLoading = false
                state.detail = null
                state.error = 'Impossible de charger ce pays'
            })
    },
})

export const {
    clearDetail,
    clearError,
    setSearchQuery,
    setRegionFilter,
    setSortBy,
    setPage,
    toggleFavorite,
    loadFavoritesFromStorage,
} = countriesSlice.actions

export default countriesSlice.reducer
