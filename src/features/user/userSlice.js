import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    isConnected: false,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state) => {
            state.isConnected = true
        },
        logout: (state) => {
            state.isConnected = false
        },
    },
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer
