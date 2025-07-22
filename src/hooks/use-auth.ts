

"use client";

import { useState, useEffect, useCallback } from "react";
import type { User, UserRole, Patient, Gender, CaretakerDetails, DoctorDetails, PatientDetails } from "@/lib/types";
import { users, patients } from "@/lib/mock-data";

// This is a mock in-memory store. In a real app, you'd use a database.
let mockUsers: User[] = [...users];
let mockPatients: Patient[] = [...patients];

interface SignupData {
  name: string;
  email: string;
  password: string; // In a real app, this should be hashed
  role: UserRole;
  gender: Gender;
  phone: string;
  age?: number;
  patientId?: string;
  relationship?: string;
}

// Function to load data from localStorage into the in-memory arrays
const loadDataFromStorage = () => {
    try {
        const storedMockUsers = localStorage.getItem("mockUsers");
        if (storedMockUsers) {
            mockUsers = JSON.parse(storedMockUsers);
        } else {
            localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
        }

        const storedMockPatients = localStorage.getItem("mockPatients");
        if (storedMockPatients) {
            mockPatients = JSON.parse(storedMockPatients);
        } else {
            localStorage.setItem("mockPatients", JSON.stringify(mockPatients));
        }
    } catch (error) {
        console.error("Failed to load data from localStorage", error);
    }
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDataFromStorage();
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        // Re-sync user state with potentially updated mockUsers from another session
        const currentUserInDb = mockUsers.find(u => u.id === parsedUser.id);
        setUser(currentUserInDb || null);
      }
    } catch (error) {
      console.error("Failed to access localStorage for current user", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = useCallback((email: string, password: string, role: UserRole): User | null => {
    // Ensure we have the latest data before trying to log in
    loadDataFromStorage(); 
    const userToLogin = mockUsers.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (userToLogin) {
      try {
        localStorage.setItem("user", JSON.stringify(userToLogin));
        setUser(userToLogin);
        return userToLogin;
      } catch (error) {
        console.error("Failed to access localStorage", error);
        return null;
      }
    }
    return null;
  }, []);

  const signup = useCallback(
    (signupData: SignupData): { success: boolean; user?: User; error?: string } => {
      loadDataFromStorage(); // Ensure we have the latest data
      if (mockUsers.some((u) => u.email === signupData.email)) {
        return { success: false, error: "An account with this email already exists." };
      }

      const newUser: User = {
        id: `user-${Date.now()}`,
        name: signupData.name,
        email: signupData.email,
        role: signupData.role,
        password: signupData.password, // Store plaintext password for this mock setup
        avatar: `https://placehold.co/100x100.png`,
        gender: signupData.gender,
        details: {},
      };
      
       if (signupData.role === "doctor") {
        newUser.details = {
            education: "",
            hospital: "",
            availability: "",
            phone: signupData.phone,
        } as DoctorDetails;
      }

      if (signupData.role === "caretaker" && signupData.relationship) {
        newUser.details = {
          relationship: signupData.relationship,
          phone: signupData.phone
        } as CaretakerDetails;
      }

      if (signupData.role === "patient") {
         newUser.details = {
            phone: signupData.phone,
        } as PatientDetails;
      }


      mockUsers.push(newUser);

      if (signupData.role === "patient") {
        const newPatient: Patient = {
          id: `patient-${Date.now()}`,
          name: newUser.name,
          email: newUser.email,
          age: signupData.age || 0,
          gender: signupData.gender,
          avatar: newUser.avatar,
          vitals: [],
          medicalHistory: [],
          currentMedications: [],
          problemReports: [],
          prescriptions: [],
          conversation: [],
          doctorId: "user-doc-1", // Assign to default doctor for now
        };
        mockPatients.push(newPatient);
      } else if (signupData.role === 'caretaker' && signupData.patientId) {
          const patientIndex = mockPatients.findIndex(p => p.id === signupData.patientId);
          if (patientIndex > -1) {
              mockPatients[patientIndex].caretakerId = newUser.id;
          } else {
              return { success: false, error: "Selected patient not found." };
          }
      }

      try {
        localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
        localStorage.setItem("mockPatients", JSON.stringify(mockPatients));
      } catch (error) {
         console.error("Failed to access localStorage", error);
      }

      return { success: true, user: newUser };
    },
    []
  );

  const logout = useCallback(() => {
    try {
      // Clear current user session
      localStorage.removeItem("user");
      setUser(null);
      
      // To ensure a full reset for a new user, clear mock data on logout.
      // In a real app, you wouldn't do this, but it's useful for the prototype.
      localStorage.removeItem("mockUsers");
      localStorage.removeItem("mockPatients");
      
      // Re-initialize the in-memory arrays from the original source to reset the state.
      mockUsers = [...users];
      mockPatients = [...patients];

      // Optionally, re-populate localStorage with the fresh default data.
      localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
      localStorage.setItem("mockPatients", JSON.stringify(mockPatients));

    } catch (error) {
      console.error("Failed to access localStorage during logout", error);
    }
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    try {
        loadDataFromStorage();
        const userIndex = mockUsers.findIndex(u => u.id === updatedUser.id);
        if (userIndex > -1) {
            mockUsers[userIndex] = updatedUser;
        }
        if (user?.id === updatedUser.id) {
           setUser(updatedUser);
           localStorage.setItem("user", JSON.stringify(updatedUser));
        }

        localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
        
        if (updatedUser.role === 'patient') {
            const patientIndex = mockPatients.findIndex(p => p.email === updatedUser.email);
            if (patientIndex > -1) {
                mockPatients[patientIndex].name = updatedUser.name;
                mockPatients[patientIndex].avatar = updatedUser.avatar;
                localStorage.setItem("mockPatients", JSON.stringify(mockPatients));
            }
        }
    } catch (error) {
        console.error("Failed to update user", error);
    }
  }, [user]);
  
  const updatePatient = useCallback((updatedPatient: Patient) => {
    try {
        loadDataFromStorage();
        const patientIndex = mockPatients.findIndex(p => p.id === updatedPatient.id);
        if (patientIndex > -1) {
            mockPatients[patientIndex] = updatedPatient;
            localStorage.setItem("mockPatients", JSON.stringify(mockPatients));
        }
    } catch (error) {
        console.error("Failed to update patient", error);
    }
  }, []);

  const assignCaretakerToPatient = useCallback((patientId: string, caretakerId: string) => {
    try {
        loadDataFromStorage();
        const patientIndex = mockPatients.findIndex(p => p.id === patientId);
        if (patientIndex > -1) {
            mockPatients[patientIndex].caretakerId = caretakerId;
            localStorage.setItem("mockPatients", JSON.stringify(mockPatients));
        }
    } catch (error) {
        console.error("Failed to assign caretaker", error);
    }
  }, []);

  const resetPassword = useCallback((email: string, newPassword: string): { success: boolean; error?: string } => {
    loadDataFromStorage();
    const userIndex = mockUsers.findIndex(u => u.email === email);
    if (userIndex > -1) {
        mockUsers[userIndex].password = newPassword;
        try {
            localStorage.setItem("mockUsers", JSON.stringify(mockUsers));
            return { success: true };
        } catch (error) {
            console.error("Failed to update password in localStorage", error);
            return { success: false, error: "Failed to save new password." };
        }
    }
    return { success: false, error: "No user found with this email." };
  }, []);


  return { user, loading, login, signup, logout, updateUser, updatePatient, assignCaretakerToPatient, resetPassword };
}
