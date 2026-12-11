import React, { useMemo, useState } from 'react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { HERD_BASELINE_OFFSET } from '../data/seedData';
import { useBioHerd } from '../context/BioHerdContext';
import { SmartImage } from '../components/SmartImage';
import { WorkspaceShell } from '../components/WorkspaceShell';
import type { Animal } from '../types/bioherd';

export const MyLivestock: React.FC = () => {
  const {
    animals,
    farmProfile,
    globalSearchQuery,
    setGlobalSearchQuery,
    openAddAnimalModal,
    deleteAnimal,
    navigate,
  } = useBioHerd();

  const [speciesFilter, setSpeciesFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [animalPendingDelete, setAnimalPendingDelete] = useState<Animal | null>(null);

  const cowTotal =
    HERD_BASELINE_OFFSET.bySpecies.Cow + animals.filter((a) => a.species === 'Cow').length;
  const goatTotal =
    HERD_BASELINE_OFFSET.bySpecies.Goat + animals.filter((a) => a.species === 'Goat').length;
  const buffaloTotal =
    HERD_BASELINE_OFFSET.bySpecies.Buffalo +
    animals.filter((a) => a.species === 'Buffalo').length;
  const sheepTotal =
    HERD_BASELINE_OFFSET.bySpecies.Sheep + animals.filter((a) => a.species === 'Sheep').length;
  const totalLivestock = cowTotal + goatTotal + buffaloTotal + sheepTotal;
  const healthyTotal =
    HERD_BASELINE_OFFSET.healthy + animals.filter((a) => a.status === 'Healthy').length;
  const attentionTotal =
    HERD_BASELINE_OFFSET.attention + animals.filter((a) => a.status === 'Attention').length;

  const filteredAnimals = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    return animals.filter((a) => {
      const matchesQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.tagId.toLowerCase().includes(q) ||
        a.breed.toLowerCase().includes(q) ||
        a.species.toLowerCase().includes(q);
      const matchesSpecies = speciesFilter === 'All' || a.species === speciesFilter;
      const matchesStatus = statusFilter === 'All' || a.status === statusFilter;
      return matchesQuery && matchesSpecies && matchesStatus;
    });
  }, [animals, globalSearchQuery, speciesFilter, statusFilter]);

  return (
    <WorkspaceShell
      title="My Livestock"
      subtitle={`${totalLivestock} registered animals · ${farmProfile.farmName}`}
    >
      {/* Toolbar: Search, Filters & Add New Animal CTA */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <label className="relative flex items-center flex-1 min-w-[200px] max-w-sm">
            <Search
              className="w-4 h-4 absolute left-3 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={globalSearchQuery}
              onChange={(e) => setGlobalSearchQuery(e.target.value)}
              placeholder="Search by ID, name, or breed..."
              className="w-full pl-9 pr-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary text-[14px]"
            />
          </label>

          <select
            aria-label="Filter by species"
            value={speciesFilter}
            onChange={(e) => setSpeciesFilter(e.target.value)}
            className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
          >
            <option value="All">All Species ({totalLivestock})</option>
            <option value="Cow">Cow ({cowTotal})</option>
            <option value="Goat">Goat ({goatTotal})</option>
            <option value="Buffalo">Buffalo ({buffaloTotal})</option>
            <option value="Sheep">Sheep ({sheepTotal})</option>
          </select>

          <select
            aria-label="Filter by health status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
          >
            <option value="All">All Health Status</option>
            <option value="Healthy">Healthy ({healthyTotal})</option>
            <option value="Attention">Needs Attention ({attentionTotal})</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => openAddAnimalModal(null)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm font-label text-[14px] font-semibold whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add New Animal</span>
        </button>
      </section>

      {/* Livestock Cards Grid */}
      {filteredAnimals.length > 0 ? (
        <section
          aria-label="Livestock inventory"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
        >
          {filteredAnimals.map((animal) => (
            <article
              key={animal.id}
              className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <SmartImage
                  src={animal.imageUrl}
                  alt={`${animal.name} — ${animal.breed}`}
                  fallbackType="animal"
                  fallbackLabel={`${animal.name} (${animal.tagId})`}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                        {animal.name}
                      </h2>
                      <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {animal.tagId} · {animal.breed}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold shrink-0 ${
                        animal.status === 'Healthy'
                          ? 'bg-success-container dark:bg-dark-primary-container text-on-success-container dark:text-dark-on-primary-container'
                          : 'bg-warning-container text-on-warning-container'
                      }`}
                    >
                      {animal.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-3 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <div>
                      <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                        Age / Gender
                      </span>
                      <span className="text-[13px] text-light-on-surface dark:text-dark-on-surface">
                        {animal.age} · {animal.gender}
                      </span>
                    </div>
                    <div>
                      <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                        Weight
                      </span>
                      <span className="text-[13px] text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {animal.weightKg} kg
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                        Milk Production
                      </span>
                      <span className="text-[14px] text-light-primary dark:text-dark-primary font-semibold tabular-nums">
                        {animal.milkYieldLPerDay.toFixed(1)} L/day
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <footer className="px-5 py-3 bg-light-surface-container-low dark:bg-dark-surface-container border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => navigate('health-profile', { animalId: animal.id })}
                  className="font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary hover:underline"
                >
                  View Profile
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openAddAnimalModal(animal)}
                    aria-label={`Edit ${animal.name}`}
                    className="p-1.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
                  >
                    <Edit2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnimalPendingDelete(animal)}
                    aria-label={`Delete ${animal.name}`}
                    className="p-1.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-error-container dark:hover:bg-dark-error-container hover:text-light-on-error-container dark:hover:text-dark-on-error-container transition-colors"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </section>
      ) : (
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low rounded-lg border border-light-outline-variant dark:border-dark-outline-variant p-12 text-center flex flex-col items-center gap-3">
          <p className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            No matching livestock found
          </p>
          <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Try clearing your search query or filters, or register a new animal into your herd.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <button
              type="button"
              onClick={() => {
                setGlobalSearchQuery('');
                setSpeciesFilter('All');
                setStatusFilter('All');
              }}
              className="px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={() => openAddAnimalModal(null)}
              className="px-4 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold"
            >
              Add New Animal
            </button>
          </div>
        </section>
      )}

      {/* Delete Confirmation Modal */}
      {animalPendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-animal-title"
        >
          <div className="w-full max-w-sm rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-6 shadow-xl flex flex-col gap-4">
            <h2
              id="delete-animal-title"
              className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Remove {animalPendingDelete.name}?
            </h2>
            <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              This will permanently remove <strong>{animalPendingDelete.name}</strong> (
              {animalPendingDelete.tagId}) and its health history from your active herd list.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setAnimalPendingDelete(null)}
                className="px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[14px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteAnimal(animalPendingDelete.id);
                  setAnimalPendingDelete(null);
                }}
                className="px-4 py-2 rounded-md bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-[14px] font-semibold"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </WorkspaceShell>
  );
};
