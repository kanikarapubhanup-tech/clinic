import React, { createContext, useContext, useState, useEffect } from 'react';
import { Appointment, MedicalReport, Patient } from '@/types';
import { appointments as initialAppointments, medicalReports as initialReports } from '@/data/mockData';

interface DataContextType {
    appointments: Appointment[];
    medicalReports: MedicalReport[];
    addAppointment: (appointment: Appointment) => void;
    addMedicalReport: (report: MedicalReport) => void;
    isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [medicalReports, setMedicalReports] = useState<MedicalReport[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Initialize with mock data
    useEffect(() => {
        // Check if we have data in localStorage to persist across reloads
        const storedAppointments = localStorage.getItem('ssp_appointments');
        const storedReports = localStorage.getItem('ssp_reports');

        if (storedAppointments) {
            setAppointments(JSON.parse(storedAppointments));
        } else {
            setAppointments(initialAppointments);
        }

        if (storedReports) {
            setMedicalReports(JSON.parse(storedReports));
        } else {
            setMedicalReports(initialReports);
        }

        setIsLoading(false);
    }, []);

    // Update localStorage when data changes
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('ssp_appointments', JSON.stringify(appointments));
        }
    }, [appointments, isLoading]);

    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('ssp_reports', JSON.stringify(medicalReports));
        }
    }, [medicalReports, isLoading]);

    const addAppointment = (appointment: Appointment) => {
        setAppointments(prev => [...prev, appointment]);
    };

    const addMedicalReport = (report: MedicalReport) => {
        setMedicalReports(prev => [...prev, report]);
    };

    return (
        <DataContext.Provider value={{
            appointments,
            medicalReports,
            addAppointment,
            addMedicalReport,
            isLoading
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};
