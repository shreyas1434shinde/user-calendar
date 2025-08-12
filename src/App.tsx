import React, { useState, useEffect } from 'react';
import CalendarComponent from './components/Calendar';
import DataPopup from './components/DataPopup';
import { useSelector } from 'react-redux';
import type { RootState } from './redux/store';

const App: React.FC = () => {
  const [open, setOpen] = useState(false);
  const selectedDate = useSelector((state: RootState) => state.events.selectedDate);

  useEffect(() => {
    if (selectedDate) setOpen(true);
  }, [selectedDate]);

  return (
    <div style={{ padding: 20 }}>
      <h1>React Big Calendar with Bar Graph</h1>
      <CalendarComponent />
      <DataPopup open={open} onClose={() => setOpen(false)} />
    </div>
  );
};

export default App;
