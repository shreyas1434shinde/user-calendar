import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit'
import dummyData from '../data/dummyData';

export interface EventsState {
    data: Record<string, Record<string, number>[]>;
    selectedDate: string | null;
}

const initialState: EventsState = {
    data: dummyData,
    selectedDate: null,
};

const eventsSlice = createSlice({
    name: 'events',
    initialState,
    reducers: {
        setSelectedDate: (state, action: PayloadAction<string>) => {
            state.selectedDate = action.payload;
        },
    },
});

export const { setSelectedDate } = eventsSlice.actions;
export default eventsSlice.reducer;
