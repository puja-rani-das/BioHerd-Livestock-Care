import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Bell,
  CalendarPlus,
  ClipboardList,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  PawPrint,
  PlusCircle,
  Search,
  Settings,
  Stethoscope,
  Syringe,
  Wallet,
  Wheat,
  X,
} from 'lucide-react';
import { STITCH_IMAGES } from '../data/seedData';
import { useBioHerd } from '../context/BioHerdContext';
import type { AppRoute } from '../types/bioherd';
import { SmartImage } from './SmartImage';
import { AnimalFormModal } from './AnimalFormModal';

interface WorkspaceShellProps {
  title: string;
  subtitle: string;
  showSearch?: boolean;
  backButton?: { label: string; onClick: () => void };
  headerAction?: React.ReactNode;
  children: React.ReactNode;
}

export const WorkspaceShell: React.FC<WorkspaceShellProps> = ({
  title,
  subtitle,
  showSearch = false,
  backButton,
  headerAction,
  children,
}) => {
  const {
    route,
    navigate,
    openAddAnimalModal,
    farmProfile,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useBioHerd();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: Array<{
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    target?: AppRoute;
    action?: () => void;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, target: 'dashboard' },
    { id: 'livestock', label: 'My Livestock', icon: PawPrint, target: 'livestock' },
    {
      id: 'add-livestock',
      label: 'Add Livestock',
      icon: PlusCircle,
      action: () => {
        setMobileMenuOpen(false);
        openAddAnimalModal(null);
      },
    },
    { id: 'veterinary', label: 'Veterinary Care', icon: Stethoscope, target: 'veterinary' },
    { id: 'health-profile', label: 'Health Records', icon: ClipboardList, target: 'health-profile' },
    { id: 'vaccinations', label: 'Vaccination Calendar', icon: Syringe, target: 'vaccinations' },
    { id: 'feeding', label: 'Feeding Guide', icon: Wheat, target: 'feeding' },
    { id: 'finance', label: 'Farm Finance', icon: Wallet, target: 'finance' },
    { id: 'reports', label: 'Reports', icon: BarChart3, target: 'reports' },
    { id: 'settings', label: 'Settings', icon: Settings, target: 'settings' },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    if (item.action) {
      item.action();
    } else if (item.target) {
      navigate(item.target);
      setMobileMenuOpen(false);
    }
  };

  const SidebarContent = () => (
    <>
      <div className="flex flex-col gap-6">
        <button
          type="button"
          onClick={() => {
            navigate('landing');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-3 px-2 py-1 text-left focus-visible:outline-2 focus-visible:outline-light-primary rounded-md"
        >
          <div className="w-9 h-9 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
            <Leaf className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface block leading-tight">
              BioHerd
            </span>
            <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary block leading-tight">
              Livestock Care
            </span>
          </div>
        </button>

        <nav aria-label="Sidebar navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.target === route;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-left transition-colors duration-150 ${
                  isActive
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-label text-[14px] font-semibold whitespace-nowrap truncate">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={() => {
            navigate('landing');
            setMobileMenuOpen(false);
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-error-container dark:hover:bg-dark-error-container hover:text-light-on-error-container dark:hover:text-dark-on-error-container transition-colors duration-150"
        >
          <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="font-label text-[14px] font-semibold whitespace-nowrap">Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface min-h-screen flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant min-h-screen flex-col justify-between p-4 sticky top-0 h-screen overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant min-h-screen flex flex-col justify-between p-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-3 p-1.5 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            {backButton && (
              <button
                type="button"
                onClick={backButton.onClick}
                aria-label={backButton.label}
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <div className="min-w-0">
              <h1 className="font-headline text-[18px] sm:text-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate leading-tight">
                {title}
              </h1>
              <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate tabular-nums">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {headerAction ? (
              headerAction
            ) : (
              <>
                {showSearch && (
                  <div className="hidden md:block w-72">
                    <label className="relative flex items-center">
                      <Search
                        className="w-4 h-4 absolute left-3 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={globalSearchQuery}
                        onChange={(e) => setGlobalSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && globalSearchQuery.trim()) {
                            navigate('livestock');
                          }
                        }}
                        placeholder="Search animals, vaccines, vets..."
                        className="w-full pl-9 pr-3.5 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:border-light-primary dark:focus:border-dark-primary text-[14px]"
                      />
                    </label>
                  </div>
                )}

                {/* Notifications Dropdown */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setNotifOpen((prev) => !prev)}
                    aria-label={`View ${unreadCount} notifications`}
                    className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-primary dark:hover:text-dark-on-primary-container transition-colors"
                  >
                    <Bell className="w-5 h-5" aria-hidden="true" />
                    {unreadCount > 0 && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error text-[11px] font-semibold tabular-nums"
                      >
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {notifOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-30"
                        onClick={() => setNotifOpen(false)}
                        aria-hidden="true"
                      />
                      <div className="absolute right-0 mt-2 w-80 sm:w-96 z-40 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low shadow-lg overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
                          <span className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                            Farm Alerts
                          </span>
                          {unreadCount > 0 && (
                            <button
                              type="button"
                              onClick={markAllNotificationsRead}
                              className="text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:underline"
                            >
                              Mark all read
                            </button>
                          )}
                        </div>
                        <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant max-h-80 overflow-y-auto">
                          {notifications.map((n) => (
                            <button
                              key={n.id}
                              type="button"
                              onClick={() => {
                                markNotificationRead(n.id);
                                setNotifOpen(false);
                                navigate(n.targetRoute, n.animalId ? { animalId: n.animalId } : undefined);
                              }}
                              className={`w-full text-left px-4 py-3 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors flex flex-col gap-1 ${
                                n.read ? 'opacity-70' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                                  {n.title}
                                </span>
                                {!n.read && (
                                  <span className="text-[11px] font-semibold text-light-primary dark:text-dark-primary shrink-0">
                                    New
                                  </span>
                                )}
                              </div>
                              <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {n.detail}
                              </span>
                              <span className="text-[11px] text-light-outline dark:text-dark-outline">
                                {n.time}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Farmer Profile */}
                <button
                  type="button"
                  onClick={() => navigate('settings')}
                  className="flex items-center gap-3 pl-2 border-l border-light-outline-variant dark:border-dark-outline-variant text-left hover:opacity-85 transition-opacity"
                >
                  <SmartImage
                    src={STITCH_IMAGES.farmerAvatar}
                    alt={farmProfile.ownerName}
                    fallbackType="farmer"
                    className="w-10 h-10 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                  />
                  <div className="hidden sm:block">
                    <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface block leading-tight whitespace-nowrap">
                      {farmProfile.ownerName}
                    </span>
                    <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant block leading-tight whitespace-nowrap">
                      {farmProfile.ownerRole}
                    </span>
                  </div>
                </button>
              </>
            )}
          </div>
        </header>

        <main className="p-4 sm:p-6 flex flex-col gap-6 flex-1">{children}</main>
      </div>

      <AnimalFormModal />
    </div>
  );
};

export const BookVetHeaderButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="shrink-0 inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap"
  >
    <CalendarPlus className="w-4 h-4" aria-hidden="true" />
    <span className="font-label text-[14px] font-semibold">Book Vet Visit</span>
  </button>
);
