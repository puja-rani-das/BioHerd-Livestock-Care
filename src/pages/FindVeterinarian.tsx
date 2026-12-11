import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Search, Star, Trash2 } from 'lucide-react';
import { VETERINARIANS } from '../data/seedData';
import { useBioHerd } from '../context/BioHerdContext';
import { SmartImage } from '../components/SmartImage';
import { WorkspaceShell } from '../components/WorkspaceShell';
import type { ConsultationType } from '../types/bioherd';

export const FindVeterinarian: React.FC = () => {
  const {
    animals,
    appointments,
    preselectedVetId,
    selectedAnimalId,
    bookAppointment,
    cancelAppointment,
  } = useBioHerd();

  const [searchQuery, setSearchQuery] = useState('');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [specFilter, setSpecFilter] = useState('All');
  const [selectedVetId, setSelectedVetId] = useState<string>(
    preselectedVetId || VETERINARIANS[0].id
  );

  // Default booking animal to Lalbagh (BH-1056) if present (matches Stitch HTML) or selectedAnimalId
  const defaultAnimal =
    animals.find((a) => a.id === selectedAnimalId && selectedAnimalId !== 'rani') ||
    animals.find((a) => a.id === 'lalbagh') ||
    animals[0];

  const [bookingAnimalId, setBookingAnimalId] = useState<string>(defaultAnimal?.id || 'lalbagh');
  const [preferredDate, setPreferredDate] = useState('2026-12-12');
  const [timeSlot, setTimeSlot] = useState('10:00 AM – 10:30 AM');
  const [consultType, setConsultType] = useState<ConsultationType>('On-Farm Visit');
  const [symptoms, setSymptoms] = useState('');
  const [bookingConfirmation, setBookingConfirmation] = useState<string | null>(null);

  const filteredVets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VETERINARIANS.filter((vet) => {
      const matchesQuery =
        !q ||
        vet.name.toLowerCase().includes(q) ||
        vet.institution.toLowerCase().includes(q) ||
        vet.specialization.toLowerCase().includes(q) ||
        vet.district.toLowerCase().includes(q);
      const matchesDistrict = districtFilter === 'All' || vet.districtGroup === districtFilter;
      const matchesSpec = specFilter === 'All' || vet.specializationGroup === specFilter;
      return matchesQuery && matchesDistrict && matchesSpec;
    });
  }, [searchQuery, districtFilter, specFilter]);

  const selectedVet =
    VETERINARIANS.find((v) => v.id === selectedVetId) || VETERINARIANS[0];

  const handleSelectVet = (vetId: string) => {
    setSelectedVetId(vetId);
    const vet = VETERINARIANS.find((v) => v.id === vetId);
    if (vet && !vet.supportsOnFarm) {
      setConsultType('Video Call');
    }
    setBookingConfirmation(null);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetAnimal = animals.find((a) => a.id === bookingAnimalId) || animals[0];
    if (!targetAnimal) return;

    const created = bookAppointment({
      vetId: selectedVet.id,
      vetName: selectedVet.name,
      feeBdt: selectedVet.feeBdt,
      animalId: targetAnimal.id,
      animalName: targetAnimal.name,
      animalTag: targetAnimal.tagId,
      date: preferredDate,
      timeSlot,
      type: consultType,
      symptoms:
        symptoms.trim() || 'Routine veterinary consultation and physical examination.',
    });

    setSymptoms('');
    setBookingConfirmation(
      `Appointment confirmed with ${created.vetName} for ${created.animalName} (${created.animalTag}) on ${created.date} at ${created.timeSlot}.`
    );
  };

  return (
    <WorkspaceShell
      title="Find a Veterinarian"
      subtitle="Book verified livestock doctors for on-farm or video consultations"
    >
      {/* Search & Filter Bar */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="relative flex items-center">
          <Search
            className="w-4 h-4 absolute left-3 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doctor name or clinic..."
            className="w-full pl-9 pr-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary text-[14px]"
          />
        </label>

        <select
          aria-label="Filter by location"
          value={districtFilter}
          onChange={(e) => setDistrictFilter(e.target.value)}
          className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
        >
          <option value="All">All Districts (Bangladesh)</option>
          <option value="Gazipur & Dhaka North">Gazipur &amp; Dhaka North</option>
          <option value="Sirajganj">Sirajganj</option>
          <option value="Bogura">Bogura</option>
          <option value="Chattogram">Chattogram</option>
        </select>

        <select
          aria-label="Filter by specialization"
          value={specFilter}
          onChange={(e) => setSpecFilter(e.target.value)}
          className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
        >
          <option value="All">All Specializations</option>
          <option value="Dairy Cattle Medicine">Dairy Cattle Medicine</option>
          <option value="Goat & Sheep Care">Goat &amp; Sheep Care</option>
          <option value="Livestock Nutrition">Livestock Nutrition</option>
          <option value="Reproduction & AI">Reproduction &amp; AI</option>
        </select>
      </section>

      {/* Main Split: Vet Directory + Appointment Booking Panel */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Veterinarian Cards */}
        <div className="xl:col-span-7 flex flex-col gap-4">
          {filteredVets.length > 0 ? (
            filteredVets.map((vet) => {
              const isSelected = vet.id === selectedVetId;
              return (
                <article
                  key={vet.id}
                  className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg p-5 shadow-sm flex flex-col sm:flex-row gap-5 items-start transition-colors ${
                    isSelected
                      ? 'border-2 border-light-primary dark:border-dark-primary'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  <SmartImage
                    src={vet.imageUrl}
                    alt={vet.name}
                    fallbackType="vet"
                    className="w-20 h-20 rounded-lg object-cover shrink-0 border border-light-outline-variant dark:border-dark-outline-variant"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-2 w-full">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h2 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {vet.name}
                        </h2>
                        <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {vet.credentials} · {vet.institution}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold whitespace-nowrap ${
                          vet.availabilityTone === 'success'
                            ? 'bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container'
                            : 'bg-warning-container text-on-warning-container'
                        }`}
                      >
                        {vet.availability}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      <span>{vet.specialization}</span>
                      <span className="tabular-nums">{vet.experienceYears} yrs exp.</span>
                      <span className="inline-flex items-center gap-1 tabular-nums text-light-on-surface dark:text-dark-on-surface font-medium">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                        {vet.rating.toFixed(1)} ({vet.reviewCount})
                      </span>
                      <span className="tabular-nums text-light-primary dark:text-dark-primary font-semibold">
                        Fee: ৳{vet.feeBdt}
                      </span>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {vet.modesLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectVet(vet.id)}
                        className={`px-4 py-2 rounded-md font-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-primary-container dark:hover:bg-dark-primary-container/50'
                        }`}
                      >
                        {isSelected ? 'Selected for Booking' : 'Book Appointment'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center flex flex-col items-center gap-3">
              <p className="font-title text-[16px] font-semibold">
                No veterinarians match those filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDistrictFilter('All');
                  setSpecFilter('All');
                }}
                className="px-4 py-2 rounded-md border border-light-outline-variant text-[13px] font-semibold"
              >
                Show All Doctors
              </button>
            </div>
          )}

          {/* Upcoming Scheduled Appointments */}
          <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 shadow-sm flex flex-col gap-3 mt-2">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
                <Calendar className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                Upcoming Farm Appointments ({appointments.length})
              </h3>
            </div>
            {appointments.length > 0 ? (
              <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="py-3 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {apt.vetName} · {apt.animalName} ({apt.animalTag})
                      </p>
                      <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {apt.date} · {apt.timeSlot} · {apt.type} · ৳{apt.feeBdt}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container text-[12px] font-semibold">
                        {apt.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => cancelAppointment(apt.id)}
                        aria-label={`Cancel appointment with ${apt.vetName}`}
                        className="p-1.5 rounded-md text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No upcoming appointments scheduled. Select a veterinarian to book a consultation.
              </p>
            )}
          </div>
        </div>

        {/* Appointment Booking Panel */}
        <aside className="xl:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-5 xl:sticky xl:top-24">
          <div className="border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Book Veterinary Appointment
            </h2>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              With {selectedVet.name} · Consultation fee{' '}
              <strong className="tabular-nums text-light-primary dark:text-dark-primary">
                ৳{selectedVet.feeBdt}
              </strong>
            </p>
          </div>

          {bookingConfirmation && (
            <div className="p-3.5 rounded-md bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container flex items-start gap-2.5 text-[13px]">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{bookingConfirmation}</span>
            </div>
          )}

          <form onSubmit={handleBookSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Select Animal
              </span>
              <select
                value={bookingAnimalId}
                onChange={(e) => setBookingAnimalId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              >
                {animals.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.tagId}) · {a.breed} {a.species}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Preferred Date
                </span>
                <input
                  type="date"
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] tabular-nums focus:outline-none focus:border-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Time Slot
                </span>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
                >
                  <option>10:00 AM – 10:30 AM</option>
                  <option>11:30 AM – 12:00 PM</option>
                  <option>04:00 PM – 04:30 PM</option>
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Consultation Type
              </span>
              <div className="grid grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-2 p-3 rounded-md cursor-pointer transition-colors ${
                    consultType === 'On-Farm Visit'
                      ? 'border-2 border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/40'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container'
                  } ${!selectedVet.supportsOnFarm ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <input
                    type="radio"
                    name="consult_type"
                    disabled={!selectedVet.supportsOnFarm}
                    checked={consultType === 'On-Farm Visit'}
                    onChange={() => setConsultType('On-Farm Visit')}
                    className="text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    On-Farm Visit
                  </span>
                </label>
                <label
                  className={`flex items-center gap-2 p-3 rounded-md cursor-pointer transition-colors ${
                    consultType === 'Video Call'
                      ? 'border-2 border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/40'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container'
                  }`}
                >
                  <input
                    type="radio"
                    name="consult_type"
                    checked={consultType === 'Video Call'}
                    onChange={() => setConsultType('Video Call')}
                    className="text-light-primary focus:ring-light-primary"
                  />
                  <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Video Call
                  </span>
                </label>
              </div>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Symptoms or Reason for Visit
              </span>
              <textarea
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="e.g., Mild fever since yesterday evening, reduced feed intake..."
                className="w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm font-label text-[14px] font-semibold mt-1"
            >
              Confirm Appointment · ৳{selectedVet.feeBdt}
            </button>
          </form>
        </aside>
      </section>
    </WorkspaceShell>
  );
};
