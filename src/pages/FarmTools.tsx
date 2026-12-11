import React, { useMemo, useState } from 'react';
import {
  Check,
  Download,
  Moon,
  Plus,
  RotateCcw,
  Sun,
  Trash2,
} from 'lucide-react';
import { useBioHerd } from '../context/BioHerdContext';
import { WorkspaceShell } from '../components/WorkspaceShell';
import type { Species, VaccineStatus } from '../types/bioherd';

/* 1. Vaccination Calendar */
export const VaccinationCalendarPage: React.FC = () => {
  const { animals, markVaccinationComplete, navigate } = useBioHerd();
  const [statusFilter, setStatusFilter] = useState<string>('All');

  const allVaccines = useMemo(
    () =>
      animals.flatMap((animal) =>
        animal.vaccinations.map((v) => ({
          animalId: animal.id,
          animalName: animal.name,
          tagId: animal.tagId,
          species: animal.species,
          ...v,
        }))
      ),
    [animals]
  );

  const filtered = allVaccines.filter(
    (v) => statusFilter === 'All' || v.status === (statusFilter as VaccineStatus)
  );

  return (
    <WorkspaceShell
      title="Vaccination Calendar"
      subtitle="Track FMD, Anthrax, Black Quarter, and PPR immunization schedules"
    >
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {['All', 'Overdue', 'Due Soon', 'Scheduled', 'Completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3.5 py-1.5 rounded-md font-label text-[13px] font-semibold transition-colors ${
                statusFilter === tab
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <span className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          Showing {filtered.length} records
        </span>
      </section>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
              <tr>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Animal
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Vaccine
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Last Given
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Next Due
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Status
                </th>
                <th className="px-5 py-3 text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant text-right">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {filtered.map((item) => {
                const badgeClass =
                  item.status === 'Overdue'
                    ? 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container'
                    : item.status === 'Due Soon'
                      ? 'bg-warning-container text-on-warning-container'
                      : 'bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container';

                return (
                  <tr key={`${item.animalId}-${item.id}`}>
                    <td className="px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => navigate('health-profile', { animalId: item.animalId })}
                        className="text-left hover:underline"
                      >
                        <span className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface block">
                          {item.animalName}
                        </span>
                        <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {item.tagId} · {item.species}
                        </span>
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-[14px]">{item.vaccine}</td>
                    <td className="px-5 py-3.5 text-[14px] tabular-nums">{item.dateGiven}</td>
                    <td className="px-5 py-3.5 text-[14px] tabular-nums">{item.nextDue}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${badgeClass}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      {item.status !== 'Completed' ? (
                        <button
                          type="button"
                          onClick={() => markVaccinationComplete(item.animalId, item.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Mark Given
                        </button>
                      ) : (
                        <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Verified
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </WorkspaceShell>
  );
};

/* 2. Smart Feeding Guide */
export const FeedingGuidePage: React.FC = () => {
  const [species, setSpecies] = useState<Species>('Cow');
  const [weightKg, setWeightKg] = useState(400);
  const [milkLiters, setMilkLiters] = useState(16);

  const greenFodderKg = Number(((weightKg * 0.06) + milkLiters * 0.25).toFixed(1));
  const dryStrawKg = Number((weightKg * 0.012).toFixed(1));
  const concentrateKg = Number((1.5 + milkLiters * 0.38).toFixed(1));
  const mineralGrams = species === 'Goat' || species === 'Sheep' ? 20 : 60;
  const estCostBdt = Math.round(greenFodderKg * 4 + dryStrawKg * 8 + concentrateKg * 48);

  return (
    <WorkspaceShell
      title="Smart Feeding Guide"
      subtitle="Balanced daily ration calculator tailored for Bangladeshi livestock breeds"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-[18px] font-semibold">Ration Calculator</h2>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Species</span>
            <select
              value={species}
              onChange={(e) => {
                const next = e.target.value as Species;
                setSpecies(next);
                if (next === 'Goat') {
                  setWeightKg(25);
                  setMilkLiters(1.5);
                } else if (next === 'Sheep') {
                  setWeightKg(28);
                  setMilkLiters(0.5);
                } else if (next === 'Buffalo') {
                  setWeightKg(480);
                  setMilkLiters(10);
                } else {
                  setWeightKg(400);
                  setMilkLiters(16);
                }
              }}
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
            >
              <option value="Cow">Dairy Cow</option>
              <option value="Buffalo">Buffalo</option>
              <option value="Goat">Black Bengal Goat</option>
              <option value="Sheep">Sheep</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Body Weight (kg)</span>
            <input
              type="number"
              min="10"
              max="900"
              value={weightKg}
              onChange={(e) => setWeightKg(Math.max(10, Number(e.target.value) || 0))}
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] tabular-nums"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Daily Milk Yield (Liters)</span>
            <input
              type="number"
              min="0"
              max="45"
              step="0.5"
              value={milkLiters}
              onChange={(e) => setMilkLiters(Math.max(0, Number(e.target.value) || 0))}
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] tabular-nums"
            />
          </label>
        </section>

        <section className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-[18px] font-semibold">
                Recommended Daily Ration ({species})
              </h2>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Split across morning and evening feedings with clean drinking water
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container text-[13px] font-semibold tabular-nums">
              Est. ৳{estCostBdt}/day
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
              <span className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Green Fodder (Napier / German Grass)
              </span>
              <span className="font-display text-[26px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                {greenFodderKg} kg
              </span>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
              <span className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Concentrate Mix (Bran, Oilcake, Maize)
              </span>
              <span className="font-display text-[26px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                {concentrateKg} kg
              </span>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
              <span className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Dry Roughage (Rice Straw / Hay)
              </span>
              <span className="font-display text-[26px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {dryStrawKg} kg
              </span>
            </div>

            <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container">
              <span className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                Mineral Mixture &amp; Salt
              </span>
              <span className="font-display text-[26px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {mineralGrams} g
              </span>
            </div>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
};

/* 3. Farm Finance Ledger */
export const FarmFinancePage: React.FC = () => {
  const { financeEntries, addFinanceEntry, deleteFinanceEntry } = useBioHerd();
  const [type, setType] = useState<'Income' | 'Expense'>('Income');
  const [category, setCategory] = useState('Milk Sales');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const totalIncome = financeEntries
    .filter((e) => e.type === 'Income')
    .reduce((acc, e) => acc + e.amountBdt, 0);
  const totalExpenses = financeEntries
    .filter((e) => e.type === 'Expense')
    .reduce((acc, e) => acc + e.amountBdt, 0);
  const netBalance = totalIncome - totalExpenses;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(amount);
    if (!description.trim() || Number.isNaN(val) || val <= 0) return;
    addFinanceEntry({
      date: '11 Dec 2026',
      type,
      category,
      description: description.trim(),
      amountBdt: Math.round(val),
    });
    setDescription('');
    setAmount('');
  };

  return (
    <WorkspaceShell
      title="Farm Finance"
      subtitle="Track milk sales, livestock revenue, feed costs, and vet expenses in BDT (৳)"
    >
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 shadow-sm">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Income
          </span>
          <p className="font-display text-[30px] font-bold text-light-primary dark:text-dark-primary tabular-nums mt-1">
            ৳{totalIncome.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 shadow-sm">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Total Expenses
          </span>
          <p className="font-display text-[30px] font-bold text-warning dark:text-amber-400 tabular-nums mt-1">
            ৳{totalExpenses.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-5 shadow-sm">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Net Balance
          </span>
          <p className="font-display text-[30px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            ৳{netBalance.toLocaleString('en-IN')}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4"
        >
          <h2 className="font-headline text-[17px] font-semibold">Record Transaction</h2>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Type</span>
            <select
              value={type}
              onChange={(e) => {
                const next = e.target.value as 'Income' | 'Expense';
                setType(next);
                setCategory(next === 'Income' ? 'Milk Sales' : 'Concentrate Feed');
              }}
              className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
            >
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Category</span>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Description</span>
            <input
              type="text"
              required
              placeholder="e.g., Evening milk batch sold"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-semibold">Amount (BDT ৳)</span>
            <input
              type="number"
              required
              min="1"
              placeholder="3500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] tabular-nums"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            Add Entry
          </button>
        </form>

        <section className="lg:col-span-8 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th className="px-4 py-3 text-[12px] font-semibold">Date</th>
                  <th className="px-4 py-3 text-[12px] font-semibold">Category</th>
                  <th className="px-4 py-3 text-[12px] font-semibold">Description</th>
                  <th className="px-4 py-3 text-[12px] font-semibold text-right">Amount</th>
                  <th className="px-4 py-3 text-[12px] font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {financeEntries.map((entry) => (
                  <tr key={entry.id}>
                    <td className="px-4 py-3 text-[13px] tabular-nums whitespace-nowrap">
                      {entry.date}
                    </td>
                    <td className="px-4 py-3 text-[13px] font-medium">{entry.category}</td>
                    <td className="px-4 py-3 text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {entry.description}
                    </td>
                    <td
                      className={`px-4 py-3 text-[14px] font-semibold text-right tabular-nums whitespace-nowrap ${
                        entry.type === 'Income'
                          ? 'text-light-primary dark:text-dark-primary'
                          : 'text-warning dark:text-amber-400'
                      }`}
                    >
                      {entry.type === 'Income' ? '+' : '-'}৳
                      {entry.amountBdt.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => deleteFinanceEntry(entry.id)}
                        aria-label={`Delete ${entry.description}`}
                        className="p-1.5 rounded-md text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
};

/* 4. Reports Page */
export const ReportsPage: React.FC = () => {
  const { animals, milkProduction, financeEntries } = useBioHerd();

  const totalDailyYield = animals.reduce((sum, a) => sum + a.milkYieldLPerDay, 0);
  const totalSixMonthMilk = milkProduction.reduce((sum, m) => sum + m.liters, 0);

  const handleDownloadCsv = () => {
    const header = 'Tag ID,Name,Species,Breed,Weight (kg),Milk Yield (L/day),Status\n';
    const rows = animals
      .map(
        (a) =>
          `"${a.tagId}","${a.name}","${a.species}","${a.breed}",${a.weightKg},${a.milkYieldLPerDay},"${a.status}"`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bioherd-livestock-report.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <WorkspaceShell
      title="Reports"
      subtitle="Herd productivity summaries and exportable farm records"
      headerAction={
        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          Export CSV
        </button>
      }
    >
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            6-Month Milk Volume
          </span>
          <p className="font-display text-[32px] font-bold text-light-primary dark:text-dark-primary tabular-nums mt-1">
            {totalSixMonthMilk.toLocaleString('en-US')} L
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Featured Herd Daily Yield
          </span>
          <p className="font-display text-[32px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            {totalDailyYield.toFixed(1)} L/day
          </p>
        </div>
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6">
          <span className="text-[13px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Ledger Entries Logged
          </span>
          <p className="font-display text-[32px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums mt-1">
            {financeEntries.length}
          </p>
        </div>
      </section>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm">
        <h2 className="font-headline text-[18px] font-semibold mb-4">
          Daily Milk Production Leaderboard
        </h2>
        <div className="flex flex-col gap-3">
          {[...animals]
            .sort((a, b) => b.milkYieldLPerDay - a.milkYieldLPerDay)
            .map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between py-2 border-b border-light-outline-variant dark:border-dark-outline-variant last:border-0"
              >
                <div>
                  <span className="font-title text-[15px] font-semibold">{a.name}</span>
                  <span className="ml-2 font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {a.tagId} · {a.breed}
                  </span>
                </div>
                <span className="font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                  {a.milkYieldLPerDay.toFixed(1)} L/day
                </span>
              </div>
            ))}
        </div>
      </section>
    </WorkspaceShell>
  );
};

/* 5. Settings Page */
export const SettingsPage: React.FC = () => {
  const { farmProfile, updateFarmProfile, darkMode, toggleDarkMode, resetDemoData } =
    useBioHerd();
  const [formState, setFormState] = useState(farmProfile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateFarmProfile(formState);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <WorkspaceShell
      title="Settings"
      subtitle="Manage farm details, display preferences, and local data"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-4"
        >
          <h2 className="font-headline text-[18px] font-semibold">Farm Profile</h2>
          {savedNotice && (
            <div className="px-3.5 py-2 rounded-md bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container text-[13px] font-medium">
              Farm profile updated successfully.
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold">Farm Name</span>
              <input
                type="text"
                value={formState.farmName}
                onChange={(e) => setFormState({ ...formState, farmName: e.target.value })}
                className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold">Owner Name</span>
              <input
                type="text"
                value={formState.ownerName}
                onChange={(e) => setFormState({ ...formState, ownerName: e.target.value })}
                className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold">District</span>
              <input
                type="text"
                value={formState.district}
                onChange={(e) => setFormState({ ...formState, district: e.target.value })}
                className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px]"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold">Phone</span>
              <input
                type="text"
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] tabular-nums"
              />
            </label>
          </div>
          <button
            type="submit"
            className="self-start px-5 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold"
          >
            Save Farm Details
          </button>
        </form>

        <section className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-6 shadow-sm flex flex-col gap-5">
          <h2 className="font-headline text-[18px] font-semibold">Appearance &amp; Data</h2>

          <div className="flex items-center justify-between gap-4 pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <p className="font-title text-[15px] font-semibold">Theme Mode</p>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Switch between light and dark workspace surfaces
              </p>
            </div>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-semibold hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-title text-[15px] font-semibold">Restore Initial Herd Data</p>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Reset animals, vaccinations, and finance ledger to defaults
              </p>
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[13px] font-semibold hover:bg-light-error-container hover:text-light-on-error-container transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
};
