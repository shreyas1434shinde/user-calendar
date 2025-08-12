import React from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import enUS from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { setSelectedDate } from '../redux/eventsSlice';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
    getDay,
    locales
});

// Add custom styles for pointer cursor on calendar slots
const styles = `
  .rbc-day-slot .rbc-slot-selectable:hover {
    cursor: pointer;
  }
  .rbc-time-slot:hover {
    cursor: pointer;
  }
`;

const CalendarComponent: React.FC = () => {
    const dispatch = useDispatch();
    const eventsData = useSelector((state: RootState) => state.events.data);

    const events = Object.keys(eventsData).map(dateStr => {
        const [day, month, year] = dateStr.split('-').map(Number);
        return {
            title: `${eventsData[dateStr].length} Users`,
            start: new Date(year, month - 1, day),
            end: new Date(year, month - 1, day),
        };
    });

    const handleSelectSlot = (slotInfo: any) => {
        const dateStr = format(slotInfo.start, 'dd-MM-yyyy');
        dispatch(setSelectedDate(dateStr));
    };

    return (
        <>
            <style>{styles}</style>
            <Calendar
                localizer={localizer}
                events={events}
                selectable
                onSelectSlot={handleSelectSlot}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 500 }}
            />
        </>
    );
};

export default CalendarComponent;