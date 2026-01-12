import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    AuthContextType,
    AuthState,
    User,
    RegisterData,
    Patient,
    Doctor
} from '@/types';
import { doctors, samplePatient } from '@/data/mockData';
import { toast } from 'sonner';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
        isLoading: true,
    });

    // Rehydrate state from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('ssp_user');
        if (storedUser) {
            try {
                const user = JSON.parse(storedUser);
                setState({
                    user,
                    isAuthenticated: true,
                    isLoading: false,
                });
            } catch (error) {
                console.error('Failed to parse stored user:', error);
                localStorage.removeItem('ssp_user');
                setState(prev => ({ ...prev, isLoading: false }));
            }
        } else {
            setState(prev => ({ ...prev, isLoading: false }));
        }
    }, []);

    const login = async (email: string, password: string): Promise<User | undefined> => {
        setState(prev => ({ ...prev, isLoading: true }));

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock login logic
        // For demo purposes: success if password is 'password123' 
        // and email matches one of our mock users
        if (password === 'password123') {
            let foundUser: User | null = null;

            // Check for patient
            if (email === samplePatient.email) {
                foundUser = samplePatient;
            }
            // Check for doctors
            else {
                const doctor = doctors.find(d => d.email === email);
                if (doctor) foundUser = doctor;

                // Check for admin
                if (!foundUser && email === 'admin@clinic.com') {
                    foundUser = {
                        id: 'admin-001',
                        firstName: 'System',
                        lastName: 'Admin',
                        email: 'admin@clinic.com',
                        phone: '+91 00000 00000',
                        role: 'admin',
                        isVerified: true,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                        permissions: ['all']
                    } as any; // Cast as any to satisfy User union type if needed, or update types
                }
            }

            if (foundUser) {
                setState({
                    user: foundUser,
                    isAuthenticated: true,
                    isLoading: false,
                });
                localStorage.setItem('ssp_user', JSON.stringify(foundUser));
                toast.success(`Welcome back, ${foundUser.firstName}!`);
                return foundUser;
            }
        }

        setState(prev => ({ ...prev, isLoading: false }));
        toast.error('Invalid email or password');
        throw new Error('Invalid credentials');
    };

    const loginWithOtp = async (phone: string, otp: string) => {
        // Basic mock implementation
        if (otp === '123456' && phone === samplePatient.phone) {
            setState({
                user: samplePatient,
                isAuthenticated: true,
                isLoading: false,
            });
            localStorage.setItem('ssp_user', JSON.stringify(samplePatient));
            toast.success(`Welcome back, ${samplePatient.firstName}!`);
            return;
        }
        toast.error('Invalid OTP');
        throw new Error('Invalid OTP');
    };

    const register = async (data: RegisterData) => {
        setState(prev => ({ ...prev, isLoading: true }));
        await new Promise(resolve => setTimeout(resolve, 1500));

        const newUser: Patient = {
            id: `patient-${Math.random().toString(36).substr(2, 9)}`,
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone,
            role: 'patient',
            isVerified: true,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        setState({
            user: newUser,
            isAuthenticated: true,
            isLoading: false,
        });
        localStorage.setItem('ssp_user', JSON.stringify(newUser));
        toast.success('Registration successful!');
    };

    const logout = () => {
        setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
        });
        localStorage.removeItem('ssp_user');
        toast.info('Logged out successfully');
    };

    const sendOtp = async (phone: string) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.info(`OTP sent to ${phone} (Use 123456)`);
    };

    const verifyOtp = async (phone: string, otp: string) => {
        return otp === '123456';
    };

    const resetPassword = async (email: string) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        toast.success('Password reset link sent to your email');
    };

    return (
        <AuthContext.Provider value={{
            ...state,
            login,
            loginWithOtp,
            register,
            logout,
            sendOtp,
            verifyOtp,
            resetPassword
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
