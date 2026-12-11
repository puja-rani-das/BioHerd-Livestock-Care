import React, { useState } from 'react';
import { BellRing, Check, Plus } from 'lucide-react';
import { useBioHerd } from '../context/BioHerdContext';
import { SmartImage } from '../components/SmartImage';
import { BookVetHeaderButton, WorkspaceShell } from '../components/WorkspaceShell';

export const AnimalHealthProfile: React.FC = () => {
  const {
    animals,
    selectedAnimalId,
    setSelectedAnimalId,
    navigate,
    markVaccinationComplete,
    addVaccination,
    addMedicalNote,
    updateAnimal,
  } = useBioHerd();

  const animal = animals.find((a) => a.id === selectedAnimalId) || animals[0];

  const [showAddVaccine, setShowAddVaccine] = useState(false);
  const [vaccineName, setVaccineName] = useState('FMD Booster');
  const [nextDue, setNextDue] = useState('14 Jun 2027');

  const [showAddNote, setShowAddNote] = useState(false);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteVet, setNoteVet] = useState('Dr. Tariqur Rahman');
  const [noteSummary, setNoteSummary] = useState('');

  if (!animal) {
    return (
      <WorkspaceShell
        title="Health Records"
        subtitle="No animal selected"
        backButton={{ label: 'Back to My Livestock', onClick: () => navigate('livestock') }}
      >
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center">
          <p className="text-[15px]">No registered animals found.</p>
          <button
            type="button"
            onClick={() => navigate('livestock')}
            className="mt-4 px-4 py-2 rounded-md bg-light-primary text-light-on-primary text-[14px] font-semibold"
          >
            Go to My Livestock
          </button>
        </div>
      </WorkspaceShell>
    );
  }

  const upcomingReminder = animal.vaccinations.find((v) => v.status !== 'Completed');

  const handleAddVaccine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaccineName.trim()) return;
    addVaccination(animal.id, {
      vaccine: vaccineName.trim(),
      dateGiven: '11 Dec 2026',
      nextDue: nextDue.trim() || '11 Dec 2027',
      status: 'Completed',
      assignedVet: 'Dr. Tariqur Rahman',
    });
    setShowAddVaccine(false);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteSummary.trim()) return;
    addMedicalNote(animal.id, {
      title: noteTitle.trim(),
      date: '11 Dec 2026',
      vetName: noteVet.trim() || 'Dr. Tariqur Rahman',
      summary: noteSummary.trim(),
    });
    setNoteTitle('');
    setNoteSummary('');
    setShowAddNote(false);
  };

  return (
    <WorkspaceShell
      title={`${animal.name} · Health Profile`}
      subtitle={`${animal.tagId} · ${animal.breed}`}
      backButton={{ label: 'Back to My Livestock', onClick: () => navigate('livestock') }}
      headerAction={
        <div className="flex items-center gap-3">
          <select
            aria-label="Switch animal profile"
            value={animal.id}
            onChange={(e) => setSelectedAnimalId(e.target.value)}
            className="hidden sm:block px-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[13px] font-medium"
          >
            {animals.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.tagId})
              </option>
            ))}
          </select>
          <BookVetHeaderButton onClick={() => navigate('veterinary')} />
        </div>
      }
    >
      {/* Animal Overview Card */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-4">
          <SmartImage
            src={animal.imageUrl}
            alt={`${animal.name} — ${animal.breed}`}
            fallbackType="animal"
            fallbackLabel={`${animal.name} (${animal.tagId})`}
            className="w-full h-56 object-cover rounded-md border border-light-outline-variant dark:border-dark-outline-variant"
          />
        </div>

        <div className="md:col-span-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-headline text-[28px] leading-[36px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {animal.name}
              </h2>
              <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tag ID: {animal.tagId} · {animal.shedLocation}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                updateAnimal(animal.id, {
                  status: animal.status === 'Healthy' ? 'Attention' : 'Healthy',
                })
              }
              title="Click to toggle health status"
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-[12px] font-semibold transition-opacity hover:opacity-85 ${
                animal.status === 'Healthy'
                  ? 'bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container'
                  : 'bg-warning-container text-on-warning-container'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  animal.status === 'Healthy' ? 'bg-success dark:bg-dark-primary' : 'bg-warning'
                }`}
                aria-hidden="true"
              />
              {animal.status}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Breed
              </span>
              <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {animal.breed}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Age &amp; Gender
              </span>
              <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {animal.age === '3y 4m' ? '3 yrs 4 mos' : animal.age} · {animal.gender}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Body Weight
              </span>
              <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {animal.weightKg} kg
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Avg. Milk Yield
              </span>
              <span className="font-title text-[16px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                {animal.milkYieldLPerDay.toFixed(1)} L/day
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Health Reminder Banner */}
      {upcomingReminder && (
        <section className="bg-warning-container/60 dark:bg-amber-950/40 border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
              <BellRing className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Upcoming Health Reminder: {upcomingReminder.vaccine}{' '}
                {upcomingReminder.vaccine.includes('Vaccination') ? '' : 'Vaccination'}
              </h3>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Scheduled for {upcomingReminder.nextDue}{' '}
                {upcomingReminder.nextDue === '14 Dec 2026' ? '(in 3 days) ' : ''}· Assigned to{' '}
                {upcomingReminder.assignedVet || 'Dr. Tariqur Rahman'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-[12px] font-semibold">
              {upcomingReminder.status}
            </span>
            <button
              type="button"
              onClick={() => markVaccinationComplete(animal.id, upcomingReminder.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold hover:opacity-90"
            >
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Mark Given
            </button>
          </div>
        </section>
      )}

      {/* Vaccination & Treatment History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Vaccination History Table */}
        <article className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Vaccination History
            </h3>
            <button
              type="button"
              onClick={() => setShowAddVaccine((p) => !p)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-surface-container"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Log Dose
            </button>
          </div>

          {showAddVaccine && (
            <form
              onSubmit={handleAddVaccine}
              className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-3 items-end"
            >
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Vaccine Name</span>
                <input
                  type="text"
                  value={vaccineName}
                  onChange={(e) => setVaccineName(e.target.value)}
                  className="px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold">Next Due Date</span>
                <input
                  type="text"
                  value={nextDue}
                  onChange={(e) => setNextDue(e.target.value)}
                  className="px-3 py-1.5 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
                />
              </label>
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold"
              >
                Save Dose
              </button>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] font-semibold"
                  >
                    Vaccine
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] font-semibold"
                  >
                    Date Given
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] font-semibold"
                  >
                    Next Due
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-light-on-surface-variant dark:text-dark-on-surface-variant font-label text-[12px] font-semibold"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {animal.vaccinations.map((vac) => {
                  const badgeClass =
                    vac.status === 'Due Soon'
                      ? 'bg-warning-container text-on-warning-container'
                      : vac.status === 'Overdue'
                        ? 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
                        : 'bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container';

                  return (
                    <tr key={vac.id}>
                      <td className="px-4 py-3 text-[14px] text-light-on-surface dark:text-dark-on-surface">
                        {vac.vaccine}
                      </td>
                      <td className="px-4 py-3 text-[14px] text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {vac.dateGiven}
                      </td>
                      <td className="px-4 py-3 text-[14px] text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {vac.nextDue}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold whitespace-nowrap ${badgeClass}`}
                        >
                          {vac.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </article>

        {/* Treatment History & Medical Notes */}
        <article className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Medical Notes &amp; Consultations
            </h3>
            <button
              type="button"
              onClick={() => setShowAddNote((p) => !p)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-surface-container"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add Note
            </button>
          </div>

          {showAddNote && (
            <form
              onSubmit={handleAddNote}
              className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3"
            >
              <input
                type="text"
                required
                placeholder="Note title (e.g., Mastitis Screening)"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
              />
              <input
                type="text"
                placeholder="Attending vet name"
                value={noteVet}
                onChange={(e) => setNoteVet(e.target.value)}
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
              />
              <textarea
                rows={2}
                required
                placeholder="Clinical findings and prescription..."
                value={noteSummary}
                onChange={(e) => setNoteSummary(e.target.value)}
                className="px-3 py-2 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[13px]"
              />
              <button
                type="submit"
                className="self-end px-4 py-1.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold"
              >
                Save Medical Note
              </button>
            </form>
          )}

          <div className="flex flex-col gap-4">
            {animal.medicalNotes.map((note) => (
              <div
                key={note.id}
                className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {note.title}
                  </span>
                  <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    {note.date}
                  </span>
                </div>
                <p className="text-[13px] leading-[19px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Consulted {note.vetName} · {note.summary}
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </WorkspaceShell>
  );
};
