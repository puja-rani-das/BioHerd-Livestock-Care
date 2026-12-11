import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_ANIMALS,
  INITIAL_APPOINTMENTS,
  INITIAL_FARM_PROFILE,
  INITIAL_FINANCE_ENTRIES,
  INITIAL_MILK_PRODUCTION,
  INITIAL_NOTIFICATIONS,
  STITCH_IMAGES,
} from '../data/seedData';
import type {
  ActivityItem,
  Animal,
  AppRoute,
  Appointment,
  FarmNotification,
  FarmProfile,
  FinanceEntry,
  MedicalNote,
  MonthlyMilkPoint,
  VaccinationRecord,
} from '../types/bioherd';

const STORAGE_KEY = 'bioherd_state_v1';

interface PersistedState {
  animals: Animal[];
  appointments: Appointment[];
  milkProduction: MonthlyMilkPoint[];
  activities: ActivityItem[];
  financeEntries: FinanceEntry[];
  notifications: FarmNotification[];
  farmProfile: FarmProfile;
  darkMode: boolean;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        animals: parsed.animals ?? INITIAL_ANIMALS,
        appointments: parsed.appointments ?? INITIAL_APPOINTMENTS,
        milkProduction: parsed.milkProduction ?? INITIAL_MILK_PRODUCTION,
        activities: parsed.activities ?? INITIAL_ACTIVITIES,
        financeEntries: parsed.financeEntries ?? INITIAL_FINANCE_ENTRIES,
        notifications: parsed.notifications ?? INITIAL_NOTIFICATIONS,
        farmProfile: parsed.farmProfile ?? INITIAL_FARM_PROFILE,
        darkMode: Boolean(parsed.darkMode),
      };
    }
  } catch {
    // Ignore malformed localStorage
  }
  return {
    animals: INITIAL_ANIMALS,
    appointments: INITIAL_APPOINTMENTS,
    milkProduction: INITIAL_MILK_PRODUCTION,
    activities: INITIAL_ACTIVITIES,
    financeEntries: INITIAL_FINANCE_ENTRIES,
    notifications: INITIAL_NOTIFICATIONS,
    farmProfile: INITIAL_FARM_PROFILE,
    darkMode: false,
  };
}

interface BioHerdContextValue extends PersistedState {
  route: AppRoute;
  selectedAnimalId: string;
  preselectedVetId: string | null;
  globalSearchQuery: string;
  isAddAnimalModalOpen: boolean;
  editingAnimal: Animal | null;
  navigate: (route: AppRoute, options?: { animalId?: string; vetId?: string }) => void;
  setSelectedAnimalId: (id: string) => void;
  setGlobalSearchQuery: (q: string) => void;
  openAddAnimalModal: (animalToEdit?: Animal | null) => void;
  closeAddAnimalModal: () => void;
  addAnimal: (animal: Omit<Animal, 'id' | 'vaccinations' | 'medicalNotes'>) => Animal;
  updateAnimal: (id: string, updates: Partial<Animal>) => void;
  deleteAnimal: (id: string) => void;
  addVaccination: (animalId: string, record: Omit<VaccinationRecord, 'id'>) => void;
  markVaccinationComplete: (animalId: string, vaccinationId: string) => void;
  addMedicalNote: (animalId: string, note: Omit<MedicalNote, 'id'>) => void;
  bookAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>) => Appointment;
  cancelAppointment: (id: string) => void;
  logDailyMilk: (liters: number, note?: string) => void;
  addFinanceEntry: (entry: Omit<FinanceEntry, 'id'>) => void;
  deleteFinanceEntry: (id: string) => void;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  updateFarmProfile: (profile: FarmProfile) => void;
  toggleDarkMode: () => void;
  resetDemoData: () => void;
}

const BioHerdContext = createContext<BioHerdContextValue | null>(null);

export const BioHerdProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('landing');
  const [selectedAnimalId, setSelectedAnimalId] = useState<string>('rani');
  const [preselectedVetId, setPreselectedVetId] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [isAddAnimalModalOpen, setIsAddAnimalModalOpen] = useState(false);
  const [editingAnimal, setEditingAnimal] = useState<Animal | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  const navigate = (
    nextRoute: AppRoute,
    options?: { animalId?: string; vetId?: string }
  ) => {
    if (options?.animalId) {
      setSelectedAnimalId(options.animalId);
    }
    if (options?.vetId) {
      setPreselectedVetId(options.vetId);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAddAnimalModal = (animalToEdit: Animal | null = null) => {
    setEditingAnimal(animalToEdit);
    setIsAddAnimalModalOpen(true);
  };

  const closeAddAnimalModal = () => {
    setIsAddAnimalModalOpen(false);
    setEditingAnimal(null);
  };

  const addAnimal = (
    data: Omit<Animal, 'id' | 'vaccinations' | 'medicalNotes'>
  ): Animal => {
    const defaultImg =
      data.species === 'Goat' || data.species === 'Sheep'
        ? STITCH_IMAGES.goatJamuna
        : STITCH_IMAGES.cowRani;
    const newAnimal: Animal = {
      ...data,
      id: `animal-${Date.now()}`,
      imageUrl: data.imageUrl || defaultImg,
      vaccinations: [
        {
          id: `vac-${Date.now()}`,
          vaccine: data.species === 'Goat' ? 'PPR Initial Dose' : 'FMD Baseline Dose',
          dateGiven: '11 Dec 2026',
          nextDue: '11 Jun 2027',
          status: 'Scheduled',
          assignedVet: 'Dr. Tariqur Rahman',
        },
      ],
      medicalNotes: [
        {
          id: `note-${Date.now()}`,
          title: 'Initial Herd Registration',
          date: '11 Dec 2026',
          vetName: state.farmProfile.ownerName,
          summary: `Registered ${data.name} (${data.tagId}) at ${data.shedLocation}. Baseline weight ${data.weightKg} kg.`,
        },
      ],
    };

    setState((prev) => ({
      ...prev,
      animals: [newAnimal, ...prev.animals],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `New ${data.species.toLowerCase()} added:`,
          highlight: `${data.name} (${data.tagId})`,
          timestamp: 'Just now',
          kind: 'health',
        },
        ...prev.activities,
      ],
    }));

    return newAnimal;
  };

  const updateAnimal = (id: string, updates: Partial<Animal>) => {
    setState((prev) => ({
      ...prev,
      animals: prev.animals.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    }));
  };

  const deleteAnimal = (id: string) => {
    setState((prev) => ({
      ...prev,
      animals: prev.animals.filter((a) => a.id !== id),
    }));
    if (selectedAnimalId === id) {
      setSelectedAnimalId('rani');
    }
  };

  const addVaccination = (animalId: string, record: Omit<VaccinationRecord, 'id'>) => {
    setState((prev) => ({
      ...prev,
      animals: prev.animals.map((a) =>
        a.id === animalId
          ? {
              ...a,
              vaccinations: [{ ...record, id: `vac-${Date.now()}` }, ...a.vaccinations],
            }
          : a
      ),
    }));
  };

  const markVaccinationComplete = (animalId: string, vaccinationId: string) => {
    setState((prev) => {
      const targetAnimal = prev.animals.find((a) => a.id === animalId);
      const targetVac = targetAnimal?.vaccinations.find((v) => v.id === vaccinationId);
      return {
        ...prev,
        animals: prev.animals.map((a) =>
          a.id === animalId
            ? {
                ...a,
                vaccinations: a.vaccinations.map((v) =>
                  v.id === vaccinationId
                    ? { ...v, status: 'Completed', dateGiven: '11 Dec 2026' }
                    : v
                ),
              }
            : a
        ),
        activities: targetAnimal && targetVac
          ? [
              {
                id: `act-${Date.now()}`,
                title: `Vaccine completed for ${targetAnimal.name}:`,
                highlight: targetVac.vaccine,
                timestamp: 'Just now',
                kind: 'health',
              },
              ...prev.activities,
            ]
          : prev.activities,
      };
    });
  };

  const addMedicalNote = (animalId: string, note: Omit<MedicalNote, 'id'>) => {
    setState((prev) => ({
      ...prev,
      animals: prev.animals.map((a) =>
        a.id === animalId
          ? {
              ...a,
              medicalNotes: [{ ...note, id: `note-${Date.now()}` }, ...a.medicalNotes],
            }
          : a
      ),
    }));
  };

  const bookAppointment = (
    appointmentData: Omit<Appointment, 'id' | 'status' | 'createdAt'>
  ): Appointment => {
    const newApt: Appointment = {
      ...appointmentData,
      id: `apt-${Date.now()}`,
      status: 'Confirmed',
      createdAt: '11 Dec 2026',
    };
    setState((prev) => ({
      ...prev,
      appointments: [newApt, ...prev.appointments],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `Vet appointment booked with ${newApt.vetName}:`,
          highlight: `${newApt.animalName} (${newApt.animalTag})`,
          timestamp: 'Just now',
          kind: 'vet',
        },
        ...prev.activities,
      ],
    }));
    return newApt;
  };

  const cancelAppointment = (id: string) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.filter((a) => a.id !== id),
    }));
  };

  const logDailyMilk = (liters: number, note?: string) => {
    setState((prev) => {
      const updatedMilk = prev.milkProduction.map((m, idx) =>
        idx === prev.milkProduction.length - 1
          ? { ...m, liters: Math.round((m.liters + liters) * 10) / 10 }
          : m
      );
      return {
        ...prev,
        milkProduction: updatedMilk,
        activities: [
          {
            id: `act-${Date.now()}`,
            title: note ? `${note}:` : 'Daily milk collection logged:',
            highlight: `${liters.toFixed(1)} L`,
            timestamp: 'Just now',
            kind: 'milk',
          },
          ...prev.activities,
        ],
      };
    });
  };

  const addFinanceEntry = (entry: Omit<FinanceEntry, 'id'>) => {
    const created: FinanceEntry = { ...entry, id: `fin-${Date.now()}` };
    setState((prev) => ({
      ...prev,
      financeEntries: [created, ...prev.financeEntries],
      activities: [
        {
          id: `act-${Date.now()}`,
          title: `${entry.type} recorded (${entry.category}):`,
          highlight: `৳${entry.amountBdt.toLocaleString('en-IN')}`,
          timestamp: 'Just now',
          kind: 'finance',
        },
        ...prev.activities,
      ],
    }));
  };

  const deleteFinanceEntry = (id: string) => {
    setState((prev) => ({
      ...prev,
      financeEntries: prev.financeEntries.filter((e) => e.id !== id),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const updateFarmProfile = (farmProfile: FarmProfile) => {
    setState((prev) => ({ ...prev, farmProfile }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const resetDemoData = () => {
    const fresh: PersistedState = {
      animals: INITIAL_ANIMALS,
      appointments: INITIAL_APPOINTMENTS,
      milkProduction: INITIAL_MILK_PRODUCTION,
      activities: INITIAL_ACTIVITIES,
      financeEntries: INITIAL_FINANCE_ENTRIES,
      notifications: INITIAL_NOTIFICATIONS,
      farmProfile: INITIAL_FARM_PROFILE,
      darkMode: state.darkMode,
    };
    setState(fresh);
  };

  return (
    <BioHerdContext.Provider
      value={{
        ...state,
        route,
        selectedAnimalId,
        preselectedVetId,
        globalSearchQuery,
        isAddAnimalModalOpen,
        editingAnimal,
        navigate,
        setSelectedAnimalId,
        setGlobalSearchQuery,
        openAddAnimalModal,
        closeAddAnimalModal,
        addAnimal,
        updateAnimal,
        deleteAnimal,
        addVaccination,
        markVaccinationComplete,
        addMedicalNote,
        bookAppointment,
        cancelAppointment,
        logDailyMilk,
        addFinanceEntry,
        deleteFinanceEntry,
        markAllNotificationsRead,
        markNotificationRead,
        updateFarmProfile,
        toggleDarkMode,
        resetDemoData,
      }}
    >
      {children}
    </BioHerdContext.Provider>
  );
};

export function useBioHerd(): BioHerdContextValue {
  const ctx = useContext(BioHerdContext);
  if (!ctx) {
    throw new Error('useBioHerd must be used within BioHerdProvider');
  }
  return ctx;
}
