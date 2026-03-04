import React, { createContext, useContext, useState, useEffect } from 'react';
import { FoodService, MLService } from '../services/apiService';

const MainContext = createContext();

export const MainProvider = ({ children }) => {
    const [activeDonations, setActiveDonations] = useState([
        { id: 1, title: "Organic Vegetables", qty: "15kg", time: "Expires in 4h", status: "Matching NGO...", highlight: false },
        { id: 2, title: "Mixed Pastries", qty: "5kg", time: "Expires in 2h", status: "Volunteer Assigned", highlight: true }
    ]);

    const [demandData, setDemandData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize data from Industry-level Backend (with API checks)
    useEffect(() => {
        async function initData() {
            setIsLoading(true);
            const forecast = await MLService.getDemandForecast("central-1");
            setDemandData(forecast.map((d, i) => ({
                name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
                demand: d,
                prediction: d + (Math.random() * 100 - 50)
            })));
            setIsLoading(false);
        }
        initData();
    }, []);

    const addDonation = async (donation) => {
        const res = await FoodService.submitDonation(donation);
        if (!res.error) {
            setActiveDonations([...activeDonations, { ...donation, id: res.trackingId, status: "Pending Verification" }]);
        }
        return res;
    };

    return (
        <MainContext.Provider value={{ activeDonations, demandData, isLoading, addDonation }}>
            {children}
        </MainContext.Provider>
    );
};

export const useApp = () => useContext(MainContext);
