import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "job",
  initialState: {
    jobs: [],
    searchQuery: "",
  },
  reducers: {
    setJobs: (state, action) => {
      state.jobs = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setJobs ,setSearchQuery} = jobSlice.actions;
export default jobSlice.reducer;
