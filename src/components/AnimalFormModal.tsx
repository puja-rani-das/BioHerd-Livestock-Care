import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { STITCH_IMAGES } from '../data/seedData';
import { useBioHerd } from '../context/BioHerdContext';
import type { Gender, HealthStatus, Species } from '../types/bioherd';

export const AnimalFormModal: React.FC = () => {
  const {
    isAddAnimalModalOpen,
    editingAnimal,
    closeAddAnimalModal,
    addAnimal,
    updateAnimal,
  } = useBioHerd();

  const [name, setName] = useState('');
  const [tagId, setTagId] = useState('');
  const [species, setSpecies] = useState<Species>('Cow');
  const [breed, setBreed] = useState('Holstein Friesian');
  const [age, setAge] = useState('2y 0m');
  const [gender, setGender] = useState<Gender>('Female');
  const [weightKg, setWeightKg] = useState('340');
  const [milkYield, setMilkYield] = useState('12.5');
  const [shedLocation, setShedLocation] = useState('Shed A, Stall 12');
  const [status, setStatus] = useState<HealthStatus>('Healthy');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingAnimal) {
      setName(editingAnimal.name);
      setTagId(editingAnimal.tagId);
      setSpecies(editingAnimal.species);
      setBreed(editingAnimal.breed);
      setAge(editingAnimal.age);
      setGender(editingAnimal.gender);
      setWeightKg(String(editingAnimal.weightKg));
      setMilkYield(String(editingAnimal.milkYieldLPerDay));
      setShedLocation(editingAnimal.shedLocation);
      setStatus(editingAnimal.status);
    } else {
      const randomNum = Math.floor(1100 + Math.random() * 899);
      setName('');
      setTagId(`BH-${randomNum}`);
      setSpecies('Cow');
      setBreed('Holstein Friesian');
      setAge('2y 4m');
      setGender('Female');
      setWeightKg('360');
      setMilkYield('14.0');
      setShedLocation('Shed A, Stall 11');
      setStatus('Healthy');
    }
    setError('');
  }, [editingAnimal, isAddAnimalModalOpen]);

  if (!isAddAnimalModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !tagId.trim() || !breed.trim()) {
      setError('Please enter animal name, tag ID, and breed.');
      return;
    }

    const parsedWeight = Number(weightKg);
    const parsedMilk = Number(milkYield);
    if (Number.isNaN(parsedWeight) || parsedWeight <= 0) {
      setError('Please enter a valid positive weight in kg.');
      return;
    }

    if (editingAnimal) {
      updateAnimal(editingAnimal.id, {
        name: name.trim(),
        tagId: tagId.trim().toUpperCase(),
        species,
        breed: breed.trim(),
        age: age.trim() || '1y 0m',
        gender,
        weightKg: parsedWeight,
        milkYieldLPerDay: Number.isNaN(parsedMilk) || parsedMilk < 0 ? 0 : parsedMilk,
        shedLocation: shedLocation.trim() || 'Shed A',
        status,
      });
    } else {
      const defaultImage =
        species === 'Goat' || species === 'Sheep'
          ? STITCH_IMAGES.goatJamuna
          : breed.toLowerCase().includes('chittagong')
            ? STITCH_IMAGES.cowLalbagh
            : breed.toLowerCase().includes('sahiwal')
              ? STITCH_IMAGES.cowPadma
              : STITCH_IMAGES.cowRani;

      addAnimal({
        name: name.trim(),
        tagId: tagId.trim().toUpperCase(),
        species,
        breed: breed.trim(),
        age: age.trim() || '1y 0m',
        gender,
        weightKg: parsedWeight,
        milkYieldLPerDay: Number.isNaN(parsedMilk) || parsedMilk < 0 ? 0 : parsedMilk,
        shedLocation: shedLocation.trim() || 'Shed A',
        status,
        imageUrl: defaultImage,
      });
    }

    closeAddAnimalModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="animal-modal-title"
    >
      <div className="w-full max-w-lg rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="animal-modal-title"
              className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              {editingAnimal ? `Edit ${editingAnimal.name}` : 'Add New Livestock'}
            </h2>
            <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {editingAnimal
                ? 'Update tag details, weight, and daily milk yield'
                : 'Register an animal into your Gazipur Dairy & Agro herd'}
            </p>
          </div>
          <button
            type="button"
            onClick={closeAddAnimalModal}
            aria-label="Close modal"
            className="p-2 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="px-3.5 py-2.5 rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container text-[13px] font-medium">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Animal Name *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Meghna"
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Tag ID *
              </span>
              <input
                type="text"
                value={tagId}
                onChange={(e) => setTagId(e.target.value)}
                placeholder="BH-1102"
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[14px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Species
              </span>
              <select
                value={species}
                onChange={(e) => {
                  const next = e.target.value as Species;
                  setSpecies(next);
                  if (!editingAnimal) {
                    if (next === 'Goat') setBreed('Black Bengal Goat');
                    else if (next === 'Buffalo') setBreed('Murrah Cross Buffalo');
                    else if (next === 'Sheep') setBreed('Bangladeshi Indigenous Sheep');
                    else setBreed('Holstein Friesian');
                  }
                }}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              >
                <option value="Cow">Cow</option>
                <option value="Goat">Goat</option>
                <option value="Buffalo">Buffalo</option>
                <option value="Sheep">Sheep</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Breed *
              </span>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="e.g., Red Chittagong"
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Age
              </span>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="2y 6m"
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Gender
              </span>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 col-span-2 sm:col-span-1">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Health Status
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as HealthStatus)}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              >
                <option value="Healthy">Healthy</option>
                <option value="Attention">Attention</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Weight (kg)
              </span>
              <input
                type="number"
                min="1"
                step="0.5"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] tabular-nums focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Milk Yield (L/day)
              </span>
              <input
                type="number"
                min="0"
                step="0.1"
                value={milkYield}
                onChange={(e) => setMilkYield(e.target.value)}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] tabular-nums focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Shed / Stall
              </span>
              <input
                type="text"
                value={shedLocation}
                onChange={(e) => setShedLocation(e.target.value)}
                className="w-full px-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface text-[14px] focus:outline-none focus:border-light-primary"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
            <button
              type="button"
              onClick={closeAddAnimalModal}
              className="px-4 py-2 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold hover:opacity-90 transition-opacity shadow-sm"
            >
              {editingAnimal ? 'Save Changes' : 'Register Animal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
