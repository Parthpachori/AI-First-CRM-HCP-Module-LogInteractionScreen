import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const fetchHCPs = createAsyncThunk('interactions/fetchHCPs', async () => {
  const response = await axios.get(`${API_URL}/hcps`);
  return response.data;
});

export const logInteraction = createAsyncThunk('interactions/logInteraction', async (interactionData) => {
  const response = await axios.post(`${API_URL}/interactions`, interactionData);
  return response.data;
});

const interactionSlice = createSlice({
  name: 'interactions',
  initialState: {
    hcps: [],
    currentInteraction: {
      hcp_name: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
      interaction_type: 'Meeting',
      notes: '',
      attendees: '',
      sentiment: 'Positive',
      outcomes: '',
      follow_up: ''
    },
    status: 'idle',
    error: null,
  },
  reducers: {
    setFormData: (state, action) => {
      state.currentInteraction = { ...state.currentInteraction, ...action.payload };
    },
    resetForm: (state) => {
      state.currentInteraction = {
        hcp_name: '',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
        interaction_type: 'Meeting',
        notes: '',
        attendees: '',
        sentiment: 'Positive',
        outcomes: '',
        follow_up: ''
      };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.hcps = action.payload;
      })
      .addCase(logInteraction.fulfilled, (state) => {
        state.status = 'succeeded';
      });
  },
});

export const { setFormData, resetForm } = interactionSlice.actions;
export default interactionSlice.reducer;
