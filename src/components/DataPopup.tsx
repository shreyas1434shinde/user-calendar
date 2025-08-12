import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { Dialog, DialogTitle, DialogContent, Alert } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface DataPopupProps {
    open: boolean;
    onClose: () => void;
}

const DataPopup: React.FC<DataPopupProps> = ({ open, onClose }) => {
    const selectedDate = useSelector((state: RootState) => state.events.selectedDate);
    const data = useSelector((state: RootState) =>
        selectedDate ? state.events.data[selectedDate] : null
    );

    const chartData = data?.map(item => ({
        name: Object.keys(item)[0],
        value: Object.values(item)[0]
    }));

    return (
        <Dialog open={open} onClose={onClose} fullWidth>
            <DialogTitle>Data for {selectedDate}</DialogTitle>
            <DialogContent>
                {chartData && chartData.length > 0 ? (
                    <BarChart width={400} height={300} data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="value" fill="#8884d8" />
                    </BarChart>
                ) : (
                    <Alert severity="warning">No data found for the selected date.</Alert>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default DataPopup;
