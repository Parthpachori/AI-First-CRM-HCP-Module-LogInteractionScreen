import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const sendMessage = createAsyncThunk('chat/sendMessage', async (message) => {
    const response = await axios.post(`${API_URL}/chat`, { role: 'user', content: message });
    return response.data;
});

const chatSlice = createSlice({
    name: 'chat',
    initialState: {
        messages: [{ role: 'assistant', content: 'Hello! I can help you log interactions. What would you like to do?' }],
        status: 'idle',
    },
    reducers: {
        addMessage: (state, action) => {
            state.messages.push(action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(sendMessage.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(sendMessage.fulfilled, (state, action) => {
                state.status = 'idle';
                state.messages.push(action.payload);
            })
            .addCase(sendMessage.rejected, (state) => {
                state.status = 'failed';
                state.messages.push({ role: 'assistant', content: 'Sorry, something went wrong.' });
            });
    },
});

export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;
