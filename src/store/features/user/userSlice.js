import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"

const initialState = {
    users: [],
    loading: false,
    error: null
}

const fetchUser = createAsyncThunk(
    'user/fetchUser',
    async () => {
        try {
        const repsones = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await repsones.json()
        return data
                } catch (error) {
             console.log(error);
               
        }
    }
)

const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
    },
    extraReducers: (addBuilder) => {
        addBuilder.addCase(fetchUser.pending, (state, action) => {
           state.loading = true
           state.error = null
        })
        addBuilder.addCase(fetchUser.fulfilled, (state, action) => {
           state.loading = false
           state.users = action.payload
        })
        addBuilder.addCase(fetchUser.rejected, (state, action) => {
            state.loading = true
        })
    }
})

export const { fetchuser } = userSlice.actions
export { fetchUser }
export default userSlice.reducer